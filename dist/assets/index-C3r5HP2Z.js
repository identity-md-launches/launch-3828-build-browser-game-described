(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var eg={exports:{}},$u={},tg={exports:{}},ht={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ka=Symbol.for("react.element"),xx=Symbol.for("react.portal"),yx=Symbol.for("react.fragment"),Mx=Symbol.for("react.strict_mode"),Sx=Symbol.for("react.profiler"),Ex=Symbol.for("react.provider"),wx=Symbol.for("react.context"),Tx=Symbol.for("react.forward_ref"),Ax=Symbol.for("react.suspense"),Rx=Symbol.for("react.memo"),bx=Symbol.for("react.lazy"),Pp=Symbol.iterator;function Cx(t){return t===null||typeof t!="object"?null:(t=Pp&&t[Pp]||t["@@iterator"],typeof t=="function"?t:null)}var ng={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ig=Object.assign,rg={};function Eo(t,e,n){this.props=t,this.context=e,this.refs=rg,this.updater=n||ng}Eo.prototype.isReactComponent={};Eo.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Eo.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function sg(){}sg.prototype=Eo.prototype;function ph(t,e,n){this.props=t,this.context=e,this.refs=rg,this.updater=n||ng}var mh=ph.prototype=new sg;mh.constructor=ph;ig(mh,Eo.prototype);mh.isPureReactComponent=!0;var Lp=Array.isArray,og=Object.prototype.hasOwnProperty,gh={current:null},ag={key:!0,ref:!0,__self:!0,__source:!0};function lg(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)og.call(e,i)&&!ag.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:ka,type:t,key:s,ref:o,props:r,_owner:gh.current}}function Px(t,e){return{$$typeof:ka,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function vh(t){return typeof t=="object"&&t!==null&&t.$$typeof===ka}function Lx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Ip=/\/+/g;function pc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Lx(""+t.key):e.toString(36)}function Gl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case ka:case xx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+pc(o,0):i,Lp(r)?(n="",t!=null&&(n=t.replace(Ip,"$&/")+"/"),Gl(r,e,n,"",function(u){return u})):r!=null&&(vh(r)&&(r=Px(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(Ip,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Lp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+pc(s,a);o+=Gl(s,e,n,l,r)}else if(l=Cx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+pc(s,a++),o+=Gl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Xa(t,e,n){if(t==null)return t;var i=[],r=0;return Gl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Ix(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var zn={current:null},Hl={transition:null},Dx={ReactCurrentDispatcher:zn,ReactCurrentBatchConfig:Hl,ReactCurrentOwner:gh};function ug(){throw Error("act(...) is not supported in production builds of React.")}ht.Children={map:Xa,forEach:function(t,e,n){Xa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Xa(t,function(){e++}),e},toArray:function(t){return Xa(t,function(e){return e})||[]},only:function(t){if(!vh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ht.Component=Eo;ht.Fragment=yx;ht.Profiler=Sx;ht.PureComponent=ph;ht.StrictMode=Mx;ht.Suspense=Ax;ht.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Dx;ht.act=ug;ht.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=ig({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=gh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)og.call(e,l)&&!ag.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:ka,type:t.type,key:r,ref:s,props:i,_owner:o}};ht.createContext=function(t){return t={$$typeof:wx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Ex,_context:t},t.Consumer=t};ht.createElement=lg;ht.createFactory=function(t){var e=lg.bind(null,t);return e.type=t,e};ht.createRef=function(){return{current:null}};ht.forwardRef=function(t){return{$$typeof:Tx,render:t}};ht.isValidElement=vh;ht.lazy=function(t){return{$$typeof:bx,_payload:{_status:-1,_result:t},_init:Ix}};ht.memo=function(t,e){return{$$typeof:Rx,type:t,compare:e===void 0?null:e}};ht.startTransition=function(t){var e=Hl.transition;Hl.transition={};try{t()}finally{Hl.transition=e}};ht.unstable_act=ug;ht.useCallback=function(t,e){return zn.current.useCallback(t,e)};ht.useContext=function(t){return zn.current.useContext(t)};ht.useDebugValue=function(){};ht.useDeferredValue=function(t){return zn.current.useDeferredValue(t)};ht.useEffect=function(t,e){return zn.current.useEffect(t,e)};ht.useId=function(){return zn.current.useId()};ht.useImperativeHandle=function(t,e,n){return zn.current.useImperativeHandle(t,e,n)};ht.useInsertionEffect=function(t,e){return zn.current.useInsertionEffect(t,e)};ht.useLayoutEffect=function(t,e){return zn.current.useLayoutEffect(t,e)};ht.useMemo=function(t,e){return zn.current.useMemo(t,e)};ht.useReducer=function(t,e,n){return zn.current.useReducer(t,e,n)};ht.useRef=function(t){return zn.current.useRef(t)};ht.useState=function(t){return zn.current.useState(t)};ht.useSyncExternalStore=function(t,e,n){return zn.current.useSyncExternalStore(t,e,n)};ht.useTransition=function(){return zn.current.useTransition()};ht.version="18.3.1";tg.exports=ht;var ia=tg.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Nx=ia,Ux=Symbol.for("react.element"),Fx=Symbol.for("react.fragment"),Ox=Object.prototype.hasOwnProperty,kx=Nx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,zx={key:!0,ref:!0,__self:!0,__source:!0};function cg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Ox.call(e,i)&&!zx.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Ux,type:t,key:s,ref:o,props:r,_owner:kx.current}}$u.Fragment=Fx;$u.jsx=cg;$u.jsxs=cg;eg.exports=$u;var fg=eg.exports;const Bx="arcade-sdk",Gx="arcade-host",dg=2,wf=/^[a-z][a-z0-9-]{1,23}$/,hg=4096;let Vl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Dp=!1,Tf=new Set,Af="",Rf=null,ra=!1,bf=null,Ko=!1,Wl="",Zo=null;function ns(t){window.parent!==window&&window.parent.postMessage({ns:Bx,v:dg,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Gx||e.v!==dg||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Tf=new Set(e.owned.filter(n=>typeof n=="string"&&wf.test(n))),typeof e.saved=="string"&&e.saved.length<=hg&&(Af=e.saved),Ko=e.store===!0,Wl=typeof e.coin=="string"&&wf.test(e.coin)?e.coin:"",Zo==null||Zo(),Zo=null):e.type==="continue"&&ra&&Rf?(ra=!1,Rf()):e.type==="pause"&&bf&&bf())});function Hx(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Zo=()=>{window.clearTimeout(n),e()},ns({type:"hello"})})}const En={ready(){Dp||(Dp=!0,ns({type:"ready"}))},gameplayStart(){ra=!1,ns({type:"gameplayStart"})},gameOver(t,e){ra=!e,ns({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Vl=t},owns(t){return Tf.has(t)},setOwnedForPreview(t){Tf=new Set(t.filter(e=>wf.test(e)))},onContinue(t){Rf=t},onPause(t){bf=t},hasStore(){return Ko},hasContinue(){return Ko&&Wl!==""},openStore(){Ko&&ns({type:"store"})},offerContinue(){Ko&&Wl&&ra&&ns({type:"store",item:Wl})},loadSaved(){return Af},save(t){t.length>hg||(Af=t,ns({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Vl,stats:{...Vl.stats},camera:[...Vl.camera]}),writable:!1,configurable:!1});var pg={exports:{}},oi={},mg={exports:{}},gg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,z){var O=H.length;H.push(z);e:for(;0<O;){var V=O-1>>>1,te=H[V];if(0<r(te,z))H[V]=z,H[O]=te,O=V;else break e}}function n(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var z=H[0],O=H.pop();if(O!==z){H[0]=O;e:for(var V=0,te=H.length,ve=te>>>1;V<ve;){var K=2*(V+1)-1,de=H[K],pe=K+1,xe=H[pe];if(0>r(de,O))pe<te&&0>r(xe,de)?(H[V]=xe,H[pe]=O,V=pe):(H[V]=de,H[K]=O,V=K);else if(pe<te&&0>r(xe,O))H[V]=xe,H[pe]=O,V=pe;else break e}}return z}function r(H,z){var O=H.sortIndex-z.sortIndex;return O!==0?O:H.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],c=1,m=null,d=3,v=!1,_=!1,E=!1,y=typeof setTimeout=="function"?setTimeout:null,f=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(H){for(var z=n(u);z!==null;){if(z.callback===null)i(u);else if(z.startTime<=H)i(u),z.sortIndex=z.expirationTime,e(l,z);else break;z=n(u)}}function M(H){if(E=!1,g(H),!_)if(n(l)!==null)_=!0,B(w);else{var z=n(u);z!==null&&N(M,z.startTime-H)}}function w(H,z){_=!1,E&&(E=!1,f(S),S=-1),v=!0;var O=d;try{for(g(z),m=n(l);m!==null&&(!(m.expirationTime>z)||H&&!P());){var V=m.callback;if(typeof V=="function"){m.callback=null,d=m.priorityLevel;var te=V(m.expirationTime<=z);z=t.unstable_now(),typeof te=="function"?m.callback=te:m===n(l)&&i(l),g(z)}else i(l);m=n(l)}if(m!==null)var ve=!0;else{var K=n(u);K!==null&&N(M,K.startTime-z),ve=!1}return ve}finally{m=null,d=O,v=!1}}var x=!1,h=null,S=-1,R=5,b=-1;function P(){return!(t.unstable_now()-b<R)}function D(){if(h!==null){var H=t.unstable_now();b=H;var z=!0;try{z=h(!0,H)}finally{z?k():(x=!1,h=null)}}else x=!1}var k;if(typeof p=="function")k=function(){p(D)};else if(typeof MessageChannel<"u"){var C=new MessageChannel,I=C.port2;C.port1.onmessage=D,k=function(){I.postMessage(null)}}else k=function(){y(D,0)};function B(H){h=H,x||(x=!0,k())}function N(H,z){S=y(function(){H(t.unstable_now())},z)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){_||v||(_=!0,B(w))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):R=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return d},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(H){switch(d){case 1:case 2:case 3:var z=3;break;default:z=d}var O=d;d=z;try{return H()}finally{d=O}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,z){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var O=d;d=H;try{return z()}finally{d=O}},t.unstable_scheduleCallback=function(H,z,O){var V=t.unstable_now();switch(typeof O=="object"&&O!==null?(O=O.delay,O=typeof O=="number"&&0<O?V+O:V):O=V,H){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=O+te,H={id:c++,callback:z,priorityLevel:H,startTime:O,expirationTime:te,sortIndex:-1},O>V?(H.sortIndex=O,e(u,H),n(l)===null&&H===n(u)&&(E?(f(S),S=-1):E=!0,N(M,O-V))):(H.sortIndex=te,e(l,H),_||v||(_=!0,B(w))),H},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(H){var z=d;return function(){var O=d;d=z;try{return H.apply(this,arguments)}finally{d=O}}}})(gg);mg.exports=gg;var Vx=mg.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Wx=ia,si=Vx;function Me(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var vg=new Set,ma={};function Ms(t,e){co(t,e),co(t+"Capture",e)}function co(t,e){for(ma[t]=e,t=0;t<e.length;t++)vg.add(e[t])}var lr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Cf=Object.prototype.hasOwnProperty,Xx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Np={},Up={};function Yx(t){return Cf.call(Up,t)?!0:Cf.call(Np,t)?!1:Xx.test(t)?Up[t]=!0:(Np[t]=!0,!1)}function qx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function $x(t,e,n,i){if(e===null||typeof e>"u"||qx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Bn(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var xn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){xn[t]=new Bn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];xn[e]=new Bn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){xn[t]=new Bn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){xn[t]=new Bn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){xn[t]=new Bn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){xn[t]=new Bn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){xn[t]=new Bn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){xn[t]=new Bn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){xn[t]=new Bn(t,5,!1,t.toLowerCase(),null,!1,!1)});var _h=/[\-:]([a-z])/g;function xh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(_h,xh);xn[e]=new Bn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(_h,xh);xn[e]=new Bn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(_h,xh);xn[e]=new Bn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){xn[t]=new Bn(t,1,!1,t.toLowerCase(),null,!1,!1)});xn.xlinkHref=new Bn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){xn[t]=new Bn(t,1,!1,t.toLowerCase(),null,!0,!0)});function yh(t,e,n,i){var r=xn.hasOwnProperty(e)?xn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&($x(e,n,r,i)&&(n=null),i||r===null?Yx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var dr=Wx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ya=Symbol.for("react.element"),Ws=Symbol.for("react.portal"),Xs=Symbol.for("react.fragment"),Mh=Symbol.for("react.strict_mode"),Pf=Symbol.for("react.profiler"),_g=Symbol.for("react.provider"),xg=Symbol.for("react.context"),Sh=Symbol.for("react.forward_ref"),Lf=Symbol.for("react.suspense"),If=Symbol.for("react.suspense_list"),Eh=Symbol.for("react.memo"),Mr=Symbol.for("react.lazy"),yg=Symbol.for("react.offscreen"),Fp=Symbol.iterator;function Co(t){return t===null||typeof t!="object"?null:(t=Fp&&t[Fp]||t["@@iterator"],typeof t=="function"?t:null)}var qt=Object.assign,mc;function Jo(t){if(mc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);mc=e&&e[1]||""}return`
`+mc+t}var gc=!1;function vc(t,e){if(!t||gc)return"";gc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{gc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Jo(t):""}function Kx(t){switch(t.tag){case 5:return Jo(t.type);case 16:return Jo("Lazy");case 13:return Jo("Suspense");case 19:return Jo("SuspenseList");case 0:case 2:case 15:return t=vc(t.type,!1),t;case 11:return t=vc(t.type.render,!1),t;case 1:return t=vc(t.type,!0),t;default:return""}}function Df(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Xs:return"Fragment";case Ws:return"Portal";case Pf:return"Profiler";case Mh:return"StrictMode";case Lf:return"Suspense";case If:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case xg:return(t.displayName||"Context")+".Consumer";case _g:return(t._context.displayName||"Context")+".Provider";case Sh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Eh:return e=t.displayName||null,e!==null?e:Df(t.type)||"Memo";case Mr:e=t._payload,t=t._init;try{return Df(t(e))}catch{}}return null}function Zx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Df(e);case 8:return e===Mh?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Br(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Mg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Jx(t){var e=Mg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function qa(t){t._valueTracker||(t._valueTracker=Jx(t))}function Sg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Mg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function lu(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Nf(t,e){var n=e.checked;return qt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Op(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Br(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Eg(t,e){e=e.checked,e!=null&&yh(t,"checked",e,!1)}function Uf(t,e){Eg(t,e);var n=Br(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Ff(t,e.type,n):e.hasOwnProperty("defaultValue")&&Ff(t,e.type,Br(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function kp(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Ff(t,e,n){(e!=="number"||lu(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Qo=Array.isArray;function no(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Br(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Of(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(Me(91));return qt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function zp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(Me(92));if(Qo(n)){if(1<n.length)throw Error(Me(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Br(n)}}function wg(t,e){var n=Br(e.value),i=Br(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Bp(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Tg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function kf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Tg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var $a,Ag=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for($a=$a||document.createElement("div"),$a.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=$a.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function ga(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var sa={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Qx=["Webkit","ms","Moz","O"];Object.keys(sa).forEach(function(t){Qx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),sa[e]=sa[t]})});function Rg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||sa.hasOwnProperty(t)&&sa[t]?(""+e).trim():e+"px"}function bg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Rg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var jx=qt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zf(t,e){if(e){if(jx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(Me(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(Me(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(Me(61))}if(e.style!=null&&typeof e.style!="object")throw Error(Me(62))}}function Bf(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gf=null;function wh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Hf=null,io=null,ro=null;function Gp(t){if(t=Ga(t)){if(typeof Hf!="function")throw Error(Me(280));var e=t.stateNode;e&&(e=ju(e),Hf(t.stateNode,t.type,e))}}function Cg(t){io?ro?ro.push(t):ro=[t]:io=t}function Pg(){if(io){var t=io,e=ro;if(ro=io=null,Gp(t),e)for(t=0;t<e.length;t++)Gp(e[t])}}function Lg(t,e){return t(e)}function Ig(){}var _c=!1;function Dg(t,e,n){if(_c)return t(e,n);_c=!0;try{return Lg(t,e,n)}finally{_c=!1,(io!==null||ro!==null)&&(Ig(),Pg())}}function va(t,e){var n=t.stateNode;if(n===null)return null;var i=ju(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(Me(231,e,typeof n));return n}var Vf=!1;if(lr)try{var Po={};Object.defineProperty(Po,"passive",{get:function(){Vf=!0}}),window.addEventListener("test",Po,Po),window.removeEventListener("test",Po,Po)}catch{Vf=!1}function ey(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(c){this.onError(c)}}var oa=!1,uu=null,cu=!1,Wf=null,ty={onError:function(t){oa=!0,uu=t}};function ny(t,e,n,i,r,s,o,a,l){oa=!1,uu=null,ey.apply(ty,arguments)}function iy(t,e,n,i,r,s,o,a,l){if(ny.apply(this,arguments),oa){if(oa){var u=uu;oa=!1,uu=null}else throw Error(Me(198));cu||(cu=!0,Wf=u)}}function Ss(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Ng(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Hp(t){if(Ss(t)!==t)throw Error(Me(188))}function ry(t){var e=t.alternate;if(!e){if(e=Ss(t),e===null)throw Error(Me(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Hp(r),t;if(s===i)return Hp(r),e;s=s.sibling}throw Error(Me(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(Me(189))}}if(n.alternate!==i)throw Error(Me(190))}if(n.tag!==3)throw Error(Me(188));return n.stateNode.current===n?t:e}function Ug(t){return t=ry(t),t!==null?Fg(t):null}function Fg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Fg(t);if(e!==null)return e;t=t.sibling}return null}var Og=si.unstable_scheduleCallback,Vp=si.unstable_cancelCallback,sy=si.unstable_shouldYield,oy=si.unstable_requestPaint,Jt=si.unstable_now,ay=si.unstable_getCurrentPriorityLevel,Th=si.unstable_ImmediatePriority,kg=si.unstable_UserBlockingPriority,fu=si.unstable_NormalPriority,ly=si.unstable_LowPriority,zg=si.unstable_IdlePriority,Ku=null,Gi=null;function uy(t){if(Gi&&typeof Gi.onCommitFiberRoot=="function")try{Gi.onCommitFiberRoot(Ku,t,void 0,(t.current.flags&128)===128)}catch{}}var bi=Math.clz32?Math.clz32:dy,cy=Math.log,fy=Math.LN2;function dy(t){return t>>>=0,t===0?32:31-(cy(t)/fy|0)|0}var Ka=64,Za=4194304;function jo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function du(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=jo(a):(s&=o,s!==0&&(i=jo(s)))}else o=n&~r,o!==0?i=jo(o):s!==0&&(i=jo(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-bi(e),r=1<<n,i|=t[n],e&=~r;return i}function hy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function py(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-bi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=hy(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Xf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Bg(){var t=Ka;return Ka<<=1,!(Ka&4194240)&&(Ka=64),t}function xc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function za(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-bi(e),t[e]=n}function my(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-bi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Ah(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-bi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Lt=0;function Gg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Hg,Rh,Vg,Wg,Xg,Yf=!1,Ja=[],Ir=null,Dr=null,Nr=null,_a=new Map,xa=new Map,wr=[],gy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Wp(t,e){switch(t){case"focusin":case"focusout":Ir=null;break;case"dragenter":case"dragleave":Dr=null;break;case"mouseover":case"mouseout":Nr=null;break;case"pointerover":case"pointerout":_a.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":xa.delete(e.pointerId)}}function Lo(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Ga(e),e!==null&&Rh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function vy(t,e,n,i,r){switch(e){case"focusin":return Ir=Lo(Ir,t,e,n,i,r),!0;case"dragenter":return Dr=Lo(Dr,t,e,n,i,r),!0;case"mouseover":return Nr=Lo(Nr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return _a.set(s,Lo(_a.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,xa.set(s,Lo(xa.get(s)||null,t,e,n,i,r)),!0}return!1}function Yg(t){var e=as(t.target);if(e!==null){var n=Ss(e);if(n!==null){if(e=n.tag,e===13){if(e=Ng(n),e!==null){t.blockedOn=e,Xg(t.priority,function(){Vg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Xl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=qf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Gf=i,n.target.dispatchEvent(i),Gf=null}else return e=Ga(n),e!==null&&Rh(e),t.blockedOn=n,!1;e.shift()}return!0}function Xp(t,e,n){Xl(t)&&n.delete(e)}function _y(){Yf=!1,Ir!==null&&Xl(Ir)&&(Ir=null),Dr!==null&&Xl(Dr)&&(Dr=null),Nr!==null&&Xl(Nr)&&(Nr=null),_a.forEach(Xp),xa.forEach(Xp)}function Io(t,e){t.blockedOn===e&&(t.blockedOn=null,Yf||(Yf=!0,si.unstable_scheduleCallback(si.unstable_NormalPriority,_y)))}function ya(t){function e(r){return Io(r,t)}if(0<Ja.length){Io(Ja[0],t);for(var n=1;n<Ja.length;n++){var i=Ja[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ir!==null&&Io(Ir,t),Dr!==null&&Io(Dr,t),Nr!==null&&Io(Nr,t),_a.forEach(e),xa.forEach(e),n=0;n<wr.length;n++)i=wr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<wr.length&&(n=wr[0],n.blockedOn===null);)Yg(n),n.blockedOn===null&&wr.shift()}var so=dr.ReactCurrentBatchConfig,hu=!0;function xy(t,e,n,i){var r=Lt,s=so.transition;so.transition=null;try{Lt=1,bh(t,e,n,i)}finally{Lt=r,so.transition=s}}function yy(t,e,n,i){var r=Lt,s=so.transition;so.transition=null;try{Lt=4,bh(t,e,n,i)}finally{Lt=r,so.transition=s}}function bh(t,e,n,i){if(hu){var r=qf(t,e,n,i);if(r===null)Cc(t,e,i,pu,n),Wp(t,i);else if(vy(r,t,e,n,i))i.stopPropagation();else if(Wp(t,i),e&4&&-1<gy.indexOf(t)){for(;r!==null;){var s=Ga(r);if(s!==null&&Hg(s),s=qf(t,e,n,i),s===null&&Cc(t,e,i,pu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Cc(t,e,i,null,n)}}var pu=null;function qf(t,e,n,i){if(pu=null,t=wh(i),t=as(t),t!==null)if(e=Ss(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Ng(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return pu=t,null}function qg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ay()){case Th:return 1;case kg:return 4;case fu:case ly:return 16;case zg:return 536870912;default:return 16}default:return 16}}var Rr=null,Ch=null,Yl=null;function $g(){if(Yl)return Yl;var t,e=Ch,n=e.length,i,r="value"in Rr?Rr.value:Rr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Yl=r.slice(t,1<i?1-i:void 0)}function ql(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Qa(){return!0}function Yp(){return!1}function ai(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Qa:Yp,this.isPropagationStopped=Yp,this}return qt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qa)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qa)},persist:function(){},isPersistent:Qa}),e}var wo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ph=ai(wo),Ba=qt({},wo,{view:0,detail:0}),My=ai(Ba),yc,Mc,Do,Zu=qt({},Ba,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Lh,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Do&&(Do&&t.type==="mousemove"?(yc=t.screenX-Do.screenX,Mc=t.screenY-Do.screenY):Mc=yc=0,Do=t),yc)},movementY:function(t){return"movementY"in t?t.movementY:Mc}}),qp=ai(Zu),Sy=qt({},Zu,{dataTransfer:0}),Ey=ai(Sy),wy=qt({},Ba,{relatedTarget:0}),Sc=ai(wy),Ty=qt({},wo,{animationName:0,elapsedTime:0,pseudoElement:0}),Ay=ai(Ty),Ry=qt({},wo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),by=ai(Ry),Cy=qt({},wo,{data:0}),$p=ai(Cy),Py={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ly={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Iy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Dy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Iy[t])?!!e[t]:!1}function Lh(){return Dy}var Ny=qt({},Ba,{key:function(t){if(t.key){var e=Py[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ly[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Lh,charCode:function(t){return t.type==="keypress"?ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Uy=ai(Ny),Fy=qt({},Zu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Kp=ai(Fy),Oy=qt({},Ba,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Lh}),ky=ai(Oy),zy=qt({},wo,{propertyName:0,elapsedTime:0,pseudoElement:0}),By=ai(zy),Gy=qt({},Zu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Hy=ai(Gy),Vy=[9,13,27,32],Ih=lr&&"CompositionEvent"in window,aa=null;lr&&"documentMode"in document&&(aa=document.documentMode);var Wy=lr&&"TextEvent"in window&&!aa,Kg=lr&&(!Ih||aa&&8<aa&&11>=aa),Zp=" ",Jp=!1;function Zg(t,e){switch(t){case"keyup":return Vy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Jg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ys=!1;function Xy(t,e){switch(t){case"compositionend":return Jg(e);case"keypress":return e.which!==32?null:(Jp=!0,Zp);case"textInput":return t=e.data,t===Zp&&Jp?null:t;default:return null}}function Yy(t,e){if(Ys)return t==="compositionend"||!Ih&&Zg(t,e)?(t=$g(),Yl=Ch=Rr=null,Ys=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Kg&&e.locale!=="ko"?null:e.data;default:return null}}var qy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!qy[t.type]:e==="textarea"}function Qg(t,e,n,i){Cg(i),e=mu(e,"onChange"),0<e.length&&(n=new Ph("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var la=null,Ma=null;function $y(t){uv(t,0)}function Ju(t){var e=Ks(t);if(Sg(e))return t}function Ky(t,e){if(t==="change")return e}var jg=!1;if(lr){var Ec;if(lr){var wc="oninput"in document;if(!wc){var jp=document.createElement("div");jp.setAttribute("oninput","return;"),wc=typeof jp.oninput=="function"}Ec=wc}else Ec=!1;jg=Ec&&(!document.documentMode||9<document.documentMode)}function em(){la&&(la.detachEvent("onpropertychange",ev),Ma=la=null)}function ev(t){if(t.propertyName==="value"&&Ju(Ma)){var e=[];Qg(e,Ma,t,wh(t)),Dg($y,e)}}function Zy(t,e,n){t==="focusin"?(em(),la=e,Ma=n,la.attachEvent("onpropertychange",ev)):t==="focusout"&&em()}function Jy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ju(Ma)}function Qy(t,e){if(t==="click")return Ju(e)}function jy(t,e){if(t==="input"||t==="change")return Ju(e)}function eM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Pi=typeof Object.is=="function"?Object.is:eM;function Sa(t,e){if(Pi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Cf.call(e,r)||!Pi(t[r],e[r]))return!1}return!0}function tm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function nm(t,e){var n=tm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=tm(n)}}function tv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?tv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function nv(){for(var t=window,e=lu();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=lu(t.document)}return e}function Dh(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function tM(t){var e=nv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&tv(n.ownerDocument.documentElement,n)){if(i!==null&&Dh(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=nm(n,s);var o=nm(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var nM=lr&&"documentMode"in document&&11>=document.documentMode,qs=null,$f=null,ua=null,Kf=!1;function im(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Kf||qs==null||qs!==lu(i)||(i=qs,"selectionStart"in i&&Dh(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ua&&Sa(ua,i)||(ua=i,i=mu($f,"onSelect"),0<i.length&&(e=new Ph("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=qs)))}function ja(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var $s={animationend:ja("Animation","AnimationEnd"),animationiteration:ja("Animation","AnimationIteration"),animationstart:ja("Animation","AnimationStart"),transitionend:ja("Transition","TransitionEnd")},Tc={},iv={};lr&&(iv=document.createElement("div").style,"AnimationEvent"in window||(delete $s.animationend.animation,delete $s.animationiteration.animation,delete $s.animationstart.animation),"TransitionEvent"in window||delete $s.transitionend.transition);function Qu(t){if(Tc[t])return Tc[t];if(!$s[t])return t;var e=$s[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in iv)return Tc[t]=e[n];return t}var rv=Qu("animationend"),sv=Qu("animationiteration"),ov=Qu("animationstart"),av=Qu("transitionend"),lv=new Map,rm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Wr(t,e){lv.set(t,e),Ms(e,[t])}for(var Ac=0;Ac<rm.length;Ac++){var Rc=rm[Ac],iM=Rc.toLowerCase(),rM=Rc[0].toUpperCase()+Rc.slice(1);Wr(iM,"on"+rM)}Wr(rv,"onAnimationEnd");Wr(sv,"onAnimationIteration");Wr(ov,"onAnimationStart");Wr("dblclick","onDoubleClick");Wr("focusin","onFocus");Wr("focusout","onBlur");Wr(av,"onTransitionEnd");co("onMouseEnter",["mouseout","mouseover"]);co("onMouseLeave",["mouseout","mouseover"]);co("onPointerEnter",["pointerout","pointerover"]);co("onPointerLeave",["pointerout","pointerover"]);Ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ms("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ea="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),sM=new Set("cancel close invalid load scroll toggle".split(" ").concat(ea));function sm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,iy(i,e,void 0,t),t.currentTarget=null}function uv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;sm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;sm(r,a,u),s=l}}}if(cu)throw t=Wf,cu=!1,Wf=null,t}function zt(t,e){var n=e[ed];n===void 0&&(n=e[ed]=new Set);var i=t+"__bubble";n.has(i)||(cv(e,t,2,!1),n.add(i))}function bc(t,e,n){var i=0;e&&(i|=4),cv(n,t,i,e)}var el="_reactListening"+Math.random().toString(36).slice(2);function Ea(t){if(!t[el]){t[el]=!0,vg.forEach(function(n){n!=="selectionchange"&&(sM.has(n)||bc(n,!1,t),bc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[el]||(e[el]=!0,bc("selectionchange",!1,e))}}function cv(t,e,n,i){switch(qg(e)){case 1:var r=xy;break;case 4:r=yy;break;default:r=bh}n=r.bind(null,e,n,t),r=void 0,!Vf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Cc(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=as(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Dg(function(){var u=s,c=wh(n),m=[];e:{var d=lv.get(t);if(d!==void 0){var v=Ph,_=t;switch(t){case"keypress":if(ql(n)===0)break e;case"keydown":case"keyup":v=Uy;break;case"focusin":_="focus",v=Sc;break;case"focusout":_="blur",v=Sc;break;case"beforeblur":case"afterblur":v=Sc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=qp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=Ey;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=ky;break;case rv:case sv:case ov:v=Ay;break;case av:v=By;break;case"scroll":v=My;break;case"wheel":v=Hy;break;case"copy":case"cut":case"paste":v=by;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Kp}var E=(e&4)!==0,y=!E&&t==="scroll",f=E?d!==null?d+"Capture":null:d;E=[];for(var p=u,g;p!==null;){g=p;var M=g.stateNode;if(g.tag===5&&M!==null&&(g=M,f!==null&&(M=va(p,f),M!=null&&E.push(wa(p,M,g)))),y)break;p=p.return}0<E.length&&(d=new v(d,_,null,n,c),m.push({event:d,listeners:E}))}}if(!(e&7)){e:{if(d=t==="mouseover"||t==="pointerover",v=t==="mouseout"||t==="pointerout",d&&n!==Gf&&(_=n.relatedTarget||n.fromElement)&&(as(_)||_[ur]))break e;if((v||d)&&(d=c.window===c?c:(d=c.ownerDocument)?d.defaultView||d.parentWindow:window,v?(_=n.relatedTarget||n.toElement,v=u,_=_?as(_):null,_!==null&&(y=Ss(_),_!==y||_.tag!==5&&_.tag!==6)&&(_=null)):(v=null,_=u),v!==_)){if(E=qp,M="onMouseLeave",f="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(E=Kp,M="onPointerLeave",f="onPointerEnter",p="pointer"),y=v==null?d:Ks(v),g=_==null?d:Ks(_),d=new E(M,p+"leave",v,n,c),d.target=y,d.relatedTarget=g,M=null,as(c)===u&&(E=new E(f,p+"enter",_,n,c),E.target=g,E.relatedTarget=y,M=E),y=M,v&&_)t:{for(E=v,f=_,p=0,g=E;g;g=Ts(g))p++;for(g=0,M=f;M;M=Ts(M))g++;for(;0<p-g;)E=Ts(E),p--;for(;0<g-p;)f=Ts(f),g--;for(;p--;){if(E===f||f!==null&&E===f.alternate)break t;E=Ts(E),f=Ts(f)}E=null}else E=null;v!==null&&om(m,d,v,E,!1),_!==null&&y!==null&&om(m,y,_,E,!0)}}e:{if(d=u?Ks(u):window,v=d.nodeName&&d.nodeName.toLowerCase(),v==="select"||v==="input"&&d.type==="file")var w=Ky;else if(Qp(d))if(jg)w=jy;else{w=Jy;var x=Zy}else(v=d.nodeName)&&v.toLowerCase()==="input"&&(d.type==="checkbox"||d.type==="radio")&&(w=Qy);if(w&&(w=w(t,u))){Qg(m,w,n,c);break e}x&&x(t,d,u),t==="focusout"&&(x=d._wrapperState)&&x.controlled&&d.type==="number"&&Ff(d,"number",d.value)}switch(x=u?Ks(u):window,t){case"focusin":(Qp(x)||x.contentEditable==="true")&&(qs=x,$f=u,ua=null);break;case"focusout":ua=$f=qs=null;break;case"mousedown":Kf=!0;break;case"contextmenu":case"mouseup":case"dragend":Kf=!1,im(m,n,c);break;case"selectionchange":if(nM)break;case"keydown":case"keyup":im(m,n,c)}var h;if(Ih)e:{switch(t){case"compositionstart":var S="onCompositionStart";break e;case"compositionend":S="onCompositionEnd";break e;case"compositionupdate":S="onCompositionUpdate";break e}S=void 0}else Ys?Zg(t,n)&&(S="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(S="onCompositionStart");S&&(Kg&&n.locale!=="ko"&&(Ys||S!=="onCompositionStart"?S==="onCompositionEnd"&&Ys&&(h=$g()):(Rr=c,Ch="value"in Rr?Rr.value:Rr.textContent,Ys=!0)),x=mu(u,S),0<x.length&&(S=new $p(S,t,null,n,c),m.push({event:S,listeners:x}),h?S.data=h:(h=Jg(n),h!==null&&(S.data=h)))),(h=Wy?Xy(t,n):Yy(t,n))&&(u=mu(u,"onBeforeInput"),0<u.length&&(c=new $p("onBeforeInput","beforeinput",null,n,c),m.push({event:c,listeners:u}),c.data=h))}uv(m,e)})}function wa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function mu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=va(t,n),s!=null&&i.unshift(wa(t,s,r)),s=va(t,e),s!=null&&i.push(wa(t,s,r))),t=t.return}return i}function Ts(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function om(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=va(n,s),l!=null&&o.unshift(wa(n,l,a))):r||(l=va(n,s),l!=null&&o.push(wa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var oM=/\r\n?/g,aM=/\u0000|\uFFFD/g;function am(t){return(typeof t=="string"?t:""+t).replace(oM,`
`).replace(aM,"")}function tl(t,e,n){if(e=am(e),am(t)!==e&&n)throw Error(Me(425))}function gu(){}var Zf=null,Jf=null;function Qf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var jf=typeof setTimeout=="function"?setTimeout:void 0,lM=typeof clearTimeout=="function"?clearTimeout:void 0,lm=typeof Promise=="function"?Promise:void 0,uM=typeof queueMicrotask=="function"?queueMicrotask:typeof lm<"u"?function(t){return lm.resolve(null).then(t).catch(cM)}:jf;function cM(t){setTimeout(function(){throw t})}function Pc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ya(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ya(e)}function Ur(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function um(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var To=Math.random().toString(36).slice(2),zi="__reactFiber$"+To,Ta="__reactProps$"+To,ur="__reactContainer$"+To,ed="__reactEvents$"+To,fM="__reactListeners$"+To,dM="__reactHandles$"+To;function as(t){var e=t[zi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ur]||n[zi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=um(t);t!==null;){if(n=t[zi])return n;t=um(t)}return e}t=n,n=t.parentNode}return null}function Ga(t){return t=t[zi]||t[ur],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ks(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(Me(33))}function ju(t){return t[Ta]||null}var td=[],Zs=-1;function Xr(t){return{current:t}}function Bt(t){0>Zs||(t.current=td[Zs],td[Zs]=null,Zs--)}function Ot(t,e){Zs++,td[Zs]=t.current,t.current=e}var Gr={},Pn=Xr(Gr),Yn=Xr(!1),hs=Gr;function fo(t,e){var n=t.type.contextTypes;if(!n)return Gr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function qn(t){return t=t.childContextTypes,t!=null}function vu(){Bt(Yn),Bt(Pn)}function cm(t,e,n){if(Pn.current!==Gr)throw Error(Me(168));Ot(Pn,e),Ot(Yn,n)}function fv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(Me(108,Zx(t)||"Unknown",r));return qt({},n,i)}function _u(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Gr,hs=Pn.current,Ot(Pn,t),Ot(Yn,Yn.current),!0}function fm(t,e,n){var i=t.stateNode;if(!i)throw Error(Me(169));n?(t=fv(t,e,hs),i.__reactInternalMemoizedMergedChildContext=t,Bt(Yn),Bt(Pn),Ot(Pn,t)):Bt(Yn),Ot(Yn,n)}var tr=null,ec=!1,Lc=!1;function dv(t){tr===null?tr=[t]:tr.push(t)}function hM(t){ec=!0,dv(t)}function Yr(){if(!Lc&&tr!==null){Lc=!0;var t=0,e=Lt;try{var n=tr;for(Lt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}tr=null,ec=!1}catch(r){throw tr!==null&&(tr=tr.slice(t+1)),Og(Th,Yr),r}finally{Lt=e,Lc=!1}}return null}var Js=[],Qs=0,xu=null,yu=0,ui=[],ci=0,ps=null,nr=1,ir="";function is(t,e){Js[Qs++]=yu,Js[Qs++]=xu,xu=t,yu=e}function hv(t,e,n){ui[ci++]=nr,ui[ci++]=ir,ui[ci++]=ps,ps=t;var i=nr;t=ir;var r=32-bi(i)-1;i&=~(1<<r),n+=1;var s=32-bi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,nr=1<<32-bi(e)+r|n<<r|i,ir=s+t}else nr=1<<s|n<<r|i,ir=t}function Nh(t){t.return!==null&&(is(t,1),hv(t,1,0))}function Uh(t){for(;t===xu;)xu=Js[--Qs],Js[Qs]=null,yu=Js[--Qs],Js[Qs]=null;for(;t===ps;)ps=ui[--ci],ui[ci]=null,ir=ui[--ci],ui[ci]=null,nr=ui[--ci],ui[ci]=null}var ii=null,ni=null,Gt=!1,Ti=null;function pv(t,e){var n=di(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function dm(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,ii=t,ni=Ur(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,ii=t,ni=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ps!==null?{id:nr,overflow:ir}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=di(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,ii=t,ni=null,!0):!1;default:return!1}}function nd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function id(t){if(Gt){var e=ni;if(e){var n=e;if(!dm(t,e)){if(nd(t))throw Error(Me(418));e=Ur(n.nextSibling);var i=ii;e&&dm(t,e)?pv(i,n):(t.flags=t.flags&-4097|2,Gt=!1,ii=t)}}else{if(nd(t))throw Error(Me(418));t.flags=t.flags&-4097|2,Gt=!1,ii=t}}}function hm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;ii=t}function nl(t){if(t!==ii)return!1;if(!Gt)return hm(t),Gt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Qf(t.type,t.memoizedProps)),e&&(e=ni)){if(nd(t))throw mv(),Error(Me(418));for(;e;)pv(t,e),e=Ur(e.nextSibling)}if(hm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(Me(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){ni=Ur(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}ni=null}}else ni=ii?Ur(t.stateNode.nextSibling):null;return!0}function mv(){for(var t=ni;t;)t=Ur(t.nextSibling)}function ho(){ni=ii=null,Gt=!1}function Fh(t){Ti===null?Ti=[t]:Ti.push(t)}var pM=dr.ReactCurrentBatchConfig;function No(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(Me(309));var i=n.stateNode}if(!i)throw Error(Me(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(Me(284));if(!n._owner)throw Error(Me(290,t))}return t}function il(t,e){throw t=Object.prototype.toString.call(e),Error(Me(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function pm(t){var e=t._init;return e(t._payload)}function gv(t){function e(f,p){if(t){var g=f.deletions;g===null?(f.deletions=[p],f.flags|=16):g.push(p)}}function n(f,p){if(!t)return null;for(;p!==null;)e(f,p),p=p.sibling;return null}function i(f,p){for(f=new Map;p!==null;)p.key!==null?f.set(p.key,p):f.set(p.index,p),p=p.sibling;return f}function r(f,p){return f=zr(f,p),f.index=0,f.sibling=null,f}function s(f,p,g){return f.index=g,t?(g=f.alternate,g!==null?(g=g.index,g<p?(f.flags|=2,p):g):(f.flags|=2,p)):(f.flags|=1048576,p)}function o(f){return t&&f.alternate===null&&(f.flags|=2),f}function a(f,p,g,M){return p===null||p.tag!==6?(p=kc(g,f.mode,M),p.return=f,p):(p=r(p,g),p.return=f,p)}function l(f,p,g,M){var w=g.type;return w===Xs?c(f,p,g.props.children,M,g.key):p!==null&&(p.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Mr&&pm(w)===p.type)?(M=r(p,g.props),M.ref=No(f,p,g),M.return=f,M):(M=eu(g.type,g.key,g.props,null,f.mode,M),M.ref=No(f,p,g),M.return=f,M)}function u(f,p,g,M){return p===null||p.tag!==4||p.stateNode.containerInfo!==g.containerInfo||p.stateNode.implementation!==g.implementation?(p=zc(g,f.mode,M),p.return=f,p):(p=r(p,g.children||[]),p.return=f,p)}function c(f,p,g,M,w){return p===null||p.tag!==7?(p=ds(g,f.mode,M,w),p.return=f,p):(p=r(p,g),p.return=f,p)}function m(f,p,g){if(typeof p=="string"&&p!==""||typeof p=="number")return p=kc(""+p,f.mode,g),p.return=f,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ya:return g=eu(p.type,p.key,p.props,null,f.mode,g),g.ref=No(f,null,p),g.return=f,g;case Ws:return p=zc(p,f.mode,g),p.return=f,p;case Mr:var M=p._init;return m(f,M(p._payload),g)}if(Qo(p)||Co(p))return p=ds(p,f.mode,g,null),p.return=f,p;il(f,p)}return null}function d(f,p,g,M){var w=p!==null?p.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return w!==null?null:a(f,p,""+g,M);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ya:return g.key===w?l(f,p,g,M):null;case Ws:return g.key===w?u(f,p,g,M):null;case Mr:return w=g._init,d(f,p,w(g._payload),M)}if(Qo(g)||Co(g))return w!==null?null:c(f,p,g,M,null);il(f,g)}return null}function v(f,p,g,M,w){if(typeof M=="string"&&M!==""||typeof M=="number")return f=f.get(g)||null,a(p,f,""+M,w);if(typeof M=="object"&&M!==null){switch(M.$$typeof){case Ya:return f=f.get(M.key===null?g:M.key)||null,l(p,f,M,w);case Ws:return f=f.get(M.key===null?g:M.key)||null,u(p,f,M,w);case Mr:var x=M._init;return v(f,p,g,x(M._payload),w)}if(Qo(M)||Co(M))return f=f.get(g)||null,c(p,f,M,w,null);il(p,M)}return null}function _(f,p,g,M){for(var w=null,x=null,h=p,S=p=0,R=null;h!==null&&S<g.length;S++){h.index>S?(R=h,h=null):R=h.sibling;var b=d(f,h,g[S],M);if(b===null){h===null&&(h=R);break}t&&h&&b.alternate===null&&e(f,h),p=s(b,p,S),x===null?w=b:x.sibling=b,x=b,h=R}if(S===g.length)return n(f,h),Gt&&is(f,S),w;if(h===null){for(;S<g.length;S++)h=m(f,g[S],M),h!==null&&(p=s(h,p,S),x===null?w=h:x.sibling=h,x=h);return Gt&&is(f,S),w}for(h=i(f,h);S<g.length;S++)R=v(h,f,S,g[S],M),R!==null&&(t&&R.alternate!==null&&h.delete(R.key===null?S:R.key),p=s(R,p,S),x===null?w=R:x.sibling=R,x=R);return t&&h.forEach(function(P){return e(f,P)}),Gt&&is(f,S),w}function E(f,p,g,M){var w=Co(g);if(typeof w!="function")throw Error(Me(150));if(g=w.call(g),g==null)throw Error(Me(151));for(var x=w=null,h=p,S=p=0,R=null,b=g.next();h!==null&&!b.done;S++,b=g.next()){h.index>S?(R=h,h=null):R=h.sibling;var P=d(f,h,b.value,M);if(P===null){h===null&&(h=R);break}t&&h&&P.alternate===null&&e(f,h),p=s(P,p,S),x===null?w=P:x.sibling=P,x=P,h=R}if(b.done)return n(f,h),Gt&&is(f,S),w;if(h===null){for(;!b.done;S++,b=g.next())b=m(f,b.value,M),b!==null&&(p=s(b,p,S),x===null?w=b:x.sibling=b,x=b);return Gt&&is(f,S),w}for(h=i(f,h);!b.done;S++,b=g.next())b=v(h,f,S,b.value,M),b!==null&&(t&&b.alternate!==null&&h.delete(b.key===null?S:b.key),p=s(b,p,S),x===null?w=b:x.sibling=b,x=b);return t&&h.forEach(function(D){return e(f,D)}),Gt&&is(f,S),w}function y(f,p,g,M){if(typeof g=="object"&&g!==null&&g.type===Xs&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Ya:e:{for(var w=g.key,x=p;x!==null;){if(x.key===w){if(w=g.type,w===Xs){if(x.tag===7){n(f,x.sibling),p=r(x,g.props.children),p.return=f,f=p;break e}}else if(x.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===Mr&&pm(w)===x.type){n(f,x.sibling),p=r(x,g.props),p.ref=No(f,x,g),p.return=f,f=p;break e}n(f,x);break}else e(f,x);x=x.sibling}g.type===Xs?(p=ds(g.props.children,f.mode,M,g.key),p.return=f,f=p):(M=eu(g.type,g.key,g.props,null,f.mode,M),M.ref=No(f,p,g),M.return=f,f=M)}return o(f);case Ws:e:{for(x=g.key;p!==null;){if(p.key===x)if(p.tag===4&&p.stateNode.containerInfo===g.containerInfo&&p.stateNode.implementation===g.implementation){n(f,p.sibling),p=r(p,g.children||[]),p.return=f,f=p;break e}else{n(f,p);break}else e(f,p);p=p.sibling}p=zc(g,f.mode,M),p.return=f,f=p}return o(f);case Mr:return x=g._init,y(f,p,x(g._payload),M)}if(Qo(g))return _(f,p,g,M);if(Co(g))return E(f,p,g,M);il(f,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,p!==null&&p.tag===6?(n(f,p.sibling),p=r(p,g),p.return=f,f=p):(n(f,p),p=kc(g,f.mode,M),p.return=f,f=p),o(f)):n(f,p)}return y}var po=gv(!0),vv=gv(!1),Mu=Xr(null),Su=null,js=null,Oh=null;function kh(){Oh=js=Su=null}function zh(t){var e=Mu.current;Bt(Mu),t._currentValue=e}function rd(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function oo(t,e){Su=t,Oh=js=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Wn=!0),t.firstContext=null)}function pi(t){var e=t._currentValue;if(Oh!==t)if(t={context:t,memoizedValue:e,next:null},js===null){if(Su===null)throw Error(Me(308));js=t,Su.dependencies={lanes:0,firstContext:t}}else js=js.next=t;return e}var ls=null;function Bh(t){ls===null?ls=[t]:ls.push(t)}function _v(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Bh(e)):(n.next=r.next,r.next=n),e.interleaved=n,cr(t,i)}function cr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Sr=!1;function Gh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function xv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function sr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Fr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Et&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,cr(t,n)}return r=i.interleaved,r===null?(e.next=e,Bh(i)):(e.next=r.next,r.next=e),i.interleaved=e,cr(t,n)}function $l(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ah(t,n)}}function mm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Eu(t,e,n,i){var r=t.updateQueue;Sr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var c=t.alternate;c!==null&&(c=c.updateQueue,a=c.lastBaseUpdate,a!==o&&(a===null?c.firstBaseUpdate=u:a.next=u,c.lastBaseUpdate=l))}if(s!==null){var m=r.baseState;o=0,c=u=l=null,a=s;do{var d=a.lane,v=a.eventTime;if((i&d)===d){c!==null&&(c=c.next={eventTime:v,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,E=a;switch(d=e,v=n,E.tag){case 1:if(_=E.payload,typeof _=="function"){m=_.call(v,m,d);break e}m=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=E.payload,d=typeof _=="function"?_.call(v,m,d):_,d==null)break e;m=qt({},m,d);break e;case 2:Sr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,d=r.effects,d===null?r.effects=[a]:d.push(a))}else v={eventTime:v,lane:d,tag:a.tag,payload:a.payload,callback:a.callback,next:null},c===null?(u=c=v,l=m):c=c.next=v,o|=d;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;d=a,a=d.next,d.next=null,r.lastBaseUpdate=d,r.shared.pending=null}}while(!0);if(c===null&&(l=m),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=c,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);gs|=o,t.lanes=o,t.memoizedState=m}}function gm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(Me(191,r));r.call(i)}}}var Ha={},Hi=Xr(Ha),Aa=Xr(Ha),Ra=Xr(Ha);function us(t){if(t===Ha)throw Error(Me(174));return t}function Hh(t,e){switch(Ot(Ra,e),Ot(Aa,t),Ot(Hi,Ha),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:kf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=kf(e,t)}Bt(Hi),Ot(Hi,e)}function mo(){Bt(Hi),Bt(Aa),Bt(Ra)}function yv(t){us(Ra.current);var e=us(Hi.current),n=kf(e,t.type);e!==n&&(Ot(Aa,t),Ot(Hi,n))}function Vh(t){Aa.current===t&&(Bt(Hi),Bt(Aa))}var Wt=Xr(0);function wu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Ic=[];function Wh(){for(var t=0;t<Ic.length;t++)Ic[t]._workInProgressVersionPrimary=null;Ic.length=0}var Kl=dr.ReactCurrentDispatcher,Dc=dr.ReactCurrentBatchConfig,ms=0,Yt=null,nn=null,dn=null,Tu=!1,ca=!1,ba=0,mM=0;function wn(){throw Error(Me(321))}function Xh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Pi(t[n],e[n]))return!1;return!0}function Yh(t,e,n,i,r,s){if(ms=s,Yt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Kl.current=t===null||t.memoizedState===null?xM:yM,t=n(i,r),ca){s=0;do{if(ca=!1,ba=0,25<=s)throw Error(Me(301));s+=1,dn=nn=null,e.updateQueue=null,Kl.current=MM,t=n(i,r)}while(ca)}if(Kl.current=Au,e=nn!==null&&nn.next!==null,ms=0,dn=nn=Yt=null,Tu=!1,e)throw Error(Me(300));return t}function qh(){var t=ba!==0;return ba=0,t}function Oi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return dn===null?Yt.memoizedState=dn=t:dn=dn.next=t,dn}function mi(){if(nn===null){var t=Yt.alternate;t=t!==null?t.memoizedState:null}else t=nn.next;var e=dn===null?Yt.memoizedState:dn.next;if(e!==null)dn=e,nn=t;else{if(t===null)throw Error(Me(310));nn=t,t={memoizedState:nn.memoizedState,baseState:nn.baseState,baseQueue:nn.baseQueue,queue:nn.queue,next:null},dn===null?Yt.memoizedState=dn=t:dn=dn.next=t}return dn}function Ca(t,e){return typeof e=="function"?e(t):e}function Nc(t){var e=mi(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=nn,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var c=u.lane;if((ms&c)===c)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var m={lane:c,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=m,o=i):l=l.next=m,Yt.lanes|=c,gs|=c}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Pi(i,e.memoizedState)||(Wn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,Yt.lanes|=s,gs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Uc(t){var e=mi(),n=e.queue;if(n===null)throw Error(Me(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Pi(s,e.memoizedState)||(Wn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Mv(){}function Sv(t,e){var n=Yt,i=mi(),r=e(),s=!Pi(i.memoizedState,r);if(s&&(i.memoizedState=r,Wn=!0),i=i.queue,$h(Tv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||dn!==null&&dn.memoizedState.tag&1){if(n.flags|=2048,Pa(9,wv.bind(null,n,i,r,e),void 0,null),pn===null)throw Error(Me(349));ms&30||Ev(n,e,r)}return r}function Ev(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Yt.updateQueue,e===null?(e={lastEffect:null,stores:null},Yt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function wv(t,e,n,i){e.value=n,e.getSnapshot=i,Av(e)&&Rv(t)}function Tv(t,e,n){return n(function(){Av(e)&&Rv(t)})}function Av(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Pi(t,n)}catch{return!0}}function Rv(t){var e=cr(t,1);e!==null&&Ci(e,t,1,-1)}function vm(t){var e=Oi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ca,lastRenderedState:t},e.queue=t,t=t.dispatch=_M.bind(null,Yt,t),[e.memoizedState,t]}function Pa(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Yt.updateQueue,e===null?(e={lastEffect:null,stores:null},Yt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function bv(){return mi().memoizedState}function Zl(t,e,n,i){var r=Oi();Yt.flags|=t,r.memoizedState=Pa(1|e,n,void 0,i===void 0?null:i)}function tc(t,e,n,i){var r=mi();i=i===void 0?null:i;var s=void 0;if(nn!==null){var o=nn.memoizedState;if(s=o.destroy,i!==null&&Xh(i,o.deps)){r.memoizedState=Pa(e,n,s,i);return}}Yt.flags|=t,r.memoizedState=Pa(1|e,n,s,i)}function _m(t,e){return Zl(8390656,8,t,e)}function $h(t,e){return tc(2048,8,t,e)}function Cv(t,e){return tc(4,2,t,e)}function Pv(t,e){return tc(4,4,t,e)}function Lv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Iv(t,e,n){return n=n!=null?n.concat([t]):null,tc(4,4,Lv.bind(null,e,t),n)}function Kh(){}function Dv(t,e){var n=mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Nv(t,e){var n=mi();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Xh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Uv(t,e,n){return ms&21?(Pi(n,e)||(n=Bg(),Yt.lanes|=n,gs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Wn=!0),t.memoizedState=n)}function gM(t,e){var n=Lt;Lt=n!==0&&4>n?n:4,t(!0);var i=Dc.transition;Dc.transition={};try{t(!1),e()}finally{Lt=n,Dc.transition=i}}function Fv(){return mi().memoizedState}function vM(t,e,n){var i=kr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Ov(t))kv(e,n);else if(n=_v(t,e,n,i),n!==null){var r=Fn();Ci(n,t,i,r),zv(n,e,i)}}function _M(t,e,n){var i=kr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ov(t))kv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Pi(a,o)){var l=e.interleaved;l===null?(r.next=r,Bh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=_v(t,e,r,i),n!==null&&(r=Fn(),Ci(n,t,i,r),zv(n,e,i))}}function Ov(t){var e=t.alternate;return t===Yt||e!==null&&e===Yt}function kv(t,e){ca=Tu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function zv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Ah(t,n)}}var Au={readContext:pi,useCallback:wn,useContext:wn,useEffect:wn,useImperativeHandle:wn,useInsertionEffect:wn,useLayoutEffect:wn,useMemo:wn,useReducer:wn,useRef:wn,useState:wn,useDebugValue:wn,useDeferredValue:wn,useTransition:wn,useMutableSource:wn,useSyncExternalStore:wn,useId:wn,unstable_isNewReconciler:!1},xM={readContext:pi,useCallback:function(t,e){return Oi().memoizedState=[t,e===void 0?null:e],t},useContext:pi,useEffect:_m,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Zl(4194308,4,Lv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Zl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Zl(4,2,t,e)},useMemo:function(t,e){var n=Oi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Oi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=vM.bind(null,Yt,t),[i.memoizedState,t]},useRef:function(t){var e=Oi();return t={current:t},e.memoizedState=t},useState:vm,useDebugValue:Kh,useDeferredValue:function(t){return Oi().memoizedState=t},useTransition:function(){var t=vm(!1),e=t[0];return t=gM.bind(null,t[1]),Oi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Yt,r=Oi();if(Gt){if(n===void 0)throw Error(Me(407));n=n()}else{if(n=e(),pn===null)throw Error(Me(349));ms&30||Ev(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,_m(Tv.bind(null,i,s,t),[t]),i.flags|=2048,Pa(9,wv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Oi(),e=pn.identifierPrefix;if(Gt){var n=ir,i=nr;n=(i&~(1<<32-bi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=ba++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=mM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},yM={readContext:pi,useCallback:Dv,useContext:pi,useEffect:$h,useImperativeHandle:Iv,useInsertionEffect:Cv,useLayoutEffect:Pv,useMemo:Nv,useReducer:Nc,useRef:bv,useState:function(){return Nc(Ca)},useDebugValue:Kh,useDeferredValue:function(t){var e=mi();return Uv(e,nn.memoizedState,t)},useTransition:function(){var t=Nc(Ca)[0],e=mi().memoizedState;return[t,e]},useMutableSource:Mv,useSyncExternalStore:Sv,useId:Fv,unstable_isNewReconciler:!1},MM={readContext:pi,useCallback:Dv,useContext:pi,useEffect:$h,useImperativeHandle:Iv,useInsertionEffect:Cv,useLayoutEffect:Pv,useMemo:Nv,useReducer:Uc,useRef:bv,useState:function(){return Uc(Ca)},useDebugValue:Kh,useDeferredValue:function(t){var e=mi();return nn===null?e.memoizedState=t:Uv(e,nn.memoizedState,t)},useTransition:function(){var t=Uc(Ca)[0],e=mi().memoizedState;return[t,e]},useMutableSource:Mv,useSyncExternalStore:Sv,useId:Fv,unstable_isNewReconciler:!1};function Ei(t,e){if(t&&t.defaultProps){e=qt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function sd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:qt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var nc={isMounted:function(t){return(t=t._reactInternals)?Ss(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=kr(t),s=sr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Fr(t,s,r),e!==null&&(Ci(e,t,r,i),$l(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Fn(),r=kr(t),s=sr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Fr(t,s,r),e!==null&&(Ci(e,t,r,i),$l(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Fn(),i=kr(t),r=sr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Fr(t,r,i),e!==null&&(Ci(e,t,i,n),$l(e,t,i))}};function xm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!Sa(n,i)||!Sa(r,s):!0}function Bv(t,e,n){var i=!1,r=Gr,s=e.contextType;return typeof s=="object"&&s!==null?s=pi(s):(r=qn(e)?hs:Pn.current,i=e.contextTypes,s=(i=i!=null)?fo(t,r):Gr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=nc,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function ym(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&nc.enqueueReplaceState(e,e.state,null)}function od(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Gh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=pi(s):(s=qn(e)?hs:Pn.current,r.context=fo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(sd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&nc.enqueueReplaceState(r,r.state,null),Eu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function go(t,e){try{var n="",i=e;do n+=Kx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Fc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function ad(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var SM=typeof WeakMap=="function"?WeakMap:Map;function Gv(t,e,n){n=sr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){bu||(bu=!0,vd=i),ad(t,e)},n}function Hv(t,e,n){n=sr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){ad(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){ad(t,e),typeof i!="function"&&(Or===null?Or=new Set([this]):Or.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Mm(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new SM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=FM.bind(null,t,e,n),e.then(t,t))}function Sm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Em(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=sr(-1,1),e.tag=2,Fr(n,e,1))),n.lanes|=1),t)}var EM=dr.ReactCurrentOwner,Wn=!1;function Un(t,e,n,i){e.child=t===null?vv(e,null,n,i):po(e,t.child,n,i)}function wm(t,e,n,i,r){n=n.render;var s=e.ref;return oo(e,r),i=Yh(t,e,n,i,s,r),n=qh(),t!==null&&!Wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,fr(t,e,r)):(Gt&&n&&Nh(e),e.flags|=1,Un(t,e,i,r),e.child)}function Tm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!ip(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Vv(t,e,s,i,r)):(t=eu(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Sa,n(o,i)&&t.ref===e.ref)return fr(t,e,r)}return e.flags|=1,t=zr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Vv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Sa(s,i)&&t.ref===e.ref)if(Wn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Wn=!0);else return e.lanes=t.lanes,fr(t,e,r)}return ld(t,e,n,i,r)}function Wv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ot(to,Jn),Jn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ot(to,Jn),Jn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Ot(to,Jn),Jn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Ot(to,Jn),Jn|=i;return Un(t,e,r,n),e.child}function Xv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function ld(t,e,n,i,r){var s=qn(n)?hs:Pn.current;return s=fo(e,s),oo(e,r),n=Yh(t,e,n,i,s,r),i=qh(),t!==null&&!Wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,fr(t,e,r)):(Gt&&i&&Nh(e),e.flags|=1,Un(t,e,n,r),e.child)}function Am(t,e,n,i,r){if(qn(n)){var s=!0;_u(e)}else s=!1;if(oo(e,r),e.stateNode===null)Jl(t,e),Bv(e,n,i),od(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=pi(u):(u=qn(n)?hs:Pn.current,u=fo(e,u));var c=n.getDerivedStateFromProps,m=typeof c=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&ym(e,o,i,u),Sr=!1;var d=e.memoizedState;o.state=d,Eu(e,i,o,r),l=e.memoizedState,a!==i||d!==l||Yn.current||Sr?(typeof c=="function"&&(sd(e,n,c,i),l=e.memoizedState),(a=Sr||xm(e,n,a,i,d,l,u))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,xv(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Ei(e.type,a),o.props=u,m=e.pendingProps,d=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=pi(l):(l=qn(n)?hs:Pn.current,l=fo(e,l));var v=n.getDerivedStateFromProps;(c=typeof v=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==m||d!==l)&&ym(e,o,i,l),Sr=!1,d=e.memoizedState,o.state=d,Eu(e,i,o,r);var _=e.memoizedState;a!==m||d!==_||Yn.current||Sr?(typeof v=="function"&&(sd(e,n,v,i),_=e.memoizedState),(u=Sr||xm(e,n,u,i,d,_,l)||!1)?(c||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=_),o.props=i,o.state=_,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&d===t.memoizedState||(e.flags|=1024),i=!1)}return ud(t,e,n,i,s,r)}function ud(t,e,n,i,r,s){Xv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&fm(e,n,!1),fr(t,e,s);i=e.stateNode,EM.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=po(e,t.child,null,s),e.child=po(e,null,a,s)):Un(t,e,a,s),e.memoizedState=i.state,r&&fm(e,n,!0),e.child}function Yv(t){var e=t.stateNode;e.pendingContext?cm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&cm(t,e.context,!1),Hh(t,e.containerInfo)}function Rm(t,e,n,i,r){return ho(),Fh(r),e.flags|=256,Un(t,e,n,i),e.child}var cd={dehydrated:null,treeContext:null,retryLane:0};function fd(t){return{baseLanes:t,cachePool:null,transitions:null}}function qv(t,e,n){var i=e.pendingProps,r=Wt.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Ot(Wt,r&1),t===null)return id(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=sc(o,i,0,null),t=ds(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=fd(n),e.memoizedState=cd,t):Zh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return wM(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=zr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=zr(a,s):(s=ds(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?fd(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=cd,i}return s=t.child,t=s.sibling,i=zr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Zh(t,e){return e=sc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function rl(t,e,n,i){return i!==null&&Fh(i),po(e,t.child,null,n),t=Zh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function wM(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Fc(Error(Me(422))),rl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=sc({mode:"visible",children:i.children},r,0,null),s=ds(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&po(e,t.child,null,o),e.child.memoizedState=fd(o),e.memoizedState=cd,s);if(!(e.mode&1))return rl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(Me(419)),i=Fc(s,i,void 0),rl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Wn||a){if(i=pn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,cr(t,r),Ci(i,t,r,-1))}return np(),i=Fc(Error(Me(421))),rl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=OM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,ni=Ur(r.nextSibling),ii=e,Gt=!0,Ti=null,t!==null&&(ui[ci++]=nr,ui[ci++]=ir,ui[ci++]=ps,nr=t.id,ir=t.overflow,ps=e),e=Zh(e,i.children),e.flags|=4096,e)}function bm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),rd(t.return,e,n)}function Oc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function $v(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Un(t,e,i.children,n),i=Wt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&bm(t,n,e);else if(t.tag===19)bm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Ot(Wt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&wu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Oc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&wu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Oc(e,!0,n,null,s);break;case"together":Oc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Jl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function fr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),gs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(Me(153));if(e.child!==null){for(t=e.child,n=zr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=zr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function TM(t,e,n){switch(e.tag){case 3:Yv(e),ho();break;case 5:yv(e);break;case 1:qn(e.type)&&_u(e);break;case 4:Hh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Ot(Mu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Ot(Wt,Wt.current&1),e.flags|=128,null):n&e.child.childLanes?qv(t,e,n):(Ot(Wt,Wt.current&1),t=fr(t,e,n),t!==null?t.sibling:null);Ot(Wt,Wt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return $v(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Ot(Wt,Wt.current),i)break;return null;case 22:case 23:return e.lanes=0,Wv(t,e,n)}return fr(t,e,n)}var Kv,dd,Zv,Jv;Kv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};dd=function(){};Zv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,us(Hi.current);var s=null;switch(n){case"input":r=Nf(t,r),i=Nf(t,i),s=[];break;case"select":r=qt({},r,{value:void 0}),i=qt({},i,{value:void 0}),s=[];break;case"textarea":r=Of(t,r),i=Of(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=gu)}zf(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ma.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ma.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&zt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Jv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Uo(t,e){if(!Gt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function Tn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function AM(t,e,n){var i=e.pendingProps;switch(Uh(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Tn(e),null;case 1:return qn(e.type)&&vu(),Tn(e),null;case 3:return i=e.stateNode,mo(),Bt(Yn),Bt(Pn),Wh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(nl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Ti!==null&&(yd(Ti),Ti=null))),dd(t,e),Tn(e),null;case 5:Vh(e);var r=us(Ra.current);if(n=e.type,t!==null&&e.stateNode!=null)Zv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(Me(166));return Tn(e),null}if(t=us(Hi.current),nl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[zi]=e,i[Ta]=s,t=(e.mode&1)!==0,n){case"dialog":zt("cancel",i),zt("close",i);break;case"iframe":case"object":case"embed":zt("load",i);break;case"video":case"audio":for(r=0;r<ea.length;r++)zt(ea[r],i);break;case"source":zt("error",i);break;case"img":case"image":case"link":zt("error",i),zt("load",i);break;case"details":zt("toggle",i);break;case"input":Op(i,s),zt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},zt("invalid",i);break;case"textarea":zp(i,s),zt("invalid",i)}zf(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&tl(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&tl(i.textContent,a,t),r=["children",""+a]):ma.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&zt("scroll",i)}switch(n){case"input":qa(i),kp(i,s,!0);break;case"textarea":qa(i),Bp(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=gu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Tg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[zi]=e,t[Ta]=i,Kv(t,e,!1,!1),e.stateNode=t;e:{switch(o=Bf(n,i),n){case"dialog":zt("cancel",t),zt("close",t),r=i;break;case"iframe":case"object":case"embed":zt("load",t),r=i;break;case"video":case"audio":for(r=0;r<ea.length;r++)zt(ea[r],t);r=i;break;case"source":zt("error",t),r=i;break;case"img":case"image":case"link":zt("error",t),zt("load",t),r=i;break;case"details":zt("toggle",t),r=i;break;case"input":Op(t,i),r=Nf(t,i),zt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=qt({},i,{value:void 0}),zt("invalid",t);break;case"textarea":zp(t,i),r=Of(t,i),zt("invalid",t);break;default:r=i}zf(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?bg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Ag(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&ga(t,l):typeof l=="number"&&ga(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ma.hasOwnProperty(s)?l!=null&&s==="onScroll"&&zt("scroll",t):l!=null&&yh(t,s,l,o))}switch(n){case"input":qa(t),kp(t,i,!1);break;case"textarea":qa(t),Bp(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Br(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?no(t,!!i.multiple,s,!1):i.defaultValue!=null&&no(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=gu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Tn(e),null;case 6:if(t&&e.stateNode!=null)Jv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(Me(166));if(n=us(Ra.current),us(Hi.current),nl(e)){if(i=e.stateNode,n=e.memoizedProps,i[zi]=e,(s=i.nodeValue!==n)&&(t=ii,t!==null))switch(t.tag){case 3:tl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&tl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[zi]=e,e.stateNode=i}return Tn(e),null;case 13:if(Bt(Wt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Gt&&ni!==null&&e.mode&1&&!(e.flags&128))mv(),ho(),e.flags|=98560,s=!1;else if(s=nl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(Me(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(Me(317));s[zi]=e}else ho(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Tn(e),s=!1}else Ti!==null&&(yd(Ti),Ti=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Wt.current&1?sn===0&&(sn=3):np())),e.updateQueue!==null&&(e.flags|=4),Tn(e),null);case 4:return mo(),dd(t,e),t===null&&Ea(e.stateNode.containerInfo),Tn(e),null;case 10:return zh(e.type._context),Tn(e),null;case 17:return qn(e.type)&&vu(),Tn(e),null;case 19:if(Bt(Wt),s=e.memoizedState,s===null)return Tn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Uo(s,!1);else{if(sn!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=wu(t),o!==null){for(e.flags|=128,Uo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ot(Wt,Wt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Jt()>vo&&(e.flags|=128,i=!0,Uo(s,!1),e.lanes=4194304)}else{if(!i)if(t=wu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Uo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Gt)return Tn(e),null}else 2*Jt()-s.renderingStartTime>vo&&n!==1073741824&&(e.flags|=128,i=!0,Uo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Jt(),e.sibling=null,n=Wt.current,Ot(Wt,i?n&1|2:n&1),e):(Tn(e),null);case 22:case 23:return tp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Jn&1073741824&&(Tn(e),e.subtreeFlags&6&&(e.flags|=8192)):Tn(e),null;case 24:return null;case 25:return null}throw Error(Me(156,e.tag))}function RM(t,e){switch(Uh(e),e.tag){case 1:return qn(e.type)&&vu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return mo(),Bt(Yn),Bt(Pn),Wh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Vh(e),null;case 13:if(Bt(Wt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(Me(340));ho()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Bt(Wt),null;case 4:return mo(),null;case 10:return zh(e.type._context),null;case 22:case 23:return tp(),null;case 24:return null;default:return null}}var sl=!1,bn=!1,bM=typeof WeakSet=="function"?WeakSet:Set,Fe=null;function eo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Zt(t,e,i)}else n.current=null}function hd(t,e,n){try{n()}catch(i){Zt(t,e,i)}}var Cm=!1;function CM(t,e){if(Zf=hu,t=nv(),Dh(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,c=0,m=t,d=null;t:for(;;){for(var v;m!==n||r!==0&&m.nodeType!==3||(a=o+r),m!==s||i!==0&&m.nodeType!==3||(l=o+i),m.nodeType===3&&(o+=m.nodeValue.length),(v=m.firstChild)!==null;)d=m,m=v;for(;;){if(m===t)break t;if(d===n&&++u===r&&(a=o),d===s&&++c===i&&(l=o),(v=m.nextSibling)!==null)break;m=d,d=m.parentNode}m=v}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Jf={focusedElem:t,selectionRange:n},hu=!1,Fe=e;Fe!==null;)if(e=Fe,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Fe=t;else for(;Fe!==null;){e=Fe;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var E=_.memoizedProps,y=_.memoizedState,f=e.stateNode,p=f.getSnapshotBeforeUpdate(e.elementType===e.type?E:Ei(e.type,E),y);f.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var g=e.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(Me(163))}}catch(M){Zt(e,e.return,M)}if(t=e.sibling,t!==null){t.return=e.return,Fe=t;break}Fe=e.return}return _=Cm,Cm=!1,_}function fa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&hd(e,n,s)}r=r.next}while(r!==i)}}function ic(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function pd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Qv(t){var e=t.alternate;e!==null&&(t.alternate=null,Qv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[zi],delete e[Ta],delete e[ed],delete e[fM],delete e[dM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function jv(t){return t.tag===5||t.tag===3||t.tag===4}function Pm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||jv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function md(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=gu));else if(i!==4&&(t=t.child,t!==null))for(md(t,e,n),t=t.sibling;t!==null;)md(t,e,n),t=t.sibling}function gd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(gd(t,e,n),t=t.sibling;t!==null;)gd(t,e,n),t=t.sibling}var gn=null,wi=!1;function mr(t,e,n){for(n=n.child;n!==null;)e_(t,e,n),n=n.sibling}function e_(t,e,n){if(Gi&&typeof Gi.onCommitFiberUnmount=="function")try{Gi.onCommitFiberUnmount(Ku,n)}catch{}switch(n.tag){case 5:bn||eo(n,e);case 6:var i=gn,r=wi;gn=null,mr(t,e,n),gn=i,wi=r,gn!==null&&(wi?(t=gn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):gn.removeChild(n.stateNode));break;case 18:gn!==null&&(wi?(t=gn,n=n.stateNode,t.nodeType===8?Pc(t.parentNode,n):t.nodeType===1&&Pc(t,n),ya(t)):Pc(gn,n.stateNode));break;case 4:i=gn,r=wi,gn=n.stateNode.containerInfo,wi=!0,mr(t,e,n),gn=i,wi=r;break;case 0:case 11:case 14:case 15:if(!bn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&hd(n,e,o),r=r.next}while(r!==i)}mr(t,e,n);break;case 1:if(!bn&&(eo(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Zt(n,e,a)}mr(t,e,n);break;case 21:mr(t,e,n);break;case 22:n.mode&1?(bn=(i=bn)||n.memoizedState!==null,mr(t,e,n),bn=i):mr(t,e,n);break;default:mr(t,e,n)}}function Lm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new bM),e.forEach(function(i){var r=kM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function _i(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:gn=a.stateNode,wi=!1;break e;case 3:gn=a.stateNode.containerInfo,wi=!0;break e;case 4:gn=a.stateNode.containerInfo,wi=!0;break e}a=a.return}if(gn===null)throw Error(Me(160));e_(s,o,r),gn=null,wi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Zt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)t_(e,t),e=e.sibling}function t_(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(_i(e,t),Di(t),i&4){try{fa(3,t,t.return),ic(3,t)}catch(E){Zt(t,t.return,E)}try{fa(5,t,t.return)}catch(E){Zt(t,t.return,E)}}break;case 1:_i(e,t),Di(t),i&512&&n!==null&&eo(n,n.return);break;case 5:if(_i(e,t),Di(t),i&512&&n!==null&&eo(n,n.return),t.flags&32){var r=t.stateNode;try{ga(r,"")}catch(E){Zt(t,t.return,E)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&Eg(r,s),Bf(a,o);var u=Bf(a,s);for(o=0;o<l.length;o+=2){var c=l[o],m=l[o+1];c==="style"?bg(r,m):c==="dangerouslySetInnerHTML"?Ag(r,m):c==="children"?ga(r,m):yh(r,c,m,u)}switch(a){case"input":Uf(r,s);break;case"textarea":wg(r,s);break;case"select":var d=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var v=s.value;v!=null?no(r,!!s.multiple,v,!1):d!==!!s.multiple&&(s.defaultValue!=null?no(r,!!s.multiple,s.defaultValue,!0):no(r,!!s.multiple,s.multiple?[]:"",!1))}r[Ta]=s}catch(E){Zt(t,t.return,E)}}break;case 6:if(_i(e,t),Di(t),i&4){if(t.stateNode===null)throw Error(Me(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(E){Zt(t,t.return,E)}}break;case 3:if(_i(e,t),Di(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ya(e.containerInfo)}catch(E){Zt(t,t.return,E)}break;case 4:_i(e,t),Di(t);break;case 13:_i(e,t),Di(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(jh=Jt())),i&4&&Lm(t);break;case 22:if(c=n!==null&&n.memoizedState!==null,t.mode&1?(bn=(u=bn)||c,_i(e,t),bn=u):_i(e,t),Di(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!c&&t.mode&1)for(Fe=t,c=t.child;c!==null;){for(m=Fe=c;Fe!==null;){switch(d=Fe,v=d.child,d.tag){case 0:case 11:case 14:case 15:fa(4,d,d.return);break;case 1:eo(d,d.return);var _=d.stateNode;if(typeof _.componentWillUnmount=="function"){i=d,n=d.return;try{e=i,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(E){Zt(i,n,E)}}break;case 5:eo(d,d.return);break;case 22:if(d.memoizedState!==null){Dm(m);continue}}v!==null?(v.return=d,Fe=v):Dm(m)}c=c.sibling}e:for(c=null,m=t;;){if(m.tag===5){if(c===null){c=m;try{r=m.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=m.stateNode,l=m.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Rg("display",o))}catch(E){Zt(t,t.return,E)}}}else if(m.tag===6){if(c===null)try{m.stateNode.nodeValue=u?"":m.memoizedProps}catch(E){Zt(t,t.return,E)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;c===m&&(c=null),m=m.return}c===m&&(c=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:_i(e,t),Di(t),i&4&&Lm(t);break;case 21:break;default:_i(e,t),Di(t)}}function Di(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(jv(n)){var i=n;break e}n=n.return}throw Error(Me(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(ga(r,""),i.flags&=-33);var s=Pm(t);gd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Pm(t);md(t,a,o);break;default:throw Error(Me(161))}}catch(l){Zt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function PM(t,e,n){Fe=t,n_(t)}function n_(t,e,n){for(var i=(t.mode&1)!==0;Fe!==null;){var r=Fe,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||sl;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||bn;a=sl;var u=bn;if(sl=o,(bn=l)&&!u)for(Fe=r;Fe!==null;)o=Fe,l=o.child,o.tag===22&&o.memoizedState!==null?Nm(r):l!==null?(l.return=o,Fe=l):Nm(r);for(;s!==null;)Fe=s,n_(s),s=s.sibling;Fe=r,sl=a,bn=u}Im(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Fe=s):Im(t)}}function Im(t){for(;Fe!==null;){var e=Fe;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:bn||ic(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!bn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:Ei(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&gm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}gm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var c=u.memoizedState;if(c!==null){var m=c.dehydrated;m!==null&&ya(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(Me(163))}bn||e.flags&512&&pd(e)}catch(d){Zt(e,e.return,d)}}if(e===t){Fe=null;break}if(n=e.sibling,n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function Dm(t){for(;Fe!==null;){var e=Fe;if(e===t){Fe=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Fe=n;break}Fe=e.return}}function Nm(t){for(;Fe!==null;){var e=Fe;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{ic(4,e)}catch(l){Zt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Zt(e,r,l)}}var s=e.return;try{pd(e)}catch(l){Zt(e,s,l)}break;case 5:var o=e.return;try{pd(e)}catch(l){Zt(e,o,l)}}}catch(l){Zt(e,e.return,l)}if(e===t){Fe=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Fe=a;break}Fe=e.return}}var LM=Math.ceil,Ru=dr.ReactCurrentDispatcher,Jh=dr.ReactCurrentOwner,hi=dr.ReactCurrentBatchConfig,Et=0,pn=null,tn=null,_n=0,Jn=0,to=Xr(0),sn=0,La=null,gs=0,rc=0,Qh=0,da=null,Vn=null,jh=0,vo=1/0,er=null,bu=!1,vd=null,Or=null,ol=!1,br=null,Cu=0,ha=0,_d=null,Ql=-1,jl=0;function Fn(){return Et&6?Jt():Ql!==-1?Ql:Ql=Jt()}function kr(t){return t.mode&1?Et&2&&_n!==0?_n&-_n:pM.transition!==null?(jl===0&&(jl=Bg()),jl):(t=Lt,t!==0||(t=window.event,t=t===void 0?16:qg(t.type)),t):1}function Ci(t,e,n,i){if(50<ha)throw ha=0,_d=null,Error(Me(185));za(t,n,i),(!(Et&2)||t!==pn)&&(t===pn&&(!(Et&2)&&(rc|=n),sn===4&&Tr(t,_n)),$n(t,i),n===1&&Et===0&&!(e.mode&1)&&(vo=Jt()+500,ec&&Yr()))}function $n(t,e){var n=t.callbackNode;py(t,e);var i=du(t,t===pn?_n:0);if(i===0)n!==null&&Vp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Vp(n),e===1)t.tag===0?hM(Um.bind(null,t)):dv(Um.bind(null,t)),uM(function(){!(Et&6)&&Yr()}),n=null;else{switch(Gg(i)){case 1:n=Th;break;case 4:n=kg;break;case 16:n=fu;break;case 536870912:n=zg;break;default:n=fu}n=c_(n,i_.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function i_(t,e){if(Ql=-1,jl=0,Et&6)throw Error(Me(327));var n=t.callbackNode;if(ao()&&t.callbackNode!==n)return null;var i=du(t,t===pn?_n:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Pu(t,i);else{e=i;var r=Et;Et|=2;var s=s_();(pn!==t||_n!==e)&&(er=null,vo=Jt()+500,fs(t,e));do try{NM();break}catch(a){r_(t,a)}while(!0);kh(),Ru.current=s,Et=r,tn!==null?e=0:(pn=null,_n=0,e=sn)}if(e!==0){if(e===2&&(r=Xf(t),r!==0&&(i=r,e=xd(t,r))),e===1)throw n=La,fs(t,0),Tr(t,i),$n(t,Jt()),n;if(e===6)Tr(t,i);else{if(r=t.current.alternate,!(i&30)&&!IM(r)&&(e=Pu(t,i),e===2&&(s=Xf(t),s!==0&&(i=s,e=xd(t,s))),e===1))throw n=La,fs(t,0),Tr(t,i),$n(t,Jt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(Me(345));case 2:rs(t,Vn,er);break;case 3:if(Tr(t,i),(i&130023424)===i&&(e=jh+500-Jt(),10<e)){if(du(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Fn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=jf(rs.bind(null,t,Vn,er),e);break}rs(t,Vn,er);break;case 4:if(Tr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-bi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Jt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*LM(i/1960))-i,10<i){t.timeoutHandle=jf(rs.bind(null,t,Vn,er),i);break}rs(t,Vn,er);break;case 5:rs(t,Vn,er);break;default:throw Error(Me(329))}}}return $n(t,Jt()),t.callbackNode===n?i_.bind(null,t):null}function xd(t,e){var n=da;return t.current.memoizedState.isDehydrated&&(fs(t,e).flags|=256),t=Pu(t,e),t!==2&&(e=Vn,Vn=n,e!==null&&yd(e)),t}function yd(t){Vn===null?Vn=t:Vn.push.apply(Vn,t)}function IM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Pi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Tr(t,e){for(e&=~Qh,e&=~rc,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-bi(e),i=1<<n;t[n]=-1,e&=~i}}function Um(t){if(Et&6)throw Error(Me(327));ao();var e=du(t,0);if(!(e&1))return $n(t,Jt()),null;var n=Pu(t,e);if(t.tag!==0&&n===2){var i=Xf(t);i!==0&&(e=i,n=xd(t,i))}if(n===1)throw n=La,fs(t,0),Tr(t,e),$n(t,Jt()),n;if(n===6)throw Error(Me(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,rs(t,Vn,er),$n(t,Jt()),null}function ep(t,e){var n=Et;Et|=1;try{return t(e)}finally{Et=n,Et===0&&(vo=Jt()+500,ec&&Yr())}}function vs(t){br!==null&&br.tag===0&&!(Et&6)&&ao();var e=Et;Et|=1;var n=hi.transition,i=Lt;try{if(hi.transition=null,Lt=1,t)return t()}finally{Lt=i,hi.transition=n,Et=e,!(Et&6)&&Yr()}}function tp(){Jn=to.current,Bt(to)}function fs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,lM(n)),tn!==null)for(n=tn.return;n!==null;){var i=n;switch(Uh(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&vu();break;case 3:mo(),Bt(Yn),Bt(Pn),Wh();break;case 5:Vh(i);break;case 4:mo();break;case 13:Bt(Wt);break;case 19:Bt(Wt);break;case 10:zh(i.type._context);break;case 22:case 23:tp()}n=n.return}if(pn=t,tn=t=zr(t.current,null),_n=Jn=e,sn=0,La=null,Qh=rc=gs=0,Vn=da=null,ls!==null){for(e=0;e<ls.length;e++)if(n=ls[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}ls=null}return t}function r_(t,e){do{var n=tn;try{if(kh(),Kl.current=Au,Tu){for(var i=Yt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Tu=!1}if(ms=0,dn=nn=Yt=null,ca=!1,ba=0,Jh.current=null,n===null||n.return===null){sn=1,La=e,tn=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=_n,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,c=a,m=c.tag;if(!(c.mode&1)&&(m===0||m===11||m===15)){var d=c.alternate;d?(c.updateQueue=d.updateQueue,c.memoizedState=d.memoizedState,c.lanes=d.lanes):(c.updateQueue=null,c.memoizedState=null)}var v=Sm(o);if(v!==null){v.flags&=-257,Em(v,o,a,s,e),v.mode&1&&Mm(s,u,e),e=v,l=u;var _=e.updateQueue;if(_===null){var E=new Set;E.add(l),e.updateQueue=E}else _.add(l);break e}else{if(!(e&1)){Mm(s,u,e),np();break e}l=Error(Me(426))}}else if(Gt&&a.mode&1){var y=Sm(o);if(y!==null){!(y.flags&65536)&&(y.flags|=256),Em(y,o,a,s,e),Fh(go(l,a));break e}}s=l=go(l,a),sn!==4&&(sn=2),da===null?da=[s]:da.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var f=Gv(s,l,e);mm(s,f);break e;case 1:a=l;var p=s.type,g=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Or===null||!Or.has(g)))){s.flags|=65536,e&=-e,s.lanes|=e;var M=Hv(s,a,e);mm(s,M);break e}}s=s.return}while(s!==null)}a_(n)}catch(w){e=w,tn===n&&n!==null&&(tn=n=n.return);continue}break}while(!0)}function s_(){var t=Ru.current;return Ru.current=Au,t===null?Au:t}function np(){(sn===0||sn===3||sn===2)&&(sn=4),pn===null||!(gs&268435455)&&!(rc&268435455)||Tr(pn,_n)}function Pu(t,e){var n=Et;Et|=2;var i=s_();(pn!==t||_n!==e)&&(er=null,fs(t,e));do try{DM();break}catch(r){r_(t,r)}while(!0);if(kh(),Et=n,Ru.current=i,tn!==null)throw Error(Me(261));return pn=null,_n=0,sn}function DM(){for(;tn!==null;)o_(tn)}function NM(){for(;tn!==null&&!sy();)o_(tn)}function o_(t){var e=u_(t.alternate,t,Jn);t.memoizedProps=t.pendingProps,e===null?a_(t):tn=e,Jh.current=null}function a_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=RM(n,e),n!==null){n.flags&=32767,tn=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{sn=6,tn=null;return}}else if(n=AM(n,e,Jn),n!==null){tn=n;return}if(e=e.sibling,e!==null){tn=e;return}tn=e=t}while(e!==null);sn===0&&(sn=5)}function rs(t,e,n){var i=Lt,r=hi.transition;try{hi.transition=null,Lt=1,UM(t,e,n,i)}finally{hi.transition=r,Lt=i}return null}function UM(t,e,n,i){do ao();while(br!==null);if(Et&6)throw Error(Me(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(Me(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(my(t,s),t===pn&&(tn=pn=null,_n=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ol||(ol=!0,c_(fu,function(){return ao(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=hi.transition,hi.transition=null;var o=Lt;Lt=1;var a=Et;Et|=4,Jh.current=null,CM(t,n),t_(n,t),tM(Jf),hu=!!Zf,Jf=Zf=null,t.current=n,PM(n),oy(),Et=a,Lt=o,hi.transition=s}else t.current=n;if(ol&&(ol=!1,br=t,Cu=r),s=t.pendingLanes,s===0&&(Or=null),uy(n.stateNode),$n(t,Jt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(bu)throw bu=!1,t=vd,vd=null,t;return Cu&1&&t.tag!==0&&ao(),s=t.pendingLanes,s&1?t===_d?ha++:(ha=0,_d=t):ha=0,Yr(),null}function ao(){if(br!==null){var t=Gg(Cu),e=hi.transition,n=Lt;try{if(hi.transition=null,Lt=16>t?16:t,br===null)var i=!1;else{if(t=br,br=null,Cu=0,Et&6)throw Error(Me(331));var r=Et;for(Et|=4,Fe=t.current;Fe!==null;){var s=Fe,o=s.child;if(Fe.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Fe=u;Fe!==null;){var c=Fe;switch(c.tag){case 0:case 11:case 15:fa(8,c,s)}var m=c.child;if(m!==null)m.return=c,Fe=m;else for(;Fe!==null;){c=Fe;var d=c.sibling,v=c.return;if(Qv(c),c===u){Fe=null;break}if(d!==null){d.return=v,Fe=d;break}Fe=v}}}var _=s.alternate;if(_!==null){var E=_.child;if(E!==null){_.child=null;do{var y=E.sibling;E.sibling=null,E=y}while(E!==null)}}Fe=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Fe=o;else e:for(;Fe!==null;){if(s=Fe,s.flags&2048)switch(s.tag){case 0:case 11:case 15:fa(9,s,s.return)}var f=s.sibling;if(f!==null){f.return=s.return,Fe=f;break e}Fe=s.return}}var p=t.current;for(Fe=p;Fe!==null;){o=Fe;var g=o.child;if(o.subtreeFlags&2064&&g!==null)g.return=o,Fe=g;else e:for(o=p;Fe!==null;){if(a=Fe,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ic(9,a)}}catch(w){Zt(a,a.return,w)}if(a===o){Fe=null;break e}var M=a.sibling;if(M!==null){M.return=a.return,Fe=M;break e}Fe=a.return}}if(Et=r,Yr(),Gi&&typeof Gi.onPostCommitFiberRoot=="function")try{Gi.onPostCommitFiberRoot(Ku,t)}catch{}i=!0}return i}finally{Lt=n,hi.transition=e}}return!1}function Fm(t,e,n){e=go(n,e),e=Gv(t,e,1),t=Fr(t,e,1),e=Fn(),t!==null&&(za(t,1,e),$n(t,e))}function Zt(t,e,n){if(t.tag===3)Fm(t,t,n);else for(;e!==null;){if(e.tag===3){Fm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Or===null||!Or.has(i))){t=go(n,t),t=Hv(e,t,1),e=Fr(e,t,1),t=Fn(),e!==null&&(za(e,1,t),$n(e,t));break}}e=e.return}}function FM(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Fn(),t.pingedLanes|=t.suspendedLanes&n,pn===t&&(_n&n)===n&&(sn===4||sn===3&&(_n&130023424)===_n&&500>Jt()-jh?fs(t,0):Qh|=n),$n(t,e)}function l_(t,e){e===0&&(t.mode&1?(e=Za,Za<<=1,!(Za&130023424)&&(Za=4194304)):e=1);var n=Fn();t=cr(t,e),t!==null&&(za(t,e,n),$n(t,n))}function OM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),l_(t,n)}function kM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(Me(314))}i!==null&&i.delete(e),l_(t,n)}var u_;u_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Yn.current)Wn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Wn=!1,TM(t,e,n);Wn=!!(t.flags&131072)}else Wn=!1,Gt&&e.flags&1048576&&hv(e,yu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Jl(t,e),t=e.pendingProps;var r=fo(e,Pn.current);oo(e,n),r=Yh(null,e,i,t,r,n);var s=qh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,qn(i)?(s=!0,_u(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Gh(e),r.updater=nc,e.stateNode=r,r._reactInternals=e,od(e,i,t,n),e=ud(null,e,i,!0,s,n)):(e.tag=0,Gt&&s&&Nh(e),Un(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Jl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=BM(i),t=Ei(i,t),r){case 0:e=ld(null,e,i,t,n);break e;case 1:e=Am(null,e,i,t,n);break e;case 11:e=wm(null,e,i,t,n);break e;case 14:e=Tm(null,e,i,Ei(i.type,t),n);break e}throw Error(Me(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),ld(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),Am(t,e,i,r,n);case 3:e:{if(Yv(e),t===null)throw Error(Me(387));i=e.pendingProps,s=e.memoizedState,r=s.element,xv(t,e),Eu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=go(Error(Me(423)),e),e=Rm(t,e,i,n,r);break e}else if(i!==r){r=go(Error(Me(424)),e),e=Rm(t,e,i,n,r);break e}else for(ni=Ur(e.stateNode.containerInfo.firstChild),ii=e,Gt=!0,Ti=null,n=vv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ho(),i===r){e=fr(t,e,n);break e}Un(t,e,i,n)}e=e.child}return e;case 5:return yv(e),t===null&&id(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Qf(i,r)?o=null:s!==null&&Qf(i,s)&&(e.flags|=32),Xv(t,e),Un(t,e,o,n),e.child;case 6:return t===null&&id(e),null;case 13:return qv(t,e,n);case 4:return Hh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=po(e,null,i,n):Un(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),wm(t,e,i,r,n);case 7:return Un(t,e,e.pendingProps,n),e.child;case 8:return Un(t,e,e.pendingProps.children,n),e.child;case 12:return Un(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Ot(Mu,i._currentValue),i._currentValue=o,s!==null)if(Pi(s.value,o)){if(s.children===r.children&&!Yn.current){e=fr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=sr(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var c=u.pending;c===null?l.next=l:(l.next=c.next,c.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),rd(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(Me(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),rd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Un(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,oo(e,n),r=pi(r),i=i(r),e.flags|=1,Un(t,e,i,n),e.child;case 14:return i=e.type,r=Ei(i,e.pendingProps),r=Ei(i.type,r),Tm(t,e,i,r,n);case 15:return Vv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:Ei(i,r),Jl(t,e),e.tag=1,qn(i)?(t=!0,_u(e)):t=!1,oo(e,n),Bv(e,i,r),od(e,i,r,n),ud(null,e,i,!0,t,n);case 19:return $v(t,e,n);case 22:return Wv(t,e,n)}throw Error(Me(156,e.tag))};function c_(t,e){return Og(t,e)}function zM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function di(t,e,n,i){return new zM(t,e,n,i)}function ip(t){return t=t.prototype,!(!t||!t.isReactComponent)}function BM(t){if(typeof t=="function")return ip(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Sh)return 11;if(t===Eh)return 14}return 2}function zr(t,e){var n=t.alternate;return n===null?(n=di(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function eu(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")ip(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Xs:return ds(n.children,r,s,e);case Mh:o=8,r|=8;break;case Pf:return t=di(12,n,e,r|2),t.elementType=Pf,t.lanes=s,t;case Lf:return t=di(13,n,e,r),t.elementType=Lf,t.lanes=s,t;case If:return t=di(19,n,e,r),t.elementType=If,t.lanes=s,t;case yg:return sc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case _g:o=10;break e;case xg:o=9;break e;case Sh:o=11;break e;case Eh:o=14;break e;case Mr:o=16,i=null;break e}throw Error(Me(130,t==null?t:typeof t,""))}return e=di(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function ds(t,e,n,i){return t=di(7,t,i,e),t.lanes=n,t}function sc(t,e,n,i){return t=di(22,t,i,e),t.elementType=yg,t.lanes=n,t.stateNode={isHidden:!1},t}function kc(t,e,n){return t=di(6,t,null,e),t.lanes=n,t}function zc(t,e,n){return e=di(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function GM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xc(0),this.expirationTimes=xc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function rp(t,e,n,i,r,s,o,a,l){return t=new GM(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=di(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Gh(s),t}function HM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ws,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function f_(t){if(!t)return Gr;t=t._reactInternals;e:{if(Ss(t)!==t||t.tag!==1)throw Error(Me(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(qn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(Me(171))}if(t.tag===1){var n=t.type;if(qn(n))return fv(t,n,e)}return e}function d_(t,e,n,i,r,s,o,a,l){return t=rp(n,i,!0,t,r,s,o,a,l),t.context=f_(null),n=t.current,i=Fn(),r=kr(n),s=sr(i,r),s.callback=e??null,Fr(n,s,r),t.current.lanes=r,za(t,r,i),$n(t,i),t}function oc(t,e,n,i){var r=e.current,s=Fn(),o=kr(r);return n=f_(n),e.context===null?e.context=n:e.pendingContext=n,e=sr(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Fr(r,e,o),t!==null&&(Ci(t,r,o,s),$l(t,r,o)),o}function Lu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Om(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function sp(t,e){Om(t,e),(t=t.alternate)&&Om(t,e)}function VM(){return null}var h_=typeof reportError=="function"?reportError:function(t){console.error(t)};function op(t){this._internalRoot=t}ac.prototype.render=op.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(Me(409));oc(t,e,null,null)};ac.prototype.unmount=op.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;vs(function(){oc(null,t,null,null)}),e[ur]=null}};function ac(t){this._internalRoot=t}ac.prototype.unstable_scheduleHydration=function(t){if(t){var e=Wg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<wr.length&&e!==0&&e<wr[n].priority;n++);wr.splice(n,0,t),n===0&&Yg(t)}};function ap(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function lc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function km(){}function WM(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Lu(o);s.call(u)}}var o=d_(e,i,t,0,null,!1,!1,"",km);return t._reactRootContainer=o,t[ur]=o.current,Ea(t.nodeType===8?t.parentNode:t),vs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Lu(l);a.call(u)}}var l=rp(t,0,!1,null,null,!1,!1,"",km);return t._reactRootContainer=l,t[ur]=l.current,Ea(t.nodeType===8?t.parentNode:t),vs(function(){oc(e,l,n,i)}),l}function uc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Lu(o);a.call(l)}}oc(e,o,t,r)}else o=WM(n,e,t,r,i);return Lu(o)}Hg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=jo(e.pendingLanes);n!==0&&(Ah(e,n|1),$n(e,Jt()),!(Et&6)&&(vo=Jt()+500,Yr()))}break;case 13:vs(function(){var i=cr(t,1);if(i!==null){var r=Fn();Ci(i,t,1,r)}}),sp(t,1)}};Rh=function(t){if(t.tag===13){var e=cr(t,134217728);if(e!==null){var n=Fn();Ci(e,t,134217728,n)}sp(t,134217728)}};Vg=function(t){if(t.tag===13){var e=kr(t),n=cr(t,e);if(n!==null){var i=Fn();Ci(n,t,e,i)}sp(t,e)}};Wg=function(){return Lt};Xg=function(t,e){var n=Lt;try{return Lt=t,e()}finally{Lt=n}};Hf=function(t,e,n){switch(e){case"input":if(Uf(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=ju(i);if(!r)throw Error(Me(90));Sg(i),Uf(i,r)}}}break;case"textarea":wg(t,n);break;case"select":e=n.value,e!=null&&no(t,!!n.multiple,e,!1)}};Lg=ep;Ig=vs;var XM={usingClientEntryPoint:!1,Events:[Ga,Ks,ju,Cg,Pg,ep]},Fo={findFiberByHostInstance:as,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},YM={bundleType:Fo.bundleType,version:Fo.version,rendererPackageName:Fo.rendererPackageName,rendererConfig:Fo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:dr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Ug(t),t===null?null:t.stateNode},findFiberByHostInstance:Fo.findFiberByHostInstance||VM,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var al=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!al.isDisabled&&al.supportsFiber)try{Ku=al.inject(YM),Gi=al}catch{}}oi.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=XM;oi.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ap(e))throw Error(Me(200));return HM(t,e,null,n)};oi.createRoot=function(t,e){if(!ap(t))throw Error(Me(299));var n=!1,i="",r=h_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=rp(t,1,!1,null,null,n,!1,i,r),t[ur]=e.current,Ea(t.nodeType===8?t.parentNode:t),new op(e)};oi.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(Me(188)):(t=Object.keys(t).join(","),Error(Me(268,t)));return t=Ug(e),t=t===null?null:t.stateNode,t};oi.flushSync=function(t){return vs(t)};oi.hydrate=function(t,e,n){if(!lc(e))throw Error(Me(200));return uc(null,t,e,!0,n)};oi.hydrateRoot=function(t,e,n){if(!ap(t))throw Error(Me(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=h_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=d_(e,null,t,1,n??null,r,!1,s,o),t[ur]=e.current,Ea(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new ac(e)};oi.render=function(t,e,n){if(!lc(e))throw Error(Me(200));return uc(null,t,e,!1,n)};oi.unmountComponentAtNode=function(t){if(!lc(t))throw Error(Me(40));return t._reactRootContainer?(vs(function(){uc(null,null,t,!1,function(){t._reactRootContainer=null,t[ur]=null})}),!0):!1};oi.unstable_batchedUpdates=ep;oi.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!lc(n))throw Error(Me(200));if(t==null||t._reactInternals===void 0)throw Error(Me(38));return uc(t,e,n,!1,i)};oi.version="18.3.1-next-f1338f8080-20240426";function p_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(p_)}catch(t){console.error(t)}}p_(),pg.exports=oi;var qM=pg.exports,m_,zm=qM;m_=zm.createRoot,zm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const lp="187",$M=0,Bm=1,KM=2,tu=1,g_=2,ta=3,_s=0,On=1,ei=2,lo=0,pa=1,Ia=2,Gm=3,Hm=4,ZM=5,Vs=100,JM=101,QM=102,jM=103,eS=104,tS=200,nS=201,iS=202,rS=203,v_=204,__=205,sS=206,oS=207,aS=208,lS=209,uS=210,cS=211,fS=212,dS=213,hS=214,Md=0,Sd=1,Ed=2,Da=3,wd=4,Td=5,Ad=6,Rd=7,up=0,pS=1,mS=2,or=0,x_=1,y_=2,M_=3,cp=4,S_=5,E_=6,w_=7,T_=300,_o=301,Na=302,Bc=303,Gc=304,Li=1e3,rr=1001,bd=1002,vn=1003,gS=1004,ll=1005,Xn=1006,Hc=1007,Cr=1008,ti=1009,A_=1010,R_=1011,Ua=1012,fp=1013,Wi=1014,Ai=1015,Xi=1016,dp=1017,hp=1018,xo=1020,b_=35902,C_=35899,P_=1021,L_=1022,Bi=1023,Hr=1026,Pr=1027,pp=1028,mp=1029,xs=1030,gp=1031,vp=1033,nu=33776,iu=33777,ru=33778,su=33779,Cd=35840,Pd=35841,Ld=35842,Id=35843,Dd=36196,Nd=37492,Ud=37496,Fd=37488,Od=37489,Iu=37490,kd=37491,zd=37808,Bd=37809,Gd=37810,Hd=37811,Vd=37812,Wd=37813,Xd=37814,Yd=37815,qd=37816,$d=37817,Kd=37818,Zd=37819,Jd=37820,Qd=37821,jd=36492,eh=36494,th=36495,nh=36283,ih=36284,Du=36285,rh=36286,vS=3200,Nu=0,_S=1,Ar="",Qn="srgb",Uu="srgb-linear",Fu="linear",Pt="srgb",Vc=7680,xS=519,yS=512,MS=513,SS=514,I_=515,ES=516,wS=517,D_=518,N_=519,U_=35044,Vm="300 es",Ri=2e3,Fa=2001;function TS(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Ou(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function AS(){const t=Ou("canvas");return t.style.display="block",t}const Wm={};function ku(...t){const e="THREE."+t.shift();console.log(e,...t)}function F_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function et(...t){t=F_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function wt(...t){t=F_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function ou(...t){const e=t.join(" ");e in Wm||(Wm[e]=!0,et(...t))}function RS(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const bS={[Md]:Md,[Ed]:Ad,[wd]:wd,[Da]:Td,[Sd]:Sd,[Ad]:Ed,[Rd]:Rd,[Td]:Da};class Es{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Wc=Math.PI/180,sh=180/Math.PI;function ws(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(An[t&255]+An[t>>8&255]+An[t>>16&255]+An[t>>24&255]+"-"+An[e&255]+An[e>>8&255]+"-"+An[e>>16&15|64]+An[e>>24&255]+"-"+An[n&63|128]+An[n>>8&255]+"-"+An[n>>16&255]+An[n>>24&255]+An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]).toLowerCase()}function yt(t,e,n){return Math.max(e,Math.min(n,t))}function CS(t,e){return(t%e+e)%e}function Xc(t,e,n){return(1-n)*t+n*e}function PS(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function cc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function O_(t,e){if(e.constructor===Float32Array)return t;const n=cc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function k_(t,e){if(e.constructor===Float32Array)return t;const n=cc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Tp=class Tp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=yt(this.x,e.x,n.x),this.y=yt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=yt(this.x,e,n),this.y=yt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Tp.prototype.isVector2=!0;let Je=Tp;class hr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],c=i[r+2],m=i[r+3],d=s[o+0],v=s[o+1],_=s[o+2],E=s[o+3];if(m!==E||l!==d||u!==v||c!==_){let y=l*d+u*v+c*_+m*E;y<0&&(d=-d,v=-v,_=-_,E=-E,y=-y);let f=1-a;if(y<.9995){const p=Math.acos(y),g=Math.sin(p);f=Math.sin(f*p)/g,a=Math.sin(a*p)/g,l=l*f+d*a,u=u*f+v*a,c=c*f+_*a,m=m*f+E*a}else{l=l*f+d*a,u=u*f+v*a,c=c*f+_*a,m=m*f+E*a;const p=1/Math.sqrt(l*l+u*u+c*c+m*m);l*=p,u*=p,c*=p,m*=p}}e[n]=l,e[n+1]=u,e[n+2]=c,e[n+3]=m}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],c=i[r+3],m=s[o],d=s[o+1],v=s[o+2],_=s[o+3];return e[n]=a*_+c*m+l*v-u*d,e[n+1]=l*_+c*d+u*m-a*v,e[n+2]=u*_+c*v+a*d-l*m,e[n+3]=c*_-a*m-l*d-u*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),c=a(r/2),m=a(s/2),d=l(i/2),v=l(r/2),_=l(s/2);switch(o){case"XYZ":this._x=d*c*m+u*v*_,this._y=u*v*m-d*c*_,this._z=u*c*_+d*v*m,this._w=u*c*m-d*v*_;break;case"YXZ":this._x=d*c*m+u*v*_,this._y=u*v*m-d*c*_,this._z=u*c*_-d*v*m,this._w=u*c*m+d*v*_;break;case"ZXY":this._x=d*c*m-u*v*_,this._y=u*v*m+d*c*_,this._z=u*c*_+d*v*m,this._w=u*c*m-d*v*_;break;case"ZYX":this._x=d*c*m-u*v*_,this._y=u*v*m+d*c*_,this._z=u*c*_-d*v*m,this._w=u*c*m+d*v*_;break;case"YZX":this._x=d*c*m+u*v*_,this._y=u*v*m+d*c*_,this._z=u*c*_-d*v*m,this._w=u*c*m-d*v*_;break;case"XZY":this._x=d*c*m-u*v*_,this._y=u*v*m-d*c*_,this._z=u*c*_+d*v*m,this._w=u*c*m+d*v*_;break;default:et("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],c=n[6],m=n[10],d=i+a+m;if(d>0){const v=.5/Math.sqrt(d+1);this._w=.25/v,this._x=(c-l)*v,this._y=(s-u)*v,this._z=(o-r)*v}else if(i>a&&i>m){const v=2*Math.sqrt(1+i-a-m);this._w=(c-l)/v,this._x=.25*v,this._y=(r+o)/v,this._z=(s+u)/v}else if(a>m){const v=2*Math.sqrt(1+a-i-m);this._w=(s-u)/v,this._x=(r+o)/v,this._y=.25*v,this._z=(l+c)/v}else{const v=2*Math.sqrt(1+m-i-a);this._w=(o-r)/v,this._x=(s+u)/v,this._y=(l+c)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,c=n._w;return this._x=i*c+o*a+r*u-s*l,this._y=r*c+o*l+s*a-i*u,this._z=s*c+o*u+i*l-r*a,this._w=o*c-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),c=Math.sin(u);l=Math.sin(l*u)/c,n=Math.sin(n*u)/c,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ap=class Ap{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Xm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Xm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),c=2*(a*n-s*r),m=2*(s*i-o*n);return this.x=n+l*u+o*m-a*c,this.y=i+l*c+a*u-s*m,this.z=r+l*m+s*c-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=yt(this.x,e.x,n.x),this.y=yt(this.y,e.y,n.y),this.z=yt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=yt(this.x,e,n),this.y=yt(this.y,e,n),this.z=yt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Yc.copy(this).projectOnVector(e),this.sub(Yc)}reflect(e){return this.sub(Yc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ap.prototype.isVector3=!0;let Y=Ap;const Yc=new Y,Xm=new hr,Rp=class Rp{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const c=this.elements;return c[0]=e,c[1]=r,c[2]=a,c[3]=n,c[4]=s,c[5]=l,c[6]=i,c[7]=o,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],c=i[4],m=i[7],d=i[2],v=i[5],_=i[8],E=r[0],y=r[3],f=r[6],p=r[1],g=r[4],M=r[7],w=r[2],x=r[5],h=r[8];return s[0]=o*E+a*p+l*w,s[3]=o*y+a*g+l*x,s[6]=o*f+a*M+l*h,s[1]=u*E+c*p+m*w,s[4]=u*y+c*g+m*x,s[7]=u*f+c*M+m*h,s[2]=d*E+v*p+_*w,s[5]=d*y+v*g+_*x,s[8]=d*f+v*M+_*h,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8];return n*o*c-n*a*u-i*s*c+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],m=c*o-a*u,d=a*l-c*s,v=u*s-o*l,_=n*m+i*d+r*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/_;return e[0]=m*E,e[1]=(r*u-c*i)*E,e[2]=(a*i-r*o)*E,e[3]=d*E,e[4]=(c*n-r*l)*E,e[5]=(r*s-a*n)*E,e[6]=v*E,e[7]=(i*l-u*n)*E,e[8]=(o*n-i*s)*E,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return ou("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qc.makeScale(e,n)),this}rotate(e){return ou("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qc.makeRotation(-e)),this}translate(e,n){return ou("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Rp.prototype.isMatrix3=!0;let tt=Rp;const qc=new tt,Ym=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qm=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LS(){const t={enabled:!0,workingColorSpace:Uu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Pt&&(r.r=ar(r.r),r.g=ar(r.g),r.b=ar(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Pt&&(r.r=uo(r.r),r.g=uo(r.g),r.b=uo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ar?Fu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Uu]:{primaries:e,whitePoint:i,transfer:Fu,toXYZ:Ym,fromXYZ:qm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:e,whitePoint:i,transfer:Pt,toXYZ:Ym,fromXYZ:qm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),t}const xt=LS();function ar(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function uo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let As;class IS{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{As===void 0&&(As=Ou("canvas")),As.width=e.width,As.height=e.height;const r=As.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=As}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Ou("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ar(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ar(n[i]/255)*255):n[i]=ar(n[i]);return{data:n,width:e.width,height:e.height}}else return et("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let DS=0;class _p{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:DS++}),this.uuid=ws(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push($c(r[o].image)):s.push($c(r[o]))}else s=$c(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function $c(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?IS.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(et("Texture: Unable to serialize Texture."),{})}let NS=0;const Kc=new Y;class Cn extends Es{constructor(e=Cn.DEFAULT_IMAGE,n=Cn.DEFAULT_MAPPING,i=rr,r=rr,s=Xn,o=Cr,a=Bi,l=ti,u=Cn.DEFAULT_ANISOTROPY,c=Ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:NS++}),this.uuid=ws(),this.name="",this.source=new _p(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kc).x}get height(){return this.source.getSize(Kc).y}get depth(){return this.source.getSize(Kc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){et(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){et(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==T_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Li:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case bd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Li:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case bd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=T_;Cn.DEFAULT_ANISOTROPY=1;const bp=class bp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],c=l[4],m=l[8],d=l[1],v=l[5],_=l[9],E=l[2],y=l[6],f=l[10];if(Math.abs(c-d)<.01&&Math.abs(m-E)<.01&&Math.abs(_-y)<.01){if(Math.abs(c+d)<.1&&Math.abs(m+E)<.1&&Math.abs(_+y)<.1&&Math.abs(u+v+f-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const g=(u+1)/2,M=(v+1)/2,w=(f+1)/2,x=(c+d)/4,h=(m+E)/4,S=(_+y)/4;return g>M&&g>w?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=x/i,s=h/i):M>w?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=x/r,s=S/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=h/s,r=S/s),this.set(i,r,s,n),this}let p=Math.sqrt((y-_)*(y-_)+(m-E)*(m-E)+(d-c)*(d-c));return Math.abs(p)<.001&&(p=1),this.x=(y-_)/p,this.y=(m-E)/p,this.z=(d-c)/p,this.w=Math.acos((u+v+f-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=yt(this.x,e.x,n.x),this.y=yt(this.y,e.y,n.y),this.z=yt(this.z,e.z,n.z),this.w=yt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=yt(this.x,e,n),this.y=yt(this.y,e,n),this.z=yt(this.z,e,n),this.w=yt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(yt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bp.prototype.isVector4=!0;let Xt=bp;class US extends Es{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Xt(0,0,e,n),this.scissorTest=!1,this.viewport=new Xt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Cn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new _p(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vi extends US{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class z_ extends Cn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class FS extends Cn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=vn,this.minFilter=vn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const qu=class qu{constructor(e,n,i,r,s,o,a,l,u,c,m,d,v,_,E,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,c,m,d,v,_,E,y)}set(e,n,i,r,s,o,a,l,u,c,m,d,v,_,E,y){const f=this.elements;return f[0]=e,f[4]=n,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=u,f[6]=c,f[10]=m,f[14]=d,f[3]=v,f[7]=_,f[11]=E,f[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Rs.setFromMatrixColumn(e,0).length(),s=1/Rs.setFromMatrixColumn(e,1).length(),o=1/Rs.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),c=Math.cos(s),m=Math.sin(s);if(e.order==="XYZ"){const d=o*c,v=o*m,_=a*c,E=a*m;n[0]=l*c,n[4]=-l*m,n[8]=u,n[1]=v+_*u,n[5]=d-E*u,n[9]=-a*l,n[2]=E-d*u,n[6]=_+v*u,n[10]=o*l}else if(e.order==="YXZ"){const d=l*c,v=l*m,_=u*c,E=u*m;n[0]=d+E*a,n[4]=_*a-v,n[8]=o*u,n[1]=o*m,n[5]=o*c,n[9]=-a,n[2]=v*a-_,n[6]=E+d*a,n[10]=o*l}else if(e.order==="ZXY"){const d=l*c,v=l*m,_=u*c,E=u*m;n[0]=d-E*a,n[4]=-o*m,n[8]=_+v*a,n[1]=v+_*a,n[5]=o*c,n[9]=E-d*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const d=o*c,v=o*m,_=a*c,E=a*m;n[0]=l*c,n[4]=_*u-v,n[8]=d*u+E,n[1]=l*m,n[5]=E*u+d,n[9]=v*u-_,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const d=o*l,v=o*u,_=a*l,E=a*u;n[0]=l*c,n[4]=E-d*m,n[8]=_*m+v,n[1]=m,n[5]=o*c,n[9]=-a*c,n[2]=-u*c,n[6]=v*m+_,n[10]=d-E*m}else if(e.order==="XZY"){const d=o*l,v=o*u,_=a*l,E=a*u;n[0]=l*c,n[4]=-m,n[8]=u*c,n[1]=d*m+E,n[5]=o*c,n[9]=v*m-_,n[2]=_*m-v,n[6]=a*c,n[10]=E*m+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(OS,e,kS)}lookAt(e,n,i){const r=this.elements;return Kn.subVectors(e,n),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),gr.crossVectors(i,Kn),gr.lengthSq()===0&&(Math.abs(i.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),gr.crossVectors(i,Kn)),gr.normalize(),ul.crossVectors(Kn,gr),r[0]=gr.x,r[4]=ul.x,r[8]=Kn.x,r[1]=gr.y,r[5]=ul.y,r[9]=Kn.y,r[2]=gr.z,r[6]=ul.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],c=i[1],m=i[5],d=i[9],v=i[13],_=i[2],E=i[6],y=i[10],f=i[14],p=i[3],g=i[7],M=i[11],w=i[15],x=r[0],h=r[4],S=r[8],R=r[12],b=r[1],P=r[5],D=r[9],k=r[13],C=r[2],I=r[6],B=r[10],N=r[14],H=r[3],z=r[7],O=r[11],V=r[15];return s[0]=o*x+a*b+l*C+u*H,s[4]=o*h+a*P+l*I+u*z,s[8]=o*S+a*D+l*B+u*O,s[12]=o*R+a*k+l*N+u*V,s[1]=c*x+m*b+d*C+v*H,s[5]=c*h+m*P+d*I+v*z,s[9]=c*S+m*D+d*B+v*O,s[13]=c*R+m*k+d*N+v*V,s[2]=_*x+E*b+y*C+f*H,s[6]=_*h+E*P+y*I+f*z,s[10]=_*S+E*D+y*B+f*O,s[14]=_*R+E*k+y*N+f*V,s[3]=p*x+g*b+M*C+w*H,s[7]=p*h+g*P+M*I+w*z,s[11]=p*S+g*D+M*B+w*O,s[15]=p*R+g*k+M*N+w*V,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],c=e[2],m=e[6],d=e[10],v=e[14],_=e[3],E=e[7],y=e[11],f=e[15],p=l*v-u*d,g=a*v-u*m,M=a*d-l*m,w=o*v-u*c,x=o*d-l*c,h=o*m-a*c;return n*(E*p-y*g+f*M)-i*(_*p-y*w+f*x)+r*(_*g-E*w+f*h)-s*(_*M-E*x+y*h)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],c=e[10];return n*(o*c-a*u)-i*(s*c-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],c=e[8],m=e[9],d=e[10],v=e[11],_=e[12],E=e[13],y=e[14],f=e[15],p=n*a-i*o,g=n*l-r*o,M=n*u-s*o,w=i*l-r*a,x=i*u-s*a,h=r*u-s*l,S=c*E-m*_,R=c*y-d*_,b=c*f-v*_,P=m*y-d*E,D=m*f-v*E,k=d*f-v*y,C=p*k-g*D+M*P+w*b-x*R+h*S;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/C;return e[0]=(a*k-l*D+u*P)*I,e[1]=(r*D-i*k-s*P)*I,e[2]=(E*h-y*x+f*w)*I,e[3]=(d*x-m*h-v*w)*I,e[4]=(l*b-o*k-u*R)*I,e[5]=(n*k-r*b+s*R)*I,e[6]=(y*M-_*h-f*g)*I,e[7]=(c*h-d*M+v*g)*I,e[8]=(o*D-a*b+u*S)*I,e[9]=(i*b-n*D-s*S)*I,e[10]=(_*x-E*M+f*p)*I,e[11]=(m*M-c*x-v*p)*I,e[12]=(a*R-o*P-l*S)*I,e[13]=(n*P-i*R+r*S)*I,e[14]=(E*g-_*w-y*p)*I,e[15]=(c*w-m*g+d*p)*I,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,c=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,c*a+i,c*l-r*o,0,u*l-r*a,c*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,c=o+o,m=a+a,d=s*u,v=s*c,_=s*m,E=o*c,y=o*m,f=a*m,p=l*u,g=l*c,M=l*m,w=i.x,x=i.y,h=i.z;return r[0]=(1-(E+f))*w,r[1]=(v+M)*w,r[2]=(_-g)*w,r[3]=0,r[4]=(v-M)*x,r[5]=(1-(d+f))*x,r[6]=(y+p)*x,r[7]=0,r[8]=(_+g)*h,r[9]=(y-p)*h,r[10]=(1-(d+E))*h,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Rs.set(r[0],r[1],r[2]).length();const a=Rs.set(r[4],r[5],r[6]).length(),l=Rs.set(r[8],r[9],r[10]).length();s<0&&(o=-o),xi.copy(this);const u=1/o,c=1/a,m=1/l;return xi.elements[0]*=u,xi.elements[1]*=u,xi.elements[2]*=u,xi.elements[4]*=c,xi.elements[5]*=c,xi.elements[6]*=c,xi.elements[8]*=m,xi.elements[9]*=m,xi.elements[10]*=m,n.setFromRotationMatrix(xi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=Ri,l=!1){const u=this.elements,c=2*s/(n-e),m=2*s/(i-r),d=(n+e)/(n-e),v=(i+r)/(i-r);let _,E;if(l)_=s/(o-s),E=o*s/(o-s);else if(a===Ri)_=-(o+s)/(o-s),E=-2*o*s/(o-s);else if(a===Fa)_=-o/(o-s),E=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=m,u[9]=v,u[13]=0,u[2]=0,u[6]=0,u[10]=_,u[14]=E,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=Ri,l=!1){const u=this.elements,c=2/(n-e),m=2/(i-r),d=-(n+e)/(n-e),v=-(i+r)/(i-r);let _,E;if(l)_=1/(o-s),E=o/(o-s);else if(a===Ri)_=-2/(o-s),E=-(o+s)/(o-s);else if(a===Fa)_=-1/(o-s),E=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=c,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=m,u[9]=0,u[13]=v,u[2]=0,u[6]=0,u[10]=_,u[14]=E,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};qu.prototype.isMatrix4=!0;let Rt=qu;const Rs=new Y,xi=new Rt,OS=new Y(0,0,0),kS=new Y(1,1,1),gr=new Y,ul=new Y,Kn=new Y,$m=new Rt,Km=new hr;class Ii{constructor(e=0,n=0,i=0,r=Ii.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],c=r[9],m=r[2],d=r[6],v=r[10];switch(n){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-c,v),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-m,s),this._z=0);break;case"ZXY":this._x=Math.asin(yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-m,v),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-yt(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(d,v),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-m,s)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-c,v),this._y=0);break;default:et("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return $m.makeRotationFromQuaternion(e),this.setFromRotationMatrix($m,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Km.setFromEuler(this),this.setFromQuaternion(Km,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ii.DEFAULT_ORDER="XYZ";class B_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let zS=0;const Zm=new Y,bs=new hr,qi=new Rt,cl=new Y,Oo=new Y,BS=new Y,GS=new hr,Jm=new Y(1,0,0),Qm=new Y(0,1,0),jm=new Y(0,0,1),e0={type:"added"},HS={type:"removed"},Cs={type:"childadded",child:null},Zc={type:"childremoved",child:null};class on extends Es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zS++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=on.DEFAULT_UP.clone();const e=new Y,n=new Ii,i=new hr,r=new Y(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Rt},normalMatrix:{value:new tt}}),this.matrix=new Rt,this.matrixWorld=new Rt,this.matrixAutoUpdate=on.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new B_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return bs.setFromAxisAngle(e,n),this.quaternion.multiply(bs),this}rotateOnWorldAxis(e,n){return bs.setFromAxisAngle(e,n),this.quaternion.premultiply(bs),this}rotateX(e){return this.rotateOnAxis(Jm,e)}rotateY(e){return this.rotateOnAxis(Qm,e)}rotateZ(e){return this.rotateOnAxis(jm,e)}translateOnAxis(e,n){return Zm.copy(e).applyQuaternion(this.quaternion),this.position.add(Zm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Jm,e)}translateY(e){return this.translateOnAxis(Qm,e)}translateZ(e){return this.translateOnAxis(jm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?cl.copy(e):cl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(Oo,cl,this.up):qi.lookAt(cl,Oo,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),bs.setFromRotationMatrix(qi),this.quaternion.premultiply(bs.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(e0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(HS),Zc.child=e,this.dispatchEvent(Zc),Zc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(e0),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,e,BS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oo,GS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){const m=l[u];s(e.shapes,m)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),c=o(e.images),m=o(e.shapes),d=o(e.skeletons),v=o(e.animations),_=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),m.length>0&&(i.shapes=m),d.length>0&&(i.skeletons=d),v.length>0&&(i.animations=v),_.length>0&&(i.nodes=_)}return i.object=r,i;function o(a){const l=[];for(const u in a){const c=a[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}on.DEFAULT_UP=new Y(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rn extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VS={type:"move"};class Jc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const E of e.hand.values()){const y=n.getJointPose(E,i),f=this._getHandJoint(u,E);y!==null&&(f.matrix.fromArray(y.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=y.radius),f.visible=y!==null}const c=u.joints["index-finger-tip"],m=u.joints["thumb-tip"],d=c.position.distanceTo(m.position),v=.02,_=.005;u.inputState.pinching&&d>v+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&d<=v-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VS)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const G_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vr={h:0,s:0,l:0},fl={h:0,s:0,l:0};function Qc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Ge{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Qn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=xt.workingColorSpace){return this.r=e,this.g=n,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=xt.workingColorSpace){if(e=CS(e,1),n=yt(n,0,1),i=yt(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Qc(o,s,e+1/3),this.g=Qc(o,s,e),this.b=Qc(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,n=Qn){function i(s){s!==void 0&&parseFloat(s)<1&&et("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:et("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);et("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Qn){const i=G_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):et("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}copyLinearToSRGB(e){return this.r=uo(e.r),this.g=uo(e.g),this.b=uo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Qn){return xt.workingToColorSpace(Rn.copy(this),e),Math.round(yt(Rn.r*255,0,255))*65536+Math.round(yt(Rn.g*255,0,255))*256+Math.round(yt(Rn.b*255,0,255))}getHexString(e=Qn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=xt.workingColorSpace){xt.workingToColorSpace(Rn.copy(this),n);const i=Rn.r,r=Rn.g,s=Rn.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const c=(a+o)/2;if(a===o)l=0,u=0;else{const m=o-a;switch(u=c<=.5?m/(o+a):m/(2-o-a),o){case i:l=(r-s)/m+(r<s?6:0);break;case r:l=(s-i)/m+2;break;case s:l=(i-r)/m+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,n=xt.workingColorSpace){return xt.workingToColorSpace(Rn.copy(this),n),e.r=Rn.r,e.g=Rn.g,e.b=Rn.b,e}getStyle(e=Qn){xt.workingToColorSpace(Rn.copy(this),e);const n=Rn.r,i=Rn.g,r=Rn.b;return e!==Qn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(vr),this.setHSL(vr.h+e,vr.s+n,vr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(vr),e.getHSL(fl);const i=Xc(vr.h,fl.h,n),r=Xc(vr.s,fl.s,n),s=Xc(vr.l,fl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new Ge;Ge.NAMES=G_;class zu{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ge(e),this.near=n,this.far=i}clone(){return new zu(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class H_ extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ii,this.environmentIntensity=1,this.environmentRotation=new Ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const yi=new Y,$i=new Y,jc=new Y,Ki=new Y,Ps=new Y,Ls=new Y,t0=new Y,ef=new Y,tf=new Y,nf=new Y,rf=new Xt,sf=new Xt,of=new Xt;class fi{constructor(e=new Y,n=new Y,i=new Y){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),yi.subVectors(e,n),r.cross(yi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){yi.subVectors(r,n),$i.subVectors(i,n),jc.subVectors(e,n);const o=yi.dot(yi),a=yi.dot($i),l=yi.dot(jc),u=$i.dot($i),c=$i.dot(jc),m=o*u-a*a;if(m===0)return s.set(0,0,0),null;const d=1/m,v=(u*l-a*c)*d,_=(o*c-a*l)*d;return s.set(1-v-_,_,v)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Ki)===null?!1:Ki.x>=0&&Ki.y>=0&&Ki.x+Ki.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Ki)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ki.x),l.addScaledVector(o,Ki.y),l.addScaledVector(a,Ki.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return rf.setScalar(0),sf.setScalar(0),of.setScalar(0),rf.fromBufferAttribute(e,n),sf.fromBufferAttribute(e,i),of.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(rf,s.x),o.addScaledVector(sf,s.y),o.addScaledVector(of,s.z),o}static isFrontFacing(e,n,i,r){return yi.subVectors(i,n),$i.subVectors(e,n),yi.cross($i).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),yi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return fi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return fi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return fi.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return fi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return fi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ps.subVectors(r,i),Ls.subVectors(s,i),ef.subVectors(e,i);const l=Ps.dot(ef),u=Ls.dot(ef);if(l<=0&&u<=0)return n.copy(i);tf.subVectors(e,r);const c=Ps.dot(tf),m=Ls.dot(tf);if(c>=0&&m<=c)return n.copy(r);const d=l*m-c*u;if(d<=0&&l>=0&&c<=0&&l-c>0)return o=l/(l-c),n.copy(i).addScaledVector(Ps,o);nf.subVectors(e,s);const v=Ps.dot(nf),_=Ls.dot(nf);if(_>=0&&v<=_)return n.copy(s);const E=v*u-l*_;if(E<=0&&u>=0&&_<=0)return a=u/(u-_),n.copy(i).addScaledVector(Ls,a);const y=c*_-v*m;if(y<=0&&m-c>=0&&v-_>=0)return t0.subVectors(s,r),a=(m-c)/(m-c+(v-_)),n.copy(r).addScaledVector(t0,a);const f=1/(y+E+d);return o=E*f,a=d*f,n.copy(i).addScaledVector(Ps,o).addScaledVector(Ls,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class qr{constructor(e=new Y(1/0,1/0,1/0),n=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(Mi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(Mi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=Mi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),dl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),dl.copy(i.boundingBox)),dl.applyMatrix4(e.matrixWorld),this.union(dl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),hl.subVectors(this.max,ko),Is.subVectors(e.a,ko),Ds.subVectors(e.b,ko),Ns.subVectors(e.c,ko),_r.subVectors(Ds,Is),xr.subVectors(Ns,Ds),Qr.subVectors(Is,Ns);let n=[0,-_r.z,_r.y,0,-xr.z,xr.y,0,-Qr.z,Qr.y,_r.z,0,-_r.x,xr.z,0,-xr.x,Qr.z,0,-Qr.x,-_r.y,_r.x,0,-xr.y,xr.x,0,-Qr.y,Qr.x,0];return!af(n,Is,Ds,Ns,hl)||(n=[1,0,0,0,1,0,0,0,1],!af(n,Is,Ds,Ns,hl))?!1:(pl.crossVectors(_r,xr),n=[pl.x,pl.y,pl.z],af(n,Is,Ds,Ns,hl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Zi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Mi=new Y,dl=new qr,Is=new Y,Ds=new Y,Ns=new Y,_r=new Y,xr=new Y,Qr=new Y,ko=new Y,hl=new Y,pl=new Y,jr=new Y;function af(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){jr.fromArray(t,s);const a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),u=n.dot(jr),c=i.dot(jr);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>a)return!1}return!0}const en=new Y,ml=new Je;let WS=0;class kn extends Es{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:WS++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=U_,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=e!==void 0?cc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)ml.fromBufferAttribute(this,n),ml.applyMatrix3(e),this.setXY(n,ml.x,ml.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix3(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyMatrix4(e),this.setXYZ(n,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.applyNormalMatrix(e),this.setXYZ(n,en.x,en.y,en.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)en.fromBufferAttribute(this,n),en.transformDirection(e),this.setXYZ(n,en.x,en.y,en.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):O_(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):k_(e,this.array)}}class V_ extends kn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class W_ extends kn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ht extends kn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const XS=new qr,zo=new Y,lf=new Y;class Ao{constructor(e=new Y,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):XS.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);const n=zo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(lf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(lf)),this.expandByPoint(zo.copy(e.center).sub(lf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let YS=0;const li=new Rt,uf=new on,Us=new Y,Zn=new qr,Bo=new qr,fn=new Y;class an extends Es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:YS++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(TS(e)?W_:V_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,n,i){return li.makeTranslation(e,n,i),this.applyMatrix4(li),this}scale(e,n,i){return li.makeScale(e,n,i),this.applyMatrix4(li),this}lookAt(e){return uf.lookAt(e),uf.updateMatrix(),this.applyMatrix4(uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&et("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Zn.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,Zn.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ao);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){const i=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Bo.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(Zn.min,Bo.min),Zn.expandByPoint(fn),fn.addVectors(Zn.max,Bo.max),Zn.expandByPoint(fn)):(Zn.expandByPoint(Bo.min),Zn.expandByPoint(Bo.max))}Zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(fn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,c=a.count;u<c;u++)fn.fromBufferAttribute(a,u),l&&(Us.fromBufferAttribute(e,u),fn.add(Us)),r=Math.max(r,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new kn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let R=0;R<i.count;R++)a[R]=new Y,l[R]=new Y;const c=new Y,m=new Y,d=new Y,v=new Je,_=new Je,E=new Je,y=new Y,f=new Y;function p(R,b,P){u[R]=u[b]=u[P]=1,c.fromBufferAttribute(i,R),m.fromBufferAttribute(i,b),d.fromBufferAttribute(i,P),v.fromBufferAttribute(s,R),_.fromBufferAttribute(s,b),E.fromBufferAttribute(s,P),m.sub(c),d.sub(c),_.sub(v),E.sub(v);const D=1/(_.x*E.y-E.x*_.y);isFinite(D)&&(y.copy(m).multiplyScalar(E.y).addScaledVector(d,-_.y).multiplyScalar(D),f.copy(d).multiplyScalar(_.x).addScaledVector(m,-E.x).multiplyScalar(D),a[R].add(y),a[b].add(y),a[P].add(y),l[R].add(f),l[b].add(f),l[P].add(f))}let g=this.groups;g.length===0&&(g=[{start:0,count:e.count}]);for(let R=0,b=g.length;R<b;++R){const P=g[R],D=P.start,k=P.count;for(let C=D,I=D+k;C<I;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}const M=new Y,w=new Y,x=new Y,h=new Y;function S(R){x.fromBufferAttribute(r,R),h.copy(x);const b=a[R];M.copy(b),M.sub(x.multiplyScalar(x.dot(b))).normalize(),w.crossVectors(h,b);const D=w.dot(l[R])<0?-1:1;o.setXYZW(R,M.x,M.y,M.z,D)}for(let R=0,b=i.count;R<b;++R)u[R]&&S(R);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new kn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,v=i.count;d<v;d++)i.setXYZ(d,0,0,0);const r=new Y,s=new Y,o=new Y,a=new Y,l=new Y,u=new Y,c=new Y,m=new Y;if(e)for(let d=0,v=e.count;d<v;d+=3){const _=e.getX(d+0),E=e.getX(d+1),y=e.getX(d+2);r.fromBufferAttribute(n,_),s.fromBufferAttribute(n,E),o.fromBufferAttribute(n,y),c.subVectors(o,s),m.subVectors(r,s),c.cross(m),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,y),a.add(c),l.add(c),u.add(c),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(y,u.x,u.y,u.z)}else for(let d=0,v=n.count;d<v;d+=3)r.fromBufferAttribute(n,d+0),s.fromBufferAttribute(n,d+1),o.fromBufferAttribute(n,d+2),c.subVectors(o,s),m.subVectors(r,s),c.cross(m),i.setXYZ(d+0,c.x,c.y,c.z),i.setXYZ(d+1,c.x,c.y,c.z),i.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)fn.fromBufferAttribute(e,n),fn.normalize(),e.setXYZ(n,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,l){const u=a.array,c=a.itemSize,m=a.normalized,d=new u.constructor(l.length*c);let v=0,_=0;for(let E=0,y=l.length;E<y;E++){a.isInterleavedBufferAttribute?v=l[E]*a.data.stride+a.offset:v=l[E]*c;for(let f=0;f<c;f++)d[_++]=u[v++]}return new kn(d,c,m)}if(this.index===null)return et("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new an,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let c=0,m=u.length;c<m;c++){const d=u[c],v=e(d,i);l.push(v)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],c=[];for(let m=0,d=u.length;m<d;m++){const v=u[m];c.push(v.toJSON(e.data))}c.length>0&&(r[l]=c,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const c=r[u];this.setAttribute(u,c.clone(n))}const s=e.morphAttributes;for(const u in s){const c=[],m=s[u];for(let d=0,v=m.length;d<v;d++)c.push(m[d].clone(n));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,c=o.length;u<c;u++){const m=o[u];this.addGroup(m.start,m.count,m.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qS{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=U_,this.updateRanges=[],this.version=0,this.uuid=ws()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=n0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=n0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function n0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=ws()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const In=new Y;class Bu{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?cc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)In.fromBufferAttribute(this,n),In.applyMatrix4(e),this.setXYZ(n,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)In.fromBufferAttribute(this,n),In.applyNormalMatrix(e),this.setXYZ(n,In.x,In.y,In.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)In.fromBufferAttribute(this,n),In.transformDirection(e),this.setXYZ(n,In.x,In.y,In.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){ku("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new kn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Bu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ku("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):O_(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):k_(e,this.data.array)}}const cf=new Y,$S=new Y,KS=new tt;class Er{constructor(e=new Y(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=cf.subVectors(i,n).cross($S.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(cf),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||KS.getNormalMatrix(e),r=this.coplanarPoint(cf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let ZS=0;class $r extends Es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZS++}),this.uuid=ws(),this.name="",this.type="Material",this.blending=pa,this.side=_s,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=v_,this.blendDst=__,this.blendEquation=Vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xS,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){et(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){et(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Er().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class X_ extends $r{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Fs;const Go=new Y,Os=new Y,ks=new Y,zs=new Je,Ho=new Je,Y_=new Rt,gl=new Y,Vo=new Y,vl=new Y,i0=new Je,ff=new Je,r0=new Je;class JS extends on{constructor(e=new X_){if(super(),this.isSprite=!0,this.type="Sprite",Fs===void 0){Fs=new an;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qS(n,5);Fs.setIndex([0,1,2,0,2,3]),Fs.setAttribute("position",new Bu(i,3,0,!1)),Fs.setAttribute("uv",new Bu(i,2,3,!1))}this.geometry=Fs,this.material=e,this.center=new Je(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&wt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Os.setFromMatrixScale(this.matrixWorld),Y_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Os.multiplyScalar(-ks.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;_l(gl.set(-.5,-.5,0),ks,o,Os,r,s),_l(Vo.set(.5,-.5,0),ks,o,Os,r,s),_l(vl.set(.5,.5,0),ks,o,Os,r,s),i0.set(0,0),ff.set(1,0),r0.set(1,1);let a=e.ray.intersectTriangle(gl,Vo,vl,!1,Go);if(a===null&&(_l(Vo.set(-.5,.5,0),ks,o,Os,r,s),ff.set(0,1),a=e.ray.intersectTriangle(gl,vl,Vo,!1,Go),a===null))return;const l=e.ray.origin.distanceTo(Go);l<e.near||l>e.far||n.push({distance:l,point:Go.clone(),uv:fi.getInterpolation(Go,gl,Vo,vl,i0,ff,r0,new Je),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function _l(t,e,n,i,r,s){zs.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Ho.x=s*zs.x-r*zs.y,Ho.y=r*zs.x+s*zs.y):Ho.copy(zs),t.copy(e),t.x+=Ho.x,t.y+=Ho.y,t.applyMatrix4(Y_)}const Ji=new Y,df=new Y,xl=new Y,yl=new Y;class q_{constructor(e=new Y,n=new Y(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ji)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ji.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ji.copy(this.origin).addScaledVector(this.direction,n),Ji.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){df.copy(e).add(n).multiplyScalar(.5),xl.copy(n).sub(e).normalize(),yl.copy(this.origin).sub(df);const s=e.distanceTo(n)*.5,o=-this.direction.dot(xl),a=yl.dot(this.direction),l=-yl.dot(xl),u=yl.lengthSq(),c=Math.abs(1-o*o);let m,d,v,_;if(c>0)if(m=o*l-a,d=o*a-l,_=s*c,m>=0)if(d>=-_)if(d<=_){const E=1/c;m*=E,d*=E,v=m*(m+o*d+2*a)+d*(o*m+d+2*l)+u}else d=s,m=Math.max(0,-(o*d+a)),v=-m*m+d*(d+2*l)+u;else d=-s,m=Math.max(0,-(o*d+a)),v=-m*m+d*(d+2*l)+u;else d<=-_?(m=Math.max(0,-(-o*s+a)),d=m>0?-s:Math.min(Math.max(-s,-l),s),v=-m*m+d*(d+2*l)+u):d<=_?(m=0,d=Math.min(Math.max(-s,-l),s),v=d*(d+2*l)+u):(m=Math.max(0,-(o*s+a)),d=m>0?s:Math.min(Math.max(-s,-l),s),v=-m*m+d*(d+2*l)+u);else d=o>0?-s:s,m=Math.max(0,-(o*d+a)),v=-m*m+d*(d+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,m),r&&r.copy(df).addScaledVector(xl,d),v}intersectSphere(e,n){if(e.radius<0)return null;Ji.subVectors(e.center,this.origin);const i=Ji.dot(this.direction),r=Ji.dot(Ji)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,c=1/this.direction.y,m=1/this.direction.z,d=this.origin;return u>=0?(i=(e.min.x-d.x)*u,r=(e.max.x-d.x)*u):(i=(e.max.x-d.x)*u,r=(e.min.x-d.x)*u),c>=0?(s=(e.min.y-d.y)*c,o=(e.max.y-d.y)*c):(s=(e.max.y-d.y)*c,o=(e.min.y-d.y)*c),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),m>=0?(a=(e.min.z-d.z)*m,l=(e.max.z-d.z)*m):(a=(e.max.z-d.z)*m,l=(e.min.z-d.z)*m),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ji)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,c=a.z,m=e.x-o.x,d=e.y-o.y,v=e.z-o.z,_=n.x-o.x,E=n.y-o.y,y=n.z-o.z,f=i.x-o.x,p=i.y-o.y,g=i.z-o.z,M=Math.abs(l),w=Math.abs(u),x=Math.abs(c);let h,S,R,b,P,D,k,C,I,B,N,H;if(M>=w&&M>=x?(R=l,D=m,I=_,H=f,l>=0?(h=u,S=c,b=d,P=v,k=E,C=y,B=p,N=g):(h=c,S=u,b=v,P=d,k=y,C=E,B=g,N=p)):w>=x?(R=u,D=d,I=E,H=p,u>=0?(h=c,S=l,b=v,P=m,k=y,C=_,B=g,N=f):(h=l,S=c,b=m,P=v,k=_,C=y,B=f,N=g)):(R=c,D=v,I=y,H=g,c>=0?(h=l,S=u,b=m,P=d,k=_,C=E,B=f,N=p):(h=u,S=l,b=d,P=m,k=E,C=_,B=p,N=f)),R===0)return null;const z=h/R,O=S/R,V=1/R,te=b-z*D,ve=P-O*D,K=k-z*I,de=C-O*I,pe=B-z*H,xe=N-O*H,he=pe*de-xe*K,Ne=te*xe-ve*pe,pt=K*ve-de*te;if(r){if(he<0||Ne<0||pt<0)return null}else if((he<0||Ne<0||pt<0)&&(he>0||Ne>0||pt>0))return null;const Ve=he+Ne+pt;if(Ve===0)return null;const at=V*(he*D+Ne*I+pt*H);return(Ve>0?at<0:at>0)?null:this.at(at/Ve,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Gu extends $r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=up,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const s0=new Rt,es=new q_,Ml=new Ao,o0=new Y,Sl=new Y,El=new Y,wl=new Y,hf=new Y,Tl=new Y,a0=new Y,Al=new Y;class He extends on{constructor(e=new an,n=new Gu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){Tl.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const c=a[l],m=s[l];c!==0&&(hf.fromBufferAttribute(m,e),o?Tl.addScaledVector(hf,c):Tl.addScaledVector(hf.sub(n),c))}n.add(Tl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ml.copy(i.boundingSphere),Ml.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(Ml.containsPoint(es.origin)===!1&&(es.intersectSphere(Ml,o0)===null||es.origin.distanceToSquared(o0)>(e.far-e.near)**2))&&(s0.copy(s).invert(),es.copy(e.ray).applyMatrix4(s0),!(i.boundingBox!==null&&es.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,es)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,c=s.attributes.uv1,m=s.attributes.normal,d=s.groups,v=s.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,E=d.length;_<E;_++){const y=d[_],f=o[y.materialIndex],p=Math.max(y.start,v.start),g=Math.min(a.count,Math.min(y.start+y.count,v.start+v.count));for(let M=p,w=g;M<w;M+=3){const x=a.getX(M),h=a.getX(M+1),S=a.getX(M+2);r=Rl(this,f,e,i,u,c,m,x,h,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=y.materialIndex,n.push(r))}}else{const _=Math.max(0,v.start),E=Math.min(a.count,v.start+v.count);for(let y=_,f=E;y<f;y+=3){const p=a.getX(y),g=a.getX(y+1),M=a.getX(y+2);r=Rl(this,o,e,i,u,c,m,p,g,M),r&&(r.faceIndex=Math.floor(y/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,E=d.length;_<E;_++){const y=d[_],f=o[y.materialIndex],p=Math.max(y.start,v.start),g=Math.min(l.count,Math.min(y.start+y.count,v.start+v.count));for(let M=p,w=g;M<w;M+=3){const x=M,h=M+1,S=M+2;r=Rl(this,f,e,i,u,c,m,x,h,S),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=y.materialIndex,n.push(r))}}else{const _=Math.max(0,v.start),E=Math.min(l.count,v.start+v.count);for(let y=_,f=E;y<f;y+=3){const p=y,g=y+1,M=y+2;r=Rl(this,o,e,i,u,c,m,p,g,M),r&&(r.faceIndex=Math.floor(y/3),n.push(r))}}}}function QS(t,e,n,i,r,s,o,a){let l;if(e.side===On?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===_s,a),l===null)return null;Al.copy(a),Al.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(Al);return u<n.near||u>n.far?null:{distance:u,point:Al.clone(),object:t}}function Rl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,Sl),t.getVertexPosition(l,El),t.getVertexPosition(u,wl);const c=QS(t,e,n,i,Sl,El,wl,a0);if(c){const m=new Y;fi.getBarycoord(a0,Sl,El,wl,m),r&&(c.uv=fi.getInterpolatedAttribute(r,a,l,u,m,new Je)),s&&(c.uv1=fi.getInterpolatedAttribute(s,a,l,u,m,new Je)),o&&(c.normal=fi.getInterpolatedAttribute(o,a,l,u,m,new Y),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));const d={a,b:l,c:u,normal:new Y,materialIndex:0};fi.getNormal(Sl,El,wl,d.normal),c.face=d,c.barycoord=m}return c}class $_ extends Cn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=vn,c=vn,m,d){super(null,o,a,l,u,c,r,s,m,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class l0 extends kn{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Bs=new Rt,u0=new Rt,bl=[],c0=new qr,jS=new Rt,Wo=new He,Xo=new Ao;class ss extends He{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new l0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,jS)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new qr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Bs),c0.copy(e.boundingBox).applyMatrix4(Bs),this.boundingBox.union(c0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ao),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Bs),Xo.copy(e.boundingSphere).applyMatrix4(Bs),this.boundingSphere.union(Xo)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Wo.geometry=this.geometry,Wo.material=this.material,Wo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xo.copy(this.boundingSphere),Xo.applyMatrix4(i),e.ray.intersectsSphere(Xo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Bs),u0.multiplyMatrices(i,Bs),Wo.matrixWorld=u0,Wo.raycast(e,bl);for(let o=0,a=bl.length;o<a;o++){const l=bl[o];l.instanceId=s,l.object=this,n.push(l)}bl.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new l0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new $_(new Float32Array(r*this.count),r,this.count,pp,Ai));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const ts=new Ao,e1=new Je(.5,.5),Cl=new Y;class Oa{constructor(e=new Er,n=new Er,i=new Er,r=new Er,s=new Er,o=new Er){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=Ri,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],c=s[4],m=s[5],d=s[6],v=s[7],_=s[8],E=s[9],y=s[10],f=s[11],p=s[12],g=s[13],M=s[14],w=s[15];if(r[0].setComponents(u-o,v-c,f-_,w-p).normalize(),r[1].setComponents(u+o,v+c,f+_,w+p).normalize(),r[2].setComponents(u+a,v+m,f+E,w+g).normalize(),r[3].setComponents(u-a,v-m,f-E,w-g).normalize(),i)r[4].setComponents(l,d,y,M).normalize(),r[5].setComponents(u-l,v-d,f-y,w-M).normalize();else if(r[4].setComponents(u-l,v-d,f-y,w-M).normalize(),n===Ri)r[5].setComponents(u+l,v+d,f+y,w+M).normalize();else if(n===Fa)r[5].setComponents(l,d,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),ts.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);const n=e1.distanceTo(e.center);return ts.radius=.7071067811865476+n,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Cl.x=r.normal.x>0?e.max.x:e.min.x,Cl.y=r.normal.y>0?e.max.y:e.min.y,Cl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const f0=new Rt;class xp{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];f0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Oa),i[r].setFromProjectionMatrix(f0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Oa),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new xp().copy(this)}}class Hu extends $r{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const d0=new Rt,oh=new q_,Pl=new Ao,Ll=new Y;class ah extends on{constructor(e=new an,n=new Hu){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(r),Pl.radius+=s,e.ray.intersectsSphere(Pl)===!1)return;d0.copy(r).invert(),oh.copy(e.ray).applyMatrix4(d0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,m=i.attributes.position;if(u!==null){const d=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let _=d,E=v;_<E;_++){const y=u.getX(_);Ll.fromBufferAttribute(m,y),h0(Ll,y,l,r,e,n,this)}}else{const d=Math.max(0,o.start),v=Math.min(m.count,o.start+o.count);for(let _=d,E=v;_<E;_++)Ll.fromBufferAttribute(m,_),h0(Ll,_,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function h0(t,e,n,i,r,s,o){const a=oh.distanceSqToPoint(t);if(a<n){const l=new Y;oh.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class K_ extends Cn{constructor(e=[],n=_o,i,r,s,o,a,l,u,c){super(e,n,i,r,s,o,a,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class t1 extends Cn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class yo extends Cn{constructor(e,n,i=Wi,r,s,o,a=vn,l=vn,u,c=Hr,m=1){if(c!==Hr&&c!==Pr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:m};super(d,r,s,o,a,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _p(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Z_ extends yo{constructor(e,n=Wi,i=_o,r,s,o=vn,a=vn,l,u=Hr){const c={width:e,height:e,depth:1},m=[c,c,c,c,c,c];super(e,e,n,i,r,s,o,a,l,u),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class J_ extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ri extends an{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],c=[],m=[];let d=0,v=0;_("z","y","x",-1,-1,i,n,e,o,s,0),_("z","y","x",1,-1,i,n,-e,o,s,1),_("x","z","y",1,1,e,i,n,r,o,2),_("x","z","y",1,-1,e,i,-n,r,o,3),_("x","y","z",1,-1,e,n,i,r,s,4),_("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Ht(u,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(m,2));function _(E,y,f,p,g,M,w,x,h,S,R){const b=M/h,P=w/S,D=M/2,k=w/2,C=x/2,I=h+1,B=S+1;let N=0,H=0;const z=new Y;for(let O=0;O<B;O++){const V=O*P-k;for(let te=0;te<I;te++){const ve=te*b-D;z[E]=ve*p,z[y]=V*g,z[f]=C,u.push(z.x,z.y,z.z),z[E]=0,z[y]=0,z[f]=x>0?1:-1,c.push(z.x,z.y,z.z),m.push(te/h),m.push(1-O/S),N+=1}}for(let O=0;O<S;O++)for(let V=0;V<h;V++){const te=d+V+I*O,ve=d+V+I*(O+1),K=d+(V+1)+I*(O+1),de=d+(V+1)+I*O;l.push(te,ve,de),l.push(ve,K,de),H+=6}a.addGroup(v,H,R),v+=H,d+=N}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ri(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Mo extends an{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new Y,c=new Je;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,d=3;m<=n;m++,d+=3){const v=i+m/n*r;u.x=e*Math.cos(v),u.y=e*Math.sin(v),o.push(u.x,u.y,u.z),a.push(0,0,1),c.x=(o[d]/e+1)/2,c.y=(o[d+1]/e+1)/2,l.push(c.x,c.y)}for(let m=1;m<=n;m++)s.push(m,m+1,0);this.setIndex(s),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class hn extends an{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const c=[],m=[],d=[],v=[];let _=0;const E=[],y=i/2;let f=0;p(),o===!1&&(e>0&&g(!0),n>0&&g(!1)),this.setIndex(c),this.setAttribute("position",new Ht(m,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(v,2));function p(){const M=new Y,w=new Y;let x=0;const h=(n-e)/i;for(let S=0;S<=s;S++){const R=[],b=S/s,P=b*(n-e)+e;for(let D=0;D<=r;D++){const k=D/r,C=k*l+a,I=Math.sin(C),B=Math.cos(C);w.x=P*I,w.y=-b*i+y,w.z=P*B,m.push(w.x,w.y,w.z),M.set(I,h,B).normalize(),d.push(M.x,M.y,M.z),v.push(k,1-b),R.push(_++)}E.push(R)}for(let S=0;S<r;S++)for(let R=0;R<s;R++){const b=E[R][S],P=E[R+1][S],D=E[R+1][S+1],k=E[R][S+1];(e>0||R!==0)&&(c.push(b,P,k),x+=3),(n>0||R!==s-1)&&(c.push(P,D,k),x+=3)}u.addGroup(f,x,0),f+=x}function g(M){const w=_,x=new Je,h=new Y;let S=0;const R=M===!0?e:n,b=M===!0?1:-1;for(let D=1;D<=r;D++)m.push(0,y*b,0),d.push(0,b,0),v.push(.5,.5),_++;const P=_;for(let D=0;D<=r;D++){const C=D/r*l+a,I=Math.cos(C),B=Math.sin(C);h.x=R*B,h.y=y*b,h.z=R*I,m.push(h.x,h.y,h.z),d.push(0,b,0),x.x=I*.5+.5,x.y=B*.5*b+.5,v.push(x.x,x.y),_++}for(let D=0;D<r;D++){const k=w+D,C=P+D;M===!0?c.push(C,C+1,k):c.push(C+1,C,k),S+=3}u.addGroup(f,S,M===!0?1:2),f+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Lr extends hn{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Lr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class fc extends an{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),c(),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(s.slice(),3)),this.setAttribute("uv",new Ht(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(p){const g=new Y,M=new Y,w=new Y;for(let x=0;x<n.length;x+=3)v(n[x+0],g),v(n[x+1],M),v(n[x+2],w),l(g,M,w,p)}function l(p,g,M,w){const x=w+1,h=[];for(let S=0;S<=x;S++){h[S]=[];const R=p.clone().lerp(M,S/x),b=g.clone().lerp(M,S/x),P=x-S;for(let D=0;D<=P;D++)D===0&&S===x?h[S][D]=R:h[S][D]=R.clone().lerp(b,D/P)}for(let S=0;S<x;S++)for(let R=0;R<2*(x-S)-1;R++){const b=Math.floor(R/2);R%2===0?(d(h[S][b+1]),d(h[S+1][b]),d(h[S][b])):(d(h[S][b+1]),d(h[S+1][b+1]),d(h[S+1][b]))}}function u(p){const g=new Y;for(let M=0;M<s.length;M+=3)g.x=s[M+0],g.y=s[M+1],g.z=s[M+2],g.normalize().multiplyScalar(p),s[M+0]=g.x,s[M+1]=g.y,s[M+2]=g.z}function c(){const p=new Y;for(let g=0;g<s.length;g+=3){p.x=s[g+0],p.y=s[g+1],p.z=s[g+2];const M=y(p)/2/Math.PI+.5,w=f(p)/Math.PI+.5;o.push(M,1-w)}_(),m()}function m(){for(let p=0;p<o.length;p+=6){const g=o[p+0],M=o[p+2],w=o[p+4],x=Math.max(g,M,w),h=Math.min(g,M,w);x>.9&&h<.1&&(g<.2&&(o[p+0]+=1),M<.2&&(o[p+2]+=1),w<.2&&(o[p+4]+=1))}}function d(p){s.push(p.x,p.y,p.z)}function v(p,g){const M=p*3;g.x=e[M+0],g.y=e[M+1],g.z=e[M+2]}function _(){const p=new Y,g=new Y,M=new Y,w=new Y,x=new Je,h=new Je,S=new Je;for(let R=0,b=0;R<s.length;R+=9,b+=6){p.set(s[R+0],s[R+1],s[R+2]),g.set(s[R+3],s[R+4],s[R+5]),M.set(s[R+6],s[R+7],s[R+8]),x.set(o[b+0],o[b+1]),h.set(o[b+2],o[b+3]),S.set(o[b+4],o[b+5]),w.copy(p).add(g).add(M).divideScalar(3);const P=y(w);E(x,b+0,p,P),E(h,b+2,g,P),E(S,b+4,M,P)}}function E(p,g,M,w){w<0&&p.x===1&&(o[g]=p.x-1),M.x===0&&M.z===0&&(o[g]=w/2/Math.PI+.5)}function y(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fc(e.vertices,e.indices,e.radius,e.detail)}}class yp extends fc{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new yp(e.radius,e.detail)}}class Vu extends fc{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Vu(e.radius,e.detail)}}class Ro extends an{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,c=l+1,m=e/a,d=n/l,v=[],_=[],E=[],y=[];for(let f=0;f<c;f++){const p=f*d-o;for(let g=0;g<u;g++){const M=g*m-s;_.push(M,-p,0),E.push(0,0,1),y.push(g/a),y.push(1-f/l)}}for(let f=0;f<l;f++)for(let p=0;p<a;p++){const g=p+u*f,M=p+u*(f+1),w=p+1+u*(f+1),x=p+1+u*f;v.push(g,M,x),v.push(M,w,x)}this.setIndex(v),this.setAttribute("position",new Ht(_,3)),this.setAttribute("normal",new Ht(E,3)),this.setAttribute("uv",new Ht(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ro(e.width,e.height,e.widthSegments,e.heightSegments)}}class Wu extends an{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],c=[];let m=e;const d=(n-e)/r,v=new Y,_=new Je;for(let E=0;E<=r;E++){for(let y=0;y<=i;y++){const f=s+y/i*o;v.x=m*Math.cos(f),v.y=m*Math.sin(f),l.push(v.x,v.y,v.z),u.push(0,0,1),_.x=(v.x/n+1)/2,_.y=(v.y/n+1)/2,c.push(_.x,_.y)}m+=d}for(let E=0;E<r;E++){const y=E*(i+1);for(let f=0;f<i;f++){const p=f+y,g=p,M=p+i+1,w=p+i+2,x=p+1;a.push(g,M,x),a.push(M,w,x)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Qt extends an{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const c=[],m=new Y,d=new Y,v=[],_=[],E=[],y=[];for(let f=0;f<=i;f++){const p=[],g=f/i,M=o+g*a,w=e*Math.cos(M),x=Math.sqrt(e*e-w*w);let h=0;f===0&&o===0?h=.5/n:f===i&&l===Math.PI&&(h=-.5/n);for(let S=0;S<=n;S++){const R=S/n,b=r+R*s;m.x=-x*Math.cos(b),m.y=w,m.z=x*Math.sin(b),_.push(m.x,m.y,m.z),d.copy(m).normalize(),E.push(d.x,d.y,d.z),y.push(R+h,1-g),p.push(u++)}c.push(p)}for(let f=0;f<i;f++)for(let p=0;p<n;p++){const g=c[f][p+1],M=c[f][p],w=c[f+1][p],x=c[f+1][p+1];(f!==0||o>0)&&v.push(g,M,x),(f!==i-1||l<Math.PI)&&v.push(M,w,x)}this.setIndex(v),this.setAttribute("position",new Ht(_,3)),this.setAttribute("normal",new Ht(E,3)),this.setAttribute("uv",new Ht(y,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function So(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(p0(r))r.isRenderTargetTexture?(et("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(p0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Nn(t){const e={};for(let n=0;n<t.length;n++){const i=So(t[n]);for(const r in i)e[r]=i[r]}return e}function p0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function n1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Q_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}const i1={clone:So,merge:Nn};var r1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vr extends $r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r1,this.fragmentShader=s1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=So(e.uniforms),this.uniformsGroups=n1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Ge().setHex(r.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(r.value);break;case"v3":this.uniforms[i].value=new Y().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Xt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new tt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new Rt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class o1 extends Vr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class ct extends $r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class m0 extends $r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nu,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ii,this.combine=up,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class a1 extends $r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class l1 extends $r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Mp extends on{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class j_ extends Mp{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const pf=new Rt,g0=new Y,v0=new Y;class ex{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=ti,this.map=null,this.mapPass=null,this.matrix=new Rt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Oa,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;g0.setFromMatrixPosition(e.matrixWorld),n.position.copy(g0),v0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(v0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){pf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(pf,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Fa||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Il=new Y,Dl=new hr,Ni=new Y;class tx extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Rt,this.projectionMatrix=new Rt,this.projectionMatrixInverse=new Rt,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Il,Dl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Dl,Ni.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Il,Dl,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Il,Dl,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const yr=new Y,_0=new Je,x0=new Je;class jn extends tx{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=sh*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Wc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sh*2*Math.atan(Math.tan(Wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,n){return this.getViewBounds(e,_0,x0),n.subVectors(x0,_0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Wc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class u1 extends ex{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0}}class lh extends Mp{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new u1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class nx extends tx{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=c*this.view.offsetY,l=a-c*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class c1 extends ex{constructor(){super(new nx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class uh extends Mp{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(on.DEFAULT_UP),this.updateMatrix(),this.target=new on,this.shadow=new c1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Gs=-90,Hs=1;class ch extends on{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jn(Gs,Hs,e,n);r.layers=this.layers,this.add(r);const s=new jn(Gs,Hs,e,n);s.layers=this.layers,this.add(s);const o=new jn(Gs,Hs,e,n);o.layers=this.layers,this.add(o);const a=new jn(Gs,Hs,e,n);a.layers=this.layers,this.add(a);const l=new jn(Gs,Hs,e,n);l.layers=this.layers,this.add(l);const u=new jn(Gs,Hs,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,c]=this.children,m=e.getRenderTarget(),d=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let y=!1;e.isWebGLRenderer===!0?y=e.state.buffers.depth.getReversed():y=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,r),y&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(m,d,v),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class f1 extends jn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function y0(t,e,n,i){const r=d1(i);switch(n){case P_:return t*e;case pp:return t*e/r.components*r.byteLength;case mp:return t*e/r.components*r.byteLength;case xs:return t*e*2/r.components*r.byteLength;case gp:return t*e*2/r.components*r.byteLength;case L_:return t*e*3/r.components*r.byteLength;case Bi:return t*e*4/r.components*r.byteLength;case vp:return t*e*4/r.components*r.byteLength;case nu:case iu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case ru:case su:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Pd:case Id:return Math.max(t,16)*Math.max(e,8)/4;case Cd:case Ld:return Math.max(t,8)*Math.max(e,8)/2;case Dd:case Nd:case Fd:case Od:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ud:case Iu:case kd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case zd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Bd:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Gd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Vd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Wd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case qd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case $d:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Kd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Zd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Jd:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Qd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case jd:case eh:case th:return Math.ceil(t/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Du:case rh:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function d1(t){switch(t){case ti:case A_:return{byteLength:1,components:1};case Ua:case R_:case Xi:return{byteLength:2,components:1};case dp:case hp:return{byteLength:2,components:4};case Wi:case fp:case Ai:return{byteLength:4,components:1};case b_:case C_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:lp}}));typeof window<"u"&&(window.__THREE__?et("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=lp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ix(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function h1(t){const e=new WeakMap;function n(a,l){const u=a.array,c=a.usage,m=u.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,u,c),a.onUploadCallback();let v;if(u instanceof Float32Array)v=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?v=t.HALF_FLOAT:v=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=t.SHORT;else if(u instanceof Uint32Array)v=t.UNSIGNED_INT;else if(u instanceof Int32Array)v=t.INT;else if(u instanceof Int8Array)v=t.BYTE;else if(u instanceof Uint8Array)v=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:d,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:m}}function i(a,l,u){const c=l.array,m=l.updateRanges;if(t.bindBuffer(u,a),m.length===0)t.bufferSubData(u,0,c);else{m.sort((v,_)=>v.start-_.start);let d=0;for(let v=1;v<m.length;v++){const _=m[d],E=m[v];E.start<=_.start+_.count+1?_.count=Math.max(_.count,E.start+E.count-_.start):(++d,m[d]=E)}m.length=d+1;for(let v=0,_=m.length;v<_;v++){const E=m[v];t.bufferSubData(u,E.start*c.BYTES_PER_ELEMENT,c,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const c=e.get(a);(!c||c.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var p1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,m1=`#ifdef USE_ALPHAHASH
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
#endif`,g1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,v1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,_1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,x1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,y1=`#ifdef USE_AOMAP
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
#endif`,M1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,S1=`#ifdef USE_BATCHING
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
#endif`,E1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,w1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,T1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,A1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,R1=`#ifdef USE_IRIDESCENCE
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
#endif`,b1=`#ifdef USE_BUMPMAP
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,P1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,L1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,I1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,D1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,N1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,U1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,F1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,O1=`#define PI 3.141592653589793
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
} // validated`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,z1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,G1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,V1="gl_FragColor = linearToOutputTexel( gl_FragColor );",W1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,K1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Q1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,j1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eE=`#ifdef USE_GRADIENTMAP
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
}`,tE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,sE=`#ifdef USE_ENVMAP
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
#endif`,oE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,uE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cE=`PhysicalMaterial material;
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
#endif`,fE=`uniform sampler2D dfgLUT;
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
}`,dE=`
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
#endif`,hE=`#if defined( RE_IndirectDiffuse )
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
#endif`,pE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,gE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_E=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ME=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,SE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,EE=`#if defined( USE_POINTS_UV )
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
#endif`,wE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,RE=`#if defined( USE_MORPHCOLORS )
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
#endif`,bE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CE=`#ifdef USE_MORPHTARGETS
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
#endif`,PE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,DE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,FE=`#ifdef USE_NORMALMAP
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
#endif`,OE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,kE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,BE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,GE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,HE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,VE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,WE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,XE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$E=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ZE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QE=`float getShadowMask() {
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
}`,jE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ew=`#ifdef USE_SKINNING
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
#endif`,tw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,nw=`#ifdef USE_SKINNING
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
#endif`,iw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ow=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,aw=`#ifdef USE_TRANSMISSION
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
#endif`,lw=`#ifdef USE_TRANSMISSION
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
#endif`,uw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const hw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pw=`uniform sampler2D t2D;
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
}`,mw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gw=`uniform float backgroundBlurriness;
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
}`,vw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_w=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xw=`#include <common>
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
}`,yw=`#if DEPTH_PACKING == 3200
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
}`,Mw=`#define DISTANCE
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
}`,Sw=`#define DISTANCE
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
}`,Ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ww=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tw=`uniform float scale;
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
}`,Aw=`uniform vec3 diffuse;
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
}`,Rw=`#include <common>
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
}`,bw=`uniform vec3 diffuse;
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
}`,Cw=`#define LAMBERT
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
}`,Pw=`#define LAMBERT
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
}`,Lw=`#define MATCAP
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
}`,Iw=`#define MATCAP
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
}`,Dw=`#define NORMAL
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
}`,Nw=`#define NORMAL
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
}`,Uw=`#define PHONG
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
}`,Fw=`#define PHONG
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
}`,Ow=`#define STANDARD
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
}`,kw=`#define STANDARD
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
}`,zw=`#define TOON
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
}`,Bw=`#define TOON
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
}`,Gw=`uniform float size;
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
}`,Hw=`uniform vec3 diffuse;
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
}`,Vw=`#include <common>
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
}`,Ww=`uniform vec3 color;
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
}`,Xw=`uniform float rotation;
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
}`,Yw=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:p1,alphahash_pars_fragment:m1,alphamap_fragment:g1,alphamap_pars_fragment:v1,alphatest_fragment:_1,alphatest_pars_fragment:x1,aomap_fragment:y1,aomap_pars_fragment:M1,batching_pars_vertex:S1,batching_vertex:E1,begin_vertex:w1,beginnormal_vertex:T1,bsdfs:A1,iridescence_fragment:R1,bumpmap_pars_fragment:b1,clipping_planes_fragment:C1,clipping_planes_pars_fragment:P1,clipping_planes_pars_vertex:L1,clipping_planes_vertex:I1,color_fragment:D1,color_pars_fragment:N1,color_pars_vertex:U1,color_vertex:F1,common:O1,defaultnormal_vertex:k1,displacementmap_pars_vertex:z1,displacementmap_vertex:B1,emissivemap_fragment:G1,emissivemap_pars_fragment:H1,colorspace_fragment:V1,colorspace_pars_fragment:W1,envmap_fragment:X1,envmap_common_pars_fragment:Y1,envmap_pars_fragment:q1,envmap_pars_vertex:$1,envmap_physical_pars_fragment:sE,envmap_vertex:K1,fog_vertex:Z1,fog_pars_vertex:J1,fog_fragment:Q1,fog_pars_fragment:j1,gradientmap_pars_fragment:eE,lightmap_pars_fragment:tE,lights_lambert_fragment:nE,lights_lambert_pars_fragment:iE,lights_pars_begin:rE,lights_toon_fragment:oE,lights_toon_pars_fragment:aE,lights_phong_fragment:lE,lights_phong_pars_fragment:uE,lights_physical_fragment:cE,lights_physical_pars_fragment:fE,lights_fragment_begin:dE,lights_fragment_maps:hE,lights_fragment_end:pE,lightprobes_pars_fragment:mE,logdepthbuf_fragment:gE,logdepthbuf_pars_fragment:vE,logdepthbuf_pars_vertex:_E,logdepthbuf_vertex:xE,map_fragment:yE,map_pars_fragment:ME,map_particle_fragment:SE,map_particle_pars_fragment:EE,metalnessmap_fragment:wE,metalnessmap_pars_fragment:TE,morphinstance_vertex:AE,morphcolor_vertex:RE,morphnormal_vertex:bE,morphtarget_pars_vertex:CE,morphtarget_vertex:PE,normal_fragment_begin:LE,normal_fragment_maps:IE,normal_pars_fragment:DE,normal_pars_vertex:NE,normal_vertex:UE,normalmap_pars_fragment:FE,clearcoat_normal_fragment_begin:OE,clearcoat_normal_fragment_maps:kE,clearcoat_pars_fragment:zE,iridescence_pars_fragment:BE,opaque_fragment:GE,packing:HE,premultiplied_alpha_fragment:VE,project_vertex:WE,dithering_fragment:XE,dithering_pars_fragment:YE,roughnessmap_fragment:qE,roughnessmap_pars_fragment:$E,shadowmap_pars_fragment:KE,shadowmap_pars_vertex:ZE,shadowmap_vertex:JE,shadowmask_pars_fragment:QE,skinbase_vertex:jE,skinning_pars_vertex:ew,skinning_vertex:tw,skinnormal_vertex:nw,specularmap_fragment:iw,specularmap_pars_fragment:rw,tonemapping_fragment:sw,tonemapping_pars_fragment:ow,transmission_fragment:aw,transmission_pars_fragment:lw,uv_pars_fragment:uw,uv_pars_vertex:cw,uv_vertex:fw,worldpos_vertex:dw,background_vert:hw,background_frag:pw,backgroundCube_vert:mw,backgroundCube_frag:gw,cube_vert:vw,cube_frag:_w,depth_vert:xw,depth_frag:yw,distance_vert:Mw,distance_frag:Sw,equirect_vert:Ew,equirect_frag:ww,linedashed_vert:Tw,linedashed_frag:Aw,meshbasic_vert:Rw,meshbasic_frag:bw,meshlambert_vert:Cw,meshlambert_frag:Pw,meshmatcap_vert:Lw,meshmatcap_frag:Iw,meshnormal_vert:Dw,meshnormal_frag:Nw,meshphong_vert:Uw,meshphong_frag:Fw,meshphysical_vert:Ow,meshphysical_frag:kw,meshtoon_vert:zw,meshtoon_frag:Bw,points_vert:Gw,points_frag:Hw,shadow_vert:Vw,shadow_frag:Ww,sprite_vert:Xw,sprite_frag:Yw},Pe={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},ki={basic:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:Nn([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:Nn([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:Nn([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ge(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:Nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:Nn([Pe.points,Pe.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:Nn([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:Nn([Pe.common,Pe.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:Nn([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:Nn([Pe.sprite,Pe.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:Nn([Pe.common,Pe.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:Nn([Pe.lights,Pe.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ki.physical={uniforms:Nn([ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};const Nl={r:0,b:0,g:0},qw=new Rt,rx=new tt;rx.set(-1,0,0,0,1,0,0,0,1);function $w(t,e,n,i,r,s){const o=new Ge(0);let a=r===!0?0:1,l,u,c=null,m=0,d=null;function v(p){let g=p.isScene===!0?p.background:null;if(g&&g.isTexture){const M=p.backgroundBlurriness>0;g=e.get(g,M)}return g}function _(p){let g=!1;const M=v(p);M===null?y(o,a):M&&M.isColor&&(y(M,1),g=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function E(p,g){const M=v(g);M&&M.isCubeTexture?(u===void 0&&(u=new He(new ri(1,1,1),new Vr({name:"BackgroundCubeMaterial",uniforms:So(ki.backgroundCube.uniforms),vertexShader:ki.backgroundCube.vertexShader,fragmentShader:ki.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,x,h){this.matrixWorld.copyPosition(h.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=M,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qw.makeRotationFromEuler(g.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(rx),u.material.toneMapped=xt.getTransfer(M.colorSpace)!==Pt,(c!==M||m!==M.version||d!==t.toneMapping)&&(u.material.needsUpdate=!0,c=M,m=M.version,d=t.toneMapping),u.layers.enableAll(),p.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new He(new Ro(2,2),new Vr({name:"BackgroundMaterial",uniforms:So(ki.background.uniforms),vertexShader:ki.background.vertexShader,fragmentShader:ki.background.fragmentShader,side:_s,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.toneMapped=xt.getTransfer(M.colorSpace)!==Pt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(c!==M||m!==M.version||d!==t.toneMapping)&&(l.material.needsUpdate=!0,c=M,m=M.version,d=t.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function y(p,g){p.getRGB(Nl,Q_(t)),n.buffers.color.setClear(Nl.r,Nl.g,Nl.b,g,s)}function f(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(p,g=1){o.set(p),a=g,y(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(p){a=p,y(o,a)},render:_,addToRenderList:E,dispose:f}}function Kw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,o=!1;function a(P,D,k,C,I){let B=!1;const N=m(P,C,k,D);s!==N&&(s=N,u(s.object)),B=v(P,C,k,I),B&&_(P,C,k,I),I!==null&&e.update(I,t.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,M(P,D,k,C),I!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return t.createVertexArray()}function u(P){return t.bindVertexArray(P)}function c(P){return t.deleteVertexArray(P)}function m(P,D,k,C){const I=C.wireframe===!0;let B=i[D.id];B===void 0&&(B={},i[D.id]=B);const N=P.isInstancedMesh===!0?P.id:0;let H=B[N];H===void 0&&(H={},B[N]=H);let z=H[k.id];z===void 0&&(z={},H[k.id]=z);let O=z[I];return O===void 0&&(O=d(l()),z[I]=O),O}function d(P){const D=[],k=[],C=[];for(let I=0;I<n;I++)D[I]=0,k[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:k,attributeDivisors:C,object:P,attributes:{},index:null}}function v(P,D,k,C){const I=s.attributes,B=D.attributes;let N=0;const H=k.getAttributes();for(const z in H)if(H[z].location>=0){const V=I[z];let te=B[z];if(te===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(te=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(te=P.instanceColor)),V===void 0||V.attribute!==te||te&&V.data!==te.data)return!0;N++}return s.attributesNum!==N||s.index!==C}function _(P,D,k,C){const I={},B=D.attributes;let N=0;const H=k.getAttributes();for(const z in H)if(H[z].location>=0){let V=B[z];V===void 0&&(z==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),z==="instanceColor"&&P.instanceColor&&(V=P.instanceColor));const te={};te.attribute=V,V&&V.data&&(te.data=V.data),I[z]=te,N++}s.attributes=I,s.attributesNum=N,s.index=C}function E(){const P=s.newAttributes;for(let D=0,k=P.length;D<k;D++)P[D]=0}function y(P){f(P,0)}function f(P,D){const k=s.newAttributes,C=s.enabledAttributes,I=s.attributeDivisors;k[P]=1,C[P]===0&&(t.enableVertexAttribArray(P),C[P]=1),I[P]!==D&&(t.vertexAttribDivisor(P,D),I[P]=D)}function p(){const P=s.newAttributes,D=s.enabledAttributes;for(let k=0,C=D.length;k<C;k++)D[k]!==P[k]&&(t.disableVertexAttribArray(k),D[k]=0)}function g(P,D,k,C,I,B,N){N===!0?t.vertexAttribIPointer(P,D,k,I,B):t.vertexAttribPointer(P,D,k,C,I,B)}function M(P,D,k,C){E();const I=C.attributes,B=k.getAttributes(),N=D.defaultAttributeValues;for(const H in B){const z=B[H];if(z.location>=0){let O=I[H];if(O===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(O=P.instanceColor)),O!==void 0){const V=O.normalized,te=O.itemSize,ve=e.get(O);if(ve===void 0)continue;const K=ve.buffer,de=ve.type,pe=ve.bytesPerElement,xe=de===t.INT||de===t.UNSIGNED_INT||O.gpuType===fp;if(O.isInterleavedBufferAttribute){const he=O.data,Ne=he.isInterleavedBuffer===!0?he.stride:he.itemSize,pt=O.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ve=0;Ve<z.locationSize;Ve++)f(z.location+Ve,he.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ve=0;Ve<z.locationSize;Ve++)y(z.location+Ve);t.bindBuffer(t.ARRAY_BUFFER,K);for(let Ve=0;Ve<z.locationSize;Ve++)g(z.location+Ve,te/z.locationSize,de,V,Ne*pe,(pt+te/z.locationSize*Ve)*pe,xe)}else{if(O.isInstancedBufferAttribute){for(let he=0;he<z.locationSize;he++)f(z.location+he,O.meshPerAttribute);P.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let he=0;he<z.locationSize;he++)y(z.location+he);t.bindBuffer(t.ARRAY_BUFFER,K);for(let he=0;he<z.locationSize;he++)g(z.location+he,te/z.locationSize,de,V,te*pe,te/z.locationSize*he*pe,xe)}}else if(N!==void 0){const V=N[H];if(V!==void 0)switch(V.length){case 2:t.vertexAttrib2fv(z.location,V);break;case 3:t.vertexAttrib3fv(z.location,V);break;case 4:t.vertexAttrib4fv(z.location,V);break;default:t.vertexAttrib1fv(z.location,V)}}}}p()}function w(){R();for(const P in i){const D=i[P];for(const k in D){const C=D[k];for(const I in C){const B=C[I];for(const N in B)c(B[N].object),delete B[N];delete C[I]}}delete i[P]}}function x(P){if(i[P.id]===void 0)return;const D=i[P.id];for(const k in D){const C=D[k];for(const I in C){const B=C[I];for(const N in B)c(B[N].object),delete B[N];delete C[I]}}delete i[P.id]}function h(P){for(const D in i){const k=i[D];for(const C in k){const I=k[C];if(I[P.id]===void 0)continue;const B=I[P.id];for(const N in B)c(B[N].object),delete B[N];delete I[P.id]}}}function S(P){for(const D in i){const k=i[D],C=P.isInstancedMesh===!0?P.id:0,I=k[C];if(I!==void 0){for(const B in I){const N=I[B];for(const H in N)c(N[H].object),delete N[H];delete I[B]}delete k[C],Object.keys(k).length===0&&delete i[D]}}}function R(){b(),o=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:b,dispose:w,releaseStatesOfGeometry:x,releaseStatesOfObject:S,releaseStatesOfProgram:h,initAttributes:E,enableAttribute:y,disableUnusedAttributes:p}}function Zw(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,c){c!==0&&(t.drawArraysInstanced(i,l,u,c),n.update(u,i,c))}function a(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let d=0;for(let v=0;v<c;v++)d+=u[v];n.update(d,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Jw(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const h=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(h){return!(h!==Bi&&i.convert(h)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(h){const S=h===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==ti&&h!==Ai&&!S&&i.convert(h)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(h){if(h==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const c=l(u);c!==u&&(et("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);const m=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.logarithmicDepthBuffer===!0&&m===!1;n.reversedDepthBuffer===!0&&m===!1&&et("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&m===!0&&et("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),_=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_TEXTURE_SIZE),y=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),p=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),g=t.getParameter(t.MAX_VARYING_VECTORS),M=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),x=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:m,maxTextures:v,maxVertexTextures:_,maxTextureSize:E,maxCubemapSize:y,maxAttributes:f,maxVertexUniforms:p,maxVaryings:g,maxFragmentUniforms:M,maxSamples:w,samples:x}}function Qw(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new Er,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,d){const v=m.length!==0||d||i!==0||r;return r=d,i=m.length,v},this.beginShadows=function(){s=!0,c(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(m,d){n=c(m,d,0)},this.setState=function(m,d,v){const _=m.clippingPlanes,E=m.clipIntersection,y=m.clipShadows,f=t.get(m);if(!r||_===null||_.length===0||s&&!y)s?c(null):u();else{const p=s?0:i,g=p*4;let M=f.clippingState||null;l.value=M,M=c(_,d,g,v);for(let w=0;w!==g;++w)M[w]=n[w];f.clippingState=M,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=p}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(m,d,v,_){const E=m!==null?m.length:0;let y=null;if(E!==0){if(y=l.value,_!==!0||y===null){const f=v+E*4,p=d.matrixWorldInverse;a.getNormalMatrix(p),(y===null||y.length<f)&&(y=new Float32Array(f));for(let g=0,M=v;g!==E;++g,M+=4)o.copy(m[g]).applyMatrix4(p,a),o.normal.toArray(y,M),y[M+3]=o.constant}l.value=y,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,y}}class Sp extends Vi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new K_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ri(5,5,5),s=new Vr({name:"CubemapFromEquirect",uniforms:So(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:On,blending:lo});s.uniforms.tEquirect.value=n;const o=new He(r,s),a=n.minFilter;return n.minFilter===Cr&&(n.minFilter=Xn),new ch(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const M0=256,jw=3,eT=20,sx=256,ox=16,tT=3,nT=new Y,iT=new Ge;class Xu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ch(1,10,null),this._boxMesh=new He(new ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=nT}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),c=this._getSourceTarget(!0);n>0&&(c.texture.mipmapsAutoUpdate=!1);const m=l.autoClear,d=l.autoClearColor,v=l.autoClearDepth,_=l.autoClearStencil,E=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(e.background=l.getClearColor(iT));const y=new ch(i,r,c);return y.position.copy(a),y.update(l,e),l.autoClear=m,l.autoClearColor=d,l.autoClearDepth=v,l.autoClearStencil=_,e.background=E,n>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=w0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=E0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(M0,PS(e))}_fromTexture(e,n){e.mapping===_o||e.mapping===Na?this._setSize(e.image.length===0?M0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=S0(e,!1,!1),i=Math.log2(e)-jw;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=S0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===_o||e.mapping===Na?(this._cubemapMaterial===null&&(this._cubemapMaterial=w0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=E0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=rT(),this._integrationMaterial=sT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/ox);for(let o=0;o<=i;o++){const a=Xu.lodToRoughness(o,i);if(o>i-tT)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(sx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=oT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function S0(t,e,n){return new Sp(t,{minFilter:Cr,generateMipmaps:e,type:Xi,colorSpace:Uu,depthBuffer:n})}function Va(t,e,n){return new Vr({name:t,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:n,side:On,blending:lo,depthTest:!1,depthWrite:!1})}function rT(){return Va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sx}u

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
	`)}function sT(){return Va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ox}},`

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
	`)}function oT(){return Va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${eT}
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
	`)}function E0(){return Va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function w0(){return Va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function aT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(d,v=!1){return d==null?null:v?o(d):s(d)}function s(d){if(d&&d.isTexture){const v=d.mapping;if(v===Bc||v===Gc)if(e.has(d)){const _=e.get(d).texture;return a(_,d.mapping)}else{const _=d.image;if(_&&_.height>0){const E=new Sp(_.height);return E.fromEquirectangularTexture(t,d),e.set(d,E),d.addEventListener("dispose",u),a(E.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const v=d.mapping,_=v===Bc||v===Gc,E=v===_o||v===Na;if(_||E){let y=n.get(d);const f=y!==void 0?y.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==f)return i===null&&(i=new Xu(t)),y=_?i.fromEquirectangular(d,y):i.fromCubemap(d,y),y.texture.pmremVersion=d.pmremVersion,n.set(d,y),y.texture;if(y!==void 0)return y.texture;{const p=d.image;return _&&p&&p.height>0||E&&p&&l(p)?(i===null&&(i=new Xu(t)),y=_?i.fromEquirectangular(d):i.fromCubemap(d),y.texture.pmremVersion=d.pmremVersion,n.set(d,y),d.addEventListener("dispose",c),y.texture):null}}}return d}function a(d,v){return v===Bc?d.mapping=_o:v===Gc&&(d.mapping=Na),d}function l(d){let v=0;const _=6;for(let E=0;E<_;E++)d[E]!==void 0&&v++;return v===_}function u(d){const v=d.target;v.removeEventListener("dispose",u);const _=e.get(v);_!==void 0&&(e.delete(v),_.dispose())}function c(d){const v=d.target;v.removeEventListener("dispose",c);const _=n.get(v);_!==void 0&&(n.delete(v),_.dispose())}function m(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:m}}function lT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&ou("WebGLRenderer: "+i+" extension not supported."),r}}}function uT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(_=>delete r[_]);function a(_){l(_.target)}function l(_){_.index!==null&&e.remove(_.index);for(const y in _.attributes)e.remove(_.attributes[y]);_.removeEventListener("dispose",a),delete r[_.id],o.unregister(_);const E=s.get(_);E&&(e.remove(E),s.delete(_)),i.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function u(_,E){return r[E.id]!==void 0||(E.addEventListener("dispose",a),r[E.id]=new WeakRef(E),o.register(E,E.id,E),n.memory.geometries++),E}function c(_){const E=_.attributes;for(const y in E)e.update(E[y],t.ARRAY_BUFFER)}function m(_){const E=_.index,y=_.attributes.position;let f=0;if(y===void 0)return;const p=E!==null?E.array.length:y.array.length/3-1,g=y.count>=65535?W_:V_,M=new g(Math.ceil(p/3)*6,1),w=M.array;if(E!==null){const h=E.array;f=E.version;for(let S=0,R=0;S<p;S+=3){const b=h[S+0],P=h[S+1],D=h[S+2];w[R++]=b,w[R++]=P,w[R++]=P,w[R++]=D,w[R++]=D,w[R++]=b}}else{f=y.version;for(let h=0,S=0;h<p;h+=3){const R=h+0,b=h+1,P=h+2;w[S++]=R,w[S++]=b,w[S++]=b,w[S++]=P,w[S++]=P,w[S++]=R}}M.version=f;const x=s.get(_);x&&e.remove(x),s.set(_,M)}function d(_){const E=s.get(_);if(E){const y=_.index;y!==null&&E.version<y.version&&m(_)}else m(_);return s.get(_)}function v(){for(const _ in r){const E=r[_].deref();E!==void 0&&l(E)}}return{get:u,update:c,getWireframeAttribute:d,dispose:v}}function cT(t,e,n){let i;function r(m){i=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,d){t.drawElements(i,d,s,m*o),n.update(d,i,1)}function u(m,d,v){v!==0&&(t.drawElementsInstanced(i,d,s,m*o,v),n.update(d,i,v))}function c(m,d,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,m,0,v);let E=0;for(let y=0;y<v;y++)E+=d[y];n.update(E,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function fT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:wt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function dT(t,e,n){const i=new WeakMap,r=new Xt;function s(o,a,l){const u=o.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=c!==void 0?c.length:0;let d=i.get(a);if(d===void 0||d.count!==m){let b=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",b)};var v=b;d!==void 0&&d.texture.dispose();const _=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],g=a.morphAttributes.color||[];let M=0;_===!0&&(M=1),E===!0&&(M=2),y===!0&&(M=3);let w=a.attributes.position.count*M,x=1;w>e.maxTextureSize&&(x=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const h=new Float32Array(w*x*4*m),S=new z_(h,w,x,m);S.type=Ai,S.needsUpdate=!0;const R=M*4;for(let P=0;P<m;P++){const D=f[P],k=p[P],C=g[P],I=w*x*4*P;for(let B=0;B<D.count;B++){const N=B*R;_===!0&&(r.fromBufferAttribute(D,B),h[I+N+0]=r.x,h[I+N+1]=r.y,h[I+N+2]=r.z,h[I+N+3]=0),E===!0&&(r.fromBufferAttribute(k,B),h[I+N+4]=r.x,h[I+N+5]=r.y,h[I+N+6]=r.z,h[I+N+7]=0),y===!0&&(r.fromBufferAttribute(C,B),h[I+N+8]=r.x,h[I+N+9]=r.y,h[I+N+10]=r.z,h[I+N+11]=C.itemSize===4?r.w:1)}}d={count:m,texture:S,size:new Je(w,x)},i.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let _=0;for(let y=0;y<u.length;y++)_+=u[y];const E=a.morphTargetsRelative?1:1-_;l.getUniforms().setValue(t,"morphTargetBaseInfluence",E),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:s}}function hT(t,e,n,i,r){let s=new WeakMap;function o(u){const c=r.render.frame,m=u.geometry,d=e.get(u,m);if(s.get(d)!==c&&(e.update(d),s.set(d,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==c&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,c))),u.isSkinnedMesh){const v=u.skeleton;s.get(v)!==c&&(v.update(),s.set(v,c))}return d}function a(){s=new WeakMap}function l(u){const c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:a}}const pT={[x_]:"LINEAR_TONE_MAPPING",[y_]:"REINHARD_TONE_MAPPING",[M_]:"CINEON_TONE_MAPPING",[cp]:"ACES_FILMIC_TONE_MAPPING",[E_]:"AGX_TONE_MAPPING",[w_]:"NEUTRAL_TONE_MAPPING",[S_]:"CUSTOM_TONE_MAPPING"};function mT(t,e,n,i,r,s){const o=new Vi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const c=new an;c.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Ht([0,2,0,0,2,0],2));const m=new o1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new He(c,m),v=new nx(-1,1,1,-1,0,1);let _=null,E=null,y=!1,f,p=null,g=[],M=!1;this.setSize=function(w,x){o.setSize(w,x),a!==null&&a.setSize(w,x),l!==null&&l.setSize(w,x);for(let h=0;h<g.length;h++){const S=g[h];S.setSize&&S.setSize(w,x)}},this.setEffects=function(w){g=w,M=g.length>0&&g[0].isRenderPass===!0;const x=o.width,h=o.height;g.length>0&&a===null&&(a=new Vi(x,h,{type:Xi,depthBuffer:!1,stencilBuffer:!1}),l=new Vi(x,h,{type:Xi,depthBuffer:!1,stencilBuffer:!1}));const S=r===!0&&g.some(R=>R.needsDepthTexture===!0);S!==(o.depthTexture!==null)&&(S===!0&&u===null&&(u=new yo(x,h),s===!0&&(u.format=Pr,u.type=xo)),o.dispose(),o.depthTexture=S?u:null,o.resolveDepthBuffer=S,o.storeMultisampledDepthBuffer=S);for(let R=0;R<g.length;R++){const b=g[R];b.setSize&&b.setSize(x,h),S&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(u)}},this.begin=function(w,x){if(y||w.toneMapping===or&&g.length===0)return!1;if(p=x,x!==null){const h=x.width,S=x.height;(o.width!==h||o.height!==S)&&this.setSize(h,S)}return M===!1&&w.setRenderTarget(o),f=w.toneMapping,w.toneMapping=or,!0},this.hasRenderPass=function(){return M},this.end=function(w,x){w.toneMapping=f,y=!0;let h=o,S=a;for(let R=0;R<g.length;R++){const b=g[R];b.enabled!==!1&&(b.render(w,S,h,x),b.needsSwap!==!1&&(h=S,S=S===a?l:a))}if(_!==w.outputColorSpace||E!==w.toneMapping){_=w.outputColorSpace,E=w.toneMapping,m.defines={},xt.getTransfer(_)===Pt&&(m.defines.SRGB_TRANSFER="");const R=pT[E];R&&(m.defines[R]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=h.texture,w.setRenderTarget(p),w.render(d,v),p=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c.dispose(),m.dispose()}}const ax=new Cn,lx=new yo(1,1),ux=new Z_(1),cx=new z_,fx=new FS,dx=new K_,T0=[],A0=[],R0=new Float32Array(16),b0=new Float32Array(9),C0=new Float32Array(4);function bo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=T0[r];if(s===void 0&&(s=new Float32Array(r),T0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function ln(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function un(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function dc(t,e){let n=A0[e];n===void 0&&(n=new Int32Array(e),A0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function gT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function vT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2fv(this.addr,e),un(n,e)}}function _T(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(ln(n,e))return;t.uniform3fv(this.addr,e),un(n,e)}}function xT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4fv(this.addr,e),un(n,e)}}function yT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),un(n,e)}else{if(ln(n,i))return;C0.set(i),t.uniformMatrix2fv(this.addr,!1,C0),un(n,i)}}function MT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),un(n,e)}else{if(ln(n,i))return;b0.set(i),t.uniformMatrix3fv(this.addr,!1,b0),un(n,i)}}function ST(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(ln(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),un(n,e)}else{if(ln(n,i))return;R0.set(i),t.uniformMatrix4fv(this.addr,!1,R0),un(n,i)}}function ET(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function wT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2iv(this.addr,e),un(n,e)}}function TT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3iv(this.addr,e),un(n,e)}}function AT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4iv(this.addr,e),un(n,e)}}function RT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function bT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(ln(n,e))return;t.uniform2uiv(this.addr,e),un(n,e)}}function CT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(ln(n,e))return;t.uniform3uiv(this.addr,e),un(n,e)}}function PT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(ln(n,e))return;t.uniform4uiv(this.addr,e),un(n,e)}}function hc(t){return t.version===0&&(t.compareFunction=N_,t.needsUpdate=!0),t}function LT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=hc(lx):s=ax,n.setTexture2D(e||s,r)}function IT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||fx,r)}function DT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=hc(ux):s=dx,n.setTextureCube(e||s,r)}function NT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||cx,r)}function UT(t){switch(t){case 5126:return gT;case 35664:return vT;case 35665:return _T;case 35666:return xT;case 35674:return yT;case 35675:return MT;case 35676:return ST;case 5124:case 35670:return ET;case 35667:case 35671:return wT;case 35668:case 35672:return TT;case 35669:case 35673:return AT;case 5125:return RT;case 36294:return bT;case 36295:return CT;case 36296:return PT;case 35678:case 36198:case 36298:case 36306:case 35682:return LT;case 35679:case 36299:case 36307:return IT;case 35680:case 36300:case 36308:case 36293:return DT;case 36289:case 36303:case 36311:case 36292:return NT}}function FT(t,e){t.uniform1fv(this.addr,e)}function OT(t,e){const n=bo(e,this.size,2);t.uniform2fv(this.addr,n)}function kT(t,e){const n=bo(e,this.size,3);t.uniform3fv(this.addr,n)}function zT(t,e){const n=bo(e,this.size,4);t.uniform4fv(this.addr,n)}function BT(t,e){const n=bo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function GT(t,e){const n=bo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function HT(t,e){const n=bo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function VT(t,e){t.uniform1iv(this.addr,e)}function WT(t,e){t.uniform2iv(this.addr,e)}function XT(t,e){t.uniform3iv(this.addr,e)}function YT(t,e){t.uniform4iv(this.addr,e)}function qT(t,e){t.uniform1uiv(this.addr,e)}function $T(t,e){t.uniform2uiv(this.addr,e)}function KT(t,e){t.uniform3uiv(this.addr,e)}function ZT(t,e){t.uniform4uiv(this.addr,e)}function JT(t,e,n){const i=this.cache,r=e.length,s=dc(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),un(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=hc(lx):o=ax;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function QT(t,e,n){const i=this.cache,r=e.length,s=dc(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||fx,s[o])}function jT(t,e,n){const i=this.cache,r=e.length,s=dc(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),un(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=hc(ux):o=dx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function eA(t,e,n){const i=this.cache,r=e.length,s=dc(n,r);ln(i,s)||(t.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||cx,s[o])}function tA(t){switch(t){case 5126:return FT;case 35664:return OT;case 35665:return kT;case 35666:return zT;case 35674:return BT;case 35675:return GT;case 35676:return HT;case 5124:case 35670:return VT;case 35667:case 35671:return WT;case 35668:case 35672:return XT;case 35669:case 35673:return YT;case 5125:return qT;case 36294:return $T;case 36295:return KT;case 36296:return ZT;case 35678:case 36198:case 36298:case 36306:case 35682:return JT;case 35679:case 36299:case 36307:return QT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return eA}}class nA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=UT(n.type)}}class iA{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=tA(n.type)}}class rA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const mf=/(\w+)(\])?(\[|\.)?/g;function P0(t,e){t.seq.push(e),t.map[e.id]=e}function sA(t,e,n){const i=t.name,r=i.length;for(mf.lastIndex=0;;){const s=mf.exec(i),o=mf.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){P0(n,u===void 0?new nA(a,t,e):new iA(a,t,e));break}else{let m=n.map[a];m===void 0&&(m=new rA(a),P0(n,m)),n=m}}}class au{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);sA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function L0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const oA=37297;let aA=0;function lA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const I0=new tt;function uA(t){xt._getMatrix(I0,xt.workingColorSpace,t);const e=`mat3( ${I0.elements.map(n=>n.toFixed(4))} )`;switch(xt.getTransfer(t)){case Fu:return[e,"LinearTransferOETF"];case Pt:return[e,"sRGBTransferOETF"];default:return et("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function D0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+lA(t.getShaderSource(e),a)}else return s}function cA(t,e){const n=uA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fA={[x_]:"Linear",[y_]:"Reinhard",[M_]:"Cineon",[cp]:"ACESFilmic",[E_]:"AgX",[w_]:"Neutral",[S_]:"Custom"};function dA(t,e){const n=fA[e];return n===void 0?(et("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Ul=new Y;function hA(){xt.getLuminanceCoefficients(Ul);const t=Ul.x.toFixed(4),e=Ul.y.toFixed(4),n=Ul.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(na).join(`
`)}function mA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function gA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function na(t){return t!==""}function N0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function U0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vA=/^[ \t]*#include +<([\w\d./]+)>/gm;function fh(t){return t.replace(vA,_A)}function _A(t,e){const n=ut[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return fh(n)}const xA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function F0(t){return t.replace(xA,yA)}function yA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function O0(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const MA={[tu]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function SA(t){return MA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const EA={[Na]:"ENVMAP_MODE_REFRACTION"};function wA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":EA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const TA={[up]:"ENVMAP_BLENDING_MULTIPLY",[pS]:"ENVMAP_BLENDING_MIX",[mS]:"ENVMAP_BLENDING_ADD"};function AA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":TA[t.combine]||"ENVMAP_BLENDING_NONE"}function RA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=SA(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=wA(n),m=AA(n),d=pA(n),v=mA(s),_=r.createProgram();let E,y,f=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(E=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(na).join(`
`),E.length>0&&(E+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(na).join(`
`),y.length>0&&(y+=`
`)):(E=[O0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(na).join(`
`),y=[O0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+c:"",n.envMap?"#define "+m:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==or?"#define TONE_MAPPING":"",n.toneMapping!==or?ut.tonemapping_pars_fragment:"",n.toneMapping!==or?dA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,cA("linearToOutputTexel",n.outputColorSpace),hA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(na).join(`
`)),o=fh(o),o=N0(o,n),o=U0(o,n),a=fh(a),a=N0(a,n),a=U0(a,n),o=F0(o),a=F0(a),n.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,E=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,y=["#define varying in",n.glslVersion===Vm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Vm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const p=f+E+o,g=f+y+a,M=L0(r,r.VERTEX_SHADER,p),w=L0(r,r.FRAGMENT_SHADER,g);r.attachShader(_,M),r.attachShader(_,w),n.index0AttributeName!==void 0?r.bindAttribLocation(_,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function x(b){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(_)||"",D=r.getShaderInfoLog(M)||"",k=r.getShaderInfoLog(w)||"",C=P.trim(),I=D.trim(),B=k.trim();let N=!0,H=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(N=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,_,M,w);else{const z=D0(r,M,"vertex"),O=D0(r,w,"fragment");wt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+C+`
`+z+`
`+O)}else C!==""?et("WebGLProgram: Program Info Log:",C):(I===""||B==="")&&(H=!1);H&&(b.diagnostics={runnable:N,programLog:C,vertexShader:{log:I,prefix:E},fragmentShader:{log:B,prefix:y}})}r.deleteShader(M),r.deleteShader(w),h=new au(r,_),S=gA(r,_)}let h;this.getUniforms=function(){return h===void 0&&x(this),h};let S;this.getAttributes=function(){return S===void 0&&x(this),S};let R=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=r.getProgramParameter(_,oA)),R},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=aA++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=M,this.fragmentShader=w,this}let bA=0;class CA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new PA(e),n.set(e,i)),i}}class PA{constructor(e){this.id=bA++,this.code=e,this.usedTimes=0}}function LA(t){return t===xs||t===Iu||t===Du}function IA(t,e,n,i,r,s){const o=new B_,a=new CA,l=new Set,u=[],c=new Map,m=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(h){return l.add(h),h===0?"uv":`uv${h}`}function _(h,S,R,b,P,D){const k=b.fog,C=P.geometry,I=h.isMeshStandardMaterial||h.isMeshLambertMaterial||h.isMeshPhongMaterial?b.environment:null,B=h.isMeshStandardMaterial||h.isMeshLambertMaterial&&!h.envMap||h.isMeshPhongMaterial&&!h.envMap,N=e.get(h.envMap||I,B),H=d[h.type];let z=i.precision;h.precision!==null&&(z=i.getMaxPrecision(h.precision),z!==h.precision&&et("WebGLProgram.getParameters:",h.precision,"not supported, using",z,"instead."));const O=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,V=O!==void 0?O.length:0;let te=0;C.morphAttributes.position!==void 0&&(te=1),C.morphAttributes.normal!==void 0&&(te=2),C.morphAttributes.color!==void 0&&(te=3);let ve,K,de,pe;if(H){const U=ki[H];ve=U.vertexShader,K=U.fragmentShader}else{ve=h.vertexShader,K=h.fragmentShader;const U=a.getVertexShaderStage(h),j=a.getFragmentShaderStage(h);a.update(h,U,j),de=U.id,pe=j.id}const xe=t.getRenderTarget(),he=t.state.buffers.depth.getReversed(),Ne=P.isInstancedMesh===!0,pt=P.isBatchedMesh===!0,Ve=!!h.map,at=!!h.matcap,qe=!!N,Be=qe&&N.isPMREMTexture===!0,Ct=!!h.aoMap,Tt=!!h.lightMap,nt=!!h.bumpMap&&h.wireframe===!1,vt=!!h.normalMap,$t=!!h.displacementMap,Ye=!!h.emissiveMap,It=!!h.metalnessMap,Dt=!!h.roughnessMap,Ut=h.anisotropy>0,X=h.clearcoat>0,Mt=h.diffuseRoughness>0,Ze=h.dispersion>0,_t=h.retroreflectivity>0,Ee=h.iridescence>0,lt=h.sheen>0,Le=h.transmission>0,$e=Ut&&!!h.anisotropyMap,L=X&&!!h.clearcoatMap,T=X&&!!h.clearcoatNormalMap,$=X&&!!h.clearcoatRoughnessMap,fe=Mt&&!!h.diffuseRoughnessMap,ae=Ee&&!!h.iridescenceMap,_e=Ee&&!!h.iridescenceThicknessMap,Se=lt&&!!h.sheenColorMap,ne=lt&&!!h.sheenRoughnessMap,se=!!h.specularMap,ye=!!h.specularColorMap,F=!!h.specularIntensityMap,oe=Le&&!!h.transmissionMap,ie=Le&&!!h.thicknessMap,G=!!h.gradientMap,q=!!h.alphaMap,Q=h.alphaTest>0,le=!!h.alphaHash,ce=!!h.extensions;let ue=or;h.toneMapped&&(xe===null||xe.isXRRenderTarget===!0)&&(ue=t.toneMapping);const be=Be?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Xe={shaderID:H,shaderType:h.type,shaderName:h.name,vertexShader:ve,fragmentShader:K,defines:h.defines,customVertexShaderID:de,customFragmentShaderID:pe,isRawShaderMaterial:h.isRawShaderMaterial===!0,glslVersion:h.glslVersion,precision:z,batching:pt,batchingColor:pt&&P._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&P.instanceColor!==null,instancingMorph:Ne&&P.morphTexture!==null,outputColorSpace:xe===null?t.outputColorSpace:xe.isXRRenderTarget===!0?xe.texture.colorSpace:xt.workingColorSpace,alphaToCoverage:!!h.alphaToCoverage,map:Ve,matcap:at,envMap:qe,envMapMode:qe&&N.mapping,envMapPMREM:Be,envMapMaxLod:Be?be.length-1:null,envMapSize:Be?be[0].width:null,aoMap:Ct,lightMap:Tt,bumpMap:nt,normalMap:vt,displacementMap:$t,emissiveMap:Ye,normalMapObjectSpace:vt&&h.normalMapType===_S,normalMapTangentSpace:vt&&h.normalMapType===Nu,packedNormalMap:vt&&h.normalMapType===Nu&&LA(h.normalMap.format),metalnessMap:It,roughnessMap:Dt,anisotropy:Ut,anisotropyMap:$e,clearcoat:X,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:$,diffuseRoughness:Mt,diffuseRoughnessMap:fe,dispersion:Ze,retroreflection:_t,iridescence:Ee,iridescenceMap:ae,iridescenceThicknessMap:_e,sheen:lt,sheenColorMap:Se,sheenRoughnessMap:ne,specularMap:se,specularColorMap:ye,specularIntensityMap:F,transmission:Le,transmissionMap:oe,thicknessMap:ie,gradientMap:G,opaque:h.transparent===!1&&h.blending===pa&&h.alphaToCoverage===!1,alphaMap:q,alphaTest:Q,alphaHash:le,combine:h.combine,mapUv:Ve&&v(h.map.channel),aoMapUv:Ct&&v(h.aoMap.channel),lightMapUv:Tt&&v(h.lightMap.channel),bumpMapUv:nt&&v(h.bumpMap.channel),normalMapUv:vt&&v(h.normalMap.channel),displacementMapUv:$t&&v(h.displacementMap.channel),emissiveMapUv:Ye&&v(h.emissiveMap.channel),metalnessMapUv:It&&v(h.metalnessMap.channel),roughnessMapUv:Dt&&v(h.roughnessMap.channel),anisotropyMapUv:$e&&v(h.anisotropyMap.channel),clearcoatMapUv:L&&v(h.clearcoatMap.channel),clearcoatNormalMapUv:T&&v(h.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&v(h.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&v(h.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&v(h.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(h.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(h.sheenColorMap.channel),sheenRoughnessMapUv:ne&&v(h.sheenRoughnessMap.channel),specularMapUv:se&&v(h.specularMap.channel),specularColorMapUv:ye&&v(h.specularColorMap.channel),specularIntensityMapUv:F&&v(h.specularIntensityMap.channel),transmissionMapUv:oe&&v(h.transmissionMap.channel),thicknessMapUv:ie&&v(h.thicknessMap.channel),alphaMapUv:q&&v(h.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(vt||Ut),vertexNormals:!!C.attributes.normal,vertexColors:h.vertexColors,vertexAlphas:h.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!C.attributes.uv&&(Ve||q),fog:!!k,useFog:h.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:h.wireframe===!1&&(h.flatShading===!0||C.attributes.normal===void 0&&vt===!1&&(h.isMeshLambertMaterial||h.isMeshPhongMaterial||h.isMeshStandardMaterial||h.isMeshPhysicalMaterial)),sizeAttenuation:h.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:he,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:te,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numLightProbeGrids:D.filter(U=>U.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:h.dithering,shadowMapEnabled:t.shadowMap.enabled&&R.length>0,shadowMapType:t.shadowMap.type,toneMapping:ue,decodeVideoTexture:Ve&&h.map.isVideoTexture===!0&&xt.getTransfer(h.map.colorSpace)===Pt,decodeVideoTextureEmissive:Ye&&h.emissiveMap.isVideoTexture===!0&&xt.getTransfer(h.emissiveMap.colorSpace)===Pt,premultipliedAlpha:h.premultipliedAlpha,doubleSided:h.side===ei,flipSided:h.side===On,useDepthPacking:h.depthPacking>=0,depthPacking:h.depthPacking||0,index0AttributeName:h.index0AttributeName,extensionClipCullDistance:ce&&h.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&h.extensions.multiDraw===!0||pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:h.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function E(h){const S=[];if(h.shaderID?S.push(h.shaderID):(S.push(h.customVertexShaderID),S.push(h.customFragmentShaderID)),h.defines!==void 0)for(const R in h.defines)S.push(R),S.push(h.defines[R]);return h.isRawShaderMaterial===!1&&(y(S,h),f(S,h),S.push(t.outputColorSpace)),S.push(h.customProgramCacheKey),S.join()}function y(h,S){h.push(S.precision),h.push(S.outputColorSpace),h.push(S.envMapMode),h.push(S.envMapPMREM),h.push(S.envMapMaxLod),h.push(S.envMapSize),h.push(S.mapUv),h.push(S.alphaMapUv),h.push(S.lightMapUv),h.push(S.aoMapUv),h.push(S.bumpMapUv),h.push(S.normalMapUv),h.push(S.displacementMapUv),h.push(S.emissiveMapUv),h.push(S.metalnessMapUv),h.push(S.roughnessMapUv),h.push(S.anisotropyMapUv),h.push(S.clearcoatMapUv),h.push(S.clearcoatNormalMapUv),h.push(S.clearcoatRoughnessMapUv),h.push(S.diffuseRoughnessMapUv),h.push(S.iridescenceMapUv),h.push(S.iridescenceThicknessMapUv),h.push(S.sheenColorMapUv),h.push(S.sheenRoughnessMapUv),h.push(S.specularMapUv),h.push(S.specularColorMapUv),h.push(S.specularIntensityMapUv),h.push(S.transmissionMapUv),h.push(S.thicknessMapUv),h.push(S.combine),h.push(S.fogExp2),h.push(S.sizeAttenuation),h.push(S.morphTargetsCount),h.push(S.numSunLights),h.push(S.numDirLights),h.push(S.numPointLights),h.push(S.numSpotLights),h.push(S.numSpotLightMaps),h.push(S.numHemiLights),h.push(S.numRectAreaLights),h.push(S.numSunLightShadows),h.push(S.numDirLightShadows),h.push(S.numPointLightShadows),h.push(S.numSpotLightShadows),h.push(S.numSpotLightShadowsWithMaps),h.push(S.numLightProbes),h.push(S.numLightProbeGrids),h.push(S.shadowMapType),h.push(S.toneMapping),h.push(S.numClippingPlanes),h.push(S.numClipIntersection),h.push(S.depthPacking)}function f(h,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),h.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),h.push(o.mask)}function p(h){const S=d[h.type];let R;if(S){const b=ki[S];R=i1.clone(b.uniforms)}else R=h.uniforms;return R}function g(h,S){let R=c.get(S);return R!==void 0?++R.usedTimes:(R=new RA(t,S,h,r),u.push(R),c.set(S,R)),R}function M(h){if(--h.usedTimes===0){const S=u.indexOf(h);u[S]=u[u.length-1],u.pop(),c.delete(h.cacheKey),h.destroy()}}function w(h){a.remove(h)}function x(){a.dispose()}return{getParameters:_,getProgramCacheKey:E,getUniforms:p,acquireProgram:g,releaseProgram:M,releaseShaderCache:w,programs:u,dispose:x}}function DA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function NA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function k0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function z0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(d){let v=0;return d.isInstancedMesh&&(v+=2),d.isSkinnedMesh&&(v+=1),v}function a(d,v,_,E,y,f){let p=t[e];return p===void 0?(p={id:d.id,object:d,geometry:v,material:_,materialVariant:o(d),groupOrder:E,renderOrder:d.renderOrder,z:y,group:f},t[e]=p):(p.id=d.id,p.object=d,p.geometry=v,p.material=_,p.materialVariant=o(d),p.groupOrder=E,p.renderOrder=d.renderOrder,p.z=y,p.group=f),e++,p}function l(d,v,_,E,y,f,p){p.reversedDepth===!0&&(y=-y);const g=a(d,v,_,E,y,f);_.transmission>0?i.push(g):_.transparent===!0?r.push(g):n.push(g)}function u(d,v,_,E,y,f){const p=a(d,v,_,E,y,f);_.transmission>0?i.unshift(p):_.transparent===!0?r.unshift(p):n.unshift(p)}function c(d,v){n.length>1&&n.sort(d||NA),i.length>1&&i.sort(v||k0),r.length>1&&r.sort(v||k0)}function m(){for(let d=e,v=t.length;d<v;d++){const _=t[d];if(_.id===null)break;_.id=null,_.object=null,_.geometry=null,_.material=null,_.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:m,sort:c}}function UA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new z0,t.set(i,[o])):r>=s.length?(o=new z0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function FA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new Y,color:new Ge};break;case"SpotLight":n={position:new Y,direction:new Y,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new Y,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":n={direction:new Y,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":n={color:new Ge,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return t[e.id]=n,n}}}function OA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let kA=0;function zA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function BA(t){const e=new FA,n=OA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new Y);const r=new Y,s=new Rt,o=new Rt;function a(u){let c=0,m=0,d=0;for(let D=0;D<9;D++)i.probe[D].set(0,0,0);let v=0,_=0,E=0,y=0,f=0,p=0,g=0,M=0,w=0,x=0,h=0,S=0,R=0,b=0;u.sort(zA);for(let D=0,k=u.length;D<k;D++){const C=u[D],I=C.color,B=C.intensity,N=C.distance;let H=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===xs?H=C.shadow.map.texture:H=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)c+=I.r*B,m+=I.g*B,d+=I.b*B;else if(C.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(C.sh.coefficients[z],B);b++}else if(C.isSunLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const O=C.shadow,V=n.get(C);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),i.sunShadow[_]=V,i.sunShadowMap[_]=H;const te=O.getViewportCount();for(let ve=0;ve<te;ve++)i.sunShadowMatrix[E+ve]=O.getMatrix(ve),i.sunShadowCascade[E+ve]=O._cascadeData[ve];E+=te,_++}i.sun[v]=z,v++}else if(C.isDirectionalLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const O=C.shadow,V=n.get(C);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,i.directionalShadow[y]=V,i.directionalShadowMap[y]=H,i.directionalShadowMatrix[y]=C.shadow.matrix,w++}i.directional[y]=z,y++}else if(C.isSpotLight){const z=e.get(C);z.position.setFromMatrixPosition(C.matrixWorld),z.color.copy(I).multiplyScalar(B),z.distance=N,z.coneCos=Math.cos(C.angle),z.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),z.decay=C.decay,i.spot[p]=z;const O=C.shadow;if(C.map&&(i.spotLightMap[S]=C.map,S++,O.updateMatrices(C),C.castShadow&&R++),i.spotLightMatrix[p]=O.matrix,C.castShadow){const V=n.get(C);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,i.spotShadow[p]=V,i.spotShadowMap[p]=H,h++}p++}else if(C.isRectAreaLight){const z=e.get(C);z.color.copy(I).multiplyScalar(B),z.halfWidth.set(C.width*.5,0,0),z.halfHeight.set(0,C.height*.5,0),i.rectArea[g]=z,g++}else if(C.isPointLight){const z=e.get(C);if(z.color.copy(C.color).multiplyScalar(C.intensity),z.distance=C.distance,z.decay=C.decay,C.castShadow){const O=C.shadow,V=n.get(C);V.shadowIntensity=O.intensity,V.shadowBias=O.bias,V.shadowNormalBias=O.normalBias,V.shadowRadius=O.radius,V.shadowMapSize=O.mapSize,V.shadowCameraNear=O.camera.near,V.shadowCameraFar=O.camera.far,i.pointShadow[f]=V,i.pointShadowMap[f]=H,i.pointShadowMatrix[f]=C.shadow.matrix,x++}i.point[f]=z,f++}else if(C.isHemisphereLight){const z=e.get(C);z.skyColor.copy(C.color).multiplyScalar(B),z.groundColor.copy(C.groundColor).multiplyScalar(B),i.hemi[M]=z,M++}}g>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Pe.LTC_FLOAT_1,i.rectAreaLTC2=Pe.LTC_FLOAT_2):(i.rectAreaLTC1=Pe.LTC_HALF_1,i.rectAreaLTC2=Pe.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=m,i.ambient[2]=d;const P=i.hash;(P.sunLength!==v||P.directionalLength!==y||P.pointLength!==f||P.spotLength!==p||P.rectAreaLength!==g||P.hemiLength!==M||P.numSunShadows!==_||P.numDirectionalShadows!==w||P.numPointShadows!==x||P.numSpotShadows!==h||P.numSpotMaps!==S||P.numLightProbes!==b)&&(i.sun.length=v,i.directional.length=y,i.spot.length=p,i.rectArea.length=g,i.point.length=f,i.hemi.length=M,i.sunShadow.length=_,i.sunShadowMap.length=_,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=x,i.pointShadowMap.length=x,i.pointShadowMatrix.length=x,i.spotShadow.length=h,i.spotShadowMap.length=h,i.spotLightMatrix.length=h+S-R,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=b,P.sunLength=v,P.directionalLength=y,P.pointLength=f,P.spotLength=p,P.rectAreaLength=g,P.hemiLength=M,P.numSunShadows=_,P.numDirectionalShadows=w,P.numPointShadows=x,P.numSpotShadows=h,P.numSpotMaps=S,P.numLightProbes=b,i.version=kA++)}function l(u,c){let m=0,d=0,v=0,_=0,E=0,y=0;const f=c.matrixWorldInverse;for(let p=0,g=u.length;p<g;p++){const M=u[p];if(M.isSunLight){const w=i.sun[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),m++}else if(M.isDirectionalLight){const w=i.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),d++}else if(M.isSpotLight){const w=i.spot[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),w.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(f),_++}else if(M.isRectAreaLight){const w=i.rectArea[E];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),o.identity(),s.copy(M.matrixWorld),s.premultiply(f),o.extractRotation(s),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),E++}else if(M.isPointLight){const w=i.point[v];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(f),v++}else if(M.isHemisphereLight){const w=i.hemi[y];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(f),y++}}}return{setup:a,setupView:l,state:i}}function B0(t){const e=new BA(t),n=[],i=[],r=[];function s(m){c.camera=m,n.length=0,i.length=0,r.length=0}function o(m){m.isLightProbeGrid?r.push(m):n.push(m)}function a(m){i.push(m)}function l(){e.setup(n),r.sort((m,d)=>m.priority-d.priority||m.id-d.id)}function u(m){e.setupView(n,m)}const c={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function GA(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new B0(t),e.set(r,[a])):s>=o.length?(a=new B0(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const HA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,VA=`uniform sampler2D shadow_pass;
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
}`,WA=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],XA=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],G0=new Rt,Yo=new Y,gf=new Y;function YA(t,e,n){let i=new Oa;const r=new Je,s=new Je,o=new Xt,a=new a1,l=new l1,u={},c=n.maxTextureSize,m={[_s]:On,[On]:_s,[ei]:ei},d=new Vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:HA,fragmentShader:VA}),v=d.clone();v.defines.HORIZONTAL_PASS=1;const _=new an;_.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new He(_,d),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let f=this.type;this.render=function(x,h,S){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||x.length===0)return;this.type===g_&&(et("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tu);const R=t.getRenderTarget(),b=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),D=t.state;D.setBlending(lo),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const k=f!==this.type;k&&h.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(I=>I.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,I=x.length;C<I;C++){const B=x[C],N=B.shadow;if(N===void 0){et("WebGLShadowMap:",B,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const H=N.getFrameExtents();r.multiply(H),s.copy(N.mapSize),(r.x>c||r.y>c)&&(r.x>c&&(s.x=Math.floor(c/H.x),r.x=s.x*H.x,N.mapSize.x=s.x),r.y>c&&(s.y=Math.floor(c/H.y),r.y=s.y*H.y,N.mapSize.y=s.y));const z=t.state.buffers.depth.getReversed();if(N.camera._reversedDepth=z,N.map===null||k===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===ta){if(B.isPointLight){et("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Vi(r.x,r.y,{format:xs,type:Xi,minFilter:Xn,magFilter:Xn,generateMipmaps:!1}),N.map.texture.name=B.name+".shadowMap",N.map.depthTexture=new yo(r.x,r.y,Ai),N.map.depthTexture.name=B.name+".shadowMapDepth",N.map.depthTexture.format=Hr,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=vn,N.map.depthTexture.magFilter=vn}else B.isPointLight?(N.map=new Sp(r.x),N.map.depthTexture=new Z_(r.x,Wi)):(N.map=new Vi(r.x,r.y),N.map.depthTexture=new yo(r.x,r.y,Wi)),N.map.depthTexture.name=B.name+".shadowMap",N.map.depthTexture.format=Hr,this.type===tu?(N.map.depthTexture.compareFunction=z?D_:I_,N.map.depthTexture.minFilter=Xn,N.map.depthTexture.magFilter=Xn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=vn,N.map.depthTexture.magFilter=vn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==r.x||N.map.height!==r.y)&&N.map.setSize(r.x,r.y);const O=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();B.isPointLight!==!0&&N.updateMatrices(B,S);const V=N.camera.layers.mask&4294967294?N.camera.layers:S.layers;for(let te=0;te<O;te++){const ve=N.getCamera(te);if(B.isPointLight){const K=N.camera,de=N.matrix,pe=B.distance||K.far;pe!==K.far&&(K.far=pe,K.updateProjectionMatrix()),Yo.setFromMatrixPosition(B.matrixWorld),K.position.copy(Yo),gf.copy(K.position),gf.add(WA[te]),K.up.copy(XA[te]),K.lookAt(gf),K.updateMatrixWorld(),de.makeTranslation(-Yo.x,-Yo.y,-Yo.z),G0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),N._frustum.setFromProjectionMatrix(G0,K.coordinateSystem,K.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)t.setRenderTarget(N.map,te),t.clear();else{te===0&&(t.setRenderTarget(N.map),t.clear());const K=N.getViewport(te);o.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),D.viewport(o)}i=N.getFrustum(te),M(h,S,ve,B,V,this.type)}N.isPointLightShadow!==!0&&this.type===ta&&p(N,S),N.needsUpdate=!1}f=this.type,y.needsUpdate=!1,t.setRenderTarget(R,b,P)};function p(x,h){const S=e.update(E);d.defines.VSM_SAMPLES!==x.blurSamples&&(d.defines.VSM_SAMPLES=x.blurSamples,v.defines.VSM_SAMPLES=x.blurSamples,d.needsUpdate=!0,v.needsUpdate=!0),x.mapPass===null?x.mapPass=new Vi(r.x,r.y,{format:xs,type:Xi}):(x.mapPass.width!==x.map.width||x.mapPass.height!==x.map.height)&&x.mapPass.setSize(x.map.width,x.map.height),d.uniforms.shadow_pass.value=x.map.depthTexture,d.uniforms.resolution.value.set(x.map.width,x.map.height),d.uniforms.radius.value=x.radius,t.setRenderTarget(x.mapPass),t.clear(),t.renderBufferDirect(h,null,S,d,E,null),v.uniforms.shadow_pass.value=x.mapPass.texture,v.uniforms.resolution.value.set(x.map.width,x.map.height),v.uniforms.radius.value=x.radius,t.setRenderTarget(x.map),t.clear(),t.renderBufferDirect(h,null,S,v,E,null)}function g(x,h,S,R){let b=null;const P=S.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(P!==void 0)b=P;else if(b=S.isPointLight===!0?l:a,t.localClippingEnabled&&h.clipShadows===!0&&Array.isArray(h.clippingPlanes)&&h.clippingPlanes.length!==0||h.displacementMap&&h.displacementScale!==0||h.alphaMap&&h.alphaTest>0||h.map&&h.alphaTest>0||h.alphaToCoverage===!0){const D=b.uuid,k=h.uuid;let C=u[D];C===void 0&&(C={},u[D]=C);let I=C[k];I===void 0&&(I=b.clone(),C[k]=I,h.addEventListener("dispose",w)),b=I}if(b.visible=h.visible,b.wireframe=h.wireframe,R===ta?b.side=h.shadowSide!==null?h.shadowSide:h.side:b.side=h.shadowSide!==null?h.shadowSide:m[h.side],b.alphaMap=h.alphaMap,b.alphaTest=h.alphaToCoverage===!0?.5:h.alphaTest,b.map=h.map,b.clipShadows=h.clipShadows,b.clippingPlanes=h.clippingPlanes,b.clipIntersection=h.clipIntersection,b.displacementMap=h.displacementMap,b.displacementScale=h.displacementScale,b.displacementBias=h.displacementBias,b.wireframeLinewidth=h.wireframeLinewidth,b.linewidth=h.linewidth,S.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const D=t.properties.get(b);D.light=S}return b}function M(x,h,S,R,b,P){if(x.visible===!1)return;if(x.layers.test(b)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&P===ta)&&(!x.frustumCulled||x.intersectsFrustum(i))){x.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,x.matrixWorld);const C=e.update(x),I=x.material;if(Array.isArray(I)){const B=C.groups;for(let N=0,H=B.length;N<H;N++){const z=B[N],O=I[z.materialIndex];if(O&&O.visible){const V=g(x,O,R,P);x.onBeforeShadow(t,x,h,S,C,V,z),t.renderBufferDirect(S,null,C,V,x,z),x.onAfterShadow(t,x,h,S,C,V,z)}}}else if(I.visible){const B=g(x,I,R,P);x.onBeforeShadow(t,x,h,S,C,B,null),t.renderBufferDirect(S,null,C,B,x,null),x.onAfterShadow(t,x,h,S,C,B,null)}}const k=x.children;for(let C=0,I=k.length;C<I;C++)M(k[C],h,S,R,b,P)}function w(x){x.target.removeEventListener("dispose",w);for(const S in u){const R=u[S],b=x.target.uuid;b in R&&(R[b].dispose(),delete R[b])}}}function qA(t,e){function n(){let F=!1;const oe=new Xt;let ie=null;const G=new Xt(0,0,0,0);return{setMask:function(q){ie!==q&&!F&&(t.colorMask(q,q,q,q),ie=q)},setLocked:function(q){F=q},setClear:function(q,Q,le,ce,ue){ue===!0&&(q*=ce,Q*=ce,le*=ce),oe.set(q,Q,le,ce),G.equals(oe)===!1&&(t.clearColor(q,Q,le,ce),G.copy(oe))},reset:function(){F=!1,ie=null,G.set(-1,0,0,0)}}}function i(){let F=!1,oe=!1,ie=null,G=null,q=null;return{setReversed:function(Q){if(oe!==Q){const le=e.get("EXT_clip_control");Q?le.clipControlEXT(le.LOWER_LEFT_EXT,le.ZERO_TO_ONE_EXT):le.clipControlEXT(le.LOWER_LEFT_EXT,le.NEGATIVE_ONE_TO_ONE_EXT),oe=Q;const ce=q;q=null,this.setClear(ce)}},getReversed:function(){return oe},setTest:function(Q){Q?he(t.DEPTH_TEST):Ne(t.DEPTH_TEST)},setMask:function(Q){ie!==Q&&!F&&(t.depthMask(Q),ie=Q)},setFunc:function(Q){if(oe&&(Q=bS[Q]),G!==Q){switch(Q){case Md:t.depthFunc(t.NEVER);break;case Sd:t.depthFunc(t.ALWAYS);break;case Ed:t.depthFunc(t.LESS);break;case Da:t.depthFunc(t.LEQUAL);break;case wd:t.depthFunc(t.EQUAL);break;case Td:t.depthFunc(t.GEQUAL);break;case Ad:t.depthFunc(t.GREATER);break;case Rd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}G=Q}},setLocked:function(Q){F=Q},setClear:function(Q){q!==Q&&(q=Q,oe&&(Q=1-Q),t.clearDepth(Q))},reset:function(){F=!1,ie=null,G=null,q=null,oe=!1}}}function r(){let F=!1,oe=null,ie=null,G=null,q=null,Q=null,le=null,ce=null,ue=null;return{setTest:function(be){F||(be?he(t.STENCIL_TEST):Ne(t.STENCIL_TEST))},setMask:function(be){oe!==be&&!F&&(t.stencilMask(be),oe=be)},setFunc:function(be,Xe,U){(ie!==be||G!==Xe||q!==U)&&(t.stencilFunc(be,Xe,U),ie=be,G=Xe,q=U)},setOp:function(be,Xe,U){(Q!==be||le!==Xe||ce!==U)&&(t.stencilOp(be,Xe,U),Q=be,le=Xe,ce=U)},setLocked:function(be){F=be},setClear:function(be){ue!==be&&(t.clearStencil(be),ue=be)},reset:function(){F=!1,oe=null,ie=null,G=null,q=null,Q=null,le=null,ce=null,ue=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let c={},m={},d={},v=new WeakMap,_=[],E=null,y=!1,f=null,p=null,g=null,M=null,w=null,x=null,h=null,S=new Ge(0,0,0),R=0,b=!1,P=null,D=null,k=null,C=null,I=null;const B=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,H=0;const z=t.getParameter(t.VERSION);z.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(z)[1]),N=H>=1):z.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),N=H>=2);let O=null,V={};const te=t.getParameter(t.SCISSOR_BOX),ve=t.getParameter(t.VIEWPORT),K=new Xt().fromArray(te),de=new Xt().fromArray(ve);function pe(F,oe,ie,G){const q=new Uint8Array(4),Q=t.createTexture();t.bindTexture(F,Q),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let le=0;le<ie;le++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(oe,0,t.RGBA,1,1,G,0,t.RGBA,t.UNSIGNED_BYTE,q):t.texImage2D(oe+le,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,q);return Q}const xe={};xe[t.TEXTURE_2D]=pe(t.TEXTURE_2D,t.TEXTURE_2D,1),xe[t.TEXTURE_CUBE_MAP]=pe(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[t.TEXTURE_2D_ARRAY]=pe(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),xe[t.TEXTURE_3D]=pe(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(t.DEPTH_TEST),o.setFunc(Da),nt(!1),vt(Bm),he(t.CULL_FACE),Ct(lo);function he(F){c[F]!==!0&&(t.enable(F),c[F]=!0)}function Ne(F){c[F]!==!1&&(t.disable(F),c[F]=!1)}function pt(F,oe){return d[F]!==oe?(t.bindFramebuffer(F,oe),d[F]=oe,F===t.DRAW_FRAMEBUFFER&&(d[t.FRAMEBUFFER]=oe),F===t.FRAMEBUFFER&&(d[t.DRAW_FRAMEBUFFER]=oe),!0):!1}function Ve(F,oe){let ie=_,G=!1;if(F){ie=v.get(oe),ie===void 0&&(ie=[],v.set(oe,ie));const q=F.textures;if(ie.length!==q.length||ie[0]!==t.COLOR_ATTACHMENT0){for(let Q=0,le=q.length;Q<le;Q++)ie[Q]=t.COLOR_ATTACHMENT0+Q;ie.length=q.length,G=!0}}else ie[0]!==t.BACK&&(ie[0]=t.BACK,G=!0);G&&t.drawBuffers(ie)}function at(F){return E!==F?(t.useProgram(F),E=F,!0):!1}const qe={[Vs]:t.FUNC_ADD,[JM]:t.FUNC_SUBTRACT,[QM]:t.FUNC_REVERSE_SUBTRACT};qe[jM]=t.MIN,qe[eS]=t.MAX;const Be={[tS]:t.ZERO,[nS]:t.ONE,[iS]:t.SRC_COLOR,[v_]:t.SRC_ALPHA,[uS]:t.SRC_ALPHA_SATURATE,[aS]:t.DST_COLOR,[sS]:t.DST_ALPHA,[rS]:t.ONE_MINUS_SRC_COLOR,[__]:t.ONE_MINUS_SRC_ALPHA,[lS]:t.ONE_MINUS_DST_COLOR,[oS]:t.ONE_MINUS_DST_ALPHA,[cS]:t.CONSTANT_COLOR,[fS]:t.ONE_MINUS_CONSTANT_COLOR,[dS]:t.CONSTANT_ALPHA,[hS]:t.ONE_MINUS_CONSTANT_ALPHA};function Ct(F,oe,ie,G,q,Q,le,ce,ue,be){if(F===lo){y===!0&&(Ne(t.BLEND),y=!1);return}if(y===!1&&(he(t.BLEND),y=!0),F!==ZM){if(F!==f||be!==b){if((p!==Vs||w!==Vs)&&(t.blendEquation(t.FUNC_ADD),p=Vs,w=Vs),be)switch(F){case pa:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ia:t.blendFunc(t.ONE,t.ONE);break;case Gm:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Hm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:wt("WebGLState: Invalid blending: ",F);break}else switch(F){case pa:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Ia:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Gm:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hm:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",F);break}g=null,M=null,x=null,h=null,S.set(0,0,0),R=0,f=F,b=be}return}q=q||oe,Q=Q||ie,le=le||G,(oe!==p||q!==w)&&(t.blendEquationSeparate(qe[oe],qe[q]),p=oe,w=q),(ie!==g||G!==M||Q!==x||le!==h)&&(t.blendFuncSeparate(Be[ie],Be[G],Be[Q],Be[le]),g=ie,M=G,x=Q,h=le),(ce.equals(S)===!1||ue!==R)&&(t.blendColor(ce.r,ce.g,ce.b,ue),S.copy(ce),R=ue),f=F,b=!1}function Tt(F,oe){F.side===ei?Ne(t.CULL_FACE):he(t.CULL_FACE);let ie=F.side===On;oe&&(ie=!ie),nt(ie),F.blending===pa&&F.transparent===!1?Ct(lo):Ct(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const G=F.stencilWrite;a.setTest(G),G&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ye(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(t.SAMPLE_ALPHA_TO_COVERAGE):Ne(t.SAMPLE_ALPHA_TO_COVERAGE)}function nt(F){P!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),P=F)}function vt(F){F!==$M?(he(t.CULL_FACE),F!==D&&(F===Bm?t.cullFace(t.BACK):F===KM?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Ne(t.CULL_FACE),D=F}function $t(F){F!==k&&(N&&t.lineWidth(F),k=F)}function Ye(F,oe,ie){F?(he(t.POLYGON_OFFSET_FILL),(C!==oe||I!==ie)&&(C=oe,I=ie,o.getReversed()&&(oe=-oe,ie=-ie),t.polygonOffset(oe,ie))):Ne(t.POLYGON_OFFSET_FILL)}function It(F){F?he(t.SCISSOR_TEST):Ne(t.SCISSOR_TEST)}function Dt(F){F===void 0&&(F=t.TEXTURE0+B-1),O!==F&&(t.activeTexture(F),O=F)}function Ut(F,oe,ie){ie===void 0&&(O===null?ie=t.TEXTURE0+B-1:ie=O);let G=V[ie];G===void 0&&(G={type:void 0,texture:void 0},V[ie]=G),(G.type!==F||G.texture!==oe)&&(O!==ie&&(t.activeTexture(ie),O=ie),t.bindTexture(F,oe||xe[F]),G.type=F,G.texture=oe)}function X(){const F=V[O];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Mt(){try{t.compressedTexImage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function Ze(){try{t.compressedTexImage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function _t(){try{t.texSubImage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function Ee(){try{t.texSubImage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function lt(){try{t.compressedTexSubImage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function Le(){try{t.compressedTexSubImage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function $e(){try{t.texStorage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function L(){try{t.texStorage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function T(){try{t.texImage2D(...arguments)}catch(F){wt("WebGLState:",F)}}function $(){try{t.texImage3D(...arguments)}catch(F){wt("WebGLState:",F)}}function fe(F){return m[F]!==void 0?m[F]:t.getParameter(F)}function ae(F,oe){m[F]!==oe&&(t.pixelStorei(F,oe),m[F]=oe)}function _e(F){K.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),K.copy(F))}function Se(F){de.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),de.copy(F))}function ne(F,oe){let ie=u.get(oe);ie===void 0&&(ie=new WeakMap,u.set(oe,ie));let G=ie.get(F);G===void 0&&(G=t.getUniformBlockIndex(oe,F.name),t.uniformBlockBinding(oe,G,G),ie.set(F,G))}function se(F,oe,ie){const q=u.get(oe).get(F);l[q]!==ie&&(t.bindBufferBase(t.UNIFORM_BUFFER,q,ie),l[q]=ie)}function ye(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),c={},m={},O=null,V={},d={},l={},v=new WeakMap,_=[],E=null,y=!1,f=null,p=null,g=null,M=null,w=null,x=null,h=null,S=new Ge(0,0,0),R=0,b=!1,P=null,D=null,k=null,C=null,I=null,K.set(0,0,t.canvas.width,t.canvas.height),de.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:he,disable:Ne,bindFramebuffer:pt,drawBuffers:Ve,useProgram:at,setBlending:Ct,setMaterial:Tt,setFlipSided:nt,setCullFace:vt,setLineWidth:$t,setPolygonOffset:Ye,setScissorTest:It,activeTexture:Dt,bindTexture:Ut,unbindTexture:X,compressedTexImage2D:Mt,compressedTexImage3D:Ze,texImage2D:T,texImage3D:$,pixelStorei:ae,getParameter:fe,updateUBOMapping:ne,uniformBlockBinding:se,texStorage2D:$e,texStorage3D:L,texSubImage2D:_t,texSubImage3D:Ee,compressedTexSubImage2D:lt,compressedTexSubImage3D:Le,scissor:_e,viewport:Se,reset:ye}}function $A(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Je,c=new WeakMap,m=new Set;let d;const v=new WeakMap,_=new Set,E=new FinalizationRegistry(L=>_.delete(L));let y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(L,T){return y?new OffscreenCanvas(L,T):Ou("canvas")}function p(L,T,$){let fe=1;const ae=$e(L);if((ae.width>$||ae.height>$)&&(fe=$/Math.max(ae.width,ae.height)),fe<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const _e=Math.floor(fe*ae.width),Se=Math.floor(fe*ae.height);d===void 0&&(d=f(_e,Se));const ne=T?f(_e,Se):d;return ne.width=_e,ne.height=Se,ne.getContext("2d").drawImage(L,0,0,_e,Se),et("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+_e+"x"+Se+")."),ne}else return"data"in L&&et("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),L;return L}function g(L){return L.generateMipmaps}function M(L){t.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?t.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function x(L,T,$,fe,ae,_e=!1){if(L!==null){if(t[L]!==void 0)return t[L];et("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Se;fe&&(Se=e.get("EXT_texture_norm16"),Se||et("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ne=T;if(T===t.RED&&($===t.FLOAT&&(ne=t.R32F),$===t.HALF_FLOAT&&(ne=t.R16F),$===t.UNSIGNED_BYTE&&(ne=t.R8),$===t.UNSIGNED_SHORT&&Se&&(ne=Se.R16_EXT),$===t.SHORT&&Se&&(ne=Se.R16_SNORM_EXT)),T===t.RED_INTEGER&&($===t.UNSIGNED_BYTE&&(ne=t.R8UI),$===t.UNSIGNED_SHORT&&(ne=t.R16UI),$===t.UNSIGNED_INT&&(ne=t.R32UI),$===t.BYTE&&(ne=t.R8I),$===t.SHORT&&(ne=t.R16I),$===t.INT&&(ne=t.R32I)),T===t.RG&&($===t.FLOAT&&(ne=t.RG32F),$===t.HALF_FLOAT&&(ne=t.RG16F),$===t.UNSIGNED_BYTE&&(ne=t.RG8),$===t.UNSIGNED_SHORT&&Se&&(ne=Se.RG16_EXT),$===t.SHORT&&Se&&(ne=Se.RG16_SNORM_EXT)),T===t.RG_INTEGER&&($===t.UNSIGNED_BYTE&&(ne=t.RG8UI),$===t.UNSIGNED_SHORT&&(ne=t.RG16UI),$===t.UNSIGNED_INT&&(ne=t.RG32UI),$===t.BYTE&&(ne=t.RG8I),$===t.SHORT&&(ne=t.RG16I),$===t.INT&&(ne=t.RG32I)),T===t.RGB_INTEGER&&($===t.UNSIGNED_BYTE&&(ne=t.RGB8UI),$===t.UNSIGNED_SHORT&&(ne=t.RGB16UI),$===t.UNSIGNED_INT&&(ne=t.RGB32UI),$===t.BYTE&&(ne=t.RGB8I),$===t.SHORT&&(ne=t.RGB16I),$===t.INT&&(ne=t.RGB32I)),T===t.RGBA_INTEGER&&($===t.UNSIGNED_BYTE&&(ne=t.RGBA8UI),$===t.UNSIGNED_SHORT&&(ne=t.RGBA16UI),$===t.UNSIGNED_INT&&(ne=t.RGBA32UI),$===t.BYTE&&(ne=t.RGBA8I),$===t.SHORT&&(ne=t.RGBA16I),$===t.INT&&(ne=t.RGBA32I)),T===t.RGB&&($===t.UNSIGNED_SHORT&&Se&&(ne=Se.RGB16_EXT),$===t.SHORT&&Se&&(ne=Se.RGB16_SNORM_EXT),$===t.UNSIGNED_INT_5_9_9_9_REV&&(ne=t.RGB9_E5),$===t.UNSIGNED_INT_10F_11F_11F_REV&&(ne=t.R11F_G11F_B10F)),T===t.RGBA){const se=_e?Fu:xt.getTransfer(ae);$===t.FLOAT&&(ne=t.RGBA32F),$===t.HALF_FLOAT&&(ne=t.RGBA16F),$===t.UNSIGNED_BYTE&&(ne=se===Pt?t.SRGB8_ALPHA8:t.RGBA8),$===t.UNSIGNED_SHORT&&Se&&(ne=Se.RGBA16_EXT),$===t.SHORT&&Se&&(ne=Se.RGBA16_SNORM_EXT),$===t.UNSIGNED_SHORT_4_4_4_4&&(ne=t.RGBA4),$===t.UNSIGNED_SHORT_5_5_5_1&&(ne=t.RGB5_A1)}return(ne===t.R16F||ne===t.R32F||ne===t.RG16F||ne===t.RG32F||ne===t.RGBA16F||ne===t.RGBA32F)&&e.get("EXT_color_buffer_float"),ne}function h(L,T){let $;return L?T===null||T===Wi||T===xo?$=t.DEPTH24_STENCIL8:T===Ai?$=t.DEPTH32F_STENCIL8:T===Ua&&($=t.DEPTH24_STENCIL8,et("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Wi||T===xo?$=t.DEPTH_COMPONENT24:T===Ai?$=t.DEPTH_COMPONENT32F:T===Ua&&($=t.DEPTH_COMPONENT16),$}function S(L,T){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==vn&&L.minFilter!==Xn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function R(L){const T=new WeakRef(L);i.get(L).__ref=T,_.add(T),E.register(L,T,T)}function b(L){const T=i.get(L).__ref;T!==void 0&&(_.delete(T),E.unregister(T))}function P(L){k(L.target)}function D(L){C(L.target)}function k(L){L.removeEventListener("dispose",P),b(L),B(L),L.isVideoTexture&&c.delete(L),L.isHTMLTexture&&m.delete(L)}function C(L){L.removeEventListener("dispose",D),b(L),H(L)}function I(){for(const L of _){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?C(T):k(T))}_.clear(),m.clear()}function B(L){const T=i.get(L);if(T.__webglInit===void 0)return;const $=L.source,fe=v.get($);if(fe){const ae=fe[T.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&N(L),Object.keys(fe).length===0&&v.delete($)}i.remove(L)}function N(L){const T=i.get(L);t.deleteTexture(T.__webglTexture);const $=L.source,fe=v.get($);delete fe[T.__cacheKey],o.memory.textures--}function H(L){const T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const $=L.depthTexture;if($&&$.renderTarget===L&&k($),L.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(T.__webglFramebuffer[ae]))for(let _e=0;_e<T.__webglFramebuffer[ae].length;_e++)t.deleteFramebuffer(T.__webglFramebuffer[ae][_e]);else t.deleteFramebuffer(T.__webglFramebuffer[ae]);T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer[ae])}else{if(Array.isArray(T.__webglFramebuffer))for(let ae=0;ae<T.__webglFramebuffer.length;ae++)t.deleteFramebuffer(T.__webglFramebuffer[ae]);else t.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&t.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&t.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ae=0;ae<T.__webglColorRenderbuffer.length;ae++)T.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(T.__webglColorRenderbuffer[ae]);T.__webglDepthRenderbuffer&&t.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const fe=L.textures;for(let ae=0,_e=fe.length;ae<_e;ae++){const Se=i.get(fe[ae]);Se.__webglTexture&&(t.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(fe[ae])}i.remove(L)}let z=0;function O(){z=0}function V(){return z}function te(L){z=L}function ve(){const L=z;return L>=r.maxTextures&&et("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,L}function K(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function de(L,T){const $=i.get(L);if(L.isVideoTexture&&lt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&$.__version!==L.version){const fe=L.image;if(fe===null)et("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)et("WebGLRenderer: Texture marked for update but image is incomplete");else{Tt($,L,T);return}}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,$.__webglTexture,t.TEXTURE0+T)}function pe(L,T){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){Tt($,L,T);return}else L.isExternalTexture&&($.__webglTexture=L.sourceTexture?L.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,$.__webglTexture,t.TEXTURE0+T)}function xe(L,T){const $=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){Tt($,L,T);return}n.bindTexture(t.TEXTURE_3D,$.__webglTexture,t.TEXTURE0+T)}function he(L,T){const $=i.get(L);if(L.version>0&&$.__version!==L.version){nt($,L,T);return}n.bindTexture(t.TEXTURE_CUBE_MAP,$.__webglTexture,t.TEXTURE0+T)}const Ne={[Li]:t.REPEAT,[rr]:t.CLAMP_TO_EDGE,[bd]:t.MIRRORED_REPEAT},pt={[vn]:t.NEAREST,[gS]:t.NEAREST_MIPMAP_NEAREST,[ll]:t.NEAREST_MIPMAP_LINEAR,[Xn]:t.LINEAR,[Hc]:t.LINEAR_MIPMAP_NEAREST,[Cr]:t.LINEAR_MIPMAP_LINEAR},Ve={[yS]:t.NEVER,[N_]:t.ALWAYS,[MS]:t.LESS,[I_]:t.LEQUAL,[SS]:t.EQUAL,[D_]:t.GEQUAL,[ES]:t.GREATER,[wS]:t.NOTEQUAL};function at(L,T){if(T.type===Ai&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Xn||T.magFilter===Hc||T.magFilter===ll||T.magFilter===Cr||T.minFilter===Xn||T.minFilter===Hc||T.minFilter===ll||T.minFilter===Cr)&&et("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(L,t.TEXTURE_WRAP_S,Ne[T.wrapS]),t.texParameteri(L,t.TEXTURE_WRAP_T,Ne[T.wrapT]),(L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY)&&t.texParameteri(L,t.TEXTURE_WRAP_R,Ne[T.wrapR]),t.texParameteri(L,t.TEXTURE_MAG_FILTER,pt[T.magFilter]),t.texParameteri(L,t.TEXTURE_MIN_FILTER,pt[T.minFilter]),T.compareFunction&&(t.texParameteri(L,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(L,t.TEXTURE_COMPARE_FUNC,Ve[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===vn||T.minFilter!==ll&&T.minFilter!==Cr||T.type===Ai&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const $=e.get("EXT_texture_filter_anisotropic");t.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function qe(L,T){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",P),R(T));const fe=T.source;let ae=v.get(fe);ae===void 0&&(ae={},v.set(fe,ae));const _e=K(T);if(_e!==L.__cacheKey){ae[_e]===void 0&&(ae[_e]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,$=!0),ae[_e].usedTimes++;const Se=ae[L.__cacheKey];Se!==void 0&&(ae[L.__cacheKey].usedTimes--,Se.usedTimes===0&&N(T)),L.__cacheKey=_e,L.__webglTexture=ae[_e].texture}return $}function Be(L,T,$){return Math.floor(Math.floor(L/$)/T)}function Ct(L,T,$,fe){const _e=L.updateRanges;if(_e.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,T.width,T.height,$,fe,T.data);else{_e.sort((F,oe)=>F.start-oe.start);let Se=0;for(let F=1;F<_e.length;F++){const oe=_e[Se],ie=_e[F],G=oe.start+oe.count,q=Be(ie.start,T.width,4),Q=Be(oe.start,T.width,4);ie.start<=G+1&&q===Q&&Be(ie.start+ie.count-1,T.width,4)===q?oe.count=Math.max(oe.count,ie.start+ie.count-oe.start):(++Se,_e[Se]=ie)}_e.length=Se+1;const ne=n.getParameter(t.UNPACK_ROW_LENGTH),se=n.getParameter(t.UNPACK_SKIP_PIXELS),ye=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,T.width);for(let F=0,oe=_e.length;F<oe;F++){const ie=_e[F],G=Math.floor(ie.start/4),q=Math.ceil(ie.count/4),Q=G%T.width,le=Math.floor(G/T.width),ce=q,ue=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,Q),n.pixelStorei(t.UNPACK_SKIP_ROWS,le),n.texSubImage2D(t.TEXTURE_2D,0,Q,le,ce,ue,$,fe,T.data)}L.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,ne),n.pixelStorei(t.UNPACK_SKIP_PIXELS,se),n.pixelStorei(t.UNPACK_SKIP_ROWS,ye)}}function Tt(L,T,$){let fe=t.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(fe=t.TEXTURE_2D_ARRAY),T.isData3DTexture&&(fe=t.TEXTURE_3D);const ae=qe(L,T),_e=T.source;n.bindTexture(fe,L.__webglTexture,t.TEXTURE0+$);const Se=i.get(_e);if(_e.version!==Se.__version||ae===!0){if(n.activeTexture(t.TEXTURE0+$),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const ue=xt.getPrimaries(xt.workingColorSpace),be=T.colorSpace===Ar?null:xt.getPrimaries(T.colorSpace),Xe=T.colorSpace===Ar||ue===be?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment);let se=p(T.image,!1,r.maxTextureSize);se=Le(T,se);const ye=s.convert(T.format,T.colorSpace),F=s.convert(T.type);let oe=x(T.internalFormat,ye,F,T.normalized,T.colorSpace,T.isVideoTexture);at(fe,T);let ie;const G=T.mipmaps,q=T.isVideoTexture!==!0,Q=Se.__version===void 0||ae===!0,le=_e.dataReady,ce=S(T,se);if(T.isDepthTexture)oe=h(T.format===Pr,T.type),Q&&(q?n.texStorage2D(t.TEXTURE_2D,1,oe,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,oe,se.width,se.height,0,ye,F,null));else if(T.isDataTexture)if(G.length>0){q&&Q&&n.texStorage2D(t.TEXTURE_2D,ce,oe,G[0].width,G[0].height);for(let ue=0,be=G.length;ue<be;ue++)ie=G[ue],q?le&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ie.width,ie.height,ye,F,ie.data):n.texImage2D(t.TEXTURE_2D,ue,oe,ie.width,ie.height,0,ye,F,ie.data);T.generateMipmaps=!1}else q?(Q&&n.texStorage2D(t.TEXTURE_2D,ce,oe,se.width,se.height),le&&Ct(T,se,ye,F)):n.texImage2D(t.TEXTURE_2D,0,oe,se.width,se.height,0,ye,F,se.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){q&&Q&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,oe,G[0].width,G[0].height,se.depth);for(let ue=0,be=G.length;ue<be;ue++)if(ie=G[ue],T.format!==Bi)if(ye!==null)if(q){if(le)if(T.layerUpdates.size>0){const Xe=y0(ie.width,ie.height,T.format,T.type);for(const U of T.layerUpdates){const j=ie.data.subarray(U*Xe/ie.data.BYTES_PER_ELEMENT,(U+1)*Xe/ie.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,U,ie.width,ie.height,1,ye,j)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,se.depth,ye,ie.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ue,oe,ie.width,ie.height,se.depth,0,ie.data,0,0);else et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else q?le&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ue,0,0,0,ie.width,ie.height,se.depth,ye,F,ie.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ue,oe,ie.width,ie.height,se.depth,0,ye,F,ie.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{q&&Q&&n.texStorage2D(t.TEXTURE_2D,ce,oe,G[0].width,G[0].height);for(let ue=0,be=G.length;ue<be;ue++)ie=G[ue],T.format!==Bi?ye!==null?q?le&&n.compressedTexSubImage2D(t.TEXTURE_2D,ue,0,0,ie.width,ie.height,ye,ie.data):n.compressedTexImage2D(t.TEXTURE_2D,ue,oe,ie.width,ie.height,0,ie.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):q?le&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ie.width,ie.height,ye,F,ie.data):n.texImage2D(t.TEXTURE_2D,ue,oe,ie.width,ie.height,0,ye,F,ie.data)}else if(T.isDataArrayTexture)if(q){if(Q&&n.texStorage3D(t.TEXTURE_2D_ARRAY,ce,oe,se.width,se.height,se.depth),le)if(T.layerUpdates.size>0){const ue=y0(se.width,se.height,T.format,T.type);for(const be of T.layerUpdates){const Xe=se.data.subarray(be*ue/se.data.BYTES_PER_ELEMENT,(be+1)*ue/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,be,se.width,se.height,1,ye,F,Xe)}T.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ye,F,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,oe,se.width,se.height,se.depth,0,ye,F,se.data);else if(T.isData3DTexture)q?(Q&&n.texStorage3D(t.TEXTURE_3D,ce,oe,se.width,se.height,se.depth),le&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ye,F,se.data)):n.texImage3D(t.TEXTURE_3D,0,oe,se.width,se.height,se.depth,0,ye,F,se.data);else if(T.isFramebufferTexture){if(Q)if(q)n.texStorage2D(t.TEXTURE_2D,ce,oe,se.width,se.height);else{let ue=se.width,be=se.height;for(let Xe=0;Xe<ce;Xe++)n.texImage2D(t.TEXTURE_2D,Xe,oe,ue,be,0,ye,F,null),ue>>=1,be>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in t){const ue=t.canvas;if(ue.hasAttribute("layoutsubtree")||ue.setAttribute("layoutsubtree","true"),se.parentNode!==ue){ue.appendChild(se),m.add(T),ue.onpaint=be=>{const Xe=be.changedElements;for(const U of m)Xe.includes(U.image)&&(U.needsUpdate=!0)},ue.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,se);else{const Xe=t.RGBA,U=t.RGBA,j=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Xe,U,j,se)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(G.length>0){if(q&&Q){const ue=$e(G[0]);n.texStorage2D(t.TEXTURE_2D,ce,oe,ue.width,ue.height)}for(let ue=0,be=G.length;ue<be;ue++)ie=G[ue],q?le&&n.texSubImage2D(t.TEXTURE_2D,ue,0,0,ye,F,ie):n.texImage2D(t.TEXTURE_2D,ue,oe,ye,F,ie);T.generateMipmaps=!1}else if(q){if(Q){const ue=$e(se);n.texStorage2D(t.TEXTURE_2D,ce,oe,ue.width,ue.height)}le&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ye,F,se)}else n.texImage2D(t.TEXTURE_2D,0,oe,ye,F,se);g(T)&&T.mipmapsAutoUpdate===!0&&M(fe),Se.__version=_e.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function nt(L,T,$){if(T.image.length!==6)return;const fe=qe(L,T),ae=T.source;n.bindTexture(t.TEXTURE_CUBE_MAP,L.__webglTexture,t.TEXTURE0+$);const _e=i.get(ae);if(ae.version!==_e.__version||fe===!0){n.activeTexture(t.TEXTURE0+$);const Se=xt.getPrimaries(xt.workingColorSpace),ne=T.colorSpace===Ar?null:xt.getPrimaries(T.colorSpace),se=T.colorSpace===Ar||Se===ne?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ye=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,oe=[];for(let U=0;U<6;U++)!ye&&!F?oe[U]=p(T.image[U],!0,r.maxCubemapSize):oe[U]=F?T.image[U].image:T.image[U],oe[U]=Le(T,oe[U]);const ie=oe[0],G=s.convert(T.format,T.colorSpace),q=s.convert(T.type);let Q=x(T.internalFormat,G,q,T.normalized,T.colorSpace);const le=T.isVideoTexture!==!0,ce=_e.__version===void 0||fe===!0,ue=ae.dataReady;let be=S(T,ie);at(t.TEXTURE_CUBE_MAP,T);let Xe;if(T.isDepthTexture){if(Q=h(T.format===Pr,T.type),ce)if(le)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,Q,ie.width,ie.height);else for(let U=0;U<6;U++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Q,ie.width,ie.height,0,G,q,null)}else if(ye){le&&ce&&n.texStorage2D(t.TEXTURE_CUBE_MAP,be,Q,ie.width,ie.height);for(let U=0;U<6;U++){Xe=oe[U].mipmaps;for(let j=0;j<Xe.length;j++){const me=Xe[j];T.format!==Bi?G!==null?le?ue&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,0,0,me.width,me.height,G,me.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,Q,me.width,me.height,0,me.data):et("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,0,0,me.width,me.height,G,q,me.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,j,Q,me.width,me.height,0,G,q,me.data)}}}else{if(Xe=T.mipmaps,le&&ce){Xe.length>0&&be++;const U=$e(oe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,be,Q,U.width,U.height)}for(let U=0;U<6;U++)if(F){le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,oe[U].width,oe[U].height,G,q,oe[U].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Q,oe[U].width,oe[U].height,0,G,q,oe[U].data);for(let j=0;j<Xe.length;j++){const De=Xe[j].image[U].image;le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,0,0,De.width,De.height,G,q,De.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,Q,De.width,De.height,0,G,q,De.data)}}else{le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,0,0,G,q,oe[U]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,0,Q,G,q,oe[U]);for(let j=0;j<Xe.length;j++){const me=Xe[j];le?ue&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,0,0,G,q,me.image[U]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+U,j+1,Q,G,q,me.image[U])}}}g(T)&&T.mipmapsAutoUpdate===!0&&M(t.TEXTURE_CUBE_MAP),_e.__version=ae.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function vt(L,T,$,fe,ae,_e){const Se=s.convert($.format,$.colorSpace),ne=s.convert($.type),se=x($.internalFormat,Se,ne,$.normalized,$.colorSpace),ye=i.get(T),F=i.get($);if(F.__renderTarget=T,!ye.__hasExternalTextures){const oe=Math.max(1,T.width>>_e),ie=Math.max(1,T.height>>_e);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,_e,se,oe,ie,T.depth,0,Se,ne,null):n.texImage2D(ae,_e,se,oe,ie,0,Se,ne,null)}n.bindFramebuffer(t.FRAMEBUFFER,L),Ee(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,ae,F.__webglTexture,0,_t(T)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,fe,ae,F.__webglTexture,_e),n.bindFramebuffer(t.FRAMEBUFFER,null)}function $t(L,T,$){if(t.bindRenderbuffer(t.RENDERBUFFER,L),T.depthBuffer){const fe=T.depthTexture,ae=fe&&fe.isDepthTexture?fe.type:null,_e=h(T.stencilBuffer,ae),Se=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Ee(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(T),_e,T.width,T.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(T),_e,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,_e,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Se,t.RENDERBUFFER,L)}else{const fe=T.textures;for(let ae=0;ae<fe.length;ae++){const _e=fe[ae],Se=s.convert(_e.format,_e.colorSpace),ne=s.convert(_e.type),se=x(_e.internalFormat,Se,ne,_e.normalized,_e.colorSpace);Ee(T)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(T),se,T.width,T.height):$?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(T),se,T.width,T.height):t.renderbufferStorage(t.RENDERBUFFER,se,T.width,T.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ye(L,T,$){const fe=T.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(T.depthTexture);ae.__renderTarget=T;const _e=fe?T.depthTexture.image[0]:T.depthTexture.image;(!ae.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),fe?he(T.depthTexture,0):de(T.depthTexture,0);const Se=ae.__webglTexture,ne=_t(T),se=fe?t.TEXTURE_CUBE_MAP_POSITIVE_X+$:t.TEXTURE_2D,ye=T.depthTexture.format===Pr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(T.depthTexture.format===Hr)Ee(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ye,se,Se,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,ye,se,Se,0);else if(T.depthTexture.format===Pr)Ee(T)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ye,se,Se,0,ne):t.framebufferTexture2D(t.FRAMEBUFFER,ye,se,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function It(L){const T=i.get(L),$=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const fe=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),fe){const ae=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,fe.removeEventListener("dispose",ae)};fe.addEventListener("dispose",ae),T.__depthDisposeCallback=ae}T.__boundDepthTexture=fe}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if($)for(let fe=0;fe<6;fe++)Ye(T.__webglFramebuffer[fe],L,fe);else L.texture.mipmaps.length>0?Ye(T.__webglFramebuffer[0],L,0):Ye(T.__webglFramebuffer,L,0);else if($){T.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[fe]),T.__webglDepthbuffer[fe]===void 0)T.__webglDepthbuffer[fe]=t.createRenderbuffer(),$t(T.__webglDepthbuffer[fe],L,!1);else{const ae=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[fe];t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,_e)}}else if(L.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=t.createRenderbuffer(),$t(T.__webglDepthbuffer,L,!1);else{const ae=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,_e),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,_e)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Dt(L,T,$){const fe=i.get(L);T!==void 0&&vt(fe.__webglFramebuffer,L,L.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),$!==void 0&&It(L)}function Ut(L){const T=L.texture,$=i.get(L),fe=i.get(T);L.addEventListener("dispose",D),R(L);const ae=L.textures,_e=L.isWebGLCubeRenderTarget===!0,Se=ae.length>1;if(Se||(fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture()),fe.__version=T.version,o.memory.textures++),_e){$.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0){$.__webglFramebuffer[ne]=[];for(let se=0;se<T.mipmaps.length;se++)$.__webglFramebuffer[ne][se]=t.createFramebuffer()}else $.__webglFramebuffer[ne]=t.createFramebuffer()}else{if(T.mipmaps.length>0){$.__webglFramebuffer=[];for(let ne=0;ne<T.mipmaps.length;ne++)$.__webglFramebuffer[ne]=t.createFramebuffer()}else $.__webglFramebuffer=t.createFramebuffer();if(Se)for(let ne=0,se=ae.length;ne<se;ne++){const ye=i.get(ae[ne]);ye.__webglTexture===void 0&&(ye.__webglTexture=t.createTexture(),o.memory.textures++)}if(L.samples>0&&Ee(L)===!1){$.__webglMultisampledFramebuffer=t.createFramebuffer(),$.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let ne=0;ne<ae.length;ne++){const se=ae[ne];$.__webglColorRenderbuffer[ne]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,$.__webglColorRenderbuffer[ne]);const ye=s.convert(se.format,se.colorSpace),F=s.convert(se.type),oe=x(se.internalFormat,ye,F,se.normalized,se.colorSpace,L.isXRRenderTarget===!0),ie=_t(L);t.renderbufferStorageMultisample(t.RENDERBUFFER,ie,oe,L.width,L.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ne,t.RENDERBUFFER,$.__webglColorRenderbuffer[ne])}t.bindRenderbuffer(t.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=t.createRenderbuffer(),$t($.__webglDepthRenderbuffer,L,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(_e){n.bindTexture(t.TEXTURE_CUBE_MAP,fe.__webglTexture),at(t.TEXTURE_CUBE_MAP,T);for(let ne=0;ne<6;ne++)if(T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)vt($.__webglFramebuffer[ne][se],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,se);else vt($.__webglFramebuffer[ne],L,T,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);g(T)?M(t.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}else if(Se){for(let ne=0,se=ae.length;ne<se;ne++){const ye=ae[ne],F=i.get(ye);let oe=t.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(oe=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,F.__webglTexture),at(oe,ye),vt($.__webglFramebuffer,L,ye,t.COLOR_ATTACHMENT0+ne,oe,0),g(ye)&&M(oe)}n.unbindTexture()}else{let ne=t.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ne=L.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ne,fe.__webglTexture),at(ne,T),T.mipmaps.length>0)for(let se=0;se<T.mipmaps.length;se++)vt($.__webglFramebuffer[se],L,T,t.COLOR_ATTACHMENT0,ne,se);else vt($.__webglFramebuffer,L,T,t.COLOR_ATTACHMENT0,ne,0);g(T)?M(ne):T.mipmaps.length>0&&t.texParameteri(ne,t.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),n.unbindTexture()}L.depthBuffer&&It(L)}function X(L){const T=L.textures;for(let $=0,fe=T.length;$<fe;$++){const ae=T[$];if(g(ae)&&ae.mipmapsAutoUpdate===!0){const _e=w(L),Se=i.get(ae).__webglTexture;n.bindTexture(_e,Se),M(_e),n.unbindTexture()}}}const Mt=[];function Ze(L){if(L.samples>0){if(Ee(L)===!1){const T=L.textures,$=L.width,fe=L.height;let ae=t.COLOR_BUFFER_BIT;const _e=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Se=i.get(L),ne=T.length>1;if(ne)for(let ye=0;ye<T.length;ye++)n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ye=0;ye<T.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),ne){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);const F=i.get(T[ye]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,F,0)}t.blitFramebuffer(0,0,$,fe,0,0,$,fe,ae,t.NEAREST),l===!0&&(Mt.length=0,Mt.push(t.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Mt.push(_e),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Mt))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),ne)for(let ye=0;ye<T.length;ye++){n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.RENDERBUFFER,Se.__webglColorRenderbuffer[ye]);const F=i.get(T[ye]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Se.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ye,t.TEXTURE_2D,F,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const T=L.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[T])}}}function _t(L){return Math.min(r.maxSamples,L.samples)}function Ee(L){const T=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function lt(L){const T=o.render.frame;c.get(L)!==T&&(c.set(L,T),L.update())}function Le(L,T){const $=L.colorSpace,fe=L.format,ae=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Uu&&$!==Ar&&(xt.getTransfer($)===Pt?(fe!==Bi||ae!==ti)&&et("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",$)),T}function $e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=ve,this.resetTextureUnits=O,this.getTextureUnits=V,this.setTextureUnits=te,this.setTexture2D=de,this.setTexture2DArray=pe,this.setTexture3D=xe,this.setTextureCube=he,this.rebindTextures=Dt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=X,this.updateMultisampleRenderTarget=Ze,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Ee,this.dispose=I}function KA(t,e){function n(i,r=Ar){let s;const o=xt.getTransfer(r);if(i===ti)return t.UNSIGNED_BYTE;if(i===dp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===hp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===b_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===C_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===A_)return t.BYTE;if(i===R_)return t.SHORT;if(i===Ua)return t.UNSIGNED_SHORT;if(i===fp)return t.INT;if(i===Wi)return t.UNSIGNED_INT;if(i===Ai)return t.FLOAT;if(i===Xi)return t.HALF_FLOAT;if(i===P_)return t.ALPHA;if(i===L_)return t.RGB;if(i===Bi)return t.RGBA;if(i===Hr)return t.DEPTH_COMPONENT;if(i===Pr)return t.DEPTH_STENCIL;if(i===pp)return t.RED;if(i===mp)return t.RED_INTEGER;if(i===xs)return t.RG;if(i===gp)return t.RG_INTEGER;if(i===vp)return t.RGBA_INTEGER;if(i===nu||i===iu||i===ru||i===su)if(o===Pt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ru)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===su)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cd||i===Pd||i===Ld||i===Id)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Pd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ld)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Id)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Dd||i===Nd||i===Ud||i===Fd||i===Od||i===Iu||i===kd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Dd||i===Nd)return o===Pt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ud)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fd)return s.COMPRESSED_R11_EAC;if(i===Od)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Iu)return s.COMPRESSED_RG11_EAC;if(i===kd)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===zd||i===Bd||i===Gd||i===Hd||i===Vd||i===Wd||i===Xd||i===Yd||i===qd||i===$d||i===Kd||i===Zd||i===Jd||i===Qd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===zd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Bd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Gd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Yd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===$d)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Kd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Zd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qd)return o===Pt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===jd||i===eh||i===th)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===jd)return o===Pt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nh||i===ih||i===Du||i===rh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===nh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xo?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const ZA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,JA=`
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

}`;class QA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new J_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Vr({vertexShader:ZA,fragmentShader:JA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new He(new Ro(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class jA extends Es{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,c=null,m=null,d=null,v=null,_=null;const E=typeof XRWebGLBinding<"u",y=new QA,f={},p=n.getContextAttributes();let g=null,M=null;const w=[],x=[],h=new Je;let S=null,R=null;const b=new jn;b.viewport=new Xt;const P=new jn;P.viewport=new Xt;const D=[b,P],k=new f1;let C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let de=w[K];return de===void 0&&(de=new Jc,w[K]=de),de.getTargetRaySpace()},this.getControllerGrip=function(K){let de=w[K];return de===void 0&&(de=new Jc,w[K]=de),de.getGripSpace()},this.getHand=function(K){let de=w[K];return de===void 0&&(de=new Jc,w[K]=de),de.getHandSpace()};function B(K){const de=x.indexOf(K.inputSource);if(de===-1)return;const pe=w[de];pe!==void 0&&(pe.update(K.inputSource,K.frame,u||o),pe.dispatchEvent({type:K.type,data:K.inputSource}))}function N(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",N),r.removeEventListener("inputsourceschange",H);for(let K=0;K<w.length;K++){const de=x[K];de!==null&&(x[K]=null,w[K].disconnect(de))}C=null,I=null,y.reset();for(const K in f)delete f[K];if(e.setRenderTarget(g),v=null,d=null,m=null,r=null,M=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(h.width,h.height,!1),R!==null){const K=R.camera;K.fov=R.fov,K.zoom=R.zoom,K.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&et("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&et("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(K){u=K},this.getBaseLayer=function(){return d!==null?d:v},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(r,n)),m},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(g=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",N),r.addEventListener("inputsourceschange",H),p.xrCompatible!==!0&&await n.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(h),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,xe=null,he=null;p.depth&&(he=p.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,pe=p.stencil?Pr:Hr,xe=p.stencil?xo:Wi);const Ne={colorFormat:n.RGBA8,depthFormat:he,scaleFactor:s};m=this.getBinding(),d=m.createProjectionLayer(Ne),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Vi(d.textureWidth,d.textureHeight,{format:Bi,type:ti,depthTexture:new yo(d.textureWidth,d.textureHeight,xe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const pe={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,n,pe),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),M=new Vi(v.framebufferWidth,v.framebufferHeight,{format:Bi,type:ti,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),ve.setContext(r),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function H(K){for(let de=0;de<K.removed.length;de++){const pe=K.removed[de],xe=x.indexOf(pe);xe>=0&&(x[xe]=null,w[xe].disconnect(pe))}for(let de=0;de<K.added.length;de++){const pe=K.added[de];let xe=x.indexOf(pe);if(xe===-1){for(let Ne=0;Ne<w.length;Ne++)if(Ne>=x.length){x.push(pe),xe=Ne;break}else if(x[Ne]===null){x[Ne]=pe,xe=Ne;break}if(xe===-1)break}const he=w[xe];he&&he.connect(pe)}}function z(K,de){de===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(de.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let de=K.near,pe=K.far;y.texture!==null&&(y.depthNear>0&&(de=y.depthNear),y.depthFar>0&&(pe=y.depthFar)),k.near=P.near=b.near=de,k.far=P.far=b.far=pe,(C!==k.near||I!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),C=k.near,I=k.far),k.layers.mask=K.layers.mask|6,b.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;const xe=K.parent,he=k.cameras;z(k,xe);for(let Ne=0;Ne<he.length;Ne++)z(he[Ne],xe);k.projectionMatrix.copy(b.projectionMatrix),k.projectionMatrixInverse.copy(b.projectionMatrixInverse),R===null&&K.isPerspectiveCamera&&(R={camera:K,fov:K.fov,zoom:K.zoom}),O(K,k,xe)};function O(K,de,pe){pe===null?K.matrix.copy(de.matrixWorld):(K.matrix.copy(pe.matrixWorld),K.matrix.invert(),K.matrix.multiply(de.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(de.projectionMatrix),K.projectionMatrixInverse.copy(de.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=sh*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&v===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=K)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(k)},this.getCameraTexture=function(K){return f[K]};let V=null;function te(K,de){if(c=de.getViewerPose(u||o),_=de,c!==null){const pe=c.views;v!==null&&(e.setRenderTargetFramebuffer(M,v.framebuffer),e.setRenderTarget(M));let xe=!1;pe.length!==k.cameras.length&&(k.cameras.length=0,xe=!0);for(let Ve=0;Ve<pe.length;Ve++){const at=pe[Ve];let qe=null;if(v!==null)qe=v.getViewport(at);else{const Ct=m.getViewSubImage(d,at);qe=Ct.viewport,Ve===0&&(e.setRenderTargetTextures(M,Ct.colorTexture,Ct.depthStencilTexture),e.setRenderTarget(M))}let Be=D[Ve];Be===void 0&&(Be=new jn,Be.layers.enable(Ve),Be.viewport=new Xt,D[Ve]=Be),Be.matrix.fromArray(at.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(at.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(qe.x,qe.y,qe.width,qe.height),Ve===0&&(k.matrix.copy(Be.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),xe===!0&&k.cameras.push(Be)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){m=i.getBinding();const Ve=m.getDepthInformation(pe[0]);Ve&&Ve.isValid&&Ve.texture&&y.init(Ve,r.renderState)}if(he&&he.includes("camera-access")&&E){e.state.unbindTexture(),m=i.getBinding();for(let Ve=0;Ve<pe.length;Ve++){const at=pe[Ve].camera;if(at){let qe=f[at];qe||(qe=new J_,f[at]=qe);const Be=m.getCameraImage(at);qe.sourceTexture=Be}}}}for(let pe=0;pe<w.length;pe++){const xe=x[pe],he=w[pe];xe!==null&&he!==void 0&&he.update(xe,de,u||o)}V&&V(K,de),de.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:de}),_=null}const ve=new ix;ve.setAnimationLoop(te),this.setAnimationLoop=function(K){V=K},this.dispose=function(){}}}const e2=new Rt,hx=new tt;hx.set(-1,0,0,0,1,0,0,0,1);function t2(t,e){function n(y,f){y.matrixAutoUpdate===!0&&y.updateMatrix(),f.value.copy(y.matrix)}function i(y,f){f.color.getRGB(y.fogColor.value,Q_(t)),f.isFog?(y.fogNear.value=f.near,y.fogFar.value=f.far):f.isFogExp2&&(y.fogDensity.value=f.density)}function r(y,f,p,g,M){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?s(y,f):f.isMeshLambertMaterial?(s(y,f),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(s(y,f),m(y,f)):f.isMeshPhongMaterial?(s(y,f),c(y,f),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(s(y,f),d(y,f),f.isMeshPhysicalMaterial&&v(y,f,M)):f.isMeshMatcapMaterial?(s(y,f),_(y,f)):f.isMeshDepthMaterial?s(y,f):f.isMeshDistanceMaterial?(s(y,f),E(y,f)):f.isMeshNormalMaterial?s(y,f):f.isLineBasicMaterial?(o(y,f),f.isLineDashedMaterial&&a(y,f)):f.isPointsMaterial?l(y,f,p,g):f.isSpriteMaterial?u(y,f):f.isShadowMaterial?(y.color.value.copy(f.color),y.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(y,f){y.opacity.value=f.opacity,f.color&&y.diffuse.value.copy(f.color),f.emissive&&y.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(y.map.value=f.map,n(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,n(f.alphaMap,y.alphaMapTransform)),f.bumpMap&&(y.bumpMap.value=f.bumpMap,n(f.bumpMap,y.bumpMapTransform),y.bumpScale.value=f.bumpScale,f.side===On&&(y.bumpScale.value*=-1)),f.normalMap&&(y.normalMap.value=f.normalMap,n(f.normalMap,y.normalMapTransform),y.normalScale.value.copy(f.normalScale),f.side===On&&y.normalScale.value.negate()),f.displacementMap&&(y.displacementMap.value=f.displacementMap,n(f.displacementMap,y.displacementMapTransform),y.displacementScale.value=f.displacementScale,y.displacementBias.value=f.displacementBias),f.emissiveMap&&(y.emissiveMap.value=f.emissiveMap,n(f.emissiveMap,y.emissiveMapTransform)),f.specularMap&&(y.specularMap.value=f.specularMap,n(f.specularMap,y.specularMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest);const p=e.get(f),g=p.envMap,M=p.envMapRotation;g&&(y.envMap.value=g,y.envMapRotation.value.setFromMatrix4(e2.makeRotationFromEuler(M)).transpose(),g.isCubeTexture&&g.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(hx),y.reflectivity.value=f.reflectivity,y.ior.value=f.ior,y.refractionRatio.value=f.refractionRatio),f.lightMap&&(y.lightMap.value=f.lightMap,y.lightMapIntensity.value=f.lightMapIntensity,n(f.lightMap,y.lightMapTransform)),f.aoMap&&(y.aoMap.value=f.aoMap,y.aoMapIntensity.value=f.aoMapIntensity,n(f.aoMap,y.aoMapTransform))}function o(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,f.map&&(y.map.value=f.map,n(f.map,y.mapTransform))}function a(y,f){y.dashSize.value=f.dashSize,y.totalSize.value=f.dashSize+f.gapSize,y.scale.value=f.scale}function l(y,f,p,g){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.size.value=f.size*p,y.scale.value=g*.5,f.map&&(y.map.value=f.map,n(f.map,y.uvTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,n(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function u(y,f){y.diffuse.value.copy(f.color),y.opacity.value=f.opacity,y.rotation.value=f.rotation,f.map&&(y.map.value=f.map,n(f.map,y.mapTransform)),f.alphaMap&&(y.alphaMap.value=f.alphaMap,n(f.alphaMap,y.alphaMapTransform)),f.alphaTest>0&&(y.alphaTest.value=f.alphaTest)}function c(y,f){y.specular.value.copy(f.specular),y.shininess.value=Math.max(f.shininess,1e-4)}function m(y,f){f.gradientMap&&(y.gradientMap.value=f.gradientMap)}function d(y,f){y.metalness.value=f.metalness,f.metalnessMap&&(y.metalnessMap.value=f.metalnessMap,n(f.metalnessMap,y.metalnessMapTransform)),y.roughness.value=f.roughness,f.roughnessMap&&(y.roughnessMap.value=f.roughnessMap,n(f.roughnessMap,y.roughnessMapTransform)),f.envMap&&(y.envMapIntensity.value=f.envMapIntensity)}function v(y,f,p){y.ior.value=f.ior,f.diffuseRoughness>0&&(y.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=f.diffuseRoughnessMap,n(f.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),f.sheen>0&&(y.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),y.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(y.sheenColorMap.value=f.sheenColorMap,n(f.sheenColorMap,y.sheenColorMapTransform)),f.sheenRoughnessMap&&(y.sheenRoughnessMap.value=f.sheenRoughnessMap,n(f.sheenRoughnessMap,y.sheenRoughnessMapTransform))),f.clearcoat>0&&(y.clearcoat.value=f.clearcoat,y.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(y.clearcoatMap.value=f.clearcoatMap,n(f.clearcoatMap,y.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,n(f.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(y.clearcoatNormalMap.value=f.clearcoatNormalMap,n(f.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===On&&y.clearcoatNormalScale.value.negate())),f.dispersion>0&&(y.dispersion.value=f.dispersion),f.retroreflectivity>0&&(y.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(y.iridescence.value=f.iridescence,y.iridescenceIOR.value=f.iridescenceIOR,y.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(y.iridescenceMap.value=f.iridescenceMap,n(f.iridescenceMap,y.iridescenceMapTransform)),f.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=f.iridescenceThicknessMap,n(f.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),f.transmission>0&&(y.transmission.value=f.transmission,y.transmissionSamplerMap.value=p.texture,y.transmissionSamplerSize.value.set(p.width,p.height),f.transmissionMap&&(y.transmissionMap.value=f.transmissionMap,n(f.transmissionMap,y.transmissionMapTransform)),y.thickness.value=f.thickness,f.thicknessMap&&(y.thicknessMap.value=f.thicknessMap,n(f.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=f.attenuationDistance,y.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(y.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(y.anisotropyMap.value=f.anisotropyMap,n(f.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=f.specularIntensity,y.specularColor.value.copy(f.specularColor),f.specularColorMap&&(y.specularColorMap.value=f.specularColorMap,n(f.specularColorMap,y.specularColorMapTransform)),f.specularIntensityMap&&(y.specularIntensityMap.value=f.specularIntensityMap,n(f.specularIntensityMap,y.specularIntensityMapTransform))}function _(y,f){f.matcap&&(y.matcap.value=f.matcap)}function E(y,f){const p=e.get(f).light;y.referencePosition.value.setFromMatrixPosition(p.matrixWorld),y.nearDistance.value=p.shadow.camera.near,y.farDistance.value=p.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function n2(t,e,n,i){let r={},s={};function o(p,g){const M=g.program;i.uniformBlockBinding(p,M,r[p.id])}function a(p,g){let M=r[p.id];M===void 0&&(_(p),M=l(p),r[p.id]=M,p.addEventListener("dispose",y));const w=g.program;i.updateUBOMapping(p,w);const x=e.render.frame;s[p.id]!==x&&(u(p),s[p.id]=x)}function l(p){const g=t.createBuffer(),M=p.__size,w=p.usage;return t.bindBuffer(t.UNIFORM_BUFFER,g),t.bufferData(t.UNIFORM_BUFFER,M,w),t.bindBuffer(t.UNIFORM_BUFFER,null),g}function u(p){const g=r[p.id],M=p.uniforms,w=p.__cache;t.bindBuffer(t.UNIFORM_BUFFER,g);for(let x=0,h=M.length;x<h;x++){const S=M[x];if(Array.isArray(S))for(let R=0,b=S.length;R<b;R++)c(S[R],x,R,w);else c(S,x,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function c(p,g,M,w){if(d(p,g,M,w)===!0){const x=p.__offset,h=p.value;if(Array.isArray(h)){let S=0;for(let R=0;R<h.length;R++){const b=h[R],P=E(b,!0);m(b,p.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(h,p.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,x,p.__data)}}function m(p,g,M){typeof p=="number"||typeof p=="boolean"?g[M]=p:p.isMatrix3?(g[M]=p.elements[0],g[M+1]=p.elements[1],g[M+2]=p.elements[2],g[M+3]=0,g[M+4]=p.elements[3],g[M+5]=p.elements[4],g[M+6]=p.elements[5],g[M+7]=0,g[M+8]=p.elements[6],g[M+9]=p.elements[7],g[M+10]=p.elements[8],g[M+11]=0):ArrayBuffer.isView(p)?g.set(p.subarray(0,g.length-M),M):p.toArray(g,M)}function d(p,g,M,w){const x=p.value,h=g+"_"+M;if(Array.isArray(x)){w[h]===void 0&&(w[h]=[]);const S=w[h];let R=!1;for(let b=0;b<x.length;b++)v(x[b],S,b)===!0&&(R=!0);return R}return v(x,w,h)}function v(p,g,M){if(g[M]===void 0)return typeof p=="number"||typeof p=="boolean"?g[M]=p:ArrayBuffer.isView(p)?g[M]=p.slice():g[M]=p.clone(),!0;{const w=g[M];if(typeof p=="number"||typeof p=="boolean"){if(w!==p)return g[M]=p,!0}else{if(ArrayBuffer.isView(p))return!0;if(w.equals(p)===!1)return w.copy(p),!0}}return!1}function _(p){const g=p.uniforms;let M=0;const w=16;for(let h=0,S=g.length;h<S;h++){const R=Array.isArray(g[h])?g[h]:[g[h]];for(let b=0,P=R.length;b<P;b++){const D=R[b],k=Array.isArray(D.value)?D.value:[D.value],C=Array.isArray(g[h])||Array.isArray(D.value);let I=M;for(let N=0,H=k.length;N<H;N++){const z=k[N],O=E(z,C),V=M%w,te=V%O.boundary,ve=V+te;M+=te,ve!==0&&w-ve<O.storage&&(M+=w-ve),N===0&&(I=M),M+=O.storage}const B=D.type==="int"?Int32Array:D.type==="uint"?Uint32Array:Float32Array;D.__data=new B((M-I)/Float32Array.BYTES_PER_ELEMENT),D.__offset=I}}const x=M%w;return x>0&&(M+=w-x),p.__size=M,p.__cache={},this}function E(p,g){const M={boundary:0,storage:0};return typeof p=="number"||typeof p=="boolean"?(M.boundary=4,M.storage=4):p.isVector2?(M.boundary=8,M.storage=8):p.isVector3||p.isColor?(M.boundary=16,M.storage=12):p.isVector4?(M.boundary=16,M.storage=16):p.isMatrix3?(M.boundary=16,M.storage=48):p.isMatrix4?(M.boundary=16,M.storage=64):p.isTexture?et("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(p)?(M.boundary=16,M.storage=p.byteLength):et("WebGLRenderer: Unsupported uniform value type.",p),g===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function y(p){const g=p.target;g.removeEventListener("dispose",y),t.deleteBuffer(r[g.id]),delete r[g.id],delete s[g.id]}function f(){for(const p in r)t.deleteBuffer(r[p]);r={},s={}}return{bind:o,update:a,dispose:f}}const i2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ui=null;function r2(){return Ui===null&&(Ui=new $_(i2,16,16,xs,Xi),Ui.name="DFG_LUT",Ui.minFilter=Xn,Ui.magFilter=Xn,Ui.wrapS=rr,Ui.wrapT=rr,Ui.generateMipmaps=!1,Ui.needsUpdate=!0),Ui}class s2{constructor(e={}){const{canvas:n=AS(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:d=!1,outputBufferType:v=ti}=e;this.isWebGLRenderer=!0;let _;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");_=i.getContextAttributes().alpha}else _=o;const E=v,y=new Set([vp,gp,mp]),f=new Set([ti,Wi,Ua,xo,dp,hp]),p=new Uint32Array(4),g=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]};let w=null,x=null;const h=[],S=[];let R=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=or,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const b=this;let P=!1,D=null,k=null,C=null,I=null;this._outputColorSpace=Qn;let B=0,N=0,H=null,z=-1,O=null;const V=new Xt,te=new Xt;let ve=null;const K=new Ge(0);let de=0,pe=n.width,xe=n.height,he=1,Ne=null,pt=null;const Ve=new Xt(0,0,pe,xe),at=new Xt(0,0,pe,xe);let qe=!1;const Be=new Oa,Ct=new xp;let Tt=!1,nt=!1;const vt=new Rt,$t=new Y,Ye=new Xt,It={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Ut(){return H===null?he:1}let X=i;function Mt(A,W){return n.getContext(A,W)}let Ze,_t,Ee,lt,Le,$e,L,T,$,fe,ae,_e,Se,ne,se,ye,F,oe,ie,G,q,Q,le;try{const A={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:m};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${lp}`),n.addEventListener("webglcontextlost",be,!1),n.addEventListener("webglcontextrestored",Xe,!1),n.addEventListener("webglcontextcreationerror",U,!1),X===null){const W="webgl2";if(X=Mt(W,A),X===null)throw Mt(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(A){throw n.removeEventListener("webglcontextlost",be,!1),n.removeEventListener("webglcontextrestored",Xe,!1),n.removeEventListener("webglcontextcreationerror",U,!1),wt("WebGLRenderer: "+A.message),A}function ce(){Ze=new lT(X),Ze.init(),q=new KA(X,Ze),_t=new Jw(X,Ze,e,q),Ee=new qA(X,Ze),_t.reversedDepthBuffer&&d&&Ee.buffers.depth.setReversed(!0),k=X.createFramebuffer(),C=X.createFramebuffer(),I=X.createFramebuffer(),lt=new fT(X),Le=new DA,$e=new $A(X,Ze,Ee,Le,_t,q,lt),L=new aT(b),T=new h1(X),Q=new Kw(X,T),$=new uT(X,T,lt,Q),fe=new hT(X,$,T,Q,lt),oe=new dT(X,_t,$e),se=new Qw(Le),ae=new IA(b,L,Ze,_t,Q,se),_e=new t2(b,Le),Se=new UA,ne=new GA(Ze),F=new $w(b,L,Ee,fe,_,l),ye=new YA(b,fe,_t),le=new n2(X,lt,_t,Ee),ie=new Zw(X,Ze,lt),G=new cT(X,Ze,lt),lt.programs=ae.programs,b.capabilities=_t,b.extensions=Ze,b.properties=Le,b.renderLists=Se,b.shadowMap=ye,b.state=Ee,b.info=lt}E!==ti&&(R=new mT(E,n.width,n.height,a,r,s));const ue=new jA(b,X);this.xr=ue,this.getContext=function(){return X},this.getContextAttributes=function(){return X.getContextAttributes()},this.forceContextLoss=function(){const A=Ze.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Ze.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(A){A!==void 0&&(he=A,this.setSize(pe,xe,!1))},this.getSize=function(A){return A.set(pe,xe)},this.setSize=function(A,W,ee=!0){if(ue.isPresenting){et("WebGLRenderer: Can't change size while VR device is presenting.");return}pe=A,xe=W,n.width=Math.floor(A*he),n.height=Math.floor(W*he),ee===!0&&(n.style.width=A+"px",n.style.height=W+"px"),R!==null&&R.setSize(n.width,n.height),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(pe*he,xe*he).floor()},this.setDrawingBufferSize=function(A,W,ee){pe=A,xe=W,he=ee,n.width=Math.floor(A*ee),n.height=Math.floor(W*ee),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(E===ti){wt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){et("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(V)},this.getViewport=function(A){return A.copy(Ve)},this.setViewport=function(A,W,ee,Z){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,W,ee,Z),Ee.viewport(V.copy(Ve).multiplyScalar(Ut()).round())},this.getScissor=function(A){return A.copy(at)},this.setScissor=function(A,W,ee,Z){A.isVector4?at.set(A.x,A.y,A.z,A.w):at.set(A,W,ee,Z),Ee.scissor(te.copy(at).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(A){Ee.setScissorTest(qe=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){pt=A},this.getClearColor=function(A){return A.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,ee=!0){let Z=0;if(A){let J=!1;if(H!==null){const Ae=H.texture.format;J=y.has(Ae)}if(J){const Ae=H.texture.type,Oe=f.has(Ae),Te=F.getClearColor(),Ie=F.getClearAlpha(),We=Te.r,it=Te.g,mt=Te.b;Oe?(p[0]=We,p[1]=it,p[2]=mt,p[3]=Ie,X.clearBufferuiv(X.COLOR,0,p)):(g[0]=We,g[1]=it,g[2]=mt,g[3]=Ie,X.clearBufferiv(X.COLOR,0,g))}else Z|=X.COLOR_BUFFER_BIT}W&&(Z|=X.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=X.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&X.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),D=A},this.dispose=function(){n.removeEventListener("webglcontextlost",be,!1),n.removeEventListener("webglcontextrestored",Xe,!1),n.removeEventListener("webglcontextcreationerror",U,!1),F.dispose(),Se.dispose(),ne.dispose(),$e.dispose(),Le.dispose(),L.dispose(),fe.dispose(),$.dispose(),Q.dispose(),le.dispose(),ae.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",bt),ue.removeEventListener("sessionend",kt),re.stop()};function be(A){A.preventDefault(),ku("WebGLRenderer: Context Lost."),P=!0}function Xe(){ku("WebGLRenderer: Context Restored."),P=!1;const A=lt.autoReset,W=ye.enabled,ee=ye.autoUpdate,Z=ye.needsUpdate,J=ye.type;ce(),lt.autoReset=A,ye.enabled=W,ye.autoUpdate=ee,ye.needsUpdate=Z,ye.type=J}function U(A){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function j(A){const W=A.target;W.removeEventListener("dispose",j),me(W)}function me(A){De(A),Le.remove(A)}function De(A){const W=Le.get(A).programs;W!==void 0&&(W.forEach(function(ee){ae.releaseProgram(ee)}),A.isShaderMaterial&&ae.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,ee,Z,J,Ae){W===null&&(W=It);const Oe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Te=gi(A,W,ee,Z,J);Ee.setMaterial(Z,Oe);let Ie=ee.index,We=1;if(Z.wireframe===!0){if(Ie=$.getWireframeAttribute(ee),Ie===void 0)return;We=2}const it=ee.drawRange,mt=ee.attributes.position;let ke=it.start*We,gt=(it.start+it.count)*We;Ae!==null&&(ke=Math.max(ke,Ae.start*We),gt=Math.min(gt,(Ae.start+Ae.count)*We)),Ie!==null?(ke=Math.max(ke,0),gt=Math.min(gt,Ie.count)):mt!=null&&(ke=Math.max(ke,0),gt=Math.min(gt,mt.count));const jt=gt-ke;if(jt<0||jt===1/0)return;Q.setup(J,Z,Te,ee,Ie);let Ft,Nt=ie;if(Ie!==null&&(Ft=T.get(Ie),Nt=G,Nt.setIndex(Ft)),J.isMesh)Z.wireframe===!0?(Ee.setLineWidth(Z.wireframeLinewidth*Ut()),Nt.setMode(X.LINES)):Nt.setMode(X.TRIANGLES);else if(J.isLine){let Mn=Z.linewidth;Mn===void 0&&(Mn=1),Ee.setLineWidth(Mn*Ut()),J.isLineSegments?Nt.setMode(X.LINES):J.isLineLoop?Nt.setMode(X.LINE_LOOP):Nt.setMode(X.LINE_STRIP)}else J.isPoints?Nt.setMode(X.POINTS):J.isSprite&&Nt.setMode(X.TRIANGLES);if(J.isBatchedMesh)if(Ze.get("WEBGL_multi_draw"))Nt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const Mn=J._multiDrawStarts,ze=J._multiDrawCounts,Ln=J._multiDrawCount,At=Ie?T.get(Ie).bytesPerElement:1,Zr=Le.get(Z).currentProgram.getUniforms();for(let Sn=0;Sn<Ln;Sn++)Zr.setValue(X,"_gl_DrawID",Sn),Nt.render(Mn[Sn]/At,ze[Sn])}else if(J.isInstancedMesh)Nt.renderInstances(ke,jt,J.count);else if(ee.isInstancedBufferGeometry){const Mn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,ze=Math.min(ee.instanceCount,Mn);Nt.renderInstances(ke,jt,ze)}else Nt.render(ke,jt)};function Ke(A,W,ee,Z){D!==null&&A.isNodeMaterial&&D.setObject(Z,A),Tt===!0&&se.setState(A,ee,!1),A.transparent===!0&&A.side===ei&&A.forceSinglePass===!1?(A.side=On,A.needsUpdate=!0,st(A,W,Z),A.side=_s,A.needsUpdate=!0,st(A,W,Z),A.side=ei):st(A,W,Z)}this.compile=function(A,W,ee=null){ee===null&&(ee=A),D!==null&&D.renderStart(A,W,ee),x=ne.get(ee),x.init(W),S.push(x),ee.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),A!==ee&&A.traverseVisible(function(J){J.isLight&&J.layers.test(W.layers)&&(x.pushLight(J),J.castShadow&&x.pushShadow(J))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),nt=this.localClippingEnabled,Tt=se.init(this.clippingPlanes,nt),Tt===!0&&se.setGlobalState(this.clippingPlanes,W),D!==null&&ye.render(x.state.shadowsArray,ee,W);const Z=new Set;return A.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Ae=J.material;if(Ae)if(Array.isArray(Ae))for(let Oe=0;Oe<Ae.length;Oe++){const Te=Ae[Oe];Ke(Te,ee,W,J),Z.add(Te)}else Ke(Ae,ee,W,J),Z.add(Ae)}),x=S.pop(),D!==null&&D.renderEnd(),Z},this.compileAsync=function(A,W,ee=null){const Z=this.compile(A,W,ee);return new Promise(J=>{function Ae(){if(Z.forEach(function(Oe){const Ie=Le.get(Oe).currentProgram;(Ie===void 0||Ie.isReady())&&Z.delete(Oe)}),Z.size===0){J(A);return}setTimeout(Ae,10)}Ze.get("KHR_parallel_shader_compile")!==null?Ae():setTimeout(Ae,10)})};let dt=null;function ft(A){dt&&dt(A)}function bt(){re.stop()}function kt(){re.start()}const re=new ix;re.setAnimationLoop(ft),typeof self<"u"&&re.setContext(self),this.setAnimationLoop=function(A){dt=A,ue.setAnimationLoop(A),A===null?re.stop():re.start()},ue.addEventListener("sessionstart",bt),ue.addEventListener("sessionend",kt),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;D!==null&&D.renderStart(A,W);const ee=ue.enabled===!0&&ue.isPresenting===!0,Z=R!==null&&(H===null||ee)&&R.begin(b,H);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(W),W=ue.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,W,H),x=ne.get(A,S.length),x.init(W),x.state.textureUnits=$e.getTextureUnits(),S.push(x),vt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Ct.setFromArrayCamera(W):Be.setFromProjectionMatrix(vt,Ri,W.reversedDepth),nt=this.localClippingEnabled,Tt=se.init(this.clippingPlanes,nt),w=Se.get(A,h.length),w.init(),h.push(w),this.info.render.frame++,ue.enabled===!0&&ue.isPresenting===!0){const Oe=b.xr.getDepthSensingMesh();Oe!==null&&ge(Oe,W,-1/0,b.sortObjects)}ge(A,W,0,b.sortObjects),w.finish(),D!==null&&D.updateLights(x.state.lightsArray),b.sortObjects===!0&&w.sort(Ne,pt),Dt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,Dt&&F.addToRenderList(w,A),this.info.autoReset===!0&&this.info.reset(),Tt===!0&&se.beginShadows();const J=x.state.shadowsArray;if(ye.render(J,A,W),Tt===!0&&se.endShadows(),(Z&&R.hasRenderPass())===!1){const Oe=w.opaque,Te=w.transmissive;if(x.setupLights(),W.isArrayCamera){const Ie=W.cameras;if(Te.length>0)for(let We=0,it=Ie.length;We<it;We++){const mt=Ie[We];Re(Oe,Te,A,mt)}Dt&&F.render(A);for(let We=0,it=Ie.length;We<it;We++){const mt=Ie[We];we(w,A,mt,mt.viewport)}}else Te.length>0&&Re(Oe,Te,A,W),Dt&&F.render(A),we(w,A,W)}H!==null&&N===0&&($e.updateMultisampleRenderTarget(H),$e.updateRenderTargetMipmap(H)),Z&&R.end(b),A.isScene===!0&&A.onAfterRender(b,A,W),Q.resetDefaultState(),z=-1,O=null,S.pop(),S.length>0?(x=S[S.length-1],$e.setTextureUnits(x.state.textureUnits),Tt===!0&&se.setGlobalState(b.clippingPlanes,x.state.camera)):x=null,h.pop(),h.length>0?w=h[h.length-1]:w=null,D!==null&&D.renderEnd()};function ge(A,W,ee,Z){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)ee=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){const Oe=W.isArrayCamera?Ct:Be;if(!A.frustumCulled||A.intersectsFrustum(Oe)){Z&&Ye.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);const Te=fe.update(A),Ie=A.material;Ie.visible&&w.push(A,Te,Ie,ee,Ye.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){const Oe=W.isArrayCamera?Ct:Be;if(!A.frustumCulled||A.intersectsFrustum(Oe)){const Te=fe.update(A),Ie=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ye.copy(A.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),Ye.copy(Te.boundingSphere.center)),Ye.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Ie)){const We=Te.groups;for(let it=0,mt=We.length;it<mt;it++){const ke=We[it],gt=Ie[ke.materialIndex];gt&&gt.visible&&w.push(A,Te,gt,ee,Ye.z,ke,W)}}else Ie.visible&&w.push(A,Te,Ie,ee,Ye.z,null,W)}}}const Ae=A.children;for(let Oe=0,Te=Ae.length;Oe<Te;Oe++)ge(Ae[Oe],W,ee,Z)}function we(A,W,ee,Z){const{opaque:J,transmissive:Ae,transparent:Oe}=A;x.setupLightsView(ee),Tt===!0&&se.setGlobalState(b.clippingPlanes,ee),Z&&Ee.viewport(V.copy(Z)),J.length>0&&Ue(J,W,ee),Ae.length>0&&Ue(Ae,W,ee),Oe.length>0&&Ue(Oe,W,ee),Ee.buffers.depth.setTest(!0),Ee.buffers.depth.setMask(!0),Ee.buffers.color.setMask(!0),Ee.setPolygonOffset(!1)}function Re(A,W,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[Z.id]===void 0){const ke=Ze.has("EXT_color_buffer_half_float")||Ze.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[Z.id]=new Vi(1,1,{generateMipmaps:!0,type:ke?Xi:ti,minFilter:Cr,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:xt.workingColorSpace})}const Ae=x.state.transmissionRenderTarget[Z.id],Oe=Z.viewport||V;Ae.setSize(Oe.z*b.transmissionResolutionScale,Oe.w*b.transmissionResolutionScale);const Te=b.getRenderTarget(),Ie=b.getActiveCubeFace(),We=b.getActiveMipmapLevel();b.setRenderTarget(Ae),b.getClearColor(K),de=b.getClearAlpha(),de<1&&b.setClearColor(16777215,.5),b.clear(),Dt&&F.render(ee);const it=b.toneMapping;b.toneMapping=or;const mt=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),x.setupLightsView(Z),Tt===!0&&se.setGlobalState(b.clippingPlanes,Z),Ue(A,ee,Z),$e.updateMultisampleRenderTarget(Ae),$e.updateRenderTargetMipmap(Ae),Ze.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let gt=0,jt=W.length;gt<jt;gt++){const Ft=W[gt],{object:Nt,geometry:Mn,material:ze,group:Ln}=Ft;if(ze.side===ei&&Nt.layers.test(Z.layers)){const At=ze.side;ze.side=On,ze.needsUpdate=!0,Qe(Nt,ee,Z,Mn,ze,Ln),ze.side=At,ze.needsUpdate=!0,ke=!0}}ke===!0&&($e.updateMultisampleRenderTarget(Ae),$e.updateRenderTargetMipmap(Ae))}b.setRenderTarget(Te,Ie,We),b.setClearColor(K,de),mt!==void 0&&(Z.viewport=mt),b.toneMapping=it}function Ue(A,W,ee){const Z=W.isScene===!0?W.overrideMaterial:null;for(let J=0,Ae=A.length;J<Ae;J++){const Oe=A[J],{object:Te,geometry:Ie,group:We}=Oe;let it=Oe.material;it.allowOverride===!0&&Z!==null&&(it=Z),Te.layers.test(ee.layers)&&Qe(Te,W,ee,Ie,it,We)}}function Qe(A,W,ee,Z,J,Ae){D!==null&&J.isNodeMaterial&&D.setObject(A,J),A.onBeforeRender(b,W,ee,Z,J,Ae),A.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),J.onBeforeRender(b,W,ee,Z,A,Ae),J.transparent===!0&&J.side===ei&&J.forceSinglePass===!1?(J.side=On,J.needsUpdate=!0,b.renderBufferDirect(ee,W,Z,J,A,Ae),J.side=_s,J.needsUpdate=!0,b.renderBufferDirect(ee,W,Z,J,A,Ae),J.side=ei):b.renderBufferDirect(ee,W,Z,J,A,Ae),A.onAfterRender(b,W,ee,Z,J,Ae)}function rt(A){let W=0;for(const ee of A)ee.texture!==null&&W++;return W}function st(A,W,ee){W.isScene!==!0&&(W=It);const Z=Le.get(A),J=x.state.lights,Ae=x.state.shadowsArray,Oe=J.state.version,Te=ae.getParameters(A,J.state,Ae,W,ee,x.state.lightProbeGridArray),Ie=ae.getProgramCacheKey(Te);let We=Z.programs;Z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,Z.fog=W.fog;const it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;Z.envMap=L.get(A.envMap||Z.environment,it),Z.envMapRotation=Z.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,We===void 0&&(A.addEventListener("dispose",j),We=new Map,Z.programs=We,Z.programVariants=new Map);let mt=We.get(Ie);if(mt!==void 0){if(Z.currentProgram===mt&&Z.lightsStateVersion===Oe)return Gn(A,Te),mt}else Te.uniforms=ae.getUniforms(A),D!==null&&A.isNodeMaterial&&D.build(A,ee,Te),A.onBeforeCompile(Te,b),mt=ae.acquireProgram(Te,Ie),We.set(Ie,mt),Z.uniforms=Te.uniforms;const ke=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ke.clippingPlanes=se.uniform),Gn(A,Te),Z.needsLights=je(A),Z.lightsStateVersion=Oe,Z.needsLights&&(ke.ambientLightColor.value=J.state.ambient,ke.lightProbe.value=J.state.probe,ke.sunLights.value=J.state.sun,ke.sunLightShadows.value=J.state.sunShadow,ke.directionalLights.value=J.state.directional,ke.directionalLightShadows.value=J.state.directionalShadow,ke.spotLights.value=J.state.spot,ke.spotLightShadows.value=J.state.spotShadow,ke.rectAreaLights.value=J.state.rectArea,ke.ltc_1.value=J.state.rectAreaLTC1,ke.ltc_2.value=J.state.rectAreaLTC2,ke.pointLights.value=J.state.point,ke.pointLightShadows.value=J.state.pointShadow,ke.hemisphereLights.value=J.state.hemi,ke.sunShadowMatrix.value=J.state.sunShadowMatrix,ke.sunShadowCascade.value=J.state.sunShadowCascade,ke.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ke.spotLightMatrix.value=J.state.spotLightMatrix,ke.spotLightMap.value=J.state.spotLightMap,ke.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=rt(x.state.lightProbeGridArray),Z.currentProgram=mt,Z.uniformsList=null,mt}function Kt(A,W,ee,Z,J){const Ae=Le.get(A),Oe=Ae.currentProgram.id+","+Z+","+J;let Te=Ae.programVariants.get(Oe);return Te===void 0?(Te=st(A,W,ee),Ae.programVariants.set(Oe,Te)):(Ae.currentProgram=Te,Ae.uniformsList=null,Ae.outputColorSpace=Z,Ae.toneMapping=J),Te}function ot(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=au.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Gn(A,W){const ee=Le.get(A);ee.outputColorSpace=W.outputColorSpace,ee.batching=W.batching,ee.batchingColor=W.batchingColor,ee.instancing=W.instancing,ee.instancingColor=W.instancingColor,ee.instancingMorph=W.instancingMorph,ee.skinning=W.skinning,ee.morphTargets=W.morphTargets,ee.morphNormals=W.morphNormals,ee.morphColors=W.morphColors,ee.morphTargetsCount=W.morphTargetsCount,ee.numClippingPlanes=W.numClippingPlanes,ee.numIntersection=W.numClipIntersection,ee.vertexAlphas=W.vertexAlphas,ee.vertexTangents=W.vertexTangents,ee.toneMapping=W.toneMapping}function gi(A,W,ee,Z,J){W.isScene!==!0&&(W=It),$e.resetTextureUnits();const Ae=W.fog,Oe=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?W.environment:null,Te=H===null?b.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:xt.workingColorSpace,Ie=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,We=L.get(Z.envMap||Oe,Ie),it=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,mt=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),ke=!!ee.morphAttributes.position,gt=!!ee.morphAttributes.normal,jt=!!ee.morphAttributes.color;let Ft=or;Z.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ft=b.toneMapping);const Nt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,Mn=Nt!==void 0?Nt.length:0,ze=Le.get(Z),Ln=x.state.lights;if(Tt===!0&&(nt===!0||A!==O)){const Vt=A===O&&Z.id===z;se.setState(Z,A,Vt)}let At=!1,Zr=!1;Z.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Ln.state.version||J.isBatchedMesh&&ze.batching===!1||!J.isBatchedMesh&&ze.batching===!0||J.isBatchedMesh&&ze.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&ze.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&ze.instancing===!1||!J.isInstancedMesh&&ze.instancing===!0||J.isSkinnedMesh&&ze.skinning===!1||!J.isSkinnedMesh&&ze.skinning===!0||J.isInstancedMesh&&ze.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&ze.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&ze.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&ze.instancingMorph===!1&&J.morphTexture!==null||ze.envMap!==We||Z.fog===!0&&ze.fog!==Ae||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==se.numPlanes||ze.numIntersection!==se.numIntersection)||ze.vertexAlphas!==it||ze.vertexTangents!==mt||ze.morphTargets!==ke||ze.morphNormals!==gt||ze.morphColors!==jt||ze.morphTargetsCount!==Mn||ze.numLightProbeGrids!==rt(x.state.lightProbeGridArray)?At=!0:(ze.outputColorSpace!==Te||ze.toneMapping!==Ft)&&(Zr=!0):(At=!0,ze.__version=Z.version);let Sn=ze.currentProgram;(At===!0||Zr===!0)&&(Sn=Zr===!0?Kt(Z,W,J,Te,Ft):st(Z,W,J),D&&Z.isNodeMaterial&&D.onUpdateProgram(Z,Sn,ze));let Wa=!1,pr=!1,Jr=!1;const St=Sn.getUniforms(),mn=ze.uniforms;if(Ee.useProgram(Sn.program)&&(Wa=!0,pr=!0,Jr=!0),Z.id!==z&&(z=Z.id,pr=!0),Wa||O!==A){Ee.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),St.setValue(X,"projectionMatrix",A.projectionMatrix),St.setValue(X,"viewMatrix",A.matrixWorldInverse);const cn=St.map.cameraPosition;cn!==void 0&&cn.setValue(X,$t.setFromMatrixPosition(A.matrixWorld)),_t.logarithmicDepthBuffer&&St.setValue(X,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&St.setValue(X,"isOrthographic",A.isOrthographicCamera===!0),O!==A&&(O=A,pr=!0,Jr=!0)}if(ze.needsLights&&(Ln.state.sunShadowMap.length>0&&St.setValue(X,"sunShadowMap",Ln.state.sunShadowMap,$e),Ln.state.directionalShadowMap.length>0&&St.setValue(X,"directionalShadowMap",Ln.state.directionalShadowMap,$e),Ln.state.spotShadowMap.length>0&&St.setValue(X,"spotShadowMap",Ln.state.spotShadowMap,$e),Ln.state.pointShadowMap.length>0&&St.setValue(X,"pointShadowMap",Ln.state.pointShadowMap,$e)),J.isSkinnedMesh){St.setOptional(X,J,"bindMatrix"),St.setOptional(X,J,"bindMatrixInverse");const Vt=J.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),St.setValue(X,"boneTexture",Vt.boneTexture,$e))}J.isBatchedMesh&&(St.setOptional(X,J,"batchingTexture"),St.setValue(X,"batchingTexture",J._matricesTexture,$e),St.setOptional(X,J,"batchingIdTexture"),St.setValue(X,"batchingIdTexture",J._indirectTexture,$e),St.setOptional(X,J,"batchingColorTexture"),J._colorsTexture!==null&&St.setValue(X,"batchingColorTexture",J._colorsTexture,$e));const vi=ee.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&oe.update(J,ee,Sn),(pr||ze.receiveShadow!==J.receiveShadow)&&(ze.receiveShadow=J.receiveShadow,St.setValue(X,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&W.environment!==null&&(mn.envMapIntensity.value=W.environmentIntensity),mn.dfgLUT!==void 0&&(mn.dfgLUT.value=r2()),pr){if(St.setValue(X,"toneMappingExposure",b.toneMappingExposure),ze.needsLights&&Hn(mn,Jr),Ae&&Z.fog===!0&&_e.refreshFogUniforms(mn,Ae),_e.refreshMaterialUniforms(mn,Z,he,xe,x.state.transmissionRenderTarget[A.id]),ze.needsLights&&ze.numLightProbeGrids>0){const Vt=M;let cn=0;for(const Yi of x.state.lightProbeGridArray)Yi.texture!==null&&(Vt.textures[cn]=Yi.texture,Vt.min[cn]=Yi.boundingBox.min,Vt.max[cn]=Yi.boundingBox.max,Vt.resolution[cn]=Yi.resolution,cn++);for(const Yi in Vt)Vt[Yi].length=cn;mn.probesSH.value=Vt.textures,mn.probesMin.value=Vt.min,mn.probesMax.value=Vt.max,mn.probesResolution.value=Vt.resolution}au.upload(X,ot(ze),mn,$e)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(au.upload(X,ot(ze),mn,$e),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&St.setValue(X,"center",J.center),St.setValue(X,"modelViewMatrix",J.modelViewMatrix),St.setValue(X,"normalMatrix",J.normalMatrix),St.setValue(X,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){const Vt=Z.uniformsGroups;for(let cn=0,Yi=Vt.length;cn<Yi;cn++){const Cp=Vt[cn];le.update(Cp,Sn),le.bind(Cp,Sn)}}return Sn}function Hn(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.sunLights.needsUpdate=W,A.sunLightShadows.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function je(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,W,ee){const Z=Le.get(A);Z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Le.get(A.texture).__webglTexture=W,Le.get(A.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){const ee=Le.get(A);ee.__webglFramebuffer=W,ee.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,ee=0){H=A,B=W,N=ee;let Z=null,J=!1,Ae=!1;if(A){const Te=Le.get(A);if(Te.__useDefaultFramebuffer!==void 0){Ee.bindFramebuffer(X.FRAMEBUFFER,Te.__webglFramebuffer),V.copy(A.viewport),te.copy(A.scissor),ve=A.scissorTest,Ee.viewport(V),Ee.scissor(te),Ee.setScissorTest(ve),z=-1;return}else if(Te.__webglFramebuffer===void 0)$e.setupRenderTarget(A);else if(Te.__hasExternalTextures)$e.rebindTextures(A,Le.get(A.texture).__webglTexture,Le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const it=A.depthTexture;if(Te.__boundDepthTexture!==it){if(it!==null&&Le.has(it)&&(A.width!==it.image.width||A.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$e.setupDepthRenderbuffer(A)}}const Ie=A.texture;(Ie.isData3DTexture||Ie.isDataArrayTexture||Ie.isCompressedArrayTexture)&&(Ae=!0);const We=Le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(We[W])?Z=We[W][ee]:Z=We[W],J=!0):A.samples>0&&$e.useMultisampledRTT(A)===!1?Z=Le.get(A).__webglMultisampledFramebuffer:Array.isArray(We)?Z=We[ee]:Z=We,V.copy(A.viewport),te.copy(A.scissor),ve=A.scissorTest}else V.copy(Ve).multiplyScalar(he).floor(),te.copy(at).multiplyScalar(he).floor(),ve=qe;if(ee!==0&&(Z=k),Ee.bindFramebuffer(X.FRAMEBUFFER,Z)&&Ee.drawBuffers(A,Z),Ee.viewport(V),Ee.scissor(te),Ee.setScissorTest(ve),J){const Te=Le.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_CUBE_MAP_POSITIVE_X+W,Te.__webglTexture,ee)}else if(Ae){const Te=W;for(let Ie=0;Ie<A.textures.length;Ie++){const We=Le.get(A.textures[Ie]);X.framebufferTextureLayer(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0+Ie,We.__webglTexture,ee,Te)}}else if(A!==null&&ee!==0){const Te=Le.get(A.texture);X.framebufferTexture2D(X.FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,Te.__webglTexture,ee)}z=-1};function yn(A){const W=Le.get(A);return(W.__readFormat!==A.format||W.__readType!==A.type)&&(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=_t.textureFormatReadable(A.format),W.__typeReadable=_t.textureTypeReadable(A.type)),W}this.readRenderTargetPixels=function(A,W,ee,Z,J,Ae,Oe,Te=0){if(!(A&&A.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ie=Ie[Oe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie){Ee.bindFramebuffer(X.FRAMEBUFFER,Ie);try{const We=A.textures[Te],it=We.format,mt=We.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Te);const ke=yn(We);if(ke.__formatReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-Z&&ee>=0&&ee<=A.height-J&&X.readPixels(W,ee,Z,J,q.convert(it),q.convert(mt),Ae)}finally{const We=H!==null?Le.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(X.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(A,W,ee,Z,J,Ae,Oe,Te=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ie=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ie=Ie[Oe],Array.isArray(Ie)&&(Ie=Ie[0])),Ie)if(W>=0&&W<=A.width-Z&&ee>=0&&ee<=A.height-J){Ee.bindFramebuffer(X.FRAMEBUFFER,Ie);const We=A.textures[Te],it=We.format,mt=We.type;A.textures.length>1&&X.readBuffer(X.COLOR_ATTACHMENT0+Te);const ke=yn(We);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const gt=X.createBuffer();X.bindBuffer(X.PIXEL_PACK_BUFFER,gt),X.bufferData(X.PIXEL_PACK_BUFFER,Ae.byteLength,X.STREAM_READ),X.readPixels(W,ee,Z,J,q.convert(it),q.convert(mt),0),X.bindBuffer(X.PIXEL_PACK_BUFFER,null);const jt=H!==null?Le.get(H).__webglFramebuffer:null;Ee.bindFramebuffer(X.FRAMEBUFFER,jt);const Ft=X.fenceSync(X.SYNC_GPU_COMMANDS_COMPLETE,0);return X.flush(),await RS(X,Ft,4),X.bindBuffer(X.PIXEL_PACK_BUFFER,gt),X.getBufferSubData(X.PIXEL_PACK_BUFFER,0,Ae),X.bindBuffer(X.PIXEL_PACK_BUFFER,null),X.deleteBuffer(gt),X.deleteSync(Ft),Ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,W=null,ee=0){const Z=Math.pow(2,-ee),J=Math.floor(A.image.width*Z),Ae=Math.floor(A.image.height*Z),Oe=W!==null?W.x:0,Te=W!==null?W.y:0;$e.setTexture2D(A,0),X.copyTexSubImage2D(X.TEXTURE_2D,ee,0,0,Oe,Te,J,Ae),Ee.unbindTexture()},this.copyTextureToTexture=function(A,W,ee=null,Z=null,J=0,Ae=0){let Oe,Te,Ie,We,it,mt,ke,gt,jt;const Ft=A.isCompressedTexture?A.mipmaps[Ae]:A.image;if(ee!==null)Oe=ee.max.x-ee.min.x,Te=ee.max.y-ee.min.y,Ie=ee.isBox3?ee.max.z-ee.min.z:1,We=ee.min.x,it=ee.min.y,mt=ee.isBox3?ee.min.z:0;else{const St=Math.pow(2,-J);Oe=Math.floor(Ft.width*St),Te=Math.floor(Ft.height*St),A.isDataArrayTexture?Ie=Ft.depth:A.isData3DTexture?Ie=Math.floor(Ft.depth*St):Ie=1,We=0,it=0,mt=0}Z!==null?(ke=Z.x,gt=Z.y,jt=Z.z):(ke=0,gt=0,jt=0);const Nt=q.convert(W.format),Mn=q.convert(W.type);let ze;W.isData3DTexture?($e.setTexture3D(W,0),ze=X.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?($e.setTexture2DArray(W,0),ze=X.TEXTURE_2D_ARRAY):($e.setTexture2D(W,0),ze=X.TEXTURE_2D),Ee.activeTexture(X.TEXTURE0),Ee.pixelStorei(X.UNPACK_FLIP_Y_WEBGL,W.flipY),Ee.pixelStorei(X.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Ee.pixelStorei(X.UNPACK_ALIGNMENT,W.unpackAlignment);const Ln=Ee.getParameter(X.UNPACK_ROW_LENGTH),At=Ee.getParameter(X.UNPACK_IMAGE_HEIGHT),Zr=Ee.getParameter(X.UNPACK_SKIP_PIXELS),Sn=Ee.getParameter(X.UNPACK_SKIP_ROWS),Wa=Ee.getParameter(X.UNPACK_SKIP_IMAGES);Ee.pixelStorei(X.UNPACK_ROW_LENGTH,Ft.width),Ee.pixelStorei(X.UNPACK_IMAGE_HEIGHT,Ft.height),Ee.pixelStorei(X.UNPACK_SKIP_PIXELS,We),Ee.pixelStorei(X.UNPACK_SKIP_ROWS,it),Ee.pixelStorei(X.UNPACK_SKIP_IMAGES,mt);const pr=A.isDataArrayTexture||A.isData3DTexture,Jr=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const St=Le.get(A),mn=Le.get(W),vi=Le.get(St.__renderTarget),Vt=Le.get(mn.__renderTarget);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,vi.__webglFramebuffer),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,Vt.__webglFramebuffer);for(let cn=0;cn<Ie;cn++)pr&&(X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Le.get(A).__webglTexture,J,mt+cn),X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,Le.get(W).__webglTexture,Ae,jt+cn)),X.blitFramebuffer(We,it,We+Oe,it+Te,ke,gt,ke+Oe,gt+Te,X.DEPTH_BUFFER_BIT,X.NEAREST);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else if(J!==0||A.isRenderTargetTexture||Le.has(A)){const St=Le.get(A),mn=Le.get(W);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,C),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,I);for(let vi=0;vi<Ie;vi++)pr?X.framebufferTextureLayer(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,St.__webglTexture,J,mt+vi):X.framebufferTexture2D(X.READ_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,St.__webglTexture,J),Jr?X.framebufferTextureLayer(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,mn.__webglTexture,Ae,jt+vi):X.framebufferTexture2D(X.DRAW_FRAMEBUFFER,X.COLOR_ATTACHMENT0,X.TEXTURE_2D,mn.__webglTexture,Ae),J!==0?X.blitFramebuffer(We,it,We+Oe,it+Te,ke,gt,ke+Oe,gt+Te,X.COLOR_BUFFER_BIT,X.NEAREST):Jr?X.copyTexSubImage3D(ze,Ae,ke,gt,jt+vi,We,it,Oe,Te):X.copyTexSubImage2D(ze,Ae,ke,gt,We,it,Oe,Te);Ee.bindFramebuffer(X.READ_FRAMEBUFFER,null),Ee.bindFramebuffer(X.DRAW_FRAMEBUFFER,null)}else Jr?A.isDataTexture||A.isData3DTexture?X.texSubImage3D(ze,Ae,ke,gt,jt,Oe,Te,Ie,Nt,Mn,Ft.data):W.isCompressedArrayTexture?X.compressedTexSubImage3D(ze,Ae,ke,gt,jt,Oe,Te,Ie,Nt,Ft.data):X.texSubImage3D(ze,Ae,ke,gt,jt,Oe,Te,Ie,Nt,Mn,Ft):A.isDataTexture?X.texSubImage2D(X.TEXTURE_2D,Ae,ke,gt,Oe,Te,Nt,Mn,Ft.data):A.isCompressedTexture?X.compressedTexSubImage2D(X.TEXTURE_2D,Ae,ke,gt,Ft.width,Ft.height,Nt,Ft.data):X.texSubImage2D(X.TEXTURE_2D,Ae,ke,gt,Oe,Te,Nt,Mn,Ft);Ee.pixelStorei(X.UNPACK_ROW_LENGTH,Ln),Ee.pixelStorei(X.UNPACK_IMAGE_HEIGHT,At),Ee.pixelStorei(X.UNPACK_SKIP_PIXELS,Zr),Ee.pixelStorei(X.UNPACK_SKIP_ROWS,Sn),Ee.pixelStorei(X.UNPACK_SKIP_IMAGES,Wa),Ae===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&X.generateMipmap(ze),Ee.unbindTexture()},this.initRenderTarget=function(A){Le.get(A).__webglFramebuffer===void 0&&$e.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?$e.setTextureCube(A,0):A.isData3DTexture?$e.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?$e.setTexture2DArray(A,0):$e.setTexture2D(A,0),Ee.unbindTexture()},this.resetState=function(){B=0,N=0,H=null,Ee.reset(),Q.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),n.unpackColorSpace=xt._getUnpackColorSpace()}}const o2=293.66,vf=[0,2,4,7,9,12,14,16,19,21],Qi=t=>o2*Math.pow(2,t/12);function a2(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let O=0;O<2;O+=1){const V=s.getChannelData(O);for(let te=0;te<V.length;te+=1)V[te]=(Math.random()*2-1)*Math.pow(1-te/V.length,3)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.35,o.connect(a).connect(i);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=l.getChannelData(0);for(let O=0;O<u.length;O+=1)u[O]=Math.random()*2-1;const c=O=>{const V=e.createBufferSource();return V.buffer=l,V.loop=O,V},m=c(!0),d=e.createBiquadFilter();d.type="bandpass",d.frequency.value=900,d.Q.value=.7;const v=e.createGain();v.gain.value=.05,m.connect(d).connect(v).connect(i),m.start();const _=c(!0),E=e.createBiquadFilter();E.type="lowpass",E.frequency.value=400;const y=e.createGain();y.gain.value=.04,_.connect(E).connect(y).connect(i),_.start(0,.7);const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=520,f.Q.value=.4;const p=e.createGain();p.gain.value=1e-4,f.connect(p),p.connect(i);const g=e.createGain();g.gain.value=.5,p.connect(g).connect(o);const M=[];[[146.83,-4],[146.83,5],[220,-3],[293.66,4],[73.42,0]].forEach(([O,V])=>{const te=e.createOscillator();te.type=O<100?"sine":"triangle",te.frequency.value=O,te.detune.value=V;const ve=e.createGain();ve.gain.value=O<100?.5:.22,te.connect(ve).connect(f),te.start(),M.push(te)});const w=(O,V,te,ve,K)=>{O.gain.setValueAtTime(1e-4,V),O.gain.linearRampToValueAtTime(te,V+ve),O.gain.exponentialRampToValueAtTime(1e-4,V+ve+K)},x=(O,V,te,ve,K,de,pe,xe)=>{const he=e.createOscillator();he.type=O,he.frequency.setValueAtTime(V,pe),de!==V&&he.frequency.exponentialRampToValueAtTime(de,pe+ve+K);const Ne=e.createGain();if(w(Ne,pe,te,ve,K),he.connect(Ne),Ne.connect(i),xe>0){const pt=e.createGain();pt.gain.value=xe,Ne.connect(pt).connect(o)}he.start(pe),he.stop(pe+ve+K+.05)},h=(O,V,te,ve,K,de,pe)=>{const xe=c(!1),he=e.createBiquadFilter();he.type=O,he.frequency.value=V,he.Q.value=te;const Ne=e.createGain();w(Ne,pe,ve,K,de),xe.connect(he).connect(Ne).connect(i),xe.start(pe,Math.random()*1.5),xe.stop(pe+K+de+.05)},S=(O,V,te)=>{x("triangle",O,te,.005,1.6,O,V,.6),x("sine",O*2,te*.35,.003,.4,O*2,V,.3)},R=O=>{const V=2400+Math.random()*1400,te=2+Math.floor(Math.random()*3);for(let ve=0;ve<te;ve+=1)x("sine",V,.025,.01,.09,V*(1.2+Math.random()*.3),O+ve*.13,.2)};let b=1,P=3,D=0,k=0,C=0,I=0,B=0,N=.5,H=2,z=0;return{update(O,V,te,ve){const K=e.currentTime;if(k+=O,y.gain.setTargetAtTime(.03+.03*(.5+.5*Math.sin(k*.23))+I*.16,K,.5),E.frequency.setTargetAtTime(400+I*900+Math.sin(k*1.7)*I*300,K,.3),d.frequency.setTargetAtTime(800+Math.sin(k*.7)*200,K,.3),z+=O,p.gain.setTargetAtTime(.022+V*.022+Math.sin(z*.31)*.006,K,1.2),f.frequency.setTargetAtTime(420+V*380+Math.sin(z*.17)*80-te*120,K,1),M[2].frequency.setTargetAtTime(te>.5?196:220,K,2),N-=O,B>.03&&N<=0&&(N=.05+Math.random()*(.5/(.3+B)),h("highpass",1800+Math.random()*2500,.8,.02+B*.07*Math.random(),.001,.03+Math.random()*.05,K+.01)),H-=O,te>.25&&H<=0){H=.9+Math.random()*1.6;const de=4200+Math.random()*600;for(let pe=0;pe<3;pe+=1)x("sine",de,.012*te,.004,.035,de,K+.02+pe*.06,.25)}b-=O,b<=0&&(b=.7+Math.random()*.5+(V<.2?.6:0),C=Math.max(0,Math.min(vf.length-1,C+Math.floor(Math.random()*5)-2)),Math.random()<.15+V*.6&&S(Qi(vf[C]-(te>.5?2:0)),K+.02,.05),Math.random()<.08+V*.25&&S(Qi(vf[Math.floor(Math.random()*4)]-12),K+.05,.045)),P-=O,P<=0&&(P=3+Math.random()*6+te*6,te<.9&&R(K+.02)),ve>.2&&(D-=O*ve,D<=0&&(D=.33,h("lowpass",500,.5,.025,.005,.07,K)))},gale(O){I=O},hearth(O){B=O},play(O){const V=e.currentTime+.01;switch(O){case"pick":x("sine",520,.12,.005,.12,880,V,.2);break;case"stone":x("sine",160,.2,.005,.2,90,V,.2),h("bandpass",2500,1,.04,.01,.3,V);break;case"plop":x("sine",700,.18,.004,.16,220,V,.4),h("bandpass",1500,2,.05,.005,.12,V+.03);break;case"hiss":h("highpass",3e3,.5,.12,.02,.9,V),x("sine",120,.2,.01,.25,70,V,.3);break;case"rake":h("bandpass",1800+Math.random()*600,1.5,.08,.04,.22,V);break;case"squeak":x("square",900,.03,.01,.08,1300,V,.3),x("square",1100,.025,.01,.08,1500,V+.12,.3);break;case"arrive":[0,4,7,12].forEach((te,ve)=>S(Qi(te),V+ve*.11,.08));break;case"nope":x("sine",300,.06,.01,.12,250,V,.1);break;case"shutter":h("highpass",2500,.7,.25,.002,.05,V),h("bandpass",1200,1,.18,.002,.08,V+.09);break;case"win":[0,4,7,9,12,16].forEach((te,ve)=>S(Qi(te),V+ve*.16,.09));break;case"lose":[7,4,2,0].forEach((te,ve)=>S(Qi(te-12),V+ve*.28,.08));break;case"step":h("lowpass",500,.5,.03,.005,.07,V);break;case"shoo":h("bandpass",1200,.8,.12,.01,.25,V),x("sawtooth",1400,.05,.01,.18,2200,V+.06,.3),x("sawtooth",1700,.04,.01,.16,2600,V+.26,.3);break;case"chatter":for(let te=0;te<4;te+=1)x("square",1100+Math.random()*500,.025,.005,.05,1500,V+te*.07,.2);break;case"stoke":h("lowpass",700,.6,.22,.05,.9,V),h("bandpass",3500,1.2,.05,.01,.5,V+.05),x("sine",90,.15,.05,.6,60,V,.2);break;case"chill":h("highpass",1800,.7,.2,.3,1.6,V),[12,9,7].forEach((te,ve)=>x("sine",Qi(te),.05,.02,.9,Qi(te)*.98,V+ve*.2,.7));break;case"warn":[9,7].forEach((te,ve)=>S(Qi(te),V+ve*.22,.08));break;case"lesson":[7,12].forEach((te,ve)=>S(Qi(te),V+ve*.09,.07));break}}}}function ys(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Kr(t,e,n,i){const r=t.canvas2d(e,n),s=r.getContext("2d");s&&i(s,e,n);const o=new t1(r);return o.colorSpace=Qn,o.anisotropy=4,o}function Yu(t,e,n,i,r,s,o,a){const l=ys(a);for(let u=0;u<i;u+=1){t.fillStyle=r[Math.floor(l()*r.length)],t.globalAlpha=.25+l()*.5;const c=s+l()*(o-s),m=l()*e,d=l()*n;t.beginPath(),t.ellipse(m,d,c,c*(.5+l()*.6),l()*Math.PI,0,Math.PI*2),t.fill(),m<c&&(t.beginPath(),t.ellipse(m+e,d,c,c*.7,0,0,Math.PI*2),t.fill()),d<c&&(t.beginPath(),t.ellipse(m,d+n,c,c*.7,0,0,Math.PI*2),t.fill())}t.globalAlpha=1}function l2(t){const e=Kr(t,512,512,(n,i,r)=>{n.fillStyle="#c9cfa4",n.fillRect(0,0,i,r),Yu(n,i,r,1400,["#a9b77e","#dfe2bb","#b9c48c","#9aa874","#e6dcb0"],2,9,11);const s=ys(12);n.lineWidth=1.2;for(let o=0;o<2600;o+=1){const a=s()*i,l=s()*r;n.strokeStyle=s()<.5?"rgba(90,110,60,0.35)":"rgba(240,240,200,0.3)",n.beginPath(),n.moveTo(a,l),n.lineTo(a+(s()-.5)*3,l-3-s()*5),n.stroke()}});return e.wrapS=Li,e.wrapT=Li,e.repeat.set(26,26),e}function px(t){const e=Kr(t,256,256,(n,i,r)=>{n.fillStyle="#8d8579",n.fillRect(0,0,i,r),Yu(n,i,r,700,["#6f685f","#a59d90","#7c7a70","#b4ab9b","#5f5a53"],1.5,7,21);const s=ys(22);n.strokeStyle="rgba(50,45,40,0.35)";for(let o=0;o<30;o+=1){n.lineWidth=.6+s()*1.4,n.beginPath();let a=s()*i,l=s()*r;n.moveTo(a,l);for(let u=0;u<5;u+=1)a+=(s()-.5)*30,l+=(s()-.5)*30,n.lineTo(a,l);n.stroke()}Yu(n,i,r,120,["#8fa36a","#a2b37a"],2,8,23)});return e.wrapS=Li,e.wrapT=Li,e}function mx(t){const e=Kr(t,128,256,(n,i,r)=>{n.fillStyle="#8a5f3c",n.fillRect(0,0,i,r);const s=ys(31);for(let o=0;o<90;o+=1){n.strokeStyle=s()<.5?"rgba(60,38,22,0.45)":"rgba(180,130,90,0.35)",n.lineWidth=.5+s()*2;const a=s()*i;n.beginPath(),n.moveTo(a,0),n.bezierCurveTo(a+(s()-.5)*10,r*.3,a+(s()-.5)*10,r*.7,a+(s()-.5)*6,r),n.stroke()}});return e.wrapS=Li,e.wrapT=Li,e}function u2(t){return Kr(t,64,64,(e,n,i)=>{e.clearRect(0,0,n,i),e.translate(n/2,i/2),e.fillStyle="#ffffff",e.beginPath();const r=5;for(let s=0;s<=r*2;s+=1){const o=-Math.PI/2+s/(r*2)*Math.PI*2,a=s%2===0?28:12,l=Math.cos(o)*a,u=Math.sin(o)*a*.95;s===0?e.moveTo(l,u):e.lineTo(l,u)}e.closePath(),e.fill(),e.strokeStyle="rgba(120,60,30,0.55)",e.lineWidth=1.5;for(let s=0;s<r;s+=1){const o=-Math.PI/2+s/r*Math.PI*2;e.beginPath(),e.moveTo(0,4),e.lineTo(Math.cos(o)*24,Math.sin(o)*24),e.stroke()}e.fillRect(-1,4,2,26)})}function gx(t){return Kr(t,64,64,(e,n,i)=>{const r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.4,"rgba(255,255,255,0.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,i)})}function c2(t){return Kr(t,64,64,e=>{e.fillStyle="#ffffff",e.beginPath(),e.moveTo(32,54),e.bezierCurveTo(4,34,8,8,32,20),e.bezierCurveTo(56,8,60,34,32,54),e.fill()})}function vx(t){const e=Kr(t,128,128,(n,i,r)=>{n.fillStyle="#ffffff",n.fillRect(0,0,i,r);const s=ys(41);for(let o=0;o<1600;o+=1){const a=s()*i,l=s()*r,u=.72+s()*.28;n.strokeStyle=`rgba(${Math.floor(200*u)},${Math.floor(185*u)},${Math.floor(170*u)},0.6)`,n.lineWidth=1,n.beginPath(),n.moveTo(a,l),n.lineTo(a+(s()-.5)*2,l+3+s()*4),n.stroke()}});return e.wrapS=Li,e.wrapT=Li,e}function f2(t){return Kr(t,64,64,(e,n,i)=>{e.fillStyle="#ffd23f",e.fillRect(0,0,n,i),Yu(e,n,i,260,["#f0b72a","#ffe580","#e8a91f"],.8,2.2,61)})}const H0=18;function d2(t,e,n){const i=vx(t),r=[10515018,9397312,11566674,9726015,10975820],s=new ct({color:2365972,roughness:.4}),o=new ct({color:4862502,roughness:.7}),a=new ct({color:16764730,roughness:.5}),l=new Qt(.5,16,12),u=new ri(.42,.4,.55,2,2,2);{const g=u.attributes.position,M=new Y;for(let w=0;w<g.count;w+=1){M.fromBufferAttribute(g,w);const x=M.clone().normalize();M.lerp(x.multiplyScalar(M.length()*.92),.35),g.setXYZ(w,M.x,M.y,M.z)}u.computeVertexNormals()}const c=new hn(.08,.07,.35,6).translate(0,-.17,0),m=new Qt(.07,8,6).scale(1,1.2,.5),d=new Qt(.035,6,4),v=new Qt(.13,10,8),_=[],E=g=>{const M=new ct({map:i,color:r[g%r.length],roughness:.95}),w=new ct({map:i,color:new Ge(r[g%r.length]).multiplyScalar(.8),roughness:.95}),x=new rn,h=new He(l,M);h.scale.set(.95,.85,1.45),h.position.y=.62,h.castShadow=!0,x.add(h);const S=new rn;S.position.set(0,.92,.72);const R=new He(u,M);R.castShadow=!0,S.add(R);const b=new He(new ri(.36,.28,.2),w);b.position.set(0,-.06,.3),S.add(b);const P=new He(new ri(.2,.05,.02),o);P.position.set(0,.03,.41),S.add(P);for(const I of[-1,1]){const B=new He(m,w);B.position.set(I*.17,.2,-.17),S.add(B);const N=new He(d,s);N.position.set(I*.2,.08,.08),S.add(N)}const D=new He(v,a);D.position.set(0,.3,-.04),D.castShadow=!0,D.visible=!1,S.add(D),x.add(S);const k=[];for(const[I,B]of[[-.28,.42],[.28,.42],[-.28,-.45],[.28,-.45]]){const N=new He(c,M);N.position.set(I,.38,B),N.castShadow=!0,x.add(N),k.push(N)}const C=.85+g*37%10/40;return x.scale.setScalar(C),x.visible=!1,e.add(x),{group:x,head:S,hat:D,legs:k,mood:"arrive",x:0,z:0,y:0,heading:0,tx:0,tz:0,pool:0,timer:0,hunger:0,phase:g*1.7,size:C,heartIn:3}};for(let g=0;g<H0;g+=1)_.push(E(g));let y=0;const f=(g,M)=>{const w=n.pools[M],x=Math.random()*Math.PI*2,h=Math.sqrt(Math.random())*(w.r-1);g.pool=M,g.tx=w.x+Math.cos(x)*h,g.tz=w.z+Math.sin(x)*h},p=(g,M)=>{for(let w=0;w<n.pools.length;w+=1){const x=n.pools[w];if(Math.hypot(g-x.x,M-x.z)<x.r-.2)return w}return-1};return{count:()=>y,soaking(g){for(let M=0;M<g.length;M+=1)g[M]=0;for(let M=0;M<y;M+=1){const w=_[M];(w.mood==="soak"||(w.mood==="walk"||w.mood==="arrive")&&p(w.x,w.z)===w.pool)&&(g[w.pool]+=1)}},arrive(){if(y>=H0)return;const g=_[y];y+=1,g.x=n.gate.x+(Math.random()-.5)*1.5,g.z=n.gate.z+3,g.heading=Math.PI,g.mood="arrive",g.hunger=Math.random()*30,g.timer=0,g.group.visible=!0,g.pool=-1},reset(){for(const g of _)g.group.visible=!1;y=0},positions(){const g=[];for(let M=0;M<y;M+=1)g.push({x:_[M].x,z:_[M].z,mood:_[M].mood});return g},update(g,M,w,x,h){for(let S=0;S<y;S+=1){const R=_[S];R.phase+=g,R.mood==="arrive"&&R.pool<0&&f(R,h.choosePool(-1));let b=!1;if(R.mood==="arrive"||R.mood==="walk"||R.mood==="stroll"){let B=R.tx-R.x,N=R.tz-R.z;const H=Math.hypot(B,N);if(H<.25)R.mood==="stroll"?(R.timer-=g,R.timer<=0&&(R.mood="walk",f(R,h.choosePool(-1)))):(R.mood="soak",R.timer=35+Math.random()*40,h.squeak());else{B/=H,N/=H;for(const de of n.obstacles){const pe=R.x-de.x,xe=R.z-de.z,he=Math.hypot(pe,xe);if(!(R.pool>=0&&Math.abs(de.x-n.pools[R.pool].x)<.01&&Math.abs(de.z-n.pools[R.pool].z)<.01||R.mood==="stroll"&&p(R.x,R.z)>=0)&&he<de.r+1.2&&he>.001){const pt=(de.r+1.2-he)/1.2;B+=pe/he*pt*1.5,N+=xe/he*pt*1.5}}const z=R.x-w,O=R.z-x,V=Math.hypot(z,O);V<1.3&&V>.01&&(B+=z/V*.8,N+=O/V*.8);let ve=Math.atan2(B,N)-R.heading;for(;ve>Math.PI;)ve-=Math.PI*2;for(;ve<-Math.PI;)ve+=Math.PI*2;R.heading+=ve*Math.min(1,g*4);const K=R.mood==="stroll"?.9:1.4;R.x+=Math.sin(R.heading)*K*g,R.z+=Math.cos(R.heading)*K*g,b=!0}}else if(R.mood==="soak"){R.timer-=g,R.heading+=Math.sin(R.phase*.3)*g*.15,R.hunger+=g,R.hunger>60&&h.eat(R.pool)&&(R.hunger=0,h.heart(R.x,n.waterLevel+1.1,R.z));const B=h.comfort(R.pool);if(R.heartIn-=g*(.3+B),R.heartIn<=0&&(R.heartIn=6+Math.random()*6,B>.55&&h.heart(R.x,n.waterLevel+1.1,R.z)),R.timer<=0){const N=h.choosePool(R.pool);if(B<.35&&N!==R.pool)R.mood="walk",f(R,N);else if(B<.75||Math.random()<.4){const H=n.pools[R.pool],z=Math.random()*Math.PI*2;R.mood="stroll",R.tx=H.x+Math.cos(z)*(H.r+2.2),R.tz=H.z+Math.sin(z)*(H.r+2.2),R.timer=3+Math.random()*4}else R.timer=20+Math.random()*30}}const P=Math.hypot(R.x,R.z);P>n.bounds&&R.mood!=="arrive"&&(R.x*=n.bounds/P,R.z*=n.bounds/P);const D=p(R.x,R.z),k=n.height(R.x,R.z);let C=k;D>=0&&(C=Math.max(k,n.waterLevel-.62*R.size)+(R.mood==="soak"?Math.sin(R.phase*1.3)*.03:0)),R.y+=(C-R.y)*Math.min(1,g*5),R.group.position.set(R.x,R.y,R.z),R.group.rotation.y=R.heading;const I=b?Math.sin(R.phase*10)*.5:0;R.legs[0].rotation.x=I,R.legs[3].rotation.x=I,R.legs[1].rotation.x=-I,R.legs[2].rotation.x=-I,R.head.rotation.x=R.mood==="soak"?-.15+Math.sin(R.phase*.5)*.05:Math.sin(R.phase*5)*.04*(b?1:0),R.hat.visible=R.mood==="soak"&&S%2===0&&h.comfort(R.pool)>.5}}}}const h2=.045,_f=.6;function p2(t,e,n){const i=n.hearth.x,r=n.hearth.z,s=n.height(i,r),o=new rn;o.position.set(i,s+.15,r),e.add(o);const a=new Lr(.22,1,8,1,!0).translate(0,.5,0),l=[],u=[16734746,16747050,16760906,16738858,16767088];for(let d=0;d<5;d+=1){const v=new Gu({color:u[d],transparent:!0,opacity:.75,blending:Ia,depthWrite:!1,side:ei}),_=new He(a,v),E=d/5*Math.PI*2,y=d===4?0:.28;_.position.set(Math.cos(E)*y,0,Math.sin(E)*y),o.add(_),l.push({mesh:_,material:v,speed:7+d*2.3,base:d===4?1.3:.8+d%2*.25})}let c=.6,m=0;return{level:()=>c,feed(d){d<=0||(c=Math.min(1,c+d*h2),m=1)},chill(d){c=Math.max(.1,c-d)},reheat:()=>.4+c*.8,reset(d){c=d,m=0},update(d,v,_){c=Math.max(.1,c-_*d),m=Math.max(0,m-d*1.4);const E=.25+c*.85+m*.6;l.forEach((y,f)=>{const p=1+Math.sin(v*y.speed+f)*.18+Math.sin(v*y.speed*2.3)*.08;y.mesh.scale.set(.8+c*.5+m*.3,y.base*E*p,.8+c*.5+m*.3),y.mesh.rotation.y=v*(.6+f*.2),y.material.opacity=.35+c*.45}),n.hearth.light.intensity*=.35+c*.9+m*1.6,n.hearth.light.distance=7+c*5+m*4}}}function m2(t,e){const n=c2(t),i=gx(t),r=[],s=t.quality==="low"?50:90;for(let C=0;C<s;C+=1){const I=new X_({map:i,color:16777215,transparent:!0,depthWrite:!1,opacity:0}),B=new JS(I);B.visible=!1,e.add(B),r.push({sprite:B,material:I,vx:0,vy:0,vz:0,age:0,life:1,grow:0,on:!1})}let o=0;const a=()=>{const C=r[o];return o=(o+1)%r.length,C},l=new Gu({color:16773824,transparent:!0,opacity:0,depthWrite:!1,side:ei}),u=new He(new Wu(.85,1,48).rotateX(-Math.PI/2),l);e.add(u);const c=[];for(let C=0;C<3;C+=1){const I=new lh(16777215,0,7,1.5);e.add(I),c.push({light:I,age:1,peak:0})}let m=0;const d=new Gu({color:16771496,transparent:!0,opacity:0,blending:Ia,depthWrite:!1,side:ei}),v=new He(new hn(.55,.85,7,20,1,!0).translate(0,3.5,0),d);v.visible=!1,e.add(v);const _=new He(new Wu(1,1.25,40).rotateX(-Math.PI/2),d);v.add(_);let E=0;const y=t.quality==="low"?300:700,f=new Float32Array(y*3);for(let C=0;C<y;C+=1)f[C*3]=(Math.random()-.5)*50,f[C*3+1]=Math.random()*14,f[C*3+2]=(Math.random()-.5)*50;const p=new an;p.setAttribute("position",new kn(f,3));const g=new Hu({map:i,color:15660799,size:.35,transparent:!0,opacity:0,depthWrite:!1}),M=new ah(p,g);M.frustumCulled=!1,M.visible=!1,e.add(M);let w=0;const x=t.quality==="low"?36:90,h=new Float32Array(x*3),S=new Float32Array(x*3);for(let C=0;C<x;C+=1){const I=Math.random()*Math.PI*2,B=3+Math.random()*20;S[C*3]=Math.cos(I)*B,S[C*3+1]=.6+Math.random()*2.2,S[C*3+2]=Math.sin(I)*B-1}h.set(S);const R=new an;R.setAttribute("position",new kn(h,3));const b=new Hu({map:i,color:16771466,size:.32,transparent:!0,opacity:0,depthWrite:!1,blending:Ia}),P=new ah(R,b);P.frustumCulled=!1,P.visible=!1,e.add(P);let D=0,k=0;return{ring:u,ringMaterial:l,flash(C,I,B,N,H){const z=c[m];m=(m+1)%c.length,z.light.position.set(C,I,B),z.light.color.set(N),z.age=0,z.peak=t.reducedMotion?H*.4:H,z.light.intensity=H},beacon(C,I,B,N){v.visible=N,N&&v.position.set(C,B,I)},flurry(C){w=C},dusk(C){D=C},heart(C,I,B){const N=a();N.on=!0,N.material.map=n,N.material.color.set(16743311),N.sprite.position.set(C,I,B),N.vx=(Math.random()-.5)*.2,N.vy=.6,N.vz=(Math.random()-.5)*.2,N.age=0,N.life=2,N.grow=.1,N.sprite.scale.setScalar(.45),N.sprite.visible=!0},splash(C,I,B,N,H){for(let z=0;z<H;z+=1){const O=a();O.on=!0,O.material.map=i,O.material.color.set(N),O.sprite.position.set(C,I,B);const V=Math.random()*Math.PI*2,te=.5+Math.random()*1.5;O.vx=Math.cos(V)*te,O.vz=Math.sin(V)*te,O.vy=1+Math.random()*2,O.age=0,O.life=.6+Math.random()*.5,O.grow=.6,O.sprite.scale.setScalar(.25+Math.random()*.2),O.sprite.visible=!0}},update(C){for(const I of c)I.age>=1||(I.age=Math.min(1,I.age+C*1.8),I.light.intensity=I.peak*(1-I.age)*(1-I.age));if(E+=C,d.opacity=.16+Math.sin(E*3.2)*.07,_.scale.setScalar(1+E%1.2*.5),g.opacity=Math.min(.9,w*.9),M.visible=w>.01,M.visible){for(let I=0;I<y;I+=1)f[I*3]+=C*(3.5+Math.sin(I)*1.2)*w,f[I*3+1]-=C*(1.2+I%5*.2),f[I*3+2]+=C*Math.sin(E+I)*.6,f[I*3+1]<-1&&(f[I*3+1]+=14),f[I*3]>25&&(f[I*3]-=50);p.attributes.position.needsUpdate=!0}if(k+=C,P.visible=D>.02,P.visible){const I=t.reducedMotion?1:.65+Math.sin(k*2.3)*.35;b.opacity=D*I;const B=t.reducedMotion?.3:1;for(let N=0;N<x;N+=1){const H=k*B+N*1.7;h[N*3]=S[N*3]+Math.sin(H*.37)*1.6,h[N*3+1]=S[N*3+1]+Math.sin(H*.61)*.5,h[N*3+2]=S[N*3+2]+Math.cos(H*.29)*1.6}R.attributes.position.needsUpdate=!0}for(const I of r){if(!I.on)continue;if(I.age+=C,I.age>=I.life){I.on=!1,I.sprite.visible=!1;continue}I.sprite.position.x+=I.vx*C,I.sprite.position.y+=I.vy*C,I.sprite.position.z+=I.vz*C,I.grow>.3&&(I.vy-=3*C);const B=I.sprite.scale.x+I.grow*C;I.sprite.scale.setScalar(B);const N=I.age/I.life;I.material.opacity=N<.15?N/.15:1-(N-.15)/.85}},reset(){for(const C of r)C.on=!1,C.sprite.visible=!1;for(const C of c)C.age=1,C.light.intensity=0;w=0,v.visible=!1}}}function g2(t){const e=new rn,n=new rn;e.add(n);const i=new ct({color:4153231,roughness:.8}),r=new ct({color:14856266,roughness:.7}),s=new ct({color:15780256,roughness:.7}),o=new ct({color:15257482,roughness:.9}),a=new ct({color:2762274,roughness:.6}),l=new ct({map:mx(t),color:15323274,roughness:.7}),u=new He(new hn(.28,.42,.85,12),i);u.position.y=.85;const c=new He(new hn(.33,.35,.12,12),r);c.position.y=.78;const m=new He(new Qt(.25,16,12),s);m.position.y=1.5;const d=new Qt(.03,6,4);for(const I of[-1,1]){const B=new He(d,a);B.position.set(I*.09,1.53,.22),n.add(B)}const v=new He(new Lr(.62,.28,18,1,!0),o);v.position.y=1.78;const _=new He(new Mo(.62,18).rotateX(Math.PI/2),o);_.position.y=1.64;for(const I of[u,c,m,v,_])I.castShadow=!0,n.add(I);const E=new hn(.08,.07,.55,8).translate(0,-.27,0),y=new hn(.1,.09,.45,8).translate(0,-.22,0),f=[],p=[];for(const I of[-1,1]){const B=new rn;B.position.set(I*.34,1.2,0);const N=new He(E,i);N.castShadow=!0,B.add(N);const H=new He(new Qt(.07,8,6),s);H.position.y=-.56,B.add(H),n.add(B),f.push(B);const z=new rn;z.position.set(I*.14,.45,0);const O=new He(y,a);O.castShadow=!0,z.add(O),n.add(z),p.push(z)}const g=new rn,M=new He(new hn(.03,.03,1.7,6),l);M.position.y=-.3,g.add(M);const w=new rn;w.position.y=-1.15;for(let I=-4;I<=4;I+=1){const B=new He(new ri(.025,.4,.02),l);B.position.set(I*.045,-.15,0),B.rotation.z=I*.09,w.add(B)}const x=new He(new ri(.45,.05,.05),l);w.add(x),g.add(w),g.position.set(0,-.5,.1),g.rotation.x=.9,f[1].add(g);const h=new He(new hn(.3,.22,.42,12,1,!0),o);h.position.set(0,1.05,-.42),h.rotation.x=-.15,h.castShadow=!0,n.add(h);const S=new ct({color:16764730,roughness:.55}),R=new ct({color:6972512,emissive:16734746,emissiveIntensity:.9,roughness:.8}),b=[];for(let I=0;I<4;I+=1){const B=new He(new Qt(.15,10,8),S);B.position.set(I<3?(I-1)*.14:0,I<3?1.3+(I===1?.08:0):1.5,I<3?-.42:-.46),B.visible=!1,B.castShadow=!0,n.add(B),b.push(B)}let P=0,D=0;return{group:e,pose:(I,B,N,H)=>{P+=I*(4+B*7)*(B>.05?1:0);const z=Math.sin(P)*.7*B;if(p[0].rotation.x=z,p[1].rotation.x=-z,f[0].rotation.x=-z*.8,n.position.y=Math.abs(Math.sin(P))*.07*B+Math.sin(H*2)*.01,D+=N?I:-D,N){const O=Math.sin(D*9);f[1].rotation.x=-.9+O*.5,f[1].rotation.z=Math.cos(D*4.5)*.35,n.rotation.y=Math.sin(D*4.5)*.25}else f[1].rotation.x=z*.6-.15,f[1].rotation.z=0,n.rotation.y*=.8},showBasket:I=>{b.forEach((B,N)=>{const H=I[N];B.visible=H!==void 0,H==="stone"?(B.material=R,B.scale.set(1.1,.7,1)):(B.material=S,B.scale.set(1,1,1))})}}}function v2(t,e,n){const i=t.quality==="low"?180:260,r=new ss(new Ro(.42,.42),new ct({map:u2(t),alphaTest:.5,side:ei,roughness:.8}),i);r.castShadow=!0,r.frustumCulled=!1;const s=[14241838,15235119,12728874,15769658,12075818].map(E=>new Ge(E)),o=[];for(let E=0;E<i;E+=1)o.push({state:0,x:0,y:-50,z:0,vx:0,vy:0,vz:0,spin:0,tilt:0,turn:0,pool:-1,age:0}),r.setColorAt(E,s[E%s.length]);e.add(r);const a=n.pools.map(()=>0);let l=0;const u=new Rt,c=new hr,m=new Ii,d=new Y,v=new Y,_=()=>{l=0;for(let E=0;E<a.length;E+=1)a[E]=0;for(const E of o)E.state===2?l+=1:E.state===3&&(a[E.pool]+=1)};return{ground:()=>l,inPool:E=>a[E],spawn(E){for(let y=0;y<E;y+=1){const f=o.find(g=>g.state===0);if(!f)return;const p=Math.random()*Math.PI*2;if(f.state=1,Math.random()<.45){const g=n.maples[Math.floor(Math.random()*n.maples.length)],M=Math.random()*2.2;f.x=g.x+Math.cos(p)*M,f.z=g.z+Math.sin(p)*M,f.y=n.height(f.x,f.z)+3+Math.random()*1.6}else{const g=Math.sqrt(Math.random())*15;f.x=Math.cos(p)*g,f.z=Math.sin(p)*g,f.y=n.height(f.x,f.z)+5+Math.random()*3}f.vx=0,f.vz=0,f.vy=-(.5+Math.random()*.4),f.spin=Math.random()*6,f.turn=1+Math.random()*3,f.tilt=Math.random()*6,f.age=0}},rake(E,y,f){let p=0;for(const g of o){if(g.state!==2&&g.state!==3&&g.state!==1||g.state===1&&g.y-n.height(g.x,g.z)>1.2)continue;const M=g.x-E,w=g.z-y;if(M*M+w*w>f*f)continue;g.state=4,g.age=0;const x=Math.hypot(M,w)||1;g.vx=M/x*1.5+(Math.random()-.5),g.vz=w/x*1.5+(Math.random()-.5),g.vy=2+Math.random()*1.5,p+=1}return p>0&&_(),p},reset(){for(const E of o)E.state=0,E.y=-50;_()},update(E,y,f){let p=!1;o.forEach((g,M)=>{if(g.state===1){g.age+=E,g.x+=(Math.sin(g.age*g.turn+g.spin)*.8+f)*E,g.z+=Math.cos(g.age*g.turn*.7+g.spin)*.6*E,g.y+=g.vy*E,g.tilt+=E*g.turn;const w=Math.hypot(g.x,g.z);w>n.bounds&&(g.x*=n.bounds/w,g.z*=n.bounds/w);let x=-1;n.pools.forEach((S,R)=>{Math.hypot(g.x-S.x,g.z-S.z)<S.r-.1&&(x=R)});const h=x>=0?n.waterLevel+.03:n.height(g.x,g.z)+.04;g.y<=h&&(g.y=h,g.state=x>=0?3:2,g.pool=x,g.tilt=0,g.age=-(45+Math.random()*30),p=!0)}else if(g.state===2)g.age+=E,g.age>=0&&(g.state=4,g.age=.2,g.vx=f*2+Math.random(),g.vz=(Math.random()-.5)*2,g.vy=1.5,p=!0);else if(g.state===3){const w=n.pools[g.pool],x=g.x-w.x,h=g.z-w.z,S=Math.hypot(x,h)||1,R=S<w.r-.5?.12:0;g.x+=(-h*.03+x/S*R)*E,g.z+=(h===0&&x===0?0:x*.03+h/S*R)*E,g.spin+=E*.2,g.y=n.waterLevel+.03+Math.sin(y*1.5+M)*.015}else g.state===4&&(g.age+=E,g.x+=g.vx*E,g.y+=g.vy*E,g.z+=g.vz*E,g.vy-=6*E,g.spin+=E*8,g.age>.7&&(g.state=0,g.y=-50));if(g.state===0)u.makeScale(0,0,0);else{const w=g.state===2||g.state===3;m.set(w?-Math.PI/2:g.tilt,g.spin,w?0:Math.sin(g.tilt)*.8),c.setFromEuler(m);const x=g.state===4?Math.max(.01,1-g.age*1.3):1;v.set(x,x,x),d.set(g.x,g.y,g.z),u.compose(d,c,v)}r.setMatrixAt(M,u)}),r.instanceMatrix.needsUpdate=!0,p&&_()}}}const _2=4;function x2(t,e,n){const i=vx(t),r=new ct({map:i,color:10127994,roughness:.95}),s=new ct({color:14708858,roughness:.6,emissive:5246992,emissiveIntensity:.3}),o=new ct({color:1840658,roughness:.4}),a=new ct({color:16764730,roughness:.5,emissive:4204544,emissiveIntensity:.4}),l=new Qt(.32,14,10),u=new Qt(.22,14,10),c=new Qt(.15,12,8).scale(1,.95,.5),m=new hn(.06,.05,.36,6).translate(0,-.18,0),d=new Qt(.025,6,4),v=new Qt(.06,6,4),_=new Qt(.13,10,8),E=[];for(let p=0;p<_2;p+=1){const g=new rn,M=new rn;g.add(M);const w=new He(l,r);w.scale.set(1,1.15,.95),w.position.y=.55,w.castShadow=!0,M.add(w);const x=new He(u,r);x.position.set(0,1,.08),x.castShadow=!0,M.add(x);const h=new He(c,s);h.position.set(0,.99,.24),M.add(h);for(const D of[-1,1]){const k=new He(d,o);k.position.set(D*.06,1.03,.31),M.add(k)}const S=new He(v,r);S.position.set(0,.4,-.3),M.add(S);const R=[],b=[];for(const D of[-1,1]){const k=new He(m,r);k.position.set(D*.27,.78,.05),k.castShadow=!0,M.add(k),R.push(k);const C=new He(m,r);C.position.set(D*.15,.35,0),M.add(C),b.push(C)}const P=new He(_,a);P.position.set(0,.68,.32),P.visible=!1,M.add(P),g.scale.setScalar(.9+p*.05),g.visible=!1,e.add(g),E.push({group:g,body:M,arms:R,legs:b,loot:P,mode:"off",x:0,z:0,y:0,heading:0,tx:0,tz:0,pool:-1,timer:0,stolen:0,phase:p,hop:0})}const y=(p,g)=>{const M=n.pools[g],w=p.x-M.x,x=p.z-M.z,h=Math.hypot(w,x)||1;p.tx=M.x+w/h*(M.r+.55),p.tz=M.z+x/h*(M.r+.55)},f=p=>{const M=Math.atan2(p.z,p.x)+(Math.random()-.5)*.6;p.tx=Math.cos(M)*(n.bounds+6),p.tz=Math.sin(M)*(n.bounds+6)};return{active(){let p=0;for(const g of E)(g.mode==="come"||g.mode==="steal")&&(p+=1);return p},spawn(){const p=E.find(M=>M.mode==="off");if(!p)return;const g=-Math.PI/2+(Math.random()-.5)*2.2;p.x=Math.cos(g)*(n.bounds+4),p.z=Math.sin(g)*(n.bounds+4),p.y=n.height(p.x,p.z),p.heading=Math.atan2(-p.x,-p.z),p.mode="come",p.pool=-1,p.stolen=0,p.timer=0,p.hop=0,p.loot.visible=!1,p.group.visible=!0},shoo(p,g,M){const w=[];for(const x of E){if(x.mode!=="come"&&x.mode!=="steal"&&x.mode!=="leave"||Math.hypot(x.x-p,x.z-g)>M)continue;w.push({x:x.x,z:x.z,pool:x.pool,fruit:x.stolen}),x.mode="flee",x.stolen=0,x.loot.visible=!1,x.hop=1;const h=x.x-p,S=x.z-g,R=Math.hypot(h,S)||1;x.tx=x.x+h/R*30,x.tz=x.z+S/R*30,x.timer=4}return w},reset(){for(const p of E)p.mode="off",p.group.visible=!1},markers(p){p.length=0;for(const g of E)(g.mode==="come"||g.mode==="steal")&&p.push({x:g.x,y:g.y+1.6,z:g.z,stealing:g.mode==="steal"})},update(p,g,M,w){for(const x of E){if(x.mode==="off")continue;if(x.phase+=p,x.mode==="come"){if(x.pool<0||x.timer<=0){const D=w.fruitiest();D>=0?(x.pool=D,y(x,D)):x.pool<0&&(x.pool=Math.floor(Math.random()*n.pools.length),y(x,x.pool)),x.timer=3}x.timer-=p}let h=x.mode==="flee"?6.5:x.mode==="leave"?2.2:2.6,S=!1;if(x.mode==="steal"){if(h=0,x.timer-=p,x.timer<=0)if(x.stolen<2&&w.steal(x.pool))x.stolen+=1,x.loot.visible=!0,w.stole(x.x,x.y+1,x.z),x.hop=.6,x.timer=M;else if(x.stolen>=2)x.mode="leave",f(x);else{const k=w.fruitiest();k>=0&&k!==x.pool?(x.mode="come",x.pool=k,y(x,k),x.timer=3):x.timer=M}const D=n.pools[x.pool];x.heading=Math.atan2(D.x-x.x,D.z-x.z)}else{let D=x.tx-x.x,k=x.tz-x.z;const C=Math.hypot(D,k);if(x.mode==="come"&&C<.3)x.mode="steal",x.timer=M*.6;else if((x.mode==="leave"||x.mode==="flee")&&Math.hypot(x.x,x.z)>n.bounds+4){x.mode="off",x.group.visible=!1;continue}else if(C>.01){D/=C,k/=C;for(const N of n.obstacles){const H=x.x-N.x,z=x.z-N.z,O=Math.hypot(H,z);if(!(x.pool>=0&&Math.abs(N.x-n.pools[x.pool].x)<.01&&Math.abs(N.z-n.pools[x.pool].z)<.01&&x.mode==="come")&&O<N.r+.9&&O>.001){const te=(N.r+.9-O)/.9;D+=H/O*te*1.6,k+=z/O*te*1.6}}let B=Math.atan2(D,k)-x.heading;for(;B>Math.PI;)B-=Math.PI*2;for(;B<-Math.PI;)B+=Math.PI*2;x.heading+=B*Math.min(1,p*7),x.x+=Math.sin(x.heading)*h*p,x.z+=Math.cos(x.heading)*h*p,S=!0}}x.hop=Math.max(0,x.hop-p*2.2);const R=Math.max(n.height(x.x,x.z),n.waterLevel),b=S?Math.abs(Math.sin(x.phase*(x.mode==="flee"?14:9)))*.22:0;x.y=R+b+Math.sin(x.hop*Math.PI)*.45,x.group.position.set(x.x,x.y,x.z),x.group.rotation.y=x.heading;const P=S?Math.sin(x.phase*12)*.9:0;x.legs[0].rotation.x=P,x.legs[1].rotation.x=-P,x.mode==="steal"?(x.body.rotation.x=.25,x.arms[0].rotation.x=-1.2+Math.sin(g*5+x.phase)*.4,x.arms[1].rotation.x=-1.2-Math.sin(g*5+x.phase)*.4):(x.body.rotation.x=x.mode==="flee"?.45:.2,x.arms[0].rotation.x=x.mode==="flee"?-2.6:-P,x.arms[1].rotation.x=x.mode==="flee"?-2.6:P)}}}}const Ep=[],y2=t=>{for(const e of Ep)if(t.x<e.x+e.w+4&&t.x+t.w+4>e.x&&t.y<e.y+e.h+4&&t.y+t.h+4>e.y)return!0;return!1};function V0(t,e,n){const i=t.y;for(let r=1;r<=8&&y2(t);r+=1){const s=Math.ceil(r/2)*(t.h+6)*(r%2===1?1:-1);t.y=Math.max(e,Math.min(n-t.h,i+s))}return Ep.push({x:t.x,y:t.y,w:t.w,h:t.h}),t}const ji=new Y,M2="600 12px system-ui, -apple-system, Segoe UI, sans-serif",S2="600 16px system-ui, -apple-system, Segoe UI, sans-serif";function E2(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function qo(t,e,n,i,r,s){t.beginPath(),t.moveTo(e+s,n),t.arcTo(e+i,n,e+i,n+r,s),t.arcTo(e+i,n+r,e,n+r,s),t.arcTo(e,n+r,e,n,s),t.arcTo(e,n,e+i,n,s),t.closePath()}function w2(t,e,n){const i=t.getContext("2d");if(!i)return;i.clearRect(0,0,t.width,t.height);const r=e.free,s=e.shape==="upright"?8:12,o={l:r.left+s,t:r.top+s,r:r.right-s,b:r.bottom-s};if(!(o.r-o.l<60||o.b-o.t<40)){if(i.save(),i.beginPath(),i.rect(o.l,o.t,o.r-o.l,o.b-o.t),i.clip(),Ep.length=0,n.photo<0){i.font=M2,i.textBaseline="middle";const a=e.shape==="upright"?96:120,l=30,u=6;for(const c of n.pools){if(ji.set(c.x,c.y,c.z).project(n.camera),ji.z>1||ji.z<-1)continue;let m=(ji.x*.5+.5)*e.width-a/2,d=(-ji.y*.5+.5)*e.height-l;m=Math.max(o.l,Math.min(o.r-a,m)),d=Math.max(o.t+16,Math.min(o.b-l,d)),d=V0({x:m,y:d,w:a,h:l},o.t+16,o.b).y;const v=c.warmth<.3;i.globalAlpha=c.near?1:.82,i.fillStyle="rgba(30,36,44,0.72)",qo(i,m,d,a,l,8),i.fill(),i.fillStyle="rgba(255,255,255,0.18)",qo(i,m+8,d+7,a-16,5,2.5),i.fill(),i.fillStyle=v?"#8cc4ff":"#ffab5c",qo(i,m+8,d+7,Math.max(5,(a-16)*c.warmth),5,2.5),i.fill();for(let _=0;_<u;_+=1)i.fillStyle=_<c.fruit?"#ffd23f":"rgba(255,255,255,0.2)",i.beginPath(),i.arc(m+12+_*9,d+21,3,0,Math.PI*2),i.fill();c.leaves>0&&(i.fillStyle="#ffb08f",i.textAlign="right",e.shape==="upright"?(i.fillText(String(c.leaves),m+a-8,d+21),i.beginPath(),i.ellipse(m+a-24,d+21,5,2.6,-.6,0,Math.PI*2),i.fill()):i.fillText(`${c.leaves} ${c.leaves===1?"leaf":"leaves"}`,m+a-8,d+21)),v&&(i.fillStyle="#d8ecff",i.textAlign="center",i.fillText("Cold",m+a/2,d-8))}i.globalAlpha=1;for(const c of n.monkeys){ji.set(c.x,c.y,c.z).project(n.camera);const m=ji.z>1,d=c.stealing?"Monkey stealing yuzu":"Monkey",v=i.measureText(d).width+20;let _=(ji.x*.5+.5)*e.width-v/2,E=(-ji.y*.5+.5)*e.height-26;m&&(_=e.width-_-v,E=o.b-26),_=Math.max(o.l,Math.min(o.r-v,_)),E=Math.max(o.t,Math.min(o.b-24,E)),E=V0({x:_,y:E,w:v,h:24},o.t,o.b).y,i.fillStyle=c.stealing?"rgba(150,40,36,0.9)":"rgba(30,36,44,0.8)",qo(i,_,E,v,24,12),i.fill(),i.strokeStyle="#ff9a8a",i.lineWidth=1.5,i.stroke(),i.fillStyle="#fff4ec",i.textAlign="center",i.fillText(d,_+v/2,E+12)}if(n.frost>.01){const c=o.r-o.l,m=o.b-o.t,d=i.createRadialGradient(o.l+c/2,o.t+m/2,Math.min(c,m)*.35,o.l+c/2,o.t+m/2,Math.max(c,m)*.75);d.addColorStop(0,"rgba(200,230,255,0)"),d.addColorStop(1,`rgba(200,230,255,${.4*n.frost})`),i.fillStyle=d,i.fillRect(o.l,o.t,c,m)}}else{const a=Math.min(1,n.photo*2),l=10+14*a;if(i.strokeStyle=`rgba(250,244,228,${.9*a})`,i.lineWidth=l,i.strokeRect(o.l+l/2,o.t+l/2,o.r-o.l-l,o.b-o.t-l),a>=1){i.font=S2,i.textBaseline="middle",i.textAlign="center";const c=i.measureText(n.caption).width+24<=o.r-o.l?n.caption:n.caption.replace("Capybara Springs at dusk: ",""),m=i.measureText(c).width+24,d=(o.l+o.r)/2,v=o.b-l-22;i.fillStyle="rgba(250,244,228,0.94)",qo(i,d-m/2,v-16,m,32,6),i.fill(),i.fillStyle="#2a2622",i.fillText(c,d,v)}!n.reducedMotion&&n.photo>.45&&n.photo<.8&&(i.fillStyle=`rgba(255,255,255,${Math.max(0,.85-(n.photo-.45)*2.6)})`,i.fillRect(o.l,o.t,o.r-o.l,o.b-o.t))}i.restore()}}const os=6,T2=48,W0=5,A2=.4,R2=6.5,b2=4.5;function C2(t,e,n){const i=Math.random,r=n.pools.map(()=>({warmth:.8,fruit:0,leaves:0,guests:0})),s=new ss(new Qt(.2,14,10),new ct({map:f2(t),roughness:.5,emissive:3810304,emissiveIntensity:.25}),n.pools.length*os);s.castShadow=!0,e.add(s);const o=[];for(let h=0;h<n.pools.length*os;h+=1)o.push({a:i()*Math.PI*2,d:.25+i()*.55,s:.05+i()*.08});const a=px(t),l=new Qt(.3,12,8).scale(1.1,.55,.9),u=n.pools.map(h=>{const S=new ct({map:a,color:7235682,emissive:16734746,emissiveIntensity:0,roughness:.85}),R=[],b=n.height(h.cairnX,h.cairnZ);for(let P=0;P<W0;P+=1){const D=new He(l,S),k=1-P*.12;D.scale.set(k,k,k),D.position.set(h.cairnX+(i()-.5)*.06,b+.12+P*.3*k,h.cairnZ+(i()-.5)*.06),D.rotation.y=i()*3,D.castShadow=!0,e.add(D),R.push(D)}return{stones:R,material:S}}),c=gx(t),m=t.quality==="low"?24:T2,d=n.pools.map(h=>{const S=new an,R=new Float32Array(m*3),b=[];for(let k=0;k<m;k+=1){const C=i()*Math.PI*2,I=Math.sqrt(i())*h.r*.9;R[k*3]=h.x+Math.cos(C)*I,R[k*3+1]=n.waterLevel+i()*2.5,R[k*3+2]=h.z+Math.sin(C)*I,b.push(i())}S.setAttribute("position",new kn(R,3));const P=new Hu({map:c,size:1.6,color:16777215,transparent:!0,opacity:.3,depthWrite:!1,sizeAttenuation:!0}),D=new ah(S,P);return D.frustumCulled=!1,e.add(D),{arr:R,geo:S,material:P,life:b,pool:h}}),v=n.hearth.stones.map(()=>1),_=n.yuzu.map(()=>3),E=n.yuzu.map(()=>0),y=new Ge(7315378),f=new Ge(9429199),p=new Rt,g=new Y,M=new hr,w=new Y(1,1,1);return{pools:r,comfort:h=>{const S=r[h],R=Math.max(0,S.guests-4)*.06;return Math.max(0,Math.min(1,.5*S.warmth+.3*Math.min(S.fruit,2)/2+.2*(1-Math.min(S.leaves,8)/8)-R))},addFruit(h){r[h].fruit=Math.min(os,r[h].fruit+1)},addStone(h,S){r[h].warmth=Math.min(1,r[h].warmth+A2*(S?1.5:1))},chill(h,S){r[h].warmth=Math.max(0,r[h].warmth-S*(r[h].warmth>=.8?.5:1))},eatFruit(h){return r[h].fruit<=0?!1:(r[h].fruit-=1,!0)},readyStones(){return v.filter(h=>h>=1).length},takeStone(){const h=v.findIndex(S=>S>=1);return h<0?!1:(v[h]=0,!0)},treeFruit(h){return _[h]},pickFruit(h){return _[h]<=0?!1:(_[h]-=1,!0)},reset(h){for(const S of r)S.warmth=h,S.fruit=0,S.leaves=0,S.guests=0;for(let S=0;S<v.length;S+=1)v[S]=1;for(let S=0;S<_.length;S+=1)_[S]=3,E[S]=0},update(h,S,R,b){r.forEach((P,D)=>{P.warmth=Math.max(0,P.warmth-h*(R+P.guests*6e-4));const k=n.pools[D];k.waterMaterial.color.copy(y).lerp(f,P.warmth),k.waterMaterial.emissiveIntensity=.15+P.warmth*.45;const C=u[D],I=Math.ceil(P.warmth*W0-.01);C.stones.forEach((B,N)=>{B.visible=N<I}),C.material.emissiveIntensity=.2+P.warmth*1.1+Math.sin(S*3+D)*.08;for(let B=0;B<os;B+=1){const N=D*os+B,H=o[N];if(B<P.fruit){H.a+=h*H.s;const z=H.d*k.r;g.set(k.x+Math.cos(H.a)*z,n.waterLevel+.06+Math.sin(S*1.7+N)*.03,k.z+Math.sin(H.a)*z),p.compose(g,M,w)}else p.makeScale(0,0,0);s.setMatrixAt(N,p)}}),s.instanceMatrix.needsUpdate=!0;for(const P of d){const D=r[n.pools.indexOf(P.pool)].warmth;P.material.opacity=.05+D*.32,P.material.size=1.1+D*1;for(let k=0;k<P.life.length;k+=1){if(P.life[k]+=h*(.18+D*.12),P.life[k]>=1){P.life[k]-=1;const C=Math.random()*Math.PI*2,I=Math.sqrt(Math.random())*P.pool.r*.9;P.arr[k*3]=P.pool.x+Math.cos(C)*I,P.arr[k*3+2]=P.pool.z+Math.sin(C)*I}P.arr[k*3]+=Math.sin(S*.7+k)*h*.15+h*.12,P.arr[k*3+1]=n.waterLevel+P.life[k]*2.8}P.geo.attributes.position.needsUpdate=!0}n.hearth.stones.forEach((P,D)=>{v[D]<1&&(v[D]=Math.min(1,v[D]+h*b/b2)),P.visible=v[D]>.15;const k=P.material;k instanceof ct&&(k.emissiveIntensity=v[D]>=1?1+Math.sin(S*4+D)*.2:v[D]*.4)}),n.yuzu.forEach((P,D)=>{_[D]<P.fruits.length&&(E[D]+=h,E[D]>=R2&&(E[D]=0,_[D]+=1)),P.fruits.forEach((k,C)=>{k.visible=C<_[D]})})}}}function P2(t,e=!1){const n=t[0].index!==null,i=new Set(Object.keys(t[0].attributes)),r=new Set(Object.keys(t[0].morphAttributes)),s={},o={},a=t[0].morphTargetsRelative,l=new an;l.morphTargetsRelative=a;let u=0;for(let c=0;c<t.length;++c){const m=t[c];let d=0,v=0;if(n!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const _ in m.attributes){if(!i.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+_+'" attribute exists among all geometries, or in none of them.'),null;s[_]===void 0&&(s[_]=[]),s[_].push(m.attributes[_]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const _ in m.morphAttributes){if(!r.has(_))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[_].length!==t[0].morphAttributes[_].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+_+'" morph attribute.'),null;o[_]===void 0&&(o[_]=[]),o[_].push(m.morphAttributes[_]),v++}if(v!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(e){let _;if(n)_=m.index.count;else if(m.attributes.position!==void 0)_=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(u,_,c),u+=_}}if(n){let c=0;const m=[];for(let d=0;d<t.length;++d){const v=t[d].index;for(let _=0;_<v.count;++_)m.push(v.getX(_)+c);c+=t[d].attributes.position.count}l.setIndex(m)}for(const c in s){const m=X0(s[c]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,m)}for(const c in o){const m=o[c][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let d=0;d<m;++d){const v=[];for(let E=0;E<o[c].length;++E)v.push(o[c][E][d]);const _=X0(v);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(_)}}}return l}function X0(t){let e,n,i,r=-1,s=0;for(let u=0;u<t.length;++u){const c=t[u];if(e===void 0&&(e=c.array.constructor),e!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(n===void 0&&(n=c.itemSize),n!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=c.normalized),i!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=c.gpuType),r!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=c.count*n}const o=new e(s),a=new kn(o,n,i);let l=0;for(let u=0;u<t.length;++u){const c=t[u];if(c.isInterleavedBufferAttribute){const m=l/n;for(let d=0,v=c.count;d<v;d++)for(let _=0;_<n;_++){const E=c.getComponent(d,_);a.setComponent(d+m,_,E)}}else o.set(c.array,l);l+=c.count*n}return r!==void 0&&(a.gpuType=r),a}const Y0=-.12,xf=23,dh=[{name:"Upper pool",x:0,z:-8,r:4.3,cairn:.6},{name:"Maple pool",x:-10.5,z:2.5,r:3.5,cairn:2.3},{name:"Stone pool",x:10,z:3.5,r:3.7,cairn:.9}],cs=(t,e,n)=>{const i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)};function Si(t,e){const n=Math.hypot(t,e);let i=.35*Math.sin(t*.21+1.3)*Math.cos(e*.17)+.22*Math.sin(t*.07+e*.11);i+=cs(-2,-22,e)*1.2*cs(26,12,n);let r=0;for(const s of dh){const o=Math.hypot(t-s.x,e-s.z),a=cs(s.r+.6,s.r+4,o);i*=a,o<s.r&&(r=Math.min(r,-.25-.85*(1-o/s.r*(o/s.r))))}if(n>25){const s=n-25,o=Math.atan2(e,t),a=.6+.4*Math.sin(o*5+.7)*Math.cos(o*3-1.1)+.15*Math.sin(o*17);i+=s*s*.014*a+s*.25,i+=Math.sin(t*.13)*Math.cos(e*.11)*Math.min(s,30)*.12}return i+r}const Fl=[{t:0,elev:.95,az:.9,sun:16773596,sunI:2.6,zenith:5214168,horizon:13624818,fog:13229284,hemi:12375797,hemiI:1},{t:.55,elev:.62,az:.2,sun:16771528,sunI:2.5,zenith:5935058,horizon:14674154,fog:13884636,hemi:13031146,hemiI:.95},{t:.82,elev:.26,az:-.35,sun:16760698,sunI:2.1,zenith:6981320,horizon:16765082,fog:15781286,hemi:15255976,hemiI:.8},{t:1,elev:.05,az:-.6,sun:16746330,sunI:1.25,zenith:3424638,horizon:16751740,fog:12161174,hemi:10260400,hemiI:.55}];function L2(t,e){const n=ys(7),i=t.quality,r=px(t),s=mx(t),o={uZenith:{value:new Ge(5214168)},uHorizon:{value:new Ge(13624818)},uSunDir:{value:new Y(0,1,0)},uSunColor:{value:new Ge(16777215)}},a=new He(new Qt(420,32,16),new Vr({uniforms:o,side:On,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:["uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunColor; varying vec3 vDir;","void main(){","  float h = clamp(vDir.y, -0.2, 1.0);","  vec3 col = mix(uHorizon, uZenith, pow(max(h, 0.0), 0.55));","  float s = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);","  col += uSunColor * (pow(s, 600.0) * 2.5 + pow(s, 12.0) * 0.35);","  gl_FragColor = vec4(col, 1.0);","  #include <colorspace_fragment>","}"].join(`
`)}));a.renderOrder=-1,e.add(a),e.fog=new zu(13229284,40,210),e.background=new Ge(13229284);const l=new j_(12375797,6122302,1);e.add(l);const u=new uh(16773596,2.6);u.castShadow=!0;const c=i==="high"?2048:i==="medium"?1536:1024;u.shadow.mapSize.set(c,c),u.shadow.camera.left=-30,u.shadow.camera.right=30,u.shadow.camera.top=30,u.shadow.camera.bottom=-30,u.shadow.camera.near=1,u.shadow.camera.far=140,u.shadow.bias=-5e-4,u.shadow.normalBias=.04,e.add(u),e.add(u.target);const m=240,d=i==="low"?150:220,v=new Ro(m,m,d,d).rotateX(-Math.PI/2),_=v.attributes.position,E=new Float32Array(_.count*3),y=new Ge,f=new Ge(10465388),p=new Ge(12957562),g=new Ge(9340024),M=new Ge(16054010),w=new Ge(10471872);for(let re=0;re<_.count;re+=1){const ge=_.getX(re),we=_.getZ(re),Re=Si(ge,we);_.setY(re,Re);const Ue=.5+.5*Math.sin(ge*.5+Math.cos(we*.4)*2);y.copy(f).lerp(p,Ue*.55),Re>4&&y.lerp(g,cs(4,14,Re)),Re>26&&y.lerp(M,cs(26,36,Re+Math.sin(ge*.3)*3)),Re<-.2&&y.lerp(w,cs(-.2,-.5,Re)),E[re*3]=y.r,E[re*3+1]=y.g,E[re*3+2]=y.b}v.setAttribute("color",new kn(E,3)),v.computeVertexNormals();const x=new He(v,new ct({map:l2(t),vertexColors:!0,roughness:.95}));x.receiveShadow=!0,e.add(x);const h=[],S=new yp(1,1);{const re=S.attributes.position,ge=ys(3);for(let we=0;we<re.count;we+=1){const Re=.85+ge()*.3;re.setXYZ(we,re.getX(we)*Re,re.getY(we)*Re*.8,re.getZ(we)*Re)}S.computeVertexNormals()}const R=new ct({map:r,roughness:.9,color:14209220,flatShading:!0}),b=[],P=new Rt,D=new hr,k=new Ii,C=(re,ge,we,Re)=>{k.set(n()*.4,n()*Math.PI*2,n()*.4),D.setFromEuler(k),P.compose(new Y(re,Si(re,ge)+we*Re*.25,ge),D,new Y(we,we*Re,we*(.8+n()*.4))),b.push(P.clone())},I=[];for(const re of dh){const ge=Math.round(re.r*5.5);for(let Ue=0;Ue<ge;Ue+=1){const Qe=Ue/ge*Math.PI*2+n()*.1,rt=re.r+.15+n()*.25;C(re.x+Math.cos(Qe)*rt,re.z+Math.sin(Qe)*rt,.45+n()*.35,.7+n()*.4)}for(let Ue=0;Ue<3;Ue+=1){const Qe=re.cairn+.9+Ue*.45;C(re.x+Math.cos(Qe)*(re.r+1.2),re.z+Math.sin(Qe)*(re.r+1.2),.9+n()*.5,1.1)}const we=new ct({color:8376520,roughness:.08,metalness:.05,transparent:!0,opacity:.86,emissive:1722952,emissiveIntensity:.4}),Re=new He(new Mo(re.r+.1,48).rotateX(-Math.PI/2),we);Re.position.set(re.x,Y0,re.z),Re.receiveShadow=!0,e.add(Re),I.push({name:re.name,x:re.x,z:re.z,r:re.r,water:Re,waterMaterial:we,cairnX:re.x+Math.cos(re.cairn)*(re.r+.95),cairnZ:re.z+Math.sin(re.cairn)*(re.r+.95)}),h.push({x:re.x,z:re.z,r:re.r+.35})}const B=I.map((re,ge)=>ge*.3);for(let re=0;re<46;re+=1){const ge=n()*Math.PI*2,we=22+n()*16;C(Math.cos(ge)*we,Math.sin(ge)*we,.8+n()*1.8,.8+n()*.5)}const N=0,H=9.5;for(let re=0;re<10;re+=1){const ge=re/10*Math.PI*2;C(N+Math.cos(ge)*1.35,H+Math.sin(ge)*1.35,.38,.8)}h.push({x:N,z:H,r:1.5});const z=Si(N,H),O=new He(new Mo(1.15,24).rotateX(-Math.PI/2),new ct({color:3807760,emissive:16738858,emissiveIntensity:1.4,roughness:1}));O.position.set(N,z+.12,H),e.add(O);const V=new lh(16747082,6,9,1.6);V.position.set(N,z+1.1,H),e.add(V);const te=new Qt(.28,12,8).scale(1,.62,.85),ve=[];for(let re=0;re<4;re+=1){const ge=re/4*Math.PI*2+.4,we=new He(te,new ct({map:r,color:6972512,emissive:16734746,emissiveIntensity:.8,roughness:.8}));we.position.set(N+Math.cos(ge)*.55,z+.25,H+Math.sin(ge)*.55),we.castShadow=!0,e.add(we),ve.push(we)}const K=new ss(S,R,b.length);b.forEach((re,ge)=>K.setMatrixAt(ge,re)),K.castShadow=!0,K.receiveShadow=!0,e.add(K);const de=new ct({map:s,color:9071189,roughness:.9}),pe=new Vu(1,1),he=[14241838,15235119,12728874,15769658].map(re=>new ct({color:re,roughness:.85,flatShading:!0})),Ne=new ct({color:7313994,roughness:.85,flatShading:!0}),pt=new ct({color:8826197,roughness:.85,flatShading:!0}),Ve=new ct({color:16764730,roughness:.55,emissive:4205056,emissiveIntensity:.3}),at=new Qt(.2,12,8),qe=[],Be=(re,ge,we,Re)=>{const Ue=new rn,Qe=Si(re,ge);Ue.position.set(re,Qe,ge);const rt=2.2*we,st=new He(new hn(.16*we,.3*we,rt,7),de);st.position.y=rt/2,st.rotation.z=(n()-.5)*.15,st.castShadow=!0,Ue.add(st);const Kt=5;for(let ot=0;ot<Kt;ot+=1){const Gn=ot/Kt*Math.PI*2+n(),gi=ot===0?0:.9*we,Hn=new He(pe,Re[Math.floor(n()*Re.length)]),je=(ot===0?1.45:.95+n()*.35)*we;Hn.scale.set(je,je*.85,je),Hn.position.set(Math.cos(Gn)*gi,rt+(ot===0?.6:.1+n()*.5)*we,Math.sin(Gn)*gi),Hn.castShadow=!0,Hn.receiveShadow=!0,Ue.add(Hn),qe.push({mesh:Hn,x:Hn.position.x,z:Hn.position.z,phase:re*.3+ge*.2+ot})}return e.add(Ue),h.push({x:re,z:ge,r:.45*we}),Ue},Ct=[],Tt=[[-15,-9,1.25],[13,-13,1.3],[-18,9,1.1],[17,12,1.15],[-5,-16,1],[6,-17,1.05],[-13,15,1]];for(const[re,ge,we]of Tt)Be(re,ge,we,he),Ct.push({x:re,z:ge,r:3.6*we});const nt=[],vt=[[-15,-2],[16,-4],[-7,15],[8,14]];for(const[re,ge]of vt){const we=Be(re,ge,.85,[Ne,pt]),Re=[];for(let Ue=0;Ue<5;Ue+=1){const Qe=Ue/5*Math.PI*2+.3,rt=new He(at,Ve);rt.position.set(Math.cos(Qe)*1.1,1.9+Ue%2*.5,Math.sin(Qe)*1.1),rt.castShadow=!0,we.add(rt),Re.push(rt)}nt.push({x:re,z:ge,fruits:Re})}const $t=i==="low"?140:i==="medium"?240:340,Ye=new Lr(1,3,7).translate(0,1.5,0),It=new ss(Ye,new ct({color:4153148,roughness:.9,flatShading:!0}),$t*2);let Dt=0;for(let re=0;re<$t;re+=1){const ge=n()*Math.PI*2,we=27+Math.pow(n(),.8)*60,Re=Math.cos(ge)*we,Ue=Math.sin(ge)*we,Qe=Si(Re,Ue);if(Qe>30)continue;const rt=1.2+n()*1.6;for(let st=0;st<2;st+=1)P.compose(new Y(Re,Qe+st*rt*1.3-.3,Ue),D.identity(),new Y(rt*(1-st*.3),rt*(1-st*.15),rt*(1-st*.3))),It.setMatrixAt(Dt,P),Dt+=1}It.count=Dt,It.castShadow=!0,e.add(It);const Ut=i==="low"?300:i==="medium"?700:1200,X=new ss(new Lr(.08,.5,4).translate(0,.25,0),new ct({color:9413466,roughness:1}),Ut);let Mt=0;for(let re=0;re<Ut;re+=1){const ge=(n()-.5)*50,we=(n()-.5)*50;let Re=!0;for(const Qe of dh)Math.hypot(ge-Qe.x,we-Qe.z)<Qe.r+.8&&(Re=!1);if(!Re||Math.hypot(ge-N,we-H)<2)continue;k.set((n()-.5)*.5,n()*3,(n()-.5)*.5),D.setFromEuler(k);const Ue=.6+n()*.9;P.compose(new Y(ge,Si(ge,we),we),D,new Y(Ue,Ue,Ue)),X.setMatrixAt(Mt,P),Mt+=1}X.count=Mt,X.receiveShadow=!0,e.add(X);const Ze={x:0,z:23},_t=new hn(.55,.6,.16,9),Ee=new ss(_t,new ct({map:r,color:13616822,roughness:.95}),40);let lt=0;const Le=[[0,22,0,12],[0,7,0,-2.5],[-1.5,6,-7,3.5],[1.5,6,7,4]];for(const[re,ge,we,Re]of Le){const Ue=Math.hypot(we-re,Re-ge),Qe=Math.floor(Ue/1.25);for(let rt=0;rt<=Qe&&lt<40;rt+=1){const st=rt/Math.max(1,Qe),Kt=re+(we-re)*st+(n()-.5)*.3,ot=ge+(Re-ge)*st;P.compose(new Y(Kt,Si(Kt,ot)+.03,ot),D.setFromEuler(k.set(0,n()*3,0)),new Y(1,1,.85)),Ee.setMatrixAt(lt,P),lt+=1}}Ee.count=lt,Ee.receiveShadow=!0,e.add(Ee);const $e=new ct({color:12077359,roughness:.7}),L=Si(Ze.x,Ze.z);for(const re of[-1,1]){const ge=new He(new hn(.18,.22,3.6,10),$e);ge.position.set(Ze.x+re*1.7,L+1.8,Ze.z),ge.castShadow=!0,e.add(ge),h.push({x:Ze.x+re*1.7,z:Ze.z,r:.3})}const T=new He(new ri(4.8,.26,.36),new ct({color:3811874,roughness:.8}));T.position.set(Ze.x,L+3.75,Ze.z),T.castShadow=!0,e.add(T);const $=new He(new ri(4,.18,.24),$e);$.position.set(Ze.x,L+3.1,Ze.z),e.add($);const fe=new hn(.07,.07,1.4,6).translate(0,.7,0),ae=new ss(fe,new ct({color:12034911,roughness:.7}),400);let _e=0;for(let re=0;re<Math.PI*2&&_e<400;re+=.0165){const ge=Math.cos(re)*(xf+1.4),we=Math.sin(re)*(xf+1.4);Math.abs(ge-Ze.x)<2.3&&we>0||(P.compose(new Y(ge,Si(ge,we)-.1,we),D.identity(),new Y(1,.8+.3*Math.sin(re*37),1)),ae.setMatrixAt(_e,P),_e+=1)}ae.count=_e,ae.castShadow=!0,e.add(ae);const Se=new ct({map:r,color:13222064,roughness:.9}),ne=new ct({color:16773328,emissive:16756832,emissiveIntensity:0}),se=[];[[-5.5,-4],[5.5,-4],[-6,7],[6,8]].forEach(([re,ge],we)=>{const Re=Si(re,ge),Ue=new rn;Ue.position.set(re,Re,ge);const Qe=new He(new hn(.35,.45,.3,6),Se);Qe.position.y=.15;const rt=new He(new hn(.13,.16,.9,6),Se);rt.position.y=.75;const st=new He(new ri(.5,.45,.5),ne);st.position.y=1.42;const Kt=new He(new Lr(.55,.42,4),Se);Kt.position.y=1.85,Kt.rotation.y=Math.PI/4;for(const ot of[Qe,rt,st,Kt])ot.castShadow=!0,Ue.add(ot);if(e.add(Ue),h.push({x:re,z:ge,r:.45}),we<(i==="low"?2:4)){const ot=new lh(16756832,0,8,1.8);ot.position.set(re,Re+1.45,ge),e.add(ot),se.push(ot)}});const F=new m0({vertexColors:!0,flatShading:!0,fog:!0}),oe=new Ge(6121078),ie=new Ge(8090728),G=new Ge(16054267),q=new Ge;for(let re=0;re<11;re+=1){const ge=re/11*Math.PI*2+.3+n()*.2,we=70+n()*60,Re=new Lr(38+n()*30,we,9,6),Ue=Re.getAttribute("position"),Qe=new Float32Array(Ue.count*3),rt=.55+n()*.15;for(let ot=0;ot<Ue.count;ot+=1){const Gn=Ue.getY(ot),gi=(Gn+we/2)/we;if(gi<.98){const je=1+(n()-.5)*.35*(1.2-gi);Ue.setX(ot,Ue.getX(ot)*je),Ue.setZ(ot,Ue.getZ(ot)*je),Ue.setY(ot,Gn+(n()-.5)*we*.04)}const Hn=gi>rt+(n()-.5)*.12;q.copy(oe).lerp(ie,n()),Hn&&q.copy(G).multiplyScalar(.92+n()*.08),Qe[ot*3]=q.r,Qe[ot*3+1]=q.g,Qe[ot*3+2]=q.b}Re.setAttribute("color",new kn(Qe,3)),Re.computeVertexNormals();const st=new He(Re,F),Kt=150+n()*25;st.position.set(Math.cos(ge)*Kt,we/2-18,Math.sin(ge)*Kt),st.rotation.y=n()*3,e.add(st)}const Q=[],le=i==="low"?6:10;for(let re=0;re<le;re+=1){const ge=re/le*Math.PI*2+n()*.4,we=120+n()*60,Re=Math.cos(ge)*we,Ue=Math.sin(ge)*we,Qe=62+n()*26,rt=4+Math.floor(n()*4);for(let st=0;st<rt;st+=1){const Kt=6+n()*7,ot=new Vu(Kt,1);ot.scale(1.4,.55,1),ot.translate(Re+(st-rt/2)*8+n()*4,Qe+n()*3,Ue+(n()-.5)*8),Q.push(ot)}}const ce=new m0({color:16777215,emissive:16777215,emissiveIntensity:.35,flatShading:!0,fog:!1,transparent:!0,opacity:.92}),ue=P2(Q);for(const re of Q)re.dispose();const be=new He(ue??new an,ce);e.add(be);const Xe=new Ge,U=new Ge,j=(re,ge,we,Re)=>re.copy(Xe.set(ge)).lerp(U.set(we),Re),me=new Ge,De=new Y;let Ke=0,dt=0;const ft=re=>{const ge=Math.max(0,Math.min(1,re));dt=ge;let we=0;for(;we<Fl.length-2&&ge>Fl[we+1].t;)we+=1;const Re=Fl[we],Ue=Fl[we+1],Qe=(ge-Re.t)/(Ue.t-Re.t),rt=Re.elev+(Ue.elev-Re.elev)*Qe,st=Re.az+(Ue.az-Re.az)*Qe,Kt=De.set(Math.cos(rt)*Math.sin(st),Math.sin(rt),Math.cos(rt)*Math.cos(st)*-1);u.position.copy(Kt).multiplyScalar(70),u.target.position.set(0,0,0),j(u.color,Re.sun,Ue.sun,Qe),u.intensity=Re.sunI+(Ue.sunI-Re.sunI)*Qe,j(l.color,Re.hemi,Ue.hemi,Qe),l.intensity=Re.hemiI+(Ue.hemiI-Re.hemiI)*Qe,j(o.uZenith.value,Re.zenith,Ue.zenith,Qe),j(o.uHorizon.value,Re.horizon,Ue.horizon,Qe),o.uSunDir.value.copy(Kt),o.uSunColor.value.copy(u.color),j(me,Re.fog,Ue.fog,Qe),e.fog instanceof zu&&e.fog.color.copy(me),e.background instanceof Ge&&e.background.copy(me),F.color.set(16777215).lerp(me,.25),ce.emissive.copy(me).lerp(u.color,.5),ce.color.set(16777215).lerp(u.color,.4),Ke=cs(.7,.98,ge)};ft(0);let bt=0;return{height:Si,pools:I,yuzu:nt,maples:Ct,hearth:{x:N,z:H,stones:ve,light:V},gate:Ze,obstacles:h,bounds:xf,waterLevel:Y0,setDay:ft,dayNow:()=>dt,animate:(re,ge)=>{bt+=re,be.rotation.y=ge*.004;const we=t.reducedMotion?.03:.09;for(const Re of qe)Re.mesh.position.x=Re.x+Math.sin(ge*.9+Re.phase)*we,Re.mesh.position.z=Re.z+Math.cos(ge*.7+Re.phase)*we*.6;V.intensity=5.5+Math.sin(bt*9)*.6+Math.sin(bt*23)*.4,ne.emissiveIntensity=Ke*2.2;for(const Re of se)Re.intensity=Ke*(5+Math.sin(ge*7+Re.position.x)*.3);I.forEach((Re,Ue)=>{B[Ue]+=re*.02})},sun:u}}const Fi=12,Ol=4,yf=4.3,q0=7.5,I2=.6,D2=1.6,Mf=1.8,N2=.22,U2=.75,$0=.0068,F2=2.3,O2=2.7,k2=1.9,kl=24,z2=2.4,B2=1.8,G2={cooling:.88,day:420,stealEvery:5.5,monkeyGap:55,monkeyMax:2,chill:.1,burn:.003,warn:14,windGap:85},_x={cooling:1,day:380,stealEvery:3.8,monkeyGap:40,monkeyMax:2,chill:.16,burn:.004,warn:11,windGap:70},H2={cooling:1.18,day:340,stealEvery:2.7,monkeyGap:30,monkeyMax:3,chill:.22,burn:.005,warn:8,windGap:58},V2=t=>t==="gentle"?G2:t==="brisk"?H2:_x,$o=["pick a yuzu from a tree","tip the yuzu into a pool","take a warm stone from the hearth","set the stone on a pool rim","hold Rake to sweep up leaves","feed the leaves to the hearth fire"],K0=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;function W2(t){const e=new H_,n=new jn(55,16/9,.1,900);t.renderer.toneMappingExposure=1;const i=L2(t,e),r=C2(t,e,i),s=v2(t,e,i),o=d2(t,e,i),a=m2(t,e),l=p2(t,e,i),u=x2(t,e,i),c=a2(t),m=g2(t);e.add(m.group);const d=new Y(0,0,15),v=new Y().copy(d),_=new Y,E=new Y,y=new Y,f=new Y,p=i.pools.map(()=>0);let g=Math.PI,M=0,w=.42,x="play",h=0,S=0,R=0,b=0,P=0,D=0,k=!1,C=[],I=0,B=1,N=0,H=3,z=40,O=0,V=$0,te=!1,ve="",K=0,de=0,pe=0,xe=0,he="",Ne="",pt=!1,Ve=0,at=!1,qe=_x,Be=0,Ct=0,Tt=0,nt=0,vt=0,$t=0,Ye=0,It=0,Dt=!1,Ut=0,X=!1,Mt=-1,Ze=0,_t=!1,Ee=!1,lt=0,Le=!1;const $e=[],L=()=>{let U=0;for(let j=0;j<r.pools.length;j+=1)U+=r.comfort(j);return .8*(U/r.pools.length)+.2*(1-Math.min(s.ground(),40)/40)},T=U=>.22+.022*U,$=()=>{let U=0;for(const j of r.pools)U+=j.warmth;return U/r.pools.length},fe={choosePool(U){let j=0,me=-1;for(let De=0;De<r.pools.length;De+=1){if(De===U)continue;const Ke=r.comfort(De)-r.pools[De].guests*.08+Math.random()*.05;Ke>me&&(me=Ke,j=De)}return U>=0&&me<r.comfort(U)-r.pools[U].guests*.08?U:j},comfort:U=>r.comfort(U),eat(U){const j=r.eatFruit(U);return j&&x==="play"&&c.play("pick"),j},heart(U,j,me){a.heart(U,j,me),x==="play"&&(P+=2)},squeak(){c.play("squeak")}},ae={fruitiest(){let U=-1;for(let j=0;j<r.pools.length;j+=1)r.pools[j].fruit>0&&(U<0||r.pools[j].fruit>r.pools[U].fruit)&&(U=j);return U},steal(U){return x==="play"&&r.eatFruit(U)},stole(U,j,me){$t+=1,a.splash(U,j,me,16765503,4),c.play("chatter")}},_e=(U,j,me)=>{const De=u.shoo(U,j,me);if(De.length===0)return;let Ke=0;for(const dt of De)if(vt+=1,P+=15,a.splash(dt.x,v.y+.8,dt.z,16777215,8),a.flash(dt.x,v.y+1.5,dt.z,16773328,5),dt.pool>=0)for(let ft=0;ft<dt.fruit;ft+=1)r.pools[dt.pool].fruit<os&&(r.addFruit(dt.pool),Ke+=1);c.play("shoo"),lt=1,ce.say(Ke>0?`Shoo! The monkey drops ${Ke} yuzu back into the pool.`:"Shoo! Off it goes, over the fence.",2.5)},Se=()=>{let U=0,j=0,me=0;for(let De=1;De<r.pools.length;De+=1)r.pools[De].warmth<r.pools[U].warmth&&(U=De),r.pools[De].fruit<r.pools[j].fruit&&(j=De),r.pools[De].leaves>r.pools[me].leaves&&(me=De);return u.active()>0?"A monkey is eating the floating yuzu. Rake at it or hurry into it to shoo it away.":l.level()<.3?"The hearth fire is low, so stones warm slowly. Rake up leaves and feed them to it.":r.pools[U].warmth<.6?`Guests are waiting for warmer water. The ${i.pools[U].name.toLowerCase()} needs warm stones.`:r.pools[j].fruit<2?`The ${i.pools[j].name.toLowerCase()} could use some floating yuzu.`:r.pools[me].leaves>2?`Leaves are floating in the ${i.pools[me].name.toLowerCase()}. Rake them out from the rim.`:s.ground()>12?"The paths are covered in leaves. A good rake would tidy the place up.":"Keep every pool warm, fruity and tidy, and more guests will come."},ne=U=>U.device==="touch"?"Carry":U.device==="gamepad"?"X":"E",se=U=>U.device==="touch"?"Rake":U.device==="gamepad"?"right trigger":"F or left click",ye=()=>{if(C.length>0)for(let U=0;U<i.pools.length;U+=1){const j=i.pools[U];if(Math.hypot(v.x-j.x,v.z-j.z)<j.r+k2)return{kind:"pool",index:U}}if((C.length<Ol||Be>0)&&Math.hypot(v.x-i.hearth.x,v.z-i.hearth.z)<O2)return{kind:"hearth",index:0};if(C.length<Ol)for(let U=0;U<i.yuzu.length;U+=1){const j=i.yuzu[U];if(Math.hypot(v.x-j.x,v.z-j.z)<F2)return{kind:"tree",index:U}}return{kind:"none",index:-1}},F=(U,j)=>{const me=ne(j);if(U.kind==="pool")return`${me}: tip your basket into the ${i.pools[U.index].name.toLowerCase()}`;if(U.kind==="hearth"){const De=r.readyStones()>0?l.level()>=_f?"take a hot stone":"take a warm stone":"";return Be>0?`${me}: feed ${Be} leaves to the fire${De?` and ${De}`:""}`:De?`${me}: ${De}`:"The stones are still warming. Feed the fire to speed them up."}return U.kind==="tree"?r.treeFruit(U.index)>0?`${me}: pick a yuzu`:"This tree is bare. Fruit grows back soon.":""},oe=U=>{if(U.kind==="tree")if(r.pickFruit(U.index)){C.push("fruit"),c.play("pick");const j=i.yuzu[U.index];a.splash(j.x,i.height(j.x,j.z)+2.2,j.z,11063402,5),a.flash(j.x,i.height(j.x,j.z)+2.4,j.z,16767088,3),lt=1}else c.play("nope");else if(U.kind==="hearth"){const j=i.height(i.hearth.x,i.hearth.z);let me=!1;Be>0&&(l.feed(Be),Ct+=Be,P+=Be,c.play("stoke"),a.splash(i.hearth.x,j+1,i.hearth.z,16756816,Math.min(16,6+Be)),a.flash(i.hearth.x,j+1.6,i.hearth.z,16751162,14),ce.say(l.level()>=_f?"The fire roars. Stones from it now come out hot.":"The fire takes the leaves and burns brighter.",2.5),Be=0,Le=!1,me=!0),C.length<Ol&&r.takeStone()&&(C.push("stone"),l.level()>=_f&&(Tt+=1),xe+=1,c.play("stone"),a.splash(i.hearth.x,j+.6,i.hearth.z,16752736,6),me||a.flash(i.hearth.x,j+1.2,i.hearth.z,16742954,4),me=!0),me?lt=1:c.play("nope")}else if(U.kind==="pool"){const j=U.index,me=i.pools[j],De=[];let Ke=0,dt=0,ft=0;for(const re of C)if(re==="stone"){const ge=Tt>0;ge&&(Tt-=1,ft+=1),r.addStone(j,ge),dt+=1}else r.pools[j].fruit<os?(r.addFruit(j),Ke+=1):De.push(re);C=De,Tt=0,pe+=Ke,nt+=dt,P+=Ke*5+dt*8+ft*4,Ke+dt>0&&(lt=1);const bt=me.x+(v.x-me.x)*.7,kt=me.z+(v.z-me.z)*.7;dt>0&&(c.play("hiss"),a.splash(me.cairnX,i.waterLevel+.6,me.cairnZ,16777215,14),a.flash(me.cairnX,i.waterLevel+1.2,me.cairnZ,16747066,ft>0?10:6)),Ke>0&&(c.play("plop"),a.splash(bt,i.waterLevel+.1,kt,12578534,8),a.flash(bt,i.waterLevel+1,kt,16769162,4)),De.length>0?t.hud.say("That pool has all the fruit it can hold. Try another.",3):dt>0&&Ke===0&&t.hud.say(ft>0?`Hot stones: the ${me.name.toLowerCase()} steams right up.`:`The ${me.name.toLowerCase()} steams up.`,2)}else c.play("nope");m.showBasket(C)},ie={pos:new Y(15,9.5,21),at:new Y(-1,.2,-2)},G=(U,j)=>{E.lerp(f.set(v.x,v.y+1.3,v.z),j?1:Math.min(1,U*8));const me=8.5,De=Math.cos(w)*me;y.set(E.x+Math.sin(M)*De,E.y+Math.sin(w)*me,E.z+Math.cos(M)*De);const Ke=i.height(y.x,y.z)+.7;y.y<Ke&&(y.y=Ke),y.y<i.waterLevel+.7&&(y.y=i.waterLevel+.7),n.position.copy(y),n.lookAt(E)},q=(U,j)=>{y.copy(n.position).lerp(ie.pos,Math.min(1,U*1.5*j)),n.position.copy(y),E.lerp(ie.at,Math.min(1,U*1.5*j)),n.lookAt(E)},Q=(U,j)=>{R+=U,i.animate(U,R),o.soaking(p),r.pools.forEach((De,Ke)=>{De.guests=p[Ke],De.leaves=s.inPool(Ke)}),r.update(U,R,j?V*(1+b*.4):0,l.reheat()),l.update(U,R,j?qe.burn*(1+b*.5):0),o.update(U,R,v.x,v.z,fe),u.update(U,R,qe.stealEvery,ae),s.update(U,R,.35+Math.sin(R*.2)*.25),a.dusk(Math.max(0,Math.min(1,(i.dayNow()-.62)/.3))),a.update(U);const me=Math.max(0,1-Math.hypot(v.x-i.hearth.x,v.z-i.hearth.z)/12);c.hearth(j?me*(.3+l.level()):.15)},le=()=>{x="over",a.beacon(0,0,0,!1),a.flurry(0),c.gale(0),t.hud.counter("wind","",null),c.play("win");const U=[{label:"Guests welcomed",value:`${o.count()} of ${Fi}`},{label:"Time",value:K0(S)},{label:"Yuzu floated",value:String(pe)},{label:"Warm stones carried",value:String(xe)},{label:"Leaves raked",value:String(de)},{label:"Monkeys shooed",value:`${vt} (${$t} yuzu lost)`}];t.end({won:k,title:he,reason:Ne,results:U})},ce=t.hud,ue=()=>{let U=0,j=0,me=Ye<$o.length;if(Ye===0){let De=1/0;i.yuzu.forEach((Ke,dt)=>{const ft=Math.hypot(Ke.x-v.x,Ke.z-v.z);r.treeFruit(dt)>0&&ft<De&&(De=ft,U=Ke.x,j=Ke.z)}),De===1/0&&(me=!1)}else if(Ye===1||Ye===3){let De=1/0;for(const Ke of i.pools){const dt=Math.hypot(Ke.x-v.x,Ke.z-v.z);dt<De&&(De=dt,U=Ye===3?Ke.cairnX:Ke.x,j=Ye===3?Ke.cairnZ:Ke.z)}}else Ye===2||Ye===5?(U=i.hearth.x,j=i.hearth.z,Ye===5&&Be===0&&(me=!1)):me=!1;a.beacon(U,j,Math.max(i.height(U,j),i.waterLevel),me)},be=i.pools.map(U=>({x:U.x,y:1.6,z:U.z,warmth:0,fruit:0,leaves:0,guests:0,near:!1})),Xe={scene:e,camera:n,start(U){te=U.season==="snow",qe=V2(U.difficulty),V=$0*qe.cooling*(te?1.3:1),Be=0,Ct=0,Tt=0,nt=0,vt=0,$t=0,Ye=0,It=0,Dt=!1,Ut=0,X=!1,Mt=-1,Ze=0,_t=!1,Ee=!1,lt=0,Le=!1,u.reset(),l.reset(.55),c.gale(0),ce.counter("wind","",null),pt=!0,x="play",h=0,S=0,b=0,P=0,D=0,k=!1,C=[],I=0,B=1,N=0,H=2.5,z=35,O=0,Ve=0,at=!1,ve="",de=0,pe=0,xe=0,v.copy(d),v.y=i.height(v.x,v.z),_.set(0,0,0),g=Math.PI,M=0,w=.42,r.reset(U2),s.reset(),s.spawn(14),o.reset(),a.reset(),m.showBasket(C),i.setDay(0),G(0,!0),ce.crosshair(!1),ce.say(te?"First snow in the hills: the pools cool faster today. Start by picking a yuzu from the glowing tree.":"Twelve guests by dusk. Start by picking a yuzu from the glowing tree.",6)},update(U,j){if(S+=U,x==="play"){b=Math.min(1,S/qe.day),i.setDay(b),M-=j.look.x,w=Math.max(.12,Math.min(1.2,w-j.look.y));const ft=-Math.sin(M)*j.move.y+Math.cos(M)*j.move.x,bt=-Math.cos(M)*j.move.y-Math.sin(M)*j.move.x,kt=Math.min(1,Math.hypot(ft,bt));B=Math.min(1,B+U/D2),j.pressed("dash")&&B>=1&&kt>.1&&(I=I2,B=0,c.play("step"),a.splash(v.x,v.y+.1,v.z,15327168,5)),I=Math.max(0,I-U),I>0&&_e(v.x,v.z,B2);const re=j.held("primary"),ge=(I>0?q0:yf)*(re?.55:1),we=kt>.01?ft/Math.max(1,Math.hypot(ft,bt))*ge:0,Re=kt>.01?bt/Math.max(1,Math.hypot(ft,bt))*ge:0;_.x+=(we-_.x)*Math.min(1,U*12),_.z+=(Re-_.z)*Math.min(1,U*12),v.x+=_.x*U,v.z+=_.z*U;for(const je of i.obstacles){const yn=v.x-je.x,A=v.z-je.z,W=Math.hypot(yn,A),ee=je.r+.35;W<ee&&W>1e-4&&(v.x=je.x+yn/W*ee,v.z=je.z+A/W*ee)}const Ue=Math.hypot(v.x,v.z);Ue>i.bounds&&(v.x*=i.bounds/Ue,v.z*=i.bounds/Ue),v.y=i.height(v.x,v.z);const Qe=Math.hypot(_.x,_.z);if(Qe>.3){let yn=Math.atan2(_.x,_.z)-g;for(;yn>Math.PI;)yn-=Math.PI*2;for(;yn<-Math.PI;)yn+=Math.PI*2;g+=yn*Math.min(1,U*12)}K=Math.min(1,Qe/yf);const rt=v.x+Math.sin(g)*1.1,st=v.z+Math.cos(g)*1.1;if(N-=U,re&&N<=0){N=N2;const je=s.rake(rt,st,Mf);c.play("rake"),je>0&&(de+=je,P+=je,Be=Math.min(kl,Be+je),a.splash(rt,v.y+.2,st,15245408,Math.min(6,je+1)),a.flash(rt,v.y+.8,st,16756832,1.5+Math.min(3,je)),Be>=kl&&!Le&&(Le=!0,ce.say("Your leaf sack is full. Feed it to the hearth fire.",3))),_e(rt,st,z2)}a.ring.visible=re,a.ring.position.set(rt,Math.max(i.height(rt,st),i.waterLevel)+.06,st),a.ring.scale.setScalar(Mf),a.ringMaterial.opacity=re?.35+Math.sin(R*12)*.1:0;const Kt=ye(),ot=F(Kt,j);if(ot!==ve&&(ve=ot,ot&&ce.say(ot,2.5)),j.pressed("use")&&oe(Kt),O+=U*(.12+b*.35+o.count()*.015)*(te?1.15:1),O>=1){const je=Math.floor(O);s.spawn(je),O-=je}z-=U,z<=0&&(z=32+Math.random()*18-b*10,s.spawn(8+Math.floor(b*10)),ce.say("A gust shakes the maples. Leaves are coming down.",3));const Gn=o.count();if(!Dt&&(Gn>=3||S>85)&&(Dt=!0,It=0,ce.say("A snow monkey is coming down off the ridge for your yuzu. Rake at it or hurry into it to shoo it.",5),c.play("warn")),Dt){It-=U;const je=Math.min(qe.monkeyMax,Gn>=9?3:Gn>=6?2:1);It<=0&&(It=qe.monkeyGap*(.8+Math.random()*.4)*(1-b*.3),u.active()<je&&(u.spawn(),c.play("chatter")))}if(!X&&(Gn>=5||S>150)&&(X=!0,Ut=4),!Ee&&Gn>=9&&(Ee=!0,_t=!0,Mt=qe.warn+4,Ut=qe.windGap,u.spawn(),c.play("warn"),ce.say(`The evening chill is coming: the coldest wind of the day in ${Math.ceil(Mt)} s, and the monkeys are bold. Warm every pool now.`,6)),X&&Mt<0&&(Ut-=U,Ut<=0&&(Mt=qe.warn,Ut=qe.windGap*(.85+Math.random()*.3),c.play("warn"),ce.say(`A cold wind is coming off the peak in ${Math.ceil(Mt)} s. A pool kept very warm loses only half.`,4))),Mt>=0&&(Mt-=U,ce.counter("wind","Cold wind",`in ${Math.max(0,Math.ceil(Mt))} s`),c.gale(.15),Mt<0)){const je=qe.chill*(_t?1.25:1);for(let yn=0;yn<r.pools.length;yn+=1){r.chill(yn,je);const A=i.pools[yn];a.flash(A.x,i.waterLevel+1.5,A.z,10277119,8),a.splash(A.x,i.waterLevel+.4,A.z,15135999,10)}l.chill(je*.6),s.spawn(8+Math.floor(b*8)),Ze=_t?10:7,_t=!1,c.play("chill"),ce.counter("wind","",null),ce.say("The cold wind hits. Get warm stones into the coldest pools.",3.5)}Ze=Math.max(0,Ze-U);const gi=Math.min(1,Ze/3);if(a.flurry(gi),Mt<0&&c.gale(gi),H-=U,H<=0)if(L()>=T(o.count())&&o.count()<Fi){o.arrive(),P+=25,c.play("arrive"),H=10+o.count()*1,Ve=0;const je=o.count();a.flash(i.gate.x,i.height(i.gate.x,i.gate.z)+2,i.gate.z-1,16769184,6),ce.say(je===1?"Your first guest pads in through the gate.":je===Fi?"Twelve guests. The spring is full.":`Guest ${je} has arrived.`,3)}else H=2,Ve+=2,Ve>=18&&o.count()<Fi&&(Ve=0,ce.say(Se(),5));!at&&$()<.3&&(at=!0,ce.say("The pools are cooling, so guests are waiting. Fetch warm stones from the hearth.",5),c.play("nope")),at&&$()>.5&&(at=!1);const Hn=Ye;Ye===0&&(C.includes("fruit")||pe>0)&&(Ye=1),Ye===1&&pe>0&&(Ye=2),Ye===2&&xe>0&&(Ye=3),Ye===3&&nt>0&&(Ye=4),Ye===4&&(Be>=5||Ct>0)&&(Ye=5),Ye===5&&Ct>0&&(Ye=6),Ye!==Hn&&(c.play("lesson"),Ye<$o.length?ce.say(Ye===4?`Good. Now hold Rake (${se(j)}) to sweep up leaves into your sack.`:`Good. Next, ${$o[Ye]}.`,4):ce.say("You know every job now. Keep the spring warm, fruity and tidy, and welcome twelve guests by dusk.",5)),ue();for(let je=0;je<r.pools.length;je+=1)P+=U*p[je]*r.comfort(je)*.6;if(D=Math.max(D,Math.min(1,o.count()/Fi)),o.count()>=Fi)k=!0,x="sunset",h=0,P+=100+Math.floor((1-b)*200),he="A full spring at dusk",Ne=`Twelve capybaras soaking by ${K0(S)}. The picture of the spring goes on the wall.`;else if(b>=1){const je=o.count();k=!0,x="photo",h=0,P+=je*10,he=je>=8?"A lively spring at dusk":je>=3?"A cozy spring at dusk":"A quiet spring at dusk",Ne=je===0?"The sun set over three steaming pools. Tomorrow the capybaras may wander in.":`The sun set with ${je} capybara${je===1?"":"s"} soaking. The picture of the spring goes on the wall.`}G(U,!1)}else x==="sunset"?(a.beacon(0,0,0,!1),a.flurry(0),c.gale(0),ce.counter("wind","",null),h+=U,b=Math.min(1,b+U*.4),i.setDay(b),K=0,a.ring.visible=!1,q(U,1),b>=1&&h>2&&(x="photo",h=0)):x==="photo"&&(h+=U,K=0,a.ring.visible=!1,q(U,2),h>.75&&h-U<=.75&&c.play("shutter"),h>1.8&&le());Q(U,x==="play"),m.group.position.copy(v),m.group.rotation.y=g,lt=Math.max(0,lt-U*4);const me=Math.sin(lt*Math.PI)*.12;m.group.scale.set(1+me*.6,1-me,1+me*.6),m.pose(U,K,x==="play"&&j.held("primary"),R),c.update(U,o.count()/Fi,Math.max(0,(b-.7)/.3),K),ce.objective(Ye<$o.length&&x==="play"?`Next: ${$o[Ye]}`:`Fill the spring before dusk: ${o.count()} of ${Fi} guests`),ce.meter("warmth","Spring warmth",$()),ce.meter("fire","Hearth fire",l.level()),ce.meter("cozy","Coziness",Math.min(1,L())),ce.meter("day","Daylight",1-b),ce.counter("guests","Guests",`${o.count()} / ${Fi}`);const De=C.filter(ft=>ft==="fruit").length,Ke=C.length-De;ce.counter("basket","Basket",C.length===0?"Empty":[De>0?`${De} yuzu`:"",Ke>0?`${Ke} stone${Ke>1?"s":""}`:""].filter(ft=>ft).join(", ")),ce.counter("sack","Leaf sack",`${Be} / ${kl}`);const dt=ye();be.forEach((ft,bt)=>{const kt=r.pools[bt];ft.warmth=kt.warmth,ft.fruit=kt.fruit,ft.leaves=kt.leaves,ft.guests=kt.guests,ft.near=dt.kind==="pool"&&dt.index===bt}),u.markers($e),w2(ce.canvas,ce.layout(),{camera:n,pools:be,photo:x==="photo"?Math.min(1,h/1.8):x==="sunset"?0:-1,caption:`Capybara Springs at dusk: ${o.count()} guest${o.count()===1?"":"s"}`,reducedMotion:t.reducedMotion,monkeys:x==="play"?$e:[],frost:x==="play"?Math.max(Math.min(1,Ze/4),Mt>=0?.25:0):0})},idle(U){if(x==="over")q(U,1);else{M+=U*.06,w=.45,E.set(0,.5,-2);const j=22;n.position.set(Math.sin(M)*j,9,-2+Math.cos(M)*j),n.lookAt(E)}Q(U,!1),m.pose(U,0,!1,R),c.update(U,pt?o.count()/Fi:.3,x==="over"?1:0,0),E2(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(P)),progress:D,health:Math.max(0,Math.min(1,$())),stats:{moveSpeed:yf,hurrySpeed:q0,basketCapacity:Ol,carrying:C.length,rakeReach:Mf,guests:o.count(),warmStonesReady:r.readyStones(),coolingPerMinute:Math.round(V*60*1e3)/1e3,coziness:Math.round(L()*100)/100,nextGuestNeeds:Math.round(T(o.count())*100)/100,groundLeaves:s.ground(),poolFruit:r.pools.reduce((U,j)=>U+j.fruit,0),poolLeaves:r.pools.reduce((U,j)=>U+j.leaves,0),hearthFire:Math.round(l.level()*100)/100,leafSack:Be,leafSackSize:kl,hotStonesCarried:Tt,monkeys:u.active(),monkeysShooed:vt,yuzuStolen:$t,coldWindIn:Mt>=0?Math.round(Mt*10)/10:-1,lesson:Ye,dayLength:qe.day,coldestPool:r.pools.reduce((U,j,me)=>j.warmth<r.pools[U].warmth?me:U,0),barestPool:r.pools.reduce((U,j,me)=>j.fruit<r.pools[U].fruit?me:U,0),leafiestPool:r.pools.reduce((U,j,me)=>j.leaves>r.pools[U].leaves?me:U,0),coldestWarmth:Math.round(Math.min(...r.pools.map(U=>U.warmth))*100)/100}}}};r.reset(.9);for(let U=0;U<i.pools.length;U+=1)r.addFruit(U),r.addFruit(U);for(let U=0;U<5;U+=1)o.arrive();return i.setDay(.15),s.spawn(20),m.group.position.set(0,i.height(0,15),15),m.group.rotation.y=Math.PI,n.position.set(0,9,20),n.lookAt(0,.5,-2),Xe}const X2={title:"Capybara Springs",tagline:"Warm pools, floating yuzu and sleepy capybaras.",briefing:"Float yuzu, stack warm stones and rake leaves, and more capybaras wander in. Nothing can go wrong: at dusk the day ends with a picture of the spring.",theme:{accent:"#f29a4a",ink:"#fbf3e4",surface:"#1f2a2e"},actions:{use:"Carry",primary:"Rake",dash:"Hurry"},options:[{id:"difficulty",label:"Pace",choices:[{id:"steady",label:"Calm"},{id:"gentle",label:"Slow"},{id:"brisk",label:"Quick"}]},{id:"season",label:"Season",choices:[{id:"autumn",label:"Autumn"},{id:"snow",label:"First snow"}]}],setup:W2},Y2=["primary","secondary","jump","dash","use"],Z0=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],J0={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},zl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},q2={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},Sf=56,$2=.16;class K2{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,Sf);this.stickVector={x:s/a*(l/Sf),y:-o/a*(l/Sf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var d,v;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const _ of n)zl[_]&&a.add(zl[_]);for(const _ of this.tapped)zl[_]&&a.add(zl[_]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const _ of l){if(!_||!_.connected)continue;const E=w=>Math.abs(_.axes[w]??0)>$2?_.axes[w]:0,y=E(0),f=E(1),p=E(2),g=E(3);let M=y!==0||f!==0||p!==0||g!==0;i+=y,r-=f,s+=p*2.6*e,o-=g*1.8*e;for(const[w,x]of Object.entries(q2))(d=_.buttons[Number(w)])!=null&&d.pressed&&(a.add(x),M=!0);(v=_.buttons[9])!=null&&v.pressed&&(u=!0),M&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const c=Math.hypot(i,r);c>1&&(i/=c,r/=c);const m=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*m,y:o*m*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const Z2=[],Ef={items:Z2},Q0=Ef==null?void 0:Ef.items,wp=(Array.isArray(Q0)?Q0:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),J2=new Set(wp.map(t=>t.id)),j0=wp.some(t=>t.kind==="coin"),Bl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},Q2={low:1,medium:1.5,high:2},j2={low:1e6,medium:16e5,high:16e5},hh=new Set,Dn=t=>(t&&hh.size<4e3&&hh.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...hh],writable:!1,configurable:!1});function Ce(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function eR(t,e){var ie;await Hx();let n={...Bl},i={},r=0;try{const G=JSON.parse(En.loadSaved()||"{}");if(G&&typeof G=="object"){const q=G.settings||{};n={volume:typeof q.volume=="number"?Math.min(1,Math.max(0,q.volume)):Bl.volume,sensitivity:typeof q.sensitivity=="number"?Math.min(3,Math.max(.2,q.sensitivity)):Bl.sensitivity,invertY:q.invertY===!0,quality:["low","medium","high"].includes(q.quality)?q.quality:Bl.quality,reducedMotion:typeof q.reducedMotion=="boolean"?q.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},G.store&&typeof G.store=="object"&&(i=G.store),typeof G.best=="number"&&Number.isFinite(G.best)&&(r=Math.max(0,Math.floor(G.best)))}}catch{}const s=()=>En.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ce("canvas",{id:"toki-view",tabindex:0}),c=Ce("canvas",{id:"toki-hud-canvas"}),m=Ce("div",{class:"toki-objective"}),d=Ce("div",{class:"toki-meters"}),v=Ce("div",{class:"toki-counters"}),_=Ce("div",{class:"toki-say",role:"status"}),E=Ce("div",{class:"toki-crosshair",hidden:!0}),y=Ce("div",{class:"toki-say-room"},[_]),f=Ce("div",{id:"toki-hud"},[m,d,v,y,E]),p=Ce("div",{class:"toki-safe"}),g=Ce("div",{class:"toki-stick",hidden:!0},[Ce("div",{class:"toki-knob"})]),M=Ce("div",{class:"toki-touch-buttons",hidden:!0}),w=Ce("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Dt()}),x=Ce("div",{id:"toki-screen",hidden:!0}),h=Ce("div",{id:"toki-shell"},[u,c,f,g,M,w,x,p]);h.style.setProperty("--accent",t.theme.accent),h.style.setProperty("--ink",t.theme.ink),h.style.setProperty("--surface",t.theme.surface),e.replaceChildren(h),document.title=t.title;const S=new s2({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});S.shadowMap.enabled=n.quality!=="low",S.shadowMap.type=g_,S.toneMapping=cp,S.info.autoReset=!1;let R=1,b=0,P=!1;const D=()=>{const G=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),q=Math.sqrt(j2[n.quality]/G),Q=Math.min(window.devicePixelRatio||1,Q2[n.quality],q)*R;Math.abs(Q-S.getPixelRatio())>.01&&S.setPixelRatio(Q)};D();const k=new AudioContext,C=k.createGain(),I=k.createAnalyser();I.fftSize=512,C.gain.value=n.volume,C.connect(I),I.connect(k.destination);const B=new Float32Array(I.fftSize);let N=0;const H=new Map,z=new Map;let O=0,V=null,te=!1;const ve=[],K=()=>{const G=h.getBoundingClientRect(),q=e.clientWidth||1,Q=e.clientHeight||1,le=ge=>{const we=ge.getBoundingClientRect();return we.width<1||we.height<1?null:Object.freeze({left:Math.floor(we.left-G.left),top:Math.floor(we.top-G.top),right:Math.ceil(we.right-G.left),bottom:Math.ceil(we.bottom-G.top)})},ce=window.getComputedStyle(p),ue=ge=>Math.max(0,Math.round(parseFloat(ge)||0)),be=Object.freeze({top:ue(ce.paddingTop),right:ue(ce.paddingRight),bottom:ue(ce.paddingBottom),left:ue(ce.paddingLeft)}),Xe=window.getComputedStyle(h).getPropertyValue("--toki-shape").trim(),U=le(m),j=le(d),me=le(v),De=le(y),Ke=le(M),dt=le(w);let ft=be.left,bt=be.top,kt=q-be.right,re=Q-be.bottom;for(const ge of[U,dt,me,j,De])ge&&(ge.top+ge.bottom<Q?bt=Math.max(bt,ge.bottom):re=Math.min(re,ge.top));return Ke&&Ke.top<re&&Ke.bottom>bt&&((Ke.left-ft)*(re-bt)>=(kt-ft)*(Ke.top-bt)?kt=Math.min(kt,Ke.left):re=Ke.top),kt=Math.max(ft,kt),re=Math.max(bt,re),Object.freeze({width:q,height:Q,shape:Xe==="upright"||Xe==="short"?Xe:"wide",touch:!w.hidden,inset:be,objective:U,meters:j,counters:me,say:De,actions:Ke,pause:dt,free:Object.freeze({left:ft,top:bt,right:kt,bottom:re})})},de={layout(){return V??(V=K())},onLayout(G){typeof G=="function"&&ve.length<8&&ve.push(G)},objective(G){m.textContent!==G&&(V=null),m.textContent=Dn(G),m.hidden=!G},meter(G,q,Q){let le=H.get(G);if(Q===null){le==null||le.row.remove(),H.delete(G),V=null;return}if(!le){V=null;const ce=Ce("div",{class:"toki-meter-fill"}),ue=Ce("div",{class:"toki-meter"},[Ce("span",{text:Dn(q)}),Ce("div",{class:"toki-meter-track"},[ce])]);d.append(ue),le={row:ue,fill:ce},H.set(G,le)}le.fill.style.width=`${Math.round(Math.min(1,Math.max(0,Q))*100)}%`},counter(G,q,Q){let le=z.get(G);if(Q===null){le==null||le.row.remove(),z.delete(G),V=null;return}if(!le){V=null;const ce=Ce("strong"),ue=Ce("div",{class:"toki-counter"},[Ce("span",{text:Dn(q)}),ce]);v.append(ue),le={row:ue,value:ce},z.set(G,le)}le.value.textContent!==Q&&((le.value.textContent||"").length!==Q.length&&(V=null),le.value.textContent=Dn(Q))},say(G,q=4){_.textContent=Dn(G),_.hidden=!G,V=null,window.clearTimeout(O),G&&(O=window.setTimeout(()=>{_.hidden=!0,V=null},q*1e3))},crosshair(G){E.hidden=!G},canvas:c},pe=()=>{var G;de.objective("");for(const q of[...H.keys()])de.meter(q,"",null);for(const q of[...z.keys()])de.counter(q,"",null);de.say(""),de.crosshair(!1),(G=c.getContext("2d"))==null||G.clearRect(0,0,c.width,c.height)};let xe=a?"preview":"title",he=!1,Ne={title:"",reason:"",results:[],newBest:!1};const pt=(G,q)=>typeof G=="string"||typeof G=="number"?String(G).replace(/\s+/g," ").trim().slice(0,q):"",Ve={renderer:S,audio:{ctx:k,out:C},hud:de,owns:G=>J2.has(G)&&En.owns(G),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(G,q){const Q=document.createElement("canvas");return Q.width=Math.max(1,Math.min(4096,Math.floor(G))),Q.height=Math.max(1,Math.min(4096,Math.floor(q))),Q},end(G){if(xe!=="playing")return;xe="ended",he=!!(G!=null&&G.won),qe.releaseAll(),Tt();const q=Math.max(0,Math.floor(nt.snapshot().score||0)),Q=(Array.isArray(G==null?void 0:G.results)?G.results:[]).slice(0,6).map(ce=>({label:pt(ce==null?void 0:ce.label,24),value:pt(ce==null?void 0:ce.value,24)})).filter(ce=>ce.label&&ce.value),le=q>r;le&&(r=q,s()),Ne={title:pt(G==null?void 0:G.title,40),reason:pt(G==null?void 0:G.reason,160),results:Q,newBest:le},En.gameOver(q,he),fe("ended")},store:{get:G=>i[G],set(G,q){G.length>32||Object.keys(i).length>=16&&!(G in i)||(i[G]=typeof q=="string"?q.slice(0,120):q,s())}}};if(a){const G=(o.get("preview")||"").split(",").filter(Boolean);En.setOwnedForPreview(G),f.hidden=!0;const q=new H_;q.background=new Ge(1645345),q.add(new j_(14673663,2105898,1.1));const Q=new uh(16777215,2.4);Q.position.set(3,5,4),Q.castShadow=!0,q.add(Q);const le=new uh(10467327,1.2);le.position.set(-4,2,-3),q.add(le);const ce=new He(new Mo(1.6,48),new ct({color:2369070,roughness:.9}));ce.rotation.x=-Math.PI/2,ce.receiveShadow=!0,q.add(ce);const ue=t.preview?t.preview(Ve,G):new rn,be=new qr().setFromObject(ue),Xe=be.getSize(new Y),U=be.getCenter(new Y),j=1.5/Math.max(Xe.x,Xe.y,Xe.z,.001),me=new rn;ue.position.sub(U),me.add(ue),me.scale.setScalar(j),me.position.y=Xe.y*j/2+.02,q.add(me);const De=new jn(38,1,.1,50);De.position.set(2.1,1.5,2.6),De.lookAt(0,.7,0);const Ke=()=>{const bt=e.clientWidth||1,kt=e.clientHeight||1;S.setSize(bt,kt,!1),De.aspect=bt/kt,De.updateProjectionMatrix()};new ResizeObserver(Ke).observe(e),Ke();let dt=0;const ft=bt=>{l||(me.rotation.y=bt*6e-4),S.info.reset(),S.render(q,De),dt+=1,En.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:dt,runSeconds:0,fps:0,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:!0,audioPeak:0,camera:[De.position.x,De.position.y,De.position.z],yaw:0,pitch:0,device:"keyboard"}),dt===3&&En.ready(),window.requestAnimationFrame(ft)};window.requestAnimationFrame(ft);return}const at=Y2.filter(G=>typeof t.actions[G]=="string"),qe=new K2({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{xe==="playing"?Dt():xe==="paused"&&Ze==="pause"&&Ut()},onTouch:()=>{_t=!0,Ee()},onStick:G=>{g.hidden=!G,G&&(g.style.left=`${G.x}px`,g.style.top=`${G.y}px`,g.firstElementChild.style.transform=`translate(${G.dx}px, ${G.dy}px)`)}});for(const G of at){const q=Ce("button",{type:"button",class:`toki-touch toki-touch-${G}`,text:Dn(t.actions[G])}),Q=le=>ce=>{ce.preventDefault(),qe.setTouchAction(G,le)};q.addEventListener("pointerdown",Q(!0));for(const le of["pointerup","pointercancel","pointerleave"])q.addEventListener(le,Q(!1));M.append(q)}let Be=!1;const Ct=()=>{var G;if(qe.device==="keyboard")try{const q=u.requestPointerLock();(G=q==null?void 0:q.catch)==null||G.call(q,()=>{})}catch{}},Tt=()=>{document.pointerLockElement&&document.exitPointerLock(),Be=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Be=!0:Be&&xe==="playing"&&(Be=!1,Dt())}),document.addEventListener("visibilitychange",()=>{document.hidden&&xe==="playing"&&Dt()}),u.addEventListener("pointerdown",G=>{window.focus(),xe==="playing"&&G.pointerType==="mouse"&&Ct()});const nt=t.setup(Ve),vt={};for(const G of t.options||[])vt[G.id]=((ie=G.choices[0])==null?void 0:ie.id)??"";let $t=0,Ye=0;const It=()=>{pe(),qe.releaseAll(),nt.start({...vt}),$t=0,Ye=0,N=0,xe="playing",fe(null),k.resume(),En.gameplayStart(),Ct(),P=!1,b=0},Dt=()=>{xe==="playing"&&(xe="paused",qe.releaseAll(),Tt(),k.suspend(),fe("pause"))},Ut=()=>{xe==="paused"&&(xe="playing",fe(null),k.resume(),Ct())},X=()=>{pe(),xe="title",k.resume(),fe("title")};En.onPause(()=>Dt()),En.onContinue(()=>{xe!=="ended"||he||!j0||!nt.resume||(qe.releaseAll(),nt.resume(),xe="playing",fe(null),k.resume())}),window.addEventListener("keydown",G=>{G.code!=="Enter"||G.repeat||Ze!=="title"&&Ze!=="ended"&&Ze!=="pause"||(G.preventDefault(),Ze==="pause"?Ut():It())});const Mt=G=>{var q;G&&(window.parent===window||(q=navigator.userActivation)!=null&&q.hasBeenActive)&&G.focus({preventScroll:!0})};let Ze=null,_t=!1;function Ee(){const G=_t&&Ze===null;M.hidden===G&&(V=null,te=!0),M.hidden=!G,w.hidden=!G}let lt="title";const Le=(G,q,Q,le=!1)=>Ce("button",{id:G,type:"button",class:le?"toki-button toki-primary":"toki-button",text:q,onclick:Q}),$e=(G,q,Q,le)=>Ce("div",{class:"toki-field"},[Ce("span",{class:"toki-label",text:G}),Ce("div",{class:"toki-segmented",role:"group","aria-label":G},q.map(ce=>Ce("button",{type:"button",class:"toki-segment","aria-pressed":String(Q()===ce.id),text:ce.label,onclick:()=>{le(ce.id),fe(Ze)}})))]),L=(G,q,Q,le,ce,ue)=>{const be=Ce("input",{type:"range",min:q,max:Q,step:le,value:ce,"aria-label":G,oninput:()=>{ue(Number(be.value)),s()}});return Ce("label",{class:"toki-field"},[Ce("span",{class:"toki-label",text:G}),be])},T=(G,q,Q)=>{const le=Ce("input",{type:"checkbox","aria-label":G,oninput:()=>{Q(le.checked),s()}});return le.checked=q,Ce("label",{class:"toki-field toki-toggle"},[Ce("span",{class:"toki-label",text:G}),le])},$=()=>wp.length>0&&En.hasStore()?Le("toki-store","Store",()=>En.openStore()):null;function fe(G){if(Ze=G,Ee(),x.hidden=G===null,x.dataset.screen=G??"",f.hidden=xe!=="playing"&&xe!=="paused",V=null,G===null){x.replaceChildren(),Mt(u);return}let q;if(G==="title")q=Ce("div",{class:"toki-panel toki-title"},[Ce("h1",{text:Dn(t.title)}),Ce("p",{class:"toki-tagline",text:Dn(t.tagline)}),Ce("p",{class:"toki-briefing",text:Dn(t.briefing)}),...(t.options||[]).map(Q=>$e(Dn(Q.label),Q.choices.map(le=>({id:le.id,label:Dn(le.label)})),()=>vt[Q.id],le=>{vt[Q.id]=le})),Ce("div",{class:"toki-row"},[Le("toki-play","Play",It,!0),$(),Le("toki-settings","Settings",()=>{lt="title",fe("settings")}),Le("toki-controls","Controls",()=>{lt="title",fe("controls")})])]);else if(G==="pause")q=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Paused"}),Ce("div",{class:"toki-column"},[Le("toki-resume","Resume",Ut,!0),$(),Le("toki-settings","Settings",()=>{lt="pause",fe("settings")}),Le("toki-controls","Controls",()=>{lt="pause",fe("controls")}),Le("toki-restart","Restart",It),Le("toki-title","Quit to title",X)])]);else if(G==="ended"){const Q=Math.max(0,Math.floor(nt.snapshot().score||0)),le=ce=>ce.toLocaleString("en-US");q=Ce("div",{class:`toki-panel toki-ended ${he?"toki-won":"toki-lost"}`},[Ce("p",{class:"toki-tagline",text:he?"Run complete":"Run over"}),Ce("h2",{text:Dn(Ne.title)||(he?"You made it":"Not this time")}),Ne.reason?Ce("p",{class:"toki-briefing",text:Dn(Ne.reason)}):null,Ce("div",{class:"toki-scoreline"},[Ce("div",{class:"toki-score"},[Ce("span",{class:"toki-label",text:"Score"}),Ce("strong",{text:le(Q)})]),Ce("div",{class:"toki-score toki-best"},[Ce("span",{class:"toki-label",text:Ne.newBest?"New best":"Best"}),Ce("strong",{text:le(Math.max(r,Q))})])]),Ne.results.length?Ce("dl",{class:"toki-results"},Ne.results.flatMap(ce=>[Ce("dt",{text:Dn(ce.label)}),Ce("dd",{text:Dn(ce.value)})])):null,Ce("div",{class:"toki-row"},[Le("toki-again","Play again",It,!0),!he&&j0&&nt.resume&&En.hasContinue()?Le("toki-continue","Continue",()=>En.offerContinue()):null,$(),Le("toki-title","Title",X)])])}else if(G==="settings")q=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Settings"}),L("Volume",0,1,.05,n.volume,Q=>{n.volume=Q,C.gain.value=Q}),L("Look sensitivity",.2,3,.1,n.sensitivity,Q=>{n.sensitivity=Q}),T("Invert look up and down",n.invertY,Q=>{n.invertY=Q}),$e("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,Q=>{n.quality=Q,S.shadowMap.enabled=Q!=="low",R=1,P=!1,b=0,D(),s()}),T("Reduce motion",n.reducedMotion,Q=>{n.reducedMotion=Q}),Ce("div",{class:"toki-row"},[Le("toki-back","Back",()=>fe(lt),!0)])]);else{const Q=[["Move",Z0[0][1],"Left stick"],["Look",Z0[1][1],"Right stick"],...at.map(le=>[t.actions[le],J0[le].keyboard,J0[le].controller]),["Pause","Esc or P","Start"]];q=Ce("div",{class:"toki-panel"},[Ce("h2",{text:"Controls"}),Ce("table",{class:"toki-table"},[Ce("thead",{},[Ce("tr",{},[Ce("th",{text:""}),Ce("th",{text:"Keyboard and mouse"}),Ce("th",{text:"Controller"})])]),Ce("tbody",{},Q.map(([le,ce,ue])=>Ce("tr",{},[Ce("th",{text:le}),Ce("td",{text:ce}),Ce("td",{text:ue})])))]),Ce("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ce("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ce("div",{class:"toki-row"},[Le("toki-back","Back",()=>fe(lt),!0)])])}x.replaceChildren(q),x.scrollTop=0,Mt(q.querySelector(".toki-primary"))}const ae=()=>{var Q;const G=e.clientWidth||1,q=e.clientHeight||1;D(),S.setSize(G,q,!1),nt.camera.aspect=G/q,nt.camera.updateProjectionMatrix(),c.width=G,c.height=q,V=null,te=!0,(Q=nt.resize)==null||Q.call(nt,G,q)};new ResizeObserver(ae).observe(e),ae();const _e=new Y,Se=new Y,ne=[];let se=performance.now(),ye=0,F=0;const oe=G=>{var U;const q=(G-se)/1e3;se=G;const Q=Math.min(Math.max(q,0),1/20);if(F+=1,te){te=!1;const j=de.layout();for(const me of ve)me(j)}xe==="playing"?(qe.beginFrame(Q),nt.update(Q,qe),$t+=1,Ye+=Q):(xe==="title"||xe==="ended")&&((U=nt.idle)==null||U.call(nt,Q)),S.info.reset(),nt.render?nt.render(S):S.render(nt.scene,nt.camera);const le=q>.25;xe!=="paused"&&!le&&(ne.push(q),ne.length>90&&ne.shift());const ce=ne.reduce((j,me)=>j+me,0)/Math.max(1,ne.length),ue=ce>0?1/ce:0;if(F%6===0&&k.state==="running"){I.getFloatTimeDomainData(B);let j=0;for(let me=0;me<B.length;me+=1)j+=B[me]*B[me];N=Math.max(N,Math.sqrt(j/B.length))}if(le)ye=0;else if(xe!=="paused"&&ne.length>=45&&!P){if(b>0)ue<b*1.1&&(P=!0,R=1,D(),ne.length=0),b=0,ye=0;else if(ye=ue<50?ye+q:0,ye>1.5&&R>.5){const j=R===1;j&&(b=ue),R=Math.max(.5,R*(j?.7:.85)),D(),ye=0,ne.length=0}}const be=nt.snapshot();nt.camera.getWorldPosition(Se),nt.camera.getWorldDirection(_e);const Xe={phase:xe,score:Math.max(0,Math.floor(be.score||0)),progress:Math.min(1,Math.max(0,be.progress||0)),health:Math.min(1,Math.max(0,be.health??1)),stats:be.stats||{},tick:$t,runSeconds:Ye,fps:ue,triangles:S.info.render.triangles,drawCalls:S.info.render.calls,shadows:S.shadowMap.enabled,audioPeak:N,camera:[Se.x,Se.y,Se.z],yaw:Math.atan2(_e.x,_e.z),pitch:Math.asin(Math.max(-1,Math.min(1,_e.y))),device:qe.device};En.report(Xe),F===2&&En.ready(),window.requestAnimationFrame(oe)};fe("title"),window.requestAnimationFrame(oe)}function tR(){const t=ia.useRef(null),e=ia.useRef(!1);return ia.useEffect(()=>{e.current||!t.current||(e.current=!0,eR(X2,t.current))},[]),fg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}m_(document.getElementById("root")).render(fg.jsx(tR,{}));
