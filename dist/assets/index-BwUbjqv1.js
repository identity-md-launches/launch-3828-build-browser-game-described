(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var $0={exports:{}},Wu={},K0={exports:{}},st={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Da=Symbol.for("react.element"),mx=Symbol.for("react.portal"),gx=Symbol.for("react.fragment"),vx=Symbol.for("react.strict_mode"),_x=Symbol.for("react.profiler"),xx=Symbol.for("react.provider"),yx=Symbol.for("react.context"),Sx=Symbol.for("react.forward_ref"),Mx=Symbol.for("react.suspense"),Ex=Symbol.for("react.memo"),wx=Symbol.for("react.lazy"),Rp=Symbol.iterator;function Tx(t){return t===null||typeof t!="object"?null:(t=Rp&&t[Rp]||t["@@iterator"],typeof t=="function"?t:null)}var Z0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},J0=Object.assign,Q0={};function _o(t,e,n){this.props=t,this.context=e,this.refs=Q0,this.updater=n||Z0}_o.prototype.isReactComponent={};_o.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};_o.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function j0(){}j0.prototype=_o.prototype;function fh(t,e,n){this.props=t,this.context=e,this.refs=Q0,this.updater=n||Z0}var dh=fh.prototype=new j0;dh.constructor=fh;J0(dh,_o.prototype);dh.isPureReactComponent=!0;var Cp=Array.isArray,eg=Object.prototype.hasOwnProperty,hh={current:null},tg={key:!0,ref:!0,__self:!0,__source:!0};function ng(t,e,n){var i,r={},s=null,o=null;if(e!=null)for(i in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)eg.call(e,i)&&!tg.hasOwnProperty(i)&&(r[i]=e[i]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];r.children=l}if(t&&t.defaultProps)for(i in a=t.defaultProps,a)r[i]===void 0&&(r[i]=a[i]);return{$$typeof:Da,type:t,key:s,ref:o,props:r,_owner:hh.current}}function Ax(t,e){return{$$typeof:Da,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function ph(t){return typeof t=="object"&&t!==null&&t.$$typeof===Da}function Rx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var bp=/\/+/g;function fc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Rx(""+t.key):e.toString(36)}function Bl(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Da:case mx:o=!0}}if(o)return o=t,r=r(o),t=i===""?"."+fc(o,0):i,Cp(r)?(n="",t!=null&&(n=t.replace(bp,"$&/")+"/"),Bl(r,e,n,"",function(u){return u})):r!=null&&(ph(r)&&(r=Ax(r,n+(!r.key||o&&o.key===r.key?"":(""+r.key).replace(bp,"$&/")+"/")+t)),e.push(r)),1;if(o=0,i=i===""?".":i+":",Cp(t))for(var a=0;a<t.length;a++){s=t[a];var l=i+fc(s,a);o+=Bl(s,e,n,l,r)}else if(l=Tx(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=i+fc(s,a++),o+=Bl(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Va(t,e,n){if(t==null)return t;var i=[],r=0;return Bl(t,i,"","",function(s){return e.call(n,s,r++)}),i}function Cx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Pn={current:null},Gl={transition:null},bx={ReactCurrentDispatcher:Pn,ReactCurrentBatchConfig:Gl,ReactCurrentOwner:hh};function ig(){throw Error("act(...) is not supported in production builds of React.")}st.Children={map:Va,forEach:function(t,e,n){Va(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Va(t,function(){e++}),e},toArray:function(t){return Va(t,function(e){return e})||[]},only:function(t){if(!ph(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};st.Component=_o;st.Fragment=gx;st.Profiler=_x;st.PureComponent=fh;st.StrictMode=vx;st.Suspense=Mx;st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bx;st.act=ig;st.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=J0({},t.props),r=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=hh.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)eg.call(e,l)&&!tg.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];i.children=a}return{$$typeof:Da,type:t.type,key:r,ref:s,props:i,_owner:o}};st.createContext=function(t){return t={$$typeof:yx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:xx,_context:t},t.Consumer=t};st.createElement=ng;st.createFactory=function(t){var e=ng.bind(null,t);return e.type=t,e};st.createRef=function(){return{current:null}};st.forwardRef=function(t){return{$$typeof:Sx,render:t}};st.isValidElement=ph;st.lazy=function(t){return{$$typeof:wx,_payload:{_status:-1,_result:t},_init:Cx}};st.memo=function(t,e){return{$$typeof:Ex,type:t,compare:e===void 0?null:e}};st.startTransition=function(t){var e=Gl.transition;Gl.transition={};try{t()}finally{Gl.transition=e}};st.unstable_act=ig;st.useCallback=function(t,e){return Pn.current.useCallback(t,e)};st.useContext=function(t){return Pn.current.useContext(t)};st.useDebugValue=function(){};st.useDeferredValue=function(t){return Pn.current.useDeferredValue(t)};st.useEffect=function(t,e){return Pn.current.useEffect(t,e)};st.useId=function(){return Pn.current.useId()};st.useImperativeHandle=function(t,e,n){return Pn.current.useImperativeHandle(t,e,n)};st.useInsertionEffect=function(t,e){return Pn.current.useInsertionEffect(t,e)};st.useLayoutEffect=function(t,e){return Pn.current.useLayoutEffect(t,e)};st.useMemo=function(t,e){return Pn.current.useMemo(t,e)};st.useReducer=function(t,e,n){return Pn.current.useReducer(t,e,n)};st.useRef=function(t){return Pn.current.useRef(t)};st.useState=function(t){return Pn.current.useState(t)};st.useSyncExternalStore=function(t,e,n){return Pn.current.useSyncExternalStore(t,e,n)};st.useTransition=function(){return Pn.current.useTransition()};st.version="18.3.1";K0.exports=st;var Qo=K0.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Px=Qo,Lx=Symbol.for("react.element"),Ix=Symbol.for("react.fragment"),Dx=Object.prototype.hasOwnProperty,Nx=Px.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ux={key:!0,ref:!0,__self:!0,__source:!0};function rg(t,e,n){var i,r={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(i in e)Dx.call(e,i)&&!Ux.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:Lx,type:t,key:s,ref:o,props:r,_owner:Nx.current}}Wu.Fragment=Ix;Wu.jsx=rg;Wu.jsxs=rg;$0.exports=Wu;var sg=$0.exports;const Fx="arcade-sdk",Ox="arcade-host",og=2,Sf=/^[a-z][a-z0-9-]{1,23}$/,ag=4096;let Hl={phase:"title",score:0,progress:0,health:1,stats:{},tick:0,runSeconds:0,fps:0,triangles:0,drawCalls:0,shadows:!1,audioPeak:0,camera:[0,0,0],yaw:0,pitch:0,device:"keyboard"},Pp=!1,Mf=new Set,Ef="",wf=null,jo=!1,Tf=null,Wo=!1,Vl="",Xo=null;function Zr(t){window.parent!==window&&window.parent.postMessage({ns:Fx,v:og,...t},"*")}window.addEventListener("message",t=>{if(window.parent===window||t.source!==window.parent)return;const e=t.data;!e||typeof e!="object"||e.ns!==Ox||e.v!==og||(e.type==="inventory"&&Array.isArray(e.owned)&&e.owned.length<=16?(Mf=new Set(e.owned.filter(n=>typeof n=="string"&&Sf.test(n))),typeof e.saved=="string"&&e.saved.length<=ag&&(Ef=e.saved),Wo=e.store===!0,Vl=typeof e.coin=="string"&&Sf.test(e.coin)?e.coin:"",Xo==null||Xo(),Xo=null):e.type==="continue"&&jo&&wf?(jo=!1,wf()):e.type==="pause"&&Tf&&Tf())});function kx(t=600){return window.parent===window?Promise.resolve():new Promise(e=>{const n=window.setTimeout(e,t);Xo=()=>{window.clearTimeout(n),e()},Zr({type:"hello"})})}const pn={ready(){Pp||(Pp=!0,Zr({type:"ready"}))},gameplayStart(){jo=!1,Zr({type:"gameplayStart"})},gameOver(t,e){jo=!e,Zr({type:"gameOver",score:Number.isFinite(t)?Math.max(0,Math.floor(t)):0,won:!!e})},report(t){Hl=t},owns(t){return Mf.has(t)},setOwnedForPreview(t){Mf=new Set(t.filter(e=>Sf.test(e)))},onContinue(t){wf=t},onPause(t){Tf=t},hasStore(){return Wo},hasContinue(){return Wo&&Vl!==""},openStore(){Wo&&Zr({type:"store"})},offerContinue(){Wo&&Vl&&jo&&Zr({type:"store",item:Vl})},loadSaved(){return Ef},save(t){t.length>ag||(Ef=t,Zr({type:"save",data:t}))}};Object.defineProperty(window,"__gameState",{value:()=>({...Hl,stats:{...Hl.stats},camera:[...Hl.camera]}),writable:!1,configurable:!1});var lg={exports:{}},Zn={},ug={exports:{}},cg={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,B){var Y=H.length;H.push(B);e:for(;0<Y;){var Q=Y-1>>>1,pe=H[Q];if(0<r(pe,B))H[Q]=B,H[Y]=pe,Y=Q;else break e}}function n(H){return H.length===0?null:H[0]}function i(H){if(H.length===0)return null;var B=H[0],Y=H.pop();if(Y!==B){H[0]=Y;e:for(var Q=0,pe=H.length,Le=pe>>>1;Q<Le;){var te=2*(Q+1)-1,he=H[te],Ee=te+1,Me=H[Ee];if(0>r(he,Y))Ee<pe&&0>r(Me,he)?(H[Q]=Me,H[Ee]=Y,Q=Ee):(H[Q]=he,H[te]=Y,Q=te);else if(Ee<pe&&0>r(Me,Y))H[Q]=Me,H[Ee]=Y,Q=Ee;else break e}}return B}function r(H,B){var Y=H.sortIndex-B.sortIndex;return Y!==0?Y:H.id-B.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],d=1,g=null,p=3,v=!1,S=!1,E=!1,x=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function m(H){for(var B=n(u);B!==null;){if(B.callback===null)i(u);else if(B.startTime<=H)i(u),B.sortIndex=B.expirationTime,e(l,B);else break;B=n(u)}}function y(H){if(E=!1,m(H),!S)if(n(l)!==null)S=!0,G(w);else{var B=n(u);B!==null&&z(y,B.startTime-H)}}function w(H,B){S=!1,E&&(E=!1,c(M),M=-1),v=!0;var Y=p;try{for(m(B),g=n(l);g!==null&&(!(g.expirationTime>B)||H&&!P());){var Q=g.callback;if(typeof Q=="function"){g.callback=null,p=g.priorityLevel;var pe=Q(g.expirationTime<=B);B=t.unstable_now(),typeof pe=="function"?g.callback=pe:g===n(l)&&i(l),m(B)}else i(l);g=n(l)}if(g!==null)var Le=!0;else{var te=n(u);te!==null&&z(y,te.startTime-B),Le=!1}return Le}finally{g=null,p=Y,v=!1}}var _=!1,f=null,M=-1,T=5,C=-1;function P(){return!(t.unstable_now()-C<T)}function b(){if(f!==null){var H=t.unstable_now();C=H;var B=!0;try{B=f(!0,H)}finally{B?N():(_=!1,f=null)}}else _=!1}var N;if(typeof h=="function")N=function(){h(b)};else if(typeof MessageChannel<"u"){var L=new MessageChannel,U=L.port2;L.port1.onmessage=b,N=function(){U.postMessage(null)}}else N=function(){x(b,0)};function G(H){f=H,_||(_=!0,N())}function z(H,B){M=x(function(){H(t.unstable_now())},B)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){S||v||(S=!0,G(w))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return p},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(H){switch(p){case 1:case 2:case 3:var B=3;break;default:B=p}var Y=p;p=B;try{return H()}finally{p=Y}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,B){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var Y=p;p=H;try{return B()}finally{p=Y}},t.unstable_scheduleCallback=function(H,B,Y){var Q=t.unstable_now();switch(typeof Y=="object"&&Y!==null?(Y=Y.delay,Y=typeof Y=="number"&&0<Y?Q+Y:Q):Y=Q,H){case 1:var pe=-1;break;case 2:pe=250;break;case 5:pe=1073741823;break;case 4:pe=1e4;break;default:pe=5e3}return pe=Y+pe,H={id:d++,callback:B,priorityLevel:H,startTime:Y,expirationTime:pe,sortIndex:-1},Y>Q?(H.sortIndex=Y,e(u,H),n(l)===null&&H===n(u)&&(E?(c(M),M=-1):E=!0,z(y,Y-Q))):(H.sortIndex=pe,e(l,H),S||v||(S=!0,G(w))),H},t.unstable_shouldYield=P,t.unstable_wrapCallback=function(H){var B=p;return function(){var Y=p;p=B;try{return H.apply(this,arguments)}finally{p=Y}}}})(cg);ug.exports=cg;var zx=ug.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bx=Qo,Kn=zx;function xe(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var fg=new Set,ca={};function ms(t,e){so(t,e),so(t+"Capture",e)}function so(t,e){for(ca[t]=e,t=0;t<e.length;t++)fg.add(e[t])}var er=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Af=Object.prototype.hasOwnProperty,Gx=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Lp={},Ip={};function Hx(t){return Af.call(Ip,t)?!0:Af.call(Lp,t)?!1:Gx.test(t)?Ip[t]=!0:(Lp[t]=!0,!1)}function Vx(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Wx(t,e,n,i){if(e===null||typeof e>"u"||Vx(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Ln(t,e,n,i,r,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){cn[t]=new Ln(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];cn[e]=new Ln(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){cn[t]=new Ln(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){cn[t]=new Ln(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){cn[t]=new Ln(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){cn[t]=new Ln(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){cn[t]=new Ln(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){cn[t]=new Ln(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){cn[t]=new Ln(t,5,!1,t.toLowerCase(),null,!1,!1)});var mh=/[\-:]([a-z])/g;function gh(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(mh,gh);cn[e]=new Ln(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(mh,gh);cn[e]=new Ln(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(mh,gh);cn[e]=new Ln(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){cn[t]=new Ln(t,1,!1,t.toLowerCase(),null,!1,!1)});cn.xlinkHref=new Ln("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){cn[t]=new Ln(t,1,!1,t.toLowerCase(),null,!0,!0)});function vh(t,e,n,i){var r=cn.hasOwnProperty(e)?cn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Wx(e,n,r,i)&&(n=null),i||r===null?Hx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var rr=Bx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Wa=Symbol.for("react.element"),zs=Symbol.for("react.portal"),Bs=Symbol.for("react.fragment"),_h=Symbol.for("react.strict_mode"),Rf=Symbol.for("react.profiler"),dg=Symbol.for("react.provider"),hg=Symbol.for("react.context"),xh=Symbol.for("react.forward_ref"),Cf=Symbol.for("react.suspense"),bf=Symbol.for("react.suspense_list"),yh=Symbol.for("react.memo"),mr=Symbol.for("react.lazy"),pg=Symbol.for("react.offscreen"),Dp=Symbol.iterator;function To(t){return t===null||typeof t!="object"?null:(t=Dp&&t[Dp]||t["@@iterator"],typeof t=="function"?t:null)}var Bt=Object.assign,dc;function Yo(t){if(dc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);dc=e&&e[1]||""}return`
`+dc+t}var hc=!1;function pc(t,e){if(!t||hc)return"";hc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var i=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){i=u}t.call(e.prototype)}else{try{throw Error()}catch(u){i=u}t()}}catch(u){if(u&&i&&typeof u.stack=="string"){for(var r=u.stack.split(`
`),s=i.stack.split(`
`),o=r.length-1,a=s.length-1;1<=o&&0<=a&&r[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(r[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||r[o]!==s[a]){var l=`
`+r[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{hc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Yo(t):""}function Xx(t){switch(t.tag){case 5:return Yo(t.type);case 16:return Yo("Lazy");case 13:return Yo("Suspense");case 19:return Yo("SuspenseList");case 0:case 2:case 15:return t=pc(t.type,!1),t;case 11:return t=pc(t.type.render,!1),t;case 1:return t=pc(t.type,!0),t;default:return""}}function Pf(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Bs:return"Fragment";case zs:return"Portal";case Rf:return"Profiler";case _h:return"StrictMode";case Cf:return"Suspense";case bf:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case hg:return(t.displayName||"Context")+".Consumer";case dg:return(t._context.displayName||"Context")+".Provider";case xh:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case yh:return e=t.displayName||null,e!==null?e:Pf(t.type)||"Memo";case mr:e=t._payload,t=t._init;try{return Pf(t(e))}catch{}}return null}function Yx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Pf(e);case 8:return e===_h?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Nr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function mg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function qx(t){var e=mg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(o){i=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(o){i=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Xa(t){t._valueTracker||(t._valueTracker=qx(t))}function gg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=mg(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function au(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Lf(t,e){var n=e.checked;return Bt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Np(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Nr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function vg(t,e){e=e.checked,e!=null&&vh(t,"checked",e,!1)}function If(t,e){vg(t,e);var n=Nr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Df(t,e.type,n):e.hasOwnProperty("defaultValue")&&Df(t,e.type,Nr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Up(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Df(t,e,n){(e!=="number"||au(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var qo=Array.isArray;function Js(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Nr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function Nf(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(xe(91));return Bt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Fp(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(xe(92));if(qo(n)){if(1<n.length)throw Error(xe(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Nr(n)}}function _g(t,e){var n=Nr(e.value),i=Nr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Op(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function xg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Uf(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?xg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Ya,yg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Ya=Ya||document.createElement("div"),Ya.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Ya.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function fa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ea={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$x=["Webkit","ms","Moz","O"];Object.keys(ea).forEach(function(t){$x.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ea[e]=ea[t]})});function Sg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ea.hasOwnProperty(t)&&ea[t]?(""+e).trim():e+"px"}function Mg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Sg(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var Kx=Bt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Ff(t,e){if(e){if(Kx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(xe(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(xe(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(xe(61))}if(e.style!=null&&typeof e.style!="object")throw Error(xe(62))}}function Of(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kf=null;function Sh(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var zf=null,Qs=null,js=null;function kp(t){if(t=Fa(t)){if(typeof zf!="function")throw Error(xe(280));var e=t.stateNode;e&&(e=Ku(e),zf(t.stateNode,t.type,e))}}function Eg(t){Qs?js?js.push(t):js=[t]:Qs=t}function wg(){if(Qs){var t=Qs,e=js;if(js=Qs=null,kp(t),e)for(t=0;t<e.length;t++)kp(e[t])}}function Tg(t,e){return t(e)}function Ag(){}var mc=!1;function Rg(t,e,n){if(mc)return t(e,n);mc=!0;try{return Tg(t,e,n)}finally{mc=!1,(Qs!==null||js!==null)&&(Ag(),wg())}}function da(t,e){var n=t.stateNode;if(n===null)return null;var i=Ku(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(xe(231,e,typeof n));return n}var Bf=!1;if(er)try{var Ao={};Object.defineProperty(Ao,"passive",{get:function(){Bf=!0}}),window.addEventListener("test",Ao,Ao),window.removeEventListener("test",Ao,Ao)}catch{Bf=!1}function Zx(t,e,n,i,r,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(d){this.onError(d)}}var ta=!1,lu=null,uu=!1,Gf=null,Jx={onError:function(t){ta=!0,lu=t}};function Qx(t,e,n,i,r,s,o,a,l){ta=!1,lu=null,Zx.apply(Jx,arguments)}function jx(t,e,n,i,r,s,o,a,l){if(Qx.apply(this,arguments),ta){if(ta){var u=lu;ta=!1,lu=null}else throw Error(xe(198));uu||(uu=!0,Gf=u)}}function gs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Cg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function zp(t){if(gs(t)!==t)throw Error(xe(188))}function ey(t){var e=t.alternate;if(!e){if(e=gs(t),e===null)throw Error(xe(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return zp(r),t;if(s===i)return zp(r),e;s=s.sibling}throw Error(xe(188))}if(n.return!==i.return)n=r,i=s;else{for(var o=!1,a=r.child;a;){if(a===n){o=!0,n=r,i=s;break}if(a===i){o=!0,i=r,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,i=r;break}if(a===i){o=!0,i=s,n=r;break}a=a.sibling}if(!o)throw Error(xe(189))}}if(n.alternate!==i)throw Error(xe(190))}if(n.tag!==3)throw Error(xe(188));return n.stateNode.current===n?t:e}function bg(t){return t=ey(t),t!==null?Pg(t):null}function Pg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=Pg(t);if(e!==null)return e;t=t.sibling}return null}var Lg=Kn.unstable_scheduleCallback,Bp=Kn.unstable_cancelCallback,ty=Kn.unstable_shouldYield,ny=Kn.unstable_requestPaint,Vt=Kn.unstable_now,iy=Kn.unstable_getCurrentPriorityLevel,Mh=Kn.unstable_ImmediatePriority,Ig=Kn.unstable_UserBlockingPriority,cu=Kn.unstable_NormalPriority,ry=Kn.unstable_LowPriority,Dg=Kn.unstable_IdlePriority,Xu=null,Li=null;function sy(t){if(Li&&typeof Li.onCommitFiberRoot=="function")try{Li.onCommitFiberRoot(Xu,t,void 0,(t.current.flags&128)===128)}catch{}}var yi=Math.clz32?Math.clz32:ly,oy=Math.log,ay=Math.LN2;function ly(t){return t>>>=0,t===0?32:31-(oy(t)/ay|0)|0}var qa=64,$a=4194304;function $o(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function fu(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~r;a!==0?i=$o(a):(s&=o,s!==0&&(i=$o(s)))}else o=n&~r,o!==0?i=$o(o):s!==0&&(i=$o(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-yi(e),r=1<<n,i|=t[n],e&=~r;return i}function uy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function cy(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-yi(s),a=1<<o,l=r[o];l===-1?(!(a&n)||a&i)&&(r[o]=uy(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Hf(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Ng(){var t=qa;return qa<<=1,!(qa&4194240)&&(qa=64),t}function gc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Na(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-yi(e),t[e]=n}function fy(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-yi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Eh(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-yi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var Mt=0;function Ug(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Fg,wh,Og,kg,zg,Vf=!1,Ka=[],Ar=null,Rr=null,Cr=null,ha=new Map,pa=new Map,_r=[],dy="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Gp(t,e){switch(t){case"focusin":case"focusout":Ar=null;break;case"dragenter":case"dragleave":Rr=null;break;case"mouseover":case"mouseout":Cr=null;break;case"pointerover":case"pointerout":ha.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":pa.delete(e.pointerId)}}function Ro(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Fa(e),e!==null&&wh(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function hy(t,e,n,i,r){switch(e){case"focusin":return Ar=Ro(Ar,t,e,n,i,r),!0;case"dragenter":return Rr=Ro(Rr,t,e,n,i,r),!0;case"mouseover":return Cr=Ro(Cr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return ha.set(s,Ro(ha.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,pa.set(s,Ro(pa.get(s)||null,t,e,n,i,r)),!0}return!1}function Bg(t){var e=ts(t.target);if(e!==null){var n=gs(e);if(n!==null){if(e=n.tag,e===13){if(e=Cg(n),e!==null){t.blockedOn=e,zg(t.priority,function(){Og(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Wl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Wf(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);kf=i,n.target.dispatchEvent(i),kf=null}else return e=Fa(n),e!==null&&wh(e),t.blockedOn=n,!1;e.shift()}return!0}function Hp(t,e,n){Wl(t)&&n.delete(e)}function py(){Vf=!1,Ar!==null&&Wl(Ar)&&(Ar=null),Rr!==null&&Wl(Rr)&&(Rr=null),Cr!==null&&Wl(Cr)&&(Cr=null),ha.forEach(Hp),pa.forEach(Hp)}function Co(t,e){t.blockedOn===e&&(t.blockedOn=null,Vf||(Vf=!0,Kn.unstable_scheduleCallback(Kn.unstable_NormalPriority,py)))}function ma(t){function e(r){return Co(r,t)}if(0<Ka.length){Co(Ka[0],t);for(var n=1;n<Ka.length;n++){var i=Ka[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ar!==null&&Co(Ar,t),Rr!==null&&Co(Rr,t),Cr!==null&&Co(Cr,t),ha.forEach(e),pa.forEach(e),n=0;n<_r.length;n++)i=_r[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<_r.length&&(n=_r[0],n.blockedOn===null);)Bg(n),n.blockedOn===null&&_r.shift()}var eo=rr.ReactCurrentBatchConfig,du=!0;function my(t,e,n,i){var r=Mt,s=eo.transition;eo.transition=null;try{Mt=1,Th(t,e,n,i)}finally{Mt=r,eo.transition=s}}function gy(t,e,n,i){var r=Mt,s=eo.transition;eo.transition=null;try{Mt=4,Th(t,e,n,i)}finally{Mt=r,eo.transition=s}}function Th(t,e,n,i){if(du){var r=Wf(t,e,n,i);if(r===null)Ac(t,e,i,hu,n),Gp(t,i);else if(hy(r,t,e,n,i))i.stopPropagation();else if(Gp(t,i),e&4&&-1<dy.indexOf(t)){for(;r!==null;){var s=Fa(r);if(s!==null&&Fg(s),s=Wf(t,e,n,i),s===null&&Ac(t,e,i,hu,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Ac(t,e,i,null,n)}}var hu=null;function Wf(t,e,n,i){if(hu=null,t=Sh(i),t=ts(t),t!==null)if(e=gs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Cg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return hu=t,null}function Gg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(iy()){case Mh:return 1;case Ig:return 4;case cu:case ry:return 16;case Dg:return 536870912;default:return 16}default:return 16}}var Sr=null,Ah=null,Xl=null;function Hg(){if(Xl)return Xl;var t,e=Ah,n=e.length,i,r="value"in Sr?Sr.value:Sr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var o=n-t;for(i=1;i<=o&&e[n-i]===r[s-i];i++);return Xl=r.slice(t,1<i?1-i:void 0)}function Yl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Za(){return!0}function Vp(){return!1}function Jn(t){function e(n,i,r,s,o){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Za:Vp,this.isPropagationStopped=Vp,this}return Bt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Za)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Za)},persist:function(){},isPersistent:Za}),e}var xo={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Rh=Jn(xo),Ua=Bt({},xo,{view:0,detail:0}),vy=Jn(Ua),vc,_c,bo,Yu=Bt({},Ua,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ch,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==bo&&(bo&&t.type==="mousemove"?(vc=t.screenX-bo.screenX,_c=t.screenY-bo.screenY):_c=vc=0,bo=t),vc)},movementY:function(t){return"movementY"in t?t.movementY:_c}}),Wp=Jn(Yu),_y=Bt({},Yu,{dataTransfer:0}),xy=Jn(_y),yy=Bt({},Ua,{relatedTarget:0}),xc=Jn(yy),Sy=Bt({},xo,{animationName:0,elapsedTime:0,pseudoElement:0}),My=Jn(Sy),Ey=Bt({},xo,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),wy=Jn(Ey),Ty=Bt({},xo,{data:0}),Xp=Jn(Ty),Ay={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ry={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Cy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function by(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Cy[t])?!!e[t]:!1}function Ch(){return by}var Py=Bt({},Ua,{key:function(t){if(t.key){var e=Ay[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Yl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ry[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ch,charCode:function(t){return t.type==="keypress"?Yl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Yl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Ly=Jn(Py),Iy=Bt({},Yu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yp=Jn(Iy),Dy=Bt({},Ua,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ch}),Ny=Jn(Dy),Uy=Bt({},xo,{propertyName:0,elapsedTime:0,pseudoElement:0}),Fy=Jn(Uy),Oy=Bt({},Yu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),ky=Jn(Oy),zy=[9,13,27,32],bh=er&&"CompositionEvent"in window,na=null;er&&"documentMode"in document&&(na=document.documentMode);var By=er&&"TextEvent"in window&&!na,Vg=er&&(!bh||na&&8<na&&11>=na),qp=" ",$p=!1;function Wg(t,e){switch(t){case"keyup":return zy.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Gs=!1;function Gy(t,e){switch(t){case"compositionend":return Xg(e);case"keypress":return e.which!==32?null:($p=!0,qp);case"textInput":return t=e.data,t===qp&&$p?null:t;default:return null}}function Hy(t,e){if(Gs)return t==="compositionend"||!bh&&Wg(t,e)?(t=Hg(),Xl=Ah=Sr=null,Gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Vg&&e.locale!=="ko"?null:e.data;default:return null}}var Vy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Kp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Vy[t.type]:e==="textarea"}function Yg(t,e,n,i){Eg(i),e=pu(e,"onChange"),0<e.length&&(n=new Rh("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var ia=null,ga=null;function Wy(t){iv(t,0)}function qu(t){var e=Ws(t);if(gg(e))return t}function Xy(t,e){if(t==="change")return e}var qg=!1;if(er){var yc;if(er){var Sc="oninput"in document;if(!Sc){var Zp=document.createElement("div");Zp.setAttribute("oninput","return;"),Sc=typeof Zp.oninput=="function"}yc=Sc}else yc=!1;qg=yc&&(!document.documentMode||9<document.documentMode)}function Jp(){ia&&(ia.detachEvent("onpropertychange",$g),ga=ia=null)}function $g(t){if(t.propertyName==="value"&&qu(ga)){var e=[];Yg(e,ga,t,Sh(t)),Rg(Wy,e)}}function Yy(t,e,n){t==="focusin"?(Jp(),ia=e,ga=n,ia.attachEvent("onpropertychange",$g)):t==="focusout"&&Jp()}function qy(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return qu(ga)}function $y(t,e){if(t==="click")return qu(e)}function Ky(t,e){if(t==="input"||t==="change")return qu(e)}function Zy(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Mi=typeof Object.is=="function"?Object.is:Zy;function va(t,e){if(Mi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Af.call(e,r)||!Mi(t[r],e[r]))return!1}return!0}function Qp(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function jp(t,e){var n=Qp(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qp(n)}}function Kg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Kg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Zg(){for(var t=window,e=au();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=au(t.document)}return e}function Ph(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Jy(t){var e=Zg(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Kg(n.ownerDocument.documentElement,n)){if(i!==null&&Ph(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=jp(n,s);var o=jp(n,i);r&&o&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Qy=er&&"documentMode"in document&&11>=document.documentMode,Hs=null,Xf=null,ra=null,Yf=!1;function em(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Yf||Hs==null||Hs!==au(i)||(i=Hs,"selectionStart"in i&&Ph(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ra&&va(ra,i)||(ra=i,i=pu(Xf,"onSelect"),0<i.length&&(e=new Rh("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Hs)))}function Ja(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Vs={animationend:Ja("Animation","AnimationEnd"),animationiteration:Ja("Animation","AnimationIteration"),animationstart:Ja("Animation","AnimationStart"),transitionend:Ja("Transition","TransitionEnd")},Mc={},Jg={};er&&(Jg=document.createElement("div").style,"AnimationEvent"in window||(delete Vs.animationend.animation,delete Vs.animationiteration.animation,delete Vs.animationstart.animation),"TransitionEvent"in window||delete Vs.transitionend.transition);function $u(t){if(Mc[t])return Mc[t];if(!Vs[t])return t;var e=Vs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Jg)return Mc[t]=e[n];return t}var Qg=$u("animationend"),jg=$u("animationiteration"),ev=$u("animationstart"),tv=$u("transitionend"),nv=new Map,tm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function kr(t,e){nv.set(t,e),ms(e,[t])}for(var Ec=0;Ec<tm.length;Ec++){var wc=tm[Ec],jy=wc.toLowerCase(),eS=wc[0].toUpperCase()+wc.slice(1);kr(jy,"on"+eS)}kr(Qg,"onAnimationEnd");kr(jg,"onAnimationIteration");kr(ev,"onAnimationStart");kr("dblclick","onDoubleClick");kr("focusin","onFocus");kr("focusout","onBlur");kr(tv,"onTransitionEnd");so("onMouseEnter",["mouseout","mouseover"]);so("onMouseLeave",["mouseout","mouseover"]);so("onPointerEnter",["pointerout","pointerover"]);so("onPointerLeave",["pointerout","pointerover"]);ms("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ms("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ms("onBeforeInput",["compositionend","keypress","textInput","paste"]);ms("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ms("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ms("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),tS=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ko));function nm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,jx(i,e,void 0,t),t.currentTarget=null}function iv(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var o=i.length-1;0<=o;o--){var a=i[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&r.isPropagationStopped())break e;nm(r,a,u),s=l}else for(o=0;o<i.length;o++){if(a=i[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&r.isPropagationStopped())break e;nm(r,a,u),s=l}}}if(uu)throw t=Gf,uu=!1,Gf=null,t}function Lt(t,e){var n=e[Jf];n===void 0&&(n=e[Jf]=new Set);var i=t+"__bubble";n.has(i)||(rv(e,t,2,!1),n.add(i))}function Tc(t,e,n){var i=0;e&&(i|=4),rv(n,t,i,e)}var Qa="_reactListening"+Math.random().toString(36).slice(2);function _a(t){if(!t[Qa]){t[Qa]=!0,fg.forEach(function(n){n!=="selectionchange"&&(tS.has(n)||Tc(n,!1,t),Tc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Qa]||(e[Qa]=!0,Tc("selectionchange",!1,e))}}function rv(t,e,n,i){switch(Gg(e)){case 1:var r=my;break;case 4:r=gy;break;default:r=Th}n=r.bind(null,e,n,t),r=void 0,!Bf||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Ac(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var o=i.tag;if(o===3||o===4){var a=i.stateNode.containerInfo;if(a===r||a.nodeType===8&&a.parentNode===r)break;if(o===4)for(o=i.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;o=o.return}for(;a!==null;){if(o=ts(a),o===null)return;if(l=o.tag,l===5||l===6){i=s=o;continue e}a=a.parentNode}}i=i.return}Rg(function(){var u=s,d=Sh(n),g=[];e:{var p=nv.get(t);if(p!==void 0){var v=Rh,S=t;switch(t){case"keypress":if(Yl(n)===0)break e;case"keydown":case"keyup":v=Ly;break;case"focusin":S="focus",v=xc;break;case"focusout":S="blur",v=xc;break;case"beforeblur":case"afterblur":v=xc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=Wp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=xy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=Ny;break;case Qg:case jg:case ev:v=My;break;case tv:v=Fy;break;case"scroll":v=vy;break;case"wheel":v=ky;break;case"copy":case"cut":case"paste":v=wy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Yp}var E=(e&4)!==0,x=!E&&t==="scroll",c=E?p!==null?p+"Capture":null:p;E=[];for(var h=u,m;h!==null;){m=h;var y=m.stateNode;if(m.tag===5&&y!==null&&(m=y,c!==null&&(y=da(h,c),y!=null&&E.push(xa(h,y,m)))),x)break;h=h.return}0<E.length&&(p=new v(p,S,null,n,d),g.push({event:p,listeners:E}))}}if(!(e&7)){e:{if(p=t==="mouseover"||t==="pointerover",v=t==="mouseout"||t==="pointerout",p&&n!==kf&&(S=n.relatedTarget||n.fromElement)&&(ts(S)||S[tr]))break e;if((v||p)&&(p=d.window===d?d:(p=d.ownerDocument)?p.defaultView||p.parentWindow:window,v?(S=n.relatedTarget||n.toElement,v=u,S=S?ts(S):null,S!==null&&(x=gs(S),S!==x||S.tag!==5&&S.tag!==6)&&(S=null)):(v=null,S=u),v!==S)){if(E=Wp,y="onMouseLeave",c="onMouseEnter",h="mouse",(t==="pointerout"||t==="pointerover")&&(E=Yp,y="onPointerLeave",c="onPointerEnter",h="pointer"),x=v==null?p:Ws(v),m=S==null?p:Ws(S),p=new E(y,h+"leave",v,n,d),p.target=x,p.relatedTarget=m,y=null,ts(d)===u&&(E=new E(c,h+"enter",S,n,d),E.target=m,E.relatedTarget=x,y=E),x=y,v&&S)t:{for(E=v,c=S,h=0,m=E;m;m=ys(m))h++;for(m=0,y=c;y;y=ys(y))m++;for(;0<h-m;)E=ys(E),h--;for(;0<m-h;)c=ys(c),m--;for(;h--;){if(E===c||c!==null&&E===c.alternate)break t;E=ys(E),c=ys(c)}E=null}else E=null;v!==null&&im(g,p,v,E,!1),S!==null&&x!==null&&im(g,x,S,E,!0)}}e:{if(p=u?Ws(u):window,v=p.nodeName&&p.nodeName.toLowerCase(),v==="select"||v==="input"&&p.type==="file")var w=Xy;else if(Kp(p))if(qg)w=Ky;else{w=qy;var _=Yy}else(v=p.nodeName)&&v.toLowerCase()==="input"&&(p.type==="checkbox"||p.type==="radio")&&(w=$y);if(w&&(w=w(t,u))){Yg(g,w,n,d);break e}_&&_(t,p,u),t==="focusout"&&(_=p._wrapperState)&&_.controlled&&p.type==="number"&&Df(p,"number",p.value)}switch(_=u?Ws(u):window,t){case"focusin":(Kp(_)||_.contentEditable==="true")&&(Hs=_,Xf=u,ra=null);break;case"focusout":ra=Xf=Hs=null;break;case"mousedown":Yf=!0;break;case"contextmenu":case"mouseup":case"dragend":Yf=!1,em(g,n,d);break;case"selectionchange":if(Qy)break;case"keydown":case"keyup":em(g,n,d)}var f;if(bh)e:{switch(t){case"compositionstart":var M="onCompositionStart";break e;case"compositionend":M="onCompositionEnd";break e;case"compositionupdate":M="onCompositionUpdate";break e}M=void 0}else Gs?Wg(t,n)&&(M="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(Vg&&n.locale!=="ko"&&(Gs||M!=="onCompositionStart"?M==="onCompositionEnd"&&Gs&&(f=Hg()):(Sr=d,Ah="value"in Sr?Sr.value:Sr.textContent,Gs=!0)),_=pu(u,M),0<_.length&&(M=new Xp(M,t,null,n,d),g.push({event:M,listeners:_}),f?M.data=f:(f=Xg(n),f!==null&&(M.data=f)))),(f=By?Gy(t,n):Hy(t,n))&&(u=pu(u,"onBeforeInput"),0<u.length&&(d=new Xp("onBeforeInput","beforeinput",null,n,d),g.push({event:d,listeners:u}),d.data=f))}iv(g,e)})}function xa(t,e,n){return{instance:t,listener:e,currentTarget:n}}function pu(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=da(t,n),s!=null&&i.unshift(xa(t,s,r)),s=da(t,e),s!=null&&i.push(xa(t,s,r))),t=t.return}return i}function ys(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function im(t,e,n,i,r){for(var s=e._reactName,o=[];n!==null&&n!==i;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===i)break;a.tag===5&&u!==null&&(a=u,r?(l=da(n,s),l!=null&&o.unshift(xa(n,l,a))):r||(l=da(n,s),l!=null&&o.push(xa(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var nS=/\r\n?/g,iS=/\u0000|\uFFFD/g;function rm(t){return(typeof t=="string"?t:""+t).replace(nS,`
`).replace(iS,"")}function ja(t,e,n){if(e=rm(e),rm(t)!==e&&n)throw Error(xe(425))}function mu(){}var qf=null,$f=null;function Kf(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Zf=typeof setTimeout=="function"?setTimeout:void 0,rS=typeof clearTimeout=="function"?clearTimeout:void 0,sm=typeof Promise=="function"?Promise:void 0,sS=typeof queueMicrotask=="function"?queueMicrotask:typeof sm<"u"?function(t){return sm.resolve(null).then(t).catch(oS)}:Zf;function oS(t){setTimeout(function(){throw t})}function Rc(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),ma(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);ma(e)}function br(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function om(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var yo=Math.random().toString(36).slice(2),bi="__reactFiber$"+yo,ya="__reactProps$"+yo,tr="__reactContainer$"+yo,Jf="__reactEvents$"+yo,aS="__reactListeners$"+yo,lS="__reactHandles$"+yo;function ts(t){var e=t[bi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[tr]||n[bi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=om(t);t!==null;){if(n=t[bi])return n;t=om(t)}return e}t=n,n=t.parentNode}return null}function Fa(t){return t=t[bi]||t[tr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ws(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(xe(33))}function Ku(t){return t[ya]||null}var Qf=[],Xs=-1;function zr(t){return{current:t}}function It(t){0>Xs||(t.current=Qf[Xs],Qf[Xs]=null,Xs--)}function Pt(t,e){Xs++,Qf[Xs]=t.current,t.current=e}var Ur={},Sn=zr(Ur),Un=zr(!1),as=Ur;function oo(t,e){var n=t.type.contextTypes;if(!n)return Ur;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Fn(t){return t=t.childContextTypes,t!=null}function gu(){It(Un),It(Sn)}function am(t,e,n){if(Sn.current!==Ur)throw Error(xe(168));Pt(Sn,e),Pt(Un,n)}function sv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(xe(108,Yx(t)||"Unknown",r));return Bt({},n,i)}function vu(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ur,as=Sn.current,Pt(Sn,t),Pt(Un,Un.current),!0}function lm(t,e,n){var i=t.stateNode;if(!i)throw Error(xe(169));n?(t=sv(t,e,as),i.__reactInternalMemoizedMergedChildContext=t,It(Un),It(Sn),Pt(Sn,t)):It(Un),Pt(Un,n)}var qi=null,Zu=!1,Cc=!1;function ov(t){qi===null?qi=[t]:qi.push(t)}function uS(t){Zu=!0,ov(t)}function Br(){if(!Cc&&qi!==null){Cc=!0;var t=0,e=Mt;try{var n=qi;for(Mt=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}qi=null,Zu=!1}catch(r){throw qi!==null&&(qi=qi.slice(t+1)),Lg(Mh,Br),r}finally{Mt=e,Cc=!1}}return null}var Ys=[],qs=0,_u=null,xu=0,ei=[],ti=0,ls=null,$i=1,Ki="";function Jr(t,e){Ys[qs++]=xu,Ys[qs++]=_u,_u=t,xu=e}function av(t,e,n){ei[ti++]=$i,ei[ti++]=Ki,ei[ti++]=ls,ls=t;var i=$i;t=Ki;var r=32-yi(i)-1;i&=~(1<<r),n+=1;var s=32-yi(e)+r;if(30<s){var o=r-r%5;s=(i&(1<<o)-1).toString(32),i>>=o,r-=o,$i=1<<32-yi(e)+r|n<<r|i,Ki=s+t}else $i=1<<s|n<<r|i,Ki=t}function Lh(t){t.return!==null&&(Jr(t,1),av(t,1,0))}function Ih(t){for(;t===_u;)_u=Ys[--qs],Ys[qs]=null,xu=Ys[--qs],Ys[qs]=null;for(;t===ls;)ls=ei[--ti],ei[ti]=null,Ki=ei[--ti],ei[ti]=null,$i=ei[--ti],ei[ti]=null}var qn=null,Yn=null,Dt=!1,vi=null;function lv(t,e){var n=ii(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function um(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,qn=t,Yn=br(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,qn=t,Yn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ls!==null?{id:$i,overflow:Ki}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ii(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,qn=t,Yn=null,!0):!1;default:return!1}}function jf(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ed(t){if(Dt){var e=Yn;if(e){var n=e;if(!um(t,e)){if(jf(t))throw Error(xe(418));e=br(n.nextSibling);var i=qn;e&&um(t,e)?lv(i,n):(t.flags=t.flags&-4097|2,Dt=!1,qn=t)}}else{if(jf(t))throw Error(xe(418));t.flags=t.flags&-4097|2,Dt=!1,qn=t}}}function cm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;qn=t}function el(t){if(t!==qn)return!1;if(!Dt)return cm(t),Dt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Kf(t.type,t.memoizedProps)),e&&(e=Yn)){if(jf(t))throw uv(),Error(xe(418));for(;e;)lv(t,e),e=br(e.nextSibling)}if(cm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(xe(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Yn=br(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Yn=null}}else Yn=qn?br(t.stateNode.nextSibling):null;return!0}function uv(){for(var t=Yn;t;)t=br(t.nextSibling)}function ao(){Yn=qn=null,Dt=!1}function Dh(t){vi===null?vi=[t]:vi.push(t)}var cS=rr.ReactCurrentBatchConfig;function Po(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(xe(309));var i=n.stateNode}if(!i)throw Error(xe(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=r.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(xe(284));if(!n._owner)throw Error(xe(290,t))}return t}function tl(t,e){throw t=Object.prototype.toString.call(e),Error(xe(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function fm(t){var e=t._init;return e(t._payload)}function cv(t){function e(c,h){if(t){var m=c.deletions;m===null?(c.deletions=[h],c.flags|=16):m.push(h)}}function n(c,h){if(!t)return null;for(;h!==null;)e(c,h),h=h.sibling;return null}function i(c,h){for(c=new Map;h!==null;)h.key!==null?c.set(h.key,h):c.set(h.index,h),h=h.sibling;return c}function r(c,h){return c=Dr(c,h),c.index=0,c.sibling=null,c}function s(c,h,m){return c.index=m,t?(m=c.alternate,m!==null?(m=m.index,m<h?(c.flags|=2,h):m):(c.flags|=2,h)):(c.flags|=1048576,h)}function o(c){return t&&c.alternate===null&&(c.flags|=2),c}function a(c,h,m,y){return h===null||h.tag!==6?(h=Uc(m,c.mode,y),h.return=c,h):(h=r(h,m),h.return=c,h)}function l(c,h,m,y){var w=m.type;return w===Bs?d(c,h,m.props.children,y,m.key):h!==null&&(h.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===mr&&fm(w)===h.type)?(y=r(h,m.props),y.ref=Po(c,h,m),y.return=c,y):(y=jl(m.type,m.key,m.props,null,c.mode,y),y.ref=Po(c,h,m),y.return=c,y)}function u(c,h,m,y){return h===null||h.tag!==4||h.stateNode.containerInfo!==m.containerInfo||h.stateNode.implementation!==m.implementation?(h=Fc(m,c.mode,y),h.return=c,h):(h=r(h,m.children||[]),h.return=c,h)}function d(c,h,m,y,w){return h===null||h.tag!==7?(h=os(m,c.mode,y,w),h.return=c,h):(h=r(h,m),h.return=c,h)}function g(c,h,m){if(typeof h=="string"&&h!==""||typeof h=="number")return h=Uc(""+h,c.mode,m),h.return=c,h;if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Wa:return m=jl(h.type,h.key,h.props,null,c.mode,m),m.ref=Po(c,null,h),m.return=c,m;case zs:return h=Fc(h,c.mode,m),h.return=c,h;case mr:var y=h._init;return g(c,y(h._payload),m)}if(qo(h)||To(h))return h=os(h,c.mode,m,null),h.return=c,h;tl(c,h)}return null}function p(c,h,m,y){var w=h!==null?h.key:null;if(typeof m=="string"&&m!==""||typeof m=="number")return w!==null?null:a(c,h,""+m,y);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Wa:return m.key===w?l(c,h,m,y):null;case zs:return m.key===w?u(c,h,m,y):null;case mr:return w=m._init,p(c,h,w(m._payload),y)}if(qo(m)||To(m))return w!==null?null:d(c,h,m,y,null);tl(c,m)}return null}function v(c,h,m,y,w){if(typeof y=="string"&&y!==""||typeof y=="number")return c=c.get(m)||null,a(h,c,""+y,w);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Wa:return c=c.get(y.key===null?m:y.key)||null,l(h,c,y,w);case zs:return c=c.get(y.key===null?m:y.key)||null,u(h,c,y,w);case mr:var _=y._init;return v(c,h,m,_(y._payload),w)}if(qo(y)||To(y))return c=c.get(m)||null,d(h,c,y,w,null);tl(h,y)}return null}function S(c,h,m,y){for(var w=null,_=null,f=h,M=h=0,T=null;f!==null&&M<m.length;M++){f.index>M?(T=f,f=null):T=f.sibling;var C=p(c,f,m[M],y);if(C===null){f===null&&(f=T);break}t&&f&&C.alternate===null&&e(c,f),h=s(C,h,M),_===null?w=C:_.sibling=C,_=C,f=T}if(M===m.length)return n(c,f),Dt&&Jr(c,M),w;if(f===null){for(;M<m.length;M++)f=g(c,m[M],y),f!==null&&(h=s(f,h,M),_===null?w=f:_.sibling=f,_=f);return Dt&&Jr(c,M),w}for(f=i(c,f);M<m.length;M++)T=v(f,c,M,m[M],y),T!==null&&(t&&T.alternate!==null&&f.delete(T.key===null?M:T.key),h=s(T,h,M),_===null?w=T:_.sibling=T,_=T);return t&&f.forEach(function(P){return e(c,P)}),Dt&&Jr(c,M),w}function E(c,h,m,y){var w=To(m);if(typeof w!="function")throw Error(xe(150));if(m=w.call(m),m==null)throw Error(xe(151));for(var _=w=null,f=h,M=h=0,T=null,C=m.next();f!==null&&!C.done;M++,C=m.next()){f.index>M?(T=f,f=null):T=f.sibling;var P=p(c,f,C.value,y);if(P===null){f===null&&(f=T);break}t&&f&&P.alternate===null&&e(c,f),h=s(P,h,M),_===null?w=P:_.sibling=P,_=P,f=T}if(C.done)return n(c,f),Dt&&Jr(c,M),w;if(f===null){for(;!C.done;M++,C=m.next())C=g(c,C.value,y),C!==null&&(h=s(C,h,M),_===null?w=C:_.sibling=C,_=C);return Dt&&Jr(c,M),w}for(f=i(c,f);!C.done;M++,C=m.next())C=v(f,c,M,C.value,y),C!==null&&(t&&C.alternate!==null&&f.delete(C.key===null?M:C.key),h=s(C,h,M),_===null?w=C:_.sibling=C,_=C);return t&&f.forEach(function(b){return e(c,b)}),Dt&&Jr(c,M),w}function x(c,h,m,y){if(typeof m=="object"&&m!==null&&m.type===Bs&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case Wa:e:{for(var w=m.key,_=h;_!==null;){if(_.key===w){if(w=m.type,w===Bs){if(_.tag===7){n(c,_.sibling),h=r(_,m.props.children),h.return=c,c=h;break e}}else if(_.elementType===w||typeof w=="object"&&w!==null&&w.$$typeof===mr&&fm(w)===_.type){n(c,_.sibling),h=r(_,m.props),h.ref=Po(c,_,m),h.return=c,c=h;break e}n(c,_);break}else e(c,_);_=_.sibling}m.type===Bs?(h=os(m.props.children,c.mode,y,m.key),h.return=c,c=h):(y=jl(m.type,m.key,m.props,null,c.mode,y),y.ref=Po(c,h,m),y.return=c,c=y)}return o(c);case zs:e:{for(_=m.key;h!==null;){if(h.key===_)if(h.tag===4&&h.stateNode.containerInfo===m.containerInfo&&h.stateNode.implementation===m.implementation){n(c,h.sibling),h=r(h,m.children||[]),h.return=c,c=h;break e}else{n(c,h);break}else e(c,h);h=h.sibling}h=Fc(m,c.mode,y),h.return=c,c=h}return o(c);case mr:return _=m._init,x(c,h,_(m._payload),y)}if(qo(m))return S(c,h,m,y);if(To(m))return E(c,h,m,y);tl(c,m)}return typeof m=="string"&&m!==""||typeof m=="number"?(m=""+m,h!==null&&h.tag===6?(n(c,h.sibling),h=r(h,m),h.return=c,c=h):(n(c,h),h=Uc(m,c.mode,y),h.return=c,c=h),o(c)):n(c,h)}return x}var lo=cv(!0),fv=cv(!1),yu=zr(null),Su=null,$s=null,Nh=null;function Uh(){Nh=$s=Su=null}function Fh(t){var e=yu.current;It(yu),t._currentValue=e}function td(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function to(t,e){Su=t,Nh=$s=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Dn=!0),t.firstContext=null)}function oi(t){var e=t._currentValue;if(Nh!==t)if(t={context:t,memoizedValue:e,next:null},$s===null){if(Su===null)throw Error(xe(308));$s=t,Su.dependencies={lanes:0,firstContext:t}}else $s=$s.next=t;return e}var ns=null;function Oh(t){ns===null?ns=[t]:ns.push(t)}function dv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,Oh(e)):(n.next=r.next,r.next=n),e.interleaved=n,nr(t,i)}function nr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var gr=!1;function kh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function hv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ji(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Pr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,ht&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,nr(t,n)}return r=i.interleaved,r===null?(e.next=e,Oh(i)):(e.next=r.next,r.next=e),i.interleaved=e,nr(t,n)}function ql(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Eh(t,n)}}function dm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Mu(t,e,n,i){var r=t.updateQueue;gr=!1;var s=r.firstBaseUpdate,o=r.lastBaseUpdate,a=r.shared.pending;if(a!==null){r.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var d=t.alternate;d!==null&&(d=d.updateQueue,a=d.lastBaseUpdate,a!==o&&(a===null?d.firstBaseUpdate=u:a.next=u,d.lastBaseUpdate=l))}if(s!==null){var g=r.baseState;o=0,d=u=l=null,a=s;do{var p=a.lane,v=a.eventTime;if((i&p)===p){d!==null&&(d=d.next={eventTime:v,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var S=t,E=a;switch(p=e,v=n,E.tag){case 1:if(S=E.payload,typeof S=="function"){g=S.call(v,g,p);break e}g=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=E.payload,p=typeof S=="function"?S.call(v,g,p):S,p==null)break e;g=Bt({},g,p);break e;case 2:gr=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,p=r.effects,p===null?r.effects=[a]:p.push(a))}else v={eventTime:v,lane:p,tag:a.tag,payload:a.payload,callback:a.callback,next:null},d===null?(u=d=v,l=g):d=d.next=v,o|=p;if(a=a.next,a===null){if(a=r.shared.pending,a===null)break;p=a,a=p.next,p.next=null,r.lastBaseUpdate=p,r.shared.pending=null}}while(!0);if(d===null&&(l=g),r.baseState=l,r.firstBaseUpdate=u,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do o|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);cs|=o,t.lanes=o,t.memoizedState=g}}function hm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(xe(191,r));r.call(i)}}}var Oa={},Ii=zr(Oa),Sa=zr(Oa),Ma=zr(Oa);function is(t){if(t===Oa)throw Error(xe(174));return t}function zh(t,e){switch(Pt(Ma,e),Pt(Sa,t),Pt(Ii,Oa),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Uf(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Uf(e,t)}It(Ii),Pt(Ii,e)}function uo(){It(Ii),It(Sa),It(Ma)}function pv(t){is(Ma.current);var e=is(Ii.current),n=Uf(e,t.type);e!==n&&(Pt(Sa,t),Pt(Ii,n))}function Bh(t){Sa.current===t&&(It(Ii),It(Sa))}var Ot=zr(0);function Eu(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var bc=[];function Gh(){for(var t=0;t<bc.length;t++)bc[t]._workInProgressVersionPrimary=null;bc.length=0}var $l=rr.ReactCurrentDispatcher,Pc=rr.ReactCurrentBatchConfig,us=0,zt=null,$t=null,nn=null,wu=!1,sa=!1,Ea=0,fS=0;function mn(){throw Error(xe(321))}function Hh(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Mi(t[n],e[n]))return!1;return!0}function Vh(t,e,n,i,r,s){if(us=s,zt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,$l.current=t===null||t.memoizedState===null?mS:gS,t=n(i,r),sa){s=0;do{if(sa=!1,Ea=0,25<=s)throw Error(xe(301));s+=1,nn=$t=null,e.updateQueue=null,$l.current=vS,t=n(i,r)}while(sa)}if($l.current=Tu,e=$t!==null&&$t.next!==null,us=0,nn=$t=zt=null,wu=!1,e)throw Error(xe(300));return t}function Wh(){var t=Ea!==0;return Ea=0,t}function Ri(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return nn===null?zt.memoizedState=nn=t:nn=nn.next=t,nn}function ai(){if($t===null){var t=zt.alternate;t=t!==null?t.memoizedState:null}else t=$t.next;var e=nn===null?zt.memoizedState:nn.next;if(e!==null)nn=e,$t=t;else{if(t===null)throw Error(xe(310));$t=t,t={memoizedState:$t.memoizedState,baseState:$t.baseState,baseQueue:$t.baseQueue,queue:$t.queue,next:null},nn===null?zt.memoizedState=nn=t:nn=nn.next=t}return nn}function wa(t,e){return typeof e=="function"?e(t):e}function Lc(t){var e=ai(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=$t,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var o=r.next;r.next=s.next,s.next=o}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var a=o=null,l=null,u=s;do{var d=u.lane;if((us&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),i=u.hasEagerState?u.eagerState:t(i,u.action);else{var g={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=g,o=i):l=l.next=g,zt.lanes|=d,cs|=d}u=u.next}while(u!==null&&u!==s);l===null?o=i:l.next=a,Mi(i,e.memoizedState)||(Dn=!0),e.memoizedState=i,e.baseState=o,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,zt.lanes|=s,cs|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Ic(t){var e=ai(),n=e.queue;if(n===null)throw Error(xe(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var o=r=r.next;do s=t(s,o.action),o=o.next;while(o!==r);Mi(s,e.memoizedState)||(Dn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function mv(){}function gv(t,e){var n=zt,i=ai(),r=e(),s=!Mi(i.memoizedState,r);if(s&&(i.memoizedState=r,Dn=!0),i=i.queue,Xh(xv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||nn!==null&&nn.memoizedState.tag&1){if(n.flags|=2048,Ta(9,_v.bind(null,n,i,r,e),void 0,null),sn===null)throw Error(xe(349));us&30||vv(n,e,r)}return r}function vv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=zt.updateQueue,e===null?(e={lastEffect:null,stores:null},zt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function _v(t,e,n,i){e.value=n,e.getSnapshot=i,yv(e)&&Sv(t)}function xv(t,e,n){return n(function(){yv(e)&&Sv(t)})}function yv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Mi(t,n)}catch{return!0}}function Sv(t){var e=nr(t,1);e!==null&&Si(e,t,1,-1)}function pm(t){var e=Ri();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:wa,lastRenderedState:t},e.queue=t,t=t.dispatch=pS.bind(null,zt,t),[e.memoizedState,t]}function Ta(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=zt.updateQueue,e===null?(e={lastEffect:null,stores:null},zt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Mv(){return ai().memoizedState}function Kl(t,e,n,i){var r=Ri();zt.flags|=t,r.memoizedState=Ta(1|e,n,void 0,i===void 0?null:i)}function Ju(t,e,n,i){var r=ai();i=i===void 0?null:i;var s=void 0;if($t!==null){var o=$t.memoizedState;if(s=o.destroy,i!==null&&Hh(i,o.deps)){r.memoizedState=Ta(e,n,s,i);return}}zt.flags|=t,r.memoizedState=Ta(1|e,n,s,i)}function mm(t,e){return Kl(8390656,8,t,e)}function Xh(t,e){return Ju(2048,8,t,e)}function Ev(t,e){return Ju(4,2,t,e)}function wv(t,e){return Ju(4,4,t,e)}function Tv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Av(t,e,n){return n=n!=null?n.concat([t]):null,Ju(4,4,Tv.bind(null,e,t),n)}function Yh(){}function Rv(t,e){var n=ai();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Hh(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Cv(t,e){var n=ai();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Hh(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function bv(t,e,n){return us&21?(Mi(n,e)||(n=Ng(),zt.lanes|=n,cs|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Dn=!0),t.memoizedState=n)}function dS(t,e){var n=Mt;Mt=n!==0&&4>n?n:4,t(!0);var i=Pc.transition;Pc.transition={};try{t(!1),e()}finally{Mt=n,Pc.transition=i}}function Pv(){return ai().memoizedState}function hS(t,e,n){var i=Ir(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Lv(t))Iv(e,n);else if(n=dv(t,e,n,i),n!==null){var r=Cn();Si(n,t,i,r),Dv(n,e,i)}}function pS(t,e,n){var i=Ir(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Lv(t))Iv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(r.hasEagerState=!0,r.eagerState=a,Mi(a,o)){var l=e.interleaved;l===null?(r.next=r,Oh(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=dv(t,e,r,i),n!==null&&(r=Cn(),Si(n,t,i,r),Dv(n,e,i))}}function Lv(t){var e=t.alternate;return t===zt||e!==null&&e===zt}function Iv(t,e){sa=wu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Dv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Eh(t,n)}}var Tu={readContext:oi,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useInsertionEffect:mn,useLayoutEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useMutableSource:mn,useSyncExternalStore:mn,useId:mn,unstable_isNewReconciler:!1},mS={readContext:oi,useCallback:function(t,e){return Ri().memoizedState=[t,e===void 0?null:e],t},useContext:oi,useEffect:mm,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Kl(4194308,4,Tv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Kl(4194308,4,t,e)},useInsertionEffect:function(t,e){return Kl(4,2,t,e)},useMemo:function(t,e){var n=Ri();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ri();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=hS.bind(null,zt,t),[i.memoizedState,t]},useRef:function(t){var e=Ri();return t={current:t},e.memoizedState=t},useState:pm,useDebugValue:Yh,useDeferredValue:function(t){return Ri().memoizedState=t},useTransition:function(){var t=pm(!1),e=t[0];return t=dS.bind(null,t[1]),Ri().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=zt,r=Ri();if(Dt){if(n===void 0)throw Error(xe(407));n=n()}else{if(n=e(),sn===null)throw Error(xe(349));us&30||vv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,mm(xv.bind(null,i,s,t),[t]),i.flags|=2048,Ta(9,_v.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Ri(),e=sn.identifierPrefix;if(Dt){var n=Ki,i=$i;n=(i&~(1<<32-yi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ea++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=fS++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},gS={readContext:oi,useCallback:Rv,useContext:oi,useEffect:Xh,useImperativeHandle:Av,useInsertionEffect:Ev,useLayoutEffect:wv,useMemo:Cv,useReducer:Lc,useRef:Mv,useState:function(){return Lc(wa)},useDebugValue:Yh,useDeferredValue:function(t){var e=ai();return bv(e,$t.memoizedState,t)},useTransition:function(){var t=Lc(wa)[0],e=ai().memoizedState;return[t,e]},useMutableSource:mv,useSyncExternalStore:gv,useId:Pv,unstable_isNewReconciler:!1},vS={readContext:oi,useCallback:Rv,useContext:oi,useEffect:Xh,useImperativeHandle:Av,useInsertionEffect:Ev,useLayoutEffect:wv,useMemo:Cv,useReducer:Ic,useRef:Mv,useState:function(){return Ic(wa)},useDebugValue:Yh,useDeferredValue:function(t){var e=ai();return $t===null?e.memoizedState=t:bv(e,$t.memoizedState,t)},useTransition:function(){var t=Ic(wa)[0],e=ai().memoizedState;return[t,e]},useMutableSource:mv,useSyncExternalStore:gv,useId:Pv,unstable_isNewReconciler:!1};function mi(t,e){if(t&&t.defaultProps){e=Bt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function nd(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Bt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Qu={isMounted:function(t){return(t=t._reactInternals)?gs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Ir(t),s=Ji(i,r);s.payload=e,n!=null&&(s.callback=n),e=Pr(t,s,r),e!==null&&(Si(e,t,r,i),ql(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Cn(),r=Ir(t),s=Ji(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Pr(t,s,r),e!==null&&(Si(e,t,r,i),ql(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Cn(),i=Ir(t),r=Ji(n,i);r.tag=2,e!=null&&(r.callback=e),e=Pr(t,r,i),e!==null&&(Si(e,t,i,n),ql(e,t,i))}};function gm(t,e,n,i,r,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,o):e.prototype&&e.prototype.isPureReactComponent?!va(n,i)||!va(r,s):!0}function Nv(t,e,n){var i=!1,r=Ur,s=e.contextType;return typeof s=="object"&&s!==null?s=oi(s):(r=Fn(e)?as:Sn.current,i=e.contextTypes,s=(i=i!=null)?oo(t,r):Ur),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Qu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function vm(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Qu.enqueueReplaceState(e,e.state,null)}function id(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},kh(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=oi(s):(s=Fn(e)?as:Sn.current,r.context=oo(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(nd(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Qu.enqueueReplaceState(r,r.state,null),Mu(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function co(t,e){try{var n="",i=e;do n+=Xx(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Dc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function rd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var _S=typeof WeakMap=="function"?WeakMap:Map;function Uv(t,e,n){n=Ji(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Ru||(Ru=!0,pd=i),rd(t,e)},n}function Fv(t,e,n){n=Ji(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){rd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){rd(t,e),typeof i!="function"&&(Lr===null?Lr=new Set([this]):Lr.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function _m(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new _S;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=IS.bind(null,t,e,n),e.then(t,t))}function xm(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function ym(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ji(-1,1),e.tag=2,Pr(n,e,1))),n.lanes|=1),t)}var xS=rr.ReactCurrentOwner,Dn=!1;function Rn(t,e,n,i){e.child=t===null?fv(e,null,n,i):lo(e,t.child,n,i)}function Sm(t,e,n,i,r){n=n.render;var s=e.ref;return to(e,r),i=Vh(t,e,n,i,s,r),n=Wh(),t!==null&&!Dn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ir(t,e,r)):(Dt&&n&&Lh(e),e.flags|=1,Rn(t,e,i,r),e.child)}function Mm(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!ep(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Ov(t,e,s,i,r)):(t=jl(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:va,n(o,i)&&t.ref===e.ref)return ir(t,e,r)}return e.flags|=1,t=Dr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Ov(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(va(s,i)&&t.ref===e.ref)if(Dn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Dn=!0);else return e.lanes=t.lanes,ir(t,e,r)}return sd(t,e,n,i,r)}function kv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Pt(Zs,Gn),Gn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Pt(Zs,Gn),Gn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,Pt(Zs,Gn),Gn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,Pt(Zs,Gn),Gn|=i;return Rn(t,e,r,n),e.child}function zv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function sd(t,e,n,i,r){var s=Fn(n)?as:Sn.current;return s=oo(e,s),to(e,r),n=Vh(t,e,n,i,s,r),i=Wh(),t!==null&&!Dn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,ir(t,e,r)):(Dt&&i&&Lh(e),e.flags|=1,Rn(t,e,n,r),e.child)}function Em(t,e,n,i,r){if(Fn(n)){var s=!0;vu(e)}else s=!1;if(to(e,r),e.stateNode===null)Zl(t,e),Nv(e,n,i),id(e,n,i,r),i=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=oi(u):(u=Fn(n)?as:Sn.current,u=oo(e,u));var d=n.getDerivedStateFromProps,g=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";g||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==i||l!==u)&&vm(e,o,i,u),gr=!1;var p=e.memoizedState;o.state=p,Mu(e,i,o,r),l=e.memoizedState,a!==i||p!==l||Un.current||gr?(typeof d=="function"&&(nd(e,n,d,i),l=e.memoizedState),(a=gr||gm(e,n,a,i,p,l,u))?(g||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),o.props=i,o.state=l,o.context=u,i=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{o=e.stateNode,hv(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:mi(e.type,a),o.props=u,g=e.pendingProps,p=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=oi(l):(l=Fn(n)?as:Sn.current,l=oo(e,l));var v=n.getDerivedStateFromProps;(d=typeof v=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==g||p!==l)&&vm(e,o,i,l),gr=!1,p=e.memoizedState,o.state=p,Mu(e,i,o,r);var S=e.memoizedState;a!==g||p!==S||Un.current||gr?(typeof v=="function"&&(nd(e,n,v,i),S=e.memoizedState),(u=gr||gm(e,n,u,i,p,S,l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(i,S,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(i,S,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=S),o.props=i,o.state=S,o.context=l,i=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&p===t.memoizedState||(e.flags|=1024),i=!1)}return od(t,e,n,i,s,r)}function od(t,e,n,i,r,s){zv(t,e);var o=(e.flags&128)!==0;if(!i&&!o)return r&&lm(e,n,!1),ir(t,e,s);i=e.stateNode,xS.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&o?(e.child=lo(e,t.child,null,s),e.child=lo(e,null,a,s)):Rn(t,e,a,s),e.memoizedState=i.state,r&&lm(e,n,!0),e.child}function Bv(t){var e=t.stateNode;e.pendingContext?am(t,e.pendingContext,e.pendingContext!==e.context):e.context&&am(t,e.context,!1),zh(t,e.containerInfo)}function wm(t,e,n,i,r){return ao(),Dh(r),e.flags|=256,Rn(t,e,n,i),e.child}var ad={dehydrated:null,treeContext:null,retryLane:0};function ld(t){return{baseLanes:t,cachePool:null,transitions:null}}function Gv(t,e,n){var i=e.pendingProps,r=Ot.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(r&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),Pt(Ot,r&1),t===null)return ed(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=i.children,t=i.fallback,s?(i=e.mode,s=e.child,o={mode:"hidden",children:o},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=tc(o,i,0,null),t=os(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=ld(n),e.memoizedState=ad,t):qh(e,o));if(r=t.memoizedState,r!==null&&(a=r.dehydrated,a!==null))return yS(t,e,o,i,a,r,n);if(s){s=i.fallback,o=e.mode,r=t.child,a=r.sibling;var l={mode:"hidden",children:i.children};return!(o&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Dr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),a!==null?s=Dr(a,s):(s=os(s,o,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,o=t.child.memoizedState,o=o===null?ld(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=ad,i}return s=t.child,t=s.sibling,i=Dr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function qh(t,e){return e=tc({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function nl(t,e,n,i){return i!==null&&Dh(i),lo(e,t.child,null,n),t=qh(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function yS(t,e,n,i,r,s,o){if(n)return e.flags&256?(e.flags&=-257,i=Dc(Error(xe(422))),nl(t,e,o,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=tc({mode:"visible",children:i.children},r,0,null),s=os(s,r,o,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&lo(e,t.child,null,o),e.child.memoizedState=ld(o),e.memoizedState=ad,s);if(!(e.mode&1))return nl(t,e,o,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var a=i.dgst;return i=a,s=Error(xe(419)),i=Dc(s,i,void 0),nl(t,e,o,i)}if(a=(o&t.childLanes)!==0,Dn||a){if(i=sn,i!==null){switch(o&-o){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|o)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,nr(t,r),Si(i,t,r,-1))}return jh(),i=Dc(Error(xe(421))),nl(t,e,o,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=DS.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Yn=br(r.nextSibling),qn=e,Dt=!0,vi=null,t!==null&&(ei[ti++]=$i,ei[ti++]=Ki,ei[ti++]=ls,$i=t.id,Ki=t.overflow,ls=e),e=qh(e,i.children),e.flags|=4096,e)}function Tm(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),td(t.return,e,n)}function Nc(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Hv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Rn(t,e,i.children,n),i=Ot.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Tm(t,n,e);else if(t.tag===19)Tm(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(Pt(Ot,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Eu(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),Nc(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Eu(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}Nc(e,!0,n,null,s);break;case"together":Nc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Zl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ir(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),cs|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(xe(153));if(e.child!==null){for(t=e.child,n=Dr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Dr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function SS(t,e,n){switch(e.tag){case 3:Bv(e),ao();break;case 5:pv(e);break;case 1:Fn(e.type)&&vu(e);break;case 4:zh(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;Pt(yu,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(Pt(Ot,Ot.current&1),e.flags|=128,null):n&e.child.childLanes?Gv(t,e,n):(Pt(Ot,Ot.current&1),t=ir(t,e,n),t!==null?t.sibling:null);Pt(Ot,Ot.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Hv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Pt(Ot,Ot.current),i)break;return null;case 22:case 23:return e.lanes=0,kv(t,e,n)}return ir(t,e,n)}var Vv,ud,Wv,Xv;Vv=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};ud=function(){};Wv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,is(Ii.current);var s=null;switch(n){case"input":r=Lf(t,r),i=Lf(t,i),s=[];break;case"select":r=Bt({},r,{value:void 0}),i=Bt({},i,{value:void 0}),s=[];break;case"textarea":r=Nf(t,r),i=Nf(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=mu)}Ff(n,i);var o;n=null;for(u in r)if(!i.hasOwnProperty(u)&&r.hasOwnProperty(u)&&r[u]!=null)if(u==="style"){var a=r[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ca.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in i){var l=i[u];if(a=r!=null?r[u]:void 0,i.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ca.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&Lt("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};Xv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Lo(t,e){if(!Dt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function gn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function MS(t,e,n){var i=e.pendingProps;switch(Ih(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return gn(e),null;case 1:return Fn(e.type)&&gu(),gn(e),null;case 3:return i=e.stateNode,uo(),It(Un),It(Sn),Gh(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(el(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,vi!==null&&(vd(vi),vi=null))),ud(t,e),gn(e),null;case 5:Bh(e);var r=is(Ma.current);if(n=e.type,t!==null&&e.stateNode!=null)Wv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(xe(166));return gn(e),null}if(t=is(Ii.current),el(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[bi]=e,i[ya]=s,t=(e.mode&1)!==0,n){case"dialog":Lt("cancel",i),Lt("close",i);break;case"iframe":case"object":case"embed":Lt("load",i);break;case"video":case"audio":for(r=0;r<Ko.length;r++)Lt(Ko[r],i);break;case"source":Lt("error",i);break;case"img":case"image":case"link":Lt("error",i),Lt("load",i);break;case"details":Lt("toggle",i);break;case"input":Np(i,s),Lt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},Lt("invalid",i);break;case"textarea":Fp(i,s),Lt("invalid",i)}Ff(n,s),r=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?i.textContent!==a&&(s.suppressHydrationWarning!==!0&&ja(i.textContent,a,t),r=["children",a]):typeof a=="number"&&i.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&ja(i.textContent,a,t),r=["children",""+a]):ca.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Lt("scroll",i)}switch(n){case"input":Xa(i),Up(i,s,!0);break;case"textarea":Xa(i),Op(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=mu)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{o=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=xg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=o.createElement(n,{is:i.is}):(t=o.createElement(n),n==="select"&&(o=t,i.multiple?o.multiple=!0:i.size&&(o.size=i.size))):t=o.createElementNS(t,n),t[bi]=e,t[ya]=i,Vv(t,e,!1,!1),e.stateNode=t;e:{switch(o=Of(n,i),n){case"dialog":Lt("cancel",t),Lt("close",t),r=i;break;case"iframe":case"object":case"embed":Lt("load",t),r=i;break;case"video":case"audio":for(r=0;r<Ko.length;r++)Lt(Ko[r],t);r=i;break;case"source":Lt("error",t),r=i;break;case"img":case"image":case"link":Lt("error",t),Lt("load",t),r=i;break;case"details":Lt("toggle",t),r=i;break;case"input":Np(t,i),r=Lf(t,i),Lt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Bt({},i,{value:void 0}),Lt("invalid",t);break;case"textarea":Fp(t,i),r=Nf(t,i),Lt("invalid",t);break;default:r=i}Ff(n,r),a=r;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?Mg(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&yg(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&fa(t,l):typeof l=="number"&&fa(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ca.hasOwnProperty(s)?l!=null&&s==="onScroll"&&Lt("scroll",t):l!=null&&vh(t,s,l,o))}switch(n){case"input":Xa(t),Up(t,i,!1);break;case"textarea":Xa(t),Op(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Nr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?Js(t,!!i.multiple,s,!1):i.defaultValue!=null&&Js(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=mu)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return gn(e),null;case 6:if(t&&e.stateNode!=null)Xv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(xe(166));if(n=is(Ma.current),is(Ii.current),el(e)){if(i=e.stateNode,n=e.memoizedProps,i[bi]=e,(s=i.nodeValue!==n)&&(t=qn,t!==null))switch(t.tag){case 3:ja(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ja(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[bi]=e,e.stateNode=i}return gn(e),null;case 13:if(It(Ot),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Dt&&Yn!==null&&e.mode&1&&!(e.flags&128))uv(),ao(),e.flags|=98560,s=!1;else if(s=el(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(xe(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(xe(317));s[bi]=e}else ao(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;gn(e),s=!1}else vi!==null&&(vd(vi),vi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Ot.current&1?Zt===0&&(Zt=3):jh())),e.updateQueue!==null&&(e.flags|=4),gn(e),null);case 4:return uo(),ud(t,e),t===null&&_a(e.stateNode.containerInfo),gn(e),null;case 10:return Fh(e.type._context),gn(e),null;case 17:return Fn(e.type)&&gu(),gn(e),null;case 19:if(It(Ot),s=e.memoizedState,s===null)return gn(e),null;if(i=(e.flags&128)!==0,o=s.rendering,o===null)if(i)Lo(s,!1);else{if(Zt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Eu(t),o!==null){for(e.flags|=128,Lo(s,!1),i=o.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Pt(Ot,Ot.current&1|2),e.child}t=t.sibling}s.tail!==null&&Vt()>fo&&(e.flags|=128,i=!0,Lo(s,!1),e.lanes=4194304)}else{if(!i)if(t=Eu(o),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Lo(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Dt)return gn(e),null}else 2*Vt()-s.renderingStartTime>fo&&n!==1073741824&&(e.flags|=128,i=!0,Lo(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Vt(),e.sibling=null,n=Ot.current,Pt(Ot,i?n&1|2:n&1),e):(gn(e),null);case 22:case 23:return Qh(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Gn&1073741824&&(gn(e),e.subtreeFlags&6&&(e.flags|=8192)):gn(e),null;case 24:return null;case 25:return null}throw Error(xe(156,e.tag))}function ES(t,e){switch(Ih(e),e.tag){case 1:return Fn(e.type)&&gu(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return uo(),It(Un),It(Sn),Gh(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Bh(e),null;case 13:if(It(Ot),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(xe(340));ao()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return It(Ot),null;case 4:return uo(),null;case 10:return Fh(e.type._context),null;case 22:case 23:return Qh(),null;case 24:return null;default:return null}}var il=!1,xn=!1,wS=typeof WeakSet=="function"?WeakSet:Set,Ie=null;function Ks(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Gt(t,e,i)}else n.current=null}function cd(t,e,n){try{n()}catch(i){Gt(t,e,i)}}var Am=!1;function TS(t,e){if(qf=du,t=Zg(),Ph(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,d=0,g=t,p=null;t:for(;;){for(var v;g!==n||r!==0&&g.nodeType!==3||(a=o+r),g!==s||i!==0&&g.nodeType!==3||(l=o+i),g.nodeType===3&&(o+=g.nodeValue.length),(v=g.firstChild)!==null;)p=g,g=v;for(;;){if(g===t)break t;if(p===n&&++u===r&&(a=o),p===s&&++d===i&&(l=o),(v=g.nextSibling)!==null)break;g=p,p=g.parentNode}g=v}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for($f={focusedElem:t,selectionRange:n},du=!1,Ie=e;Ie!==null;)if(e=Ie,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Ie=t;else for(;Ie!==null;){e=Ie;try{var S=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(S!==null){var E=S.memoizedProps,x=S.memoizedState,c=e.stateNode,h=c.getSnapshotBeforeUpdate(e.elementType===e.type?E:mi(e.type,E),x);c.__reactInternalSnapshotBeforeUpdate=h}break;case 3:var m=e.stateNode.containerInfo;m.nodeType===1?m.textContent="":m.nodeType===9&&m.documentElement&&m.removeChild(m.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(xe(163))}}catch(y){Gt(e,e.return,y)}if(t=e.sibling,t!==null){t.return=e.return,Ie=t;break}Ie=e.return}return S=Am,Am=!1,S}function oa(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&cd(e,n,s)}r=r.next}while(r!==i)}}function ju(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function fd(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Yv(t){var e=t.alternate;e!==null&&(t.alternate=null,Yv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[bi],delete e[ya],delete e[Jf],delete e[aS],delete e[lS])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function qv(t){return t.tag===5||t.tag===3||t.tag===4}function Rm(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||qv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function dd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=mu));else if(i!==4&&(t=t.child,t!==null))for(dd(t,e,n),t=t.sibling;t!==null;)dd(t,e,n),t=t.sibling}function hd(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(hd(t,e,n),t=t.sibling;t!==null;)hd(t,e,n),t=t.sibling}var an=null,gi=!1;function ur(t,e,n){for(n=n.child;n!==null;)$v(t,e,n),n=n.sibling}function $v(t,e,n){if(Li&&typeof Li.onCommitFiberUnmount=="function")try{Li.onCommitFiberUnmount(Xu,n)}catch{}switch(n.tag){case 5:xn||Ks(n,e);case 6:var i=an,r=gi;an=null,ur(t,e,n),an=i,gi=r,an!==null&&(gi?(t=an,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):an.removeChild(n.stateNode));break;case 18:an!==null&&(gi?(t=an,n=n.stateNode,t.nodeType===8?Rc(t.parentNode,n):t.nodeType===1&&Rc(t,n),ma(t)):Rc(an,n.stateNode));break;case 4:i=an,r=gi,an=n.stateNode.containerInfo,gi=!0,ur(t,e,n),an=i,gi=r;break;case 0:case 11:case 14:case 15:if(!xn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&cd(n,e,o),r=r.next}while(r!==i)}ur(t,e,n);break;case 1:if(!xn&&(Ks(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(a){Gt(n,e,a)}ur(t,e,n);break;case 21:ur(t,e,n);break;case 22:n.mode&1?(xn=(i=xn)||n.memoizedState!==null,ur(t,e,n),xn=i):ur(t,e,n);break;default:ur(t,e,n)}}function Cm(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new wS),e.forEach(function(i){var r=NS.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ci(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:an=a.stateNode,gi=!1;break e;case 3:an=a.stateNode.containerInfo,gi=!0;break e;case 4:an=a.stateNode.containerInfo,gi=!0;break e}a=a.return}if(an===null)throw Error(xe(160));$v(s,o,r),an=null,gi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(u){Gt(r,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Kv(e,t),e=e.sibling}function Kv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ci(e,t),wi(t),i&4){try{oa(3,t,t.return),ju(3,t)}catch(E){Gt(t,t.return,E)}try{oa(5,t,t.return)}catch(E){Gt(t,t.return,E)}}break;case 1:ci(e,t),wi(t),i&512&&n!==null&&Ks(n,n.return);break;case 5:if(ci(e,t),wi(t),i&512&&n!==null&&Ks(n,n.return),t.flags&32){var r=t.stateNode;try{fa(r,"")}catch(E){Gt(t,t.return,E)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&vg(r,s),Of(a,o);var u=Of(a,s);for(o=0;o<l.length;o+=2){var d=l[o],g=l[o+1];d==="style"?Mg(r,g):d==="dangerouslySetInnerHTML"?yg(r,g):d==="children"?fa(r,g):vh(r,d,g,u)}switch(a){case"input":If(r,s);break;case"textarea":_g(r,s);break;case"select":var p=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var v=s.value;v!=null?Js(r,!!s.multiple,v,!1):p!==!!s.multiple&&(s.defaultValue!=null?Js(r,!!s.multiple,s.defaultValue,!0):Js(r,!!s.multiple,s.multiple?[]:"",!1))}r[ya]=s}catch(E){Gt(t,t.return,E)}}break;case 6:if(ci(e,t),wi(t),i&4){if(t.stateNode===null)throw Error(xe(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(E){Gt(t,t.return,E)}}break;case 3:if(ci(e,t),wi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{ma(e.containerInfo)}catch(E){Gt(t,t.return,E)}break;case 4:ci(e,t),wi(t);break;case 13:ci(e,t),wi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Zh=Vt())),i&4&&Cm(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(xn=(u=xn)||d,ci(e,t),xn=u):ci(e,t),wi(t),i&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!d&&t.mode&1)for(Ie=t,d=t.child;d!==null;){for(g=Ie=d;Ie!==null;){switch(p=Ie,v=p.child,p.tag){case 0:case 11:case 14:case 15:oa(4,p,p.return);break;case 1:Ks(p,p.return);var S=p.stateNode;if(typeof S.componentWillUnmount=="function"){i=p,n=p.return;try{e=i,S.props=e.memoizedProps,S.state=e.memoizedState,S.componentWillUnmount()}catch(E){Gt(i,n,E)}}break;case 5:Ks(p,p.return);break;case 22:if(p.memoizedState!==null){Pm(g);continue}}v!==null?(v.return=p,Ie=v):Pm(g)}d=d.sibling}e:for(d=null,g=t;;){if(g.tag===5){if(d===null){d=g;try{r=g.stateNode,u?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=g.stateNode,l=g.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=Sg("display",o))}catch(E){Gt(t,t.return,E)}}}else if(g.tag===6){if(d===null)try{g.stateNode.nodeValue=u?"":g.memoizedProps}catch(E){Gt(t,t.return,E)}}else if((g.tag!==22&&g.tag!==23||g.memoizedState===null||g===t)&&g.child!==null){g.child.return=g,g=g.child;continue}if(g===t)break e;for(;g.sibling===null;){if(g.return===null||g.return===t)break e;d===g&&(d=null),g=g.return}d===g&&(d=null),g.sibling.return=g.return,g=g.sibling}}break;case 19:ci(e,t),wi(t),i&4&&Cm(t);break;case 21:break;default:ci(e,t),wi(t)}}function wi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(qv(n)){var i=n;break e}n=n.return}throw Error(xe(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(fa(r,""),i.flags&=-33);var s=Rm(t);hd(t,s,r);break;case 3:case 4:var o=i.stateNode.containerInfo,a=Rm(t);dd(t,a,o);break;default:throw Error(xe(161))}}catch(l){Gt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function AS(t,e,n){Ie=t,Zv(t)}function Zv(t,e,n){for(var i=(t.mode&1)!==0;Ie!==null;){var r=Ie,s=r.child;if(r.tag===22&&i){var o=r.memoizedState!==null||il;if(!o){var a=r.alternate,l=a!==null&&a.memoizedState!==null||xn;a=il;var u=xn;if(il=o,(xn=l)&&!u)for(Ie=r;Ie!==null;)o=Ie,l=o.child,o.tag===22&&o.memoizedState!==null?Lm(r):l!==null?(l.return=o,Ie=l):Lm(r);for(;s!==null;)Ie=s,Zv(s),s=s.sibling;Ie=r,il=a,xn=u}bm(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Ie=s):bm(t)}}function bm(t){for(;Ie!==null;){var e=Ie;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:xn||ju(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!xn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:mi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&hm(e,s,i);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}hm(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var g=d.dehydrated;g!==null&&ma(g)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(xe(163))}xn||e.flags&512&&fd(e)}catch(p){Gt(e,e.return,p)}}if(e===t){Ie=null;break}if(n=e.sibling,n!==null){n.return=e.return,Ie=n;break}Ie=e.return}}function Pm(t){for(;Ie!==null;){var e=Ie;if(e===t){Ie=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Ie=n;break}Ie=e.return}}function Lm(t){for(;Ie!==null;){var e=Ie;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{ju(4,e)}catch(l){Gt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Gt(e,r,l)}}var s=e.return;try{fd(e)}catch(l){Gt(e,s,l)}break;case 5:var o=e.return;try{fd(e)}catch(l){Gt(e,o,l)}}}catch(l){Gt(e,e.return,l)}if(e===t){Ie=null;break}var a=e.sibling;if(a!==null){a.return=e.return,Ie=a;break}Ie=e.return}}var RS=Math.ceil,Au=rr.ReactCurrentDispatcher,$h=rr.ReactCurrentOwner,ri=rr.ReactCurrentBatchConfig,ht=0,sn=null,qt=null,un=0,Gn=0,Zs=zr(0),Zt=0,Aa=null,cs=0,ec=0,Kh=0,aa=null,In=null,Zh=0,fo=1/0,Yi=null,Ru=!1,pd=null,Lr=null,rl=!1,Mr=null,Cu=0,la=0,md=null,Jl=-1,Ql=0;function Cn(){return ht&6?Vt():Jl!==-1?Jl:Jl=Vt()}function Ir(t){return t.mode&1?ht&2&&un!==0?un&-un:cS.transition!==null?(Ql===0&&(Ql=Ng()),Ql):(t=Mt,t!==0||(t=window.event,t=t===void 0?16:Gg(t.type)),t):1}function Si(t,e,n,i){if(50<la)throw la=0,md=null,Error(xe(185));Na(t,n,i),(!(ht&2)||t!==sn)&&(t===sn&&(!(ht&2)&&(ec|=n),Zt===4&&xr(t,un)),On(t,i),n===1&&ht===0&&!(e.mode&1)&&(fo=Vt()+500,Zu&&Br()))}function On(t,e){var n=t.callbackNode;cy(t,e);var i=fu(t,t===sn?un:0);if(i===0)n!==null&&Bp(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Bp(n),e===1)t.tag===0?uS(Im.bind(null,t)):ov(Im.bind(null,t)),sS(function(){!(ht&6)&&Br()}),n=null;else{switch(Ug(i)){case 1:n=Mh;break;case 4:n=Ig;break;case 16:n=cu;break;case 536870912:n=Dg;break;default:n=cu}n=r_(n,Jv.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Jv(t,e){if(Jl=-1,Ql=0,ht&6)throw Error(xe(327));var n=t.callbackNode;if(no()&&t.callbackNode!==n)return null;var i=fu(t,t===sn?un:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=bu(t,i);else{e=i;var r=ht;ht|=2;var s=jv();(sn!==t||un!==e)&&(Yi=null,fo=Vt()+500,ss(t,e));do try{PS();break}catch(a){Qv(t,a)}while(!0);Uh(),Au.current=s,ht=r,qt!==null?e=0:(sn=null,un=0,e=Zt)}if(e!==0){if(e===2&&(r=Hf(t),r!==0&&(i=r,e=gd(t,r))),e===1)throw n=Aa,ss(t,0),xr(t,i),On(t,Vt()),n;if(e===6)xr(t,i);else{if(r=t.current.alternate,!(i&30)&&!CS(r)&&(e=bu(t,i),e===2&&(s=Hf(t),s!==0&&(i=s,e=gd(t,s))),e===1))throw n=Aa,ss(t,0),xr(t,i),On(t,Vt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(xe(345));case 2:Qr(t,In,Yi);break;case 3:if(xr(t,i),(i&130023424)===i&&(e=Zh+500-Vt(),10<e)){if(fu(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Cn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Zf(Qr.bind(null,t,In,Yi),e);break}Qr(t,In,Yi);break;case 4:if(xr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var o=31-yi(i);s=1<<o,o=e[o],o>r&&(r=o),i&=~s}if(i=r,i=Vt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*RS(i/1960))-i,10<i){t.timeoutHandle=Zf(Qr.bind(null,t,In,Yi),i);break}Qr(t,In,Yi);break;case 5:Qr(t,In,Yi);break;default:throw Error(xe(329))}}}return On(t,Vt()),t.callbackNode===n?Jv.bind(null,t):null}function gd(t,e){var n=aa;return t.current.memoizedState.isDehydrated&&(ss(t,e).flags|=256),t=bu(t,e),t!==2&&(e=In,In=n,e!==null&&vd(e)),t}function vd(t){In===null?In=t:In.push.apply(In,t)}function CS(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Mi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function xr(t,e){for(e&=~Kh,e&=~ec,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-yi(e),i=1<<n;t[n]=-1,e&=~i}}function Im(t){if(ht&6)throw Error(xe(327));no();var e=fu(t,0);if(!(e&1))return On(t,Vt()),null;var n=bu(t,e);if(t.tag!==0&&n===2){var i=Hf(t);i!==0&&(e=i,n=gd(t,i))}if(n===1)throw n=Aa,ss(t,0),xr(t,e),On(t,Vt()),n;if(n===6)throw Error(xe(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Qr(t,In,Yi),On(t,Vt()),null}function Jh(t,e){var n=ht;ht|=1;try{return t(e)}finally{ht=n,ht===0&&(fo=Vt()+500,Zu&&Br())}}function fs(t){Mr!==null&&Mr.tag===0&&!(ht&6)&&no();var e=ht;ht|=1;var n=ri.transition,i=Mt;try{if(ri.transition=null,Mt=1,t)return t()}finally{Mt=i,ri.transition=n,ht=e,!(ht&6)&&Br()}}function Qh(){Gn=Zs.current,It(Zs)}function ss(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,rS(n)),qt!==null)for(n=qt.return;n!==null;){var i=n;switch(Ih(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&gu();break;case 3:uo(),It(Un),It(Sn),Gh();break;case 5:Bh(i);break;case 4:uo();break;case 13:It(Ot);break;case 19:It(Ot);break;case 10:Fh(i.type._context);break;case 22:case 23:Qh()}n=n.return}if(sn=t,qt=t=Dr(t.current,null),un=Gn=e,Zt=0,Aa=null,Kh=ec=cs=0,In=aa=null,ns!==null){for(e=0;e<ns.length;e++)if(n=ns[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var o=s.next;s.next=r,i.next=o}n.pending=i}ns=null}return t}function Qv(t,e){do{var n=qt;try{if(Uh(),$l.current=Tu,wu){for(var i=zt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}wu=!1}if(us=0,nn=$t=zt=null,sa=!1,Ea=0,$h.current=null,n===null||n.return===null){Zt=1,Aa=e,qt=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=un,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=a,g=d.tag;if(!(d.mode&1)&&(g===0||g===11||g===15)){var p=d.alternate;p?(d.updateQueue=p.updateQueue,d.memoizedState=p.memoizedState,d.lanes=p.lanes):(d.updateQueue=null,d.memoizedState=null)}var v=xm(o);if(v!==null){v.flags&=-257,ym(v,o,a,s,e),v.mode&1&&_m(s,u,e),e=v,l=u;var S=e.updateQueue;if(S===null){var E=new Set;E.add(l),e.updateQueue=E}else S.add(l);break e}else{if(!(e&1)){_m(s,u,e),jh();break e}l=Error(xe(426))}}else if(Dt&&a.mode&1){var x=xm(o);if(x!==null){!(x.flags&65536)&&(x.flags|=256),ym(x,o,a,s,e),Dh(co(l,a));break e}}s=l=co(l,a),Zt!==4&&(Zt=2),aa===null?aa=[s]:aa.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var c=Uv(s,l,e);dm(s,c);break e;case 1:a=l;var h=s.type,m=s.stateNode;if(!(s.flags&128)&&(typeof h.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Lr===null||!Lr.has(m)))){s.flags|=65536,e&=-e,s.lanes|=e;var y=Fv(s,a,e);dm(s,y);break e}}s=s.return}while(s!==null)}t_(n)}catch(w){e=w,qt===n&&n!==null&&(qt=n=n.return);continue}break}while(!0)}function jv(){var t=Au.current;return Au.current=Tu,t===null?Tu:t}function jh(){(Zt===0||Zt===3||Zt===2)&&(Zt=4),sn===null||!(cs&268435455)&&!(ec&268435455)||xr(sn,un)}function bu(t,e){var n=ht;ht|=2;var i=jv();(sn!==t||un!==e)&&(Yi=null,ss(t,e));do try{bS();break}catch(r){Qv(t,r)}while(!0);if(Uh(),ht=n,Au.current=i,qt!==null)throw Error(xe(261));return sn=null,un=0,Zt}function bS(){for(;qt!==null;)e_(qt)}function PS(){for(;qt!==null&&!ty();)e_(qt)}function e_(t){var e=i_(t.alternate,t,Gn);t.memoizedProps=t.pendingProps,e===null?t_(t):qt=e,$h.current=null}function t_(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=ES(n,e),n!==null){n.flags&=32767,qt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Zt=6,qt=null;return}}else if(n=MS(n,e,Gn),n!==null){qt=n;return}if(e=e.sibling,e!==null){qt=e;return}qt=e=t}while(e!==null);Zt===0&&(Zt=5)}function Qr(t,e,n){var i=Mt,r=ri.transition;try{ri.transition=null,Mt=1,LS(t,e,n,i)}finally{ri.transition=r,Mt=i}return null}function LS(t,e,n,i){do no();while(Mr!==null);if(ht&6)throw Error(xe(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(xe(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(fy(t,s),t===sn&&(qt=sn=null,un=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||rl||(rl=!0,r_(cu,function(){return no(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ri.transition,ri.transition=null;var o=Mt;Mt=1;var a=ht;ht|=4,$h.current=null,TS(t,n),Kv(n,t),Jy($f),du=!!qf,$f=qf=null,t.current=n,AS(n),ny(),ht=a,Mt=o,ri.transition=s}else t.current=n;if(rl&&(rl=!1,Mr=t,Cu=r),s=t.pendingLanes,s===0&&(Lr=null),sy(n.stateNode),On(t,Vt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Ru)throw Ru=!1,t=pd,pd=null,t;return Cu&1&&t.tag!==0&&no(),s=t.pendingLanes,s&1?t===md?la++:(la=0,md=t):la=0,Br(),null}function no(){if(Mr!==null){var t=Ug(Cu),e=ri.transition,n=Mt;try{if(ri.transition=null,Mt=16>t?16:t,Mr===null)var i=!1;else{if(t=Mr,Mr=null,Cu=0,ht&6)throw Error(xe(331));var r=ht;for(ht|=4,Ie=t.current;Ie!==null;){var s=Ie,o=s.child;if(Ie.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(Ie=u;Ie!==null;){var d=Ie;switch(d.tag){case 0:case 11:case 15:oa(8,d,s)}var g=d.child;if(g!==null)g.return=d,Ie=g;else for(;Ie!==null;){d=Ie;var p=d.sibling,v=d.return;if(Yv(d),d===u){Ie=null;break}if(p!==null){p.return=v,Ie=p;break}Ie=v}}}var S=s.alternate;if(S!==null){var E=S.child;if(E!==null){S.child=null;do{var x=E.sibling;E.sibling=null,E=x}while(E!==null)}}Ie=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,Ie=o;else e:for(;Ie!==null;){if(s=Ie,s.flags&2048)switch(s.tag){case 0:case 11:case 15:oa(9,s,s.return)}var c=s.sibling;if(c!==null){c.return=s.return,Ie=c;break e}Ie=s.return}}var h=t.current;for(Ie=h;Ie!==null;){o=Ie;var m=o.child;if(o.subtreeFlags&2064&&m!==null)m.return=o,Ie=m;else e:for(o=h;Ie!==null;){if(a=Ie,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ju(9,a)}}catch(w){Gt(a,a.return,w)}if(a===o){Ie=null;break e}var y=a.sibling;if(y!==null){y.return=a.return,Ie=y;break e}Ie=a.return}}if(ht=r,Br(),Li&&typeof Li.onPostCommitFiberRoot=="function")try{Li.onPostCommitFiberRoot(Xu,t)}catch{}i=!0}return i}finally{Mt=n,ri.transition=e}}return!1}function Dm(t,e,n){e=co(n,e),e=Uv(t,e,1),t=Pr(t,e,1),e=Cn(),t!==null&&(Na(t,1,e),On(t,e))}function Gt(t,e,n){if(t.tag===3)Dm(t,t,n);else for(;e!==null;){if(e.tag===3){Dm(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Lr===null||!Lr.has(i))){t=co(n,t),t=Fv(e,t,1),e=Pr(e,t,1),t=Cn(),e!==null&&(Na(e,1,t),On(e,t));break}}e=e.return}}function IS(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Cn(),t.pingedLanes|=t.suspendedLanes&n,sn===t&&(un&n)===n&&(Zt===4||Zt===3&&(un&130023424)===un&&500>Vt()-Zh?ss(t,0):Kh|=n),On(t,e)}function n_(t,e){e===0&&(t.mode&1?(e=$a,$a<<=1,!($a&130023424)&&($a=4194304)):e=1);var n=Cn();t=nr(t,e),t!==null&&(Na(t,e,n),On(t,n))}function DS(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),n_(t,n)}function NS(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(xe(314))}i!==null&&i.delete(e),n_(t,n)}var i_;i_=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Un.current)Dn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Dn=!1,SS(t,e,n);Dn=!!(t.flags&131072)}else Dn=!1,Dt&&e.flags&1048576&&av(e,xu,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Zl(t,e),t=e.pendingProps;var r=oo(e,Sn.current);to(e,n),r=Vh(null,e,i,t,r,n);var s=Wh();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Fn(i)?(s=!0,vu(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,kh(e),r.updater=Qu,e.stateNode=r,r._reactInternals=e,id(e,i,t,n),e=od(null,e,i,!0,s,n)):(e.tag=0,Dt&&s&&Lh(e),Rn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Zl(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=FS(i),t=mi(i,t),r){case 0:e=sd(null,e,i,t,n);break e;case 1:e=Em(null,e,i,t,n);break e;case 11:e=Sm(null,e,i,t,n);break e;case 14:e=Mm(null,e,i,mi(i.type,t),n);break e}throw Error(xe(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mi(i,r),sd(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mi(i,r),Em(t,e,i,r,n);case 3:e:{if(Bv(e),t===null)throw Error(xe(387));i=e.pendingProps,s=e.memoizedState,r=s.element,hv(t,e),Mu(e,i,null,n);var o=e.memoizedState;if(i=o.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=co(Error(xe(423)),e),e=wm(t,e,i,n,r);break e}else if(i!==r){r=co(Error(xe(424)),e),e=wm(t,e,i,n,r);break e}else for(Yn=br(e.stateNode.containerInfo.firstChild),qn=e,Dt=!0,vi=null,n=fv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ao(),i===r){e=ir(t,e,n);break e}Rn(t,e,i,n)}e=e.child}return e;case 5:return pv(e),t===null&&ed(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,o=r.children,Kf(i,r)?o=null:s!==null&&Kf(i,s)&&(e.flags|=32),zv(t,e),Rn(t,e,o,n),e.child;case 6:return t===null&&ed(e),null;case 13:return Gv(t,e,n);case 4:return zh(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=lo(e,null,i,n):Rn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mi(i,r),Sm(t,e,i,r,n);case 7:return Rn(t,e,e.pendingProps,n),e.child;case 8:return Rn(t,e,e.pendingProps.children,n),e.child;case 12:return Rn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,o=r.value,Pt(yu,i._currentValue),i._currentValue=o,s!==null)if(Mi(s.value,o)){if(s.children===r.children&&!Un.current){e=ir(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=Ji(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),td(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(xe(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),td(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Rn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,to(e,n),r=oi(r),i=i(r),e.flags|=1,Rn(t,e,i,n),e.child;case 14:return i=e.type,r=mi(i,e.pendingProps),r=mi(i.type,r),Mm(t,e,i,r,n);case 15:return Ov(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mi(i,r),Zl(t,e),e.tag=1,Fn(i)?(t=!0,vu(e)):t=!1,to(e,n),Nv(e,i,r),id(e,i,r,n),od(null,e,i,!0,t,n);case 19:return Hv(t,e,n);case 22:return kv(t,e,n)}throw Error(xe(156,e.tag))};function r_(t,e){return Lg(t,e)}function US(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(t,e,n,i){return new US(t,e,n,i)}function ep(t){return t=t.prototype,!(!t||!t.isReactComponent)}function FS(t){if(typeof t=="function")return ep(t)?1:0;if(t!=null){if(t=t.$$typeof,t===xh)return 11;if(t===yh)return 14}return 2}function Dr(t,e){var n=t.alternate;return n===null?(n=ii(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function jl(t,e,n,i,r,s){var o=2;if(i=t,typeof t=="function")ep(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Bs:return os(n.children,r,s,e);case _h:o=8,r|=8;break;case Rf:return t=ii(12,n,e,r|2),t.elementType=Rf,t.lanes=s,t;case Cf:return t=ii(13,n,e,r),t.elementType=Cf,t.lanes=s,t;case bf:return t=ii(19,n,e,r),t.elementType=bf,t.lanes=s,t;case pg:return tc(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case dg:o=10;break e;case hg:o=9;break e;case xh:o=11;break e;case yh:o=14;break e;case mr:o=16,i=null;break e}throw Error(xe(130,t==null?t:typeof t,""))}return e=ii(o,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function os(t,e,n,i){return t=ii(7,t,i,e),t.lanes=n,t}function tc(t,e,n,i){return t=ii(22,t,i,e),t.elementType=pg,t.lanes=n,t.stateNode={isHidden:!1},t}function Uc(t,e,n){return t=ii(6,t,null,e),t.lanes=n,t}function Fc(t,e,n){return e=ii(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function OS(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=gc(0),this.expirationTimes=gc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=gc(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function tp(t,e,n,i,r,s,o,a,l){return t=new OS(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ii(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},kh(s),t}function kS(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:zs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function s_(t){if(!t)return Ur;t=t._reactInternals;e:{if(gs(t)!==t||t.tag!==1)throw Error(xe(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Fn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(xe(171))}if(t.tag===1){var n=t.type;if(Fn(n))return sv(t,n,e)}return e}function o_(t,e,n,i,r,s,o,a,l){return t=tp(n,i,!0,t,r,s,o,a,l),t.context=s_(null),n=t.current,i=Cn(),r=Ir(n),s=Ji(i,r),s.callback=e??null,Pr(n,s,r),t.current.lanes=r,Na(t,r,i),On(t,i),t}function nc(t,e,n,i){var r=e.current,s=Cn(),o=Ir(r);return n=s_(n),e.context===null?e.context=n:e.pendingContext=n,e=Ji(s,o),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Pr(r,e,o),t!==null&&(Si(t,r,o,s),ql(t,r,o)),o}function Pu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Nm(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function np(t,e){Nm(t,e),(t=t.alternate)&&Nm(t,e)}function zS(){return null}var a_=typeof reportError=="function"?reportError:function(t){console.error(t)};function ip(t){this._internalRoot=t}ic.prototype.render=ip.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(xe(409));nc(t,e,null,null)};ic.prototype.unmount=ip.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;fs(function(){nc(null,t,null,null)}),e[tr]=null}};function ic(t){this._internalRoot=t}ic.prototype.unstable_scheduleHydration=function(t){if(t){var e=kg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<_r.length&&e!==0&&e<_r[n].priority;n++);_r.splice(n,0,t),n===0&&Bg(t)}};function rp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function rc(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Um(){}function BS(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var u=Pu(o);s.call(u)}}var o=o_(e,i,t,0,null,!1,!1,"",Um);return t._reactRootContainer=o,t[tr]=o.current,_a(t.nodeType===8?t.parentNode:t),fs(),o}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var a=i;i=function(){var u=Pu(l);a.call(u)}}var l=tp(t,0,!1,null,null,!1,!1,"",Um);return t._reactRootContainer=l,t[tr]=l.current,_a(t.nodeType===8?t.parentNode:t),fs(function(){nc(e,l,n,i)}),l}function sc(t,e,n,i,r){var s=n._reactRootContainer;if(s){var o=s;if(typeof r=="function"){var a=r;r=function(){var l=Pu(o);a.call(l)}}nc(e,o,t,r)}else o=BS(n,e,t,r,i);return Pu(o)}Fg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=$o(e.pendingLanes);n!==0&&(Eh(e,n|1),On(e,Vt()),!(ht&6)&&(fo=Vt()+500,Br()))}break;case 13:fs(function(){var i=nr(t,1);if(i!==null){var r=Cn();Si(i,t,1,r)}}),np(t,1)}};wh=function(t){if(t.tag===13){var e=nr(t,134217728);if(e!==null){var n=Cn();Si(e,t,134217728,n)}np(t,134217728)}};Og=function(t){if(t.tag===13){var e=Ir(t),n=nr(t,e);if(n!==null){var i=Cn();Si(n,t,e,i)}np(t,e)}};kg=function(){return Mt};zg=function(t,e){var n=Mt;try{return Mt=t,e()}finally{Mt=n}};zf=function(t,e,n){switch(e){case"input":if(If(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=Ku(i);if(!r)throw Error(xe(90));gg(i),If(i,r)}}}break;case"textarea":_g(t,n);break;case"select":e=n.value,e!=null&&Js(t,!!n.multiple,e,!1)}};Tg=Jh;Ag=fs;var GS={usingClientEntryPoint:!1,Events:[Fa,Ws,Ku,Eg,wg,Jh]},Io={findFiberByHostInstance:ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},HS={bundleType:Io.bundleType,version:Io.version,rendererPackageName:Io.rendererPackageName,rendererConfig:Io.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=bg(t),t===null?null:t.stateNode},findFiberByHostInstance:Io.findFiberByHostInstance||zS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sl.isDisabled&&sl.supportsFiber)try{Xu=sl.inject(HS),Li=sl}catch{}}Zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=GS;Zn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!rp(e))throw Error(xe(200));return kS(t,e,null,n)};Zn.createRoot=function(t,e){if(!rp(t))throw Error(xe(299));var n=!1,i="",r=a_;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=tp(t,1,!1,null,null,n,!1,i,r),t[tr]=e.current,_a(t.nodeType===8?t.parentNode:t),new ip(e)};Zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(xe(188)):(t=Object.keys(t).join(","),Error(xe(268,t)));return t=bg(e),t=t===null?null:t.stateNode,t};Zn.flushSync=function(t){return fs(t)};Zn.hydrate=function(t,e,n){if(!rc(e))throw Error(xe(200));return sc(null,t,e,!0,n)};Zn.hydrateRoot=function(t,e,n){if(!rp(t))throw Error(xe(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",o=a_;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=o_(e,null,t,1,n??null,r,!1,s,o),t[tr]=e.current,_a(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new ic(e)};Zn.render=function(t,e,n){if(!rc(e))throw Error(xe(200));return sc(null,t,e,!1,n)};Zn.unmountComponentAtNode=function(t){if(!rc(t))throw Error(xe(40));return t._reactRootContainer?(fs(function(){sc(null,null,t,!1,function(){t._reactRootContainer=null,t[tr]=null})}),!0):!1};Zn.unstable_batchedUpdates=Jh;Zn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!rc(n))throw Error(xe(200));if(t==null||t._reactInternals===void 0)throw Error(xe(38));return sc(t,e,n,!1,i)};Zn.version="18.3.1-next-f1338f8080-20240426";function l_(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l_)}catch(t){console.error(t)}}l_(),lg.exports=Zn;var VS=lg.exports,u_,Fm=VS;u_=Fm.createRoot,Fm.hydrateRoot;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sp="187",WS=0,Om=1,XS=2,eu=1,c_=2,Zo=3,ds=0,bn=1,Wn=2,io=0,ua=1,Lu=2,km=3,zm=4,YS=5,ks=100,qS=101,$S=102,KS=103,ZS=104,JS=200,QS=201,jS=202,eM=203,f_=204,d_=205,tM=206,nM=207,iM=208,rM=209,sM=210,oM=211,aM=212,lM=213,uM=214,_d=0,xd=1,yd=2,Ra=3,Sd=4,Md=5,Ed=6,wd=7,h_=0,cM=1,fM=2,Qi=0,p_=1,m_=2,g_=3,op=4,v_=5,__=6,x_=7,y_=300,ho=301,Ca=302,Oc=303,kc=304,Ei=1e3,Zi=1001,Td=1002,ln=1003,dM=1004,ol=1005,Nn=1006,zc=1007,Er=1008,Xn=1009,S_=1010,M_=1011,ba=1012,ap=1013,Ni=1014,_i=1015,Ui=1016,lp=1017,up=1018,po=1020,E_=35902,w_=35899,T_=1021,A_=1022,Pi=1023,Fr=1026,wr=1027,cp=1028,fp=1029,hs=1030,dp=1031,hp=1033,tu=33776,nu=33777,iu=33778,ru=33779,Ad=35840,Rd=35841,Cd=35842,bd=35843,Pd=36196,Ld=37492,Id=37496,Dd=37488,Nd=37489,Iu=37490,Ud=37491,Fd=37808,Od=37809,kd=37810,zd=37811,Bd=37812,Gd=37813,Hd=37814,Vd=37815,Wd=37816,Xd=37817,Yd=37818,qd=37819,$d=37820,Kd=37821,Zd=36492,Jd=36494,Qd=36495,jd=36283,eh=36284,Du=36285,th=36286,hM=3200,nh=0,pM=1,yr="",Hn="srgb",Nu="srgb-linear",Uu="linear",St="srgb",Bc=7680,mM=519,gM=512,vM=513,_M=514,R_=515,xM=516,yM=517,C_=518,b_=519,P_=35044,Bm="300 es",xi=2e3,Pa=2001;function SM(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Fu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function MM(){const t=Fu("canvas");return t.style.display="block",t}const Gm={};function Ou(...t){const e="THREE."+t.shift();console.log(e,...t)}function L_(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function $e(...t){t=L_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function gt(...t){t=L_(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function su(...t){const e=t.join(" ");e in Gm||(Gm[e]=!0,$e(...t))}function EM(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const wM={[_d]:_d,[yd]:Ed,[Sd]:Sd,[Ra]:Md,[xd]:xd,[Ed]:yd,[wd]:wd,[Md]:Ra};class vs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}}const vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Gc=Math.PI/180,ih=180/Math.PI;function _s(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[t&255]+vn[t>>8&255]+vn[t>>16&255]+vn[t>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[n&63|128]+vn[n>>8&255]+"-"+vn[n>>16&255]+vn[n>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function ct(t,e,n){return Math.max(e,Math.min(n,t))}function TM(t,e){return(t%e+e)%e}function Hc(t,e,n){return(1-n)*t+n*e}function AM(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function oc(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function I_(t,e){if(e.constructor===Float32Array)return t;const n=oc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function D_(t,e){if(e.constructor===Float32Array)return t;const n=oc(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Mp=class Mp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mp.prototype.isVector2=!0;let qe=Mp;class sr{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,o,a){let l=i[r+0],u=i[r+1],d=i[r+2],g=i[r+3],p=s[o+0],v=s[o+1],S=s[o+2],E=s[o+3];if(g!==E||l!==p||u!==v||d!==S){let x=l*p+u*v+d*S+g*E;x<0&&(p=-p,v=-v,S=-S,E=-E,x=-x);let c=1-a;if(x<.9995){const h=Math.acos(x),m=Math.sin(h);c=Math.sin(c*h)/m,a=Math.sin(a*h)/m,l=l*c+p*a,u=u*c+v*a,d=d*c+S*a,g=g*c+E*a}else{l=l*c+p*a,u=u*c+v*a,d=d*c+S*a,g=g*c+E*a;const h=1/Math.sqrt(l*l+u*u+d*d+g*g);l*=h,u*=h,d*=h,g*=h}}e[n]=l,e[n+1]=u,e[n+2]=d,e[n+3]=g}static multiplyQuaternionsFlat(e,n,i,r,s,o){const a=i[r],l=i[r+1],u=i[r+2],d=i[r+3],g=s[o],p=s[o+1],v=s[o+2],S=s[o+3];return e[n]=a*S+d*g+l*v-u*p,e[n+1]=l*S+d*p+u*g-a*v,e[n+2]=u*S+d*v+a*p-l*g,e[n+3]=d*S-a*g-l*p-u*v,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,u=a(i/2),d=a(r/2),g=a(s/2),p=l(i/2),v=l(r/2),S=l(s/2);switch(o){case"XYZ":this._x=p*d*g+u*v*S,this._y=u*v*g-p*d*S,this._z=u*d*S+p*v*g,this._w=u*d*g-p*v*S;break;case"YXZ":this._x=p*d*g+u*v*S,this._y=u*v*g-p*d*S,this._z=u*d*S-p*v*g,this._w=u*d*g+p*v*S;break;case"ZXY":this._x=p*d*g-u*v*S,this._y=u*v*g+p*d*S,this._z=u*d*S+p*v*g,this._w=u*d*g-p*v*S;break;case"ZYX":this._x=p*d*g-u*v*S,this._y=u*v*g+p*d*S,this._z=u*d*S-p*v*g,this._w=u*d*g+p*v*S;break;case"YZX":this._x=p*d*g+u*v*S,this._y=u*v*g+p*d*S,this._z=u*d*S-p*v*g,this._w=u*d*g-p*v*S;break;case"XZY":this._x=p*d*g-u*v*S,this._y=u*v*g-p*d*S,this._z=u*d*S+p*v*g,this._w=u*d*g+p*v*S;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],o=n[1],a=n[5],l=n[9],u=n[2],d=n[6],g=n[10],p=i+a+g;if(p>0){const v=.5/Math.sqrt(p+1);this._w=.25/v,this._x=(d-l)*v,this._y=(s-u)*v,this._z=(o-r)*v}else if(i>a&&i>g){const v=2*Math.sqrt(1+i-a-g);this._w=(d-l)/v,this._x=.25*v,this._y=(r+o)/v,this._z=(s+u)/v}else if(a>g){const v=2*Math.sqrt(1+a-i-g);this._w=(s-u)/v,this._x=(r+o)/v,this._y=.25*v,this._z=(l+d)/v}else{const v=2*Math.sqrt(1+g-i-a);this._w=(o-r)/v,this._x=(s+u)/v,this._y=(l+d)/v,this._z=.25*v}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ct(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,o=e._w,a=n._x,l=n._y,u=n._z,d=n._w;return this._x=i*d+o*a+r*u-s*l,this._y=r*d+o*l+s*a-i*u,this._z=s*d+o*u+i*l-r*a,this._w=o*d-i*a-r*l-s*u,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,r=-r,s=-s,o=-o,a=-a);let l=1-n;if(a<.9995){const u=Math.acos(a),d=Math.sin(u);l=Math.sin(l*u)/d,n=Math.sin(n*u)/d,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+o*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Ep=class Ep{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Hm.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Hm.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,u=2*(o*r-a*i),d=2*(a*n-s*r),g=2*(s*i-o*n);return this.x=n+l*u+o*g-a*d,this.y=i+l*d+a*u-s*g,this.z=r+l*g+s*d-o*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this.z=ct(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this.z=ct(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,o=n.x,a=n.y,l=n.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vc.copy(this).projectOnVector(e),this.sub(Vc)}reflect(e){return this.sub(Vc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(ct(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ep.prototype.isVector3=!0;let X=Ep;const Vc=new X,Hm=new sr,wp=class wp{constructor(e,n,i,r,s,o,a,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u)}set(e,n,i,r,s,o,a,l,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=a,d[3]=n,d[4]=s,d[5]=l,d[6]=i,d[7]=o,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[3],l=i[6],u=i[1],d=i[4],g=i[7],p=i[2],v=i[5],S=i[8],E=r[0],x=r[3],c=r[6],h=r[1],m=r[4],y=r[7],w=r[2],_=r[5],f=r[8];return s[0]=o*E+a*h+l*w,s[3]=o*x+a*m+l*_,s[6]=o*c+a*y+l*f,s[1]=u*E+d*h+g*w,s[4]=u*x+d*m+g*_,s[7]=u*c+d*y+g*f,s[2]=p*E+v*h+S*w,s[5]=p*x+v*m+S*_,s[8]=p*c+v*y+S*f,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8];return n*o*d-n*a*u-i*s*d+i*a*l+r*s*u-r*o*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],g=d*o-a*u,p=a*l-d*s,v=u*s-o*l,S=n*g+i*p+r*v;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/S;return e[0]=g*E,e[1]=(r*u-d*i)*E,e[2]=(a*i-r*o)*E,e[3]=p*E,e[4]=(d*n-r*l)*E,e[5]=(r*s-a*n)*E,e[6]=v*E,e[7]=(i*l-u*n)*E,e[8]=(o*n-i*s)*E,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,o,a){const l=Math.cos(s),u=Math.sin(s);return this.set(i*l,i*u,-i*(l*o+u*a)+o+e,-r*u,r*l,-r*(-u*o+l*a)+a+n,0,0,1),this}scale(e,n){return su("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(e,n)),this}rotate(e){return su("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-e)),this}translate(e,n){return su("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};wp.prototype.isMatrix3=!0;let Ke=wp;const Wc=new Ke,Vm=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wm=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function RM(){const t={enabled:!0,workingColorSpace:Nu,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(r.r=ji(r.r),r.g=ji(r.g),r.b=ji(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(r.r=ro(r.r),r.g=ro(r.g),r.b=ro(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===yr?Uu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Nu]:{primaries:e,whitePoint:i,transfer:Uu,toXYZ:Vm,fromXYZ:Wm,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Hn},outputColorSpaceConfig:{drawingBufferColorSpace:Hn}},[Hn]:{primaries:e,whitePoint:i,transfer:St,toXYZ:Vm,fromXYZ:Wm,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Hn}}}),t}const ut=RM();function ji(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ro(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ss;class CM{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ss===void 0&&(Ss=Fu("canvas")),Ss.width=e.width,Ss.height=e.height;const r=Ss.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ss}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Fu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ji(s[o]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ji(n[i]/255)*255):n[i]=ji(n[i]);return{data:n,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bM=0;class pp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=_s(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Xc(r[o].image)):s.push(Xc(r[o]))}else s=Xc(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Xc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?CM.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}let PM=0;const Yc=new X;class yn extends vs{constructor(e=yn.DEFAULT_IMAGE,n=yn.DEFAULT_MAPPING,i=Zi,r=Zi,s=Nn,o=Er,a=Pi,l=Xn,u=yn.DEFAULT_ANISOTROPY,d=yr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:PM++}),this.uuid=_s(),this.name="",this.source=new pp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=u,this.format=a,this.internalFormat=null,this.type=l,this.offset=new qe(0,0),this.repeat=new qe(1,1),this.center=new qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){$e(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){$e(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==y_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ei:e.x=e.x-Math.floor(e.x);break;case Zi:e.x=e.x<0?0:1;break;case Td:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ei:e.y=e.y-Math.floor(e.y);break;case Zi:e.y=e.y<0?0:1;break;case Td:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=y_;yn.DEFAULT_ANISOTROPY=1;const Tp=class Tp{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*n+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*n+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*n+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,u=l[0],d=l[4],g=l[8],p=l[1],v=l[5],S=l[9],E=l[2],x=l[6],c=l[10];if(Math.abs(d-p)<.01&&Math.abs(g-E)<.01&&Math.abs(S-x)<.01){if(Math.abs(d+p)<.1&&Math.abs(g+E)<.1&&Math.abs(S+x)<.1&&Math.abs(u+v+c-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const m=(u+1)/2,y=(v+1)/2,w=(c+1)/2,_=(d+p)/4,f=(g+E)/4,M=(S+x)/4;return m>y&&m>w?m<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(m),r=_/i,s=f/i):y>w?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=_/r,s=M/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=f/s,r=M/s),this.set(i,r,s,n),this}let h=Math.sqrt((x-S)*(x-S)+(g-E)*(g-E)+(p-d)*(p-d));return Math.abs(h)<.001&&(h=1),this.x=(x-S)/h,this.y=(g-E)/h,this.z=(p-d)/h,this.w=Math.acos((u+v+c-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=ct(this.x,e.x,n.x),this.y=ct(this.y,e.y,n.y),this.z=ct(this.z,e.z,n.z),this.w=ct(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=ct(this.x,e,n),this.y=ct(this.y,e,n),this.z=ct(this.z,e,n),this.w=ct(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ct(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tp.prototype.isVector4=!0;let kt=Tp;class LM extends vs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new kt(0,0,e,n),this.scissorTest=!1,this.viewport=new kt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new yn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new pp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Di extends LM{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class N_ extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class IM extends yn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=ln,this.minFilter=ln,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Vu=class Vu{constructor(e,n,i,r,s,o,a,l,u,d,g,p,v,S,E,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,o,a,l,u,d,g,p,v,S,E,x)}set(e,n,i,r,s,o,a,l,u,d,g,p,v,S,E,x){const c=this.elements;return c[0]=e,c[4]=n,c[8]=i,c[12]=r,c[1]=s,c[5]=o,c[9]=a,c[13]=l,c[2]=u,c[6]=d,c[10]=g,c[14]=p,c[3]=v,c[7]=S,c[11]=E,c[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ms.setFromMatrixColumn(e,0).length(),s=1/Ms.setFromMatrixColumn(e,1).length(),o=1/Ms.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*o,n[9]=i[9]*o,n[10]=i[10]*o,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),u=Math.sin(r),d=Math.cos(s),g=Math.sin(s);if(e.order==="XYZ"){const p=o*d,v=o*g,S=a*d,E=a*g;n[0]=l*d,n[4]=-l*g,n[8]=u,n[1]=v+S*u,n[5]=p-E*u,n[9]=-a*l,n[2]=E-p*u,n[6]=S+v*u,n[10]=o*l}else if(e.order==="YXZ"){const p=l*d,v=l*g,S=u*d,E=u*g;n[0]=p+E*a,n[4]=S*a-v,n[8]=o*u,n[1]=o*g,n[5]=o*d,n[9]=-a,n[2]=v*a-S,n[6]=E+p*a,n[10]=o*l}else if(e.order==="ZXY"){const p=l*d,v=l*g,S=u*d,E=u*g;n[0]=p-E*a,n[4]=-o*g,n[8]=S+v*a,n[1]=v+S*a,n[5]=o*d,n[9]=E-p*a,n[2]=-o*u,n[6]=a,n[10]=o*l}else if(e.order==="ZYX"){const p=o*d,v=o*g,S=a*d,E=a*g;n[0]=l*d,n[4]=S*u-v,n[8]=p*u+E,n[1]=l*g,n[5]=E*u+p,n[9]=v*u-S,n[2]=-u,n[6]=a*l,n[10]=o*l}else if(e.order==="YZX"){const p=o*l,v=o*u,S=a*l,E=a*u;n[0]=l*d,n[4]=E-p*g,n[8]=S*g+v,n[1]=g,n[5]=o*d,n[9]=-a*d,n[2]=-u*d,n[6]=v*g+S,n[10]=p-E*g}else if(e.order==="XZY"){const p=o*l,v=o*u,S=a*l,E=a*u;n[0]=l*d,n[4]=-g,n[8]=u*d,n[1]=p*g+E,n[5]=o*d,n[9]=v*g-S,n[2]=S*g-v,n[6]=a*d,n[10]=E*g+p}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(DM,e,NM)}lookAt(e,n,i){const r=this.elements;return kn.subVectors(e,n),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),cr.crossVectors(i,kn),cr.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),cr.crossVectors(i,kn)),cr.normalize(),al.crossVectors(kn,cr),r[0]=cr.x,r[4]=al.x,r[8]=kn.x,r[1]=cr.y,r[5]=al.y,r[9]=kn.y,r[2]=cr.z,r[6]=al.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,o=i[0],a=i[4],l=i[8],u=i[12],d=i[1],g=i[5],p=i[9],v=i[13],S=i[2],E=i[6],x=i[10],c=i[14],h=i[3],m=i[7],y=i[11],w=i[15],_=r[0],f=r[4],M=r[8],T=r[12],C=r[1],P=r[5],b=r[9],N=r[13],L=r[2],U=r[6],G=r[10],z=r[14],H=r[3],B=r[7],Y=r[11],Q=r[15];return s[0]=o*_+a*C+l*L+u*H,s[4]=o*f+a*P+l*U+u*B,s[8]=o*M+a*b+l*G+u*Y,s[12]=o*T+a*N+l*z+u*Q,s[1]=d*_+g*C+p*L+v*H,s[5]=d*f+g*P+p*U+v*B,s[9]=d*M+g*b+p*G+v*Y,s[13]=d*T+g*N+p*z+v*Q,s[2]=S*_+E*C+x*L+c*H,s[6]=S*f+E*P+x*U+c*B,s[10]=S*M+E*b+x*G+c*Y,s[14]=S*T+E*N+x*z+c*Q,s[3]=h*_+m*C+y*L+w*H,s[7]=h*f+m*P+y*U+w*B,s[11]=h*M+m*b+y*G+w*Y,s[15]=h*T+m*N+y*z+w*Q,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],u=e[13],d=e[2],g=e[6],p=e[10],v=e[14],S=e[3],E=e[7],x=e[11],c=e[15],h=l*v-u*p,m=a*v-u*g,y=a*p-l*g,w=o*v-u*d,_=o*p-l*d,f=o*g-a*d;return n*(E*h-x*m+c*y)-i*(S*h-x*w+c*_)+r*(S*m-E*w+c*f)-s*(S*y-E*_+x*f)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],o=e[5],a=e[9],l=e[2],u=e[6],d=e[10];return n*(o*d-a*u)-i*(s*d-a*l)+r*(s*u-o*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],u=e[7],d=e[8],g=e[9],p=e[10],v=e[11],S=e[12],E=e[13],x=e[14],c=e[15],h=n*a-i*o,m=n*l-r*o,y=n*u-s*o,w=i*l-r*a,_=i*u-s*a,f=r*u-s*l,M=d*E-g*S,T=d*x-p*S,C=d*c-v*S,P=g*x-p*E,b=g*c-v*E,N=p*c-v*x,L=h*N-m*b+y*P+w*C-_*T+f*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const U=1/L;return e[0]=(a*N-l*b+u*P)*U,e[1]=(r*b-i*N-s*P)*U,e[2]=(E*f-x*_+c*w)*U,e[3]=(p*_-g*f-v*w)*U,e[4]=(l*C-o*N-u*T)*U,e[5]=(n*N-r*C+s*T)*U,e[6]=(x*y-S*f-c*m)*U,e[7]=(d*f-p*y+v*m)*U,e[8]=(o*b-a*C+u*M)*U,e[9]=(i*C-n*b-s*M)*U,e[10]=(S*_-E*y+c*h)*U,e[11]=(g*y-d*_-v*h)*U,e[12]=(a*T-o*P-l*M)*U,e[13]=(n*P-i*T+r*M)*U,e[14]=(E*m-S*w-x*h)*U,e[15]=(d*w-g*m+p*h)*U,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,o=e.x,a=e.y,l=e.z,u=s*o,d=s*a;return this.set(u*o+i,u*a-r*l,u*l+r*a,0,u*a+r*l,d*a+i,d*l-r*o,0,u*l-r*a,d*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,o=n._y,a=n._z,l=n._w,u=s+s,d=o+o,g=a+a,p=s*u,v=s*d,S=s*g,E=o*d,x=o*g,c=a*g,h=l*u,m=l*d,y=l*g,w=i.x,_=i.y,f=i.z;return r[0]=(1-(E+c))*w,r[1]=(v+y)*w,r[2]=(S-m)*w,r[3]=0,r[4]=(v-y)*_,r[5]=(1-(p+c))*_,r[6]=(x+h)*_,r[7]=0,r[8]=(S+m)*f,r[9]=(x-h)*f,r[10]=(1-(p+E))*f,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let o=Ms.set(r[0],r[1],r[2]).length();const a=Ms.set(r[4],r[5],r[6]).length(),l=Ms.set(r[8],r[9],r[10]).length();s<0&&(o=-o),fi.copy(this);const u=1/o,d=1/a,g=1/l;return fi.elements[0]*=u,fi.elements[1]*=u,fi.elements[2]*=u,fi.elements[4]*=d,fi.elements[5]*=d,fi.elements[6]*=d,fi.elements[8]*=g,fi.elements[9]*=g,fi.elements[10]*=g,n.setFromRotationMatrix(fi),i.x=o,i.y=a,i.z=l,this}makePerspective(e,n,i,r,s,o,a=xi,l=!1){const u=this.elements,d=2*s/(n-e),g=2*s/(i-r),p=(n+e)/(n-e),v=(i+r)/(i-r);let S,E;if(l)S=s/(o-s),E=o*s/(o-s);else if(a===xi)S=-(o+s)/(o-s),E=-2*o*s/(o-s);else if(a===Pa)S=-o/(o-s),E=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=p,u[12]=0,u[1]=0,u[5]=g,u[9]=v,u[13]=0,u[2]=0,u[6]=0,u[10]=S,u[14]=E,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,n,i,r,s,o,a=xi,l=!1){const u=this.elements,d=2/(n-e),g=2/(i-r),p=-(n+e)/(n-e),v=-(i+r)/(i-r);let S,E;if(l)S=1/(o-s),E=o/(o-s);else if(a===xi)S=-2/(o-s),E=-(o+s)/(o-s);else if(a===Pa)S=-1/(o-s),E=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return u[0]=d,u[4]=0,u[8]=0,u[12]=p,u[1]=0,u[5]=g,u[9]=0,u[13]=v,u[2]=0,u[6]=0,u[10]=S,u[14]=E,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};Vu.prototype.isMatrix4=!0;let _t=Vu;const Ms=new X,fi=new _t,DM=new X(0,0,0),NM=new X(1,1,1),cr=new X,al=new X,kn=new X,Xm=new _t,Ym=new sr;class Fi{constructor(e=0,n=0,i=0,r=Fi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],u=r[5],d=r[9],g=r[2],p=r[6],v=r[10];switch(n){case"XYZ":this._y=Math.asin(ct(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,v),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ct(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,v),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-g,s),this._z=0);break;case"ZXY":this._x=Math.asin(ct(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-g,v),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ct(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(p,v),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ct(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-g,s)):(this._x=0,this._y=Math.atan2(a,v));break;case"XZY":this._z=Math.asin(-ct(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,u),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-d,v),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Xm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xm,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Ym.setFromEuler(this),this.setFromQuaternion(Ym,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Fi.DEFAULT_ORDER="XYZ";class U_{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let UM=0;const qm=new X,Es=new sr,zi=new _t,ll=new X,Do=new X,FM=new X,OM=new sr,$m=new X(1,0,0),Km=new X(0,1,0),Zm=new X(0,0,1),Jm={type:"added"},kM={type:"removed"},ws={type:"childadded",child:null},qc={type:"childremoved",child:null};class Jt extends vs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:UM++}),this.uuid=_s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Jt.DEFAULT_UP.clone();const e=new X,n=new Fi,i=new sr,r=new X(1,1,1);function s(){i.setFromEuler(n,!1)}function o(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ke}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=Jt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new U_,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,n){return Es.setFromAxisAngle(e,n),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis($m,e)}rotateY(e){return this.rotateOnAxis(Km,e)}rotateZ(e){return this.rotateOnAxis(Zm,e)}translateOnAxis(e,n){return qm.copy(e).applyQuaternion(this.quaternion),this.position.add(qm.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis($m,e)}translateY(e){return this.translateOnAxis(Km,e)}translateZ(e){return this.translateOnAxis(Zm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?ll.copy(e):ll.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Do.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Do,ll,this.up):zi.lookAt(ll,Do,this.up),this.quaternion.setFromRotationMatrix(zi),r&&(zi.extractRotation(r.matrixWorld),Es.setFromRotationMatrix(zi),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(gt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jm),ws.child=e,this.dispatchEvent(ws),ws.child=null):gt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(kM),qc.child=e,this.dispatchEvent(qc),qc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jm),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const o=this.children[i].getObjectByProperty(e,n);if(o!==void 0)return o}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,e,FM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Do,OM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let u=0,d=l.length;u<d;u++){const g=l[u];s(e.shapes,g)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,u=this.material.length;l<u;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(s(e.animations,l))}}if(n){const a=o(e.geometries),l=o(e.materials),u=o(e.textures),d=o(e.images),g=o(e.shapes),p=o(e.skeletons),v=o(e.animations),S=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),g.length>0&&(i.shapes=g),p.length>0&&(i.skeletons=p),v.length>0&&(i.animations=v),S.length>0&&(i.nodes=S)}return i.object=r,i;function o(a){const l=[];for(const u in a){const d=a[u];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Jt.DEFAULT_UP=new X(0,1,0);Jt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Jt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Kt extends Jt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const zM={type:"move"};class $c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,o=null;const a=this._targetRay,l=this._grip,u=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(u&&e.hand){o=!0;for(const E of e.hand.values()){const x=n.getJointPose(E,i),c=this._getHandJoint(u,E);x!==null&&(c.matrix.fromArray(x.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,c.jointRadius=x.radius),c.visible=x!==null}const d=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],p=d.position.distanceTo(g.position),v=.02,S=.005;u.inputState.pinching&&p>v+S?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&p<=v-S&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(zM)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const F_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},ul={h:0,s:0,l:0};function Kc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class He{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Hn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=ut.workingColorSpace){return this.r=e,this.g=n,this.b=i,ut.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=ut.workingColorSpace){if(e=TM(e,1),n=ct(n,0,1),i=ct(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,o=2*i-s;this.r=Kc(o,s,e+1/3),this.g=Kc(o,s,e),this.b=Kc(o,s,e-1/3)}return ut.colorSpaceToWorking(this,r),this}setStyle(e,n=Hn){function i(s){s!==void 0&&parseFloat(s)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:$e("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(o===6)return this.setHex(parseInt(s,16),n);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Hn){const i=F_[e.toLowerCase()];return i!==void 0?this.setHex(i,n):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ji(e.r),this.g=ji(e.g),this.b=ji(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Hn){return ut.workingToColorSpace(_n.copy(this),e),Math.round(ct(_n.r*255,0,255))*65536+Math.round(ct(_n.g*255,0,255))*256+Math.round(ct(_n.b*255,0,255))}getHexString(e=Hn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=ut.workingColorSpace){ut.workingToColorSpace(_n.copy(this),n);const i=_n.r,r=_n.g,s=_n.b,o=Math.max(i,r,s),a=Math.min(i,r,s);let l,u;const d=(a+o)/2;if(a===o)l=0,u=0;else{const g=o-a;switch(u=d<=.5?g/(o+a):g/(2-o-a),o){case i:l=(r-s)/g+(r<s?6:0);break;case r:l=(s-i)/g+2;break;case s:l=(i-r)/g+4;break}l/=6}return e.h=l,e.s=u,e.l=d,e}getRGB(e,n=ut.workingColorSpace){return ut.workingToColorSpace(_n.copy(this),n),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=Hn){ut.workingToColorSpace(_n.copy(this),e);const n=_n.r,i=_n.g,r=_n.b;return e!==Hn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+n,fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(fr),e.getHSL(ul);const i=Hc(fr.h,ul.h,n),r=Hc(fr.s,ul.s,n),s=Hc(fr.l,ul.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const _n=new He;He.NAMES=F_;class ku{constructor(e,n=1,i=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=n,this.far=i}clone(){return new ku(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class O_ extends Jt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const di=new X,Bi=new X,Zc=new X,Gi=new X,Ts=new X,As=new X,Qm=new X,Jc=new X,Qc=new X,jc=new X,ef=new kt,tf=new kt,nf=new kt;class ni{constructor(e=new X,n=new X,i=new X){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),di.subVectors(e,n),r.cross(di);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){di.subVectors(r,n),Bi.subVectors(i,n),Zc.subVectors(e,n);const o=di.dot(di),a=di.dot(Bi),l=di.dot(Zc),u=Bi.dot(Bi),d=Bi.dot(Zc),g=o*u-a*a;if(g===0)return s.set(0,0,0),null;const p=1/g,v=(u*l-a*d)*p,S=(o*d-a*l)*p;return s.set(1-v-S,S,v)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(e,n,i,r,s,o,a,l){return this.getBarycoord(e,n,i,r,Gi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Gi.x),l.addScaledVector(o,Gi.y),l.addScaledVector(a,Gi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,o){return ef.setScalar(0),tf.setScalar(0),nf.setScalar(0),ef.fromBufferAttribute(e,n),tf.fromBufferAttribute(e,i),nf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ef,s.x),o.addScaledVector(tf,s.y),o.addScaledVector(nf,s.z),o}static isFrontFacing(e,n,i,r){return di.subVectors(i,n),Bi.subVectors(e,n),di.cross(Bi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Bi.subVectors(this.a,this.b),di.cross(Bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ni.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return ni.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return ni.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return ni.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ni.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let o,a;Ts.subVectors(r,i),As.subVectors(s,i),Jc.subVectors(e,i);const l=Ts.dot(Jc),u=As.dot(Jc);if(l<=0&&u<=0)return n.copy(i);Qc.subVectors(e,r);const d=Ts.dot(Qc),g=As.dot(Qc);if(d>=0&&g<=d)return n.copy(r);const p=l*g-d*u;if(p<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),n.copy(i).addScaledVector(Ts,o);jc.subVectors(e,s);const v=Ts.dot(jc),S=As.dot(jc);if(S>=0&&v<=S)return n.copy(s);const E=v*u-l*S;if(E<=0&&u>=0&&S<=0)return a=u/(u-S),n.copy(i).addScaledVector(As,a);const x=d*S-v*g;if(x<=0&&g-d>=0&&v-S>=0)return Qm.subVectors(s,r),a=(g-d)/(g-d+(v-S)),n.copy(r).addScaledVector(Qm,a);const c=1/(x+E+p);return o=E*c,a=p*c,n.copy(i).addScaledVector(Ts,o).addScaledVector(As,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Gr{constructor(e=new X(1/0,1/0,1/0),n=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(hi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(hi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=hi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(s,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cl.copy(i.boundingBox)),cl.applyMatrix4(e.matrixWorld),this.union(cl)}const r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(No),fl.subVectors(this.max,No),Rs.subVectors(e.a,No),Cs.subVectors(e.b,No),bs.subVectors(e.c,No),dr.subVectors(Cs,Rs),hr.subVectors(bs,Cs),Yr.subVectors(Rs,bs);let n=[0,-dr.z,dr.y,0,-hr.z,hr.y,0,-Yr.z,Yr.y,dr.z,0,-dr.x,hr.z,0,-hr.x,Yr.z,0,-Yr.x,-dr.y,dr.x,0,-hr.y,hr.x,0,-Yr.y,Yr.x,0];return!rf(n,Rs,Cs,bs,fl)||(n=[1,0,0,0,1,0,0,0,1],!rf(n,Rs,Cs,bs,fl))?!1:(dl.crossVectors(dr,hr),n=[dl.x,dl.y,dl.z],rf(n,Rs,Cs,bs,fl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(hi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Hi=[new X,new X,new X,new X,new X,new X,new X,new X],hi=new X,cl=new Gr,Rs=new X,Cs=new X,bs=new X,dr=new X,hr=new X,Yr=new X,No=new X,fl=new X,dl=new X,qr=new X;function rf(t,e,n,i,r){for(let s=0,o=t.length-3;s<=o;s+=3){qr.fromArray(t,s);const a=r.x*Math.abs(qr.x)+r.y*Math.abs(qr.y)+r.z*Math.abs(qr.z),l=e.dot(qr),u=n.dot(qr),d=i.dot(qr);if(Math.max(-Math.max(l,u,d),Math.min(l,u,d))>a)return!1}return!0}const Yt=new X,hl=new qe;let BM=0;class si extends vs{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:BM++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=P_,this.updateRanges=[],this.gpuType=_i,this.version=0,this._normalizationScale=e!==void 0?oc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)hl.fromBufferAttribute(this,n),hl.applyMatrix3(e),this.setXY(n,hl.x,hl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix3(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyMatrix4(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.applyNormalMatrix(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Yt.fromBufferAttribute(this,n),Yt.transformDirection(e),this.setXYZ(n,Yt.x,Yt.y,Yt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):I_(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):D_(e,this.array)}}class k_ extends si{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class z_ extends si{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Nt extends si{constructor(e,n,i){super(new Float32Array(e),n,i)}}const GM=new Gr,Uo=new X,sf=new X;class So{constructor(e=new X,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):GM.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);const n=Uo.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Uo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(sf)),this.expandByPoint(Uo.copy(e.center).sub(sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let HM=0;const jn=new _t,of=new Jt,Ps=new X,zn=new Gr,Fo=new Gr,tn=new X;class Mn extends vs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:HM++}),this.uuid=_s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(SM(e)?z_:k_)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return jn.makeRotationFromQuaternion(e),this.applyMatrix4(jn),this}rotateX(e){return jn.makeRotationX(e),this.applyMatrix4(jn),this}rotateY(e){return jn.makeRotationY(e),this.applyMatrix4(jn),this}rotateZ(e){return jn.makeRotationZ(e),this.applyMatrix4(jn),this}translate(e,n,i){return jn.makeTranslation(e,n,i),this.applyMatrix4(jn),this}scale(e,n,i){return jn.makeScale(e,n,i),this.applyMatrix4(jn),this}lookAt(e){return of.lookAt(e),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ps).negate(),this.translate(Ps.x,Ps.y,Ps.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Nt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(tn.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(tn),tn.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(tn)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new So);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),n)for(let s=0,o=n.length;s<o;s++){const a=n[s];Fo.setFromBufferAttribute(a),this.morphTargetsRelative?(tn.addVectors(zn.min,Fo.min),zn.expandByPoint(tn),tn.addVectors(zn.max,Fo.max),zn.expandByPoint(tn)):(zn.expandByPoint(Fo.min),zn.expandByPoint(Fo.max))}zn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)tn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(tn));if(n)for(let s=0,o=n.length;s<o;s++){const a=n[s],l=this.morphTargetsRelative;for(let u=0,d=a.count;u<d;u++)tn.fromBufferAttribute(a,u),l&&(Ps.fromBufferAttribute(e,u),tn.add(Ps)),r=Math.max(r,i.distanceToSquared(tn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new si(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));const a=[],l=[],u=new Uint8Array(i.count);for(let T=0;T<i.count;T++)a[T]=new X,l[T]=new X;const d=new X,g=new X,p=new X,v=new qe,S=new qe,E=new qe,x=new X,c=new X;function h(T,C,P){u[T]=u[C]=u[P]=1,d.fromBufferAttribute(i,T),g.fromBufferAttribute(i,C),p.fromBufferAttribute(i,P),v.fromBufferAttribute(s,T),S.fromBufferAttribute(s,C),E.fromBufferAttribute(s,P),g.sub(d),p.sub(d),S.sub(v),E.sub(v);const b=1/(S.x*E.y-E.x*S.y);isFinite(b)&&(x.copy(g).multiplyScalar(E.y).addScaledVector(p,-S.y).multiplyScalar(b),c.copy(p).multiplyScalar(S.x).addScaledVector(g,-E.x).multiplyScalar(b),a[T].add(x),a[C].add(x),a[P].add(x),l[T].add(c),l[C].add(c),l[P].add(c))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let T=0,C=m.length;T<C;++T){const P=m[T],b=P.start,N=P.count;for(let L=b,U=b+N;L<U;L+=3)h(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const y=new X,w=new X,_=new X,f=new X;function M(T){_.fromBufferAttribute(r,T),f.copy(_);const C=a[T];y.copy(C),y.sub(_.multiplyScalar(_.dot(C))).normalize(),w.crossVectors(f,C);const b=w.dot(l[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,b)}for(let T=0,C=i.count;T<C;++T)u[T]&&M(T);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new si(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let p=0,v=i.count;p<v;p++)i.setXYZ(p,0,0,0);const r=new X,s=new X,o=new X,a=new X,l=new X,u=new X,d=new X,g=new X;if(e)for(let p=0,v=e.count;p<v;p+=3){const S=e.getX(p+0),E=e.getX(p+1),x=e.getX(p+2);r.fromBufferAttribute(n,S),s.fromBufferAttribute(n,E),o.fromBufferAttribute(n,x),d.subVectors(o,s),g.subVectors(r,s),d.cross(g),a.fromBufferAttribute(i,S),l.fromBufferAttribute(i,E),u.fromBufferAttribute(i,x),a.add(d),l.add(d),u.add(d),i.setXYZ(S,a.x,a.y,a.z),i.setXYZ(E,l.x,l.y,l.z),i.setXYZ(x,u.x,u.y,u.z)}else for(let p=0,v=n.count;p<v;p+=3)r.fromBufferAttribute(n,p+0),s.fromBufferAttribute(n,p+1),o.fromBufferAttribute(n,p+2),d.subVectors(o,s),g.subVectors(r,s),d.cross(g),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)tn.fromBufferAttribute(e,n),tn.normalize(),e.setXYZ(n,tn.x,tn.y,tn.z)}toNonIndexed(){function e(a,l){const u=a.array,d=a.itemSize,g=a.normalized,p=new u.constructor(l.length*d);let v=0,S=0;for(let E=0,x=l.length;E<x;E++){a.isInterleavedBufferAttribute?v=l[E]*a.data.stride+a.offset:v=l[E]*d;for(let c=0;c<d;c++)p[S++]=u[v++]}return new si(p,d,g)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new Mn,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],u=e(l,i);n.setAttribute(a,u)}const s=this.morphAttributes;for(const a in s){const l=[],u=s[a];for(let d=0,g=u.length;d<g;d++){const p=u[d],v=e(p,i);l.push(v)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const u=o[a];n.addGroup(u.start,u.count,u.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const u=i[l];e.data.attributes[l]=u.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const u=this.morphAttributes[l],d=[];for(let g=0,p=u.length;g<p;g++){const v=u[g];d.push(v.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(n))}const s=e.morphAttributes;for(const u in s){const d=[],g=s[u];for(let p=0,v=g.length;p<v;p++)d.push(g[p].clone(n));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let u=0,d=o.length;u<d;u++){const g=o[u];this.addGroup(g.start,g.count,g.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class VM{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=P_,this.updateRanges=[],this.version=0,this.uuid=_s()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=jm(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=jm(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function jm(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=_s()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const wn=new X;class zu{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?oc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)wn.fromBufferAttribute(this,n),wn.applyMatrix4(e),this.setXYZ(n,wn.x,wn.y,wn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)wn.fromBufferAttribute(this,n),wn.applyNormalMatrix(e),this.setXYZ(n,wn.x,wn.y,wn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)wn.fromBufferAttribute(this,n),wn.transformDirection(e),this.setXYZ(n,wn.x,wn.y,wn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Ou("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new si(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new zu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ou("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):I_(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):D_(e,this.data.array)}}const af=new X,WM=new X,XM=new Ke;class vr{constructor(e=new X(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=af.subVectors(i,n).cross(WM.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(af),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:n.copy(e.start).addScaledVector(r,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||XM.getNormalMatrix(e),r=this.coplanarPoint(af).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let YM=0;class xs extends vs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:YM++}),this.uuid=_s(),this.name="",this.type="Material",this.blending=ua,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=f_,this.blendDst=d_,this.blendEquation=ks,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mM,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){$e(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){$e(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(n){const s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new He().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new vr().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new qe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class B_ extends xs{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ls;const Oo=new X,Is=new X,Ds=new X,Ns=new qe,ko=new qe,G_=new _t,pl=new X,zo=new X,ml=new X,e0=new qe,lf=new qe,t0=new qe;class qM extends Jt{constructor(e=new B_){if(super(),this.isSprite=!0,this.type="Sprite",Ls===void 0){Ls=new Mn;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new VM(n,5);Ls.setIndex([0,1,2,0,2,3]),Ls.setAttribute("position",new zu(i,3,0,!1)),Ls.setAttribute("uv",new zu(i,2,3,!1))}this.geometry=Ls,this.material=e,this.center=new qe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&gt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Is.setFromMatrixScale(this.matrixWorld),G_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ds.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Is.multiplyScalar(-Ds.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const o=this.center;gl(pl.set(-.5,-.5,0),Ds,o,Is,r,s),gl(zo.set(.5,-.5,0),Ds,o,Is,r,s),gl(ml.set(.5,.5,0),Ds,o,Is,r,s),e0.set(0,0),lf.set(1,0),t0.set(1,1);let a=e.ray.intersectTriangle(pl,zo,ml,!1,Oo);if(a===null&&(gl(zo.set(-.5,.5,0),Ds,o,Is,r,s),lf.set(0,1),a=e.ray.intersectTriangle(pl,ml,zo,!1,Oo),a===null))return;const l=e.ray.origin.distanceTo(Oo);l<e.near||l>e.far||n.push({distance:l,point:Oo.clone(),uv:ni.getInterpolation(Oo,pl,zo,ml,e0,lf,t0,new qe),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function gl(t,e,n,i,r,s){Ns.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(ko.x=s*Ns.x-r*Ns.y,ko.y=r*Ns.x+s*Ns.y):ko.copy(Ns),t.copy(e),t.x+=ko.x,t.y+=ko.y,t.applyMatrix4(G_)}const Vi=new X,uf=new X,vl=new X,_l=new X;class H_{constructor(e=new X,n=new X(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Vi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,n),Vi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){uf.copy(e).add(n).multiplyScalar(.5),vl.copy(n).sub(e).normalize(),_l.copy(this.origin).sub(uf);const s=e.distanceTo(n)*.5,o=-this.direction.dot(vl),a=_l.dot(this.direction),l=-_l.dot(vl),u=_l.lengthSq(),d=Math.abs(1-o*o);let g,p,v,S;if(d>0)if(g=o*l-a,p=o*a-l,S=s*d,g>=0)if(p>=-S)if(p<=S){const E=1/d;g*=E,p*=E,v=g*(g+o*p+2*a)+p*(o*g+p+2*l)+u}else p=s,g=Math.max(0,-(o*p+a)),v=-g*g+p*(p+2*l)+u;else p=-s,g=Math.max(0,-(o*p+a)),v=-g*g+p*(p+2*l)+u;else p<=-S?(g=Math.max(0,-(-o*s+a)),p=g>0?-s:Math.min(Math.max(-s,-l),s),v=-g*g+p*(p+2*l)+u):p<=S?(g=0,p=Math.min(Math.max(-s,-l),s),v=p*(p+2*l)+u):(g=Math.max(0,-(o*s+a)),p=g>0?s:Math.min(Math.max(-s,-l),s),v=-g*g+p*(p+2*l)+u);else p=o>0?-s:s,g=Math.max(0,-(o*p+a)),v=-g*g+p*(p+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,g),r&&r.copy(uf).addScaledVector(vl,p),v}intersectSphere(e,n){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);const i=Vi.dot(this.direction),r=Vi.dot(Vi)-i*i,s=e.radius*e.radius;if(r>s)return null;const o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,o,a,l;const u=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,p=this.origin;return u>=0?(i=(e.min.x-p.x)*u,r=(e.max.x-p.x)*u):(i=(e.max.x-p.x)*u,r=(e.min.x-p.x)*u),d>=0?(s=(e.min.y-p.y)*d,o=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,o=(e.min.y-p.y)*d),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),g>=0?(a=(e.min.z-p.z)*g,l=(e.max.z-p.z)*g):(a=(e.max.z-p.z)*g,l=(e.min.z-p.z)*g),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,n,i,r,s){const o=this.origin,a=this.direction,l=a.x,u=a.y,d=a.z,g=e.x-o.x,p=e.y-o.y,v=e.z-o.z,S=n.x-o.x,E=n.y-o.y,x=n.z-o.z,c=i.x-o.x,h=i.y-o.y,m=i.z-o.z,y=Math.abs(l),w=Math.abs(u),_=Math.abs(d);let f,M,T,C,P,b,N,L,U,G,z,H;if(y>=w&&y>=_?(T=l,b=g,U=S,H=c,l>=0?(f=u,M=d,C=p,P=v,N=E,L=x,G=h,z=m):(f=d,M=u,C=v,P=p,N=x,L=E,G=m,z=h)):w>=_?(T=u,b=p,U=E,H=h,u>=0?(f=d,M=l,C=v,P=g,N=x,L=S,G=m,z=c):(f=l,M=d,C=g,P=v,N=S,L=x,G=c,z=m)):(T=d,b=v,U=x,H=m,d>=0?(f=l,M=u,C=g,P=p,N=S,L=E,G=c,z=h):(f=u,M=l,C=p,P=g,N=E,L=S,G=h,z=c)),T===0)return null;const B=f/T,Y=M/T,Q=1/T,pe=C-B*b,Le=P-Y*b,te=N-B*U,he=L-Y*U,Ee=G-B*H,Me=z-Y*H,ve=Ee*he-Me*te,Be=pe*Me-Le*Ee,ft=te*Le-he*pe;if(r){if(ve<0||Be<0||ft<0)return null}else if((ve<0||Be<0||ft<0)&&(ve>0||Be>0||ft>0))return null;const ke=ve+Be+ft;if(ke===0)return null;const et=Q*(ve*b+Be*U+ft*H);return(ke>0?et<0:et>0)?null:this.at(et/ke,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class La extends xs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=h_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const n0=new _t,$r=new H_,xl=new So,i0=new X,yl=new X,Sl=new X,Ml=new X,cf=new X,El=new X,r0=new X,wl=new X;class Oe extends Jt{constructor(e=new Mn,n=new La){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(s&&a){El.set(0,0,0);for(let l=0,u=s.length;l<u;l++){const d=a[l],g=s[l];d!==0&&(cf.fromBufferAttribute(g,e),o?El.addScaledVector(cf,d):El.addScaledVector(cf.sub(n),d))}n.add(El)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xl.copy(i.boundingSphere),xl.applyMatrix4(s),$r.copy(e.ray).recast(e.near),!(xl.containsPoint($r.origin)===!1&&($r.intersectSphere(xl,i0)===null||$r.origin.distanceToSquared(i0)>(e.far-e.near)**2))&&(n0.copy(s).invert(),$r.copy(e.ray).applyMatrix4(n0),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,$r)))}_computeIntersections(e,n,i){let r;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,g=s.attributes.normal,p=s.groups,v=s.drawRange;if(a!==null)if(Array.isArray(o))for(let S=0,E=p.length;S<E;S++){const x=p[S],c=o[x.materialIndex],h=Math.max(x.start,v.start),m=Math.min(a.count,Math.min(x.start+x.count,v.start+v.count));for(let y=h,w=m;y<w;y+=3){const _=a.getX(y),f=a.getX(y+1),M=a.getX(y+2);r=Tl(this,c,e,i,u,d,g,_,f,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const S=Math.max(0,v.start),E=Math.min(a.count,v.start+v.count);for(let x=S,c=E;x<c;x+=3){const h=a.getX(x),m=a.getX(x+1),y=a.getX(x+2);r=Tl(this,o,e,i,u,d,g,h,m,y),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let S=0,E=p.length;S<E;S++){const x=p[S],c=o[x.materialIndex],h=Math.max(x.start,v.start),m=Math.min(l.count,Math.min(x.start+x.count,v.start+v.count));for(let y=h,w=m;y<w;y+=3){const _=y,f=y+1,M=y+2;r=Tl(this,c,e,i,u,d,g,_,f,M),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=x.materialIndex,n.push(r))}}else{const S=Math.max(0,v.start),E=Math.min(l.count,v.start+v.count);for(let x=S,c=E;x<c;x+=3){const h=x,m=x+1,y=x+2;r=Tl(this,o,e,i,u,d,g,h,m,y),r&&(r.faceIndex=Math.floor(x/3),n.push(r))}}}}function $M(t,e,n,i,r,s,o,a){let l;if(e.side===bn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===ds,a),l===null)return null;wl.copy(a),wl.applyMatrix4(t.matrixWorld);const u=n.ray.origin.distanceTo(wl);return u<n.near||u>n.far?null:{distance:u,point:wl.clone(),object:t}}function Tl(t,e,n,i,r,s,o,a,l,u){t.getVertexPosition(a,yl),t.getVertexPosition(l,Sl),t.getVertexPosition(u,Ml);const d=$M(t,e,n,i,yl,Sl,Ml,r0);if(d){const g=new X;ni.getBarycoord(r0,yl,Sl,Ml,g),r&&(d.uv=ni.getInterpolatedAttribute(r,a,l,u,g,new qe)),s&&(d.uv1=ni.getInterpolatedAttribute(s,a,l,u,g,new qe)),o&&(d.normal=ni.getInterpolatedAttribute(o,a,l,u,g,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const p={a,b:l,c:u,normal:new X,materialIndex:0};ni.getNormal(yl,Sl,Ml,p.normal),d.face=p,d.barycoord=g}return d}class V_ extends yn{constructor(e=null,n=1,i=1,r,s,o,a,l,u=ln,d=ln,g,p){super(null,o,a,l,u,d,r,s,g,p),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class s0 extends si{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Us=new _t,o0=new _t,Al=[],a0=new Gr,KM=new _t,Bo=new Oe,Go=new So;class jr extends Oe{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new s0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,KM)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new Gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Us),a0.copy(e.boundingBox).applyMatrix4(Us),this.boundingBox.union(a0)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new So),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Us),Go.copy(e.boundingSphere).applyMatrix4(Us),this.boundingSphere.union(Go)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,n){return this.instanceColor===null?n.setRGB(1,1,1):n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){return n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(Bo.geometry=this.geometry,Bo.material=this.material,Bo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Go.copy(this.boundingSphere),Go.applyMatrix4(i),e.ray.intersectsSphere(Go)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Us),o0.multiplyMatrices(i,Us),Bo.matrixWorld=o0,Bo.raycast(e,Al);for(let o=0,a=Al.length;o<a;o++){const l=Al[o];l.instanceId=s,l.object=this,n.push(l)}Al.length=0}}setColorAt(e,n){return this.instanceColor===null&&(this.instanceColor=new s0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,n){return n.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new V_(new Float32Array(r*this.count),r,this.count,cp,_i));const s=this.morphTexture.source.data.data;let o=0;for(let u=0;u<i.length;u++)o+=i[u];const a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Kr=new So,ZM=new qe(.5,.5),Rl=new X;class Ia{constructor(e=new vr,n=new vr,i=new vr,r=new vr,s=new vr,o=new vr){this.planes=[e,n,i,r,s,o]}set(e,n,i,r,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=xi,i=!1){const r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],u=s[3],d=s[4],g=s[5],p=s[6],v=s[7],S=s[8],E=s[9],x=s[10],c=s[11],h=s[12],m=s[13],y=s[14],w=s[15];if(r[0].setComponents(u-o,v-d,c-S,w-h).normalize(),r[1].setComponents(u+o,v+d,c+S,w+h).normalize(),r[2].setComponents(u+a,v+g,c+E,w+m).normalize(),r[3].setComponents(u-a,v-g,c-E,w-m).normalize(),i)r[4].setComponents(l,p,x,y).normalize(),r[5].setComponents(u-l,v-p,c-x,w-y).normalize();else if(r[4].setComponents(u-l,v-p,c-x,w-y).normalize(),n===xi)r[5].setComponents(u+l,v+p,c+x,w+y).normalize();else if(n===Pa)r[5].setComponents(l,p,x,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Kr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){Kr.center.set(0,0,0);const n=ZM.distanceTo(e.center);return Kr.radius=.7071067811865476+n,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Rl.x=r.normal.x>0?e.max.x:e.min.x,Rl.y=r.normal.y>0?e.max.y:e.min.y,Rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Rl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const l0=new _t;class mp{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];l0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ia),i[r].setFromProjectionMatrix(l0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ia),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new mp().copy(this)}}class gp extends xs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const u0=new _t,rh=new H_,Cl=new So,bl=new X;class W_ extends Jt{constructor(e=new Mn,n=new gp){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cl.copy(i.boundingSphere),Cl.applyMatrix4(r),Cl.radius+=s,e.ray.intersectsSphere(Cl)===!1)return;u0.copy(r).invert(),rh.copy(e.ray).applyMatrix4(u0);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,u=i.index,g=i.attributes.position;if(u!==null){const p=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let S=p,E=v;S<E;S++){const x=u.getX(S);bl.fromBufferAttribute(g,x),c0(bl,x,l,r,e,n,this)}}else{const p=Math.max(0,o.start),v=Math.min(g.count,o.start+o.count);for(let S=p,E=v;S<E;S++)bl.fromBufferAttribute(g,S),c0(bl,S,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){const a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function c0(t,e,n,i,r,s,o){const a=rh.distanceSqToPoint(t);if(a<n){const l=new X;rh.closestPointToPoint(t,l),l.applyMatrix4(i);const u=r.ray.origin.distanceTo(l);if(u<r.near||u>r.far)return;s.push({distance:u,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class X_ extends yn{constructor(e=[],n=ho,i,r,s,o,a,l,u,d){super(e,n,i,r,s,o,a,l,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class JM extends yn{constructor(e,n,i,r,s,o,a,l,u){super(e,n,i,r,s,o,a,l,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mo extends yn{constructor(e,n,i=Ni,r,s,o,a=ln,l=ln,u,d=Fr,g=1){if(d!==Fr&&d!==wr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:n,depth:g};super(p,r,s,o,a,l,d,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class Y_ extends mo{constructor(e,n=Ni,i=ho,r,s,o=ln,a=ln,l,u=Fr){const d={width:e,height:e,depth:1},g=[d,d,d,d,d,d];super(e,e,n,i,r,s,o,a,l,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class q_ extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class $n extends Mn{constructor(e=1,n=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};const a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);const l=[],u=[],d=[],g=[];let p=0,v=0;S("z","y","x",-1,-1,i,n,e,o,s,0),S("z","y","x",1,-1,i,n,-e,o,s,1),S("x","z","y",1,1,e,i,n,r,o,2),S("x","z","y",1,-1,e,i,-n,r,o,3),S("x","y","z",1,-1,e,n,i,r,s,4),S("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Nt(u,3)),this.setAttribute("normal",new Nt(d,3)),this.setAttribute("uv",new Nt(g,2));function S(E,x,c,h,m,y,w,_,f,M,T){const C=y/f,P=w/M,b=y/2,N=w/2,L=_/2,U=f+1,G=M+1;let z=0,H=0;const B=new X;for(let Y=0;Y<G;Y++){const Q=Y*P-N;for(let pe=0;pe<U;pe++){const Le=pe*C-b;B[E]=Le*h,B[x]=Q*m,B[c]=L,u.push(B.x,B.y,B.z),B[E]=0,B[x]=0,B[c]=_>0?1:-1,d.push(B.x,B.y,B.z),g.push(pe/f),g.push(1-Y/M),z+=1}}for(let Y=0;Y<M;Y++)for(let Q=0;Q<f;Q++){const pe=p+Q+U*Y,Le=p+Q+U*(Y+1),te=p+(Q+1)+U*(Y+1),he=p+(Q+1)+U*Y;l.push(pe,Le,he),l.push(Le,te,he),H+=6}a.addGroup(v,H,T),v+=H,p+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class go extends Mn{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],o=[],a=[],l=[],u=new X,d=new qe;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let g=0,p=3;g<=n;g++,p+=3){const v=i+g/n*r;u.x=e*Math.cos(v),u.y=e*Math.sin(v),o.push(u.x,u.y,u.z),a.push(0,0,1),d.x=(o[p]/e+1)/2,d.y=(o[p+1]/e+1)/2,l.push(d.x,d.y)}for(let g=1;g<=n;g++)s.push(g,g+1,0);this.setIndex(s),this.setAttribute("position",new Nt(o,3)),this.setAttribute("normal",new Nt(a,3)),this.setAttribute("uv",new Nt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class rn extends Mn{constructor(e=1,n=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const u=this;r=Math.floor(r),s=Math.floor(s);const d=[],g=[],p=[],v=[];let S=0;const E=[],x=i/2;let c=0;h(),o===!1&&(e>0&&m(!0),n>0&&m(!1)),this.setIndex(d),this.setAttribute("position",new Nt(g,3)),this.setAttribute("normal",new Nt(p,3)),this.setAttribute("uv",new Nt(v,2));function h(){const y=new X,w=new X;let _=0;const f=(n-e)/i;for(let M=0;M<=s;M++){const T=[],C=M/s,P=C*(n-e)+e;for(let b=0;b<=r;b++){const N=b/r,L=N*l+a,U=Math.sin(L),G=Math.cos(L);w.x=P*U,w.y=-C*i+x,w.z=P*G,g.push(w.x,w.y,w.z),y.set(U,f,G).normalize(),p.push(y.x,y.y,y.z),v.push(N,1-C),T.push(S++)}E.push(T)}for(let M=0;M<r;M++)for(let T=0;T<s;T++){const C=E[T][M],P=E[T+1][M],b=E[T+1][M+1],N=E[T][M+1];(e>0||T!==0)&&(d.push(C,P,N),_+=3),(n>0||T!==s-1)&&(d.push(P,b,N),_+=3)}u.addGroup(c,_,0),c+=_}function m(y){const w=S,_=new qe,f=new X;let M=0;const T=y===!0?e:n,C=y===!0?1:-1;for(let b=1;b<=r;b++)g.push(0,x*C,0),p.push(0,C,0),v.push(.5,.5),S++;const P=S;for(let b=0;b<=r;b++){const L=b/r*l+a,U=Math.cos(L),G=Math.sin(L);f.x=T*G,f.y=x*C,f.z=T*U,g.push(f.x,f.y,f.z),p.push(0,C,0),_.x=U*.5+.5,_.y=G*.5*C+.5,v.push(_.x,_.y),S++}for(let b=0;b<r;b++){const N=w+b,L=P+b;y===!0?d.push(L,L+1,N):d.push(L+1,L,N),M+=3}u.addGroup(c,M,y===!0?1:2),c+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rn(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Tr extends rn{constructor(e=1,n=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,n,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new Tr(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ac extends Mn{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const s=[],o=[];a(r),u(i),d(),this.setAttribute("position",new Nt(s,3)),this.setAttribute("normal",new Nt(s.slice(),3)),this.setAttribute("uv",new Nt(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(h){const m=new X,y=new X,w=new X;for(let _=0;_<n.length;_+=3)v(n[_+0],m),v(n[_+1],y),v(n[_+2],w),l(m,y,w,h)}function l(h,m,y,w){const _=w+1,f=[];for(let M=0;M<=_;M++){f[M]=[];const T=h.clone().lerp(y,M/_),C=m.clone().lerp(y,M/_),P=_-M;for(let b=0;b<=P;b++)b===0&&M===_?f[M][b]=T:f[M][b]=T.clone().lerp(C,b/P)}for(let M=0;M<_;M++)for(let T=0;T<2*(_-M)-1;T++){const C=Math.floor(T/2);T%2===0?(p(f[M][C+1]),p(f[M+1][C]),p(f[M][C])):(p(f[M][C+1]),p(f[M+1][C+1]),p(f[M+1][C]))}}function u(h){const m=new X;for(let y=0;y<s.length;y+=3)m.x=s[y+0],m.y=s[y+1],m.z=s[y+2],m.normalize().multiplyScalar(h),s[y+0]=m.x,s[y+1]=m.y,s[y+2]=m.z}function d(){const h=new X;for(let m=0;m<s.length;m+=3){h.x=s[m+0],h.y=s[m+1],h.z=s[m+2];const y=x(h)/2/Math.PI+.5,w=c(h)/Math.PI+.5;o.push(y,1-w)}S(),g()}function g(){for(let h=0;h<o.length;h+=6){const m=o[h+0],y=o[h+2],w=o[h+4],_=Math.max(m,y,w),f=Math.min(m,y,w);_>.9&&f<.1&&(m<.2&&(o[h+0]+=1),y<.2&&(o[h+2]+=1),w<.2&&(o[h+4]+=1))}}function p(h){s.push(h.x,h.y,h.z)}function v(h,m){const y=h*3;m.x=e[y+0],m.y=e[y+1],m.z=e[y+2]}function S(){const h=new X,m=new X,y=new X,w=new X,_=new qe,f=new qe,M=new qe;for(let T=0,C=0;T<s.length;T+=9,C+=6){h.set(s[T+0],s[T+1],s[T+2]),m.set(s[T+3],s[T+4],s[T+5]),y.set(s[T+6],s[T+7],s[T+8]),_.set(o[C+0],o[C+1]),f.set(o[C+2],o[C+3]),M.set(o[C+4],o[C+5]),w.copy(h).add(m).add(y).divideScalar(3);const P=x(w);E(_,C+0,h,P),E(f,C+2,m,P),E(M,C+4,y,P)}}function E(h,m,y,w){w<0&&h.x===1&&(o[m]=h.x-1),y.x===0&&y.z===0&&(o[m]=w/2/Math.PI+.5)}function x(h){return Math.atan2(h.z,-h.x)}function c(h){return Math.atan2(-h.y,Math.sqrt(h.x*h.x+h.z*h.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ac(e.vertices,e.indices,e.radius,e.detail)}}class vp extends ac{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,s=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(s,o,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new vp(e.radius,e.detail)}}class _p extends ac{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new _p(e.radius,e.detail)}}class Mo extends Mn{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,o=n/2,a=Math.floor(i),l=Math.floor(r),u=a+1,d=l+1,g=e/a,p=n/l,v=[],S=[],E=[],x=[];for(let c=0;c<d;c++){const h=c*p-o;for(let m=0;m<u;m++){const y=m*g-s;S.push(y,-h,0),E.push(0,0,1),x.push(m/a),x.push(1-c/l)}}for(let c=0;c<l;c++)for(let h=0;h<a;h++){const m=h+u*c,y=h+u*(c+1),w=h+1+u*(c+1),_=h+1+u*c;v.push(m,y,_),v.push(y,w,_)}this.setIndex(v),this.setAttribute("position",new Nt(S,3)),this.setAttribute("normal",new Nt(E,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mo(e.width,e.height,e.widthSegments,e.heightSegments)}}class Bu extends Mn{constructor(e=.5,n=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],u=[],d=[];let g=e;const p=(n-e)/r,v=new X,S=new qe;for(let E=0;E<=r;E++){for(let x=0;x<=i;x++){const c=s+x/i*o;v.x=g*Math.cos(c),v.y=g*Math.sin(c),l.push(v.x,v.y,v.z),u.push(0,0,1),S.x=(v.x/n+1)/2,S.y=(v.y/n+1)/2,d.push(S.x,S.y)}g+=p}for(let E=0;E<r;E++){const x=E*(i+1);for(let c=0;c<i;c++){const h=c+x,m=h,y=h+i+1,w=h+i+2,_=h+1;a.push(m,y,_),a.push(y,w,_)}}this.setIndex(a),this.setAttribute("position",new Nt(l,3)),this.setAttribute("normal",new Nt(u,3)),this.setAttribute("uv",new Nt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wt extends Mn{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(o+a,Math.PI);let u=0;const d=[],g=new X,p=new X,v=[],S=[],E=[],x=[];for(let c=0;c<=i;c++){const h=[],m=c/i,y=o+m*a,w=e*Math.cos(y),_=Math.sqrt(e*e-w*w);let f=0;c===0&&o===0?f=.5/n:c===i&&l===Math.PI&&(f=-.5/n);for(let M=0;M<=n;M++){const T=M/n,C=r+T*s;g.x=-_*Math.cos(C),g.y=w,g.z=_*Math.sin(C),S.push(g.x,g.y,g.z),p.copy(g).normalize(),E.push(p.x,p.y,p.z),x.push(T+f,1-m),h.push(u++)}d.push(h)}for(let c=0;c<i;c++)for(let h=0;h<n;h++){const m=d[c][h+1],y=d[c][h],w=d[c+1][h],_=d[c+1][h+1];(c!==0||o>0)&&v.push(m,y,_),(c!==i-1||l<Math.PI)&&v.push(y,w,_)}this.setIndex(v),this.setAttribute("position",new Nt(S,3)),this.setAttribute("normal",new Nt(E,3)),this.setAttribute("uv",new Nt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wt(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function vo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(f0(r))r.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(f0(r[0])){const s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function An(t){const e={};for(let n=0;n<t.length;n++){const i=vo(t[n]);for(const r in i)e[r]=i[r]}return e}function f0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function QM(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function $_(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ut.workingColorSpace}const jM={clone:vo,merge:An};var e1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,t1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Or extends xs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=e1,this.fragmentShader=t1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=QM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const o=this.uniforms[r].value;o&&o.isTexture?n.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?n.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?n.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?n.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?n.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?n.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?n.uniforms[r]={type:"m4",value:o.toArray()}:n.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new He().setHex(r.value);break;case"v2":this.uniforms[i].value=new qe().fromArray(r.value);break;case"v3":this.uniforms[i].value=new X().fromArray(r.value);break;case"v4":this.uniforms[i].value=new kt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(r.value);break;case"m4":this.uniforms[i].value=new _t().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class n1 extends Or{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class nt extends xs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nh,this.normalScale=new qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class i1 extends xs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hM,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class r1 extends xs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class xp extends Jt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class K_ extends xp{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const ff=new _t,d0=new X,h0=new X;class Z_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qe(512,512),this.mapType=Xn,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new qe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;d0.setFromMatrixPosition(e.matrixWorld),n.position.copy(d0),h0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(h0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){ff.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(ff,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,l=r?r.x/s.x:0,u=r?r.y/s.y:0;e.coordinateSystem===Pa||e.reversedDepth?n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,1,0,0,0,0,1):n.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+u,0,0,.5,.5,0,0,0,1),n.multiply(ff)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Pl=new X,Ll=new sr,Ti=new X;class J_ extends Jt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Pl,Ll,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Pl,Ll,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Pl,Ll,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const pr=new X,p0=new qe,m0=new qe;class Vn extends J_{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=ih*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Gc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ih*2*Math.atan(Math.tan(Gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){pr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pr.x,pr.y).multiplyScalar(-e/pr.z),pr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(pr.x,pr.y).multiplyScalar(-e/pr.z)}getViewSize(e,n){return this.getViewBounds(e,p0,m0),n.subVectors(m0,p0)}setViewOffset(e,n,i,r,s,o){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Gc*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,u=o.fullHeight;s+=o.offsetX*r/l,n-=o.offsetY*i/u,r*=o.width/l,i*=o.height/u}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class s1 extends Z_{constructor(){super(new Vn(90,1,.5,500)),this.isPointLightShadow=!0}}class sh extends xp{constructor(e,n,i=0,r=2){super(e,n),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new s1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,n){return super.copy(e,n),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.distance=this.distance,n.object.decay=this.decay,n.object.shadow=this.shadow.toJSON(),n}}class Q_ extends J_{constructor(e=-1,n=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,o=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,o=s+u*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class o1 extends Z_{constructor(){super(new Q_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class oh extends xp{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Jt.DEFAULT_UP),this.updateMatrix(),this.target=new Jt,this.shadow=new o1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}const Fs=-90,Os=1;class ah extends Jt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Vn(Fs,Os,e,n);r.layers=this.layers,this.add(r);const s=new Vn(Fs,Os,e,n);s.layers=this.layers,this.add(s);const o=new Vn(Fs,Os,e,n);o.layers=this.layers,this.add(o);const a=new Vn(Fs,Os,e,n);a.layers=this.layers,this.add(a);const l=new Vn(Fs,Os,e,n);l.layers=this.layers,this.add(l);const u=new Vn(Fs,Os,e,n);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,o,a,l]=n;for(const u of n)this.remove(u);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of n)this.add(u),u.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,u,d]=this.children,g=e.getRenderTarget(),p=e.getActiveCubeFace(),v=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;const E=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,2,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,3,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,u),i.texture.mipmapsAutoUpdate=E,e.setRenderTarget(i,5,r),x&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(g,p,v),e.xr.enabled=S,i.texture.needsPMREMUpdate=!0}}class a1 extends Vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function g0(t,e,n,i){const r=l1(i);switch(n){case T_:return t*e;case cp:return t*e/r.components*r.byteLength;case fp:return t*e/r.components*r.byteLength;case hs:return t*e*2/r.components*r.byteLength;case dp:return t*e*2/r.components*r.byteLength;case A_:return t*e*3/r.components*r.byteLength;case Pi:return t*e*4/r.components*r.byteLength;case hp:return t*e*4/r.components*r.byteLength;case tu:case nu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case iu:case ru:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Rd:case bd:return Math.max(t,16)*Math.max(e,8)/4;case Ad:case Cd:return Math.max(t,8)*Math.max(e,8)/2;case Pd:case Ld:case Dd:case Nd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Id:case Iu:case Ud:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fd:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Od:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case kd:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case zd:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Bd:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Gd:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Hd:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Vd:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Wd:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Xd:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Yd:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case qd:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case $d:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Kd:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Zd:case Jd:case Qd:return Math.ceil(t/4)*Math.ceil(e/4)*16;case jd:case eh:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Du:case th:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function l1(t){switch(t){case Xn:case S_:return{byteLength:1,components:1};case ba:case M_:case Ui:return{byteLength:2,components:1};case lp:case up:return{byteLength:2,components:4};case Ni:case ap:case _i:return{byteLength:4,components:1};case E_:case w_:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sp}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function j_(){let t=null,e=!1,n=null,i=null;function r(s,o){i=t.requestAnimationFrame(r),n(s,o)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function u1(t){const e=new WeakMap;function n(a,l){const u=a.array,d=a.usage,g=u.byteLength,p=t.createBuffer();t.bindBuffer(l,p),t.bufferData(l,u,d),a.onUploadCallback();let v;if(u instanceof Float32Array)v=t.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=t.HALF_FLOAT;else if(u instanceof Uint16Array)a.isFloat16BufferAttribute?v=t.HALF_FLOAT:v=t.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=t.SHORT;else if(u instanceof Uint32Array)v=t.UNSIGNED_INT;else if(u instanceof Int32Array)v=t.INT;else if(u instanceof Int8Array)v=t.BYTE;else if(u instanceof Uint8Array)v=t.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:p,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:a.version,size:g}}function i(a,l,u){const d=l.array,g=l.updateRanges;if(t.bindBuffer(u,a),g.length===0)t.bufferSubData(u,0,d);else{g.sort((v,S)=>v.start-S.start);let p=0;for(let v=1;v<g.length;v++){const S=g[p],E=g[v];E.start<=S.start+S.count+1?S.count=Math.max(S.count,E.start+E.count-S.start):(++p,g[p]=E)}g.length=p+1;for(let v=0,S=g.length;v<S;v++){const E=g[v];t.bufferSubData(u,E.start*d.BYTES_PER_ELEMENT,d,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const u=e.get(a);if(u===void 0)e.set(a,n(a,l));else if(u.version<a.version){if(u.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,a,l),u.version=a.version}}return{get:r,remove:s,update:o}}var c1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,f1=`#ifdef USE_ALPHAHASH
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
#endif`,d1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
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
#endif`,x1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E1=`#ifdef USE_IRIDESCENCE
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
#endif`,w1=`#ifdef USE_BUMPMAP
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
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,b1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,L1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,D1=`#define PI 3.141592653589793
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
} // validated`,N1=`vec3 transformedNormal = objectNormal;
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
#endif`,U1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",B1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G1=`#ifdef USE_ENVMAP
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
#endif`,H1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,V1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,X1=`#ifdef USE_ENVMAP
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
#endif`,Y1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Z1=`#ifdef USE_GRADIENTMAP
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
}`,J1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Q1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,eE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,tE=`#ifdef USE_ENVMAP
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
#endif`,nE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,iE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oE=`PhysicalMaterial material;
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
#endif`,aE=`uniform sampler2D dfgLUT;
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
}`,lE=`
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
#endif`,uE=`#if defined( RE_IndirectDiffuse )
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
#endif`,cE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,dE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_E=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xE=`#if defined( USE_POINTS_UV )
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
#endif`,yE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,SE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ME=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,EE=`#if defined( USE_MORPHCOLORS )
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
#endif`,wE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,TE=`#ifdef USE_MORPHTARGETS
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
#endif`,AE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,RE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,CE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,PE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,LE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,IE=`#ifdef USE_NORMALMAP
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
#endif`,DE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,NE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,UE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,FE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,OE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,BE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,GE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,HE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,VE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,WE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,XE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,YE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$E=`float getShadowMask() {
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
}`,KE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ZE=`#ifdef USE_SKINNING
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
#endif`,JE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,QE=`#ifdef USE_SKINNING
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
#endif`,jE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ew=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,iw=`#ifdef USE_TRANSMISSION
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
#endif`,rw=`#ifdef USE_TRANSMISSION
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
#endif`,sw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ow=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const uw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cw=`uniform sampler2D t2D;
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
}`,fw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dw=`uniform float backgroundBlurriness;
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
}`,hw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mw=`#include <common>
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
}`,gw=`#if DEPTH_PACKING == 3200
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
}`,vw=`#define DISTANCE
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
}`,_w=`#define DISTANCE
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
}`,xw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sw=`uniform float scale;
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
}`,Mw=`uniform vec3 diffuse;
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
}`,Ew=`#include <common>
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
}`,ww=`uniform vec3 diffuse;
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
}`,Tw=`#define LAMBERT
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
}`,Aw=`#define LAMBERT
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
}`,Rw=`#define MATCAP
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
}`,Cw=`#define MATCAP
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
}`,bw=`#define NORMAL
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
}`,Pw=`#define NORMAL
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
}`,Lw=`#define PHONG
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
}`,Iw=`#define PHONG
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
}`,Dw=`#define STANDARD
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
}`,Nw=`#define STANDARD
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
}`,Uw=`#define TOON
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
}`,Fw=`#define TOON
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
}`,Ow=`uniform float size;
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
}`,kw=`uniform vec3 diffuse;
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
}`,zw=`#include <common>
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
}`,Bw=`uniform vec3 color;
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
}`,Gw=`uniform float rotation;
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
}`,Hw=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:c1,alphahash_pars_fragment:f1,alphamap_fragment:d1,alphamap_pars_fragment:h1,alphatest_fragment:p1,alphatest_pars_fragment:m1,aomap_fragment:g1,aomap_pars_fragment:v1,batching_pars_vertex:_1,batching_vertex:x1,begin_vertex:y1,beginnormal_vertex:S1,bsdfs:M1,iridescence_fragment:E1,bumpmap_pars_fragment:w1,clipping_planes_fragment:T1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:R1,clipping_planes_vertex:C1,color_fragment:b1,color_pars_fragment:P1,color_pars_vertex:L1,color_vertex:I1,common:D1,defaultnormal_vertex:N1,displacementmap_pars_vertex:U1,displacementmap_vertex:F1,emissivemap_fragment:O1,emissivemap_pars_fragment:k1,colorspace_fragment:z1,colorspace_pars_fragment:B1,envmap_fragment:G1,envmap_common_pars_fragment:H1,envmap_pars_fragment:V1,envmap_pars_vertex:W1,envmap_physical_pars_fragment:tE,envmap_vertex:X1,fog_vertex:Y1,fog_pars_vertex:q1,fog_fragment:$1,fog_pars_fragment:K1,gradientmap_pars_fragment:Z1,lightmap_pars_fragment:J1,lights_lambert_fragment:Q1,lights_lambert_pars_fragment:j1,lights_pars_begin:eE,lights_toon_fragment:nE,lights_toon_pars_fragment:iE,lights_phong_fragment:rE,lights_phong_pars_fragment:sE,lights_physical_fragment:oE,lights_physical_pars_fragment:aE,lights_fragment_begin:lE,lights_fragment_maps:uE,lights_fragment_end:cE,lightprobes_pars_fragment:fE,logdepthbuf_fragment:dE,logdepthbuf_pars_fragment:hE,logdepthbuf_pars_vertex:pE,logdepthbuf_vertex:mE,map_fragment:gE,map_pars_fragment:vE,map_particle_fragment:_E,map_particle_pars_fragment:xE,metalnessmap_fragment:yE,metalnessmap_pars_fragment:SE,morphinstance_vertex:ME,morphcolor_vertex:EE,morphnormal_vertex:wE,morphtarget_pars_vertex:TE,morphtarget_vertex:AE,normal_fragment_begin:RE,normal_fragment_maps:CE,normal_pars_fragment:bE,normal_pars_vertex:PE,normal_vertex:LE,normalmap_pars_fragment:IE,clearcoat_normal_fragment_begin:DE,clearcoat_normal_fragment_maps:NE,clearcoat_pars_fragment:UE,iridescence_pars_fragment:FE,opaque_fragment:OE,packing:kE,premultiplied_alpha_fragment:zE,project_vertex:BE,dithering_fragment:GE,dithering_pars_fragment:HE,roughnessmap_fragment:VE,roughnessmap_pars_fragment:WE,shadowmap_pars_fragment:XE,shadowmap_pars_vertex:YE,shadowmap_vertex:qE,shadowmask_pars_fragment:$E,skinbase_vertex:KE,skinning_pars_vertex:ZE,skinning_vertex:JE,skinnormal_vertex:QE,specularmap_fragment:jE,specularmap_pars_fragment:ew,tonemapping_fragment:tw,tonemapping_pars_fragment:nw,transmission_fragment:iw,transmission_pars_fragment:rw,uv_pars_fragment:sw,uv_pars_vertex:ow,uv_vertex:aw,worldpos_vertex:lw,background_vert:uw,background_frag:cw,backgroundCube_vert:fw,backgroundCube_frag:dw,cube_vert:hw,cube_frag:pw,depth_vert:mw,depth_frag:gw,distance_vert:vw,distance_frag:_w,equirect_vert:xw,equirect_frag:yw,linedashed_vert:Sw,linedashed_frag:Mw,meshbasic_vert:Ew,meshbasic_frag:ww,meshlambert_vert:Tw,meshlambert_frag:Aw,meshmatcap_vert:Rw,meshmatcap_frag:Cw,meshnormal_vert:bw,meshnormal_frag:Pw,meshphong_vert:Lw,meshphong_frag:Iw,meshphysical_vert:Dw,meshphysical_frag:Nw,meshtoon_vert:Uw,meshtoon_frag:Fw,points_vert:Ow,points_frag:kw,shadow_vert:zw,shadow_frag:Bw,sprite_vert:Gw,sprite_frag:Hw},Re={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},Ci={basic:{uniforms:An([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:An([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)},envMapIntensity:{value:1}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:An([Re.common,Re.specularmap,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,Re.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:An([Re.common,Re.envmap,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.roughnessmap,Re.metalnessmap,Re.fog,Re.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:An([Re.common,Re.aomap,Re.lightmap,Re.emissivemap,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.gradientmap,Re.fog,Re.lights,{emissive:{value:new He(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:An([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,Re.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:An([Re.points,Re.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:An([Re.common,Re.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:An([Re.common,Re.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:An([Re.common,Re.bumpmap,Re.normalmap,Re.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:An([Re.sprite,Re.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distance:{uniforms:An([Re.common,Re.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distance_vert,fragmentShader:tt.distance_frag},shadow:{uniforms:An([Re.lights,Re.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Ci.physical={uniforms:An([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const Il={r:0,b:0,g:0},Vw=new _t,ex=new Ke;ex.set(-1,0,0,0,1,0,0,0,1);function Ww(t,e,n,i,r,s){const o=new He(0);let a=r===!0?0:1,l,u,d=null,g=0,p=null;function v(h){let m=h.isScene===!0?h.background:null;if(m&&m.isTexture){const y=h.backgroundBlurriness>0;m=e.get(m,y)}return m}function S(h){let m=!1;const y=v(h);y===null?x(o,a):y&&y.isColor&&(x(y,1),m=!0);const w=t.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,s):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function E(h,m){const y=v(m);y&&y.isCubeTexture?(u===void 0&&(u=new Oe(new $n(1,1,1),new Or({name:"BackgroundCubeMaterial",uniforms:vo(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,_,f){this.matrixWorld.copyPosition(f.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=y,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Vw.makeRotationFromEuler(m.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(ex),u.material.toneMapped=ut.getTransfer(y.colorSpace)!==St,(d!==y||g!==y.version||p!==t.toneMapping)&&(u.material.needsUpdate=!0,d=y,g=y.version,p=t.toneMapping),u.layers.enableAll(),h.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Oe(new Mo(2,2),new Or({name:"BackgroundMaterial",uniforms:vo(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.toneMapped=ut.getTransfer(y.colorSpace)!==St,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(d!==y||g!==y.version||p!==t.toneMapping)&&(l.material.needsUpdate=!0,d=y,g=y.version,p=t.toneMapping),l.layers.enableAll(),h.unshift(l,l.geometry,l.material,0,0,null))}function x(h,m){h.getRGB(Il,$_(t)),n.buffers.color.setClear(Il.r,Il.g,Il.b,m,s)}function c(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(h,m=1){o.set(h),a=m,x(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(h){a=h,x(o,a)},render:S,addToRenderList:E,dispose:c}}function Xw(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,o=!1;function a(P,b,N,L,U){let G=!1;const z=g(P,L,N,b);s!==z&&(s=z,u(s.object)),G=v(P,L,N,U),G&&S(P,L,N,U),U!==null&&e.update(U,t.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(P,b,N,L),U!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(U).buffer))}function l(){return t.createVertexArray()}function u(P){return t.bindVertexArray(P)}function d(P){return t.deleteVertexArray(P)}function g(P,b,N,L){const U=L.wireframe===!0;let G=i[b.id];G===void 0&&(G={},i[b.id]=G);const z=P.isInstancedMesh===!0?P.id:0;let H=G[z];H===void 0&&(H={},G[z]=H);let B=H[N.id];B===void 0&&(B={},H[N.id]=B);let Y=B[U];return Y===void 0&&(Y=p(l()),B[U]=Y),Y}function p(P){const b=[],N=[],L=[];for(let U=0;U<n;U++)b[U]=0,N[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:N,attributeDivisors:L,object:P,attributes:{},index:null}}function v(P,b,N,L){const U=s.attributes,G=b.attributes;let z=0;const H=N.getAttributes();for(const B in H)if(H[B].location>=0){const Q=U[B];let pe=G[B];if(pe===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(pe=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(pe=P.instanceColor)),Q===void 0||Q.attribute!==pe||pe&&Q.data!==pe.data)return!0;z++}return s.attributesNum!==z||s.index!==L}function S(P,b,N,L){const U={},G=b.attributes;let z=0;const H=N.getAttributes();for(const B in H)if(H[B].location>=0){let Q=G[B];Q===void 0&&(B==="instanceMatrix"&&P.instanceMatrix&&(Q=P.instanceMatrix),B==="instanceColor"&&P.instanceColor&&(Q=P.instanceColor));const pe={};pe.attribute=Q,Q&&Q.data&&(pe.data=Q.data),U[B]=pe,z++}s.attributes=U,s.attributesNum=z,s.index=L}function E(){const P=s.newAttributes;for(let b=0,N=P.length;b<N;b++)P[b]=0}function x(P){c(P,0)}function c(P,b){const N=s.newAttributes,L=s.enabledAttributes,U=s.attributeDivisors;N[P]=1,L[P]===0&&(t.enableVertexAttribArray(P),L[P]=1),U[P]!==b&&(t.vertexAttribDivisor(P,b),U[P]=b)}function h(){const P=s.newAttributes,b=s.enabledAttributes;for(let N=0,L=b.length;N<L;N++)b[N]!==P[N]&&(t.disableVertexAttribArray(N),b[N]=0)}function m(P,b,N,L,U,G,z){z===!0?t.vertexAttribIPointer(P,b,N,U,G):t.vertexAttribPointer(P,b,N,L,U,G)}function y(P,b,N,L){E();const U=L.attributes,G=N.getAttributes(),z=b.defaultAttributeValues;for(const H in G){const B=G[H];if(B.location>=0){let Y=U[H];if(Y===void 0&&(H==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),H==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor)),Y!==void 0){const Q=Y.normalized,pe=Y.itemSize,Le=e.get(Y);if(Le===void 0)continue;const te=Le.buffer,he=Le.type,Ee=Le.bytesPerElement,Me=he===t.INT||he===t.UNSIGNED_INT||Y.gpuType===ap;if(Y.isInterleavedBufferAttribute){const ve=Y.data,Be=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,ft=Y.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let ke=0;ke<B.locationSize;ke++)c(B.location+ke,ve.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let ke=0;ke<B.locationSize;ke++)x(B.location+ke);t.bindBuffer(t.ARRAY_BUFFER,te);for(let ke=0;ke<B.locationSize;ke++)m(B.location+ke,pe/B.locationSize,he,Q,Be*Ee,(ft+pe/B.locationSize*ke)*Ee,Me)}else{if(Y.isInstancedBufferAttribute){for(let ve=0;ve<B.locationSize;ve++)c(B.location+ve,Y.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let ve=0;ve<B.locationSize;ve++)x(B.location+ve);t.bindBuffer(t.ARRAY_BUFFER,te);for(let ve=0;ve<B.locationSize;ve++)m(B.location+ve,pe/B.locationSize,he,Q,pe*Ee,pe/B.locationSize*ve*Ee,Me)}}else if(z!==void 0){const Q=z[H];if(Q!==void 0)switch(Q.length){case 2:t.vertexAttrib2fv(B.location,Q);break;case 3:t.vertexAttrib3fv(B.location,Q);break;case 4:t.vertexAttrib4fv(B.location,Q);break;default:t.vertexAttrib1fv(B.location,Q)}}}}h()}function w(){T();for(const P in i){const b=i[P];for(const N in b){const L=b[N];for(const U in L){const G=L[U];for(const z in G)d(G[z].object),delete G[z];delete L[U]}}delete i[P]}}function _(P){if(i[P.id]===void 0)return;const b=i[P.id];for(const N in b){const L=b[N];for(const U in L){const G=L[U];for(const z in G)d(G[z].object),delete G[z];delete L[U]}}delete i[P.id]}function f(P){for(const b in i){const N=i[b];for(const L in N){const U=N[L];if(U[P.id]===void 0)continue;const G=U[P.id];for(const z in G)d(G[z].object),delete G[z];delete U[P.id]}}}function M(P){for(const b in i){const N=i[b],L=P.isInstancedMesh===!0?P.id:0,U=N[L];if(U!==void 0){for(const G in U){const z=U[G];for(const H in z)d(z[H].object),delete z[H];delete U[G]}delete N[L],Object.keys(N).length===0&&delete i[b]}}}function T(){C(),o=!0,s!==r&&(s=r,u(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfObject:M,releaseStatesOfProgram:f,initAttributes:E,enableAttribute:x,disableUnusedAttributes:h}}function Yw(t,e,n){let i;function r(l){i=l}function s(l,u){t.drawArrays(i,l,u),n.update(u,i,1)}function o(l,u,d){d!==0&&(t.drawArraysInstanced(i,l,u,d),n.update(u,i,d))}function a(l,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,d);let p=0;for(let v=0;v<d;v++)p+=u[v];n.update(p,i,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function qw(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const f=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(f){return!(f!==Pi&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(f){const M=f===Ui&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Xn&&f!==_i&&!M&&i.convert(f)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=n.precision!==void 0?n.precision:"highp";const d=l(u);d!==u&&($e("WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const g=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.logarithmicDepthBuffer===!0&&g===!1;n.reversedDepthBuffer===!0&&g===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&g===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const v=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=t.getParameter(t.MAX_TEXTURE_SIZE),x=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),c=t.getParameter(t.MAX_VERTEX_ATTRIBS),h=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),m=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),w=t.getParameter(t.MAX_SAMPLES),_=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:u,logarithmicDepthBuffer:p,reversedDepthBuffer:g,maxTextures:v,maxVertexTextures:S,maxTextureSize:E,maxCubemapSize:x,maxAttributes:c,maxVertexUniforms:h,maxVaryings:m,maxFragmentUniforms:y,maxSamples:w,samples:_}}function $w(t){const e=this;let n=null,i=0,r=!1,s=!1;const o=new vr,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,p){const v=g.length!==0||p||i!==0||r;return r=p,i=g.length,v},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(g,p){n=d(g,p,0)},this.setState=function(g,p,v){const S=g.clippingPlanes,E=g.clipIntersection,x=g.clipShadows,c=t.get(g);if(!r||S===null||S.length===0||s&&!x)s?d(null):u();else{const h=s?0:i,m=h*4;let y=c.clippingState||null;l.value=y,y=d(S,p,m,v);for(let w=0;w!==m;++w)y[w]=n[w];c.clippingState=y,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=h}};function u(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(g,p,v,S){const E=g!==null?g.length:0;let x=null;if(E!==0){if(x=l.value,S!==!0||x===null){const c=v+E*4,h=p.matrixWorldInverse;a.getNormalMatrix(h),(x===null||x.length<c)&&(x=new Float32Array(c));for(let m=0,y=v;m!==E;++m,y+=4)o.copy(g[m]).applyMatrix4(h,a),o.normal.toArray(x,y),x[y+3]=o.constant}l.value=x,l.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,x}}class yp extends Di{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new X_(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new $n(5,5,5),s=new Or({name:"CubemapFromEquirect",uniforms:vo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:io});s.uniforms.tEquirect.value=n;const o=new Oe(r,s),a=n.minFilter;return n.minFilter===Er&&(n.minFilter=Nn),new ah(1,10,this).update(e,o),n.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(n,i,r);e.setRenderTarget(s)}}const v0=256,Kw=3,Zw=20,tx=256,nx=16,Jw=3,Qw=new X,jw=new He;class Gu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ah(1,10,null),this._boxMesh=new Oe(new $n(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:o=256,position:a=Qw}=s,l=this._renderer;this._setSize(o);const u=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const g=l.autoClear,p=l.autoClearColor,v=l.autoClearDepth,S=l.autoClearStencil,E=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(e.background=l.getClearColor(jw));const x=new ah(i,r,d);return x.position.copy(a),x.update(l,e),l.autoClear=g,l.autoClearColor=p,l.autoClearDepth=v,l.autoClearStencil=S,e.background=E,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(u,n)),this._applyPMREM(u),u}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(v0,AM(e))}_fromTexture(e,n){e.mapping===ho||e.mapping===Ca?this._setSize(e.image.length===0?v0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=_0(e,!1,!1),i=Math.log2(e)-Kw;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=_0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const o=e.width>>n;e.viewport.set(0,0,o,o),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ho||e.mapping===Ca?(this._cubemapMaterial===null&&(this._cubemapMaterial=y0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=x0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=eT(),this._integrationMaterial=tT());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/nx);for(let o=0;o<=i;o++){const a=Gu.lodToRoughness(o,i);if(o>i-Jw)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{const l=a>0?Math.log2(n)+.5*Math.log2(6/(tx*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=nT());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function _0(t,e,n){return new yp(t,{minFilter:Er,generateMipmaps:e,type:Ui,colorSpace:Nu,depthBuffer:n})}function ka(t,e,n){return new Or({name:t,uniforms:e,vertexShader:tt.cube_vert,fragmentShader:n,side:bn,blending:io,depthTest:!1,depthWrite:!1})}function eT(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tx}u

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
	`)}function tT(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nx}},`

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
	`)}function nT(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Zw}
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
	`)}function x0(){return ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function y0(){return ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function iT(t){let e=new WeakMap,n=new WeakMap,i=null;function r(p,v=!1){return p==null?null:v?o(p):s(p)}function s(p){if(p&&p.isTexture){const v=p.mapping;if(v===Oc||v===kc)if(e.has(p)){const S=e.get(p).texture;return a(S,p.mapping)}else{const S=p.image;if(S&&S.height>0){const E=new yp(S.height);return E.fromEquirectangularTexture(t,p),e.set(p,E),p.addEventListener("dispose",u),a(E.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){const v=p.mapping,S=v===Oc||v===kc,E=v===ho||v===Ca;if(S||E){let x=n.get(p);const c=x!==void 0?x.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==c)return i===null&&(i=new Gu(t)),x=S?i.fromEquirectangular(p,x):i.fromCubemap(p,x),x.texture.pmremVersion=p.pmremVersion,n.set(p,x),x.texture;if(x!==void 0)return x.texture;{const h=p.image;return S&&h&&h.height>0||E&&h&&l(h)?(i===null&&(i=new Gu(t)),x=S?i.fromEquirectangular(p):i.fromCubemap(p),x.texture.pmremVersion=p.pmremVersion,n.set(p,x),p.addEventListener("dispose",d),x.texture):null}}}return p}function a(p,v){return v===Oc?p.mapping=ho:v===kc&&(p.mapping=Ca),p}function l(p){let v=0;const S=6;for(let E=0;E<S;E++)p[E]!==void 0&&v++;return v===S}function u(p){const v=p.target;v.removeEventListener("dispose",u);const S=e.get(v);S!==void 0&&(e.delete(v),S.dispose())}function d(p){const v=p.target;v.removeEventListener("dispose",d);const S=n.get(v);S!==void 0&&(n.delete(v),S.dispose())}function g(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:g}}function rT(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&su("WebGLRenderer: "+i+" extension not supported."),r}}}function sT(t,e,n,i){const r={},s=new WeakMap,o=new FinalizationRegistry(S=>delete r[S]);function a(S){l(S.target)}function l(S){S.index!==null&&e.remove(S.index);for(const x in S.attributes)e.remove(S.attributes[x]);S.removeEventListener("dispose",a),delete r[S.id],o.unregister(S);const E=s.get(S);E&&(e.remove(E),s.delete(S)),i.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,n.memory.geometries--}function u(S,E){return r[E.id]!==void 0||(E.addEventListener("dispose",a),r[E.id]=new WeakRef(E),o.register(E,E.id,E),n.memory.geometries++),E}function d(S){const E=S.attributes;for(const x in E)e.update(E[x],t.ARRAY_BUFFER)}function g(S){const E=S.index,x=S.attributes.position;let c=0;if(x===void 0)return;const h=E!==null?E.array.length:x.array.length/3-1,m=x.count>=65535?z_:k_,y=new m(Math.ceil(h/3)*6,1),w=y.array;if(E!==null){const f=E.array;c=E.version;for(let M=0,T=0;M<h;M+=3){const C=f[M+0],P=f[M+1],b=f[M+2];w[T++]=C,w[T++]=P,w[T++]=P,w[T++]=b,w[T++]=b,w[T++]=C}}else{c=x.version;for(let f=0,M=0;f<h;f+=3){const T=f+0,C=f+1,P=f+2;w[M++]=T,w[M++]=C,w[M++]=C,w[M++]=P,w[M++]=P,w[M++]=T}}y.version=c;const _=s.get(S);_&&e.remove(_),s.set(S,y)}function p(S){const E=s.get(S);if(E){const x=S.index;x!==null&&E.version<x.version&&g(S)}else g(S);return s.get(S)}function v(){for(const S in r){const E=r[S].deref();E!==void 0&&l(E)}}return{get:u,update:d,getWireframeAttribute:p,dispose:v}}function oT(t,e,n){let i;function r(g){i=g}let s,o;function a(g){s=g.type,o=g.bytesPerElement}function l(g,p){t.drawElements(i,p,s,g*o),n.update(p,i,1)}function u(g,p,v){v!==0&&(t.drawElementsInstanced(i,p,s,g*o,v),n.update(p,i,v))}function d(g,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,g,0,v);let E=0;for(let x=0;x<v;x++)E+=p[x];n.update(E,i,1)}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d}function aT(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(n.calls++,o){case t.TRIANGLES:n.triangles+=a*(s/3);break;case t.LINES:n.lines+=a*(s/2);break;case t.LINE_STRIP:n.lines+=a*(s-1);break;case t.LINE_LOOP:n.lines+=a*s;break;case t.POINTS:n.points+=a*s;break;default:gt("WebGLInfo: Unknown draw mode:",o);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function lT(t,e,n){const i=new WeakMap,r=new kt;function s(o,a,l){const u=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=d!==void 0?d.length:0;let p=i.get(a);if(p===void 0||p.count!==g){let C=function(){M.dispose(),i.delete(a),a.removeEventListener("dispose",C)};var v=C;p!==void 0&&p.texture.dispose();const S=a.morphAttributes.position!==void 0,E=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,c=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],m=a.morphAttributes.color||[];let y=0;S===!0&&(y=1),E===!0&&(y=2),x===!0&&(y=3);let w=a.attributes.position.count*y,_=1;w>e.maxTextureSize&&(_=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);const f=new Float32Array(w*_*4*g),M=new N_(f,w,_,g);M.type=_i,M.needsUpdate=!0;const T=y*4;for(let P=0;P<g;P++){const b=c[P],N=h[P],L=m[P],U=w*_*4*P;for(let G=0;G<b.count;G++){const z=G*T;S===!0&&(r.fromBufferAttribute(b,G),f[U+z+0]=r.x,f[U+z+1]=r.y,f[U+z+2]=r.z,f[U+z+3]=0),E===!0&&(r.fromBufferAttribute(N,G),f[U+z+4]=r.x,f[U+z+5]=r.y,f[U+z+6]=r.z,f[U+z+7]=0),x===!0&&(r.fromBufferAttribute(L,G),f[U+z+8]=r.x,f[U+z+9]=r.y,f[U+z+10]=r.z,f[U+z+11]=L.itemSize===4?r.w:1)}}p={count:g,texture:M,size:new qe(w,_)},i.set(a,p),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",o.morphTexture,n);else{let S=0;for(let x=0;x<u.length;x++)S+=u[x];const E=a.morphTargetsRelative?1:1-S;l.getUniforms().setValue(t,"morphTargetBaseInfluence",E),l.getUniforms().setValue(t,"morphTargetInfluences",u)}l.getUniforms().setValue(t,"morphTargetsTexture",p.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",p.size)}return{update:s}}function uT(t,e,n,i,r){let s=new WeakMap;function o(u){const d=r.render.frame,g=u.geometry,p=e.get(u,g);if(s.get(p)!==d&&(e.update(p),s.set(p,d)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),s.get(u)!==d&&(n.update(u.instanceMatrix,t.ARRAY_BUFFER),u.instanceColor!==null&&n.update(u.instanceColor,t.ARRAY_BUFFER),s.set(u,d))),u.isSkinnedMesh){const v=u.skeleton;s.get(v)!==d&&(v.update(),s.set(v,d))}return p}function a(){s=new WeakMap}function l(u){const d=u.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:o,dispose:a}}const cT={[p_]:"LINEAR_TONE_MAPPING",[m_]:"REINHARD_TONE_MAPPING",[g_]:"CINEON_TONE_MAPPING",[op]:"ACES_FILMIC_TONE_MAPPING",[__]:"AGX_TONE_MAPPING",[x_]:"NEUTRAL_TONE_MAPPING",[v_]:"CUSTOM_TONE_MAPPING"};function fT(t,e,n,i,r,s){const o=new Di(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let a=null,l=null,u=null;const d=new Mn;d.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Nt([0,2,0,0,2,0],2));const g=new n1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Oe(d,g),v=new Q_(-1,1,1,-1,0,1);let S=null,E=null,x=!1,c,h=null,m=[],y=!1;this.setSize=function(w,_){o.setSize(w,_),a!==null&&a.setSize(w,_),l!==null&&l.setSize(w,_);for(let f=0;f<m.length;f++){const M=m[f];M.setSize&&M.setSize(w,_)}},this.setEffects=function(w){m=w,y=m.length>0&&m[0].isRenderPass===!0;const _=o.width,f=o.height;m.length>0&&a===null&&(a=new Di(_,f,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),l=new Di(_,f,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));const M=r===!0&&m.some(T=>T.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&u===null&&(u=new mo(_,f),s===!0&&(u.format=wr,u.type=po)),o.dispose(),o.depthTexture=M?u:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let T=0;T<m.length;T++){const C=m[T];C.setSize&&C.setSize(_,f),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(u)}},this.begin=function(w,_){if(x||w.toneMapping===Qi&&m.length===0)return!1;if(h=_,_!==null){const f=_.width,M=_.height;(o.width!==f||o.height!==M)&&this.setSize(f,M)}return y===!1&&w.setRenderTarget(o),c=w.toneMapping,w.toneMapping=Qi,!0},this.hasRenderPass=function(){return y},this.end=function(w,_){w.toneMapping=c,x=!0;let f=o,M=a;for(let T=0;T<m.length;T++){const C=m[T];C.enabled!==!1&&(C.render(w,M,f,_),C.needsSwap!==!1&&(f=M,M=M===a?l:a))}if(S!==w.outputColorSpace||E!==w.toneMapping){S=w.outputColorSpace,E=w.toneMapping,g.defines={},ut.getTransfer(S)===St&&(g.defines.SRGB_TRANSFER="");const T=cT[E];T&&(g.defines[T]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=f.texture,w.setRenderTarget(h),w.render(p,v),h=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),d.dispose(),g.dispose()}}const ix=new yn,rx=new mo(1,1),sx=new Y_(1),ox=new N_,ax=new IM,lx=new X_,S0=[],M0=[],E0=new Float32Array(16),w0=new Float32Array(9),T0=new Float32Array(4);function Eo(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=S0[r];if(s===void 0&&(s=new Float32Array(r),S0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=n,t[o].toArray(s,a)}return s}function Qt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function lc(t,e){let n=M0[e];n===void 0&&(n=new Int32Array(e),M0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function dT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function hT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2fv(this.addr,e),jt(n,e)}}function pT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Qt(n,e))return;t.uniform3fv(this.addr,e),jt(n,e)}}function mT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4fv(this.addr,e),jt(n,e)}}function gT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),jt(n,e)}else{if(Qt(n,i))return;T0.set(i),t.uniformMatrix2fv(this.addr,!1,T0),jt(n,i)}}function vT(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),jt(n,e)}else{if(Qt(n,i))return;w0.set(i),t.uniformMatrix3fv(this.addr,!1,w0),jt(n,i)}}function _T(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Qt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),jt(n,e)}else{if(Qt(n,i))return;E0.set(i),t.uniformMatrix4fv(this.addr,!1,E0),jt(n,i)}}function xT(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function yT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2iv(this.addr,e),jt(n,e)}}function ST(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3iv(this.addr,e),jt(n,e)}}function MT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4iv(this.addr,e),jt(n,e)}}function ET(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function wT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Qt(n,e))return;t.uniform2uiv(this.addr,e),jt(n,e)}}function TT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Qt(n,e))return;t.uniform3uiv(this.addr,e),jt(n,e)}}function AT(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Qt(n,e))return;t.uniform4uiv(this.addr,e),jt(n,e)}}function uc(t){return t.version===0&&(t.compareFunction=b_,t.needsUpdate=!0),t}function RT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=uc(rx):s=ix,n.setTexture2D(e||s,r)}function CT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||ax,r)}function bT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=uc(sx):s=lx,n.setTextureCube(e||s,r)}function PT(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||ox,r)}function LT(t){switch(t){case 5126:return dT;case 35664:return hT;case 35665:return pT;case 35666:return mT;case 35674:return gT;case 35675:return vT;case 35676:return _T;case 5124:case 35670:return xT;case 35667:case 35671:return yT;case 35668:case 35672:return ST;case 35669:case 35673:return MT;case 5125:return ET;case 36294:return wT;case 36295:return TT;case 36296:return AT;case 35678:case 36198:case 36298:case 36306:case 35682:return RT;case 35679:case 36299:case 36307:return CT;case 35680:case 36300:case 36308:case 36293:return bT;case 36289:case 36303:case 36311:case 36292:return PT}}function IT(t,e){t.uniform1fv(this.addr,e)}function DT(t,e){const n=Eo(e,this.size,2);t.uniform2fv(this.addr,n)}function NT(t,e){const n=Eo(e,this.size,3);t.uniform3fv(this.addr,n)}function UT(t,e){const n=Eo(e,this.size,4);t.uniform4fv(this.addr,n)}function FT(t,e){const n=Eo(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function OT(t,e){const n=Eo(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function kT(t,e){const n=Eo(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function zT(t,e){t.uniform1iv(this.addr,e)}function BT(t,e){t.uniform2iv(this.addr,e)}function GT(t,e){t.uniform3iv(this.addr,e)}function HT(t,e){t.uniform4iv(this.addr,e)}function VT(t,e){t.uniform1uiv(this.addr,e)}function WT(t,e){t.uniform2uiv(this.addr,e)}function XT(t,e){t.uniform3uiv(this.addr,e)}function YT(t,e){t.uniform4uiv(this.addr,e)}function qT(t,e,n){const i=this.cache,r=e.length,s=lc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let o;this.type===t.SAMPLER_2D_SHADOW?o=uc(rx):o=ix;for(let a=0;a!==r;++a)n.setTexture2D(e[a]||o,s[a])}function $T(t,e,n){const i=this.cache,r=e.length,s=lc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)n.setTexture3D(e[o]||ax,s[o])}function KT(t,e,n){const i=this.cache,r=e.length,s=lc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let o;this.type===t.SAMPLER_CUBE_SHADOW?o=uc(sx):o=lx;for(let a=0;a!==r;++a)n.setTextureCube(e[a]||o,s[a])}function ZT(t,e,n){const i=this.cache,r=e.length,s=lc(n,r);Qt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let o=0;o!==r;++o)n.setTexture2DArray(e[o]||ox,s[o])}function JT(t){switch(t){case 5126:return IT;case 35664:return DT;case 35665:return NT;case 35666:return UT;case 35674:return FT;case 35675:return OT;case 35676:return kT;case 5124:case 35670:return zT;case 35667:case 35671:return BT;case 35668:case 35672:return GT;case 35669:case 35673:return HT;case 5125:return VT;case 36294:return WT;case 36295:return XT;case 36296:return YT;case 35678:case 36198:case 36298:case 36306:case 35682:return qT;case 35679:case 36299:case 36307:return $T;case 35680:case 36300:case 36308:case 36293:return KT;case 36289:case 36303:case 36311:case 36292:return ZT}}class QT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=LT(n.type)}}class jT{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=JT(n.type)}}class eA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,o=r.length;s!==o;++s){const a=r[s];a.setValue(e,n[a.id],i)}}}const df=/(\w+)(\])?(\[|\.)?/g;function A0(t,e){t.seq.push(e),t.map[e.id]=e}function tA(t,e,n){const i=t.name,r=i.length;for(df.lastIndex=0;;){const s=df.exec(i),o=df.lastIndex;let a=s[1];const l=s[2]==="]",u=s[3];if(l&&(a=a|0),u===void 0||u==="["&&o+2===r){A0(n,u===void 0?new QT(a,t,e):new jT(a,t,e));break}else{let g=n.map[a];g===void 0&&(g=new eA(a),A0(n,g)),n=g}}}class ou{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){const a=e.getActiveUniform(n,o),l=e.getUniformLocation(n,a.name);tA(a,l,this)}const r=[],s=[];for(const o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,o=n.length;s!==o;++s){const a=n[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const o=e[r];o.id in n&&i.push(o)}return i}}function R0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const nA=37297;let iA=0;function rA(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let o=r;o<s;o++){const a=o+1;i.push(`${a===e?">":" "} ${a}: ${n[o]}`)}return i.join(`
`)}const C0=new Ke;function sA(t){ut._getMatrix(C0,ut.workingColorSpace,t);const e=`mat3( ${C0.elements.map(n=>n.toFixed(4))} )`;switch(ut.getTransfer(t)){case Uu:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function b0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const a=parseInt(o[1]);return n.toUpperCase()+`

`+s+`

`+rA(t.getShaderSource(e),a)}else return s}function oA(t,e){const n=sA(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const aA={[p_]:"Linear",[m_]:"Reinhard",[g_]:"Cineon",[op]:"ACESFilmic",[__]:"AgX",[x_]:"Neutral",[v_]:"Custom"};function lA(t,e){const n=aA[e];return n===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Dl=new X;function uA(){ut.getLuminanceCoefficients(Dl);const t=Dl.x.toFixed(4),e=Dl.y.toFixed(4),n=Dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cA(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function fA(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function dA(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),o=s.name;let a=1;s.type===t.FLOAT_MAT2&&(a=2),s.type===t.FLOAT_MAT3&&(a=3),s.type===t.FLOAT_MAT4&&(a=4),n[o]={type:s.type,location:t.getAttribLocation(e,o),locationSize:a}}return n}function Jo(t){return t!==""}function P0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function L0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hA=/^[ \t]*#include +<([\w\d./]+)>/gm;function lh(t){return t.replace(hA,pA)}function pA(t,e){const n=tt[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return lh(n)}const mA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function I0(t){return t.replace(mA,gA)}function gA(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function D0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const vA={[eu]:"SHADOWMAP_TYPE_PCF",[Zo]:"SHADOWMAP_TYPE_VSM"};function _A(t){return vA[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const xA={[Ca]:"ENVMAP_MODE_REFRACTION"};function yA(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":xA[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const SA={[h_]:"ENVMAP_BLENDING_MULTIPLY",[cM]:"ENVMAP_BLENDING_MIX",[fM]:"ENVMAP_BLENDING_ADD"};function MA(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":SA[t.combine]||"ENVMAP_BLENDING_NONE"}function EA(t,e,n,i){const r=t.getContext(),s=n.defines;let o=n.vertexShader,a=n.fragmentShader;const l=_A(n),u=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=yA(n),g=MA(n),p=cA(n),v=fA(s),S=r.createProgram();let E,x,c=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(E=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Jo).join(`
`),E.length>0&&(E+=`
`),x=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v].filter(Jo).join(`
`),x.length>0&&(x+=`
`)):(E=[D0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),x=[D0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,v,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+u:"",n.envMap?"#define "+d:"",n.envMap?"#define "+g:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==Qi?"#define TONE_MAPPING":"",n.toneMapping!==Qi?tt.tonemapping_pars_fragment:"",n.toneMapping!==Qi?lA("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,oA("linearToOutputTexel",n.outputColorSpace),uA(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Jo).join(`
`)),o=lh(o),o=P0(o,n),o=L0(o,n),a=lh(a),a=P0(a,n),a=L0(a,n),o=I0(o),a=I0(a),n.isRawShaderMaterial!==!0&&(c=`#version 300 es
`,E=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,x=["#define varying in",n.glslVersion===Bm?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Bm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const h=c+E+o,m=c+x+a,y=R0(r,r.VERTEX_SHADER,h),w=R0(r,r.FRAGMENT_SHADER,m);r.attachShader(S,y),r.attachShader(S,w),n.index0AttributeName!==void 0?r.bindAttribLocation(S,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(S,0,"position"),r.linkProgram(S);function _(C){if(t.debug.checkShaderErrors){const P=r.getProgramInfoLog(S)||"",b=r.getShaderInfoLog(y)||"",N=r.getShaderInfoLog(w)||"",L=P.trim(),U=b.trim(),G=N.trim();let z=!0,H=!0;if(r.getProgramParameter(S,r.LINK_STATUS)===!1)if(z=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,S,y,w);else{const B=b0(r,y,"vertex"),Y=b0(r,w,"fragment");gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(S,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+B+`
`+Y)}else L!==""?$e("WebGLProgram: Program Info Log:",L):(U===""||G==="")&&(H=!1);H&&(C.diagnostics={runnable:z,programLog:L,vertexShader:{log:U,prefix:E},fragmentShader:{log:G,prefix:x}})}r.deleteShader(y),r.deleteShader(w),f=new ou(r,S),M=dA(r,S)}let f;this.getUniforms=function(){return f===void 0&&_(this),f};let M;this.getAttributes=function(){return M===void 0&&_(this),M};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(S,nA)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(S),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=iA++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=y,this.fragmentShader=w,this}let wA=0;class TA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new AA(e),n.set(e,i)),i}}class AA{constructor(e){this.id=wA++,this.code=e,this.usedTimes=0}}function RA(t){return t===hs||t===Iu||t===Du}function CA(t,e,n,i,r,s){const o=new U_,a=new TA,l=new Set,u=[],d=new Map,g=i.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(f){return l.add(f),f===0?"uv":`uv${f}`}function S(f,M,T,C,P,b){const N=C.fog,L=P.geometry,U=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?C.environment:null,G=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,z=e.get(f.envMap||U,G),H=p[f.type];let B=i.precision;f.precision!==null&&(B=i.getMaxPrecision(f.precision),B!==f.precision&&$e("WebGLProgram.getParameters:",f.precision,"not supported, using",B,"instead."));const Y=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Q=Y!==void 0?Y.length:0;let pe=0;L.morphAttributes.position!==void 0&&(pe=1),L.morphAttributes.normal!==void 0&&(pe=2),L.morphAttributes.color!==void 0&&(pe=3);let Le,te,he,Ee;if(H){const I=Ci[H];Le=I.vertexShader,te=I.fragmentShader}else{Le=f.vertexShader,te=f.fragmentShader;const I=a.getVertexShaderStage(f),q=a.getFragmentShaderStage(f);a.update(f,I,q),he=I.id,Ee=q.id}const Me=t.getRenderTarget(),ve=t.state.buffers.depth.getReversed(),Be=P.isInstancedMesh===!0,ft=P.isBatchedMesh===!0,ke=!!f.map,et=!!f.matcap,We=!!z,Fe=We&&z.isPMREMTexture===!0,Et=!!f.aoMap,pt=!!f.lightMap,Je=!!f.bumpMap&&f.wireframe===!1,ot=!!f.normalMap,Ht=!!f.displacementMap,Ge=!!f.emissiveMap,Tt=!!f.metalnessMap,Ct=!!f.roughnessMap,wt=f.anisotropy>0,W=f.clearcoat>0,Qe=f.diffuseRoughness>0,je=f.dispersion>0,it=f.retroreflectivity>0,Se=f.iridescence>0,rt=f.sheen>0,Ce=f.transmission>0,Ve=wt&&!!f.anisotropyMap,D=W&&!!f.clearcoatMap,A=W&&!!f.clearcoatNormalMap,K=W&&!!f.clearcoatRoughnessMap,fe=Qe&&!!f.diffuseRoughnessMap,ae=Se&&!!f.iridescenceMap,me=Se&&!!f.iridescenceThicknessMap,ye=rt&&!!f.sheenColorMap,re=rt&&!!f.sheenRoughnessMap,se=!!f.specularMap,ge=!!f.specularColorMap,F=!!f.specularIntensityMap,oe=Ce&&!!f.transmissionMap,ne=Ce&&!!f.thicknessMap,O=!!f.gradientMap,$=!!f.alphaMap,j=f.alphaTest>0,ue=!!f.alphaHash,de=!!f.extensions;let k=Qi;f.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(k=t.toneMapping);const ie=Fe?z.isCompressedCubeTexture?z.image[0].mipmaps:z.mipmaps:null,ce={shaderID:H,shaderType:f.type,shaderName:f.name,vertexShader:Le,fragmentShader:te,defines:f.defines,customVertexShaderID:he,customFragmentShaderID:Ee,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:B,batching:ft,batchingColor:ft&&P._colorsTexture!==null,instancing:Be,instancingColor:Be&&P.instanceColor!==null,instancingMorph:Be&&P.morphTexture!==null,outputColorSpace:Me===null?t.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:ut.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:ke,matcap:et,envMap:We,envMapMode:We&&z.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?ie.length-1:null,envMapSize:Fe?ie[0].width:null,aoMap:Et,lightMap:pt,bumpMap:Je,normalMap:ot,displacementMap:Ht,emissiveMap:Ge,normalMapObjectSpace:ot&&f.normalMapType===pM,normalMapTangentSpace:ot&&f.normalMapType===nh,packedNormalMap:ot&&f.normalMapType===nh&&RA(f.normalMap.format),metalnessMap:Tt,roughnessMap:Ct,anisotropy:wt,anisotropyMap:Ve,clearcoat:W,clearcoatMap:D,clearcoatNormalMap:A,clearcoatRoughnessMap:K,diffuseRoughness:Qe,diffuseRoughnessMap:fe,dispersion:je,retroreflection:it,iridescence:Se,iridescenceMap:ae,iridescenceThicknessMap:me,sheen:rt,sheenColorMap:ye,sheenRoughnessMap:re,specularMap:se,specularColorMap:ge,specularIntensityMap:F,transmission:Ce,transmissionMap:oe,thicknessMap:ne,gradientMap:O,opaque:f.transparent===!1&&f.blending===ua&&f.alphaToCoverage===!1,alphaMap:$,alphaTest:j,alphaHash:ue,combine:f.combine,mapUv:ke&&v(f.map.channel),aoMapUv:Et&&v(f.aoMap.channel),lightMapUv:pt&&v(f.lightMap.channel),bumpMapUv:Je&&v(f.bumpMap.channel),normalMapUv:ot&&v(f.normalMap.channel),displacementMapUv:Ht&&v(f.displacementMap.channel),emissiveMapUv:Ge&&v(f.emissiveMap.channel),metalnessMapUv:Tt&&v(f.metalnessMap.channel),roughnessMapUv:Ct&&v(f.roughnessMap.channel),anisotropyMapUv:Ve&&v(f.anisotropyMap.channel),clearcoatMapUv:D&&v(f.clearcoatMap.channel),clearcoatNormalMapUv:A&&v(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&v(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:fe&&v(f.diffuseRoughnessMap.channel),iridescenceMapUv:ae&&v(f.iridescenceMap.channel),iridescenceThicknessMapUv:me&&v(f.iridescenceThicknessMap.channel),sheenColorMapUv:ye&&v(f.sheenColorMap.channel),sheenRoughnessMapUv:re&&v(f.sheenRoughnessMap.channel),specularMapUv:se&&v(f.specularMap.channel),specularColorMapUv:ge&&v(f.specularColorMap.channel),specularIntensityMapUv:F&&v(f.specularIntensityMap.channel),transmissionMapUv:oe&&v(f.transmissionMap.channel),thicknessMapUv:ne&&v(f.thicknessMap.channel),alphaMapUv:$&&v(f.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ot||wt),vertexNormals:!!L.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(ke||$),fog:!!N,useFog:f.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||L.attributes.normal===void 0&&ot===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:ve,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pe,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:b.filter(I=>I.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:f.dithering,shadowMapEnabled:t.shadowMap.enabled&&T.length>0,shadowMapType:t.shadowMap.type,toneMapping:k,decodeVideoTexture:ke&&f.map.isVideoTexture===!0&&ut.getTransfer(f.map.colorSpace)===St,decodeVideoTextureEmissive:Ge&&f.emissiveMap.isVideoTexture===!0&&ut.getTransfer(f.emissiveMap.colorSpace)===St,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Wn,flipSided:f.side===bn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:de&&f.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&f.extensions.multiDraw===!0||ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ce.vertexUv1s=l.has(1),ce.vertexUv2s=l.has(2),ce.vertexUv3s=l.has(3),l.clear(),ce}function E(f){const M=[];if(f.shaderID?M.push(f.shaderID):(M.push(f.customVertexShaderID),M.push(f.customFragmentShaderID)),f.defines!==void 0)for(const T in f.defines)M.push(T),M.push(f.defines[T]);return f.isRawShaderMaterial===!1&&(x(M,f),c(M,f),M.push(t.outputColorSpace)),M.push(f.customProgramCacheKey),M.join()}function x(f,M){f.push(M.precision),f.push(M.outputColorSpace),f.push(M.envMapMode),f.push(M.envMapPMREM),f.push(M.envMapMaxLod),f.push(M.envMapSize),f.push(M.mapUv),f.push(M.alphaMapUv),f.push(M.lightMapUv),f.push(M.aoMapUv),f.push(M.bumpMapUv),f.push(M.normalMapUv),f.push(M.displacementMapUv),f.push(M.emissiveMapUv),f.push(M.metalnessMapUv),f.push(M.roughnessMapUv),f.push(M.anisotropyMapUv),f.push(M.clearcoatMapUv),f.push(M.clearcoatNormalMapUv),f.push(M.clearcoatRoughnessMapUv),f.push(M.diffuseRoughnessMapUv),f.push(M.iridescenceMapUv),f.push(M.iridescenceThicknessMapUv),f.push(M.sheenColorMapUv),f.push(M.sheenRoughnessMapUv),f.push(M.specularMapUv),f.push(M.specularColorMapUv),f.push(M.specularIntensityMapUv),f.push(M.transmissionMapUv),f.push(M.thicknessMapUv),f.push(M.combine),f.push(M.fogExp2),f.push(M.sizeAttenuation),f.push(M.morphTargetsCount),f.push(M.numSunLights),f.push(M.numDirLights),f.push(M.numPointLights),f.push(M.numSpotLights),f.push(M.numSpotLightMaps),f.push(M.numHemiLights),f.push(M.numRectAreaLights),f.push(M.numSunLightShadows),f.push(M.numDirLightShadows),f.push(M.numPointLightShadows),f.push(M.numSpotLightShadows),f.push(M.numSpotLightShadowsWithMaps),f.push(M.numLightProbes),f.push(M.numLightProbeGrids),f.push(M.shadowMapType),f.push(M.toneMapping),f.push(M.numClippingPlanes),f.push(M.numClipIntersection),f.push(M.depthPacking)}function c(f,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),f.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),f.push(o.mask)}function h(f){const M=p[f.type];let T;if(M){const C=Ci[M];T=jM.clone(C.uniforms)}else T=f.uniforms;return T}function m(f,M){let T=d.get(M);return T!==void 0?++T.usedTimes:(T=new EA(t,M,f,r),u.push(T),d.set(M,T)),T}function y(f){if(--f.usedTimes===0){const M=u.indexOf(f);u[M]=u[u.length-1],u.pop(),d.delete(f.cacheKey),f.destroy()}}function w(f){a.remove(f)}function _(){a.dispose()}return{getParameters:S,getProgramCacheKey:E,getUniforms:h,acquireProgram:m,releaseProgram:y,releaseShaderCache:w,programs:u,dispose:_}}function bA(){let t=new WeakMap;function e(o){return t.has(o)}function n(o){let a=t.get(o);return a===void 0&&(a={},t.set(o,a)),a}function i(o){t.delete(o)}function r(o,a,l){t.get(o)[a]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function PA(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function N0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function U0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function o(p){let v=0;return p.isInstancedMesh&&(v+=2),p.isSkinnedMesh&&(v+=1),v}function a(p,v,S,E,x,c){let h=t[e];return h===void 0?(h={id:p.id,object:p,geometry:v,material:S,materialVariant:o(p),groupOrder:E,renderOrder:p.renderOrder,z:x,group:c},t[e]=h):(h.id=p.id,h.object=p,h.geometry=v,h.material=S,h.materialVariant=o(p),h.groupOrder=E,h.renderOrder=p.renderOrder,h.z=x,h.group=c),e++,h}function l(p,v,S,E,x,c,h){h.reversedDepth===!0&&(x=-x);const m=a(p,v,S,E,x,c);S.transmission>0?i.push(m):S.transparent===!0?r.push(m):n.push(m)}function u(p,v,S,E,x,c){const h=a(p,v,S,E,x,c);S.transmission>0?i.unshift(h):S.transparent===!0?r.unshift(h):n.unshift(h)}function d(p,v){n.length>1&&n.sort(p||PA),i.length>1&&i.sort(v||N0),r.length>1&&r.sort(v||N0)}function g(){for(let p=e,v=t.length;p<v;p++){const S=t[p];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:u,finish:g,sort:d}}function LA(){let t=new WeakMap;function e(i,r){const s=t.get(i);let o;return s===void 0?(o=new U0,t.set(i,[o])):r>=s.length?(o=new U0,s.push(o)):o=s[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}function IA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new X,color:new He};break;case"SpotLight":n={position:new X,direction:new X,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new X,color:new He,distance:0,decay:0};break;case"HemisphereLight":n={direction:new X,skyColor:new He,groundColor:new He};break;case"RectAreaLight":n={color:new He,position:new X,halfWidth:new X,halfHeight:new X};break}return t[e.id]=n,n}}}function DA(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let NA=0;function UA(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function FA(t){const e=new IA,n=DA(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new X);const r=new X,s=new _t,o=new _t;function a(u){let d=0,g=0,p=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let v=0,S=0,E=0,x=0,c=0,h=0,m=0,y=0,w=0,_=0,f=0,M=0,T=0,C=0;u.sort(UA);for(let b=0,N=u.length;b<N;b++){const L=u[b],U=L.color,G=L.intensity,z=L.distance;let H=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===hs?H=L.shadow.map.texture:H=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)d+=U.r*G,g+=U.g*G,p+=U.b*G;else if(L.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(L.sh.coefficients[B],G);C++}else if(L.isSunLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[S]=Q,i.sunShadowMap[S]=H;const pe=Y.getViewportCount();for(let Le=0;Le<pe;Le++)i.sunShadowMatrix[E+Le]=Y.getMatrix(Le),i.sunShadowCascade[E+Le]=Y._cascadeData[Le];E+=pe,S++}i.sun[v]=B,v++}else if(L.isDirectionalLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Y=L.shadow,Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.directionalShadow[x]=Q,i.directionalShadowMap[x]=H,i.directionalShadowMatrix[x]=L.shadow.matrix,w++}i.directional[x]=B,x++}else if(L.isSpotLight){const B=e.get(L);B.position.setFromMatrixPosition(L.matrixWorld),B.color.copy(U).multiplyScalar(G),B.distance=z,B.coneCos=Math.cos(L.angle),B.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),B.decay=L.decay,i.spot[h]=B;const Y=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,Y.updateMatrices(L),L.castShadow&&T++),i.spotLightMatrix[h]=Y.matrix,L.castShadow){const Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,i.spotShadow[h]=Q,i.spotShadowMap[h]=H,f++}h++}else if(L.isRectAreaLight){const B=e.get(L);B.color.copy(U).multiplyScalar(G),B.halfWidth.set(L.width*.5,0,0),B.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=B,m++}else if(L.isPointLight){const B=e.get(L);if(B.color.copy(L.color).multiplyScalar(L.intensity),B.distance=L.distance,B.decay=L.decay,L.castShadow){const Y=L.shadow,Q=n.get(L);Q.shadowIntensity=Y.intensity,Q.shadowBias=Y.bias,Q.shadowNormalBias=Y.normalBias,Q.shadowRadius=Y.radius,Q.shadowMapSize=Y.mapSize,Q.shadowCameraNear=Y.camera.near,Q.shadowCameraFar=Y.camera.far,i.pointShadow[c]=Q,i.pointShadowMap[c]=H,i.pointShadowMatrix[c]=L.shadow.matrix,_++}i.point[c]=B,c++}else if(L.isHemisphereLight){const B=e.get(L);B.skyColor.copy(L.color).multiplyScalar(G),B.groundColor.copy(L.groundColor).multiplyScalar(G),i.hemi[y]=B,y++}}m>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Re.LTC_FLOAT_1,i.rectAreaLTC2=Re.LTC_FLOAT_2):(i.rectAreaLTC1=Re.LTC_HALF_1,i.rectAreaLTC2=Re.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=g,i.ambient[2]=p;const P=i.hash;(P.sunLength!==v||P.directionalLength!==x||P.pointLength!==c||P.spotLength!==h||P.rectAreaLength!==m||P.hemiLength!==y||P.numSunShadows!==S||P.numDirectionalShadows!==w||P.numPointShadows!==_||P.numSpotShadows!==f||P.numSpotMaps!==M||P.numLightProbes!==C)&&(i.sun.length=v,i.directional.length=x,i.spot.length=h,i.rectArea.length=m,i.point.length=c,i.hemi.length=y,i.sunShadow.length=S,i.sunShadowMap.length=S,i.sunShadowMatrix.length=E,i.sunShadowCascade.length=E,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+M-T,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=T,i.numLightProbes=C,P.sunLength=v,P.directionalLength=x,P.pointLength=c,P.spotLength=h,P.rectAreaLength=m,P.hemiLength=y,P.numSunShadows=S,P.numDirectionalShadows=w,P.numPointShadows=_,P.numSpotShadows=f,P.numSpotMaps=M,P.numLightProbes=C,i.version=NA++)}function l(u,d){let g=0,p=0,v=0,S=0,E=0,x=0;const c=d.matrixWorldInverse;for(let h=0,m=u.length;h<m;h++){const y=u[h];if(y.isSunLight){const w=i.sun[g];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(c),g++}else if(y.isDirectionalLight){const w=i.directional[p];w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(c),p++}else if(y.isSpotLight){const w=i.spot[S];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(c),w.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(c),S++}else if(y.isRectAreaLight){const w=i.rectArea[E];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(c),o.identity(),s.copy(y.matrixWorld),s.premultiply(c),o.extractRotation(s),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),E++}else if(y.isPointLight){const w=i.point[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(c),v++}else if(y.isHemisphereLight){const w=i.hemi[x];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(c),x++}}}return{setup:a,setupView:l,state:i}}function F0(t){const e=new FA(t),n=[],i=[],r=[];function s(g){d.camera=g,n.length=0,i.length=0,r.length=0}function o(g){g.isLightProbeGrid?r.push(g):n.push(g)}function a(g){i.push(g)}function l(){e.setup(n),r.sort((g,p)=>g.priority-p.priority||g.id-p.id)}function u(g){e.setupView(n,g)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:a}}function OA(t){let e=new WeakMap;function n(r,s=0){const o=e.get(r);let a;return o===void 0?(a=new F0(t),e.set(r,[a])):s>=o.length?(a=new F0(t),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const kA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zA=`uniform sampler2D shadow_pass;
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
}`,BA=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],GA=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],O0=new _t,Ho=new X,hf=new X;function HA(t,e,n){let i=new Ia;const r=new qe,s=new qe,o=new kt,a=new i1,l=new r1,u={},d=n.maxTextureSize,g={[ds]:bn,[bn]:ds,[Wn]:Wn},p=new Or({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qe},radius:{value:4}},vertexShader:kA,fragmentShader:zA}),v=p.clone();v.defines.HORIZONTAL_PASS=1;const S=new Mn;S.setAttribute("position",new si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Oe(S,p),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eu;let c=this.type;this.render=function(_,f,M){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||_.length===0)return;this.type===c_&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=eu);const T=t.getRenderTarget(),C=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),b=t.state;b.setBlending(io),b.buffers.depth.getReversed()===!0?b.buffers.color.setClear(0,0,0,0):b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);const N=c!==this.type;N&&f.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(U=>U.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,U=_.length;L<U;L++){const G=_[L],z=G.shadow;if(z===void 0){$e("WebGLShadowMap:",G,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const H=z.getFrameExtents();r.multiply(H),s.copy(z.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/H.x),r.x=s.x*H.x,z.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/H.y),r.y=s.y*H.y,z.mapSize.y=s.y));const B=t.state.buffers.depth.getReversed();if(z.camera._reversedDepth=B,z.map===null||N===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Zo){if(G.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new Di(r.x,r.y,{format:hs,type:Ui,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),z.map.texture.name=G.name+".shadowMap",z.map.depthTexture=new mo(r.x,r.y,_i),z.map.depthTexture.name=G.name+".shadowMapDepth",z.map.depthTexture.format=Fr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln}else G.isPointLight?(z.map=new yp(r.x),z.map.depthTexture=new Y_(r.x,Ni)):(z.map=new Di(r.x,r.y),z.map.depthTexture=new mo(r.x,r.y,Ni)),z.map.depthTexture.name=G.name+".shadowMap",z.map.depthTexture.format=Fr,this.type===eu?(z.map.depthTexture.compareFunction=B?C_:R_,z.map.depthTexture.minFilter=Nn,z.map.depthTexture.magFilter=Nn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=ln,z.map.depthTexture.magFilter=ln);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget!==!0&&(z.map.width!==r.x||z.map.height!==r.y)&&z.map.setSize(r.x,r.y);const Y=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();G.isPointLight!==!0&&z.updateMatrices(G,M);const Q=z.camera.layers.mask&4294967294?z.camera.layers:M.layers;for(let pe=0;pe<Y;pe++){const Le=z.getCamera(pe);if(G.isPointLight){const te=z.camera,he=z.matrix,Ee=G.distance||te.far;Ee!==te.far&&(te.far=Ee,te.updateProjectionMatrix()),Ho.setFromMatrixPosition(G.matrixWorld),te.position.copy(Ho),hf.copy(te.position),hf.add(BA[pe]),te.up.copy(GA[pe]),te.lookAt(hf),te.updateMatrixWorld(),he.makeTranslation(-Ho.x,-Ho.y,-Ho.z),O0.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),z._frustum.setFromProjectionMatrix(O0,te.coordinateSystem,te.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)t.setRenderTarget(z.map,pe),t.clear();else{pe===0&&(t.setRenderTarget(z.map),t.clear());const te=z.getViewport(pe);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),b.viewport(o)}i=z.getFrustum(pe),y(f,M,Le,G,Q,this.type)}z.isPointLightShadow!==!0&&this.type===Zo&&h(z,M),z.needsUpdate=!1}c=this.type,x.needsUpdate=!1,t.setRenderTarget(T,C,P)};function h(_,f){const M=e.update(E);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,v.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,v.needsUpdate=!0),_.mapPass===null?_.mapPass=new Di(r.x,r.y,{format:hs,type:Ui}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),p.uniforms.shadow_pass.value=_.map.depthTexture,p.uniforms.resolution.value.set(_.map.width,_.map.height),p.uniforms.radius.value=_.radius,t.setRenderTarget(_.mapPass),t.clear(),t.renderBufferDirect(f,null,M,p,E,null),v.uniforms.shadow_pass.value=_.mapPass.texture,v.uniforms.resolution.value.set(_.map.width,_.map.height),v.uniforms.radius.value=_.radius,t.setRenderTarget(_.map),t.clear(),t.renderBufferDirect(f,null,M,v,E,null)}function m(_,f,M,T){let C=null;const P=M.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(P!==void 0)C=P;else if(C=M.isPointLight===!0?l:a,t.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){const b=C.uuid,N=f.uuid;let L=u[b];L===void 0&&(L={},u[b]=L);let U=L[N];U===void 0&&(U=C.clone(),L[N]=U,f.addEventListener("dispose",w)),C=U}if(C.visible=f.visible,C.wireframe=f.wireframe,T===Zo?C.side=f.shadowSide!==null?f.shadowSide:f.side:C.side=f.shadowSide!==null?f.shadowSide:g[f.side],C.alphaMap=f.alphaMap,C.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,C.map=f.map,C.clipShadows=f.clipShadows,C.clippingPlanes=f.clippingPlanes,C.clipIntersection=f.clipIntersection,C.displacementMap=f.displacementMap,C.displacementScale=f.displacementScale,C.displacementBias=f.displacementBias,C.wireframeLinewidth=f.wireframeLinewidth,C.linewidth=f.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const b=t.properties.get(C);b.light=M}return C}function y(_,f,M,T,C,P){if(_.visible===!1)return;if(_.layers.test(C)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&P===Zo)&&(!_.frustumCulled||_.intersectsFrustum(i))){_.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,_.matrixWorld);const L=e.update(_),U=_.material;if(Array.isArray(U)){const G=L.groups;for(let z=0,H=G.length;z<H;z++){const B=G[z],Y=U[B.materialIndex];if(Y&&Y.visible){const Q=m(_,Y,T,P);_.onBeforeShadow(t,_,f,M,L,Q,B),t.renderBufferDirect(M,null,L,Q,_,B),_.onAfterShadow(t,_,f,M,L,Q,B)}}}else if(U.visible){const G=m(_,U,T,P);_.onBeforeShadow(t,_,f,M,L,G,null),t.renderBufferDirect(M,null,L,G,_,null),_.onAfterShadow(t,_,f,M,L,G,null)}}const N=_.children;for(let L=0,U=N.length;L<U;L++)y(N[L],f,M,T,C,P)}function w(_){_.target.removeEventListener("dispose",w);for(const M in u){const T=u[M],C=_.target.uuid;C in T&&(T[C].dispose(),delete T[C])}}}function VA(t,e){function n(){let F=!1;const oe=new kt;let ne=null;const O=new kt(0,0,0,0);return{setMask:function($){ne!==$&&!F&&(t.colorMask($,$,$,$),ne=$)},setLocked:function($){F=$},setClear:function($,j,ue,de,k){k===!0&&($*=de,j*=de,ue*=de),oe.set($,j,ue,de),O.equals(oe)===!1&&(t.clearColor($,j,ue,de),O.copy(oe))},reset:function(){F=!1,ne=null,O.set(-1,0,0,0)}}}function i(){let F=!1,oe=!1,ne=null,O=null,$=null;return{setReversed:function(j){if(oe!==j){const ue=e.get("EXT_clip_control");j?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),oe=j;const de=$;$=null,this.setClear(de)}},getReversed:function(){return oe},setTest:function(j){j?ve(t.DEPTH_TEST):Be(t.DEPTH_TEST)},setMask:function(j){ne!==j&&!F&&(t.depthMask(j),ne=j)},setFunc:function(j){if(oe&&(j=wM[j]),O!==j){switch(j){case _d:t.depthFunc(t.NEVER);break;case xd:t.depthFunc(t.ALWAYS);break;case yd:t.depthFunc(t.LESS);break;case Ra:t.depthFunc(t.LEQUAL);break;case Sd:t.depthFunc(t.EQUAL);break;case Md:t.depthFunc(t.GEQUAL);break;case Ed:t.depthFunc(t.GREATER);break;case wd:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}O=j}},setLocked:function(j){F=j},setClear:function(j){$!==j&&($=j,oe&&(j=1-j),t.clearDepth(j))},reset:function(){F=!1,ne=null,O=null,$=null,oe=!1}}}function r(){let F=!1,oe=null,ne=null,O=null,$=null,j=null,ue=null,de=null,k=null;return{setTest:function(ie){F||(ie?ve(t.STENCIL_TEST):Be(t.STENCIL_TEST))},setMask:function(ie){oe!==ie&&!F&&(t.stencilMask(ie),oe=ie)},setFunc:function(ie,ce,I){(ne!==ie||O!==ce||$!==I)&&(t.stencilFunc(ie,ce,I),ne=ie,O=ce,$=I)},setOp:function(ie,ce,I){(j!==ie||ue!==ce||de!==I)&&(t.stencilOp(ie,ce,I),j=ie,ue=ce,de=I)},setLocked:function(ie){F=ie},setClear:function(ie){k!==ie&&(t.clearStencil(ie),k=ie)},reset:function(){F=!1,oe=null,ne=null,O=null,$=null,j=null,ue=null,de=null,k=null}}}const s=new n,o=new i,a=new r;let l={};const u=new WeakMap;let d={},g={},p={},v=new WeakMap,S=[],E=null,x=!1,c=null,h=null,m=null,y=null,w=null,_=null,f=null,M=new He(0,0,0),T=0,C=!1,P=null,b=null,N=null,L=null,U=null;const G=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const B=t.getParameter(t.VERSION);B.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(B)[1]),z=H>=1):B.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),z=H>=2);let Y=null,Q={};const pe=t.getParameter(t.SCISSOR_BOX),Le=t.getParameter(t.VIEWPORT),te=new kt().fromArray(pe),he=new kt().fromArray(Le);function Ee(F,oe,ne,O){const $=new Uint8Array(4),j=t.createTexture();t.bindTexture(F,j),t.texParameteri(F,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(F,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let ue=0;ue<ne;ue++)F===t.TEXTURE_3D||F===t.TEXTURE_2D_ARRAY?t.texImage3D(oe,0,t.RGBA,1,1,O,0,t.RGBA,t.UNSIGNED_BYTE,$):t.texImage2D(oe+ue,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,$);return j}const Me={};Me[t.TEXTURE_2D]=Ee(t.TEXTURE_2D,t.TEXTURE_2D,1),Me[t.TEXTURE_CUBE_MAP]=Ee(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Me[t.TEXTURE_2D_ARRAY]=Ee(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Me[t.TEXTURE_3D]=Ee(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ve(t.DEPTH_TEST),o.setFunc(Ra),Je(!1),ot(Om),ve(t.CULL_FACE),Et(io);function ve(F){d[F]!==!0&&(t.enable(F),d[F]=!0)}function Be(F){d[F]!==!1&&(t.disable(F),d[F]=!1)}function ft(F,oe){return p[F]!==oe?(t.bindFramebuffer(F,oe),p[F]=oe,F===t.DRAW_FRAMEBUFFER&&(p[t.FRAMEBUFFER]=oe),F===t.FRAMEBUFFER&&(p[t.DRAW_FRAMEBUFFER]=oe),!0):!1}function ke(F,oe){let ne=S,O=!1;if(F){ne=v.get(oe),ne===void 0&&(ne=[],v.set(oe,ne));const $=F.textures;if(ne.length!==$.length||ne[0]!==t.COLOR_ATTACHMENT0){for(let j=0,ue=$.length;j<ue;j++)ne[j]=t.COLOR_ATTACHMENT0+j;ne.length=$.length,O=!0}}else ne[0]!==t.BACK&&(ne[0]=t.BACK,O=!0);O&&t.drawBuffers(ne)}function et(F){return E!==F?(t.useProgram(F),E=F,!0):!1}const We={[ks]:t.FUNC_ADD,[qS]:t.FUNC_SUBTRACT,[$S]:t.FUNC_REVERSE_SUBTRACT};We[KS]=t.MIN,We[ZS]=t.MAX;const Fe={[JS]:t.ZERO,[QS]:t.ONE,[jS]:t.SRC_COLOR,[f_]:t.SRC_ALPHA,[sM]:t.SRC_ALPHA_SATURATE,[iM]:t.DST_COLOR,[tM]:t.DST_ALPHA,[eM]:t.ONE_MINUS_SRC_COLOR,[d_]:t.ONE_MINUS_SRC_ALPHA,[rM]:t.ONE_MINUS_DST_COLOR,[nM]:t.ONE_MINUS_DST_ALPHA,[oM]:t.CONSTANT_COLOR,[aM]:t.ONE_MINUS_CONSTANT_COLOR,[lM]:t.CONSTANT_ALPHA,[uM]:t.ONE_MINUS_CONSTANT_ALPHA};function Et(F,oe,ne,O,$,j,ue,de,k,ie){if(F===io){x===!0&&(Be(t.BLEND),x=!1);return}if(x===!1&&(ve(t.BLEND),x=!0),F!==YS){if(F!==c||ie!==C){if((h!==ks||w!==ks)&&(t.blendEquation(t.FUNC_ADD),h=ks,w=ks),ie)switch(F){case ua:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lu:t.blendFunc(t.ONE,t.ONE);break;case km:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case zm:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:gt("WebGLState: Invalid blending: ",F);break}else switch(F){case ua:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Lu:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case km:gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zm:gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:gt("WebGLState: Invalid blending: ",F);break}m=null,y=null,_=null,f=null,M.set(0,0,0),T=0,c=F,C=ie}return}$=$||oe,j=j||ne,ue=ue||O,(oe!==h||$!==w)&&(t.blendEquationSeparate(We[oe],We[$]),h=oe,w=$),(ne!==m||O!==y||j!==_||ue!==f)&&(t.blendFuncSeparate(Fe[ne],Fe[O],Fe[j],Fe[ue]),m=ne,y=O,_=j,f=ue),(de.equals(M)===!1||k!==T)&&(t.blendColor(de.r,de.g,de.b,k),M.copy(de),T=k),c=F,C=!1}function pt(F,oe){F.side===Wn?Be(t.CULL_FACE):ve(t.CULL_FACE);let ne=F.side===bn;oe&&(ne=!ne),Je(ne),F.blending===ua&&F.transparent===!1?Et(io):Et(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);const O=F.stencilWrite;a.setTest(O),O&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ge(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ve(t.SAMPLE_ALPHA_TO_COVERAGE):Be(t.SAMPLE_ALPHA_TO_COVERAGE)}function Je(F){P!==F&&(F?t.frontFace(t.CW):t.frontFace(t.CCW),P=F)}function ot(F){F!==WS?(ve(t.CULL_FACE),F!==b&&(F===Om?t.cullFace(t.BACK):F===XS?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):Be(t.CULL_FACE),b=F}function Ht(F){F!==N&&(z&&t.lineWidth(F),N=F)}function Ge(F,oe,ne){F?(ve(t.POLYGON_OFFSET_FILL),(L!==oe||U!==ne)&&(L=oe,U=ne,o.getReversed()&&(oe=-oe,ne=-ne),t.polygonOffset(oe,ne))):Be(t.POLYGON_OFFSET_FILL)}function Tt(F){F?ve(t.SCISSOR_TEST):Be(t.SCISSOR_TEST)}function Ct(F){F===void 0&&(F=t.TEXTURE0+G-1),Y!==F&&(t.activeTexture(F),Y=F)}function wt(F,oe,ne){ne===void 0&&(Y===null?ne=t.TEXTURE0+G-1:ne=Y);let O=Q[ne];O===void 0&&(O={type:void 0,texture:void 0},Q[ne]=O),(O.type!==F||O.texture!==oe)&&(Y!==ne&&(t.activeTexture(ne),Y=ne),t.bindTexture(F,oe||Me[F]),O.type=F,O.texture=oe)}function W(){const F=Q[Y];F!==void 0&&F.type!==void 0&&(t.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Qe(){try{t.compressedTexImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function je(){try{t.compressedTexImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function it(){try{t.texSubImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Se(){try{t.texSubImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function rt(){try{t.compressedTexSubImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function Ce(){try{t.compressedTexSubImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function Ve(){try{t.texStorage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function D(){try{t.texStorage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function A(){try{t.texImage2D(...arguments)}catch(F){gt("WebGLState:",F)}}function K(){try{t.texImage3D(...arguments)}catch(F){gt("WebGLState:",F)}}function fe(F){return g[F]!==void 0?g[F]:t.getParameter(F)}function ae(F,oe){g[F]!==oe&&(t.pixelStorei(F,oe),g[F]=oe)}function me(F){te.equals(F)===!1&&(t.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function ye(F){he.equals(F)===!1&&(t.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function re(F,oe){let ne=u.get(oe);ne===void 0&&(ne=new WeakMap,u.set(oe,ne));let O=ne.get(F);O===void 0&&(O=t.getUniformBlockIndex(oe,F.name),t.uniformBlockBinding(oe,O,O),ne.set(F,O))}function se(F,oe,ne){const $=u.get(oe).get(F);l[$]!==ne&&(t.bindBufferBase(t.UNIFORM_BUFFER,$,ne),l[$]=ne)}function ge(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),o.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},g={},Y=null,Q={},p={},l={},v=new WeakMap,S=[],E=null,x=!1,c=null,h=null,m=null,y=null,w=null,_=null,f=null,M=new He(0,0,0),T=0,C=!1,P=null,b=null,N=null,L=null,U=null,te.set(0,0,t.canvas.width,t.canvas.height),he.set(0,0,t.canvas.width,t.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ve,disable:Be,bindFramebuffer:ft,drawBuffers:ke,useProgram:et,setBlending:Et,setMaterial:pt,setFlipSided:Je,setCullFace:ot,setLineWidth:Ht,setPolygonOffset:Ge,setScissorTest:Tt,activeTexture:Ct,bindTexture:wt,unbindTexture:W,compressedTexImage2D:Qe,compressedTexImage3D:je,texImage2D:A,texImage3D:K,pixelStorei:ae,getParameter:fe,updateUBOMapping:re,uniformBlockBinding:se,texStorage2D:Ve,texStorage3D:D,texSubImage2D:it,texSubImage3D:Se,compressedTexSubImage2D:rt,compressedTexSubImage3D:Ce,scissor:me,viewport:ye,reset:ge}}function WA(t,e,n,i,r,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new qe,d=new WeakMap,g=new Set;let p;const v=new WeakMap,S=new Set,E=new FinalizationRegistry(D=>S.delete(D));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function c(D,A){return x?new OffscreenCanvas(D,A):Fu("canvas")}function h(D,A,K){let fe=1;const ae=Ve(D);if((ae.width>K||ae.height>K)&&(fe=K/Math.max(ae.width,ae.height)),fe<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const me=Math.floor(fe*ae.width),ye=Math.floor(fe*ae.height);p===void 0&&(p=c(me,ye));const re=A?c(me,ye):p;return re.width=me,re.height=ye,re.getContext("2d").drawImage(D,0,0,me,ye),$e("WebGLRenderer: Texture has been resized from ("+ae.width+"x"+ae.height+") to ("+me+"x"+ye+")."),re}else return"data"in D&&$e("WebGLRenderer: Image in DataTexture is too big ("+ae.width+"x"+ae.height+")."),D;return D}function m(D){return D.generateMipmaps}function y(D){t.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(D,A,K,fe,ae,me=!1){if(D!==null){if(t[D]!==void 0)return t[D];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ye;fe&&(ye=e.get("EXT_texture_norm16"),ye||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let re=A;if(A===t.RED&&(K===t.FLOAT&&(re=t.R32F),K===t.HALF_FLOAT&&(re=t.R16F),K===t.UNSIGNED_BYTE&&(re=t.R8),K===t.UNSIGNED_SHORT&&ye&&(re=ye.R16_EXT),K===t.SHORT&&ye&&(re=ye.R16_SNORM_EXT)),A===t.RED_INTEGER&&(K===t.UNSIGNED_BYTE&&(re=t.R8UI),K===t.UNSIGNED_SHORT&&(re=t.R16UI),K===t.UNSIGNED_INT&&(re=t.R32UI),K===t.BYTE&&(re=t.R8I),K===t.SHORT&&(re=t.R16I),K===t.INT&&(re=t.R32I)),A===t.RG&&(K===t.FLOAT&&(re=t.RG32F),K===t.HALF_FLOAT&&(re=t.RG16F),K===t.UNSIGNED_BYTE&&(re=t.RG8),K===t.UNSIGNED_SHORT&&ye&&(re=ye.RG16_EXT),K===t.SHORT&&ye&&(re=ye.RG16_SNORM_EXT)),A===t.RG_INTEGER&&(K===t.UNSIGNED_BYTE&&(re=t.RG8UI),K===t.UNSIGNED_SHORT&&(re=t.RG16UI),K===t.UNSIGNED_INT&&(re=t.RG32UI),K===t.BYTE&&(re=t.RG8I),K===t.SHORT&&(re=t.RG16I),K===t.INT&&(re=t.RG32I)),A===t.RGB_INTEGER&&(K===t.UNSIGNED_BYTE&&(re=t.RGB8UI),K===t.UNSIGNED_SHORT&&(re=t.RGB16UI),K===t.UNSIGNED_INT&&(re=t.RGB32UI),K===t.BYTE&&(re=t.RGB8I),K===t.SHORT&&(re=t.RGB16I),K===t.INT&&(re=t.RGB32I)),A===t.RGBA_INTEGER&&(K===t.UNSIGNED_BYTE&&(re=t.RGBA8UI),K===t.UNSIGNED_SHORT&&(re=t.RGBA16UI),K===t.UNSIGNED_INT&&(re=t.RGBA32UI),K===t.BYTE&&(re=t.RGBA8I),K===t.SHORT&&(re=t.RGBA16I),K===t.INT&&(re=t.RGBA32I)),A===t.RGB&&(K===t.UNSIGNED_SHORT&&ye&&(re=ye.RGB16_EXT),K===t.SHORT&&ye&&(re=ye.RGB16_SNORM_EXT),K===t.UNSIGNED_INT_5_9_9_9_REV&&(re=t.RGB9_E5),K===t.UNSIGNED_INT_10F_11F_11F_REV&&(re=t.R11F_G11F_B10F)),A===t.RGBA){const se=me?Uu:ut.getTransfer(ae);K===t.FLOAT&&(re=t.RGBA32F),K===t.HALF_FLOAT&&(re=t.RGBA16F),K===t.UNSIGNED_BYTE&&(re=se===St?t.SRGB8_ALPHA8:t.RGBA8),K===t.UNSIGNED_SHORT&&ye&&(re=ye.RGBA16_EXT),K===t.SHORT&&ye&&(re=ye.RGBA16_SNORM_EXT),K===t.UNSIGNED_SHORT_4_4_4_4&&(re=t.RGBA4),K===t.UNSIGNED_SHORT_5_5_5_1&&(re=t.RGB5_A1)}return(re===t.R16F||re===t.R32F||re===t.RG16F||re===t.RG32F||re===t.RGBA16F||re===t.RGBA32F)&&e.get("EXT_color_buffer_float"),re}function f(D,A){let K;return D?A===null||A===Ni||A===po?K=t.DEPTH24_STENCIL8:A===_i?K=t.DEPTH32F_STENCIL8:A===ba&&(K=t.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ni||A===po?K=t.DEPTH_COMPONENT24:A===_i?K=t.DEPTH_COMPONENT32F:A===ba&&(K=t.DEPTH_COMPONENT16),K}function M(D,A){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==ln&&D.minFilter!==Nn?Math.log2(Math.max(A.width,A.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?A.mipmaps.length:1}function T(D){const A=new WeakRef(D);i.get(D).__ref=A,S.add(A),E.register(D,A,A)}function C(D){const A=i.get(D).__ref;A!==void 0&&(S.delete(A),E.unregister(A))}function P(D){N(D.target)}function b(D){L(D.target)}function N(D){D.removeEventListener("dispose",P),C(D),G(D),D.isVideoTexture&&d.delete(D),D.isHTMLTexture&&g.delete(D)}function L(D){D.removeEventListener("dispose",b),C(D),H(D)}function U(){for(const D of S){const A=D.deref();A!==void 0&&(A.isRenderTarget===!0?L(A):N(A))}S.clear(),g.clear()}function G(D){const A=i.get(D);if(A.__webglInit===void 0)return;const K=D.source,fe=v.get(K);if(fe){const ae=fe[A.__cacheKey];ae.usedTimes--,ae.usedTimes===0&&z(D),Object.keys(fe).length===0&&v.delete(K)}i.remove(D)}function z(D){const A=i.get(D);t.deleteTexture(A.__webglTexture);const K=D.source,fe=v.get(K);delete fe[A.__cacheKey],o.memory.textures--}function H(D){const A=i.get(D);A.__depthDisposeCallback&&A.__depthDisposeCallback();const K=D.depthTexture;if(K&&K.renderTarget===D&&N(K),D.isWebGLCubeRenderTarget)for(let ae=0;ae<6;ae++){if(Array.isArray(A.__webglFramebuffer[ae]))for(let me=0;me<A.__webglFramebuffer[ae].length;me++)t.deleteFramebuffer(A.__webglFramebuffer[ae][me]);else t.deleteFramebuffer(A.__webglFramebuffer[ae]);A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer[ae])}else{if(Array.isArray(A.__webglFramebuffer))for(let ae=0;ae<A.__webglFramebuffer.length;ae++)t.deleteFramebuffer(A.__webglFramebuffer[ae]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&t.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ae=0;ae<A.__webglColorRenderbuffer.length;ae++)A.__webglColorRenderbuffer[ae]&&t.deleteRenderbuffer(A.__webglColorRenderbuffer[ae]);A.__webglDepthRenderbuffer&&t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const fe=D.textures;for(let ae=0,me=fe.length;ae<me;ae++){const ye=i.get(fe[ae]);ye.__webglTexture&&(t.deleteTexture(ye.__webglTexture),o.memory.textures--),i.remove(fe[ae])}i.remove(D)}let B=0;function Y(){B=0}function Q(){return B}function pe(D){B=D}function Le(){const D=B;return D>=r.maxTextures&&$e("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+r.maxTextures),B+=1,D}function te(D){const A=[];return A.push(D.wrapS),A.push(D.wrapT),A.push(D.wrapR||0),A.push(D.magFilter),A.push(D.minFilter),A.push(D.anisotropy),A.push(D.internalFormat),A.push(D.format),A.push(D.type),A.push(D.generateMipmaps),A.push(D.mipmapsAutoUpdate),A.push(D.premultiplyAlpha),A.push(D.flipY),A.push(D.unpackAlignment),A.push(D.colorSpace),A.join()}function he(D,A){const K=i.get(D);if(D.isVideoTexture&&rt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&K.__version!==D.version){const fe=D.image;if(fe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(fe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{pt(K,D,A);return}}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,K.__webglTexture,t.TEXTURE0+A)}function Ee(D,A){const K=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){pt(K,D,A);return}else D.isExternalTexture&&(K.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,K.__webglTexture,t.TEXTURE0+A)}function Me(D,A){const K=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&K.__version!==D.version){pt(K,D,A);return}n.bindTexture(t.TEXTURE_3D,K.__webglTexture,t.TEXTURE0+A)}function ve(D,A){const K=i.get(D);if(D.version>0&&K.__version!==D.version){Je(K,D,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture,t.TEXTURE0+A)}const Be={[Ei]:t.REPEAT,[Zi]:t.CLAMP_TO_EDGE,[Td]:t.MIRRORED_REPEAT},ft={[ln]:t.NEAREST,[dM]:t.NEAREST_MIPMAP_NEAREST,[ol]:t.NEAREST_MIPMAP_LINEAR,[Nn]:t.LINEAR,[zc]:t.LINEAR_MIPMAP_NEAREST,[Er]:t.LINEAR_MIPMAP_LINEAR},ke={[gM]:t.NEVER,[b_]:t.ALWAYS,[vM]:t.LESS,[R_]:t.LEQUAL,[_M]:t.EQUAL,[C_]:t.GEQUAL,[xM]:t.GREATER,[yM]:t.NOTEQUAL};function et(D,A){if(A.type===_i&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Nn||A.magFilter===zc||A.magFilter===ol||A.magFilter===Er||A.minFilter===Nn||A.minFilter===zc||A.minFilter===ol||A.minFilter===Er)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,Be[A.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,Be[A.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,Be[A.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,ft[A.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,ft[A.minFilter]),A.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,ke[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===ln||A.minFilter!==ol&&A.minFilter!==Er||A.type===_i&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const K=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function We(D,A){let K=!1;D.__webglInit===void 0&&(D.__webglInit=!0,A.addEventListener("dispose",P),T(A));const fe=A.source;let ae=v.get(fe);ae===void 0&&(ae={},v.set(fe,ae));const me=te(A);if(me!==D.__cacheKey){ae[me]===void 0&&(ae[me]={texture:t.createTexture(),usedTimes:0},o.memory.textures++,K=!0),ae[me].usedTimes++;const ye=ae[D.__cacheKey];ye!==void 0&&(ae[D.__cacheKey].usedTimes--,ye.usedTimes===0&&z(A)),D.__cacheKey=me,D.__webglTexture=ae[me].texture}return K}function Fe(D,A,K){return Math.floor(Math.floor(D/K)/A)}function Et(D,A,K,fe){const me=D.updateRanges;if(me.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,A.width,A.height,K,fe,A.data);else{me.sort((F,oe)=>F.start-oe.start);let ye=0;for(let F=1;F<me.length;F++){const oe=me[ye],ne=me[F],O=oe.start+oe.count,$=Fe(ne.start,A.width,4),j=Fe(oe.start,A.width,4);ne.start<=O+1&&$===j&&Fe(ne.start+ne.count-1,A.width,4)===$?oe.count=Math.max(oe.count,ne.start+ne.count-oe.start):(++ye,me[ye]=ne)}me.length=ye+1;const re=n.getParameter(t.UNPACK_ROW_LENGTH),se=n.getParameter(t.UNPACK_SKIP_PIXELS),ge=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,A.width);for(let F=0,oe=me.length;F<oe;F++){const ne=me[F],O=Math.floor(ne.start/4),$=Math.ceil(ne.count/4),j=O%A.width,ue=Math.floor(O/A.width),de=$,k=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,j),n.pixelStorei(t.UNPACK_SKIP_ROWS,ue),n.texSubImage2D(t.TEXTURE_2D,0,j,ue,de,k,K,fe,A.data)}D.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,re),n.pixelStorei(t.UNPACK_SKIP_PIXELS,se),n.pixelStorei(t.UNPACK_SKIP_ROWS,ge)}}function pt(D,A,K){let fe=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(fe=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(fe=t.TEXTURE_3D);const ae=We(D,A),me=A.source;n.bindTexture(fe,D.__webglTexture,t.TEXTURE0+K);const ye=i.get(me);if(me.version!==ye.__version||ae===!0){if(n.activeTexture(t.TEXTURE0+K),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const k=ut.getPrimaries(ut.workingColorSpace),ie=A.colorSpace===yr?null:ut.getPrimaries(A.colorSpace),ce=A.colorSpace===yr||k===ie?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce)}n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment);let se=h(A.image,!1,r.maxTextureSize);se=Ce(A,se);const ge=s.convert(A.format,A.colorSpace),F=s.convert(A.type);let oe=_(A.internalFormat,ge,F,A.normalized,A.colorSpace,A.isVideoTexture);et(fe,A);let ne;const O=A.mipmaps,$=A.isVideoTexture!==!0,j=ye.__version===void 0||ae===!0,ue=me.dataReady,de=M(A,se);if(A.isDepthTexture)oe=f(A.format===wr,A.type),j&&($?n.texStorage2D(t.TEXTURE_2D,1,oe,se.width,se.height):n.texImage2D(t.TEXTURE_2D,0,oe,se.width,se.height,0,ge,F,null));else if(A.isDataTexture)if(O.length>0){$&&j&&n.texStorage2D(t.TEXTURE_2D,de,oe,O[0].width,O[0].height);for(let k=0,ie=O.length;k<ie;k++)ne=O[k],$?ue&&n.texSubImage2D(t.TEXTURE_2D,k,0,0,ne.width,ne.height,ge,F,ne.data):n.texImage2D(t.TEXTURE_2D,k,oe,ne.width,ne.height,0,ge,F,ne.data);A.generateMipmaps=!1}else $?(j&&n.texStorage2D(t.TEXTURE_2D,de,oe,se.width,se.height),ue&&Et(A,se,ge,F)):n.texImage2D(t.TEXTURE_2D,0,oe,se.width,se.height,0,ge,F,se.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){$&&j&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,oe,O[0].width,O[0].height,se.depth);for(let k=0,ie=O.length;k<ie;k++)if(ne=O[k],A.format!==Pi)if(ge!==null)if($){if(ue)if(A.layerUpdates.size>0){const ce=g0(ne.width,ne.height,A.format,A.type);for(const I of A.layerUpdates){const q=ne.data.subarray(I*ce/ne.data.BYTES_PER_ELEMENT,(I+1)*ce/ne.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,k,0,0,I,ne.width,ne.height,1,ge,q)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,k,0,0,0,ne.width,ne.height,se.depth,ge,ne.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,k,oe,ne.width,ne.height,se.depth,0,ne.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?ue&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,k,0,0,0,ne.width,ne.height,se.depth,ge,F,ne.data):n.texImage3D(t.TEXTURE_2D_ARRAY,k,oe,ne.width,ne.height,se.depth,0,ge,F,ne.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{$&&j&&n.texStorage2D(t.TEXTURE_2D,de,oe,O[0].width,O[0].height);for(let k=0,ie=O.length;k<ie;k++)ne=O[k],A.format!==Pi?ge!==null?$?ue&&n.compressedTexSubImage2D(t.TEXTURE_2D,k,0,0,ne.width,ne.height,ge,ne.data):n.compressedTexImage2D(t.TEXTURE_2D,k,oe,ne.width,ne.height,0,ne.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?ue&&n.texSubImage2D(t.TEXTURE_2D,k,0,0,ne.width,ne.height,ge,F,ne.data):n.texImage2D(t.TEXTURE_2D,k,oe,ne.width,ne.height,0,ge,F,ne.data)}else if(A.isDataArrayTexture)if($){if(j&&n.texStorage3D(t.TEXTURE_2D_ARRAY,de,oe,se.width,se.height,se.depth),ue)if(A.layerUpdates.size>0){const k=g0(se.width,se.height,A.format,A.type);for(const ie of A.layerUpdates){const ce=se.data.subarray(ie*k/se.data.BYTES_PER_ELEMENT,(ie+1)*k/se.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ie,se.width,se.height,1,ge,F,ce)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,ge,F,se.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,oe,se.width,se.height,se.depth,0,ge,F,se.data);else if(A.isData3DTexture)$?(j&&n.texStorage3D(t.TEXTURE_3D,de,oe,se.width,se.height,se.depth),ue&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,ge,F,se.data)):n.texImage3D(t.TEXTURE_3D,0,oe,se.width,se.height,se.depth,0,ge,F,se.data);else if(A.isFramebufferTexture){if(j)if($)n.texStorage2D(t.TEXTURE_2D,de,oe,se.width,se.height);else{let k=se.width,ie=se.height;for(let ce=0;ce<de;ce++)n.texImage2D(t.TEXTURE_2D,ce,oe,k,ie,0,ge,F,null),k>>=1,ie>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in t){const k=t.canvas;if(k.hasAttribute("layoutsubtree")||k.setAttribute("layoutsubtree","true"),se.parentNode!==k){k.appendChild(se),g.add(A),k.onpaint=ie=>{const ce=ie.changedElements;for(const I of g)ce.includes(I.image)&&(I.needsUpdate=!0)},k.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,se);else{const ce=t.RGBA,I=t.RGBA,q=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,ce,I,q,se)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(O.length>0){if($&&j){const k=Ve(O[0]);n.texStorage2D(t.TEXTURE_2D,de,oe,k.width,k.height)}for(let k=0,ie=O.length;k<ie;k++)ne=O[k],$?ue&&n.texSubImage2D(t.TEXTURE_2D,k,0,0,ge,F,ne):n.texImage2D(t.TEXTURE_2D,k,oe,ge,F,ne);A.generateMipmaps=!1}else if($){if(j){const k=Ve(se);n.texStorage2D(t.TEXTURE_2D,de,oe,k.width,k.height)}ue&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ge,F,se)}else n.texImage2D(t.TEXTURE_2D,0,oe,ge,F,se);m(A)&&A.mipmapsAutoUpdate===!0&&y(fe),ye.__version=me.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function Je(D,A,K){if(A.image.length!==6)return;const fe=We(D,A),ae=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+K);const me=i.get(ae);if(ae.version!==me.__version||fe===!0){n.activeTexture(t.TEXTURE0+K);const ye=ut.getPrimaries(ut.workingColorSpace),re=A.colorSpace===yr?null:ut.getPrimaries(A.colorSpace),se=A.colorSpace===yr||ye===re?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ge=A.isCompressedTexture||A.image[0].isCompressedTexture,F=A.image[0]&&A.image[0].isDataTexture,oe=[];for(let I=0;I<6;I++)!ge&&!F?oe[I]=h(A.image[I],!0,r.maxCubemapSize):oe[I]=F?A.image[I].image:A.image[I],oe[I]=Ce(A,oe[I]);const ne=oe[0],O=s.convert(A.format,A.colorSpace),$=s.convert(A.type);let j=_(A.internalFormat,O,$,A.normalized,A.colorSpace);const ue=A.isVideoTexture!==!0,de=me.__version===void 0||fe===!0,k=ae.dataReady;let ie=M(A,ne);et(t.TEXTURE_CUBE_MAP,A);let ce;if(A.isDepthTexture){if(j=f(A.format===wr,A.type),de)if(ue)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,j,ne.width,ne.height);else for(let I=0;I<6;I++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,j,ne.width,ne.height,0,O,$,null)}else if(ge){ue&&de&&n.texStorage2D(t.TEXTURE_CUBE_MAP,ie,j,ne.width,ne.height);for(let I=0;I<6;I++){ce=oe[I].mipmaps;for(let q=0;q<ce.length;q++){const le=ce[q];A.format!==Pi?O!==null?ue?k&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,q,0,0,le.width,le.height,O,le.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,q,j,le.width,le.height,0,le.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,q,0,0,le.width,le.height,O,$,le.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,q,j,le.width,le.height,0,O,$,le.data)}}}else{if(ce=A.mipmaps,ue&&de){ce.length>0&&ie++;const I=Ve(oe[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,ie,j,I.width,I.height)}for(let I=0;I<6;I++)if(F){ue?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,oe[I].width,oe[I].height,O,$,oe[I].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,j,oe[I].width,oe[I].height,0,O,$,oe[I].data);for(let q=0;q<ce.length;q++){const _e=ce[q].image[I].image;ue?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,q+1,0,0,_e.width,_e.height,O,$,_e.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,q+1,j,_e.width,_e.height,0,O,$,_e.data)}}else{ue?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,0,0,O,$,oe[I]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,0,j,O,$,oe[I]);for(let q=0;q<ce.length;q++){const le=ce[q];ue?k&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,q+1,0,0,O,$,le.image[I]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+I,q+1,j,O,$,le.image[I])}}}m(A)&&A.mipmapsAutoUpdate===!0&&y(t.TEXTURE_CUBE_MAP),me.__version=ae.version,A.onUpdate&&A.onUpdate(A)}D.__version=A.version}function ot(D,A,K,fe,ae,me){const ye=s.convert(K.format,K.colorSpace),re=s.convert(K.type),se=_(K.internalFormat,ye,re,K.normalized,K.colorSpace),ge=i.get(A),F=i.get(K);if(F.__renderTarget=A,!ge.__hasExternalTextures){const oe=Math.max(1,A.width>>me),ne=Math.max(1,A.height>>me);ae===t.TEXTURE_3D||ae===t.TEXTURE_2D_ARRAY?n.texImage3D(ae,me,se,oe,ne,A.depth,0,ye,re,null):n.texImage2D(ae,me,se,oe,ne,0,ye,re,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),Se(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,fe,ae,F.__webglTexture,0,it(A)):(ae===t.TEXTURE_2D||ae>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ae<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,fe,ae,F.__webglTexture,me),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ht(D,A,K){if(t.bindRenderbuffer(t.RENDERBUFFER,D),A.depthBuffer){const fe=A.depthTexture,ae=fe&&fe.isDepthTexture?fe.type:null,me=f(A.stencilBuffer,ae),ye=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;Se(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,it(A),me,A.width,A.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,it(A),me,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,me,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ye,t.RENDERBUFFER,D)}else{const fe=A.textures;for(let ae=0;ae<fe.length;ae++){const me=fe[ae],ye=s.convert(me.format,me.colorSpace),re=s.convert(me.type),se=_(me.internalFormat,ye,re,me.normalized,me.colorSpace);Se(A)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,it(A),se,A.width,A.height):K?t.renderbufferStorageMultisample(t.RENDERBUFFER,it(A),se,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,se,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Ge(D,A,K){const fe=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ae=i.get(A.depthTexture);ae.__renderTarget=A;const me=fe?A.depthTexture.image[0]:A.depthTexture.image;(!ae.__webglTexture||me.width!==A.width||me.height!==A.height)&&(me.width=A.width,me.height=A.height,A.depthTexture.needsUpdate=!0),fe?ve(A.depthTexture,0):he(A.depthTexture,0);const ye=ae.__webglTexture,re=it(A),se=fe?t.TEXTURE_CUBE_MAP_POSITIVE_X+K:t.TEXTURE_2D,ge=A.depthTexture.format===wr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(A.depthTexture.format===Fr)Se(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,se,ye,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,ge,se,ye,0);else if(A.depthTexture.format===wr)Se(A)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ge,se,ye,0,re):t.framebufferTexture2D(t.FRAMEBUFFER,ge,se,ye,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Tt(D){const A=i.get(D),K=D.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==D.depthTexture){const fe=D.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),fe){const ae=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,fe.removeEventListener("dispose",ae)};fe.addEventListener("dispose",ae),A.__depthDisposeCallback=ae}A.__boundDepthTexture=fe}if(D.depthTexture&&!A.__autoAllocateDepthBuffer)if(K)for(let fe=0;fe<6;fe++)Ge(A.__webglFramebuffer[fe],D,fe);else D.texture.mipmaps.length>0?Ge(A.__webglFramebuffer[0],D,0):Ge(A.__webglFramebuffer,D,0);else if(K){A.__webglDepthbuffer=[];for(let fe=0;fe<6;fe++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[fe]),A.__webglDepthbuffer[fe]===void 0)A.__webglDepthbuffer[fe]=t.createRenderbuffer(),Ht(A.__webglDepthbuffer[fe],D,!1);else{const ae=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer[fe];t.bindRenderbuffer(t.RENDERBUFFER,me),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,me)}}else if(D.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),Ht(A.__webglDepthbuffer,D,!1);else{const ae=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,me=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,me),t.framebufferRenderbuffer(t.FRAMEBUFFER,ae,t.RENDERBUFFER,me)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ct(D,A,K){const fe=i.get(D);A!==void 0&&ot(fe.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),K!==void 0&&Tt(D)}function wt(D){const A=D.texture,K=i.get(D),fe=i.get(A);D.addEventListener("dispose",b),T(D);const ae=D.textures,me=D.isWebGLCubeRenderTarget===!0,ye=ae.length>1;if(ye||(fe.__webglTexture===void 0&&(fe.__webglTexture=t.createTexture()),fe.__version=A.version,o.memory.textures++),me){K.__webglFramebuffer=[];for(let re=0;re<6;re++)if(A.mipmaps.length>0){K.__webglFramebuffer[re]=[];for(let se=0;se<A.mipmaps.length;se++)K.__webglFramebuffer[re][se]=t.createFramebuffer()}else K.__webglFramebuffer[re]=t.createFramebuffer()}else{if(A.mipmaps.length>0){K.__webglFramebuffer=[];for(let re=0;re<A.mipmaps.length;re++)K.__webglFramebuffer[re]=t.createFramebuffer()}else K.__webglFramebuffer=t.createFramebuffer();if(ye)for(let re=0,se=ae.length;re<se;re++){const ge=i.get(ae[re]);ge.__webglTexture===void 0&&(ge.__webglTexture=t.createTexture(),o.memory.textures++)}if(D.samples>0&&Se(D)===!1){K.__webglMultisampledFramebuffer=t.createFramebuffer(),K.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let re=0;re<ae.length;re++){const se=ae[re];K.__webglColorRenderbuffer[re]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,K.__webglColorRenderbuffer[re]);const ge=s.convert(se.format,se.colorSpace),F=s.convert(se.type),oe=_(se.internalFormat,ge,F,se.normalized,se.colorSpace,D.isXRRenderTarget===!0),ne=it(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,ne,oe,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+re,t.RENDERBUFFER,K.__webglColorRenderbuffer[re])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(K.__webglDepthRenderbuffer=t.createRenderbuffer(),Ht(K.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(me){n.bindTexture(t.TEXTURE_CUBE_MAP,fe.__webglTexture),et(t.TEXTURE_CUBE_MAP,A);for(let re=0;re<6;re++)if(A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)ot(K.__webglFramebuffer[re][se],D,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,se);else ot(K.__webglFramebuffer[re],D,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(A)?y(t.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}else if(ye){for(let re=0,se=ae.length;re<se;re++){const ge=ae[re],F=i.get(ge);let oe=t.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(oe=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(oe,F.__webglTexture),et(oe,ge),ot(K.__webglFramebuffer,D,ge,t.COLOR_ATTACHMENT0+re,oe,0),m(ge)&&y(oe)}n.unbindTexture()}else{let re=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(re=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(re,fe.__webglTexture),et(re,A),A.mipmaps.length>0)for(let se=0;se<A.mipmaps.length;se++)ot(K.__webglFramebuffer[se],D,A,t.COLOR_ATTACHMENT0,re,se);else ot(K.__webglFramebuffer,D,A,t.COLOR_ATTACHMENT0,re,0);m(A)?y(re):A.mipmaps.length>0&&t.texParameteri(re,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}D.depthBuffer&&Tt(D)}function W(D){const A=D.textures;for(let K=0,fe=A.length;K<fe;K++){const ae=A[K];if(m(ae)&&ae.mipmapsAutoUpdate===!0){const me=w(D),ye=i.get(ae).__webglTexture;n.bindTexture(me,ye),y(me),n.unbindTexture()}}}const Qe=[];function je(D){if(D.samples>0){if(Se(D)===!1){const A=D.textures,K=D.width,fe=D.height;let ae=t.COLOR_BUFFER_BIT;const me=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ye=i.get(D),re=A.length>1;if(re)for(let ge=0;ge<A.length;ge++)n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let ge=0;ge<A.length;ge++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ae|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ae|=t.STENCIL_BUFFER_BIT)),re){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);const F=i.get(A[ge]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,F,0)}t.blitFramebuffer(0,0,K,fe,0,0,K,fe,ae,t.NEAREST),l===!0&&(Qe.length=0,Qe.push(t.COLOR_ATTACHMENT0+ge),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Qe.push(me),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Qe))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),re)for(let ge=0;ge<A.length;ge++){n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.RENDERBUFFER,ye.__webglColorRenderbuffer[ge]);const F=i.get(A[ge]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ye.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+ge,t.TEXTURE_2D,F,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){const A=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function it(D){return Math.min(r.maxSamples,D.samples)}function Se(D){const A=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function rt(D){const A=o.render.frame;d.get(D)!==A&&(d.set(D,A),D.update())}function Ce(D,A){const K=D.colorSpace,fe=D.format,ae=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||K!==Nu&&K!==yr&&(ut.getTransfer(K)===St?(fe!==Pi||ae!==Xn)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):gt("WebGLTextures: Unsupported texture color space:",K)),A}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=Le,this.resetTextureUnits=Y,this.getTextureUnits=Q,this.setTextureUnits=pe,this.setTexture2D=he,this.setTexture2DArray=Ee,this.setTexture3D=Me,this.setTextureCube=ve,this.rebindTextures=Ct,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=je,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Se,this.dispose=U}function XA(t,e){function n(i,r=yr){let s;const o=ut.getTransfer(r);if(i===Xn)return t.UNSIGNED_BYTE;if(i===lp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===up)return t.UNSIGNED_SHORT_5_5_5_1;if(i===E_)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===w_)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===S_)return t.BYTE;if(i===M_)return t.SHORT;if(i===ba)return t.UNSIGNED_SHORT;if(i===ap)return t.INT;if(i===Ni)return t.UNSIGNED_INT;if(i===_i)return t.FLOAT;if(i===Ui)return t.HALF_FLOAT;if(i===T_)return t.ALPHA;if(i===A_)return t.RGB;if(i===Pi)return t.RGBA;if(i===Fr)return t.DEPTH_COMPONENT;if(i===wr)return t.DEPTH_STENCIL;if(i===cp)return t.RED;if(i===fp)return t.RED_INTEGER;if(i===hs)return t.RG;if(i===dp)return t.RG_INTEGER;if(i===hp)return t.RGBA_INTEGER;if(i===tu||i===nu||i===iu||i===ru)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===tu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ru)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===tu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===iu)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ru)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ad||i===Rd||i===Cd||i===bd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ad)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Rd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Cd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Pd||i===Ld||i===Id||i===Dd||i===Nd||i===Iu||i===Ud)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Pd||i===Ld)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Id)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Dd)return s.COMPRESSED_R11_EAC;if(i===Nd)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Iu)return s.COMPRESSED_RG11_EAC;if(i===Ud)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fd||i===Od||i===kd||i===zd||i===Bd||i===Gd||i===Hd||i===Vd||i===Wd||i===Xd||i===Yd||i===qd||i===$d||i===Kd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Fd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Od)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===kd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Bd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Hd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Vd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Yd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===qd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$d)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Kd)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zd||i===Jd||i===Qd)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zd)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Jd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jd||i===eh||i===Du||i===th)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===jd)return s.COMPRESSED_RED_RGTC1_EXT;if(i===eh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===th)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===po?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const YA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,qA=`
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

}`;class $A{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new q_(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new Or({vertexShader:YA,fragmentShader:qA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Oe(new Mo(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class KA extends vs{constructor(e,n){super();const i=this;let r=null,s=1,o=null,a="local-floor",l=1,u=null,d=null,g=null,p=null,v=null,S=null;const E=typeof XRWebGLBinding<"u",x=new $A,c={},h=n.getContextAttributes();let m=null,y=null;const w=[],_=[],f=new qe;let M=null,T=null;const C=new Vn;C.viewport=new kt;const P=new Vn;P.viewport=new kt;const b=[C,P],N=new a1;let L=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let he=w[te];return he===void 0&&(he=new $c,w[te]=he),he.getTargetRaySpace()},this.getControllerGrip=function(te){let he=w[te];return he===void 0&&(he=new $c,w[te]=he),he.getGripSpace()},this.getHand=function(te){let he=w[te];return he===void 0&&(he=new $c,w[te]=he),he.getHandSpace()};function G(te){const he=_.indexOf(te.inputSource);if(he===-1)return;const Ee=w[he];Ee!==void 0&&(Ee.update(te.inputSource,te.frame,u||o),Ee.dispatchEvent({type:te.type,data:te.inputSource}))}function z(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",H);for(let te=0;te<w.length;te++){const he=_[te];he!==null&&(_[te]=null,w[te].disconnect(he))}L=null,U=null,x.reset();for(const te in c)delete c[te];if(e.setRenderTarget(m),v=null,p=null,g=null,r=null,y=null,Le.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(f.width,f.height,!1),T!==null){const te=T.camera;te.fov=T.fov,te.zoom=T.zoom,te.updateProjectionMatrix(),T=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){s=te,i.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(te){u=te},this.getBaseLayer=function(){return p!==null?p:v},this.getBinding=function(){return g===null&&E&&(g=new XRWebGLBinding(r,n)),g},this.getFrame=function(){return S},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(m=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",z),r.addEventListener("inputsourceschange",H),h.xrCompatible!==!0&&await n.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(f),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Me=null,ve=null;h.depth&&(ve=h.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,Ee=h.stencil?wr:Fr,Me=h.stencil?po:Ni);const Be={colorFormat:n.RGBA8,depthFormat:ve,scaleFactor:s};g=this.getBinding(),p=g.createProjectionLayer(Be),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Di(p.textureWidth,p.textureHeight,{format:Pi,type:Xn,depthTexture:new mo(p.textureWidth,p.textureHeight,Me,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:h.stencil,colorSpace:e.outputColorSpace,samples:h.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{const Ee={antialias:h.antialias,alpha:!0,depth:h.depth,stencil:h.stencil,framebufferScaleFactor:s};v=new XRWebGLLayer(r,n,Ee),r.updateRenderState({baseLayer:v}),e.setPixelRatio(1),e.setSize(v.framebufferWidth,v.framebufferHeight,!1),y=new Di(v.framebufferWidth,v.framebufferHeight,{format:Pi,type:Xn,colorSpace:e.outputColorSpace,stencilBuffer:h.stencil,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),u=null,o=await r.requestReferenceSpace(a),Le.setContext(r),Le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function H(te){for(let he=0;he<te.removed.length;he++){const Ee=te.removed[he],Me=_.indexOf(Ee);Me>=0&&(_[Me]=null,w[Me].disconnect(Ee))}for(let he=0;he<te.added.length;he++){const Ee=te.added[he];let Me=_.indexOf(Ee);if(Me===-1){for(let Be=0;Be<w.length;Be++)if(Be>=_.length){_.push(Ee),Me=Be;break}else if(_[Be]===null){_[Be]=Ee,Me=Be;break}if(Me===-1)break}const ve=w[Me];ve&&ve.connect(Ee)}}function B(te,he){he===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(he.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let he=te.near,Ee=te.far;x.texture!==null&&(x.depthNear>0&&(he=x.depthNear),x.depthFar>0&&(Ee=x.depthFar)),N.near=P.near=C.near=he,N.far=P.far=C.far=Ee,(L!==N.near||U!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,U=N.far),N.layers.mask=te.layers.mask|6,C.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;const Me=te.parent,ve=N.cameras;B(N,Me);for(let Be=0;Be<ve.length;Be++)B(ve[Be],Me);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),T===null&&te.isPerspectiveCamera&&(T={camera:te,fov:te.fov,zoom:te.zoom}),Y(te,N,Me)};function Y(te,he,Ee){Ee===null?te.matrix.copy(he.matrixWorld):(te.matrix.copy(Ee.matrixWorld),te.matrix.invert(),te.matrix.multiply(he.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(he.projectionMatrix),te.projectionMatrixInverse.copy(he.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=ih*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&v===null))return l},this.setFoveation=function(te){l=te,p!==null&&(p.fixedFoveation=te),v!==null&&v.fixedFoveation!==void 0&&(v.fixedFoveation=te)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(N)},this.getCameraTexture=function(te){return c[te]};let Q=null;function pe(te,he){if(d=he.getViewerPose(u||o),S=he,d!==null){const Ee=d.views;v!==null&&(e.setRenderTargetFramebuffer(y,v.framebuffer),e.setRenderTarget(y));let Me=!1;Ee.length!==N.cameras.length&&(N.cameras.length=0,Me=!0);for(let ke=0;ke<Ee.length;ke++){const et=Ee[ke];let We=null;if(v!==null)We=v.getViewport(et);else{const Et=g.getViewSubImage(p,et);We=Et.viewport,ke===0&&(e.setRenderTargetTextures(y,Et.colorTexture,Et.depthStencilTexture),e.setRenderTarget(y))}let Fe=b[ke];Fe===void 0&&(Fe=new Vn,Fe.layers.enable(ke),Fe.viewport=new kt,b[ke]=Fe),Fe.matrix.fromArray(et.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(et.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(We.x,We.y,We.width,We.height),ke===0&&(N.matrix.copy(Fe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Me===!0&&N.cameras.push(Fe)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&E){g=i.getBinding();const ke=g.getDepthInformation(Ee[0]);ke&&ke.isValid&&ke.texture&&x.init(ke,r.renderState)}if(ve&&ve.includes("camera-access")&&E){e.state.unbindTexture(),g=i.getBinding();for(let ke=0;ke<Ee.length;ke++){const et=Ee[ke].camera;if(et){let We=c[et];We||(We=new q_,c[et]=We);const Fe=g.getCameraImage(et);We.sourceTexture=Fe}}}}for(let Ee=0;Ee<w.length;Ee++){const Me=_[Ee],ve=w[Ee];Me!==null&&ve!==void 0&&ve.update(Me,he,u||o)}Q&&Q(te,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),S=null}const Le=new j_;Le.setAnimationLoop(pe),this.setAnimationLoop=function(te){Q=te},this.dispose=function(){}}}const ZA=new _t,ux=new Ke;ux.set(-1,0,0,0,1,0,0,0,1);function JA(t,e){function n(x,c){x.matrixAutoUpdate===!0&&x.updateMatrix(),c.value.copy(x.matrix)}function i(x,c){c.color.getRGB(x.fogColor.value,$_(t)),c.isFog?(x.fogNear.value=c.near,x.fogFar.value=c.far):c.isFogExp2&&(x.fogDensity.value=c.density)}function r(x,c,h,m,y){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?s(x,c):c.isMeshLambertMaterial?(s(x,c),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(s(x,c),g(x,c)):c.isMeshPhongMaterial?(s(x,c),d(x,c),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(s(x,c),p(x,c),c.isMeshPhysicalMaterial&&v(x,c,y)):c.isMeshMatcapMaterial?(s(x,c),S(x,c)):c.isMeshDepthMaterial?s(x,c):c.isMeshDistanceMaterial?(s(x,c),E(x,c)):c.isMeshNormalMaterial?s(x,c):c.isLineBasicMaterial?(o(x,c),c.isLineDashedMaterial&&a(x,c)):c.isPointsMaterial?l(x,c,h,m):c.isSpriteMaterial?u(x,c):c.isShadowMaterial?(x.color.value.copy(c.color),x.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}function s(x,c){x.opacity.value=c.opacity,c.color&&x.diffuse.value.copy(c.color),c.emissive&&x.emissive.value.copy(c.emissive).multiplyScalar(c.emissiveIntensity),c.map&&(x.map.value=c.map,n(c.map,x.mapTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,n(c.alphaMap,x.alphaMapTransform)),c.bumpMap&&(x.bumpMap.value=c.bumpMap,n(c.bumpMap,x.bumpMapTransform),x.bumpScale.value=c.bumpScale,c.side===bn&&(x.bumpScale.value*=-1)),c.normalMap&&(x.normalMap.value=c.normalMap,n(c.normalMap,x.normalMapTransform),x.normalScale.value.copy(c.normalScale),c.side===bn&&x.normalScale.value.negate()),c.displacementMap&&(x.displacementMap.value=c.displacementMap,n(c.displacementMap,x.displacementMapTransform),x.displacementScale.value=c.displacementScale,x.displacementBias.value=c.displacementBias),c.emissiveMap&&(x.emissiveMap.value=c.emissiveMap,n(c.emissiveMap,x.emissiveMapTransform)),c.specularMap&&(x.specularMap.value=c.specularMap,n(c.specularMap,x.specularMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest);const h=e.get(c),m=h.envMap,y=h.envMapRotation;m&&(x.envMap.value=m,x.envMapRotation.value.setFromMatrix4(ZA.makeRotationFromEuler(y)).transpose(),m.isCubeTexture&&m.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(ux),x.reflectivity.value=c.reflectivity,x.ior.value=c.ior,x.refractionRatio.value=c.refractionRatio),c.lightMap&&(x.lightMap.value=c.lightMap,x.lightMapIntensity.value=c.lightMapIntensity,n(c.lightMap,x.lightMapTransform)),c.aoMap&&(x.aoMap.value=c.aoMap,x.aoMapIntensity.value=c.aoMapIntensity,n(c.aoMap,x.aoMapTransform))}function o(x,c){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,c.map&&(x.map.value=c.map,n(c.map,x.mapTransform))}function a(x,c){x.dashSize.value=c.dashSize,x.totalSize.value=c.dashSize+c.gapSize,x.scale.value=c.scale}function l(x,c,h,m){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,x.size.value=c.size*h,x.scale.value=m*.5,c.map&&(x.map.value=c.map,n(c.map,x.uvTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,n(c.alphaMap,x.alphaMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest)}function u(x,c){x.diffuse.value.copy(c.color),x.opacity.value=c.opacity,x.rotation.value=c.rotation,c.map&&(x.map.value=c.map,n(c.map,x.mapTransform)),c.alphaMap&&(x.alphaMap.value=c.alphaMap,n(c.alphaMap,x.alphaMapTransform)),c.alphaTest>0&&(x.alphaTest.value=c.alphaTest)}function d(x,c){x.specular.value.copy(c.specular),x.shininess.value=Math.max(c.shininess,1e-4)}function g(x,c){c.gradientMap&&(x.gradientMap.value=c.gradientMap)}function p(x,c){x.metalness.value=c.metalness,c.metalnessMap&&(x.metalnessMap.value=c.metalnessMap,n(c.metalnessMap,x.metalnessMapTransform)),x.roughness.value=c.roughness,c.roughnessMap&&(x.roughnessMap.value=c.roughnessMap,n(c.roughnessMap,x.roughnessMapTransform)),c.envMap&&(x.envMapIntensity.value=c.envMapIntensity)}function v(x,c,h){x.ior.value=c.ior,c.diffuseRoughness>0&&(x.diffuseRoughness.value=c.diffuseRoughness,c.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=c.diffuseRoughnessMap,n(c.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),c.sheen>0&&(x.sheenColor.value.copy(c.sheenColor).multiplyScalar(c.sheen),x.sheenRoughness.value=c.sheenRoughness,c.sheenColorMap&&(x.sheenColorMap.value=c.sheenColorMap,n(c.sheenColorMap,x.sheenColorMapTransform)),c.sheenRoughnessMap&&(x.sheenRoughnessMap.value=c.sheenRoughnessMap,n(c.sheenRoughnessMap,x.sheenRoughnessMapTransform))),c.clearcoat>0&&(x.clearcoat.value=c.clearcoat,x.clearcoatRoughness.value=c.clearcoatRoughness,c.clearcoatMap&&(x.clearcoatMap.value=c.clearcoatMap,n(c.clearcoatMap,x.clearcoatMapTransform)),c.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=c.clearcoatRoughnessMap,n(c.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),c.clearcoatNormalMap&&(x.clearcoatNormalMap.value=c.clearcoatNormalMap,n(c.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(c.clearcoatNormalScale),c.side===bn&&x.clearcoatNormalScale.value.negate())),c.dispersion>0&&(x.dispersion.value=c.dispersion),c.retroreflectivity>0&&(x.retroreflectivity.value=c.retroreflectivity),c.iridescence>0&&(x.iridescence.value=c.iridescence,x.iridescenceIOR.value=c.iridescenceIOR,x.iridescenceThicknessMinimum.value=c.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=c.iridescenceThicknessMaximum,c.iridescenceMap&&(x.iridescenceMap.value=c.iridescenceMap,n(c.iridescenceMap,x.iridescenceMapTransform)),c.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=c.iridescenceThicknessMap,n(c.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),c.transmission>0&&(x.transmission.value=c.transmission,x.transmissionSamplerMap.value=h.texture,x.transmissionSamplerSize.value.set(h.width,h.height),c.transmissionMap&&(x.transmissionMap.value=c.transmissionMap,n(c.transmissionMap,x.transmissionMapTransform)),x.thickness.value=c.thickness,c.thicknessMap&&(x.thicknessMap.value=c.thicknessMap,n(c.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=c.attenuationDistance,x.attenuationColor.value.copy(c.attenuationColor)),c.anisotropy>0&&(x.anisotropyVector.value.set(c.anisotropy*Math.cos(c.anisotropyRotation),c.anisotropy*Math.sin(c.anisotropyRotation)),c.anisotropyMap&&(x.anisotropyMap.value=c.anisotropyMap,n(c.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=c.specularIntensity,x.specularColor.value.copy(c.specularColor),c.specularColorMap&&(x.specularColorMap.value=c.specularColorMap,n(c.specularColorMap,x.specularColorMapTransform)),c.specularIntensityMap&&(x.specularIntensityMap.value=c.specularIntensityMap,n(c.specularIntensityMap,x.specularIntensityMapTransform))}function S(x,c){c.matcap&&(x.matcap.value=c.matcap)}function E(x,c){const h=e.get(c).light;x.referencePosition.value.setFromMatrixPosition(h.matrixWorld),x.nearDistance.value=h.shadow.camera.near,x.farDistance.value=h.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function QA(t,e,n,i){let r={},s={};function o(h,m){const y=m.program;i.uniformBlockBinding(h,y,r[h.id])}function a(h,m){let y=r[h.id];y===void 0&&(S(h),y=l(h),r[h.id]=y,h.addEventListener("dispose",x));const w=m.program;i.updateUBOMapping(h,w);const _=e.render.frame;s[h.id]!==_&&(u(h),s[h.id]=_)}function l(h){const m=t.createBuffer(),y=h.__size,w=h.usage;return t.bindBuffer(t.UNIFORM_BUFFER,m),t.bufferData(t.UNIFORM_BUFFER,y,w),t.bindBuffer(t.UNIFORM_BUFFER,null),m}function u(h){const m=r[h.id],y=h.uniforms,w=h.__cache;t.bindBuffer(t.UNIFORM_BUFFER,m);for(let _=0,f=y.length;_<f;_++){const M=y[_];if(Array.isArray(M))for(let T=0,C=M.length;T<C;T++)d(M[T],_,T,w);else d(M,_,0,w)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(h,m,y,w){if(p(h,m,y,w)===!0){const _=h.__offset,f=h.value;if(Array.isArray(f)){let M=0;for(let T=0;T<f.length;T++){const C=f[T],P=E(C,!0);g(C,h.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,h.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,_,h.__data)}}function g(h,m,y){typeof h=="number"||typeof h=="boolean"?m[y]=h:h.isMatrix3?(m[y]=h.elements[0],m[y+1]=h.elements[1],m[y+2]=h.elements[2],m[y+3]=0,m[y+4]=h.elements[3],m[y+5]=h.elements[4],m[y+6]=h.elements[5],m[y+7]=0,m[y+8]=h.elements[6],m[y+9]=h.elements[7],m[y+10]=h.elements[8],m[y+11]=0):ArrayBuffer.isView(h)?m.set(h.subarray(0,m.length-y),y):h.toArray(m,y)}function p(h,m,y,w){const _=h.value,f=m+"_"+y;if(Array.isArray(_)){w[f]===void 0&&(w[f]=[]);const M=w[f];let T=!1;for(let C=0;C<_.length;C++)v(_[C],M,C)===!0&&(T=!0);return T}return v(_,w,f)}function v(h,m,y){if(m[y]===void 0)return typeof h=="number"||typeof h=="boolean"?m[y]=h:ArrayBuffer.isView(h)?m[y]=h.slice():m[y]=h.clone(),!0;{const w=m[y];if(typeof h=="number"||typeof h=="boolean"){if(w!==h)return m[y]=h,!0}else{if(ArrayBuffer.isView(h))return!0;if(w.equals(h)===!1)return w.copy(h),!0}}return!1}function S(h){const m=h.uniforms;let y=0;const w=16;for(let f=0,M=m.length;f<M;f++){const T=Array.isArray(m[f])?m[f]:[m[f]];for(let C=0,P=T.length;C<P;C++){const b=T[C],N=Array.isArray(b.value)?b.value:[b.value],L=Array.isArray(m[f])||Array.isArray(b.value);let U=y;for(let z=0,H=N.length;z<H;z++){const B=N[z],Y=E(B,L),Q=y%w,pe=Q%Y.boundary,Le=Q+pe;y+=pe,Le!==0&&w-Le<Y.storage&&(y+=w-Le),z===0&&(U=y),y+=Y.storage}const G=b.type==="int"?Int32Array:b.type==="uint"?Uint32Array:Float32Array;b.__data=new G((y-U)/Float32Array.BYTES_PER_ELEMENT),b.__offset=U}}const _=y%w;return _>0&&(y+=w-_),h.__size=y,h.__cache={},this}function E(h,m){const y={boundary:0,storage:0};return typeof h=="number"||typeof h=="boolean"?(y.boundary=4,y.storage=4):h.isVector2?(y.boundary=8,y.storage=8):h.isVector3||h.isColor?(y.boundary=16,y.storage=12):h.isVector4?(y.boundary=16,y.storage=16):h.isMatrix3?(y.boundary=16,y.storage=48):h.isMatrix4?(y.boundary=16,y.storage=64):h.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(h)?(y.boundary=16,y.storage=h.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",h),m===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function x(h){const m=h.target;m.removeEventListener("dispose",x),t.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}function c(){for(const h in r)t.deleteBuffer(r[h]);r={},s={}}return{bind:o,update:a,dispose:c}}const jA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ai=null;function eR(){return Ai===null&&(Ai=new V_(jA,16,16,hs,Ui),Ai.name="DFG_LUT",Ai.minFilter=Nn,Ai.magFilter=Nn,Ai.wrapS=Zi,Ai.wrapT=Zi,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}class tR{constructor(e={}){const{canvas:n=MM(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:p=!1,outputBufferType:v=Xn}=e;this.isWebGLRenderer=!0;let S;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=i.getContextAttributes().alpha}else S=o;const E=v,x=new Set([hp,dp,fp]),c=new Set([Xn,Ni,ba,po,lp,up]),h=new Uint32Array(4),m=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]};let w=null,_=null;const f=[],M=[];let T=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,b=null,N=null,L=null,U=null;this._outputColorSpace=Hn;let G=0,z=0,H=null,B=-1,Y=null;const Q=new kt,pe=new kt;let Le=null;const te=new He(0);let he=0,Ee=n.width,Me=n.height,ve=1,Be=null,ft=null;const ke=new kt(0,0,Ee,Me),et=new kt(0,0,Ee,Me);let We=!1;const Fe=new Ia,Et=new mp;let pt=!1,Je=!1;const ot=new _t,Ht=new X,Ge=new kt,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ct=!1;function wt(){return H===null?ve:1}let W=i;function Qe(R,V){return n.getContext(R,V)}let je,it,Se,rt,Ce,Ve,D,A,K,fe,ae,me,ye,re,se,ge,F,oe,ne,O,$,j,ue;try{const R={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${sp}`),n.addEventListener("webglcontextlost",ie,!1),n.addEventListener("webglcontextrestored",ce,!1),n.addEventListener("webglcontextcreationerror",I,!1),W===null){const V="webgl2";if(W=Qe(V,R),W===null)throw Qe(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}de()}catch(R){throw n.removeEventListener("webglcontextlost",ie,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",I,!1),gt("WebGLRenderer: "+R.message),R}function de(){je=new rT(W),je.init(),$=new XA(W,je),it=new qw(W,je,e,$),Se=new VA(W,je),it.reversedDepthBuffer&&p&&Se.buffers.depth.setReversed(!0),N=W.createFramebuffer(),L=W.createFramebuffer(),U=W.createFramebuffer(),rt=new aT(W),Ce=new bA,Ve=new WA(W,je,Se,Ce,it,$,rt),D=new iT(C),A=new u1(W),j=new Xw(W,A),K=new sT(W,A,rt,j),fe=new uT(W,K,A,j,rt),oe=new lT(W,it,Ve),se=new $w(Ce),ae=new CA(C,D,je,it,j,se),me=new JA(C,Ce),ye=new LA,re=new OA(je),F=new Ww(C,D,Se,fe,S,l),ge=new HA(C,fe,it),ue=new QA(W,rt,it,Se),ne=new Yw(W,je,rt),O=new oT(W,je,rt),rt.programs=ae.programs,C.capabilities=it,C.extensions=je,C.properties=Ce,C.renderLists=ye,C.shadowMap=ge,C.state=Se,C.info=rt}E!==Xn&&(T=new fT(E,n.width,n.height,a,r,s));const k=new KA(C,W);this.xr=k,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const R=je.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=je.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(R){R!==void 0&&(ve=R,this.setSize(Ee,Me,!1))},this.getSize=function(R){return R.set(Ee,Me)},this.setSize=function(R,V,ee=!0){if(k.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=R,Me=V,n.width=Math.floor(R*ve),n.height=Math.floor(V*ve),ee===!0&&(n.style.width=R+"px",n.style.height=V+"px"),T!==null&&T.setSize(n.width,n.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(Ee*ve,Me*ve).floor()},this.setDrawingBufferSize=function(R,V,ee){Ee=R,Me=V,ve=ee,n.width=Math.floor(R*ee),n.height=Math.floor(V*ee),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(E===Xn){gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}T.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(Q)},this.getViewport=function(R){return R.copy(ke)},this.setViewport=function(R,V,ee,Z){R.isVector4?ke.set(R.x,R.y,R.z,R.w):ke.set(R,V,ee,Z),Se.viewport(Q.copy(ke).multiplyScalar(wt()).round())},this.getScissor=function(R){return R.copy(et)},this.setScissor=function(R,V,ee,Z){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,V,ee,Z),Se.scissor(pe.copy(et).multiplyScalar(wt()).round())},this.getScissorTest=function(){return We},this.setScissorTest=function(R){Se.setScissorTest(We=R)},this.setOpaqueSort=function(R){Be=R},this.setTransparentSort=function(R){ft=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,ee=!0){let Z=0;if(R){let J=!1;if(H!==null){const Te=H.texture.format;J=x.has(Te)}if(J){const Te=H.texture.type,De=c.has(Te),we=F.getClearColor(),be=F.getClearAlpha(),ze=we.r,Ze=we.g,at=we.b;De?(h[0]=ze,h[1]=Ze,h[2]=at,h[3]=be,W.clearBufferuiv(W.COLOR,0,h)):(m[0]=ze,m[1]=Ze,m[2]=at,m[3]=be,W.clearBufferiv(W.COLOR,0,m))}else Z|=W.COLOR_BUFFER_BIT}V&&(Z|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ee&&(Z|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&W.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),b=R},this.dispose=function(){n.removeEventListener("webglcontextlost",ie,!1),n.removeEventListener("webglcontextrestored",ce,!1),n.removeEventListener("webglcontextcreationerror",I,!1),F.dispose(),ye.dispose(),re.dispose(),Ve.dispose(),Ce.dispose(),D.dispose(),fe.dispose(),K.dispose(),j.dispose(),ue.dispose(),ae.dispose(),k.dispose(),k.removeEventListener("sessionstart",yt),k.removeEventListener("sessionend",At),xt.stop()};function ie(R){R.preventDefault(),Ou("WebGLRenderer: Context Lost."),P=!0}function ce(){Ou("WebGLRenderer: Context Restored."),P=!1;const R=rt.autoReset,V=ge.enabled,ee=ge.autoUpdate,Z=ge.needsUpdate,J=ge.type;de(),rt.autoReset=R,ge.enabled=V,ge.autoUpdate=ee,ge.needsUpdate=Z,ge.type=J}function I(R){gt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function q(R){const V=R.target;V.removeEventListener("dispose",q),le(V)}function le(R){_e(R),Ce.remove(R)}function _e(R){const V=Ce.get(R).programs;V!==void 0&&(V.forEach(function(ee){ae.releaseProgram(ee)}),R.isShaderMaterial&&ae.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,ee,Z,J,Te){V===null&&(V=Tt);const De=J.isMesh&&J.matrixWorld.determinantAffine()<0,we=Ga(R,V,ee,Z,J);Se.setMaterial(Z,De);let be=ee.index,ze=1;if(Z.wireframe===!0){if(be=K.getWireframeAttribute(ee),be===void 0)return;ze=2}const Ze=ee.drawRange,at=ee.attributes.position;let Ne=Ze.start*ze,lt=(Ze.start+Ze.count)*ze;Te!==null&&(Ne=Math.max(Ne,Te.start*ze),lt=Math.min(lt,(Te.start+Te.count)*ze)),be!==null?(Ne=Math.max(Ne,0),lt=Math.min(lt,be.count)):at!=null&&(Ne=Math.max(Ne,0),lt=Math.min(lt,at.count));const Xt=lt-Ne;if(Xt<0||Xt===1/0)return;j.setup(J,Z,we,ee,be);let bt,Rt=ne;if(be!==null&&(bt=A.get(be),Rt=O,Rt.setIndex(bt)),J.isMesh)Z.wireframe===!0?(Se.setLineWidth(Z.wireframeLinewidth*wt()),Rt.setMode(W.LINES)):Rt.setMode(W.TRIANGLES);else if(J.isLine){let dn=Z.linewidth;dn===void 0&&(dn=1),Se.setLineWidth(dn*wt()),J.isLineSegments?Rt.setMode(W.LINES):J.isLineLoop?Rt.setMode(W.LINE_LOOP):Rt.setMode(W.LINE_STRIP)}else J.isPoints?Rt.setMode(W.POINTS):J.isSprite&&Rt.setMode(W.TRIANGLES);if(J.isBatchedMesh)if(je.get("WEBGL_multi_draw"))Rt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const dn=J._multiDrawStarts,Ue=J._multiDrawCounts,En=J._multiDrawCount,vt=be?A.get(be).bytesPerElement:1,Wr=Ce.get(Z).currentProgram.getUniforms();for(let hn=0;hn<En;hn++)Wr.setValue(W,"_gl_DrawID",hn),Rt.render(dn[hn]/vt,Ue[hn])}else if(J.isInstancedMesh)Rt.renderInstances(Ne,Xt,J.count);else if(ee.isInstancedBufferGeometry){const dn=ee._maxInstanceCount!==void 0?ee._maxInstanceCount:1/0,Ue=Math.min(ee.instanceCount,dn);Rt.renderInstances(Ne,Xt,Ue)}else Rt.render(Ne,Xt)};function Pe(R,V,ee,Z){b!==null&&R.isNodeMaterial&&b.setObject(Z,R),pt===!0&&se.setState(R,ee,!1),R.transparent===!0&&R.side===Wn&&R.forceSinglePass===!1?(R.side=bn,R.needsUpdate=!0,Qn(R,V,Z),R.side=ds,R.needsUpdate=!0,Qn(R,V,Z),R.side=Wn):Qn(R,V,Z)}this.compile=function(R,V,ee=null){ee===null&&(ee=R),b!==null&&b.renderStart(R,V,ee),_=re.get(ee),_.init(V),M.push(_),ee.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),R!==ee&&R.traverseVisible(function(J){J.isLight&&J.layers.test(V.layers)&&(_.pushLight(J),J.castShadow&&_.pushShadow(J))}),_.setupLights(),b!==null&&b.updateLights(_.state.lightsArray),Je=this.localClippingEnabled,pt=se.init(this.clippingPlanes,Je),pt===!0&&se.setGlobalState(this.clippingPlanes,V),b!==null&&ge.render(_.state.shadowsArray,ee,V);const Z=new Set;return R.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const Te=J.material;if(Te)if(Array.isArray(Te))for(let De=0;De<Te.length;De++){const we=Te[De];Pe(we,ee,V,J),Z.add(we)}else Pe(Te,ee,V,J),Z.add(Te)}),_=M.pop(),b!==null&&b.renderEnd(),Z},this.compileAsync=function(R,V,ee=null){const Z=this.compile(R,V,ee);return new Promise(J=>{function Te(){if(Z.forEach(function(De){const be=Ce.get(De).currentProgram;(be===void 0||be.isReady())&&Z.delete(De)}),Z.size===0){J(R);return}setTimeout(Te,10)}je.get("KHR_parallel_shader_compile")!==null?Te():setTimeout(Te,10)})};let Ye=null;function Xe(R){Ye&&Ye(R)}function yt(){xt.stop()}function At(){xt.start()}const xt=new j_;xt.setAnimationLoop(Xe),typeof self<"u"&&xt.setContext(self),this.setAnimationLoop=function(R){Ye=R,k.setAnimationLoop(R),R===null?xt.stop():xt.start()},k.addEventListener("sessionstart",yt),k.addEventListener("sessionend",At),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;b!==null&&b.renderStart(R,V);const ee=k.enabled===!0&&k.isPresenting===!0,Z=T!==null&&(H===null||ee)&&T.begin(C,H);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(k.cameraAutoUpdate===!0&&k.updateCamera(V),V=k.getCamera()),R.isScene===!0&&R.onBeforeRender(C,R,V,H),_=re.get(R,M.length),_.init(V),_.state.textureUnits=Ve.getTextureUnits(),M.push(_),ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Et.setFromArrayCamera(V):Fe.setFromProjectionMatrix(ot,xi,V.reversedDepth),Je=this.localClippingEnabled,pt=se.init(this.clippingPlanes,Je),w=ye.get(R,f.length),w.init(),f.push(w),this.info.render.frame++,k.enabled===!0&&k.isPresenting===!0){const De=C.xr.getDepthSensingMesh();De!==null&&Ut(De,V,-1/0,C.sortObjects)}Ut(R,V,0,C.sortObjects),w.finish(),b!==null&&b.updateLights(_.state.lightsArray),C.sortObjects===!0&&w.sort(Be,ft),Ct=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,Ct&&F.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),pt===!0&&se.beginShadows();const J=_.state.shadowsArray;if(ge.render(J,R,V),pt===!0&&se.endShadows(),(Z&&T.hasRenderPass())===!1){const De=w.opaque,we=w.transmissive;if(_.setupLights(),V.isArrayCamera){const be=V.cameras;if(we.length>0)for(let ze=0,Ze=be.length;ze<Ze;ze++){const at=be[ze];za(De,we,R,at)}Ct&&F.render(R);for(let ze=0,Ze=be.length;ze<Ze;ze++){const at=be[ze];li(w,R,at,at.viewport)}}else we.length>0&&za(De,we,R,V),Ct&&F.render(R),li(w,R,V)}H!==null&&z===0&&(Ve.updateMultisampleRenderTarget(H),Ve.updateRenderTargetMipmap(H)),Z&&T.end(C),R.isScene===!0&&R.onAfterRender(C,R,V),j.resetDefaultState(),B=-1,Y=null,M.pop(),M.length>0?(_=M[M.length-1],Ve.setTextureUnits(_.state.textureUnits),pt===!0&&se.setGlobalState(C.clippingPlanes,_.state.camera)):_=null,f.pop(),f.length>0?w=f[f.length-1]:w=null,b!==null&&b.renderEnd()};function Ut(R,V,ee,Z){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)ee=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)_.pushLight(R),R.castShadow&&_.pushShadow(R);else if(R.isSprite){const De=V.isArrayCamera?Et:Fe;if(!R.frustumCulled||R.intersectsFrustum(De)){Z&&Ge.setFromMatrixPosition(R.matrixWorld).applyMatrix4(ot);const we=fe.update(R),be=R.material;be.visible&&w.push(R,we,be,ee,Ge.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){const De=V.isArrayCamera?Et:Fe;if(!R.frustumCulled||R.intersectsFrustum(De)){const we=fe.update(R),be=R.material;if(Z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Ge.copy(R.boundingSphere.center)):(we.boundingSphere===null&&we.computeBoundingSphere(),Ge.copy(we.boundingSphere.center)),Ge.applyMatrix4(R.matrixWorld).applyMatrix4(ot)),Array.isArray(be)){const ze=we.groups;for(let Ze=0,at=ze.length;Ze<at;Ze++){const Ne=ze[Ze],lt=be[Ne.materialIndex];lt&&lt.visible&&w.push(R,we,lt,ee,Ge.z,Ne,V)}}else be.visible&&w.push(R,we,be,ee,Ge.z,null,V)}}}const Te=R.children;for(let De=0,we=Te.length;De<we;De++)Ut(Te[De],V,ee,Z)}function li(R,V,ee,Z){const{opaque:J,transmissive:Te,transparent:De}=R;_.setupLightsView(ee),pt===!0&&se.setGlobalState(C.clippingPlanes,ee),Z&&Se.viewport(Q.copy(Z)),J.length>0&&or(J,V,ee),Te.length>0&&or(Te,V,ee),De.length>0&&or(De,V,ee),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function za(R,V,ee,Z){if((ee.isScene===!0?ee.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[Z.id]===void 0){const Ne=je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[Z.id]=new Di(1,1,{generateMipmaps:!0,type:Ne?Ui:Xn,minFilter:Er,samples:Math.max(4,it.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ut.workingColorSpace})}const Te=_.state.transmissionRenderTarget[Z.id],De=Z.viewport||Q;Te.setSize(De.z*C.transmissionResolutionScale,De.w*C.transmissionResolutionScale);const we=C.getRenderTarget(),be=C.getActiveCubeFace(),ze=C.getActiveMipmapLevel();C.setRenderTarget(Te),C.getClearColor(te),he=C.getClearAlpha(),he<1&&C.setClearColor(16777215,.5),C.clear(),Ct&&F.render(ee);const Ze=C.toneMapping;C.toneMapping=Qi;const at=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),_.setupLightsView(Z),pt===!0&&se.setGlobalState(C.clippingPlanes,Z),or(R,ee,Z),Ve.updateMultisampleRenderTarget(Te),Ve.updateRenderTargetMipmap(Te),je.has("WEBGL_multisampled_render_to_texture")===!1){let Ne=!1;for(let lt=0,Xt=V.length;lt<Xt;lt++){const bt=V[lt],{object:Rt,geometry:dn,material:Ue,group:En}=bt;if(Ue.side===Wn&&Rt.layers.test(Z.layers)){const vt=Ue.side;Ue.side=bn,Ue.needsUpdate=!0,wo(Rt,ee,Z,dn,Ue,En),Ue.side=vt,Ue.needsUpdate=!0,Ne=!0}}Ne===!0&&(Ve.updateMultisampleRenderTarget(Te),Ve.updateRenderTargetMipmap(Te))}C.setRenderTarget(we,be,ze),C.setClearColor(te,he),at!==void 0&&(Z.viewport=at),C.toneMapping=Ze}function or(R,V,ee){const Z=V.isScene===!0?V.overrideMaterial:null;for(let J=0,Te=R.length;J<Te;J++){const De=R[J],{object:we,geometry:be,group:ze}=De;let Ze=De.material;Ze.allowOverride===!0&&Z!==null&&(Ze=Z),we.layers.test(ee.layers)&&wo(we,V,ee,be,Ze,ze)}}function wo(R,V,ee,Z,J,Te){b!==null&&J.isNodeMaterial&&b.setObject(R,J),R.onBeforeRender(C,V,ee,Z,J,Te),R.modelViewMatrix.multiplyMatrices(ee.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),J.onBeforeRender(C,V,ee,Z,R,Te),J.transparent===!0&&J.side===Wn&&J.forceSinglePass===!1?(J.side=bn,J.needsUpdate=!0,C.renderBufferDirect(ee,V,Z,J,R,Te),J.side=ds,J.needsUpdate=!0,C.renderBufferDirect(ee,V,Z,J,R,Te),J.side=Wn):C.renderBufferDirect(ee,V,Z,J,R,Te),R.onAfterRender(C,V,ee,Z,J,Te)}function Oi(R){let V=0;for(const ee of R)ee.texture!==null&&V++;return V}function Qn(R,V,ee){V.isScene!==!0&&(V=Tt);const Z=Ce.get(R),J=_.state.lights,Te=_.state.shadowsArray,De=J.state.version,we=ae.getParameters(R,J.state,Te,V,ee,_.state.lightProbeGridArray),be=ae.getProgramCacheKey(we);let ze=Z.programs;Z.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Z.fog=V.fog;const Ze=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Z.envMap=D.get(R.envMap||Z.environment,Ze),Z.envMapRotation=Z.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,ze===void 0&&(R.addEventListener("dispose",q),ze=new Map,Z.programs=ze,Z.programVariants=new Map);let at=ze.get(be);if(at!==void 0){if(Z.currentProgram===at&&Z.lightsStateVersion===De)return ar(R,we),at}else we.uniforms=ae.getUniforms(R),b!==null&&R.isNodeMaterial&&b.build(R,ee,we),R.onBeforeCompile(we,C),at=ae.acquireProgram(we,be),ze.set(be,at),Z.uniforms=we.uniforms;const Ne=Z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ne.clippingPlanes=se.uniform),ar(R,we),Z.needsLights=mt(R),Z.lightsStateVersion=De,Z.needsLights&&(Ne.ambientLightColor.value=J.state.ambient,Ne.lightProbe.value=J.state.probe,Ne.sunLights.value=J.state.sun,Ne.sunLightShadows.value=J.state.sunShadow,Ne.directionalLights.value=J.state.directional,Ne.directionalLightShadows.value=J.state.directionalShadow,Ne.spotLights.value=J.state.spot,Ne.spotLightShadows.value=J.state.spotShadow,Ne.rectAreaLights.value=J.state.rectArea,Ne.ltc_1.value=J.state.rectAreaLTC1,Ne.ltc_2.value=J.state.rectAreaLTC2,Ne.pointLights.value=J.state.point,Ne.pointLightShadows.value=J.state.pointShadow,Ne.hemisphereLights.value=J.state.hemi,Ne.sunShadowMatrix.value=J.state.sunShadowMatrix,Ne.sunShadowCascade.value=J.state.sunShadowCascade,Ne.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Ne.spotLightMatrix.value=J.state.spotLightMatrix,Ne.spotLightMap.value=J.state.spotLightMap,Ne.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Oi(_.state.lightProbeGridArray),Z.currentProgram=at,Z.uniformsList=null,at}function Ba(R,V,ee,Z,J){const Te=Ce.get(R),De=Te.currentProgram.id+","+Z+","+J;let we=Te.programVariants.get(De);return we===void 0?(we=Qn(R,V,ee),Te.programVariants.set(De,we)):(Te.currentProgram=we,Te.uniformsList=null,Te.outputColorSpace=Z,Te.toneMapping=J),we}function Vr(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=ou.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function ar(R,V){const ee=Ce.get(R);ee.outputColorSpace=V.outputColorSpace,ee.batching=V.batching,ee.batchingColor=V.batchingColor,ee.instancing=V.instancing,ee.instancingColor=V.instancingColor,ee.instancingMorph=V.instancingMorph,ee.skinning=V.skinning,ee.morphTargets=V.morphTargets,ee.morphNormals=V.morphNormals,ee.morphColors=V.morphColors,ee.morphTargetsCount=V.morphTargetsCount,ee.numClippingPlanes=V.numClippingPlanes,ee.numIntersection=V.numClipIntersection,ee.vertexAlphas=V.vertexAlphas,ee.vertexTangents=V.vertexTangents,ee.toneMapping=V.toneMapping}function Ga(R,V,ee,Z,J){V.isScene!==!0&&(V=Tt),Ve.resetTextureUnits();const Te=V.fog,De=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?V.environment:null,we=H===null?C.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ut.workingColorSpace,be=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,ze=D.get(Z.envMap||De,be),Ze=Z.vertexColors===!0&&!!ee.attributes.color&&ee.attributes.color.itemSize===4,at=!!ee.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!ee.morphAttributes.position,lt=!!ee.morphAttributes.normal,Xt=!!ee.morphAttributes.color;let bt=Qi;Z.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(bt=C.toneMapping);const Rt=ee.morphAttributes.position||ee.morphAttributes.normal||ee.morphAttributes.color,dn=Rt!==void 0?Rt.length:0,Ue=Ce.get(Z),En=_.state.lights;if(pt===!0&&(Je===!0||R!==Y)){const Ft=R===Y&&Z.id===B;se.setState(Z,R,Ft)}let vt=!1,Wr=!1;Z.version===Ue.__version?Ue.needsLights&&Ue.lightsStateVersion!==En.state.version||J.isBatchedMesh&&Ue.batching===!1||!J.isBatchedMesh&&Ue.batching===!0||J.isBatchedMesh&&Ue.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Ue.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Ue.instancing===!1||!J.isInstancedMesh&&Ue.instancing===!0||J.isSkinnedMesh&&Ue.skinning===!1||!J.isSkinnedMesh&&Ue.skinning===!0||J.isInstancedMesh&&Ue.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Ue.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Ue.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Ue.instancingMorph===!1&&J.morphTexture!==null||Ue.envMap!==ze||Z.fog===!0&&Ue.fog!==Te||Ue.numClippingPlanes!==void 0&&(Ue.numClippingPlanes!==se.numPlanes||Ue.numIntersection!==se.numIntersection)||Ue.vertexAlphas!==Ze||Ue.vertexTangents!==at||Ue.morphTargets!==Ne||Ue.morphNormals!==lt||Ue.morphColors!==Xt||Ue.morphTargetsCount!==dn||Ue.numLightProbeGrids!==Oi(_.state.lightProbeGridArray)?vt=!0:(Ue.outputColorSpace!==we||Ue.toneMapping!==bt)&&(Wr=!0):(vt=!0,Ue.__version=Z.version);let hn=Ue.currentProgram;(vt===!0||Wr===!0)&&(hn=Wr===!0?Ba(Z,V,J,we,bt):Qn(Z,V,J),b&&Z.isNodeMaterial&&b.onUpdateProgram(Z,hn,Ue));let Ha=!1,lr=!1,Xr=!1;const dt=hn.getUniforms(),on=Ue.uniforms;if(Se.useProgram(hn.program)&&(Ha=!0,lr=!0,Xr=!0),Z.id!==B&&(B=Z.id,lr=!0),Ha||Y!==R){Se.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),dt.setValue(W,"projectionMatrix",R.projectionMatrix),dt.setValue(W,"viewMatrix",R.matrixWorldInverse);const en=dt.map.cameraPosition;en!==void 0&&en.setValue(W,Ht.setFromMatrixPosition(R.matrixWorld)),it.logarithmicDepthBuffer&&dt.setValue(W,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&dt.setValue(W,"isOrthographic",R.isOrthographicCamera===!0),Y!==R&&(Y=R,lr=!0,Xr=!0)}if(Ue.needsLights&&(En.state.sunShadowMap.length>0&&dt.setValue(W,"sunShadowMap",En.state.sunShadowMap,Ve),En.state.directionalShadowMap.length>0&&dt.setValue(W,"directionalShadowMap",En.state.directionalShadowMap,Ve),En.state.spotShadowMap.length>0&&dt.setValue(W,"spotShadowMap",En.state.spotShadowMap,Ve),En.state.pointShadowMap.length>0&&dt.setValue(W,"pointShadowMap",En.state.pointShadowMap,Ve)),J.isSkinnedMesh){dt.setOptional(W,J,"bindMatrix"),dt.setOptional(W,J,"bindMatrixInverse");const Ft=J.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),dt.setValue(W,"boneTexture",Ft.boneTexture,Ve))}J.isBatchedMesh&&(dt.setOptional(W,J,"batchingTexture"),dt.setValue(W,"batchingTexture",J._matricesTexture,Ve),dt.setOptional(W,J,"batchingIdTexture"),dt.setValue(W,"batchingIdTexture",J._indirectTexture,Ve),dt.setOptional(W,J,"batchingColorTexture"),J._colorsTexture!==null&&dt.setValue(W,"batchingColorTexture",J._colorsTexture,Ve));const ui=ee.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&oe.update(J,ee,hn),(lr||Ue.receiveShadow!==J.receiveShadow)&&(Ue.receiveShadow=J.receiveShadow,dt.setValue(W,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&V.environment!==null&&(on.envMapIntensity.value=V.environmentIntensity),on.dfgLUT!==void 0&&(on.dfgLUT.value=eR()),lr){if(dt.setValue(W,"toneMappingExposure",C.toneMappingExposure),Ue.needsLights&&cc(on,Xr),Te&&Z.fog===!0&&me.refreshFogUniforms(on,Te),me.refreshMaterialUniforms(on,Z,ve,Me,_.state.transmissionRenderTarget[R.id]),Ue.needsLights&&Ue.numLightProbeGrids>0){const Ft=y;let en=0;for(const ki of _.state.lightProbeGridArray)ki.texture!==null&&(Ft.textures[en]=ki.texture,Ft.min[en]=ki.boundingBox.min,Ft.max[en]=ki.boundingBox.max,Ft.resolution[en]=ki.resolution,en++);for(const ki in Ft)Ft[ki].length=en;on.probesSH.value=Ft.textures,on.probesMin.value=Ft.min,on.probesMax.value=Ft.max,on.probesResolution.value=Ft.resolution}ou.upload(W,Vr(Ue),on,Ve)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(ou.upload(W,Vr(Ue),on,Ve),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&dt.setValue(W,"center",J.center),dt.setValue(W,"modelViewMatrix",J.modelViewMatrix),dt.setValue(W,"normalMatrix",J.normalMatrix),dt.setValue(W,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){const Ft=Z.uniformsGroups;for(let en=0,ki=Ft.length;en<ki;en++){const Ap=Ft[en];ue.update(Ap,hn),ue.bind(Ap,hn)}}return hn}function cc(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function mt(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(R,V,ee){const Z=Ce.get(R);Z.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ce.get(R.texture).__webglTexture=V,Ce.get(R.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:ee,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){const ee=Ce.get(R);ee.__webglFramebuffer=V,ee.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,ee=0){H=R,G=V,z=ee;let Z=null,J=!1,Te=!1;if(R){const we=Ce.get(R);if(we.__useDefaultFramebuffer!==void 0){Se.bindFramebuffer(W.FRAMEBUFFER,we.__webglFramebuffer),Q.copy(R.viewport),pe.copy(R.scissor),Le=R.scissorTest,Se.viewport(Q),Se.scissor(pe),Se.setScissorTest(Le),B=-1;return}else if(we.__webglFramebuffer===void 0)Ve.setupRenderTarget(R);else if(we.__hasExternalTextures)Ve.rebindTextures(R,Ce.get(R.texture).__webglTexture,Ce.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ze=R.depthTexture;if(we.__boundDepthTexture!==Ze){if(Ze!==null&&Ce.has(Ze)&&(R.width!==Ze.image.width||R.height!==Ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(R)}}const be=R.texture;(be.isData3DTexture||be.isDataArrayTexture||be.isCompressedArrayTexture)&&(Te=!0);const ze=Ce.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ze[V])?Z=ze[V][ee]:Z=ze[V],J=!0):R.samples>0&&Ve.useMultisampledRTT(R)===!1?Z=Ce.get(R).__webglMultisampledFramebuffer:Array.isArray(ze)?Z=ze[ee]:Z=ze,Q.copy(R.viewport),pe.copy(R.scissor),Le=R.scissorTest}else Q.copy(ke).multiplyScalar(ve).floor(),pe.copy(et).multiplyScalar(ve).floor(),Le=We;if(ee!==0&&(Z=N),Se.bindFramebuffer(W.FRAMEBUFFER,Z)&&Se.drawBuffers(R,Z),Se.viewport(Q),Se.scissor(pe),Se.setScissorTest(Le),J){const we=Ce.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+V,we.__webglTexture,ee)}else if(Te){const we=V;for(let be=0;be<R.textures.length;be++){const ze=Ce.get(R.textures[be]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+be,ze.__webglTexture,ee,we)}}else if(R!==null&&ee!==0){const we=Ce.get(R.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,we.__webglTexture,ee)}B=-1};function fn(R){const V=Ce.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=it.textureFormatReadable(R.format),V.__typeReadable=it.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,ee,Z,J,Te,De,we=0){if(!(R&&R.isWebGLRenderTarget)){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(be=be[De],Array.isArray(be)&&(be=be[0])),be){Se.bindFramebuffer(W.FRAMEBUFFER,be);try{const ze=R.textures[we],Ze=ze.format,at=ze.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);const Ne=fn(ze);if(Ne.__formatReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ne.__typeReadable===!1){gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Z&&ee>=0&&ee<=R.height-J&&W.readPixels(V,ee,Z,J,$.convert(Ze),$.convert(at),Te)}finally{const ze=H!==null?Ce.get(H).__webglFramebuffer:null;Se.bindFramebuffer(W.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(R,V,ee,Z,J,Te,De,we=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Ce.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&De!==void 0&&(be=be[De],Array.isArray(be)&&(be=be[0])),be)if(V>=0&&V<=R.width-Z&&ee>=0&&ee<=R.height-J){Se.bindFramebuffer(W.FRAMEBUFFER,be);const ze=R.textures[we],Ze=ze.format,at=ze.type;R.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+we);const Ne=fn(ze);if(Ne.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ne.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const lt=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,lt),W.bufferData(W.PIXEL_PACK_BUFFER,Te.byteLength,W.STREAM_READ),W.readPixels(V,ee,Z,J,$.convert(Ze),$.convert(at),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const Xt=H!==null?Ce.get(H).__webglFramebuffer:null;Se.bindFramebuffer(W.FRAMEBUFFER,Xt);const bt=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await EM(W,bt,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,lt),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Te),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(lt),W.deleteSync(bt),Te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,ee=0){const Z=Math.pow(2,-ee),J=Math.floor(R.image.width*Z),Te=Math.floor(R.image.height*Z),De=V!==null?V.x:0,we=V!==null?V.y:0;Ve.setTexture2D(R,0),W.copyTexSubImage2D(W.TEXTURE_2D,ee,0,0,De,we,J,Te),Se.unbindTexture()},this.copyTextureToTexture=function(R,V,ee=null,Z=null,J=0,Te=0){let De,we,be,ze,Ze,at,Ne,lt,Xt;const bt=R.isCompressedTexture?R.mipmaps[Te]:R.image;if(ee!==null)De=ee.max.x-ee.min.x,we=ee.max.y-ee.min.y,be=ee.isBox3?ee.max.z-ee.min.z:1,ze=ee.min.x,Ze=ee.min.y,at=ee.isBox3?ee.min.z:0;else{const dt=Math.pow(2,-J);De=Math.floor(bt.width*dt),we=Math.floor(bt.height*dt),R.isDataArrayTexture?be=bt.depth:R.isData3DTexture?be=Math.floor(bt.depth*dt):be=1,ze=0,Ze=0,at=0}Z!==null?(Ne=Z.x,lt=Z.y,Xt=Z.z):(Ne=0,lt=0,Xt=0);const Rt=$.convert(V.format),dn=$.convert(V.type);let Ue;V.isData3DTexture?(Ve.setTexture3D(V,0),Ue=W.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ve.setTexture2DArray(V,0),Ue=W.TEXTURE_2D_ARRAY):(Ve.setTexture2D(V,0),Ue=W.TEXTURE_2D),Se.activeTexture(W.TEXTURE0),Se.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,V.flipY),Se.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Se.pixelStorei(W.UNPACK_ALIGNMENT,V.unpackAlignment);const En=Se.getParameter(W.UNPACK_ROW_LENGTH),vt=Se.getParameter(W.UNPACK_IMAGE_HEIGHT),Wr=Se.getParameter(W.UNPACK_SKIP_PIXELS),hn=Se.getParameter(W.UNPACK_SKIP_ROWS),Ha=Se.getParameter(W.UNPACK_SKIP_IMAGES);Se.pixelStorei(W.UNPACK_ROW_LENGTH,bt.width),Se.pixelStorei(W.UNPACK_IMAGE_HEIGHT,bt.height),Se.pixelStorei(W.UNPACK_SKIP_PIXELS,ze),Se.pixelStorei(W.UNPACK_SKIP_ROWS,Ze),Se.pixelStorei(W.UNPACK_SKIP_IMAGES,at);const lr=R.isDataArrayTexture||R.isData3DTexture,Xr=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){const dt=Ce.get(R),on=Ce.get(V),ui=Ce.get(dt.__renderTarget),Ft=Ce.get(on.__renderTarget);Se.bindFramebuffer(W.READ_FRAMEBUFFER,ui.__webglFramebuffer),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let en=0;en<be;en++)lr&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ce.get(R).__webglTexture,J,at+en),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ce.get(V).__webglTexture,Te,Xt+en)),W.blitFramebuffer(ze,Ze,ze+De,Ze+we,Ne,lt,Ne+De,lt+we,W.DEPTH_BUFFER_BIT,W.NEAREST);Se.bindFramebuffer(W.READ_FRAMEBUFFER,null),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(J!==0||R.isRenderTargetTexture||Ce.has(R)){const dt=Ce.get(R),on=Ce.get(V);Se.bindFramebuffer(W.READ_FRAMEBUFFER,L),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,U);for(let ui=0;ui<be;ui++)lr?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,dt.__webglTexture,J,at+ui):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,dt.__webglTexture,J),Xr?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,on.__webglTexture,Te,Xt+ui):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,on.__webglTexture,Te),J!==0?W.blitFramebuffer(ze,Ze,ze+De,Ze+we,Ne,lt,Ne+De,lt+we,W.COLOR_BUFFER_BIT,W.NEAREST):Xr?W.copyTexSubImage3D(Ue,Te,Ne,lt,Xt+ui,ze,Ze,De,we):W.copyTexSubImage2D(Ue,Te,Ne,lt,ze,Ze,De,we);Se.bindFramebuffer(W.READ_FRAMEBUFFER,null),Se.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else Xr?R.isDataTexture||R.isData3DTexture?W.texSubImage3D(Ue,Te,Ne,lt,Xt,De,we,be,Rt,dn,bt.data):V.isCompressedArrayTexture?W.compressedTexSubImage3D(Ue,Te,Ne,lt,Xt,De,we,be,Rt,bt.data):W.texSubImage3D(Ue,Te,Ne,lt,Xt,De,we,be,Rt,dn,bt):R.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Te,Ne,lt,De,we,Rt,dn,bt.data):R.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Te,Ne,lt,bt.width,bt.height,Rt,bt.data):W.texSubImage2D(W.TEXTURE_2D,Te,Ne,lt,De,we,Rt,dn,bt);Se.pixelStorei(W.UNPACK_ROW_LENGTH,En),Se.pixelStorei(W.UNPACK_IMAGE_HEIGHT,vt),Se.pixelStorei(W.UNPACK_SKIP_PIXELS,Wr),Se.pixelStorei(W.UNPACK_SKIP_ROWS,hn),Se.pixelStorei(W.UNPACK_SKIP_IMAGES,Ha),Te===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&W.generateMipmap(Ue),Se.unbindTexture()},this.initRenderTarget=function(R){Ce.get(R).__webglFramebuffer===void 0&&Ve.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?Ve.setTextureCube(R,0):R.isData3DTexture?Ve.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?Ve.setTexture2DArray(R,0):Ve.setTexture2D(R,0),Se.unbindTexture()},this.resetState=function(){G=0,z=0,H=null,Se.reset(),j.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=ut._getDrawingBufferColorSpace(e),n.unpackColorSpace=ut._getUnpackColorSpace()}}const nR=293.66,pf=[0,2,4,7,9,12,14,16,19,21],Wi=t=>nR*Math.pow(2,t/12);function iR(t){const{ctx:e,out:n}=t.audio,i=e.createGain();i.gain.value=.9,i.connect(n);const s=e.createBuffer(2,Math.floor(e.sampleRate*2.2),e.sampleRate);for(let b=0;b<2;b+=1){const N=s.getChannelData(b);for(let L=0;L<N.length;L+=1)N[L]=(Math.random()*2-1)*Math.pow(1-L/N.length,3)}const o=e.createConvolver();o.buffer=s;const a=e.createGain();a.gain.value=.35,o.connect(a).connect(i);const l=e.createBuffer(1,e.sampleRate*2,e.sampleRate),u=l.getChannelData(0);for(let b=0;b<u.length;b+=1)u[b]=Math.random()*2-1;const d=b=>{const N=e.createBufferSource();return N.buffer=l,N.loop=b,N},g=d(!0),p=e.createBiquadFilter();p.type="bandpass",p.frequency.value=900,p.Q.value=.7;const v=e.createGain();v.gain.value=.05,g.connect(p).connect(v).connect(i),g.start();const S=d(!0),E=e.createBiquadFilter();E.type="lowpass",E.frequency.value=400;const x=e.createGain();x.gain.value=.04,S.connect(E).connect(x).connect(i),S.start(0,.7);const c=(b,N,L,U,G)=>{b.gain.setValueAtTime(1e-4,N),b.gain.linearRampToValueAtTime(L,N+U),b.gain.exponentialRampToValueAtTime(1e-4,N+U+G)},h=(b,N,L,U,G,z,H,B)=>{const Y=e.createOscillator();Y.type=b,Y.frequency.setValueAtTime(N,H),z!==N&&Y.frequency.exponentialRampToValueAtTime(z,H+U+G);const Q=e.createGain();if(c(Q,H,L,U,G),Y.connect(Q),Q.connect(i),B>0){const pe=e.createGain();pe.gain.value=B,Q.connect(pe).connect(o)}Y.start(H),Y.stop(H+U+G+.05)},m=(b,N,L,U,G,z,H)=>{const B=d(!1),Y=e.createBiquadFilter();Y.type=b,Y.frequency.value=N,Y.Q.value=L;const Q=e.createGain();c(Q,H,U,G,z),B.connect(Y).connect(Q).connect(i),B.start(H,Math.random()*1.5),B.stop(H+G+z+.05)},y=(b,N,L)=>{h("triangle",b,L,.005,1.6,b,N,.6),h("sine",b*2,L*.35,.003,.4,b*2,N,.3)},w=b=>{const N=2400+Math.random()*1400,L=2+Math.floor(Math.random()*3);for(let U=0;U<L;U+=1)h("sine",N,.025,.01,.09,N*(1.2+Math.random()*.3),b+U*.13,.2)};let _=1,f=3,M=0,T=0,C=0,P=0;return{update(b,N,L,U){const G=e.currentTime;T+=b,x.gain.setTargetAtTime(.03+.03*(.5+.5*Math.sin(T*.23))+P*.16,G,.5),E.frequency.setTargetAtTime(400+P*900+Math.sin(T*1.7)*P*300,G,.3),p.frequency.setTargetAtTime(800+Math.sin(T*.7)*200,G,.3),_-=b,_<=0&&(_=.7+Math.random()*.5+(N<.2?.6:0),C=Math.max(0,Math.min(pf.length-1,C+Math.floor(Math.random()*5)-2)),Math.random()<.15+N*.6&&y(Wi(pf[C]-(L>.5?2:0)),G+.02,.05),Math.random()<.08+N*.25&&y(Wi(pf[Math.floor(Math.random()*4)]-12),G+.05,.045)),f-=b,f<=0&&(f=3+Math.random()*6+L*6,L<.9&&w(G+.02)),U>.2&&(M-=b*U,M<=0&&(M=.33,m("lowpass",500,.5,.025,.005,.07,G)))},gale(b){P=b},play(b){const N=e.currentTime+.01;switch(b){case"pick":h("sine",520,.12,.005,.12,880,N,.2);break;case"stone":h("sine",160,.2,.005,.2,90,N,.2),m("bandpass",2500,1,.04,.01,.3,N);break;case"plop":h("sine",700,.18,.004,.16,220,N,.4),m("bandpass",1500,2,.05,.005,.12,N+.03);break;case"hiss":m("highpass",3e3,.5,.12,.02,.9,N),h("sine",120,.2,.01,.25,70,N,.3);break;case"rake":m("bandpass",1800+Math.random()*600,1.5,.08,.04,.22,N);break;case"squeak":h("square",900,.03,.01,.08,1300,N,.3),h("square",1100,.025,.01,.08,1500,N+.12,.3);break;case"arrive":[0,4,7,12].forEach((L,U)=>y(Wi(L),N+U*.11,.08));break;case"nope":h("sine",300,.06,.01,.12,250,N,.1);break;case"shutter":m("highpass",2500,.7,.25,.002,.05,N),m("bandpass",1200,1,.18,.002,.08,N+.09);break;case"win":[0,4,7,9,12,16].forEach((L,U)=>y(Wi(L),N+U*.16,.09));break;case"lose":[7,4,2,0].forEach((L,U)=>y(Wi(L-12),N+U*.28,.08));break;case"step":m("lowpass",500,.5,.03,.005,.07,N);break;case"shoo":m("bandpass",1200,.8,.12,.01,.25,N),h("sawtooth",1400,.05,.01,.18,2200,N+.06,.3),h("sawtooth",1700,.04,.01,.16,2600,N+.26,.3);break;case"chatter":for(let L=0;L<4;L+=1)h("square",1100+Math.random()*500,.025,.005,.05,1500,N+L*.07,.2);break;case"stoke":m("lowpass",700,.6,.22,.05,.9,N),m("bandpass",3500,1.2,.05,.01,.5,N+.05),h("sine",90,.15,.05,.6,60,N,.2);break;case"chill":m("highpass",1800,.7,.2,.3,1.6,N),[12,9,7].forEach((L,U)=>h("sine",Wi(L),.05,.02,.9,Wi(L)*.98,N+U*.2,.7));break;case"warn":[9,7].forEach((L,U)=>y(Wi(L),N+U*.22,.08));break;case"lesson":[7,12].forEach((L,U)=>y(Wi(L),N+U*.09,.07));break}}}}function ps(t){let e=t>>>0;return()=>{e=e+1831565813>>>0;let n=e;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}}function Hr(t,e,n,i){const r=t.canvas2d(e,n),s=r.getContext("2d");s&&i(s,e,n);const o=new JM(r);return o.colorSpace=Hn,o.anisotropy=4,o}function Hu(t,e,n,i,r,s,o,a){const l=ps(a);for(let u=0;u<i;u+=1){t.fillStyle=r[Math.floor(l()*r.length)],t.globalAlpha=.25+l()*.5;const d=s+l()*(o-s),g=l()*e,p=l()*n;t.beginPath(),t.ellipse(g,p,d,d*(.5+l()*.6),l()*Math.PI,0,Math.PI*2),t.fill(),g<d&&(t.beginPath(),t.ellipse(g+e,p,d,d*.7,0,0,Math.PI*2),t.fill()),p<d&&(t.beginPath(),t.ellipse(g,p+n,d,d*.7,0,0,Math.PI*2),t.fill())}t.globalAlpha=1}function rR(t){const e=Hr(t,512,512,(n,i,r)=>{n.fillStyle="#c9cfa4",n.fillRect(0,0,i,r),Hu(n,i,r,1400,["#a9b77e","#dfe2bb","#b9c48c","#9aa874","#e6dcb0"],2,9,11);const s=ps(12);n.lineWidth=1.2;for(let o=0;o<2600;o+=1){const a=s()*i,l=s()*r;n.strokeStyle=s()<.5?"rgba(90,110,60,0.35)":"rgba(240,240,200,0.3)",n.beginPath(),n.moveTo(a,l),n.lineTo(a+(s()-.5)*3,l-3-s()*5),n.stroke()}});return e.wrapS=Ei,e.wrapT=Ei,e.repeat.set(26,26),e}function cx(t){const e=Hr(t,256,256,(n,i,r)=>{n.fillStyle="#8d8579",n.fillRect(0,0,i,r),Hu(n,i,r,700,["#6f685f","#a59d90","#7c7a70","#b4ab9b","#5f5a53"],1.5,7,21);const s=ps(22);n.strokeStyle="rgba(50,45,40,0.35)";for(let o=0;o<30;o+=1){n.lineWidth=.6+s()*1.4,n.beginPath();let a=s()*i,l=s()*r;n.moveTo(a,l);for(let u=0;u<5;u+=1)a+=(s()-.5)*30,l+=(s()-.5)*30,n.lineTo(a,l);n.stroke()}Hu(n,i,r,120,["#8fa36a","#a2b37a"],2,8,23)});return e.wrapS=Ei,e.wrapT=Ei,e}function fx(t){const e=Hr(t,128,256,(n,i,r)=>{n.fillStyle="#8a5f3c",n.fillRect(0,0,i,r);const s=ps(31);for(let o=0;o<90;o+=1){n.strokeStyle=s()<.5?"rgba(60,38,22,0.45)":"rgba(180,130,90,0.35)",n.lineWidth=.5+s()*2;const a=s()*i;n.beginPath(),n.moveTo(a,0),n.bezierCurveTo(a+(s()-.5)*10,r*.3,a+(s()-.5)*10,r*.7,a+(s()-.5)*6,r),n.stroke()}});return e.wrapS=Ei,e.wrapT=Ei,e}function sR(t){return Hr(t,64,64,(e,n,i)=>{e.clearRect(0,0,n,i),e.translate(n/2,i/2),e.fillStyle="#ffffff",e.beginPath();const r=5;for(let s=0;s<=r*2;s+=1){const o=-Math.PI/2+s/(r*2)*Math.PI*2,a=s%2===0?28:12,l=Math.cos(o)*a,u=Math.sin(o)*a*.95;s===0?e.moveTo(l,u):e.lineTo(l,u)}e.closePath(),e.fill(),e.strokeStyle="rgba(120,60,30,0.55)",e.lineWidth=1.5;for(let s=0;s<r;s+=1){const o=-Math.PI/2+s/r*Math.PI*2;e.beginPath(),e.moveTo(0,4),e.lineTo(Math.cos(o)*24,Math.sin(o)*24),e.stroke()}e.fillRect(-1,4,2,26)})}function dx(t){return Hr(t,64,64,(e,n,i)=>{const r=e.createRadialGradient(n/2,i/2,0,n/2,i/2,n/2);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.4,"rgba(255,255,255,0.45)"),r.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=r,e.fillRect(0,0,n,i)})}function oR(t){return Hr(t,64,64,e=>{e.fillStyle="#ffffff",e.beginPath(),e.moveTo(32,54),e.bezierCurveTo(4,34,8,8,32,20),e.bezierCurveTo(56,8,60,34,32,54),e.fill()})}function hx(t){const e=Hr(t,128,128,(n,i,r)=>{n.fillStyle="#ffffff",n.fillRect(0,0,i,r);const s=ps(41);for(let o=0;o<1600;o+=1){const a=s()*i,l=s()*r,u=.72+s()*.28;n.strokeStyle=`rgba(${Math.floor(200*u)},${Math.floor(185*u)},${Math.floor(170*u)},0.6)`,n.lineWidth=1,n.beginPath(),n.moveTo(a,l),n.lineTo(a+(s()-.5)*2,l+3+s()*4),n.stroke()}});return e.wrapS=Ei,e.wrapT=Ei,e}function aR(t){return Hr(t,64,64,(e,n,i)=>{e.fillStyle="#ffd23f",e.fillRect(0,0,n,i),Hu(e,n,i,260,["#f0b72a","#ffe580","#e8a91f"],.8,2.2,61)})}const k0=18;function lR(t,e,n){const i=hx(t),r=[10515018,9397312,11566674,9726015,10975820],s=new nt({color:2365972,roughness:.4}),o=new nt({color:4862502,roughness:.7}),a=new nt({color:16764730,roughness:.5}),l=new Wt(.5,16,12),u=new $n(.42,.4,.55,2,2,2);{const m=u.attributes.position,y=new X;for(let w=0;w<m.count;w+=1){y.fromBufferAttribute(m,w);const _=y.clone().normalize();y.lerp(_.multiplyScalar(y.length()*.92),.35),m.setXYZ(w,y.x,y.y,y.z)}u.computeVertexNormals()}const d=new rn(.08,.07,.35,6).translate(0,-.17,0),g=new Wt(.07,8,6).scale(1,1.2,.5),p=new Wt(.035,6,4),v=new Wt(.13,10,8),S=[],E=m=>{const y=new nt({map:i,color:r[m%r.length],roughness:.95}),w=new nt({map:i,color:new He(r[m%r.length]).multiplyScalar(.8),roughness:.95}),_=new Kt,f=new Oe(l,y);f.scale.set(.95,.85,1.45),f.position.y=.62,f.castShadow=!0,_.add(f);const M=new Kt;M.position.set(0,.92,.72);const T=new Oe(u,y);T.castShadow=!0,M.add(T);const C=new Oe(new $n(.36,.28,.2),w);C.position.set(0,-.06,.3),M.add(C);const P=new Oe(new $n(.2,.05,.02),o);P.position.set(0,.03,.41),M.add(P);for(const U of[-1,1]){const G=new Oe(g,w);G.position.set(U*.17,.2,-.17),M.add(G);const z=new Oe(p,s);z.position.set(U*.2,.08,.08),M.add(z)}const b=new Oe(v,a);b.position.set(0,.3,-.04),b.castShadow=!0,b.visible=!1,M.add(b),_.add(M);const N=[];for(const[U,G]of[[-.28,.42],[.28,.42],[-.28,-.45],[.28,-.45]]){const z=new Oe(d,y);z.position.set(U,.38,G),z.castShadow=!0,_.add(z),N.push(z)}const L=.85+m*37%10/40;return _.scale.setScalar(L),_.visible=!1,e.add(_),{group:_,head:M,hat:b,legs:N,mood:"arrive",x:0,z:0,y:0,heading:0,tx:0,tz:0,pool:0,timer:0,hunger:0,phase:m*1.7,size:L,heartIn:3}};for(let m=0;m<k0;m+=1)S.push(E(m));let x=0;const c=(m,y)=>{const w=n.pools[y],_=Math.random()*Math.PI*2,f=Math.sqrt(Math.random())*(w.r-1);m.pool=y,m.tx=w.x+Math.cos(_)*f,m.tz=w.z+Math.sin(_)*f},h=(m,y)=>{for(let w=0;w<n.pools.length;w+=1){const _=n.pools[w];if(Math.hypot(m-_.x,y-_.z)<_.r-.2)return w}return-1};return{count:()=>x,soaking(m){for(let y=0;y<m.length;y+=1)m[y]=0;for(let y=0;y<x;y+=1){const w=S[y];(w.mood==="soak"||(w.mood==="walk"||w.mood==="arrive")&&h(w.x,w.z)===w.pool)&&(m[w.pool]+=1)}},arrive(){if(x>=k0)return;const m=S[x];x+=1,m.x=n.gate.x+(Math.random()-.5)*1.5,m.z=n.gate.z+3,m.heading=Math.PI,m.mood="arrive",m.hunger=Math.random()*30,m.timer=0,m.group.visible=!0,m.pool=-1},reset(){for(const m of S)m.group.visible=!1;x=0},positions(){const m=[];for(let y=0;y<x;y+=1)m.push({x:S[y].x,z:S[y].z,mood:S[y].mood});return m},update(m,y,w,_,f){for(let M=0;M<x;M+=1){const T=S[M];T.phase+=m,T.mood==="arrive"&&T.pool<0&&c(T,f.choosePool(-1));let C=!1;if(T.mood==="arrive"||T.mood==="walk"||T.mood==="stroll"){let G=T.tx-T.x,z=T.tz-T.z;const H=Math.hypot(G,z);if(H<.25)T.mood==="stroll"?(T.timer-=m,T.timer<=0&&(T.mood="walk",c(T,f.choosePool(-1)))):(T.mood="soak",T.timer=35+Math.random()*40,f.squeak());else{G/=H,z/=H;for(const he of n.obstacles){const Ee=T.x-he.x,Me=T.z-he.z,ve=Math.hypot(Ee,Me);if(!(T.pool>=0&&Math.abs(he.x-n.pools[T.pool].x)<.01&&Math.abs(he.z-n.pools[T.pool].z)<.01||T.mood==="stroll"&&h(T.x,T.z)>=0)&&ve<he.r+1.2&&ve>.001){const ft=(he.r+1.2-ve)/1.2;G+=Ee/ve*ft*1.5,z+=Me/ve*ft*1.5}}const B=T.x-w,Y=T.z-_,Q=Math.hypot(B,Y);Q<1.3&&Q>.01&&(G+=B/Q*.8,z+=Y/Q*.8);let Le=Math.atan2(G,z)-T.heading;for(;Le>Math.PI;)Le-=Math.PI*2;for(;Le<-Math.PI;)Le+=Math.PI*2;T.heading+=Le*Math.min(1,m*4);const te=T.mood==="stroll"?.9:1.4;T.x+=Math.sin(T.heading)*te*m,T.z+=Math.cos(T.heading)*te*m,C=!0}}else if(T.mood==="soak"){T.timer-=m,T.heading+=Math.sin(T.phase*.3)*m*.15,T.hunger+=m,T.hunger>60&&f.eat(T.pool)&&(T.hunger=0,f.heart(T.x,n.waterLevel+1.1,T.z));const G=f.comfort(T.pool);if(T.heartIn-=m*(.3+G),T.heartIn<=0&&(T.heartIn=6+Math.random()*6,G>.55&&f.heart(T.x,n.waterLevel+1.1,T.z)),T.timer<=0){const z=f.choosePool(T.pool);if(G<.35&&z!==T.pool)T.mood="walk",c(T,z);else if(G<.75||Math.random()<.4){const H=n.pools[T.pool],B=Math.random()*Math.PI*2;T.mood="stroll",T.tx=H.x+Math.cos(B)*(H.r+2.2),T.tz=H.z+Math.sin(B)*(H.r+2.2),T.timer=3+Math.random()*4}else T.timer=20+Math.random()*30}}const P=Math.hypot(T.x,T.z);P>n.bounds&&T.mood!=="arrive"&&(T.x*=n.bounds/P,T.z*=n.bounds/P);const b=h(T.x,T.z),N=n.height(T.x,T.z);let L=N;b>=0&&(L=Math.max(N,n.waterLevel-.62*T.size)+(T.mood==="soak"?Math.sin(T.phase*1.3)*.03:0)),T.y+=(L-T.y)*Math.min(1,m*5),T.group.position.set(T.x,T.y,T.z),T.group.rotation.y=T.heading;const U=C?Math.sin(T.phase*10)*.5:0;T.legs[0].rotation.x=U,T.legs[3].rotation.x=U,T.legs[1].rotation.x=-U,T.legs[2].rotation.x=-U,T.head.rotation.x=T.mood==="soak"?-.15+Math.sin(T.phase*.5)*.05:Math.sin(T.phase*5)*.04*(C?1:0),T.hat.visible=T.mood==="soak"&&M%2===0&&f.comfort(T.pool)>.5}}}}const uR=.045,mf=.6;function cR(t,e,n){const i=n.hearth.x,r=n.hearth.z,s=n.height(i,r),o=new Kt;o.position.set(i,s+.15,r),e.add(o);const a=new Tr(.22,1,8,1,!0).translate(0,.5,0),l=[],u=[16734746,16747050,16760906,16738858,16767088];for(let p=0;p<5;p+=1){const v=new La({color:u[p],transparent:!0,opacity:.75,blending:Lu,depthWrite:!1,side:Wn}),S=new Oe(a,v),E=p/5*Math.PI*2,x=p===4?0:.28;S.position.set(Math.cos(E)*x,0,Math.sin(E)*x),o.add(S),l.push({mesh:S,material:v,speed:7+p*2.3,base:p===4?1.3:.8+p%2*.25})}let d=.6,g=0;return{level:()=>d,feed(p){p<=0||(d=Math.min(1,d+p*uR),g=1)},chill(p){d=Math.max(.1,d-p)},reheat:()=>.4+d*.8,reset(p){d=p,g=0},update(p,v,S){d=Math.max(.1,d-S*p),g=Math.max(0,g-p*1.4);const E=.25+d*.85+g*.6;l.forEach((x,c)=>{const h=1+Math.sin(v*x.speed+c)*.18+Math.sin(v*x.speed*2.3)*.08;x.mesh.scale.set(.8+d*.5+g*.3,x.base*E*h,.8+d*.5+g*.3),x.mesh.rotation.y=v*(.6+c*.2),x.material.opacity=.35+d*.45}),n.hearth.light.intensity*=.35+d*.9+g*1.6,n.hearth.light.distance=7+d*5+g*4}}}function fR(t,e){const n=oR(t),i=dx(t),r=[],s=t.quality==="low"?50:90;for(let _=0;_<s;_+=1){const f=new B_({map:i,color:16777215,transparent:!0,depthWrite:!1,opacity:0}),M=new qM(f);M.visible=!1,e.add(M),r.push({sprite:M,material:f,vx:0,vy:0,vz:0,age:0,life:1,grow:0,on:!1})}let o=0;const a=()=>{const _=r[o];return o=(o+1)%r.length,_},l=new La({color:16773824,transparent:!0,opacity:0,depthWrite:!1,side:Wn}),u=new Oe(new Bu(.85,1,48).rotateX(-Math.PI/2),l);e.add(u);const d=[];for(let _=0;_<3;_+=1){const f=new sh(16777215,0,7,1.5);e.add(f),d.push({light:f,age:1,peak:0})}let g=0;const p=new La({color:16771496,transparent:!0,opacity:0,blending:Lu,depthWrite:!1,side:Wn}),v=new Oe(new rn(.55,.85,7,20,1,!0).translate(0,3.5,0),p);v.visible=!1,e.add(v);const S=new Oe(new Bu(1,1.25,40).rotateX(-Math.PI/2),p);v.add(S);let E=0;const x=t.quality==="low"?300:700,c=new Float32Array(x*3);for(let _=0;_<x;_+=1)c[_*3]=(Math.random()-.5)*50,c[_*3+1]=Math.random()*14,c[_*3+2]=(Math.random()-.5)*50;const h=new Mn;h.setAttribute("position",new si(c,3));const m=new gp({map:i,color:15660799,size:.35,transparent:!0,opacity:0,depthWrite:!1}),y=new W_(h,m);y.frustumCulled=!1,y.visible=!1,e.add(y);let w=0;return{ring:u,ringMaterial:l,flash(_,f,M,T,C){const P=d[g];g=(g+1)%d.length,P.light.position.set(_,f,M),P.light.color.set(T),P.age=0,P.peak=t.reducedMotion?C*.4:C,P.light.intensity=C},beacon(_,f,M,T){v.visible=T,T&&v.position.set(_,M,f)},flurry(_){w=_},heart(_,f,M){const T=a();T.on=!0,T.material.map=n,T.material.color.set(16743311),T.sprite.position.set(_,f,M),T.vx=(Math.random()-.5)*.2,T.vy=.6,T.vz=(Math.random()-.5)*.2,T.age=0,T.life=2,T.grow=.1,T.sprite.scale.setScalar(.45),T.sprite.visible=!0},splash(_,f,M,T,C){for(let P=0;P<C;P+=1){const b=a();b.on=!0,b.material.map=i,b.material.color.set(T),b.sprite.position.set(_,f,M);const N=Math.random()*Math.PI*2,L=.5+Math.random()*1.5;b.vx=Math.cos(N)*L,b.vz=Math.sin(N)*L,b.vy=1+Math.random()*2,b.age=0,b.life=.6+Math.random()*.5,b.grow=.6,b.sprite.scale.setScalar(.25+Math.random()*.2),b.sprite.visible=!0}},update(_){for(const f of d)f.age>=1||(f.age=Math.min(1,f.age+_*1.8),f.light.intensity=f.peak*(1-f.age)*(1-f.age));if(E+=_,p.opacity=.16+Math.sin(E*3.2)*.07,S.scale.setScalar(1+E%1.2*.5),m.opacity=Math.min(.9,w*.9),y.visible=w>.01,y.visible){for(let f=0;f<x;f+=1)c[f*3]+=_*(3.5+Math.sin(f)*1.2)*w,c[f*3+1]-=_*(1.2+f%5*.2),c[f*3+2]+=_*Math.sin(E+f)*.6,c[f*3+1]<-1&&(c[f*3+1]+=14),c[f*3]>25&&(c[f*3]-=50);h.attributes.position.needsUpdate=!0}for(const f of r){if(!f.on)continue;if(f.age+=_,f.age>=f.life){f.on=!1,f.sprite.visible=!1;continue}f.sprite.position.x+=f.vx*_,f.sprite.position.y+=f.vy*_,f.sprite.position.z+=f.vz*_,f.grow>.3&&(f.vy-=3*_);const M=f.sprite.scale.x+f.grow*_;f.sprite.scale.setScalar(M);const T=f.age/f.life;f.material.opacity=T<.15?T/.15:1-(T-.15)/.85}},reset(){for(const _ of r)_.on=!1,_.sprite.visible=!1;for(const _ of d)_.age=1,_.light.intensity=0;w=0,v.visible=!1}}}function dR(t){const e=new Kt,n=new Kt;e.add(n);const i=new nt({color:4153231,roughness:.8}),r=new nt({color:14856266,roughness:.7}),s=new nt({color:15780256,roughness:.7}),o=new nt({color:15257482,roughness:.9}),a=new nt({color:2762274,roughness:.6}),l=new nt({map:fx(t),color:15323274,roughness:.7}),u=new Oe(new rn(.28,.42,.85,12),i);u.position.y=.85;const d=new Oe(new rn(.33,.35,.12,12),r);d.position.y=.78;const g=new Oe(new Wt(.25,16,12),s);g.position.y=1.5;const p=new Wt(.03,6,4);for(const U of[-1,1]){const G=new Oe(p,a);G.position.set(U*.09,1.53,.22),n.add(G)}const v=new Oe(new Tr(.62,.28,18,1,!0),o);v.position.y=1.78;const S=new Oe(new go(.62,18).rotateX(Math.PI/2),o);S.position.y=1.64;for(const U of[u,d,g,v,S])U.castShadow=!0,n.add(U);const E=new rn(.08,.07,.55,8).translate(0,-.27,0),x=new rn(.1,.09,.45,8).translate(0,-.22,0),c=[],h=[];for(const U of[-1,1]){const G=new Kt;G.position.set(U*.34,1.2,0);const z=new Oe(E,i);z.castShadow=!0,G.add(z);const H=new Oe(new Wt(.07,8,6),s);H.position.y=-.56,G.add(H),n.add(G),c.push(G);const B=new Kt;B.position.set(U*.14,.45,0);const Y=new Oe(x,a);Y.castShadow=!0,B.add(Y),n.add(B),h.push(B)}const m=new Kt,y=new Oe(new rn(.03,.03,1.7,6),l);y.position.y=-.3,m.add(y);const w=new Kt;w.position.y=-1.15;for(let U=-4;U<=4;U+=1){const G=new Oe(new $n(.025,.4,.02),l);G.position.set(U*.045,-.15,0),G.rotation.z=U*.09,w.add(G)}const _=new Oe(new $n(.45,.05,.05),l);w.add(_),m.add(w),m.position.set(0,-.5,.1),m.rotation.x=.9,c[1].add(m);const f=new Oe(new rn(.3,.22,.42,12,1,!0),o);f.position.set(0,1.05,-.42),f.rotation.x=-.15,f.castShadow=!0,n.add(f);const M=new nt({color:16764730,roughness:.55}),T=new nt({color:6972512,emissive:16734746,emissiveIntensity:.9,roughness:.8}),C=[];for(let U=0;U<4;U+=1){const G=new Oe(new Wt(.15,10,8),M);G.position.set(U<3?(U-1)*.14:0,U<3?1.3+(U===1?.08:0):1.5,U<3?-.42:-.46),G.visible=!1,G.castShadow=!0,n.add(G),C.push(G)}let P=0,b=0;return{group:e,pose:(U,G,z,H)=>{P+=U*(4+G*7)*(G>.05?1:0);const B=Math.sin(P)*.7*G;if(h[0].rotation.x=B,h[1].rotation.x=-B,c[0].rotation.x=-B*.8,n.position.y=Math.abs(Math.sin(P))*.07*G+Math.sin(H*2)*.01,b+=z?U:-b,z){const Y=Math.sin(b*9);c[1].rotation.x=-.9+Y*.5,c[1].rotation.z=Math.cos(b*4.5)*.35,n.rotation.y=Math.sin(b*4.5)*.25}else c[1].rotation.x=B*.6-.15,c[1].rotation.z=0,n.rotation.y*=.8},showBasket:U=>{C.forEach((G,z)=>{const H=U[z];G.visible=H!==void 0,H==="stone"?(G.material=T,G.scale.set(1.1,.7,1)):(G.material=M,G.scale.set(1,1,1))})}}}function hR(t,e,n){const i=t.quality==="low"?180:260,r=new jr(new Mo(.42,.42),new nt({map:sR(t),alphaTest:.5,side:Wn,roughness:.8}),i);r.castShadow=!0,r.frustumCulled=!1;const s=[14241838,15235119,12728874,15769658,12075818].map(E=>new He(E)),o=[];for(let E=0;E<i;E+=1)o.push({state:0,x:0,y:-50,z:0,vx:0,vy:0,vz:0,spin:0,tilt:0,turn:0,pool:-1,age:0}),r.setColorAt(E,s[E%s.length]);e.add(r);const a=n.pools.map(()=>0);let l=0;const u=new _t,d=new sr,g=new Fi,p=new X,v=new X,S=()=>{l=0;for(let E=0;E<a.length;E+=1)a[E]=0;for(const E of o)E.state===2?l+=1:E.state===3&&(a[E.pool]+=1)};return{ground:()=>l,inPool:E=>a[E],spawn(E){for(let x=0;x<E;x+=1){const c=o.find(m=>m.state===0);if(!c)return;const h=Math.random()*Math.PI*2;if(c.state=1,Math.random()<.45){const m=n.maples[Math.floor(Math.random()*n.maples.length)],y=Math.random()*2.2;c.x=m.x+Math.cos(h)*y,c.z=m.z+Math.sin(h)*y,c.y=n.height(c.x,c.z)+3+Math.random()*1.6}else{const m=Math.sqrt(Math.random())*15;c.x=Math.cos(h)*m,c.z=Math.sin(h)*m,c.y=n.height(c.x,c.z)+5+Math.random()*3}c.vx=0,c.vz=0,c.vy=-(.5+Math.random()*.4),c.spin=Math.random()*6,c.turn=1+Math.random()*3,c.tilt=Math.random()*6,c.age=0}},rake(E,x,c){let h=0;for(const m of o){if(m.state!==2&&m.state!==3&&m.state!==1||m.state===1&&m.y-n.height(m.x,m.z)>1.2)continue;const y=m.x-E,w=m.z-x;if(y*y+w*w>c*c)continue;m.state=4,m.age=0;const _=Math.hypot(y,w)||1;m.vx=y/_*1.5+(Math.random()-.5),m.vz=w/_*1.5+(Math.random()-.5),m.vy=2+Math.random()*1.5,h+=1}return h>0&&S(),h},reset(){for(const E of o)E.state=0,E.y=-50;S()},update(E,x,c){let h=!1;o.forEach((m,y)=>{if(m.state===1){m.age+=E,m.x+=(Math.sin(m.age*m.turn+m.spin)*.8+c)*E,m.z+=Math.cos(m.age*m.turn*.7+m.spin)*.6*E,m.y+=m.vy*E,m.tilt+=E*m.turn;const w=Math.hypot(m.x,m.z);w>n.bounds&&(m.x*=n.bounds/w,m.z*=n.bounds/w);let _=-1;n.pools.forEach((M,T)=>{Math.hypot(m.x-M.x,m.z-M.z)<M.r-.1&&(_=T)});const f=_>=0?n.waterLevel+.03:n.height(m.x,m.z)+.04;m.y<=f&&(m.y=f,m.state=_>=0?3:2,m.pool=_,m.tilt=0,m.age=-(45+Math.random()*30),h=!0)}else if(m.state===2)m.age+=E,m.age>=0&&(m.state=4,m.age=.2,m.vx=c*2+Math.random(),m.vz=(Math.random()-.5)*2,m.vy=1.5,h=!0);else if(m.state===3){const w=n.pools[m.pool],_=m.x-w.x,f=m.z-w.z,M=Math.hypot(_,f)||1,T=M<w.r-.5?.12:0;m.x+=(-f*.03+_/M*T)*E,m.z+=(f===0&&_===0?0:_*.03+f/M*T)*E,m.spin+=E*.2,m.y=n.waterLevel+.03+Math.sin(x*1.5+y)*.015}else m.state===4&&(m.age+=E,m.x+=m.vx*E,m.y+=m.vy*E,m.z+=m.vz*E,m.vy-=6*E,m.spin+=E*8,m.age>.7&&(m.state=0,m.y=-50));if(m.state===0)u.makeScale(0,0,0);else{const w=m.state===2||m.state===3;g.set(w?-Math.PI/2:m.tilt,m.spin,w?0:Math.sin(m.tilt)*.8),d.setFromEuler(g);const _=m.state===4?Math.max(.01,1-m.age*1.3):1;v.set(_,_,_),p.set(m.x,m.y,m.z),u.compose(p,d,v)}r.setMatrixAt(y,u)}),r.instanceMatrix.needsUpdate=!0,h&&S()}}}const pR=4;function mR(t,e,n){const i=hx(t),r=new nt({map:i,color:10127994,roughness:.95}),s=new nt({color:14708858,roughness:.6,emissive:5246992,emissiveIntensity:.3}),o=new nt({color:1840658,roughness:.4}),a=new nt({color:16764730,roughness:.5,emissive:4204544,emissiveIntensity:.4}),l=new Wt(.32,14,10),u=new Wt(.22,14,10),d=new Wt(.15,12,8).scale(1,.95,.5),g=new rn(.06,.05,.36,6).translate(0,-.18,0),p=new Wt(.025,6,4),v=new Wt(.06,6,4),S=new Wt(.13,10,8),E=[];for(let h=0;h<pR;h+=1){const m=new Kt,y=new Kt;m.add(y);const w=new Oe(l,r);w.scale.set(1,1.15,.95),w.position.y=.55,w.castShadow=!0,y.add(w);const _=new Oe(u,r);_.position.set(0,1,.08),_.castShadow=!0,y.add(_);const f=new Oe(d,s);f.position.set(0,.99,.24),y.add(f);for(const b of[-1,1]){const N=new Oe(p,o);N.position.set(b*.06,1.03,.31),y.add(N)}const M=new Oe(v,r);M.position.set(0,.4,-.3),y.add(M);const T=[],C=[];for(const b of[-1,1]){const N=new Oe(g,r);N.position.set(b*.27,.78,.05),N.castShadow=!0,y.add(N),T.push(N);const L=new Oe(g,r);L.position.set(b*.15,.35,0),y.add(L),C.push(L)}const P=new Oe(S,a);P.position.set(0,.68,.32),P.visible=!1,y.add(P),m.scale.setScalar(.9+h*.05),m.visible=!1,e.add(m),E.push({group:m,body:y,arms:T,legs:C,loot:P,mode:"off",x:0,z:0,y:0,heading:0,tx:0,tz:0,pool:-1,timer:0,stolen:0,phase:h,hop:0})}const x=(h,m)=>{const y=n.pools[m],w=h.x-y.x,_=h.z-y.z,f=Math.hypot(w,_)||1;h.tx=y.x+w/f*(y.r+.55),h.tz=y.z+_/f*(y.r+.55)},c=h=>{const y=Math.atan2(h.z,h.x)+(Math.random()-.5)*.6;h.tx=Math.cos(y)*(n.bounds+6),h.tz=Math.sin(y)*(n.bounds+6)};return{active(){let h=0;for(const m of E)(m.mode==="come"||m.mode==="steal")&&(h+=1);return h},spawn(){const h=E.find(y=>y.mode==="off");if(!h)return;const m=-Math.PI/2+(Math.random()-.5)*2.2;h.x=Math.cos(m)*(n.bounds+4),h.z=Math.sin(m)*(n.bounds+4),h.y=n.height(h.x,h.z),h.heading=Math.atan2(-h.x,-h.z),h.mode="come",h.pool=-1,h.stolen=0,h.timer=0,h.hop=0,h.loot.visible=!1,h.group.visible=!0},shoo(h,m,y){const w=[];for(const _ of E){if(_.mode!=="come"&&_.mode!=="steal"&&_.mode!=="leave"||Math.hypot(_.x-h,_.z-m)>y)continue;w.push({x:_.x,z:_.z,pool:_.pool,fruit:_.stolen}),_.mode="flee",_.stolen=0,_.loot.visible=!1,_.hop=1;const f=_.x-h,M=_.z-m,T=Math.hypot(f,M)||1;_.tx=_.x+f/T*30,_.tz=_.z+M/T*30,_.timer=4}return w},reset(){for(const h of E)h.mode="off",h.group.visible=!1},markers(h){h.length=0;for(const m of E)(m.mode==="come"||m.mode==="steal")&&h.push({x:m.x,y:m.y+1.6,z:m.z,stealing:m.mode==="steal"})},update(h,m,y,w){for(const _ of E){if(_.mode==="off")continue;if(_.phase+=h,_.mode==="come"){if(_.pool<0||_.timer<=0){const b=w.fruitiest();b>=0?(_.pool=b,x(_,b)):_.pool<0&&(_.pool=Math.floor(Math.random()*n.pools.length),x(_,_.pool)),_.timer=3}_.timer-=h}let f=_.mode==="flee"?6.5:_.mode==="leave"?2.2:2.6,M=!1;if(_.mode==="steal"){if(f=0,_.timer-=h,_.timer<=0)if(_.stolen<2&&w.steal(_.pool))_.stolen+=1,_.loot.visible=!0,w.stole(_.x,_.y+1,_.z),_.hop=.6,_.timer=y;else if(_.stolen>=2)_.mode="leave",c(_);else{const N=w.fruitiest();N>=0&&N!==_.pool?(_.mode="come",_.pool=N,x(_,N),_.timer=3):_.timer=y}const b=n.pools[_.pool];_.heading=Math.atan2(b.x-_.x,b.z-_.z)}else{let b=_.tx-_.x,N=_.tz-_.z;const L=Math.hypot(b,N);if(_.mode==="come"&&L<.3)_.mode="steal",_.timer=y*.6;else if((_.mode==="leave"||_.mode==="flee")&&Math.hypot(_.x,_.z)>n.bounds+4){_.mode="off",_.group.visible=!1;continue}else if(L>.01){b/=L,N/=L;for(const z of n.obstacles){const H=_.x-z.x,B=_.z-z.z,Y=Math.hypot(H,B);if(!(_.pool>=0&&Math.abs(z.x-n.pools[_.pool].x)<.01&&Math.abs(z.z-n.pools[_.pool].z)<.01&&_.mode==="come")&&Y<z.r+.9&&Y>.001){const pe=(z.r+.9-Y)/.9;b+=H/Y*pe*1.6,N+=B/Y*pe*1.6}}let G=Math.atan2(b,N)-_.heading;for(;G>Math.PI;)G-=Math.PI*2;for(;G<-Math.PI;)G+=Math.PI*2;_.heading+=G*Math.min(1,h*7),_.x+=Math.sin(_.heading)*f*h,_.z+=Math.cos(_.heading)*f*h,M=!0}}_.hop=Math.max(0,_.hop-h*2.2);const T=Math.max(n.height(_.x,_.z),n.waterLevel),C=M?Math.abs(Math.sin(_.phase*(_.mode==="flee"?14:9)))*.22:0;_.y=T+C+Math.sin(_.hop*Math.PI)*.45,_.group.position.set(_.x,_.y,_.z),_.group.rotation.y=_.heading;const P=M?Math.sin(_.phase*12)*.9:0;_.legs[0].rotation.x=P,_.legs[1].rotation.x=-P,_.mode==="steal"?(_.body.rotation.x=.25,_.arms[0].rotation.x=-1.2+Math.sin(m*5+_.phase)*.4,_.arms[1].rotation.x=-1.2-Math.sin(m*5+_.phase)*.4):(_.body.rotation.x=_.mode==="flee"?.45:.2,_.arms[0].rotation.x=_.mode==="flee"?-2.6:-P,_.arms[1].rotation.x=_.mode==="flee"?-2.6:P)}}}}const Xi=new X,gR="600 12px system-ui, -apple-system, Segoe UI, sans-serif";function vR(t){const e=t.getContext("2d");e&&e.clearRect(0,0,t.width,t.height)}function Nl(t,e,n,i,r,s){t.beginPath(),t.moveTo(e+s,n),t.arcTo(e+i,n,e+i,n+r,s),t.arcTo(e+i,n+r,e,n+r,s),t.arcTo(e,n+r,e,n,s),t.arcTo(e,n,e+i,n,s),t.closePath()}function _R(t,e,n){const i=t.getContext("2d");if(!i)return;i.clearRect(0,0,t.width,t.height);const r=e.free,s=e.shape==="upright"?8:12,o={l:r.left+s,t:r.top+s,r:r.right-s,b:r.bottom-s};if(!(o.r-o.l<60||o.b-o.t<40)){if(i.save(),i.beginPath(),i.rect(o.l,o.t,o.r-o.l,o.b-o.t),i.clip(),n.photo<0){i.font=gR,i.textBaseline="middle";const a=120,l=30;for(const u of n.pools){if(Xi.set(u.x,u.y,u.z).project(n.camera),Xi.z>1||Xi.z<-1)continue;let d=(Xi.x*.5+.5)*e.width-a/2,g=(-Xi.y*.5+.5)*e.height-l;d=Math.max(o.l,Math.min(o.r-a,d)),g=Math.max(o.t,Math.min(o.b-l,g));const p=u.warmth<.3;i.globalAlpha=u.near?1:.82,i.fillStyle="rgba(30,36,44,0.72)",Nl(i,d,g,a,l,8),i.fill(),i.fillStyle="rgba(255,255,255,0.18)",Nl(i,d+8,g+7,a-16,5,2.5),i.fill(),i.fillStyle=p?"#8cc4ff":"#ffab5c",Nl(i,d+8,g+7,Math.max(5,(a-16)*u.warmth),5,2.5),i.fill();for(let v=0;v<6;v+=1)i.fillStyle=v<u.fruit?"#ffd23f":"rgba(255,255,255,0.2)",i.beginPath(),i.arc(d+12+v*9,g+21,3,0,Math.PI*2),i.fill();u.leaves>0&&(i.fillStyle="#ff8a5c",i.textAlign="right",i.fillText(`${u.leaves} ${u.leaves===1?"leaf":"leaves"}`,d+a-8,g+21)),p&&(i.fillStyle="#d8ecff",i.textAlign="center",i.fillText("Cold",d+a/2,g-18<o.t?g+l+9:g-9))}i.globalAlpha=1;for(const u of n.monkeys){Xi.set(u.x,u.y,u.z).project(n.camera);const d=Xi.z>1,g=u.stealing?"Monkey stealing yuzu":"Monkey",p=i.measureText(g).width+20;let v=(Xi.x*.5+.5)*e.width-p/2,S=(-Xi.y*.5+.5)*e.height-26;d&&(v=e.width-v-p,S=o.b-26),v=Math.max(o.l,Math.min(o.r-p,v)),S=Math.max(o.t,Math.min(o.b-24,S)),i.fillStyle=u.stealing?"rgba(150,40,36,0.9)":"rgba(30,36,44,0.8)",Nl(i,v,S,p,24,12),i.fill(),i.strokeStyle="#ff9a8a",i.lineWidth=1.5,i.stroke(),i.fillStyle="#fff4ec",i.textAlign="center",i.fillText(g,v+p/2,S+12)}if(n.frost>.01){const u=o.r-o.l,d=o.b-o.t,g=i.createRadialGradient(o.l+u/2,o.t+d/2,Math.min(u,d)*.35,o.l+u/2,o.t+d/2,Math.max(u,d)*.75);g.addColorStop(0,"rgba(200,230,255,0)"),g.addColorStop(1,`rgba(200,230,255,${.4*n.frost})`),i.fillStyle=g,i.fillRect(o.l,o.t,u,d)}}else{const a=Math.min(1,n.photo*2),l=10+14*a;i.strokeStyle=`rgba(250,244,228,${.9*a})`,i.lineWidth=l,i.strokeRect(o.l+l/2,o.t+l/2,o.r-o.l-l,o.b-o.t-l),!n.reducedMotion&&n.photo>.45&&n.photo<.8&&(i.fillStyle=`rgba(255,255,255,${Math.max(0,.85-(n.photo-.45)*2.6)})`,i.fillRect(o.l,o.t,o.r-o.l,o.b-o.t))}i.restore()}}const es=6,xR=48,z0=5,yR=.4,SR=6.5,MR=4.5;function ER(t,e,n){const i=Math.random,r=n.pools.map(()=>({warmth:.8,fruit:0,leaves:0,guests:0})),s=new jr(new Wt(.2,14,10),new nt({map:aR(t),roughness:.5,emissive:3810304,emissiveIntensity:.25}),n.pools.length*es);s.castShadow=!0,e.add(s);const o=[];for(let f=0;f<n.pools.length*es;f+=1)o.push({a:i()*Math.PI*2,d:.25+i()*.55,s:.05+i()*.08});const a=cx(t),l=new Wt(.3,12,8).scale(1.1,.55,.9),u=n.pools.map(f=>{const M=new nt({map:a,color:7235682,emissive:16734746,emissiveIntensity:0,roughness:.85}),T=[],C=n.height(f.cairnX,f.cairnZ);for(let P=0;P<z0;P+=1){const b=new Oe(l,M),N=1-P*.12;b.scale.set(N,N,N),b.position.set(f.cairnX+(i()-.5)*.06,C+.12+P*.3*N,f.cairnZ+(i()-.5)*.06),b.rotation.y=i()*3,b.castShadow=!0,e.add(b),T.push(b)}return{stones:T,material:M}}),d=dx(t),g=t.quality==="low"?24:xR,p=n.pools.map(f=>{const M=new Mn,T=new Float32Array(g*3),C=[];for(let N=0;N<g;N+=1){const L=i()*Math.PI*2,U=Math.sqrt(i())*f.r*.9;T[N*3]=f.x+Math.cos(L)*U,T[N*3+1]=n.waterLevel+i()*2.5,T[N*3+2]=f.z+Math.sin(L)*U,C.push(i())}M.setAttribute("position",new si(T,3));const P=new gp({map:d,size:1.6,color:16777215,transparent:!0,opacity:.3,depthWrite:!1,sizeAttenuation:!0}),b=new W_(M,P);return b.frustumCulled=!1,e.add(b),{arr:T,geo:M,material:P,life:C,pool:f}}),v=n.hearth.stones.map(()=>1),S=n.yuzu.map(()=>3),E=n.yuzu.map(()=>0),x=new He(7315378),c=new He(9429199),h=new _t,m=new X,y=new sr,w=new X(1,1,1);return{pools:r,comfort:f=>{const M=r[f],T=Math.max(0,M.guests-4)*.06;return Math.max(0,Math.min(1,.5*M.warmth+.3*Math.min(M.fruit,2)/2+.2*(1-Math.min(M.leaves,8)/8)-T))},addFruit(f){r[f].fruit=Math.min(es,r[f].fruit+1)},addStone(f,M){r[f].warmth=Math.min(1,r[f].warmth+yR*(M?1.5:1))},chill(f,M){r[f].warmth=Math.max(0,r[f].warmth-M*(r[f].warmth>=.8?.5:1))},eatFruit(f){return r[f].fruit<=0?!1:(r[f].fruit-=1,!0)},readyStones(){return v.filter(f=>f>=1).length},takeStone(){const f=v.findIndex(M=>M>=1);return f<0?!1:(v[f]=0,!0)},treeFruit(f){return S[f]},pickFruit(f){return S[f]<=0?!1:(S[f]-=1,!0)},reset(f){for(const M of r)M.warmth=f,M.fruit=0,M.leaves=0,M.guests=0;for(let M=0;M<v.length;M+=1)v[M]=1;for(let M=0;M<S.length;M+=1)S[M]=3,E[M]=0},update(f,M,T,C){r.forEach((P,b)=>{P.warmth=Math.max(0,P.warmth-f*(T+P.guests*6e-4));const N=n.pools[b];N.waterMaterial.color.copy(x).lerp(c,P.warmth),N.waterMaterial.emissiveIntensity=.15+P.warmth*.45;const L=u[b],U=Math.ceil(P.warmth*z0-.01);L.stones.forEach((G,z)=>{G.visible=z<U}),L.material.emissiveIntensity=.2+P.warmth*1.1+Math.sin(M*3+b)*.08;for(let G=0;G<es;G+=1){const z=b*es+G,H=o[z];if(G<P.fruit){H.a+=f*H.s;const B=H.d*N.r;m.set(N.x+Math.cos(H.a)*B,n.waterLevel+.06+Math.sin(M*1.7+z)*.03,N.z+Math.sin(H.a)*B),h.compose(m,y,w)}else h.makeScale(0,0,0);s.setMatrixAt(z,h)}}),s.instanceMatrix.needsUpdate=!0;for(const P of p){const b=r[n.pools.indexOf(P.pool)].warmth;P.material.opacity=.05+b*.32,P.material.size=1.1+b*1;for(let N=0;N<P.life.length;N+=1){if(P.life[N]+=f*(.18+b*.12),P.life[N]>=1){P.life[N]-=1;const L=Math.random()*Math.PI*2,U=Math.sqrt(Math.random())*P.pool.r*.9;P.arr[N*3]=P.pool.x+Math.cos(L)*U,P.arr[N*3+2]=P.pool.z+Math.sin(L)*U}P.arr[N*3]+=Math.sin(M*.7+N)*f*.15+f*.12,P.arr[N*3+1]=n.waterLevel+P.life[N]*2.8}P.geo.attributes.position.needsUpdate=!0}n.hearth.stones.forEach((P,b)=>{v[b]<1&&(v[b]=Math.min(1,v[b]+f*C/MR)),P.visible=v[b]>.15;const N=P.material;N instanceof nt&&(N.emissiveIntensity=v[b]>=1?1+Math.sin(M*4+b)*.2:v[b]*.4)}),n.yuzu.forEach((P,b)=>{S[b]<P.fruits.length&&(E[b]+=f,E[b]>=SR&&(E[b]=0,S[b]+=1)),P.fruits.forEach((N,L)=>{N.visible=L<S[b]})})}}}const B0=-.12,gf=23,uh=[{name:"Upper pool",x:0,z:-8,r:4.3,cairn:.6},{name:"Maple pool",x:-10.5,z:2.5,r:3.5,cairn:2.3},{name:"Stone pool",x:10,z:3.5,r:3.7,cairn:.9}],rs=(t,e,n)=>{const i=Math.max(0,Math.min(1,(n-t)/(e-t)));return i*i*(3-2*i)};function pi(t,e){const n=Math.hypot(t,e);let i=.35*Math.sin(t*.21+1.3)*Math.cos(e*.17)+.22*Math.sin(t*.07+e*.11);i+=rs(-2,-22,e)*1.2*rs(26,12,n);let r=0;for(const s of uh){const o=Math.hypot(t-s.x,e-s.z),a=rs(s.r+.6,s.r+4,o);i*=a,o<s.r&&(r=Math.min(r,-.25-.85*(1-o/s.r*(o/s.r))))}if(n>25){const s=n-25,o=Math.atan2(e,t),a=.6+.4*Math.sin(o*5+.7)*Math.cos(o*3-1.1)+.15*Math.sin(o*17);i+=s*s*.014*a+s*.25,i+=Math.sin(t*.13)*Math.cos(e*.11)*Math.min(s,30)*.12}return i+r}const Ul=[{t:0,elev:.95,az:.9,sun:16773596,sunI:2.6,zenith:5214168,horizon:13624818,fog:13229284,hemi:12375797,hemiI:1},{t:.55,elev:.62,az:.2,sun:16771528,sunI:2.5,zenith:5935058,horizon:14674154,fog:13884636,hemi:13031146,hemiI:.95},{t:.82,elev:.26,az:-.35,sun:16760698,sunI:2.1,zenith:6981320,horizon:16765082,fog:15781286,hemi:15255976,hemiI:.8},{t:1,elev:.05,az:-.6,sun:16746330,sunI:1.25,zenith:3424638,horizon:16751740,fog:12161174,hemi:10260400,hemiI:.55}];function wR(t,e){const n=ps(7),i=t.quality,r=cx(t),s=fx(t),o={uZenith:{value:new He(5214168)},uHorizon:{value:new He(13624818)},uSunDir:{value:new X(0,1,0)},uSunColor:{value:new He(16777215)}},a=new Oe(new Wt(420,32,16),new Or({uniforms:o,side:bn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:["uniform vec3 uZenith; uniform vec3 uHorizon; uniform vec3 uSunDir; uniform vec3 uSunColor; varying vec3 vDir;","void main(){","  float h = clamp(vDir.y, -0.2, 1.0);","  vec3 col = mix(uHorizon, uZenith, pow(max(h, 0.0), 0.55));","  float s = max(dot(normalize(vDir), normalize(uSunDir)), 0.0);","  col += uSunColor * (pow(s, 600.0) * 2.5 + pow(s, 12.0) * 0.35);","  gl_FragColor = vec4(col, 1.0);","  #include <colorspace_fragment>","}"].join(`
`)}));a.renderOrder=-1,e.add(a),e.fog=new ku(13229284,40,210),e.background=new He(13229284);const l=new K_(12375797,6122302,1);e.add(l);const u=new oh(16773596,2.6);u.castShadow=!0;const d=i==="high"?2048:i==="medium"?1536:1024;u.shadow.mapSize.set(d,d),u.shadow.camera.left=-30,u.shadow.camera.right=30,u.shadow.camera.top=30,u.shadow.camera.bottom=-30,u.shadow.camera.near=1,u.shadow.camera.far=140,u.shadow.bias=-5e-4,u.shadow.normalBias=.04,e.add(u),e.add(u.target);const g=240,p=i==="low"?150:220,v=new Mo(g,g,p,p).rotateX(-Math.PI/2),S=v.attributes.position,E=new Float32Array(S.count*3),x=new He,c=new He(10465388),h=new He(12957562),m=new He(9340024),y=new He(16054010),w=new He(10471872);for(let k=0;k<S.count;k+=1){const ie=S.getX(k),ce=S.getZ(k),I=pi(ie,ce);S.setY(k,I);const q=.5+.5*Math.sin(ie*.5+Math.cos(ce*.4)*2);x.copy(c).lerp(h,q*.55),I>4&&x.lerp(m,rs(4,14,I)),I>26&&x.lerp(y,rs(26,36,I+Math.sin(ie*.3)*3)),I<-.2&&x.lerp(w,rs(-.2,-.5,I)),E[k*3]=x.r,E[k*3+1]=x.g,E[k*3+2]=x.b}v.setAttribute("color",new si(E,3)),v.computeVertexNormals();const _=new Oe(v,new nt({map:rR(t),vertexColors:!0,roughness:.95}));_.receiveShadow=!0,e.add(_);const f=[],M=new vp(1,1);{const k=M.attributes.position,ie=ps(3);for(let ce=0;ce<k.count;ce+=1){const I=.85+ie()*.3;k.setXYZ(ce,k.getX(ce)*I,k.getY(ce)*I*.8,k.getZ(ce)*I)}M.computeVertexNormals()}const T=new nt({map:r,roughness:.9,color:14209220,flatShading:!0}),C=[],P=new _t,b=new sr,N=new Fi,L=(k,ie,ce,I)=>{N.set(n()*.4,n()*Math.PI*2,n()*.4),b.setFromEuler(N),P.compose(new X(k,pi(k,ie)+ce*I*.25,ie),b,new X(ce,ce*I,ce*(.8+n()*.4))),C.push(P.clone())},U=[];for(const k of uh){const ie=Math.round(k.r*5.5);for(let q=0;q<ie;q+=1){const le=q/ie*Math.PI*2+n()*.1,_e=k.r+.15+n()*.25;L(k.x+Math.cos(le)*_e,k.z+Math.sin(le)*_e,.45+n()*.35,.7+n()*.4)}for(let q=0;q<3;q+=1){const le=k.cairn+.9+q*.45;L(k.x+Math.cos(le)*(k.r+1.2),k.z+Math.sin(le)*(k.r+1.2),.9+n()*.5,1.1)}const ce=new nt({color:8376520,roughness:.08,metalness:.05,transparent:!0,opacity:.86,emissive:1722952,emissiveIntensity:.4}),I=new Oe(new go(k.r+.1,48).rotateX(-Math.PI/2),ce);I.position.set(k.x,B0,k.z),I.receiveShadow=!0,e.add(I),U.push({name:k.name,x:k.x,z:k.z,r:k.r,water:I,waterMaterial:ce,cairnX:k.x+Math.cos(k.cairn)*(k.r+.95),cairnZ:k.z+Math.sin(k.cairn)*(k.r+.95)}),f.push({x:k.x,z:k.z,r:k.r+.35})}const G=U.map((k,ie)=>ie*.3);for(let k=0;k<46;k+=1){const ie=n()*Math.PI*2,ce=22+n()*16;L(Math.cos(ie)*ce,Math.sin(ie)*ce,.8+n()*1.8,.8+n()*.5)}const z=0,H=9.5;for(let k=0;k<10;k+=1){const ie=k/10*Math.PI*2;L(z+Math.cos(ie)*1.35,H+Math.sin(ie)*1.35,.38,.8)}f.push({x:z,z:H,r:1.5});const B=pi(z,H),Y=new Oe(new go(1.15,24).rotateX(-Math.PI/2),new nt({color:3807760,emissive:16738858,emissiveIntensity:1.4,roughness:1}));Y.position.set(z,B+.12,H),e.add(Y);const Q=new sh(16747082,6,9,1.6);Q.position.set(z,B+1.1,H),e.add(Q);const pe=new Wt(.28,12,8).scale(1,.62,.85),Le=[];for(let k=0;k<4;k+=1){const ie=k/4*Math.PI*2+.4,ce=new Oe(pe,new nt({map:r,color:6972512,emissive:16734746,emissiveIntensity:.8,roughness:.8}));ce.position.set(z+Math.cos(ie)*.55,B+.25,H+Math.sin(ie)*.55),ce.castShadow=!0,e.add(ce),Le.push(ce)}const te=new jr(M,T,C.length);C.forEach((k,ie)=>te.setMatrixAt(ie,k)),te.castShadow=!0,te.receiveShadow=!0,e.add(te);const he=new nt({map:s,color:9071189,roughness:.9}),Ee=new _p(1,1),ve=[14241838,15235119,12728874,15769658].map(k=>new nt({color:k,roughness:.85,flatShading:!0})),Be=new nt({color:7313994,roughness:.85,flatShading:!0}),ft=new nt({color:8826197,roughness:.85,flatShading:!0}),ke=new nt({color:16764730,roughness:.55,emissive:4205056,emissiveIntensity:.3}),et=new Wt(.2,12,8),We=(k,ie,ce,I)=>{const q=new Kt,le=pi(k,ie);q.position.set(k,le,ie);const _e=2.2*ce,Pe=new Oe(new rn(.16*ce,.3*ce,_e,7),he);Pe.position.y=_e/2,Pe.rotation.z=(n()-.5)*.15,Pe.castShadow=!0,q.add(Pe);const Ye=5;for(let Xe=0;Xe<Ye;Xe+=1){const yt=Xe/Ye*Math.PI*2+n(),At=Xe===0?0:.9*ce,xt=new Oe(Ee,I[Math.floor(n()*I.length)]),Ut=(Xe===0?1.45:.95+n()*.35)*ce;xt.scale.set(Ut,Ut*.85,Ut),xt.position.set(Math.cos(yt)*At,_e+(Xe===0?.6:.1+n()*.5)*ce,Math.sin(yt)*At),xt.castShadow=!0,xt.receiveShadow=!0,q.add(xt)}return e.add(q),f.push({x:k,z:ie,r:.45*ce}),q},Fe=[],Et=[[-15,-9,1.25],[13,-13,1.3],[-18,9,1.1],[17,12,1.15],[-5,-16,1],[6,-17,1.05],[-13,15,1]];for(const[k,ie,ce]of Et)We(k,ie,ce,ve),Fe.push({x:k,z:ie,r:3.6*ce});const pt=[],Je=[[-15,-2],[16,-4],[-7,15],[8,14]];for(const[k,ie]of Je){const ce=We(k,ie,.85,[Be,ft]),I=[];for(let q=0;q<5;q+=1){const le=q/5*Math.PI*2+.3,_e=new Oe(et,ke);_e.position.set(Math.cos(le)*1.1,1.9+q%2*.5,Math.sin(le)*1.1),_e.castShadow=!0,ce.add(_e),I.push(_e)}pt.push({x:k,z:ie,fruits:I})}const ot=i==="low"?140:i==="medium"?240:340,Ht=new Tr(1,3,7).translate(0,1.5,0),Ge=new jr(Ht,new nt({color:4153148,roughness:.9,flatShading:!0}),ot*2);let Tt=0;for(let k=0;k<ot;k+=1){const ie=n()*Math.PI*2,ce=27+Math.pow(n(),.8)*60,I=Math.cos(ie)*ce,q=Math.sin(ie)*ce,le=pi(I,q);if(le>30)continue;const _e=1.2+n()*1.6;for(let Pe=0;Pe<2;Pe+=1)P.compose(new X(I,le+Pe*_e*1.3-.3,q),b.identity(),new X(_e*(1-Pe*.3),_e*(1-Pe*.15),_e*(1-Pe*.3))),Ge.setMatrixAt(Tt,P),Tt+=1}Ge.count=Tt,Ge.castShadow=!0,e.add(Ge);const Ct=i==="low"?300:i==="medium"?700:1200,wt=new jr(new Tr(.08,.5,4).translate(0,.25,0),new nt({color:9413466,roughness:1}),Ct);let W=0;for(let k=0;k<Ct;k+=1){const ie=(n()-.5)*50,ce=(n()-.5)*50;let I=!0;for(const le of uh)Math.hypot(ie-le.x,ce-le.z)<le.r+.8&&(I=!1);if(!I||Math.hypot(ie-z,ce-H)<2)continue;N.set((n()-.5)*.5,n()*3,(n()-.5)*.5),b.setFromEuler(N);const q=.6+n()*.9;P.compose(new X(ie,pi(ie,ce),ce),b,new X(q,q,q)),wt.setMatrixAt(W,P),W+=1}wt.count=W,wt.receiveShadow=!0,e.add(wt);const Qe={x:0,z:23},je=new rn(.55,.6,.16,9),it=new jr(je,new nt({map:r,color:13616822,roughness:.95}),40);let Se=0;const rt=[[0,22,0,12],[0,7,0,-2.5],[-1.5,6,-7,3.5],[1.5,6,7,4]];for(const[k,ie,ce,I]of rt){const q=Math.hypot(ce-k,I-ie),le=Math.floor(q/1.25);for(let _e=0;_e<=le&&Se<40;_e+=1){const Pe=_e/Math.max(1,le),Ye=k+(ce-k)*Pe+(n()-.5)*.3,Xe=ie+(I-ie)*Pe;P.compose(new X(Ye,pi(Ye,Xe)+.03,Xe),b.setFromEuler(N.set(0,n()*3,0)),new X(1,1,.85)),it.setMatrixAt(Se,P),Se+=1}}it.count=Se,it.receiveShadow=!0,e.add(it);const Ce=new nt({color:12077359,roughness:.7}),Ve=pi(Qe.x,Qe.z);for(const k of[-1,1]){const ie=new Oe(new rn(.18,.22,3.6,10),Ce);ie.position.set(Qe.x+k*1.7,Ve+1.8,Qe.z),ie.castShadow=!0,e.add(ie),f.push({x:Qe.x+k*1.7,z:Qe.z,r:.3})}const D=new Oe(new $n(4.8,.26,.36),new nt({color:3811874,roughness:.8}));D.position.set(Qe.x,Ve+3.75,Qe.z),D.castShadow=!0,e.add(D);const A=new Oe(new $n(4,.18,.24),Ce);A.position.set(Qe.x,Ve+3.1,Qe.z),e.add(A);const K=new rn(.07,.07,1.4,6).translate(0,.7,0),fe=new jr(K,new nt({color:12034911,roughness:.7}),400);let ae=0;for(let k=0;k<Math.PI*2&&ae<400;k+=.0165){const ie=Math.cos(k)*(gf+1.4),ce=Math.sin(k)*(gf+1.4);Math.abs(ie-Qe.x)<2.3&&ce>0||(P.compose(new X(ie,pi(ie,ce)-.1,ce),b.identity(),new X(1,.8+.3*Math.sin(k*37),1)),fe.setMatrixAt(ae,P),ae+=1)}fe.count=ae,fe.castShadow=!0,e.add(fe);const me=new nt({map:r,color:13222064,roughness:.9}),ye=new nt({color:16773328,emissive:16756832,emissiveIntensity:0}),re=[];[[-5.5,-4],[5.5,-4],[-6,7],[6,8]].forEach(([k,ie],ce)=>{const I=pi(k,ie),q=new Kt;q.position.set(k,I,ie);const le=new Oe(new rn(.35,.45,.3,6),me);le.position.y=.15;const _e=new Oe(new rn(.13,.16,.9,6),me);_e.position.y=.75;const Pe=new Oe(new $n(.5,.45,.5),ye);Pe.position.y=1.42;const Ye=new Oe(new Tr(.55,.42,4),me);Ye.position.y=1.85,Ye.rotation.y=Math.PI/4;for(const Xe of[le,_e,Pe,Ye])Xe.castShadow=!0,q.add(Xe);if(e.add(q),f.push({x:k,z:ie,r:.45}),ce<(i==="low"?2:4)){const Xe=new sh(16756832,0,8,1.8);Xe.position.set(k,I+1.45,ie),e.add(Xe),re.push(Xe)}});const ge=new La({color:9412792,fog:!0});for(let k=0;k<9;k+=1){const ie=k/9*Math.PI*2+.3,ce=new Oe(new Tr(40+n()*30,70+n()*50,5),ge);ce.position.set(Math.cos(ie)*150,20,Math.sin(ie)*150),ce.rotation.y=n()*3,e.add(ce)}const F=new He,oe=new He,ne=(k,ie,ce,I)=>k.copy(F.set(ie)).lerp(oe.set(ce),I),O=new He;let $=0;const j=k=>{const ie=Math.max(0,Math.min(1,k));let ce=0;for(;ce<Ul.length-2&&ie>Ul[ce+1].t;)ce+=1;const I=Ul[ce],q=Ul[ce+1],le=(ie-I.t)/(q.t-I.t),_e=I.elev+(q.elev-I.elev)*le,Pe=I.az+(q.az-I.az)*le,Ye=new X(Math.cos(_e)*Math.sin(Pe),Math.sin(_e),Math.cos(_e)*Math.cos(Pe)*-1);u.position.copy(Ye).multiplyScalar(70),u.target.position.set(0,0,0),ne(u.color,I.sun,q.sun,le),u.intensity=I.sunI+(q.sunI-I.sunI)*le,ne(l.color,I.hemi,q.hemi,le),l.intensity=I.hemiI+(q.hemiI-I.hemiI)*le,ne(o.uZenith.value,I.zenith,q.zenith,le),ne(o.uHorizon.value,I.horizon,q.horizon,le),o.uSunDir.value.copy(Ye),o.uSunColor.value.copy(u.color),ne(O,I.fog,q.fog,le),e.fog instanceof ku&&e.fog.color.copy(O),e.background instanceof He&&e.background.copy(O),ge.color.copy(O).lerp(o.uZenith.value,.35).multiplyScalar(.92),$=rs(.7,.98,ie)};j(0);let ue=0;return{height:pi,pools:U,yuzu:pt,maples:Fe,hearth:{x:z,z:H,stones:Le,light:Q},gate:Qe,obstacles:f,bounds:gf,waterLevel:B0,setDay:j,animate:(k,ie)=>{ue+=k,Q.intensity=5.5+Math.sin(ue*9)*.6+Math.sin(ue*23)*.4,ye.emissiveIntensity=$*2.2;for(const ce of re)ce.intensity=$*(5+Math.sin(ie*7+ce.position.x)*.3);U.forEach((ce,I)=>{G[I]+=k*.02})},sun:u}}const Bn=12,Fl=4,vf=4.3,G0=7.5,TR=.6,AR=1.6,_f=1.8,RR=.22,CR=.75,H0=.0068,bR=2.3,PR=2.7,LR=1.9,Ol=24,IR=2.4,DR=1.8,NR={cooling:.88,day:420,stealEvery:5.5,monkeyGap:55,monkeyMax:2,chill:.1,burn:.003,warn:14,windGap:85},px={cooling:1,day:380,stealEvery:3.8,monkeyGap:40,monkeyMax:2,chill:.16,burn:.004,warn:11,windGap:70},UR={cooling:1.18,day:340,stealEvery:2.7,monkeyGap:30,monkeyMax:3,chill:.22,burn:.005,warn:8,windGap:58},FR=t=>t==="gentle"?NR:t==="brisk"?UR:px,Vo=["pick a yuzu from a yuzu tree","tip the yuzu into a pool","take a warm stone from the hearth","set the stone on a pool rim","hold Rake to sweep up leaves","feed the leaves to the hearth fire"],V0=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`;function OR(t){const e=new O_,n=new Vn(55,16/9,.1,900);t.renderer.toneMappingExposure=1;const i=wR(t,e),r=ER(t,e,i),s=hR(t,e,i),o=lR(t,e,i),a=fR(t,e),l=cR(t,e,i),u=mR(t,e,i),d=iR(t),g=dR(t);e.add(g.group);const p=new X(0,0,15),v=new X().copy(p),S=new X,E=new X,x=new X,c=new X,h=i.pools.map(()=>0);let m=Math.PI,y=0,w=.42,_="play",f=0,M=0,T=0,C=0,P=0,b=0,N=!1,L=[],U=0,G=1,z=0,H=3,B=40,Y=0,Q=H0,pe=!1,Le="",te=0,he=0,Ee=0,Me=0,ve="",Be="",ft=!1,ke=0,et=!1,We=px,Fe=0,Et=0,pt=0,Je=0,ot=0,Ht=0,Ge=0,Tt=0,Ct=!1,wt=0,W=!1,Qe=-1,je=0,it=!1,Se=!1,rt=0,Ce=!1;const Ve=[],D=()=>{let I=0;for(let q=0;q<r.pools.length;q+=1)I+=r.comfort(q);return .8*(I/r.pools.length)+.2*(1-Math.min(s.ground(),40)/40)},A=I=>.22+.022*I,K=()=>{let I=0;for(const q of r.pools)I+=q.warmth;return I/r.pools.length},fe={choosePool(I){let q=0,le=-1;for(let _e=0;_e<r.pools.length;_e+=1){if(_e===I)continue;const Pe=r.comfort(_e)-r.pools[_e].guests*.08+Math.random()*.05;Pe>le&&(le=Pe,q=_e)}return I>=0&&le<r.comfort(I)-r.pools[I].guests*.08?I:q},comfort:I=>r.comfort(I),eat(I){const q=r.eatFruit(I);return q&&_==="play"&&d.play("pick"),q},heart(I,q,le){a.heart(I,q,le),_==="play"&&(P+=2)},squeak(){d.play("squeak")}},ae={fruitiest(){let I=-1;for(let q=0;q<r.pools.length;q+=1)r.pools[q].fruit>0&&(I<0||r.pools[q].fruit>r.pools[I].fruit)&&(I=q);return I},steal(I){return _==="play"&&r.eatFruit(I)},stole(I,q,le){Ht+=1,a.splash(I,q,le,16765503,4),d.play("chatter")}},me=(I,q,le)=>{const _e=u.shoo(I,q,le);if(_e.length===0)return;let Pe=0;for(const Ye of _e)if(ot+=1,P+=15,a.splash(Ye.x,v.y+.8,Ye.z,16777215,8),a.flash(Ye.x,v.y+1.5,Ye.z,16773328,5),Ye.pool>=0)for(let Xe=0;Xe<Ye.fruit;Xe+=1)r.pools[Ye.pool].fruit<es&&(r.addFruit(Ye.pool),Pe+=1);d.play("shoo"),rt=1,de.say(Pe>0?`Shoo! The monkey drops ${Pe} yuzu back into the pool.`:"Shoo! Off it goes, over the fence.",2.5)},ye=()=>{let I=0,q=0,le=0;for(let _e=1;_e<r.pools.length;_e+=1)r.pools[_e].warmth<r.pools[I].warmth&&(I=_e),r.pools[_e].fruit<r.pools[q].fruit&&(q=_e),r.pools[_e].leaves>r.pools[le].leaves&&(le=_e);return u.active()>0?"A monkey is eating the floating yuzu. Rake at it or hurry into it to shoo it away.":l.level()<.3?"The hearth fire is low, so stones warm slowly. Rake up leaves and feed them to it.":r.pools[I].warmth<.6?`Guests are waiting for warmer water. The ${i.pools[I].name.toLowerCase()} needs warm stones.`:r.pools[q].fruit<2?`The ${i.pools[q].name.toLowerCase()} could use some floating yuzu.`:r.pools[le].leaves>2?`Leaves are floating in the ${i.pools[le].name.toLowerCase()}. Rake them out from the rim.`:s.ground()>12?"The paths are covered in leaves. A good rake would tidy the place up.":"Keep every pool warm, fruity and tidy, and more guests will come."},re=I=>I.device==="touch"?"Carry":I.device==="gamepad"?"X":"E",se=I=>I.device==="touch"?"Rake":I.device==="gamepad"?"right trigger":"F or left click",ge=()=>{if(L.length>0)for(let I=0;I<i.pools.length;I+=1){const q=i.pools[I];if(Math.hypot(v.x-q.x,v.z-q.z)<q.r+LR)return{kind:"pool",index:I}}if((L.length<Fl||Fe>0)&&Math.hypot(v.x-i.hearth.x,v.z-i.hearth.z)<PR)return{kind:"hearth",index:0};if(L.length<Fl)for(let I=0;I<i.yuzu.length;I+=1){const q=i.yuzu[I];if(Math.hypot(v.x-q.x,v.z-q.z)<bR)return{kind:"tree",index:I}}return{kind:"none",index:-1}},F=(I,q)=>{const le=re(q);if(I.kind==="pool")return`${le}: tip your basket into the ${i.pools[I.index].name.toLowerCase()}`;if(I.kind==="hearth"){const _e=r.readyStones()>0?l.level()>=mf?"take a hot stone":"take a warm stone":"";return Fe>0?`${le}: feed ${Fe} leaves to the fire${_e?` and ${_e}`:""}`:_e?`${le}: ${_e}`:"The stones are still warming. Feed the fire to speed them up."}return I.kind==="tree"?r.treeFruit(I.index)>0?`${le}: pick a yuzu`:"This tree is bare. Fruit grows back soon.":""},oe=I=>{if(I.kind==="tree")if(r.pickFruit(I.index)){L.push("fruit"),d.play("pick");const q=i.yuzu[I.index];a.splash(q.x,i.height(q.x,q.z)+2.2,q.z,11063402,5),a.flash(q.x,i.height(q.x,q.z)+2.4,q.z,16767088,3),rt=1}else d.play("nope");else if(I.kind==="hearth"){const q=i.height(i.hearth.x,i.hearth.z);let le=!1;Fe>0&&(l.feed(Fe),Et+=Fe,P+=Fe,d.play("stoke"),a.splash(i.hearth.x,q+1,i.hearth.z,16756816,Math.min(16,6+Fe)),a.flash(i.hearth.x,q+1.6,i.hearth.z,16751162,14),de.say(l.level()>=mf?"The fire roars. Stones from it now come out hot.":"The fire takes the leaves and burns brighter.",2.5),Fe=0,Ce=!1,le=!0),L.length<Fl&&r.takeStone()&&(L.push("stone"),l.level()>=mf&&(pt+=1),Me+=1,d.play("stone"),a.splash(i.hearth.x,q+.6,i.hearth.z,16752736,6),le||a.flash(i.hearth.x,q+1.2,i.hearth.z,16742954,4),le=!0),le?rt=1:d.play("nope")}else if(I.kind==="pool"){const q=I.index,le=i.pools[q],_e=[];let Pe=0,Ye=0,Xe=0;for(const xt of L)if(xt==="stone"){const Ut=pt>0;Ut&&(pt-=1,Xe+=1),r.addStone(q,Ut),Ye+=1}else r.pools[q].fruit<es?(r.addFruit(q),Pe+=1):_e.push(xt);L=_e,pt=0,Ee+=Pe,Je+=Ye,P+=Pe*5+Ye*8+Xe*4,Pe+Ye>0&&(rt=1);const yt=le.x+(v.x-le.x)*.7,At=le.z+(v.z-le.z)*.7;Ye>0&&(d.play("hiss"),a.splash(le.cairnX,i.waterLevel+.6,le.cairnZ,16777215,14),a.flash(le.cairnX,i.waterLevel+1.2,le.cairnZ,16747066,Xe>0?10:6)),Pe>0&&(d.play("plop"),a.splash(yt,i.waterLevel+.1,At,12578534,8),a.flash(yt,i.waterLevel+1,At,16769162,4)),_e.length>0?t.hud.say("That pool has all the fruit it can hold. Try another.",3):Ye>0&&Pe===0&&t.hud.say(Xe>0?`Hot stones: the ${le.name.toLowerCase()} steams right up.`:`The ${le.name.toLowerCase()} steams up.`,2)}else d.play("nope");g.showBasket(L)},ne={pos:new X(15,9.5,21),at:new X(-1,.2,-2)},O=(I,q)=>{E.lerp(c.set(v.x,v.y+1.3,v.z),q?1:Math.min(1,I*8));const le=8.5,_e=Math.cos(w)*le;x.set(E.x+Math.sin(y)*_e,E.y+Math.sin(w)*le,E.z+Math.cos(y)*_e);const Pe=i.height(x.x,x.z)+.7;x.y<Pe&&(x.y=Pe),x.y<i.waterLevel+.7&&(x.y=i.waterLevel+.7),n.position.copy(x),n.lookAt(E)},$=(I,q)=>{x.copy(n.position).lerp(ne.pos,Math.min(1,I*1.5*q)),n.position.copy(x),E.lerp(ne.at,Math.min(1,I*1.5*q)),n.lookAt(E)},j=(I,q)=>{T+=I,i.animate(I,T),o.soaking(h),r.pools.forEach((le,_e)=>{le.guests=h[_e],le.leaves=s.inPool(_e)}),r.update(I,T,q?Q*(1+C*.4):0,l.reheat()),l.update(I,T,q?We.burn*(1+C*.5):0),o.update(I,T,v.x,v.z,fe),u.update(I,T,We.stealEvery,ae),s.update(I,T,.35+Math.sin(T*.2)*.25),a.update(I)},ue=()=>{_="over",a.beacon(0,0,0,!1),a.flurry(0),d.gale(0),t.hud.counter("wind","",null),d.play(N?"win":"lose");const I=[{label:"Guests welcomed",value:`${o.count()} of ${Bn}`},{label:"Time",value:V0(M)},{label:"Yuzu floated",value:String(Ee)},{label:"Warm stones carried",value:String(Me)},{label:"Leaves raked",value:String(he)},{label:"Monkeys shooed",value:`${ot} (${Ht} yuzu lost)`}];t.end({won:N,title:ve,reason:Be,results:I})},de=t.hud,k=()=>{let I=0,q=0,le=Ge<Vo.length;if(Ge===0){let _e=1/0;i.yuzu.forEach((Pe,Ye)=>{const Xe=Math.hypot(Pe.x-v.x,Pe.z-v.z);r.treeFruit(Ye)>0&&Xe<_e&&(_e=Xe,I=Pe.x,q=Pe.z)}),_e===1/0&&(le=!1)}else if(Ge===1||Ge===3){let _e=1/0;for(const Pe of i.pools){const Ye=Math.hypot(Pe.x-v.x,Pe.z-v.z);Ye<_e&&(_e=Ye,I=Ge===3?Pe.cairnX:Pe.x,q=Ge===3?Pe.cairnZ:Pe.z)}}else Ge===2||Ge===5?(I=i.hearth.x,q=i.hearth.z,Ge===5&&Fe===0&&(le=!1)):le=!1;a.beacon(I,q,Math.max(i.height(I,q),i.waterLevel),le)},ie=i.pools.map(I=>({x:I.x,y:1.6,z:I.z,warmth:0,fruit:0,leaves:0,guests:0,near:!1})),ce={scene:e,camera:n,start(I){pe=I.season==="snow",We=FR(I.difficulty),Q=H0*We.cooling*(pe?1.3:1),Fe=0,Et=0,pt=0,Je=0,ot=0,Ht=0,Ge=0,Tt=0,Ct=!1,wt=0,W=!1,Qe=-1,je=0,it=!1,Se=!1,rt=0,Ce=!1,u.reset(),l.reset(.55),d.gale(0),de.counter("wind","",null),ft=!0,_="play",f=0,M=0,C=0,P=0,b=0,N=!1,L=[],U=0,G=1,z=0,H=2.5,B=35,Y=0,ke=0,et=!1,Le="",he=0,Ee=0,Me=0,v.copy(p),v.y=i.height(v.x,v.z),S.set(0,0,0),m=Math.PI,y=0,w=.42,r.reset(CR),s.reset(),s.spawn(14),o.reset(),a.reset(),g.showBasket(L),i.setDay(0),O(0,!0),de.crosshair(!1),de.say(pe?"First snow in the hills: the pools cool faster today. Start by picking a yuzu from the glowing tree.":"Twelve guests by dusk. Start by picking a yuzu from the glowing tree.",6)},update(I,q){if(M+=I,_==="play"){C=Math.min(1,M/We.day),i.setDay(C),y-=q.look.x,w=Math.max(.12,Math.min(1.2,w-q.look.y));const Xe=-Math.sin(y)*q.move.y+Math.cos(y)*q.move.x,yt=-Math.cos(y)*q.move.y-Math.sin(y)*q.move.x,At=Math.min(1,Math.hypot(Xe,yt));G=Math.min(1,G+I/AR),q.pressed("dash")&&G>=1&&At>.1&&(U=TR,G=0,d.play("step"),a.splash(v.x,v.y+.1,v.z,15327168,5)),U=Math.max(0,U-I),U>0&&me(v.x,v.z,DR);const xt=q.held("primary"),Ut=(U>0?G0:vf)*(xt?.55:1),li=At>.01?Xe/Math.max(1,Math.hypot(Xe,yt))*Ut:0,za=At>.01?yt/Math.max(1,Math.hypot(Xe,yt))*Ut:0;S.x+=(li-S.x)*Math.min(1,I*12),S.z+=(za-S.z)*Math.min(1,I*12),v.x+=S.x*I,v.z+=S.z*I;for(const mt of i.obstacles){const fn=v.x-mt.x,R=v.z-mt.z,V=Math.hypot(fn,R),ee=mt.r+.35;V<ee&&V>1e-4&&(v.x=mt.x+fn/V*ee,v.z=mt.z+R/V*ee)}const or=Math.hypot(v.x,v.z);or>i.bounds&&(v.x*=i.bounds/or,v.z*=i.bounds/or),v.y=i.height(v.x,v.z);const wo=Math.hypot(S.x,S.z);if(wo>.3){let fn=Math.atan2(S.x,S.z)-m;for(;fn>Math.PI;)fn-=Math.PI*2;for(;fn<-Math.PI;)fn+=Math.PI*2;m+=fn*Math.min(1,I*12)}te=Math.min(1,wo/vf);const Oi=v.x+Math.sin(m)*1.1,Qn=v.z+Math.cos(m)*1.1;if(z-=I,xt&&z<=0){z=RR;const mt=s.rake(Oi,Qn,_f);d.play("rake"),mt>0&&(he+=mt,P+=mt,Fe=Math.min(Ol,Fe+mt),a.splash(Oi,v.y+.2,Qn,15245408,Math.min(6,mt+1)),a.flash(Oi,v.y+.8,Qn,16756832,1.5+Math.min(3,mt)),Fe>=Ol&&!Ce&&(Ce=!0,de.say("Your leaf sack is full. Feed it to the hearth fire.",3))),me(Oi,Qn,IR)}a.ring.visible=xt,a.ring.position.set(Oi,Math.max(i.height(Oi,Qn),i.waterLevel)+.06,Qn),a.ring.scale.setScalar(_f),a.ringMaterial.opacity=xt?.35+Math.sin(T*12)*.1:0;const Ba=ge(),Vr=F(Ba,q);if(Vr!==Le&&(Le=Vr,Vr&&de.say(Vr,2.5)),q.pressed("use")&&oe(Ba),Y+=I*(.12+C*.35+o.count()*.015)*(pe?1.15:1),Y>=1){const mt=Math.floor(Y);s.spawn(mt),Y-=mt}B-=I,B<=0&&(B=32+Math.random()*18-C*10,s.spawn(8+Math.floor(C*10)),de.say("A gust shakes the maples. Leaves are coming down.",3));const ar=o.count();if(!Ct&&(ar>=3||M>85)&&(Ct=!0,Tt=0,de.say("A snow monkey is coming down off the ridge for your yuzu. Rake at it or hurry into it to shoo it.",5),d.play("warn")),Ct){Tt-=I;const mt=Math.min(We.monkeyMax,ar>=9?3:ar>=6?2:1);Tt<=0&&(Tt=We.monkeyGap*(.8+Math.random()*.4)*(1-C*.3),u.active()<mt&&(u.spawn(),d.play("chatter")))}if(!W&&(ar>=5||M>150)&&(W=!0,wt=4),!Se&&ar>=9&&(Se=!0,it=!0,Qe=We.warn+4,wt=We.windGap,u.spawn(),d.play("warn"),de.say(`The evening chill is coming: the coldest wind of the day in ${Math.ceil(Qe)} s, and the monkeys are bold. Warm every pool now.`,6)),W&&Qe<0&&(wt-=I,wt<=0&&(Qe=We.warn,wt=We.windGap*(.85+Math.random()*.3),d.play("warn"),de.say(`A cold wind is coming off the peak in ${Math.ceil(Qe)} s. A pool kept very warm loses only half.`,4))),Qe>=0&&(Qe-=I,de.counter("wind","Cold wind",`in ${Math.max(0,Math.ceil(Qe))} s`),d.gale(.15),Qe<0)){const mt=We.chill*(it?1.25:1);for(let fn=0;fn<r.pools.length;fn+=1){r.chill(fn,mt);const R=i.pools[fn];a.flash(R.x,i.waterLevel+1.5,R.z,10277119,8),a.splash(R.x,i.waterLevel+.4,R.z,15135999,10)}l.chill(mt*.6),s.spawn(8+Math.floor(C*8)),je=it?10:7,it=!1,d.play("chill"),de.counter("wind","",null),de.say("The cold wind hits. Get warm stones into the coldest pools.",3.5)}je=Math.max(0,je-I);const Ga=Math.min(1,je/3);if(a.flurry(Ga),Qe<0&&d.gale(Ga),H-=I,H<=0)if(D()>=A(o.count())&&o.count()<Bn){o.arrive(),P+=25,d.play("arrive"),H=10+o.count()*1,ke=0;const mt=o.count();a.flash(i.gate.x,i.height(i.gate.x,i.gate.z)+2,i.gate.z-1,16769184,6),de.say(mt===1?"Your first guest pads in through the gate.":mt===Bn?"Twelve guests. The spring is full.":`Guest ${mt} has arrived.`,3)}else H=2,ke+=2,ke>=18&&o.count()<Bn&&(ke=0,de.say(ye(),5));!et&&K()<.3&&(et=!0,de.say("The pools are cooling fast. Fetch warm stones from the hearth.",5),d.play("nope")),et&&K()>.5&&(et=!1);const cc=Ge;Ge===0&&(L.includes("fruit")||Ee>0)&&(Ge=1),Ge===1&&Ee>0&&(Ge=2),Ge===2&&Me>0&&(Ge=3),Ge===3&&Je>0&&(Ge=4),Ge===4&&(Fe>=5||Et>0)&&(Ge=5),Ge===5&&Et>0&&(Ge=6),Ge!==cc&&(d.play("lesson"),Ge<Vo.length?de.say(Ge===4?`Good. Now hold Rake (${se(q)}) to sweep up leaves into your sack.`:`Good. Next, ${Vo[Ge]}.`,4):de.say("You know every job now. Keep the spring warm, fruity and tidy, and welcome twelve guests by dusk.",5)),k();for(let mt=0;mt<r.pools.length;mt+=1)P+=I*h[mt]*r.comfort(mt)*.6;b=Math.max(b,Math.min(1,o.count()/Bn)),o.count()>=Bn?(N=!0,_="sunset",f=0,P+=100+Math.floor((1-C)*200),ve="A full spring at dusk",Be=`Twelve capybaras soaking by ${V0(M)}. The picture of the spring goes on the wall.`):K()<=.001?(N=!1,ve="The pools went cold",Be=`With no warm water left, the ${o.count()} guests padded home to sleep. Keep the stones coming.`,ue()):C>=1&&(N=!1,_="photo",f=0,ve="Dusk on the spring",Be=`The sun set with ${o.count()} of ${Bn} guests soaking. A quiet picture of the spring, and tomorrow is another day.`),O(I,!1)}else _==="sunset"?(a.beacon(0,0,0,!1),a.flurry(0),d.gale(0),de.counter("wind","",null),f+=I,C=Math.min(1,C+I*.4),i.setDay(C),te=0,a.ring.visible=!1,$(I,1),C>=1&&f>2&&(_="photo",f=0)):_==="photo"&&(f+=I,te=0,a.ring.visible=!1,$(I,2),f>.75&&f-I<=.75&&d.play("shutter"),f>1.8&&ue());j(I,_==="play"),g.group.position.copy(v),g.group.rotation.y=m,rt=Math.max(0,rt-I*4);const le=Math.sin(rt*Math.PI)*.12;g.group.scale.set(1+le*.6,1-le,1+le*.6),g.pose(I,te,_==="play"&&q.held("primary"),T),d.update(I,o.count()/Bn,Math.max(0,(C-.7)/.3),te),de.objective(Ge<Vo.length&&_==="play"?`Welcome ${Bn} capybaras: ${o.count()} of ${Bn}. Next: ${Vo[Ge]}`:`Welcome capybaras before dusk: ${o.count()} of ${Bn}`),de.meter("warmth","Spring warmth",K()),de.meter("fire","Hearth fire",l.level()),de.meter("cozy","Coziness",Math.min(1,D())),de.meter("day","Daylight",1-C),de.counter("guests","Guests",`${o.count()} / ${Bn}`);const _e=L.filter(Xe=>Xe==="fruit").length,Pe=L.length-_e;de.counter("basket","Basket",L.length===0?"Empty":[_e>0?`${_e} yuzu`:"",Pe>0?`${Pe} stone${Pe>1?"s":""}`:""].filter(Xe=>Xe).join(", ")),de.counter("sack","Leaf sack",`${Fe} / ${Ol}`);const Ye=ge();ie.forEach((Xe,yt)=>{const At=r.pools[yt];Xe.warmth=At.warmth,Xe.fruit=At.fruit,Xe.leaves=At.leaves,Xe.guests=At.guests,Xe.near=Ye.kind==="pool"&&Ye.index===yt}),u.markers(Ve),_R(de.canvas,de.layout(),{camera:n,pools:ie,photo:_==="photo"?Math.min(1,f/1.8):_==="sunset"?0:-1,reducedMotion:t.reducedMotion,monkeys:_==="play"?Ve:[],frost:_==="play"?Math.max(Math.min(1,je/4),Qe>=0?.25:0):0})},idle(I){if(_==="over")$(I,1);else{y+=I*.06,w=.45,E.set(0,.5,-2);const q=22;n.position.set(Math.sin(y)*q,9,-2+Math.cos(y)*q),n.lookAt(E)}j(I,!1),g.pose(I,0,!1,T),d.update(I,ft?o.count()/Bn:.3,_==="over"?1:0,0),vR(t.hud.canvas)},snapshot(){return{score:Math.max(0,Math.floor(P)),progress:b,health:Math.max(0,Math.min(1,K())),stats:{moveSpeed:vf,hurrySpeed:G0,basketCapacity:Fl,carrying:L.length,rakeReach:_f,guests:o.count(),warmStonesReady:r.readyStones(),coolingPerMinute:Math.round(Q*60*1e3)/1e3,coziness:Math.round(D()*100)/100,nextGuestNeeds:Math.round(A(o.count())*100)/100,groundLeaves:s.ground(),poolFruit:r.pools.reduce((I,q)=>I+q.fruit,0),poolLeaves:r.pools.reduce((I,q)=>I+q.leaves,0),hearthFire:Math.round(l.level()*100)/100,leafSack:Fe,leafSackSize:Ol,hotStonesCarried:pt,monkeys:u.active(),monkeysShooed:ot,yuzuStolen:Ht,coldWindIn:Qe>=0?Math.round(Qe*10)/10:-1,lesson:Ge,dayLength:We.day,coldestPool:r.pools.reduce((I,q,le)=>q.warmth<r.pools[I].warmth?le:I,0),barestPool:r.pools.reduce((I,q,le)=>q.fruit<r.pools[I].fruit?le:I,0),leafiestPool:r.pools.reduce((I,q,le)=>q.leaves>r.pools[I].leaves?le:I,0),coldestWarmth:Math.round(Math.min(...r.pools.map(I=>I.warmth))*100)/100}}}};r.reset(.9);for(let I=0;I<i.pools.length;I+=1)r.addFruit(I),r.addFruit(I);for(let I=0;I<5;I+=1)o.arrive();return i.setDay(.15),s.spawn(20),g.group.position.set(0,i.height(0,15),15),g.group.rotation.y=Math.PI,n.position.set(0,9,20),n.lookAt(0,.5,-2),ce}const kR={title:"Capybara Springs",tagline:"A warm mountain spring, one autumn day, and as many capybaras as it can hold.",briefing:"Float yuzu in the pools, carry warm stones from the hearth and rake the falling maple leaves into the fire. The nicer the spring, the more capybaras wander in. Shoo the snow monkeys off the fruit, ride out the cold winds and welcome twelve before dusk.",theme:{accent:"#f29a4a",ink:"#fbf3e4",surface:"#1f2a2e"},actions:{use:"Carry",primary:"Rake",dash:"Hurry"},options:[{id:"difficulty",label:"Difficulty",choices:[{id:"steady",label:"Steady"},{id:"gentle",label:"Gentle"},{id:"brisk",label:"Brisk"}]},{id:"season",label:"Season",choices:[{id:"autumn",label:"Autumn"},{id:"snow",label:"First snow"}]}],setup:OR},zR=["primary","secondary","jump","dash","use"],W0=[["Move","W A S D or arrow keys"],["Look","Mouse, or I J K L"]],X0={primary:{keyboard:"Left mouse button or F",controller:"Right trigger"},secondary:{keyboard:"Right mouse button or G",controller:"Left trigger"},jump:{keyboard:"Space",controller:"A"},dash:{keyboard:"Shift",controller:"B"},use:{keyboard:"E",controller:"X"}},kl={KeyF:"primary",KeyG:"secondary",Space:"jump",ShiftLeft:"dash",ShiftRight:"dash",KeyE:"use"},BR={7:"primary",6:"secondary",0:"jump",1:"dash",2:"use"},xf=56,GR=.16;class HR{constructor(e){this.options=e,this.move={x:0,y:0},this.look={x:0,y:0},this.device="keyboard",this.keys=new Set,this.mouseButtons=new Set,this.touchHeld=new Set,this.tapped=new Set,this.lookPending={x:0,y:0},this.heldNow=new Set,this.heldBefore=new Set,this.stickId=null,this.stickOrigin={x:0,y:0},this.stickVector={x:0,y:0},this.lookTouches=new Map,this.padPauseHeld=!1,this.sawTouch=!1;const{surface:n}=e;window.addEventListener("keydown",r=>{if(r.code==="Escape"||r.code==="KeyP"){e.onPause();return}this.keys.add(r.code),this.tapped.add(r.code),this.device="keyboard",(r.code.startsWith("Arrow")||r.code==="Space")&&r.preventDefault()}),window.addEventListener("keyup",r=>this.keys.delete(r.code)),window.addEventListener("blur",()=>this.releaseAll()),n.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&!this.sawTouch&&(this.sawTouch=!0,this.device="touch",e.onTouch())},!0),n.addEventListener("pointerdown",r=>{if(r.pointerType==="touch"){this.sawTouch||(this.sawTouch=!0,e.onTouch()),this.device="touch";const s=n.getBoundingClientRect();this.stickId===null&&r.clientX-s.left<s.width*.45?(this.stickId=r.pointerId,this.stickOrigin={x:r.clientX,y:r.clientY},this.stickVector={x:0,y:0},e.onStick({x:r.clientX-s.left,y:r.clientY-s.top,dx:0,dy:0})):this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY})}else this.device="keyboard",this.mouseButtons.add(r.button);try{n.setPointerCapture(r.pointerId)}catch{}}),n.addEventListener("pointermove",r=>{if(r.pointerType==="touch")if(r.pointerId===this.stickId){const s=r.clientX-this.stickOrigin.x,o=r.clientY-this.stickOrigin.y,a=Math.hypot(s,o)||1,l=Math.min(a,xf);this.stickVector={x:s/a*(l/xf),y:-o/a*(l/xf)};const u=n.getBoundingClientRect();e.onStick({x:this.stickOrigin.x-u.left,y:this.stickOrigin.y-u.top,dx:s/a*l,dy:o/a*l})}else{const s=this.lookTouches.get(r.pointerId);s&&(this.lookPending.x+=(r.clientX-s.x)*.006,this.lookPending.y-=(r.clientY-s.y)*.006,this.lookTouches.set(r.pointerId,{x:r.clientX,y:r.clientY}))}else(document.pointerLockElement===n||this.mouseButtons.size>0)&&(this.lookPending.x+=r.movementX*.0024,this.lookPending.y-=r.movementY*.0024)});const i=r=>{r.pointerType==="touch"?(r.pointerId===this.stickId&&(this.stickId=null,this.stickVector={x:0,y:0},e.onStick(null)),this.lookTouches.delete(r.pointerId)):this.mouseButtons.delete(r.button)};n.addEventListener("pointerup",i),n.addEventListener("pointercancel",i)}setTouchAction(e,n){this.device="touch",n?this.touchHeld.add(e):this.touchHeld.delete(e)}releaseAll(){this.keys.clear(),this.tapped.clear(),this.mouseButtons.clear(),this.touchHeld.clear(),this.stickId=null,this.stickVector={x:0,y:0},this.lookTouches.clear(),this.lookPending={x:0,y:0},this.options.onStick(null)}beginFrame(e){var p,v;const n=this.keys;let i=(n.has("KeyD")||n.has("ArrowRight")?1:0)-(n.has("KeyA")||n.has("ArrowLeft")?1:0),r=(n.has("KeyW")||n.has("ArrowUp")?1:0)-(n.has("KeyS")||n.has("ArrowDown")?1:0),s=this.lookPending.x+((n.has("KeyL")?1:0)-(n.has("KeyJ")?1:0))*2.2*e,o=this.lookPending.y+((n.has("KeyI")?1:0)-(n.has("KeyK")?1:0))*1.6*e;this.lookPending={x:0,y:0};const a=new Set(this.touchHeld);for(const S of n)kl[S]&&a.add(kl[S]);for(const S of this.tapped)kl[S]&&a.add(kl[S]);this.tapped.clear(),this.mouseButtons.has(0)&&a.add("primary"),this.mouseButtons.has(2)&&a.add("secondary"),i+=this.stickVector.x,r+=this.stickVector.y;let l=[];try{typeof navigator.getGamepads=="function"&&(l=navigator.getGamepads())}catch{}let u=!1;for(const S of l){if(!S||!S.connected)continue;const E=w=>Math.abs(S.axes[w]??0)>GR?S.axes[w]:0,x=E(0),c=E(1),h=E(2),m=E(3);let y=x!==0||c!==0||h!==0||m!==0;i+=x,r-=c,s+=h*2.6*e,o-=m*1.8*e;for(const[w,_]of Object.entries(BR))(p=S.buttons[Number(w)])!=null&&p.pressed&&(a.add(_),y=!0);(v=S.buttons[9])!=null&&v.pressed&&(u=!0),y&&(this.device="gamepad")}u&&!this.padPauseHeld&&this.options.onPause(),this.padPauseHeld=u;const d=Math.hypot(i,r);d>1&&(i/=d,r/=d);const g=this.options.sensitivity();this.move={x:i,y:r},this.look={x:s*g,y:o*g*(this.options.invertY()?-1:1)},this.heldBefore=this.heldNow,this.heldNow=a}held(e){return this.heldNow.has(e)}pressed(e){return this.heldNow.has(e)&&!this.heldBefore.has(e)}}const VR=[],yf={items:VR},Y0=yf==null?void 0:yf.items,Sp=(Array.isArray(Y0)?Y0:[]).filter(t=>!!t&&typeof t.id=="string"&&typeof t.kind=="string"),WR=new Set(Sp.map(t=>t.id)),q0=Sp.some(t=>t.kind==="coin"),zl={volume:.8,sensitivity:1,invertY:!1,quality:"high",reducedMotion:!1},XR={low:1,medium:1.5,high:2},YR={low:1e6,medium:16e5,high:16e5},ch=new Set,Tn=t=>(t&&ch.size<4e3&&ch.add(t.slice(0,300)),t);Object.defineProperty(window,"__shownText",{value:()=>[...ch],writable:!1,configurable:!1});function Ae(t,e={},n=[]){const i=document.createElement(t);for(const[r,s]of Object.entries(e))r==="text"?i.textContent=String(s):r==="onclick"?i.addEventListener("click",s):r==="oninput"?i.addEventListener("input",s):s!==!1&&s!==null&&s!==void 0&&i.setAttribute(r,s===!0?"":String(s));for(const r of n)r&&i.append(r);return i}async function qR(t,e){var ne;await kx();let n={...zl},i={},r=0;try{const O=JSON.parse(pn.loadSaved()||"{}");if(O&&typeof O=="object"){const $=O.settings||{};n={volume:typeof $.volume=="number"?Math.min(1,Math.max(0,$.volume)):zl.volume,sensitivity:typeof $.sensitivity=="number"?Math.min(3,Math.max(.2,$.sensitivity)):zl.sensitivity,invertY:$.invertY===!0,quality:["low","medium","high"].includes($.quality)?$.quality:zl.quality,reducedMotion:typeof $.reducedMotion=="boolean"?$.reducedMotion:window.matchMedia("(prefers-reduced-motion: reduce)").matches},O.store&&typeof O.store=="object"&&(i=O.store),typeof O.best=="number"&&Number.isFinite(O.best)&&(r=Math.max(0,Math.floor(O.best)))}}catch{}const s=()=>pn.save(JSON.stringify({settings:n,store:i,best:r})),o=new URLSearchParams(window.location.search),a=o.has("preview"),l=o.has("still"),u=Ae("canvas",{id:"toki-view",tabindex:0}),d=Ae("canvas",{id:"toki-hud-canvas"}),g=Ae("div",{class:"toki-objective"}),p=Ae("div",{class:"toki-meters"}),v=Ae("div",{class:"toki-counters"}),S=Ae("div",{class:"toki-say",role:"status"}),E=Ae("div",{class:"toki-crosshair",hidden:!0}),x=Ae("div",{class:"toki-say-room"},[S]),c=Ae("div",{id:"toki-hud"},[g,p,v,x,E]),h=Ae("div",{class:"toki-safe"}),m=Ae("div",{class:"toki-stick",hidden:!0},[Ae("div",{class:"toki-knob"})]),y=Ae("div",{class:"toki-touch-buttons",hidden:!0}),w=Ae("button",{id:"toki-pause-button",type:"button","aria-label":"Pause",text:"II",hidden:!0,onclick:()=>Ct()}),_=Ae("div",{id:"toki-screen",hidden:!0}),f=Ae("div",{id:"toki-shell"},[u,d,c,m,y,w,_,h]);f.style.setProperty("--accent",t.theme.accent),f.style.setProperty("--ink",t.theme.ink),f.style.setProperty("--surface",t.theme.surface),e.replaceChildren(f),document.title=t.title;const M=new tR({canvas:u,antialias:n.quality!=="low",powerPreference:"high-performance"});M.shadowMap.enabled=n.quality!=="low",M.shadowMap.type=c_,M.toneMapping=op,M.info.autoReset=!1;let T=1,C=0,P=!1;const b=()=>{const O=Math.max(1,(e.clientWidth||1)*(e.clientHeight||1)),$=Math.sqrt(YR[n.quality]/O),j=Math.min(window.devicePixelRatio||1,XR[n.quality],$)*T;Math.abs(j-M.getPixelRatio())>.01&&M.setPixelRatio(j)};b();const N=new AudioContext,L=N.createGain(),U=N.createAnalyser();U.fftSize=512,L.gain.value=n.volume,L.connect(U),U.connect(N.destination);const G=new Float32Array(U.fftSize);let z=0;const H=new Map,B=new Map;let Y=0,Q=null,pe=!1;const Le=[],te=()=>{const O=f.getBoundingClientRect(),$=e.clientWidth||1,j=e.clientHeight||1,ue=Ut=>{const li=Ut.getBoundingClientRect();return li.width<1||li.height<1?null:Object.freeze({left:Math.floor(li.left-O.left),top:Math.floor(li.top-O.top),right:Math.ceil(li.right-O.left),bottom:Math.ceil(li.bottom-O.top)})},de=window.getComputedStyle(h),k=Ut=>Math.max(0,Math.round(parseFloat(Ut)||0)),ie=Object.freeze({top:k(de.paddingTop),right:k(de.paddingRight),bottom:k(de.paddingBottom),left:k(de.paddingLeft)}),ce=window.getComputedStyle(f).getPropertyValue("--toki-shape").trim(),I=ue(g),q=ue(p),le=ue(v),_e=ue(x),Pe=ue(y),Ye=ue(w);let Xe=ie.left,yt=ie.top,At=$-ie.right,xt=j-ie.bottom;for(const Ut of[I,Ye,le,q,_e])Ut&&(Ut.top+Ut.bottom<j?yt=Math.max(yt,Ut.bottom):xt=Math.min(xt,Ut.top));return Pe&&Pe.top<xt&&Pe.bottom>yt&&((Pe.left-Xe)*(xt-yt)>=(At-Xe)*(Pe.top-yt)?At=Math.min(At,Pe.left):xt=Pe.top),At=Math.max(Xe,At),xt=Math.max(yt,xt),Object.freeze({width:$,height:j,shape:ce==="upright"||ce==="short"?ce:"wide",touch:!w.hidden,inset:ie,objective:I,meters:q,counters:le,say:_e,actions:Pe,pause:Ye,free:Object.freeze({left:Xe,top:yt,right:At,bottom:xt})})},he={layout(){return Q??(Q=te())},onLayout(O){typeof O=="function"&&Le.length<8&&Le.push(O)},objective(O){g.textContent!==O&&(Q=null),g.textContent=Tn(O),g.hidden=!O},meter(O,$,j){let ue=H.get(O);if(j===null){ue==null||ue.row.remove(),H.delete(O),Q=null;return}if(!ue){Q=null;const de=Ae("div",{class:"toki-meter-fill"}),k=Ae("div",{class:"toki-meter"},[Ae("span",{text:Tn($)}),Ae("div",{class:"toki-meter-track"},[de])]);p.append(k),ue={row:k,fill:de},H.set(O,ue)}ue.fill.style.width=`${Math.round(Math.min(1,Math.max(0,j))*100)}%`},counter(O,$,j){let ue=B.get(O);if(j===null){ue==null||ue.row.remove(),B.delete(O),Q=null;return}if(!ue){Q=null;const de=Ae("strong"),k=Ae("div",{class:"toki-counter"},[Ae("span",{text:Tn($)}),de]);v.append(k),ue={row:k,value:de},B.set(O,ue)}ue.value.textContent!==j&&((ue.value.textContent||"").length!==j.length&&(Q=null),ue.value.textContent=Tn(j))},say(O,$=4){S.textContent=Tn(O),S.hidden=!O,Q=null,window.clearTimeout(Y),O&&(Y=window.setTimeout(()=>{S.hidden=!0,Q=null},$*1e3))},crosshair(O){E.hidden=!O},canvas:d},Ee=()=>{var O;he.objective("");for(const $ of[...H.keys()])he.meter($,"",null);for(const $ of[...B.keys()])he.counter($,"",null);he.say(""),he.crosshair(!1),(O=d.getContext("2d"))==null||O.clearRect(0,0,d.width,d.height)};let Me=a?"preview":"title",ve=!1,Be={title:"",reason:"",results:[],newBest:!1};const ft=(O,$)=>typeof O=="string"||typeof O=="number"?String(O).replace(/\s+/g," ").trim().slice(0,$):"",ke={renderer:M,audio:{ctx:N,out:L},hud:he,owns:O=>WR.has(O)&&pn.owns(O),get quality(){return n.quality},get reducedMotion(){return n.reducedMotion},canvas2d(O,$){const j=document.createElement("canvas");return j.width=Math.max(1,Math.min(4096,Math.floor(O))),j.height=Math.max(1,Math.min(4096,Math.floor($))),j},end(O){if(Me!=="playing")return;Me="ended",ve=!!(O!=null&&O.won),We.releaseAll(),pt();const $=Math.max(0,Math.floor(Je.snapshot().score||0)),j=(Array.isArray(O==null?void 0:O.results)?O.results:[]).slice(0,6).map(de=>({label:ft(de==null?void 0:de.label,24),value:ft(de==null?void 0:de.value,24)})).filter(de=>de.label&&de.value),ue=$>r;ue&&(r=$,s()),Be={title:ft(O==null?void 0:O.title,40),reason:ft(O==null?void 0:O.reason,160),results:j,newBest:ue},pn.gameOver($,ve),fe("ended")},store:{get:O=>i[O],set(O,$){O.length>32||Object.keys(i).length>=16&&!(O in i)||(i[O]=typeof $=="string"?$.slice(0,120):$,s())}}};if(a){const O=(o.get("preview")||"").split(",").filter(Boolean);pn.setOwnedForPreview(O),c.hidden=!0;const $=new O_;$.background=new He(1645345),$.add(new K_(14673663,2105898,1.1));const j=new oh(16777215,2.4);j.position.set(3,5,4),j.castShadow=!0,$.add(j);const ue=new oh(10467327,1.2);ue.position.set(-4,2,-3),$.add(ue);const de=new Oe(new go(1.6,48),new nt({color:2369070,roughness:.9}));de.rotation.x=-Math.PI/2,de.receiveShadow=!0,$.add(de);const k=t.preview?t.preview(ke,O):new Kt,ie=new Gr().setFromObject(k),ce=ie.getSize(new X),I=ie.getCenter(new X),q=1.5/Math.max(ce.x,ce.y,ce.z,.001),le=new Kt;k.position.sub(I),le.add(k),le.scale.setScalar(q),le.position.y=ce.y*q/2+.02,$.add(le);const _e=new Vn(38,1,.1,50);_e.position.set(2.1,1.5,2.6),_e.lookAt(0,.7,0);const Pe=()=>{const yt=e.clientWidth||1,At=e.clientHeight||1;M.setSize(yt,At,!1),_e.aspect=yt/At,_e.updateProjectionMatrix()};new ResizeObserver(Pe).observe(e),Pe();let Ye=0;const Xe=yt=>{l||(le.rotation.y=yt*6e-4),M.info.reset(),M.render($,_e),Ye+=1,pn.report({phase:"preview",score:0,progress:0,health:1,stats:{},tick:Ye,runSeconds:0,fps:0,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:!0,audioPeak:0,camera:[_e.position.x,_e.position.y,_e.position.z],yaw:0,pitch:0,device:"keyboard"}),Ye===3&&pn.ready(),window.requestAnimationFrame(Xe)};window.requestAnimationFrame(Xe);return}const et=zR.filter(O=>typeof t.actions[O]=="string"),We=new HR({surface:u,sensitivity:()=>n.sensitivity,invertY:()=>n.invertY,onPause:()=>{Me==="playing"?Ct():Me==="paused"&&je==="pause"&&wt()},onTouch:()=>{it=!0,Se()},onStick:O=>{m.hidden=!O,O&&(m.style.left=`${O.x}px`,m.style.top=`${O.y}px`,m.firstElementChild.style.transform=`translate(${O.dx}px, ${O.dy}px)`)}});for(const O of et){const $=Ae("button",{type:"button",class:`toki-touch toki-touch-${O}`,text:Tn(t.actions[O])}),j=ue=>de=>{de.preventDefault(),We.setTouchAction(O,ue)};$.addEventListener("pointerdown",j(!0));for(const ue of["pointerup","pointercancel","pointerleave"])$.addEventListener(ue,j(!1));y.append($)}let Fe=!1;const Et=()=>{var O;if(We.device==="keyboard")try{const $=u.requestPointerLock();(O=$==null?void 0:$.catch)==null||O.call($,()=>{})}catch{}},pt=()=>{document.pointerLockElement&&document.exitPointerLock(),Fe=!1};document.addEventListener("pointerlockchange",()=>{document.pointerLockElement===u?Fe=!0:Fe&&Me==="playing"&&(Fe=!1,Ct())}),document.addEventListener("visibilitychange",()=>{document.hidden&&Me==="playing"&&Ct()}),u.addEventListener("pointerdown",O=>{window.focus(),Me==="playing"&&O.pointerType==="mouse"&&Et()});const Je=t.setup(ke),ot={};for(const O of t.options||[])ot[O.id]=((ne=O.choices[0])==null?void 0:ne.id)??"";let Ht=0,Ge=0;const Tt=()=>{Ee(),We.releaseAll(),Je.start({...ot}),Ht=0,Ge=0,z=0,Me="playing",fe(null),N.resume(),pn.gameplayStart(),Et(),P=!1,C=0},Ct=()=>{Me==="playing"&&(Me="paused",We.releaseAll(),pt(),N.suspend(),fe("pause"))},wt=()=>{Me==="paused"&&(Me="playing",fe(null),N.resume(),Et())},W=()=>{Ee(),Me="title",N.resume(),fe("title")};pn.onPause(()=>Ct()),pn.onContinue(()=>{Me!=="ended"||ve||!q0||!Je.resume||(We.releaseAll(),Je.resume(),Me="playing",fe(null),N.resume())}),window.addEventListener("keydown",O=>{O.code!=="Enter"||O.repeat||je!=="title"&&je!=="ended"&&je!=="pause"||(O.preventDefault(),je==="pause"?wt():Tt())});const Qe=O=>{var $;O&&(window.parent===window||($=navigator.userActivation)!=null&&$.hasBeenActive)&&O.focus({preventScroll:!0})};let je=null,it=!1;function Se(){const O=it&&je===null;y.hidden===O&&(Q=null,pe=!0),y.hidden=!O,w.hidden=!O}let rt="title";const Ce=(O,$,j,ue=!1)=>Ae("button",{id:O,type:"button",class:ue?"toki-button toki-primary":"toki-button",text:$,onclick:j}),Ve=(O,$,j,ue)=>Ae("div",{class:"toki-field"},[Ae("span",{class:"toki-label",text:O}),Ae("div",{class:"toki-segmented",role:"group","aria-label":O},$.map(de=>Ae("button",{type:"button",class:"toki-segment","aria-pressed":String(j()===de.id),text:de.label,onclick:()=>{ue(de.id),fe(je)}})))]),D=(O,$,j,ue,de,k)=>{const ie=Ae("input",{type:"range",min:$,max:j,step:ue,value:de,"aria-label":O,oninput:()=>{k(Number(ie.value)),s()}});return Ae("label",{class:"toki-field"},[Ae("span",{class:"toki-label",text:O}),ie])},A=(O,$,j)=>{const ue=Ae("input",{type:"checkbox","aria-label":O,oninput:()=>{j(ue.checked),s()}});return ue.checked=$,Ae("label",{class:"toki-field toki-toggle"},[Ae("span",{class:"toki-label",text:O}),ue])},K=()=>Sp.length>0&&pn.hasStore()?Ce("toki-store","Store",()=>pn.openStore()):null;function fe(O){if(je=O,Se(),_.hidden=O===null,_.dataset.screen=O??"",c.hidden=Me!=="playing"&&Me!=="paused",Q=null,O===null){_.replaceChildren(),Qe(u);return}let $;if(O==="title")$=Ae("div",{class:"toki-panel toki-title"},[Ae("h1",{text:Tn(t.title)}),Ae("p",{class:"toki-tagline",text:Tn(t.tagline)}),Ae("p",{class:"toki-briefing",text:Tn(t.briefing)}),...(t.options||[]).map(j=>Ve(Tn(j.label),j.choices.map(ue=>({id:ue.id,label:Tn(ue.label)})),()=>ot[j.id],ue=>{ot[j.id]=ue})),Ae("div",{class:"toki-row"},[Ce("toki-play","Play",Tt,!0),K(),Ce("toki-settings","Settings",()=>{rt="title",fe("settings")}),Ce("toki-controls","Controls",()=>{rt="title",fe("controls")})])]);else if(O==="pause")$=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Paused"}),Ae("div",{class:"toki-column"},[Ce("toki-resume","Resume",wt,!0),K(),Ce("toki-settings","Settings",()=>{rt="pause",fe("settings")}),Ce("toki-controls","Controls",()=>{rt="pause",fe("controls")}),Ce("toki-restart","Restart",Tt),Ce("toki-title","Quit to title",W)])]);else if(O==="ended"){const j=Math.max(0,Math.floor(Je.snapshot().score||0)),ue=de=>de.toLocaleString("en-US");$=Ae("div",{class:`toki-panel toki-ended ${ve?"toki-won":"toki-lost"}`},[Ae("p",{class:"toki-tagline",text:ve?"Run complete":"Run over"}),Ae("h2",{text:Tn(Be.title)||(ve?"You made it":"Not this time")}),Be.reason?Ae("p",{class:"toki-briefing",text:Tn(Be.reason)}):null,Ae("div",{class:"toki-scoreline"},[Ae("div",{class:"toki-score"},[Ae("span",{class:"toki-label",text:"Score"}),Ae("strong",{text:ue(j)})]),Ae("div",{class:"toki-score toki-best"},[Ae("span",{class:"toki-label",text:Be.newBest?"New best":"Best"}),Ae("strong",{text:ue(Math.max(r,j))})])]),Be.results.length?Ae("dl",{class:"toki-results"},Be.results.flatMap(de=>[Ae("dt",{text:Tn(de.label)}),Ae("dd",{text:Tn(de.value)})])):null,Ae("div",{class:"toki-row"},[Ce("toki-again","Play again",Tt,!0),!ve&&q0&&Je.resume&&pn.hasContinue()?Ce("toki-continue","Continue",()=>pn.offerContinue()):null,K(),Ce("toki-title","Title",W)])])}else if(O==="settings")$=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Settings"}),D("Volume",0,1,.05,n.volume,j=>{n.volume=j,L.gain.value=j}),D("Look sensitivity",.2,3,.1,n.sensitivity,j=>{n.sensitivity=j}),A("Invert look up and down",n.invertY,j=>{n.invertY=j}),Ve("Quality",[{id:"low",label:"Low"},{id:"medium",label:"Medium"},{id:"high",label:"High"}],()=>n.quality,j=>{n.quality=j,M.shadowMap.enabled=j!=="low",T=1,P=!1,C=0,b(),s()}),A("Reduce motion",n.reducedMotion,j=>{n.reducedMotion=j}),Ae("div",{class:"toki-row"},[Ce("toki-back","Back",()=>fe(rt),!0)])]);else{const j=[["Move",W0[0][1],"Left stick"],["Look",W0[1][1],"Right stick"],...et.map(ue=>[t.actions[ue],X0[ue].keyboard,X0[ue].controller]),["Pause","Esc or P","Start"]];$=Ae("div",{class:"toki-panel"},[Ae("h2",{text:"Controls"}),Ae("table",{class:"toki-table"},[Ae("thead",{},[Ae("tr",{},[Ae("th",{text:""}),Ae("th",{text:"Keyboard and mouse"}),Ae("th",{text:"Controller"})])]),Ae("tbody",{},j.map(([ue,de,k])=>Ae("tr",{},[Ae("th",{text:ue}),Ae("td",{text:de}),Ae("td",{text:k})])))]),Ae("p",{class:"toki-hint",text:"Touch: drag the left side of the screen to move and the right side to look. Buttons for the actions appear on the right."}),Ae("p",{class:"toki-hint",text:"If the mouse is not captured, hold a mouse button and drag to look."}),Ae("div",{class:"toki-row"},[Ce("toki-back","Back",()=>fe(rt),!0)])])}_.replaceChildren($),_.scrollTop=0,Qe($.querySelector(".toki-primary"))}const ae=()=>{var j;const O=e.clientWidth||1,$=e.clientHeight||1;b(),M.setSize(O,$,!1),Je.camera.aspect=O/$,Je.camera.updateProjectionMatrix(),d.width=O,d.height=$,Q=null,pe=!0,(j=Je.resize)==null||j.call(Je,O,$)};new ResizeObserver(ae).observe(e),ae();const me=new X,ye=new X,re=[];let se=performance.now(),ge=0,F=0;const oe=O=>{var I;const $=(O-se)/1e3;se=O;const j=Math.min(Math.max($,0),1/20);if(F+=1,pe){pe=!1;const q=he.layout();for(const le of Le)le(q)}Me==="playing"?(We.beginFrame(j),Je.update(j,We),Ht+=1,Ge+=j):(Me==="title"||Me==="ended")&&((I=Je.idle)==null||I.call(Je,j)),M.info.reset(),Je.render?Je.render(M):M.render(Je.scene,Je.camera);const ue=$>.25;Me!=="paused"&&!ue&&(re.push($),re.length>90&&re.shift());const de=re.reduce((q,le)=>q+le,0)/Math.max(1,re.length),k=de>0?1/de:0;if(F%6===0&&N.state==="running"){U.getFloatTimeDomainData(G);let q=0;for(let le=0;le<G.length;le+=1)q+=G[le]*G[le];z=Math.max(z,Math.sqrt(q/G.length))}if(ue)ge=0;else if(Me!=="paused"&&re.length>=45&&!P){if(C>0)k<C*1.1&&(P=!0,T=1,b(),re.length=0),C=0,ge=0;else if(ge=k<50?ge+$:0,ge>1.5&&T>.5){const q=T===1;q&&(C=k),T=Math.max(.5,T*(q?.7:.85)),b(),ge=0,re.length=0}}const ie=Je.snapshot();Je.camera.getWorldPosition(ye),Je.camera.getWorldDirection(me);const ce={phase:Me,score:Math.max(0,Math.floor(ie.score||0)),progress:Math.min(1,Math.max(0,ie.progress||0)),health:Math.min(1,Math.max(0,ie.health??1)),stats:ie.stats||{},tick:Ht,runSeconds:Ge,fps:k,triangles:M.info.render.triangles,drawCalls:M.info.render.calls,shadows:M.shadowMap.enabled,audioPeak:z,camera:[ye.x,ye.y,ye.z],yaw:Math.atan2(me.x,me.z),pitch:Math.asin(Math.max(-1,Math.min(1,me.y))),device:We.device};pn.report(ce),F===2&&pn.ready(),window.requestAnimationFrame(oe)};fe("title"),window.requestAnimationFrame(oe)}function $R(){const t=Qo.useRef(null),e=Qo.useRef(!1);return Qo.useEffect(()=>{e.current||!t.current||(e.current=!0,qR(kR,t.current))},[]),sg.jsx("div",{id:"game-root",ref:t,style:{width:"100%",height:"100%"}})}u_(document.getElementById("root")).render(sg.jsx($R,{}));
