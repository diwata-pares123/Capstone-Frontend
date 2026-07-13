(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const i of o)if(i.type==="childList")for(const s of i.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function a(o){const i={};return o.integrity&&(i.integrity=o.integrity),o.referrerPolicy&&(i.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?i.credentials="include":o.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function n(o){if(o.ep)return;o.ep=!0;const i=a(o);fetch(o.href,i)}})();var md=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function W0(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Y0={exports:{}},zn={},V0={exports:{}},X={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ka=Symbol.for("react.element"),pd=Symbol.for("react.portal"),hd=Symbol.for("react.fragment"),fd=Symbol.for("react.strict_mode"),gd=Symbol.for("react.profiler"),vd=Symbol.for("react.provider"),Ed=Symbol.for("react.context"),bd=Symbol.for("react.forward_ref"),_d=Symbol.for("react.suspense"),Cd=Symbol.for("react.memo"),yd=Symbol.for("react.lazy"),_s=Symbol.iterator;function kd(e){return e===null||typeof e!="object"?null:(e=_s&&e[_s]||e["@@iterator"],typeof e=="function"?e:null)}var $0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},H0=Object.assign,q0={};function zt(e,t,a){this.props=e,this.context=t,this.refs=q0,this.updater=a||$0}zt.prototype.isReactComponent={};zt.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};zt.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function G0(){}G0.prototype=zt.prototype;function ki(e,t,a){this.props=e,this.context=t,this.refs=q0,this.updater=a||$0}var wi=ki.prototype=new G0;wi.constructor=ki;H0(wi,zt.prototype);wi.isPureReactComponent=!0;var Cs=Array.isArray,Q0=Object.prototype.hasOwnProperty,Bi={current:null},X0={key:!0,ref:!0,__self:!0,__source:!0};function K0(e,t,a){var n,o={},i=null,s=null;if(t!=null)for(n in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(i=""+t.key),t)Q0.call(t,n)&&!X0.hasOwnProperty(n)&&(o[n]=t[n]);var x=arguments.length-2;if(x===1)o.children=a;else if(1<x){for(var l=Array(x),d=0;d<x;d++)l[d]=arguments[d+2];o.children=l}if(e&&e.defaultProps)for(n in x=e.defaultProps,x)o[n]===void 0&&(o[n]=x[n]);return{$$typeof:ka,type:e,key:i,ref:s,props:o,_owner:Bi.current}}function wd(e,t){return{$$typeof:ka,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function ji(e){return typeof e=="object"&&e!==null&&e.$$typeof===ka}function Bd(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(a){return t[a]})}var ys=/\/+/g;function Jn(e,t){return typeof e=="object"&&e!==null&&e.key!=null?Bd(""+e.key):t.toString(36)}function Xa(e,t,a,n,o){var i=typeof e;(i==="undefined"||i==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(i){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case ka:case pd:s=!0}}if(s)return s=e,o=o(s),e=n===""?"."+Jn(s,0):n,Cs(o)?(a="",e!=null&&(a=e.replace(ys,"$&/")+"/"),Xa(o,t,a,"",function(d){return d})):o!=null&&(ji(o)&&(o=wd(o,a+(!o.key||s&&s.key===o.key?"":(""+o.key).replace(ys,"$&/")+"/")+e)),t.push(o)),1;if(s=0,n=n===""?".":n+":",Cs(e))for(var x=0;x<e.length;x++){i=e[x];var l=n+Jn(i,x);s+=Xa(i,t,a,l,o)}else if(l=kd(e),typeof l=="function")for(e=l.call(e),x=0;!(i=e.next()).done;)i=i.value,l=n+Jn(i,x++),s+=Xa(i,t,a,l,o);else if(i==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function Fa(e,t,a){if(e==null)return e;var n=[],o=0;return Xa(e,n,"","",function(i){return t.call(a,i,o++)}),n}function jd(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(a){(e._status===0||e._status===-1)&&(e._status=1,e._result=a)},function(a){(e._status===0||e._status===-1)&&(e._status=2,e._result=a)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var Pe={current:null},Ka={transition:null},Ad={ReactCurrentDispatcher:Pe,ReactCurrentBatchConfig:Ka,ReactCurrentOwner:Bi};function Z0(){throw Error("act(...) is not supported in production builds of React.")}X.Children={map:Fa,forEach:function(e,t,a){Fa(e,function(){t.apply(this,arguments)},a)},count:function(e){var t=0;return Fa(e,function(){t++}),t},toArray:function(e){return Fa(e,function(t){return t})||[]},only:function(e){if(!ji(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};X.Component=zt;X.Fragment=hd;X.Profiler=gd;X.PureComponent=ki;X.StrictMode=fd;X.Suspense=_d;X.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ad;X.act=Z0;X.cloneElement=function(e,t,a){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=H0({},e.props),o=e.key,i=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(i=t.ref,s=Bi.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var x=e.type.defaultProps;for(l in t)Q0.call(t,l)&&!X0.hasOwnProperty(l)&&(n[l]=t[l]===void 0&&x!==void 0?x[l]:t[l])}var l=arguments.length-2;if(l===1)n.children=a;else if(1<l){x=Array(l);for(var d=0;d<l;d++)x[d]=arguments[d+2];n.children=x}return{$$typeof:ka,type:e.type,key:o,ref:i,props:n,_owner:s}};X.createContext=function(e){return e={$$typeof:Ed,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:vd,_context:e},e.Consumer=e};X.createElement=K0;X.createFactory=function(e){var t=K0.bind(null,e);return t.type=e,t};X.createRef=function(){return{current:null}};X.forwardRef=function(e){return{$$typeof:bd,render:e}};X.isValidElement=ji;X.lazy=function(e){return{$$typeof:yd,_payload:{_status:-1,_result:e},_init:jd}};X.memo=function(e,t){return{$$typeof:Cd,type:e,compare:t===void 0?null:t}};X.startTransition=function(e){var t=Ka.transition;Ka.transition={};try{e()}finally{Ka.transition=t}};X.unstable_act=Z0;X.useCallback=function(e,t){return Pe.current.useCallback(e,t)};X.useContext=function(e){return Pe.current.useContext(e)};X.useDebugValue=function(){};X.useDeferredValue=function(e){return Pe.current.useDeferredValue(e)};X.useEffect=function(e,t){return Pe.current.useEffect(e,t)};X.useId=function(){return Pe.current.useId()};X.useImperativeHandle=function(e,t,a){return Pe.current.useImperativeHandle(e,t,a)};X.useInsertionEffect=function(e,t){return Pe.current.useInsertionEffect(e,t)};X.useLayoutEffect=function(e,t){return Pe.current.useLayoutEffect(e,t)};X.useMemo=function(e,t){return Pe.current.useMemo(e,t)};X.useReducer=function(e,t,a){return Pe.current.useReducer(e,t,a)};X.useRef=function(e){return Pe.current.useRef(e)};X.useState=function(e){return Pe.current.useState(e)};X.useSyncExternalStore=function(e,t,a){return Pe.current.useSyncExternalStore(e,t,a)};X.useTransition=function(){return Pe.current.useTransition()};X.version="18.3.1";V0.exports=X;var B=V0.exports;const Fd=W0(B);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dd=B,Nd=Symbol.for("react.element"),Pd=Symbol.for("react.fragment"),Sd=Object.prototype.hasOwnProperty,zd=Dd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Md={key:!0,ref:!0,__self:!0,__source:!0};function J0(e,t,a){var n,o={},i=null,s=null;a!==void 0&&(i=""+a),t.key!==void 0&&(i=""+t.key),t.ref!==void 0&&(s=t.ref);for(n in t)Sd.call(t,n)&&!Md.hasOwnProperty(n)&&(o[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)o[n]===void 0&&(o[n]=t[n]);return{$$typeof:Nd,type:e,key:i,ref:s,props:o,_owner:zd.current}}zn.Fragment=Pd;zn.jsx=J0;zn.jsxs=J0;Y0.exports=zn;var r=Y0.exports,Do={},el={exports:{}},Ye={},rl={exports:{}},tl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(D,M){var I=D.length;D.push(M);e:for(;0<I;){var P=I-1>>>1,Q=D[P];if(0<o(Q,M))D[P]=M,D[I]=Q,I=P;else break e}}function a(D){return D.length===0?null:D[0]}function n(D){if(D.length===0)return null;var M=D[0],I=D.pop();if(I!==M){D[0]=I;e:for(var P=0,Q=D.length,T=Q>>>1;P<T;){var Y=2*(P+1)-1,xe=D[Y],L=Y+1,H=D[L];if(0>o(xe,I))L<Q&&0>o(H,xe)?(D[P]=H,D[L]=I,P=L):(D[P]=xe,D[Y]=I,P=Y);else if(L<Q&&0>o(H,I))D[P]=H,D[L]=I,P=L;else break e}}return M}function o(D,M){var I=D.sortIndex-M.sortIndex;return I!==0?I:D.id-M.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;e.unstable_now=function(){return i.now()}}else{var s=Date,x=s.now();e.unstable_now=function(){return s.now()-x}}var l=[],d=[],u=1,p=null,f=3,k=!1,C=!1,y=!1,w=typeof setTimeout=="function"?setTimeout:null,h=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(D){for(var M=a(d);M!==null;){if(M.callback===null)n(d);else if(M.startTime<=D)n(d),M.sortIndex=M.expirationTime,t(l,M);else break;M=a(d)}}function E(D){if(y=!1,g(D),!C)if(a(l)!==null)C=!0,$(v);else{var M=a(d);M!==null&&W(E,M.startTime-D)}}function v(D,M){C=!1,y&&(y=!1,h(_),_=-1),k=!0;var I=f;try{for(g(M),p=a(l);p!==null&&(!(p.expirationTime>M)||D&&!N());){var P=p.callback;if(typeof P=="function"){p.callback=null,f=p.priorityLevel;var Q=P(p.expirationTime<=M);M=e.unstable_now(),typeof Q=="function"?p.callback=Q:p===a(l)&&n(l),g(M)}else n(l);p=a(l)}if(p!==null)var T=!0;else{var Y=a(d);Y!==null&&W(E,Y.startTime-M),T=!1}return T}finally{p=null,f=I,k=!1}}var b=!1,c=null,_=-1,A=5,j=-1;function N(){return!(e.unstable_now()-j<A)}function S(){if(c!==null){var D=e.unstable_now();j=D;var M=!0;try{M=c(!0,D)}finally{M?O():(b=!1,c=null)}}else b=!1}var O;if(typeof m=="function")O=function(){m(S)};else if(typeof MessageChannel<"u"){var U=new MessageChannel,F=U.port2;U.port1.onmessage=S,O=function(){F.postMessage(null)}}else O=function(){w(S,0)};function $(D){c=D,b||(b=!0,O())}function W(D,M){_=w(function(){D(e.unstable_now())},M)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(D){D.callback=null},e.unstable_continueExecution=function(){C||k||(C=!0,$(v))},e.unstable_forceFrameRate=function(D){0>D||125<D?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<D?Math.floor(1e3/D):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return a(l)},e.unstable_next=function(D){switch(f){case 1:case 2:case 3:var M=3;break;default:M=f}var I=f;f=M;try{return D()}finally{f=I}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(D,M){switch(D){case 1:case 2:case 3:case 4:case 5:break;default:D=3}var I=f;f=D;try{return M()}finally{f=I}},e.unstable_scheduleCallback=function(D,M,I){var P=e.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?P+I:P):I=P,D){case 1:var Q=-1;break;case 2:Q=250;break;case 5:Q=1073741823;break;case 4:Q=1e4;break;default:Q=5e3}return Q=I+Q,D={id:u++,callback:M,priorityLevel:D,startTime:I,expirationTime:Q,sortIndex:-1},I>P?(D.sortIndex=I,t(d,D),a(l)===null&&D===a(d)&&(y?(h(_),_=-1):y=!0,W(E,I-P))):(D.sortIndex=Q,t(l,D),C||k||(C=!0,$(v))),D},e.unstable_shouldYield=N,e.unstable_wrapCallback=function(D){var M=f;return function(){var I=f;f=M;try{return D.apply(this,arguments)}finally{f=I}}}})(tl);rl.exports=tl;var Ld=rl.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Td=B,We=Ld;function z(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,a=1;a<arguments.length;a++)t+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var al=new Set,ia={};function nt(e,t){Bt(e,t),Bt(e+"Capture",t)}function Bt(e,t){for(ia[e]=t,e=0;e<t.length;e++)al.add(t[e])}var vr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),No=Object.prototype.hasOwnProperty,Id=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ks={},ws={};function Rd(e){return No.call(ws,e)?!0:No.call(ks,e)?!1:Id.test(e)?ws[e]=!0:(ks[e]=!0,!1)}function Od(e,t,a,n){if(a!==null&&a.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:a!==null?!a.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Ud(e,t,a,n){if(t===null||typeof t>"u"||Od(e,t,a,n))return!0;if(n)return!1;if(a!==null)switch(a.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function Se(e,t,a,n,o,i,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=o,this.mustUseProperty=a,this.propertyName=e,this.type=t,this.sanitizeURL=i,this.removeEmptyString=s}var we={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){we[e]=new Se(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];we[t]=new Se(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){we[e]=new Se(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){we[e]=new Se(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){we[e]=new Se(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){we[e]=new Se(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){we[e]=new Se(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){we[e]=new Se(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){we[e]=new Se(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ai=/[\-:]([a-z])/g;function Fi(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ai,Fi);we[t]=new Se(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ai,Fi);we[t]=new Se(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ai,Fi);we[t]=new Se(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){we[e]=new Se(e,1,!1,e.toLowerCase(),null,!1,!1)});we.xlinkHref=new Se("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){we[e]=new Se(e,1,!1,e.toLowerCase(),null,!0,!0)});function Di(e,t,a,n){var o=we.hasOwnProperty(t)?we[t]:null;(o!==null?o.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Ud(t,a,o,n)&&(a=null),n||o===null?Rd(t)&&(a===null?e.removeAttribute(t):e.setAttribute(t,""+a)):o.mustUseProperty?e[o.propertyName]=a===null?o.type===3?!1:"":a:(t=o.attributeName,n=o.attributeNamespace,a===null?e.removeAttribute(t):(o=o.type,a=o===3||o===4&&a===!0?"":""+a,n?e.setAttributeNS(n,t,a):e.setAttribute(t,a))))}var Cr=Td.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Da=Symbol.for("react.element"),st=Symbol.for("react.portal"),lt=Symbol.for("react.fragment"),Ni=Symbol.for("react.strict_mode"),Po=Symbol.for("react.profiler"),nl=Symbol.for("react.provider"),ol=Symbol.for("react.context"),Pi=Symbol.for("react.forward_ref"),So=Symbol.for("react.suspense"),zo=Symbol.for("react.suspense_list"),Si=Symbol.for("react.memo"),wr=Symbol.for("react.lazy"),il=Symbol.for("react.offscreen"),Bs=Symbol.iterator;function Tt(e){return e===null||typeof e!="object"?null:(e=Bs&&e[Bs]||e["@@iterator"],typeof e=="function"?e:null)}var se=Object.assign,eo;function $t(e){if(eo===void 0)try{throw Error()}catch(a){var t=a.stack.trim().match(/\n( *(at )?)/);eo=t&&t[1]||""}return`
`+eo+e}var ro=!1;function to(e,t){if(!e||ro)return"";ro=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var n=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){n=d}e.call(t.prototype)}else{try{throw Error()}catch(d){n=d}e()}}catch(d){if(d&&n&&typeof d.stack=="string"){for(var o=d.stack.split(`
`),i=n.stack.split(`
`),s=o.length-1,x=i.length-1;1<=s&&0<=x&&o[s]!==i[x];)x--;for(;1<=s&&0<=x;s--,x--)if(o[s]!==i[x]){if(s!==1||x!==1)do if(s--,x--,0>x||o[s]!==i[x]){var l=`
`+o[s].replace(" at new "," at ");return e.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",e.displayName)),l}while(1<=s&&0<=x);break}}}finally{ro=!1,Error.prepareStackTrace=a}return(e=e?e.displayName||e.name:"")?$t(e):""}function Wd(e){switch(e.tag){case 5:return $t(e.type);case 16:return $t("Lazy");case 13:return $t("Suspense");case 19:return $t("SuspenseList");case 0:case 2:case 15:return e=to(e.type,!1),e;case 11:return e=to(e.type.render,!1),e;case 1:return e=to(e.type,!0),e;default:return""}}function Mo(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case lt:return"Fragment";case st:return"Portal";case Po:return"Profiler";case Ni:return"StrictMode";case So:return"Suspense";case zo:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ol:return(e.displayName||"Context")+".Consumer";case nl:return(e._context.displayName||"Context")+".Provider";case Pi:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Si:return t=e.displayName||null,t!==null?t:Mo(e.type)||"Memo";case wr:t=e._payload,e=e._init;try{return Mo(e(t))}catch{}}return null}function Yd(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Mo(t);case 8:return t===Ni?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function Or(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function sl(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Vd(e){var t=sl(e)?"checked":"value",a=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var o=a.get,i=a.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(s){n=""+s,i.call(this,s)}}),Object.defineProperty(e,t,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(s){n=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Na(e){e._valueTracker||(e._valueTracker=Vd(e))}function ll(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var a=t.getValue(),n="";return e&&(n=sl(e)?e.checked?"true":"false":e.value),e=n,e!==a?(t.setValue(e),!0):!1}function dn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Lo(e,t){var a=t.checked;return se({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??e._wrapperState.initialChecked})}function js(e,t){var a=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;a=Or(t.value!=null?t.value:a),e._wrapperState={initialChecked:n,initialValue:a,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function xl(e,t){t=t.checked,t!=null&&Di(e,"checked",t,!1)}function To(e,t){xl(e,t);var a=Or(t.value),n=t.type;if(a!=null)n==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+a):e.value!==""+a&&(e.value=""+a);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?Io(e,t.type,a):t.hasOwnProperty("defaultValue")&&Io(e,t.type,Or(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function As(e,t,a){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,a||t===e.value||(e.value=t),e.defaultValue=t}a=e.name,a!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,a!==""&&(e.name=a)}function Io(e,t,a){(t!=="number"||dn(e.ownerDocument)!==e)&&(a==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+a&&(e.defaultValue=""+a))}var Ht=Array.isArray;function Et(e,t,a,n){if(e=e.options,t){t={};for(var o=0;o<a.length;o++)t["$"+a[o]]=!0;for(a=0;a<e.length;a++)o=t.hasOwnProperty("$"+e[a].value),e[a].selected!==o&&(e[a].selected=o),o&&n&&(e[a].defaultSelected=!0)}else{for(a=""+Or(a),t=null,o=0;o<e.length;o++){if(e[o].value===a){e[o].selected=!0,n&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function Ro(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(z(91));return se({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Fs(e,t){var a=t.value;if(a==null){if(a=t.children,t=t.defaultValue,a!=null){if(t!=null)throw Error(z(92));if(Ht(a)){if(1<a.length)throw Error(z(93));a=a[0]}t=a}t==null&&(t=""),a=t}e._wrapperState={initialValue:Or(a)}}function dl(e,t){var a=Or(t.value),n=Or(t.defaultValue);a!=null&&(a=""+a,a!==e.value&&(e.value=a),t.defaultValue==null&&e.defaultValue!==a&&(e.defaultValue=a)),n!=null&&(e.defaultValue=""+n)}function Ds(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function cl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Oo(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?cl(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var Pa,ul=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,a,n,o){MSApp.execUnsafeLocalFunction(function(){return e(t,a,n,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(Pa=Pa||document.createElement("div"),Pa.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=Pa.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function sa(e,t){if(t){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=t;return}}e.textContent=t}var Xt={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$d=["Webkit","ms","Moz","O"];Object.keys(Xt).forEach(function(e){$d.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Xt[t]=Xt[e]})});function ml(e,t,a){return t==null||typeof t=="boolean"||t===""?"":a||typeof t!="number"||t===0||Xt.hasOwnProperty(e)&&Xt[e]?(""+t).trim():t+"px"}function pl(e,t){e=e.style;for(var a in t)if(t.hasOwnProperty(a)){var n=a.indexOf("--")===0,o=ml(a,t[a],n);a==="float"&&(a="cssFloat"),n?e.setProperty(a,o):e[a]=o}}var Hd=se({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Uo(e,t){if(t){if(Hd[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(z(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(z(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(z(61))}if(t.style!=null&&typeof t.style!="object")throw Error(z(62))}}function Wo(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yo=null;function zi(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Vo=null,bt=null,_t=null;function Ns(e){if(e=ja(e)){if(typeof Vo!="function")throw Error(z(280));var t=e.stateNode;t&&(t=Rn(t),Vo(e.stateNode,e.type,t))}}function hl(e){bt?_t?_t.push(e):_t=[e]:bt=e}function fl(){if(bt){var e=bt,t=_t;if(_t=bt=null,Ns(e),t)for(e=0;e<t.length;e++)Ns(t[e])}}function gl(e,t){return e(t)}function vl(){}var ao=!1;function El(e,t,a){if(ao)return e(t,a);ao=!0;try{return gl(e,t,a)}finally{ao=!1,(bt!==null||_t!==null)&&(vl(),fl())}}function la(e,t){var a=e.stateNode;if(a===null)return null;var n=Rn(a);if(n===null)return null;a=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(z(231,t,typeof a));return a}var $o=!1;if(vr)try{var It={};Object.defineProperty(It,"passive",{get:function(){$o=!0}}),window.addEventListener("test",It,It),window.removeEventListener("test",It,It)}catch{$o=!1}function qd(e,t,a,n,o,i,s,x,l){var d=Array.prototype.slice.call(arguments,3);try{t.apply(a,d)}catch(u){this.onError(u)}}var Kt=!1,cn=null,un=!1,Ho=null,Gd={onError:function(e){Kt=!0,cn=e}};function Qd(e,t,a,n,o,i,s,x,l){Kt=!1,cn=null,qd.apply(Gd,arguments)}function Xd(e,t,a,n,o,i,s,x,l){if(Qd.apply(this,arguments),Kt){if(Kt){var d=cn;Kt=!1,cn=null}else throw Error(z(198));un||(un=!0,Ho=d)}}function ot(e){var t=e,a=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(a=t.return),e=t.return;while(e)}return t.tag===3?a:null}function bl(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Ps(e){if(ot(e)!==e)throw Error(z(188))}function Kd(e){var t=e.alternate;if(!t){if(t=ot(e),t===null)throw Error(z(188));return t!==e?null:e}for(var a=e,n=t;;){var o=a.return;if(o===null)break;var i=o.alternate;if(i===null){if(n=o.return,n!==null){a=n;continue}break}if(o.child===i.child){for(i=o.child;i;){if(i===a)return Ps(o),e;if(i===n)return Ps(o),t;i=i.sibling}throw Error(z(188))}if(a.return!==n.return)a=o,n=i;else{for(var s=!1,x=o.child;x;){if(x===a){s=!0,a=o,n=i;break}if(x===n){s=!0,n=o,a=i;break}x=x.sibling}if(!s){for(x=i.child;x;){if(x===a){s=!0,a=i,n=o;break}if(x===n){s=!0,n=i,a=o;break}x=x.sibling}if(!s)throw Error(z(189))}}if(a.alternate!==n)throw Error(z(190))}if(a.tag!==3)throw Error(z(188));return a.stateNode.current===a?e:t}function _l(e){return e=Kd(e),e!==null?Cl(e):null}function Cl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Cl(e);if(t!==null)return t;e=e.sibling}return null}var yl=We.unstable_scheduleCallback,Ss=We.unstable_cancelCallback,Zd=We.unstable_shouldYield,Jd=We.unstable_requestPaint,de=We.unstable_now,ec=We.unstable_getCurrentPriorityLevel,Mi=We.unstable_ImmediatePriority,kl=We.unstable_UserBlockingPriority,mn=We.unstable_NormalPriority,rc=We.unstable_LowPriority,wl=We.unstable_IdlePriority,Mn=null,lr=null;function tc(e){if(lr&&typeof lr.onCommitFiberRoot=="function")try{lr.onCommitFiberRoot(Mn,e,void 0,(e.current.flags&128)===128)}catch{}}var tr=Math.clz32?Math.clz32:oc,ac=Math.log,nc=Math.LN2;function oc(e){return e>>>=0,e===0?32:31-(ac(e)/nc|0)|0}var Sa=64,za=4194304;function qt(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function pn(e,t){var a=e.pendingLanes;if(a===0)return 0;var n=0,o=e.suspendedLanes,i=e.pingedLanes,s=a&268435455;if(s!==0){var x=s&~o;x!==0?n=qt(x):(i&=s,i!==0&&(n=qt(i)))}else s=a&~o,s!==0?n=qt(s):i!==0&&(n=qt(i));if(n===0)return 0;if(t!==0&&t!==n&&!(t&o)&&(o=n&-n,i=t&-t,o>=i||o===16&&(i&4194240)!==0))return t;if(n&4&&(n|=a&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)a=31-tr(t),o=1<<a,n|=e[a],t&=~o;return n}function ic(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sc(e,t){for(var a=e.suspendedLanes,n=e.pingedLanes,o=e.expirationTimes,i=e.pendingLanes;0<i;){var s=31-tr(i),x=1<<s,l=o[s];l===-1?(!(x&a)||x&n)&&(o[s]=ic(x,t)):l<=t&&(e.expiredLanes|=x),i&=~x}}function qo(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Bl(){var e=Sa;return Sa<<=1,!(Sa&4194240)&&(Sa=64),e}function no(e){for(var t=[],a=0;31>a;a++)t.push(e);return t}function wa(e,t,a){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-tr(t),e[t]=a}function lc(e,t){var a=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<a;){var o=31-tr(a),i=1<<o;t[o]=0,n[o]=-1,e[o]=-1,a&=~i}}function Li(e,t){var a=e.entangledLanes|=t;for(e=e.entanglements;a;){var n=31-tr(a),o=1<<n;o&t|e[n]&t&&(e[n]|=t),a&=~o}}var J=0;function jl(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Al,Ti,Fl,Dl,Nl,Go=!1,Ma=[],Pr=null,Sr=null,zr=null,xa=new Map,da=new Map,jr=[],xc="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function zs(e,t){switch(e){case"focusin":case"focusout":Pr=null;break;case"dragenter":case"dragleave":Sr=null;break;case"mouseover":case"mouseout":zr=null;break;case"pointerover":case"pointerout":xa.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":da.delete(t.pointerId)}}function Rt(e,t,a,n,o,i){return e===null||e.nativeEvent!==i?(e={blockedOn:t,domEventName:a,eventSystemFlags:n,nativeEvent:i,targetContainers:[o]},t!==null&&(t=ja(t),t!==null&&Ti(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function dc(e,t,a,n,o){switch(t){case"focusin":return Pr=Rt(Pr,e,t,a,n,o),!0;case"dragenter":return Sr=Rt(Sr,e,t,a,n,o),!0;case"mouseover":return zr=Rt(zr,e,t,a,n,o),!0;case"pointerover":var i=o.pointerId;return xa.set(i,Rt(xa.get(i)||null,e,t,a,n,o)),!0;case"gotpointercapture":return i=o.pointerId,da.set(i,Rt(da.get(i)||null,e,t,a,n,o)),!0}return!1}function Pl(e){var t=Gr(e.target);if(t!==null){var a=ot(t);if(a!==null){if(t=a.tag,t===13){if(t=bl(a),t!==null){e.blockedOn=t,Nl(e.priority,function(){Fl(a)});return}}else if(t===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Za(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var a=Qo(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(a===null){a=e.nativeEvent;var n=new a.constructor(a.type,a);Yo=n,a.target.dispatchEvent(n),Yo=null}else return t=ja(a),t!==null&&Ti(t),e.blockedOn=a,!1;t.shift()}return!0}function Ms(e,t,a){Za(e)&&a.delete(t)}function cc(){Go=!1,Pr!==null&&Za(Pr)&&(Pr=null),Sr!==null&&Za(Sr)&&(Sr=null),zr!==null&&Za(zr)&&(zr=null),xa.forEach(Ms),da.forEach(Ms)}function Ot(e,t){e.blockedOn===t&&(e.blockedOn=null,Go||(Go=!0,We.unstable_scheduleCallback(We.unstable_NormalPriority,cc)))}function ca(e){function t(o){return Ot(o,e)}if(0<Ma.length){Ot(Ma[0],e);for(var a=1;a<Ma.length;a++){var n=Ma[a];n.blockedOn===e&&(n.blockedOn=null)}}for(Pr!==null&&Ot(Pr,e),Sr!==null&&Ot(Sr,e),zr!==null&&Ot(zr,e),xa.forEach(t),da.forEach(t),a=0;a<jr.length;a++)n=jr[a],n.blockedOn===e&&(n.blockedOn=null);for(;0<jr.length&&(a=jr[0],a.blockedOn===null);)Pl(a),a.blockedOn===null&&jr.shift()}var Ct=Cr.ReactCurrentBatchConfig,hn=!0;function uc(e,t,a,n){var o=J,i=Ct.transition;Ct.transition=null;try{J=1,Ii(e,t,a,n)}finally{J=o,Ct.transition=i}}function mc(e,t,a,n){var o=J,i=Ct.transition;Ct.transition=null;try{J=4,Ii(e,t,a,n)}finally{J=o,Ct.transition=i}}function Ii(e,t,a,n){if(hn){var o=Qo(e,t,a,n);if(o===null)ho(e,t,n,fn,a),zs(e,n);else if(dc(o,e,t,a,n))n.stopPropagation();else if(zs(e,n),t&4&&-1<xc.indexOf(e)){for(;o!==null;){var i=ja(o);if(i!==null&&Al(i),i=Qo(e,t,a,n),i===null&&ho(e,t,n,fn,a),i===o)break;o=i}o!==null&&n.stopPropagation()}else ho(e,t,n,null,a)}}var fn=null;function Qo(e,t,a,n){if(fn=null,e=zi(n),e=Gr(e),e!==null)if(t=ot(e),t===null)e=null;else if(a=t.tag,a===13){if(e=bl(t),e!==null)return e;e=null}else if(a===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return fn=e,null}function Sl(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ec()){case Mi:return 1;case kl:return 4;case mn:case rc:return 16;case wl:return 536870912;default:return 16}default:return 16}}var Fr=null,Ri=null,Ja=null;function zl(){if(Ja)return Ja;var e,t=Ri,a=t.length,n,o="value"in Fr?Fr.value:Fr.textContent,i=o.length;for(e=0;e<a&&t[e]===o[e];e++);var s=a-e;for(n=1;n<=s&&t[a-n]===o[i-n];n++);return Ja=o.slice(e,1<n?1-n:void 0)}function en(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function La(){return!0}function Ls(){return!1}function Ve(e){function t(a,n,o,i,s){this._reactName=a,this._targetInst=o,this.type=n,this.nativeEvent=i,this.target=s,this.currentTarget=null;for(var x in e)e.hasOwnProperty(x)&&(a=e[x],this[x]=a?a(i):i[x]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?La:Ls,this.isPropagationStopped=Ls,this}return se(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=La)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=La)},persist:function(){},isPersistent:La}),t}var Mt={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Oi=Ve(Mt),Ba=se({},Mt,{view:0,detail:0}),pc=Ve(Ba),oo,io,Ut,Ln=se({},Ba,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ui,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Ut&&(Ut&&e.type==="mousemove"?(oo=e.screenX-Ut.screenX,io=e.screenY-Ut.screenY):io=oo=0,Ut=e),oo)},movementY:function(e){return"movementY"in e?e.movementY:io}}),Ts=Ve(Ln),hc=se({},Ln,{dataTransfer:0}),fc=Ve(hc),gc=se({},Ba,{relatedTarget:0}),so=Ve(gc),vc=se({},Mt,{animationName:0,elapsedTime:0,pseudoElement:0}),Ec=Ve(vc),bc=se({},Mt,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),_c=Ve(bc),Cc=se({},Mt,{data:0}),Is=Ve(Cc),yc={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},kc={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},wc={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bc(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=wc[e])?!!t[e]:!1}function Ui(){return Bc}var jc=se({},Ba,{key:function(e){if(e.key){var t=yc[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=en(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?kc[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ui,charCode:function(e){return e.type==="keypress"?en(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?en(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ac=Ve(jc),Fc=se({},Ln,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Rs=Ve(Fc),Dc=se({},Ba,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ui}),Nc=Ve(Dc),Pc=se({},Mt,{propertyName:0,elapsedTime:0,pseudoElement:0}),Sc=Ve(Pc),zc=se({},Ln,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Mc=Ve(zc),Lc=[9,13,27,32],Wi=vr&&"CompositionEvent"in window,Zt=null;vr&&"documentMode"in document&&(Zt=document.documentMode);var Tc=vr&&"TextEvent"in window&&!Zt,Ml=vr&&(!Wi||Zt&&8<Zt&&11>=Zt),Os=" ",Us=!1;function Ll(e,t){switch(e){case"keyup":return Lc.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Tl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var xt=!1;function Ic(e,t){switch(e){case"compositionend":return Tl(t);case"keypress":return t.which!==32?null:(Us=!0,Os);case"textInput":return e=t.data,e===Os&&Us?null:e;default:return null}}function Rc(e,t){if(xt)return e==="compositionend"||!Wi&&Ll(e,t)?(e=zl(),Ja=Ri=Fr=null,xt=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ml&&t.locale!=="ko"?null:t.data;default:return null}}var Oc={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Ws(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Oc[e.type]:t==="textarea"}function Il(e,t,a,n){hl(n),t=gn(t,"onChange"),0<t.length&&(a=new Oi("onChange","change",null,a,n),e.push({event:a,listeners:t}))}var Jt=null,ua=null;function Uc(e){Ql(e,0)}function Tn(e){var t=ut(e);if(ll(t))return e}function Wc(e,t){if(e==="change")return t}var Rl=!1;if(vr){var lo;if(vr){var xo="oninput"in document;if(!xo){var Ys=document.createElement("div");Ys.setAttribute("oninput","return;"),xo=typeof Ys.oninput=="function"}lo=xo}else lo=!1;Rl=lo&&(!document.documentMode||9<document.documentMode)}function Vs(){Jt&&(Jt.detachEvent("onpropertychange",Ol),ua=Jt=null)}function Ol(e){if(e.propertyName==="value"&&Tn(ua)){var t=[];Il(t,ua,e,zi(e)),El(Uc,t)}}function Yc(e,t,a){e==="focusin"?(Vs(),Jt=t,ua=a,Jt.attachEvent("onpropertychange",Ol)):e==="focusout"&&Vs()}function Vc(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Tn(ua)}function $c(e,t){if(e==="click")return Tn(t)}function Hc(e,t){if(e==="input"||e==="change")return Tn(t)}function qc(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var nr=typeof Object.is=="function"?Object.is:qc;function ma(e,t){if(nr(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var a=Object.keys(e),n=Object.keys(t);if(a.length!==n.length)return!1;for(n=0;n<a.length;n++){var o=a[n];if(!No.call(t,o)||!nr(e[o],t[o]))return!1}return!0}function $s(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Hs(e,t){var a=$s(e);e=0;for(var n;a;){if(a.nodeType===3){if(n=e+a.textContent.length,e<=t&&n>=t)return{node:a,offset:t-e};e=n}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=$s(a)}}function Ul(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Ul(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Wl(){for(var e=window,t=dn();t instanceof e.HTMLIFrameElement;){try{var a=typeof t.contentWindow.location.href=="string"}catch{a=!1}if(a)e=t.contentWindow;else break;t=dn(e.document)}return t}function Yi(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Gc(e){var t=Wl(),a=e.focusedElem,n=e.selectionRange;if(t!==a&&a&&a.ownerDocument&&Ul(a.ownerDocument.documentElement,a)){if(n!==null&&Yi(a)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in a)a.selectionStart=t,a.selectionEnd=Math.min(e,a.value.length);else if(e=(t=a.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=a.textContent.length,i=Math.min(n.start,o);n=n.end===void 0?i:Math.min(n.end,o),!e.extend&&i>n&&(o=n,n=i,i=o),o=Hs(a,i);var s=Hs(a,n);o&&s&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),i>n?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=a;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<t.length;a++)e=t[a],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Qc=vr&&"documentMode"in document&&11>=document.documentMode,dt=null,Xo=null,ea=null,Ko=!1;function qs(e,t,a){var n=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ko||dt==null||dt!==dn(n)||(n=dt,"selectionStart"in n&&Yi(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),ea&&ma(ea,n)||(ea=n,n=gn(Xo,"onSelect"),0<n.length&&(t=new Oi("onSelect","select",null,t,a),e.push({event:t,listeners:n}),t.target=dt)))}function Ta(e,t){var a={};return a[e.toLowerCase()]=t.toLowerCase(),a["Webkit"+e]="webkit"+t,a["Moz"+e]="moz"+t,a}var ct={animationend:Ta("Animation","AnimationEnd"),animationiteration:Ta("Animation","AnimationIteration"),animationstart:Ta("Animation","AnimationStart"),transitionend:Ta("Transition","TransitionEnd")},co={},Yl={};vr&&(Yl=document.createElement("div").style,"AnimationEvent"in window||(delete ct.animationend.animation,delete ct.animationiteration.animation,delete ct.animationstart.animation),"TransitionEvent"in window||delete ct.transitionend.transition);function In(e){if(co[e])return co[e];if(!ct[e])return e;var t=ct[e],a;for(a in t)if(t.hasOwnProperty(a)&&a in Yl)return co[e]=t[a];return e}var Vl=In("animationend"),$l=In("animationiteration"),Hl=In("animationstart"),ql=In("transitionend"),Gl=new Map,Gs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Yr(e,t){Gl.set(e,t),nt(t,[e])}for(var uo=0;uo<Gs.length;uo++){var mo=Gs[uo],Xc=mo.toLowerCase(),Kc=mo[0].toUpperCase()+mo.slice(1);Yr(Xc,"on"+Kc)}Yr(Vl,"onAnimationEnd");Yr($l,"onAnimationIteration");Yr(Hl,"onAnimationStart");Yr("dblclick","onDoubleClick");Yr("focusin","onFocus");Yr("focusout","onBlur");Yr(ql,"onTransitionEnd");Bt("onMouseEnter",["mouseout","mouseover"]);Bt("onMouseLeave",["mouseout","mouseover"]);Bt("onPointerEnter",["pointerout","pointerover"]);Bt("onPointerLeave",["pointerout","pointerover"]);nt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));nt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));nt("onBeforeInput",["compositionend","keypress","textInput","paste"]);nt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));nt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));nt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Gt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Zc=new Set("cancel close invalid load scroll toggle".split(" ").concat(Gt));function Qs(e,t,a){var n=e.type||"unknown-event";e.currentTarget=a,Xd(n,t,void 0,e),e.currentTarget=null}function Ql(e,t){t=(t&4)!==0;for(var a=0;a<e.length;a++){var n=e[a],o=n.event;n=n.listeners;e:{var i=void 0;if(t)for(var s=n.length-1;0<=s;s--){var x=n[s],l=x.instance,d=x.currentTarget;if(x=x.listener,l!==i&&o.isPropagationStopped())break e;Qs(o,x,d),i=l}else for(s=0;s<n.length;s++){if(x=n[s],l=x.instance,d=x.currentTarget,x=x.listener,l!==i&&o.isPropagationStopped())break e;Qs(o,x,d),i=l}}}if(un)throw e=Ho,un=!1,Ho=null,e}function te(e,t){var a=t[ti];a===void 0&&(a=t[ti]=new Set);var n=e+"__bubble";a.has(n)||(Xl(t,e,2,!1),a.add(n))}function po(e,t,a){var n=0;t&&(n|=4),Xl(a,e,n,t)}var Ia="_reactListening"+Math.random().toString(36).slice(2);function pa(e){if(!e[Ia]){e[Ia]=!0,al.forEach(function(a){a!=="selectionchange"&&(Zc.has(a)||po(a,!1,e),po(a,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Ia]||(t[Ia]=!0,po("selectionchange",!1,t))}}function Xl(e,t,a,n){switch(Sl(t)){case 1:var o=uc;break;case 4:o=mc;break;default:o=Ii}a=o.bind(null,t,a,e),o=void 0,!$o||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),n?o!==void 0?e.addEventListener(t,a,{capture:!0,passive:o}):e.addEventListener(t,a,!0):o!==void 0?e.addEventListener(t,a,{passive:o}):e.addEventListener(t,a,!1)}function ho(e,t,a,n,o){var i=n;if(!(t&1)&&!(t&2)&&n!==null)e:for(;;){if(n===null)return;var s=n.tag;if(s===3||s===4){var x=n.stateNode.containerInfo;if(x===o||x.nodeType===8&&x.parentNode===o)break;if(s===4)for(s=n.return;s!==null;){var l=s.tag;if((l===3||l===4)&&(l=s.stateNode.containerInfo,l===o||l.nodeType===8&&l.parentNode===o))return;s=s.return}for(;x!==null;){if(s=Gr(x),s===null)return;if(l=s.tag,l===5||l===6){n=i=s;continue e}x=x.parentNode}}n=n.return}El(function(){var d=i,u=zi(a),p=[];e:{var f=Gl.get(e);if(f!==void 0){var k=Oi,C=e;switch(e){case"keypress":if(en(a)===0)break e;case"keydown":case"keyup":k=Ac;break;case"focusin":C="focus",k=so;break;case"focusout":C="blur",k=so;break;case"beforeblur":case"afterblur":k=so;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":k=Ts;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":k=fc;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":k=Nc;break;case Vl:case $l:case Hl:k=Ec;break;case ql:k=Sc;break;case"scroll":k=pc;break;case"wheel":k=Mc;break;case"copy":case"cut":case"paste":k=_c;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":k=Rs}var y=(t&4)!==0,w=!y&&e==="scroll",h=y?f!==null?f+"Capture":null:f;y=[];for(var m=d,g;m!==null;){g=m;var E=g.stateNode;if(g.tag===5&&E!==null&&(g=E,h!==null&&(E=la(m,h),E!=null&&y.push(ha(m,E,g)))),w)break;m=m.return}0<y.length&&(f=new k(f,C,null,a,u),p.push({event:f,listeners:y}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",k=e==="mouseout"||e==="pointerout",f&&a!==Yo&&(C=a.relatedTarget||a.fromElement)&&(Gr(C)||C[Er]))break e;if((k||f)&&(f=u.window===u?u:(f=u.ownerDocument)?f.defaultView||f.parentWindow:window,k?(C=a.relatedTarget||a.toElement,k=d,C=C?Gr(C):null,C!==null&&(w=ot(C),C!==w||C.tag!==5&&C.tag!==6)&&(C=null)):(k=null,C=d),k!==C)){if(y=Ts,E="onMouseLeave",h="onMouseEnter",m="mouse",(e==="pointerout"||e==="pointerover")&&(y=Rs,E="onPointerLeave",h="onPointerEnter",m="pointer"),w=k==null?f:ut(k),g=C==null?f:ut(C),f=new y(E,m+"leave",k,a,u),f.target=w,f.relatedTarget=g,E=null,Gr(u)===d&&(y=new y(h,m+"enter",C,a,u),y.target=g,y.relatedTarget=w,E=y),w=E,k&&C)r:{for(y=k,h=C,m=0,g=y;g;g=it(g))m++;for(g=0,E=h;E;E=it(E))g++;for(;0<m-g;)y=it(y),m--;for(;0<g-m;)h=it(h),g--;for(;m--;){if(y===h||h!==null&&y===h.alternate)break r;y=it(y),h=it(h)}y=null}else y=null;k!==null&&Xs(p,f,k,y,!1),C!==null&&w!==null&&Xs(p,w,C,y,!0)}}e:{if(f=d?ut(d):window,k=f.nodeName&&f.nodeName.toLowerCase(),k==="select"||k==="input"&&f.type==="file")var v=Wc;else if(Ws(f))if(Rl)v=Hc;else{v=Vc;var b=Yc}else(k=f.nodeName)&&k.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(v=$c);if(v&&(v=v(e,d))){Il(p,v,a,u);break e}b&&b(e,f,d),e==="focusout"&&(b=f._wrapperState)&&b.controlled&&f.type==="number"&&Io(f,"number",f.value)}switch(b=d?ut(d):window,e){case"focusin":(Ws(b)||b.contentEditable==="true")&&(dt=b,Xo=d,ea=null);break;case"focusout":ea=Xo=dt=null;break;case"mousedown":Ko=!0;break;case"contextmenu":case"mouseup":case"dragend":Ko=!1,qs(p,a,u);break;case"selectionchange":if(Qc)break;case"keydown":case"keyup":qs(p,a,u)}var c;if(Wi)e:{switch(e){case"compositionstart":var _="onCompositionStart";break e;case"compositionend":_="onCompositionEnd";break e;case"compositionupdate":_="onCompositionUpdate";break e}_=void 0}else xt?Ll(e,a)&&(_="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(_="onCompositionStart");_&&(Ml&&a.locale!=="ko"&&(xt||_!=="onCompositionStart"?_==="onCompositionEnd"&&xt&&(c=zl()):(Fr=u,Ri="value"in Fr?Fr.value:Fr.textContent,xt=!0)),b=gn(d,_),0<b.length&&(_=new Is(_,e,null,a,u),p.push({event:_,listeners:b}),c?_.data=c:(c=Tl(a),c!==null&&(_.data=c)))),(c=Tc?Ic(e,a):Rc(e,a))&&(d=gn(d,"onBeforeInput"),0<d.length&&(u=new Is("onBeforeInput","beforeinput",null,a,u),p.push({event:u,listeners:d}),u.data=c))}Ql(p,t)})}function ha(e,t,a){return{instance:e,listener:t,currentTarget:a}}function gn(e,t){for(var a=t+"Capture",n=[];e!==null;){var o=e,i=o.stateNode;o.tag===5&&i!==null&&(o=i,i=la(e,a),i!=null&&n.unshift(ha(e,i,o)),i=la(e,t),i!=null&&n.push(ha(e,i,o))),e=e.return}return n}function it(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function Xs(e,t,a,n,o){for(var i=t._reactName,s=[];a!==null&&a!==n;){var x=a,l=x.alternate,d=x.stateNode;if(l!==null&&l===n)break;x.tag===5&&d!==null&&(x=d,o?(l=la(a,i),l!=null&&s.unshift(ha(a,l,x))):o||(l=la(a,i),l!=null&&s.push(ha(a,l,x)))),a=a.return}s.length!==0&&e.push({event:t,listeners:s})}var Jc=/\r\n?/g,eu=/\u0000|\uFFFD/g;function Ks(e){return(typeof e=="string"?e:""+e).replace(Jc,`
`).replace(eu,"")}function Ra(e,t,a){if(t=Ks(t),Ks(e)!==t&&a)throw Error(z(425))}function vn(){}var Zo=null,Jo=null;function ei(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var ri=typeof setTimeout=="function"?setTimeout:void 0,ru=typeof clearTimeout=="function"?clearTimeout:void 0,Zs=typeof Promise=="function"?Promise:void 0,tu=typeof queueMicrotask=="function"?queueMicrotask:typeof Zs<"u"?function(e){return Zs.resolve(null).then(e).catch(au)}:ri;function au(e){setTimeout(function(){throw e})}function fo(e,t){var a=t,n=0;do{var o=a.nextSibling;if(e.removeChild(a),o&&o.nodeType===8)if(a=o.data,a==="/$"){if(n===0){e.removeChild(o),ca(t);return}n--}else a!=="$"&&a!=="$?"&&a!=="$!"||n++;a=o}while(a);ca(t)}function Mr(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function Js(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"){if(t===0)return e;t--}else a==="/$"&&t++}e=e.previousSibling}return null}var Lt=Math.random().toString(36).slice(2),sr="__reactFiber$"+Lt,fa="__reactProps$"+Lt,Er="__reactContainer$"+Lt,ti="__reactEvents$"+Lt,nu="__reactListeners$"+Lt,ou="__reactHandles$"+Lt;function Gr(e){var t=e[sr];if(t)return t;for(var a=e.parentNode;a;){if(t=a[Er]||a[sr]){if(a=t.alternate,t.child!==null||a!==null&&a.child!==null)for(e=Js(e);e!==null;){if(a=e[sr])return a;e=Js(e)}return t}e=a,a=e.parentNode}return null}function ja(e){return e=e[sr]||e[Er],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function ut(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(z(33))}function Rn(e){return e[fa]||null}var ai=[],mt=-1;function Vr(e){return{current:e}}function ae(e){0>mt||(e.current=ai[mt],ai[mt]=null,mt--)}function re(e,t){mt++,ai[mt]=e.current,e.current=t}var Ur={},Fe=Vr(Ur),Le=Vr(!1),Jr=Ur;function jt(e,t){var a=e.type.contextTypes;if(!a)return Ur;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var o={},i;for(i in a)o[i]=t[i];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function Te(e){return e=e.childContextTypes,e!=null}function En(){ae(Le),ae(Fe)}function e0(e,t,a){if(Fe.current!==Ur)throw Error(z(168));re(Fe,t),re(Le,a)}function Kl(e,t,a){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return a;n=n.getChildContext();for(var o in n)if(!(o in t))throw Error(z(108,Yd(e)||"Unknown",o));return se({},a,n)}function bn(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||Ur,Jr=Fe.current,re(Fe,e),re(Le,Le.current),!0}function r0(e,t,a){var n=e.stateNode;if(!n)throw Error(z(169));a?(e=Kl(e,t,Jr),n.__reactInternalMemoizedMergedChildContext=e,ae(Le),ae(Fe),re(Fe,e)):ae(Le),re(Le,a)}var mr=null,On=!1,go=!1;function Zl(e){mr===null?mr=[e]:mr.push(e)}function iu(e){On=!0,Zl(e)}function $r(){if(!go&&mr!==null){go=!0;var e=0,t=J;try{var a=mr;for(J=1;e<a.length;e++){var n=a[e];do n=n(!0);while(n!==null)}mr=null,On=!1}catch(o){throw mr!==null&&(mr=mr.slice(e+1)),yl(Mi,$r),o}finally{J=t,go=!1}}return null}var pt=[],ht=0,_n=null,Cn=0,He=[],qe=0,et=null,pr=1,hr="";function Hr(e,t){pt[ht++]=Cn,pt[ht++]=_n,_n=e,Cn=t}function Jl(e,t,a){He[qe++]=pr,He[qe++]=hr,He[qe++]=et,et=e;var n=pr;e=hr;var o=32-tr(n)-1;n&=~(1<<o),a+=1;var i=32-tr(t)+o;if(30<i){var s=o-o%5;i=(n&(1<<s)-1).toString(32),n>>=s,o-=s,pr=1<<32-tr(t)+o|a<<o|n,hr=i+e}else pr=1<<i|a<<o|n,hr=e}function Vi(e){e.return!==null&&(Hr(e,1),Jl(e,1,0))}function $i(e){for(;e===_n;)_n=pt[--ht],pt[ht]=null,Cn=pt[--ht],pt[ht]=null;for(;e===et;)et=He[--qe],He[qe]=null,hr=He[--qe],He[qe]=null,pr=He[--qe],He[qe]=null}var Ue=null,Oe=null,ne=!1,rr=null;function ex(e,t){var a=Ge(5,null,null,0);a.elementType="DELETED",a.stateNode=t,a.return=e,t=e.deletions,t===null?(e.deletions=[a],e.flags|=16):t.push(a)}function t0(e,t){switch(e.tag){case 5:var a=e.type;return t=t.nodeType!==1||a.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ue=e,Oe=Mr(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ue=e,Oe=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(a=et!==null?{id:pr,overflow:hr}:null,e.memoizedState={dehydrated:t,treeContext:a,retryLane:1073741824},a=Ge(18,null,null,0),a.stateNode=t,a.return=e,e.child=a,Ue=e,Oe=null,!0):!1;default:return!1}}function ni(e){return(e.mode&1)!==0&&(e.flags&128)===0}function oi(e){if(ne){var t=Oe;if(t){var a=t;if(!t0(e,t)){if(ni(e))throw Error(z(418));t=Mr(a.nextSibling);var n=Ue;t&&t0(e,t)?ex(n,a):(e.flags=e.flags&-4097|2,ne=!1,Ue=e)}}else{if(ni(e))throw Error(z(418));e.flags=e.flags&-4097|2,ne=!1,Ue=e}}}function a0(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ue=e}function Oa(e){if(e!==Ue)return!1;if(!ne)return a0(e),ne=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!ei(e.type,e.memoizedProps)),t&&(t=Oe)){if(ni(e))throw rx(),Error(z(418));for(;t;)ex(e,t),t=Mr(t.nextSibling)}if(a0(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(z(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"){if(t===0){Oe=Mr(e.nextSibling);break e}t--}else a!=="$"&&a!=="$!"&&a!=="$?"||t++}e=e.nextSibling}Oe=null}}else Oe=Ue?Mr(e.stateNode.nextSibling):null;return!0}function rx(){for(var e=Oe;e;)e=Mr(e.nextSibling)}function At(){Oe=Ue=null,ne=!1}function Hi(e){rr===null?rr=[e]:rr.push(e)}var su=Cr.ReactCurrentBatchConfig;function Wt(e,t,a){if(e=a.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(z(309));var n=a.stateNode}if(!n)throw Error(z(147,e));var o=n,i=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===i?t.ref:(t=function(s){var x=o.refs;s===null?delete x[i]:x[i]=s},t._stringRef=i,t)}if(typeof e!="string")throw Error(z(284));if(!a._owner)throw Error(z(290,e))}return e}function Ua(e,t){throw e=Object.prototype.toString.call(t),Error(z(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function n0(e){var t=e._init;return t(e._payload)}function tx(e){function t(h,m){if(e){var g=h.deletions;g===null?(h.deletions=[m],h.flags|=16):g.push(m)}}function a(h,m){if(!e)return null;for(;m!==null;)t(h,m),m=m.sibling;return null}function n(h,m){for(h=new Map;m!==null;)m.key!==null?h.set(m.key,m):h.set(m.index,m),m=m.sibling;return h}function o(h,m){return h=Rr(h,m),h.index=0,h.sibling=null,h}function i(h,m,g){return h.index=g,e?(g=h.alternate,g!==null?(g=g.index,g<m?(h.flags|=2,m):g):(h.flags|=2,m)):(h.flags|=1048576,m)}function s(h){return e&&h.alternate===null&&(h.flags|=2),h}function x(h,m,g,E){return m===null||m.tag!==6?(m=ko(g,h.mode,E),m.return=h,m):(m=o(m,g),m.return=h,m)}function l(h,m,g,E){var v=g.type;return v===lt?u(h,m,g.props.children,E,g.key):m!==null&&(m.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===wr&&n0(v)===m.type)?(E=o(m,g.props),E.ref=Wt(h,m,g),E.return=h,E):(E=ln(g.type,g.key,g.props,null,h.mode,E),E.ref=Wt(h,m,g),E.return=h,E)}function d(h,m,g,E){return m===null||m.tag!==4||m.stateNode.containerInfo!==g.containerInfo||m.stateNode.implementation!==g.implementation?(m=wo(g,h.mode,E),m.return=h,m):(m=o(m,g.children||[]),m.return=h,m)}function u(h,m,g,E,v){return m===null||m.tag!==7?(m=Zr(g,h.mode,E,v),m.return=h,m):(m=o(m,g),m.return=h,m)}function p(h,m,g){if(typeof m=="string"&&m!==""||typeof m=="number")return m=ko(""+m,h.mode,g),m.return=h,m;if(typeof m=="object"&&m!==null){switch(m.$$typeof){case Da:return g=ln(m.type,m.key,m.props,null,h.mode,g),g.ref=Wt(h,null,m),g.return=h,g;case st:return m=wo(m,h.mode,g),m.return=h,m;case wr:var E=m._init;return p(h,E(m._payload),g)}if(Ht(m)||Tt(m))return m=Zr(m,h.mode,g,null),m.return=h,m;Ua(h,m)}return null}function f(h,m,g,E){var v=m!==null?m.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return v!==null?null:x(h,m,""+g,E);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Da:return g.key===v?l(h,m,g,E):null;case st:return g.key===v?d(h,m,g,E):null;case wr:return v=g._init,f(h,m,v(g._payload),E)}if(Ht(g)||Tt(g))return v!==null?null:u(h,m,g,E,null);Ua(h,g)}return null}function k(h,m,g,E,v){if(typeof E=="string"&&E!==""||typeof E=="number")return h=h.get(g)||null,x(m,h,""+E,v);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case Da:return h=h.get(E.key===null?g:E.key)||null,l(m,h,E,v);case st:return h=h.get(E.key===null?g:E.key)||null,d(m,h,E,v);case wr:var b=E._init;return k(h,m,g,b(E._payload),v)}if(Ht(E)||Tt(E))return h=h.get(g)||null,u(m,h,E,v,null);Ua(m,E)}return null}function C(h,m,g,E){for(var v=null,b=null,c=m,_=m=0,A=null;c!==null&&_<g.length;_++){c.index>_?(A=c,c=null):A=c.sibling;var j=f(h,c,g[_],E);if(j===null){c===null&&(c=A);break}e&&c&&j.alternate===null&&t(h,c),m=i(j,m,_),b===null?v=j:b.sibling=j,b=j,c=A}if(_===g.length)return a(h,c),ne&&Hr(h,_),v;if(c===null){for(;_<g.length;_++)c=p(h,g[_],E),c!==null&&(m=i(c,m,_),b===null?v=c:b.sibling=c,b=c);return ne&&Hr(h,_),v}for(c=n(h,c);_<g.length;_++)A=k(c,h,_,g[_],E),A!==null&&(e&&A.alternate!==null&&c.delete(A.key===null?_:A.key),m=i(A,m,_),b===null?v=A:b.sibling=A,b=A);return e&&c.forEach(function(N){return t(h,N)}),ne&&Hr(h,_),v}function y(h,m,g,E){var v=Tt(g);if(typeof v!="function")throw Error(z(150));if(g=v.call(g),g==null)throw Error(z(151));for(var b=v=null,c=m,_=m=0,A=null,j=g.next();c!==null&&!j.done;_++,j=g.next()){c.index>_?(A=c,c=null):A=c.sibling;var N=f(h,c,j.value,E);if(N===null){c===null&&(c=A);break}e&&c&&N.alternate===null&&t(h,c),m=i(N,m,_),b===null?v=N:b.sibling=N,b=N,c=A}if(j.done)return a(h,c),ne&&Hr(h,_),v;if(c===null){for(;!j.done;_++,j=g.next())j=p(h,j.value,E),j!==null&&(m=i(j,m,_),b===null?v=j:b.sibling=j,b=j);return ne&&Hr(h,_),v}for(c=n(h,c);!j.done;_++,j=g.next())j=k(c,h,_,j.value,E),j!==null&&(e&&j.alternate!==null&&c.delete(j.key===null?_:j.key),m=i(j,m,_),b===null?v=j:b.sibling=j,b=j);return e&&c.forEach(function(S){return t(h,S)}),ne&&Hr(h,_),v}function w(h,m,g,E){if(typeof g=="object"&&g!==null&&g.type===lt&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Da:e:{for(var v=g.key,b=m;b!==null;){if(b.key===v){if(v=g.type,v===lt){if(b.tag===7){a(h,b.sibling),m=o(b,g.props.children),m.return=h,h=m;break e}}else if(b.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===wr&&n0(v)===b.type){a(h,b.sibling),m=o(b,g.props),m.ref=Wt(h,b,g),m.return=h,h=m;break e}a(h,b);break}else t(h,b);b=b.sibling}g.type===lt?(m=Zr(g.props.children,h.mode,E,g.key),m.return=h,h=m):(E=ln(g.type,g.key,g.props,null,h.mode,E),E.ref=Wt(h,m,g),E.return=h,h=E)}return s(h);case st:e:{for(b=g.key;m!==null;){if(m.key===b)if(m.tag===4&&m.stateNode.containerInfo===g.containerInfo&&m.stateNode.implementation===g.implementation){a(h,m.sibling),m=o(m,g.children||[]),m.return=h,h=m;break e}else{a(h,m);break}else t(h,m);m=m.sibling}m=wo(g,h.mode,E),m.return=h,h=m}return s(h);case wr:return b=g._init,w(h,m,b(g._payload),E)}if(Ht(g))return C(h,m,g,E);if(Tt(g))return y(h,m,g,E);Ua(h,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,m!==null&&m.tag===6?(a(h,m.sibling),m=o(m,g),m.return=h,h=m):(a(h,m),m=ko(g,h.mode,E),m.return=h,h=m),s(h)):a(h,m)}return w}var Ft=tx(!0),ax=tx(!1),yn=Vr(null),kn=null,ft=null,qi=null;function Gi(){qi=ft=kn=null}function Qi(e){var t=yn.current;ae(yn),e._currentValue=t}function ii(e,t,a){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===a)break;e=e.return}}function yt(e,t){kn=e,qi=ft=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(Me=!0),e.firstContext=null)}function Xe(e){var t=e._currentValue;if(qi!==e)if(e={context:e,memoizedValue:t,next:null},ft===null){if(kn===null)throw Error(z(308));ft=e,kn.dependencies={lanes:0,firstContext:e}}else ft=ft.next=e;return t}var Qr=null;function Xi(e){Qr===null?Qr=[e]:Qr.push(e)}function nx(e,t,a,n){var o=t.interleaved;return o===null?(a.next=a,Xi(t)):(a.next=o.next,o.next=a),t.interleaved=a,br(e,n)}function br(e,t){e.lanes|=t;var a=e.alternate;for(a!==null&&(a.lanes|=t),a=e,e=e.return;e!==null;)e.childLanes|=t,a=e.alternate,a!==null&&(a.childLanes|=t),a=e,e=e.return;return a.tag===3?a.stateNode:null}var Br=!1;function Ki(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ox(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function gr(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function Lr(e,t,a){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,K&2){var o=n.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),n.pending=t,br(e,a)}return o=n.interleaved,o===null?(t.next=t,Xi(n)):(t.next=o.next,o.next=t),n.interleaved=t,br(e,a)}function rn(e,t,a){if(t=t.updateQueue,t!==null&&(t=t.shared,(a&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Li(e,a)}}function o0(e,t){var a=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,a===n)){var o=null,i=null;if(a=a.firstBaseUpdate,a!==null){do{var s={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};i===null?o=i=s:i=i.next=s,a=a.next}while(a!==null);i===null?o=i=t:i=i.next=t}else o=i=t;a={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:i,shared:n.shared,effects:n.effects},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=t:e.next=t,a.lastBaseUpdate=t}function wn(e,t,a,n){var o=e.updateQueue;Br=!1;var i=o.firstBaseUpdate,s=o.lastBaseUpdate,x=o.shared.pending;if(x!==null){o.shared.pending=null;var l=x,d=l.next;l.next=null,s===null?i=d:s.next=d,s=l;var u=e.alternate;u!==null&&(u=u.updateQueue,x=u.lastBaseUpdate,x!==s&&(x===null?u.firstBaseUpdate=d:x.next=d,u.lastBaseUpdate=l))}if(i!==null){var p=o.baseState;s=0,u=d=l=null,x=i;do{var f=x.lane,k=x.eventTime;if((n&f)===f){u!==null&&(u=u.next={eventTime:k,lane:0,tag:x.tag,payload:x.payload,callback:x.callback,next:null});e:{var C=e,y=x;switch(f=t,k=a,y.tag){case 1:if(C=y.payload,typeof C=="function"){p=C.call(k,p,f);break e}p=C;break e;case 3:C.flags=C.flags&-65537|128;case 0:if(C=y.payload,f=typeof C=="function"?C.call(k,p,f):C,f==null)break e;p=se({},p,f);break e;case 2:Br=!0}}x.callback!==null&&x.lane!==0&&(e.flags|=64,f=o.effects,f===null?o.effects=[x]:f.push(x))}else k={eventTime:k,lane:f,tag:x.tag,payload:x.payload,callback:x.callback,next:null},u===null?(d=u=k,l=p):u=u.next=k,s|=f;if(x=x.next,x===null){if(x=o.shared.pending,x===null)break;f=x,x=f.next,f.next=null,o.lastBaseUpdate=f,o.shared.pending=null}}while(!0);if(u===null&&(l=p),o.baseState=l,o.firstBaseUpdate=d,o.lastBaseUpdate=u,t=o.shared.interleaved,t!==null){o=t;do s|=o.lane,o=o.next;while(o!==t)}else i===null&&(o.shared.lanes=0);tt|=s,e.lanes=s,e.memoizedState=p}}function i0(e,t,a){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],o=n.callback;if(o!==null){if(n.callback=null,n=a,typeof o!="function")throw Error(z(191,o));o.call(n)}}}var Aa={},xr=Vr(Aa),ga=Vr(Aa),va=Vr(Aa);function Xr(e){if(e===Aa)throw Error(z(174));return e}function Zi(e,t){switch(re(va,t),re(ga,e),re(xr,Aa),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:Oo(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=Oo(t,e)}ae(xr),re(xr,t)}function Dt(){ae(xr),ae(ga),ae(va)}function ix(e){Xr(va.current);var t=Xr(xr.current),a=Oo(t,e.type);t!==a&&(re(ga,e),re(xr,a))}function Ji(e){ga.current===e&&(ae(xr),ae(ga))}var oe=Vr(0);function Bn(e){for(var t=e;t!==null;){if(t.tag===13){var a=t.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var vo=[];function es(){for(var e=0;e<vo.length;e++)vo[e]._workInProgressVersionPrimary=null;vo.length=0}var tn=Cr.ReactCurrentDispatcher,Eo=Cr.ReactCurrentBatchConfig,rt=0,ie=null,pe=null,ge=null,jn=!1,ra=!1,Ea=0,lu=0;function Be(){throw Error(z(321))}function rs(e,t){if(t===null)return!1;for(var a=0;a<t.length&&a<e.length;a++)if(!nr(e[a],t[a]))return!1;return!0}function ts(e,t,a,n,o,i){if(rt=i,ie=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,tn.current=e===null||e.memoizedState===null?uu:mu,e=a(n,o),ra){i=0;do{if(ra=!1,Ea=0,25<=i)throw Error(z(301));i+=1,ge=pe=null,t.updateQueue=null,tn.current=pu,e=a(n,o)}while(ra)}if(tn.current=An,t=pe!==null&&pe.next!==null,rt=0,ge=pe=ie=null,jn=!1,t)throw Error(z(300));return e}function as(){var e=Ea!==0;return Ea=0,e}function ir(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ge===null?ie.memoizedState=ge=e:ge=ge.next=e,ge}function Ke(){if(pe===null){var e=ie.alternate;e=e!==null?e.memoizedState:null}else e=pe.next;var t=ge===null?ie.memoizedState:ge.next;if(t!==null)ge=t,pe=e;else{if(e===null)throw Error(z(310));pe=e,e={memoizedState:pe.memoizedState,baseState:pe.baseState,baseQueue:pe.baseQueue,queue:pe.queue,next:null},ge===null?ie.memoizedState=ge=e:ge=ge.next=e}return ge}function ba(e,t){return typeof t=="function"?t(e):t}function bo(e){var t=Ke(),a=t.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=e;var n=pe,o=n.baseQueue,i=a.pending;if(i!==null){if(o!==null){var s=o.next;o.next=i.next,i.next=s}n.baseQueue=o=i,a.pending=null}if(o!==null){i=o.next,n=n.baseState;var x=s=null,l=null,d=i;do{var u=d.lane;if((rt&u)===u)l!==null&&(l=l.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),n=d.hasEagerState?d.eagerState:e(n,d.action);else{var p={lane:u,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};l===null?(x=l=p,s=n):l=l.next=p,ie.lanes|=u,tt|=u}d=d.next}while(d!==null&&d!==i);l===null?s=n:l.next=x,nr(n,t.memoizedState)||(Me=!0),t.memoizedState=n,t.baseState=s,t.baseQueue=l,a.lastRenderedState=n}if(e=a.interleaved,e!==null){o=e;do i=o.lane,ie.lanes|=i,tt|=i,o=o.next;while(o!==e)}else o===null&&(a.lanes=0);return[t.memoizedState,a.dispatch]}function _o(e){var t=Ke(),a=t.queue;if(a===null)throw Error(z(311));a.lastRenderedReducer=e;var n=a.dispatch,o=a.pending,i=t.memoizedState;if(o!==null){a.pending=null;var s=o=o.next;do i=e(i,s.action),s=s.next;while(s!==o);nr(i,t.memoizedState)||(Me=!0),t.memoizedState=i,t.baseQueue===null&&(t.baseState=i),a.lastRenderedState=i}return[i,n]}function sx(){}function lx(e,t){var a=ie,n=Ke(),o=t(),i=!nr(n.memoizedState,o);if(i&&(n.memoizedState=o,Me=!0),n=n.queue,ns(cx.bind(null,a,n,e),[e]),n.getSnapshot!==t||i||ge!==null&&ge.memoizedState.tag&1){if(a.flags|=2048,_a(9,dx.bind(null,a,n,o,t),void 0,null),be===null)throw Error(z(349));rt&30||xx(a,t,o)}return o}function xx(e,t,a){e.flags|=16384,e={getSnapshot:t,value:a},t=ie.updateQueue,t===null?(t={lastEffect:null,stores:null},ie.updateQueue=t,t.stores=[e]):(a=t.stores,a===null?t.stores=[e]:a.push(e))}function dx(e,t,a,n){t.value=a,t.getSnapshot=n,ux(t)&&mx(e)}function cx(e,t,a){return a(function(){ux(t)&&mx(e)})}function ux(e){var t=e.getSnapshot;e=e.value;try{var a=t();return!nr(e,a)}catch{return!0}}function mx(e){var t=br(e,1);t!==null&&ar(t,e,1,-1)}function s0(e){var t=ir();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ba,lastRenderedState:e},t.queue=e,e=e.dispatch=cu.bind(null,ie,e),[t.memoizedState,e]}function _a(e,t,a,n){return e={tag:e,create:t,destroy:a,deps:n,next:null},t=ie.updateQueue,t===null?(t={lastEffect:null,stores:null},ie.updateQueue=t,t.lastEffect=e.next=e):(a=t.lastEffect,a===null?t.lastEffect=e.next=e:(n=a.next,a.next=e,e.next=n,t.lastEffect=e)),e}function px(){return Ke().memoizedState}function an(e,t,a,n){var o=ir();ie.flags|=e,o.memoizedState=_a(1|t,a,void 0,n===void 0?null:n)}function Un(e,t,a,n){var o=Ke();n=n===void 0?null:n;var i=void 0;if(pe!==null){var s=pe.memoizedState;if(i=s.destroy,n!==null&&rs(n,s.deps)){o.memoizedState=_a(t,a,i,n);return}}ie.flags|=e,o.memoizedState=_a(1|t,a,i,n)}function l0(e,t){return an(8390656,8,e,t)}function ns(e,t){return Un(2048,8,e,t)}function hx(e,t){return Un(4,2,e,t)}function fx(e,t){return Un(4,4,e,t)}function gx(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function vx(e,t,a){return a=a!=null?a.concat([e]):null,Un(4,4,gx.bind(null,t,e),a)}function os(){}function Ex(e,t){var a=Ke();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&rs(t,n[1])?n[0]:(a.memoizedState=[e,t],e)}function bx(e,t){var a=Ke();t=t===void 0?null:t;var n=a.memoizedState;return n!==null&&t!==null&&rs(t,n[1])?n[0]:(e=e(),a.memoizedState=[e,t],e)}function _x(e,t,a){return rt&21?(nr(a,t)||(a=Bl(),ie.lanes|=a,tt|=a,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,Me=!0),e.memoizedState=a)}function xu(e,t){var a=J;J=a!==0&&4>a?a:4,e(!0);var n=Eo.transition;Eo.transition={};try{e(!1),t()}finally{J=a,Eo.transition=n}}function Cx(){return Ke().memoizedState}function du(e,t,a){var n=Ir(e);if(a={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null},yx(e))kx(t,a);else if(a=nx(e,t,a,n),a!==null){var o=Ne();ar(a,e,n,o),wx(a,t,n)}}function cu(e,t,a){var n=Ir(e),o={lane:n,action:a,hasEagerState:!1,eagerState:null,next:null};if(yx(e))kx(t,o);else{var i=e.alternate;if(e.lanes===0&&(i===null||i.lanes===0)&&(i=t.lastRenderedReducer,i!==null))try{var s=t.lastRenderedState,x=i(s,a);if(o.hasEagerState=!0,o.eagerState=x,nr(x,s)){var l=t.interleaved;l===null?(o.next=o,Xi(t)):(o.next=l.next,l.next=o),t.interleaved=o;return}}catch{}finally{}a=nx(e,t,o,n),a!==null&&(o=Ne(),ar(a,e,n,o),wx(a,t,n))}}function yx(e){var t=e.alternate;return e===ie||t!==null&&t===ie}function kx(e,t){ra=jn=!0;var a=e.pending;a===null?t.next=t:(t.next=a.next,a.next=t),e.pending=t}function wx(e,t,a){if(a&4194240){var n=t.lanes;n&=e.pendingLanes,a|=n,t.lanes=a,Li(e,a)}}var An={readContext:Xe,useCallback:Be,useContext:Be,useEffect:Be,useImperativeHandle:Be,useInsertionEffect:Be,useLayoutEffect:Be,useMemo:Be,useReducer:Be,useRef:Be,useState:Be,useDebugValue:Be,useDeferredValue:Be,useTransition:Be,useMutableSource:Be,useSyncExternalStore:Be,useId:Be,unstable_isNewReconciler:!1},uu={readContext:Xe,useCallback:function(e,t){return ir().memoizedState=[e,t===void 0?null:t],e},useContext:Xe,useEffect:l0,useImperativeHandle:function(e,t,a){return a=a!=null?a.concat([e]):null,an(4194308,4,gx.bind(null,t,e),a)},useLayoutEffect:function(e,t){return an(4194308,4,e,t)},useInsertionEffect:function(e,t){return an(4,2,e,t)},useMemo:function(e,t){var a=ir();return t=t===void 0?null:t,e=e(),a.memoizedState=[e,t],e},useReducer:function(e,t,a){var n=ir();return t=a!==void 0?a(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=du.bind(null,ie,e),[n.memoizedState,e]},useRef:function(e){var t=ir();return e={current:e},t.memoizedState=e},useState:s0,useDebugValue:os,useDeferredValue:function(e){return ir().memoizedState=e},useTransition:function(){var e=s0(!1),t=e[0];return e=xu.bind(null,e[1]),ir().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,a){var n=ie,o=ir();if(ne){if(a===void 0)throw Error(z(407));a=a()}else{if(a=t(),be===null)throw Error(z(349));rt&30||xx(n,t,a)}o.memoizedState=a;var i={value:a,getSnapshot:t};return o.queue=i,l0(cx.bind(null,n,i,e),[e]),n.flags|=2048,_a(9,dx.bind(null,n,i,a,t),void 0,null),a},useId:function(){var e=ir(),t=be.identifierPrefix;if(ne){var a=hr,n=pr;a=(n&~(1<<32-tr(n)-1)).toString(32)+a,t=":"+t+"R"+a,a=Ea++,0<a&&(t+="H"+a.toString(32)),t+=":"}else a=lu++,t=":"+t+"r"+a.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},mu={readContext:Xe,useCallback:Ex,useContext:Xe,useEffect:ns,useImperativeHandle:vx,useInsertionEffect:hx,useLayoutEffect:fx,useMemo:bx,useReducer:bo,useRef:px,useState:function(){return bo(ba)},useDebugValue:os,useDeferredValue:function(e){var t=Ke();return _x(t,pe.memoizedState,e)},useTransition:function(){var e=bo(ba)[0],t=Ke().memoizedState;return[e,t]},useMutableSource:sx,useSyncExternalStore:lx,useId:Cx,unstable_isNewReconciler:!1},pu={readContext:Xe,useCallback:Ex,useContext:Xe,useEffect:ns,useImperativeHandle:vx,useInsertionEffect:hx,useLayoutEffect:fx,useMemo:bx,useReducer:_o,useRef:px,useState:function(){return _o(ba)},useDebugValue:os,useDeferredValue:function(e){var t=Ke();return pe===null?t.memoizedState=e:_x(t,pe.memoizedState,e)},useTransition:function(){var e=_o(ba)[0],t=Ke().memoizedState;return[e,t]},useMutableSource:sx,useSyncExternalStore:lx,useId:Cx,unstable_isNewReconciler:!1};function Je(e,t){if(e&&e.defaultProps){t=se({},t),e=e.defaultProps;for(var a in e)t[a]===void 0&&(t[a]=e[a]);return t}return t}function si(e,t,a,n){t=e.memoizedState,a=a(n,t),a=a==null?t:se({},t,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Wn={isMounted:function(e){return(e=e._reactInternals)?ot(e)===e:!1},enqueueSetState:function(e,t,a){e=e._reactInternals;var n=Ne(),o=Ir(e),i=gr(n,o);i.payload=t,a!=null&&(i.callback=a),t=Lr(e,i,o),t!==null&&(ar(t,e,o,n),rn(t,e,o))},enqueueReplaceState:function(e,t,a){e=e._reactInternals;var n=Ne(),o=Ir(e),i=gr(n,o);i.tag=1,i.payload=t,a!=null&&(i.callback=a),t=Lr(e,i,o),t!==null&&(ar(t,e,o,n),rn(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var a=Ne(),n=Ir(e),o=gr(a,n);o.tag=2,t!=null&&(o.callback=t),t=Lr(e,o,n),t!==null&&(ar(t,e,n,a),rn(t,e,n))}};function x0(e,t,a,n,o,i,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,i,s):t.prototype&&t.prototype.isPureReactComponent?!ma(a,n)||!ma(o,i):!0}function Bx(e,t,a){var n=!1,o=Ur,i=t.contextType;return typeof i=="object"&&i!==null?i=Xe(i):(o=Te(t)?Jr:Fe.current,n=t.contextTypes,i=(n=n!=null)?jt(e,o):Ur),t=new t(a,i),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=Wn,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=i),t}function d0(e,t,a,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(a,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(a,n),t.state!==e&&Wn.enqueueReplaceState(t,t.state,null)}function li(e,t,a,n){var o=e.stateNode;o.props=a,o.state=e.memoizedState,o.refs={},Ki(e);var i=t.contextType;typeof i=="object"&&i!==null?o.context=Xe(i):(i=Te(t)?Jr:Fe.current,o.context=jt(e,i)),o.state=e.memoizedState,i=t.getDerivedStateFromProps,typeof i=="function"&&(si(e,t,i,a),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&Wn.enqueueReplaceState(o,o.state,null),wn(e,a,o,n),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function Nt(e,t){try{var a="",n=t;do a+=Wd(n),n=n.return;while(n);var o=a}catch(i){o=`
Error generating stack: `+i.message+`
`+i.stack}return{value:e,source:t,stack:o,digest:null}}function Co(e,t,a){return{value:e,source:null,stack:a??null,digest:t??null}}function xi(e,t){try{console.error(t.value)}catch(a){setTimeout(function(){throw a})}}var hu=typeof WeakMap=="function"?WeakMap:Map;function jx(e,t,a){a=gr(-1,a),a.tag=3,a.payload={element:null};var n=t.value;return a.callback=function(){Dn||(Dn=!0,Ei=n),xi(e,t)},a}function Ax(e,t,a){a=gr(-1,a),a.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var o=t.value;a.payload=function(){return n(o)},a.callback=function(){xi(e,t)}}var i=e.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(a.callback=function(){xi(e,t),typeof n!="function"&&(Tr===null?Tr=new Set([this]):Tr.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),a}function c0(e,t,a){var n=e.pingCache;if(n===null){n=e.pingCache=new hu;var o=new Set;n.set(t,o)}else o=n.get(t),o===void 0&&(o=new Set,n.set(t,o));o.has(a)||(o.add(a),e=Fu.bind(null,e,t,a),t.then(e,e))}function u0(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function m0(e,t,a,n,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(t=gr(-1,1),t.tag=2,Lr(a,t,1))),a.lanes|=1),e)}var fu=Cr.ReactCurrentOwner,Me=!1;function De(e,t,a,n){t.child=e===null?ax(t,null,a,n):Ft(t,e.child,a,n)}function p0(e,t,a,n,o){a=a.render;var i=t.ref;return yt(t,o),n=ts(e,t,a,n,i,o),a=as(),e!==null&&!Me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,_r(e,t,o)):(ne&&a&&Vi(t),t.flags|=1,De(e,t,n,o),t.child)}function h0(e,t,a,n,o){if(e===null){var i=a.type;return typeof i=="function"&&!ms(i)&&i.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(t.tag=15,t.type=i,Fx(e,t,i,n,o)):(e=ln(a.type,null,n,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(i=e.child,!(e.lanes&o)){var s=i.memoizedProps;if(a=a.compare,a=a!==null?a:ma,a(s,n)&&e.ref===t.ref)return _r(e,t,o)}return t.flags|=1,e=Rr(i,n),e.ref=t.ref,e.return=t,t.child=e}function Fx(e,t,a,n,o){if(e!==null){var i=e.memoizedProps;if(ma(i,n)&&e.ref===t.ref)if(Me=!1,t.pendingProps=n=i,(e.lanes&o)!==0)e.flags&131072&&(Me=!0);else return t.lanes=e.lanes,_r(e,t,o)}return di(e,t,a,n,o)}function Dx(e,t,a){var n=t.pendingProps,o=n.children,i=e!==null?e.memoizedState:null;if(n.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},re(vt,Re),Re|=a;else{if(!(a&1073741824))return e=i!==null?i.baseLanes|a:a,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,re(vt,Re),Re|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=i!==null?i.baseLanes:a,re(vt,Re),Re|=n}else i!==null?(n=i.baseLanes|a,t.memoizedState=null):n=a,re(vt,Re),Re|=n;return De(e,t,o,a),t.child}function Nx(e,t){var a=t.ref;(e===null&&a!==null||e!==null&&e.ref!==a)&&(t.flags|=512,t.flags|=2097152)}function di(e,t,a,n,o){var i=Te(a)?Jr:Fe.current;return i=jt(t,i),yt(t,o),a=ts(e,t,a,n,i,o),n=as(),e!==null&&!Me?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,_r(e,t,o)):(ne&&n&&Vi(t),t.flags|=1,De(e,t,a,o),t.child)}function f0(e,t,a,n,o){if(Te(a)){var i=!0;bn(t)}else i=!1;if(yt(t,o),t.stateNode===null)nn(e,t),Bx(t,a,n),li(t,a,n,o),n=!0;else if(e===null){var s=t.stateNode,x=t.memoizedProps;s.props=x;var l=s.context,d=a.contextType;typeof d=="object"&&d!==null?d=Xe(d):(d=Te(a)?Jr:Fe.current,d=jt(t,d));var u=a.getDerivedStateFromProps,p=typeof u=="function"||typeof s.getSnapshotBeforeUpdate=="function";p||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(x!==n||l!==d)&&d0(t,s,n,d),Br=!1;var f=t.memoizedState;s.state=f,wn(t,n,s,o),l=t.memoizedState,x!==n||f!==l||Le.current||Br?(typeof u=="function"&&(si(t,a,u,n),l=t.memoizedState),(x=Br||x0(t,a,x,n,f,l,d))?(p||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=l),s.props=n,s.state=l,s.context=d,n=x):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{s=t.stateNode,ox(e,t),x=t.memoizedProps,d=t.type===t.elementType?x:Je(t.type,x),s.props=d,p=t.pendingProps,f=s.context,l=a.contextType,typeof l=="object"&&l!==null?l=Xe(l):(l=Te(a)?Jr:Fe.current,l=jt(t,l));var k=a.getDerivedStateFromProps;(u=typeof k=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(x!==p||f!==l)&&d0(t,s,n,l),Br=!1,f=t.memoizedState,s.state=f,wn(t,n,s,o);var C=t.memoizedState;x!==p||f!==C||Le.current||Br?(typeof k=="function"&&(si(t,a,k,n),C=t.memoizedState),(d=Br||x0(t,a,d,n,f,C,l)||!1)?(u||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(n,C,l),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(n,C,l)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||x===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=C),s.props=n,s.state=C,s.context=l,n=d):(typeof s.componentDidUpdate!="function"||x===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||x===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),n=!1)}return ci(e,t,a,n,i,o)}function ci(e,t,a,n,o,i){Nx(e,t);var s=(t.flags&128)!==0;if(!n&&!s)return o&&r0(t,a,!1),_r(e,t,i);n=t.stateNode,fu.current=t;var x=s&&typeof a.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&s?(t.child=Ft(t,e.child,null,i),t.child=Ft(t,null,x,i)):De(e,t,x,i),t.memoizedState=n.state,o&&r0(t,a,!0),t.child}function Px(e){var t=e.stateNode;t.pendingContext?e0(e,t.pendingContext,t.pendingContext!==t.context):t.context&&e0(e,t.context,!1),Zi(e,t.containerInfo)}function g0(e,t,a,n,o){return At(),Hi(o),t.flags|=256,De(e,t,a,n),t.child}var ui={dehydrated:null,treeContext:null,retryLane:0};function mi(e){return{baseLanes:e,cachePool:null,transitions:null}}function Sx(e,t,a){var n=t.pendingProps,o=oe.current,i=!1,s=(t.flags&128)!==0,x;if((x=s)||(x=e!==null&&e.memoizedState===null?!1:(o&2)!==0),x?(i=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),re(oe,o&1),e===null)return oi(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=n.children,e=n.fallback,i?(n=t.mode,i=t.child,s={mode:"hidden",children:s},!(n&1)&&i!==null?(i.childLanes=0,i.pendingProps=s):i=$n(s,n,0,null),e=Zr(e,n,a,null),i.return=t,e.return=t,i.sibling=e,t.child=i,t.child.memoizedState=mi(a),t.memoizedState=ui,e):is(t,s));if(o=e.memoizedState,o!==null&&(x=o.dehydrated,x!==null))return gu(e,t,s,n,x,o,a);if(i){i=n.fallback,s=t.mode,o=e.child,x=o.sibling;var l={mode:"hidden",children:n.children};return!(s&1)&&t.child!==o?(n=t.child,n.childLanes=0,n.pendingProps=l,t.deletions=null):(n=Rr(o,l),n.subtreeFlags=o.subtreeFlags&14680064),x!==null?i=Rr(x,i):(i=Zr(i,s,a,null),i.flags|=2),i.return=t,n.return=t,n.sibling=i,t.child=n,n=i,i=t.child,s=e.child.memoizedState,s=s===null?mi(a):{baseLanes:s.baseLanes|a,cachePool:null,transitions:s.transitions},i.memoizedState=s,i.childLanes=e.childLanes&~a,t.memoizedState=ui,n}return i=e.child,e=i.sibling,n=Rr(i,{mode:"visible",children:n.children}),!(t.mode&1)&&(n.lanes=a),n.return=t,n.sibling=null,e!==null&&(a=t.deletions,a===null?(t.deletions=[e],t.flags|=16):a.push(e)),t.child=n,t.memoizedState=null,n}function is(e,t){return t=$n({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function Wa(e,t,a,n){return n!==null&&Hi(n),Ft(t,e.child,null,a),e=is(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function gu(e,t,a,n,o,i,s){if(a)return t.flags&256?(t.flags&=-257,n=Co(Error(z(422))),Wa(e,t,s,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(i=n.fallback,o=t.mode,n=$n({mode:"visible",children:n.children},o,0,null),i=Zr(i,o,s,null),i.flags|=2,n.return=t,i.return=t,n.sibling=i,t.child=n,t.mode&1&&Ft(t,e.child,null,s),t.child.memoizedState=mi(s),t.memoizedState=ui,i);if(!(t.mode&1))return Wa(e,t,s,null);if(o.data==="$!"){if(n=o.nextSibling&&o.nextSibling.dataset,n)var x=n.dgst;return n=x,i=Error(z(419)),n=Co(i,n,void 0),Wa(e,t,s,n)}if(x=(s&e.childLanes)!==0,Me||x){if(n=be,n!==null){switch(s&-s){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(n.suspendedLanes|s)?0:o,o!==0&&o!==i.retryLane&&(i.retryLane=o,br(e,o),ar(n,e,o,-1))}return us(),n=Co(Error(z(421))),Wa(e,t,s,n)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=Du.bind(null,e),o._reactRetry=t,null):(e=i.treeContext,Oe=Mr(o.nextSibling),Ue=t,ne=!0,rr=null,e!==null&&(He[qe++]=pr,He[qe++]=hr,He[qe++]=et,pr=e.id,hr=e.overflow,et=t),t=is(t,n.children),t.flags|=4096,t)}function v0(e,t,a){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),ii(e.return,t,a)}function yo(e,t,a,n,o){var i=e.memoizedState;i===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:a,tailMode:o}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=n,i.tail=a,i.tailMode=o)}function zx(e,t,a){var n=t.pendingProps,o=n.revealOrder,i=n.tail;if(De(e,t,n.children,a),n=oe.current,n&2)n=n&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&v0(e,a,t);else if(e.tag===19)v0(e,a,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(re(oe,n),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(a=t.child,o=null;a!==null;)e=a.alternate,e!==null&&Bn(e)===null&&(o=a),a=a.sibling;a=o,a===null?(o=t.child,t.child=null):(o=a.sibling,a.sibling=null),yo(t,!1,o,a,i);break;case"backwards":for(a=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&Bn(e)===null){t.child=o;break}e=o.sibling,o.sibling=a,a=o,o=e}yo(t,!0,a,null,i);break;case"together":yo(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function nn(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function _r(e,t,a){if(e!==null&&(t.dependencies=e.dependencies),tt|=t.lanes,!(a&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(z(153));if(t.child!==null){for(e=t.child,a=Rr(e,e.pendingProps),t.child=a,a.return=t;e.sibling!==null;)e=e.sibling,a=a.sibling=Rr(e,e.pendingProps),a.return=t;a.sibling=null}return t.child}function vu(e,t,a){switch(t.tag){case 3:Px(t),At();break;case 5:ix(t);break;case 1:Te(t.type)&&bn(t);break;case 4:Zi(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,o=t.memoizedProps.value;re(yn,n._currentValue),n._currentValue=o;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(re(oe,oe.current&1),t.flags|=128,null):a&t.child.childLanes?Sx(e,t,a):(re(oe,oe.current&1),e=_r(e,t,a),e!==null?e.sibling:null);re(oe,oe.current&1);break;case 19:if(n=(a&t.childLanes)!==0,e.flags&128){if(n)return zx(e,t,a);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),re(oe,oe.current),n)break;return null;case 22:case 23:return t.lanes=0,Dx(e,t,a)}return _r(e,t,a)}var Mx,pi,Lx,Tx;Mx=function(e,t){for(var a=t.child;a!==null;){if(a.tag===5||a.tag===6)e.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===t)break;for(;a.sibling===null;){if(a.return===null||a.return===t)return;a=a.return}a.sibling.return=a.return,a=a.sibling}};pi=function(){};Lx=function(e,t,a,n){var o=e.memoizedProps;if(o!==n){e=t.stateNode,Xr(xr.current);var i=null;switch(a){case"input":o=Lo(e,o),n=Lo(e,n),i=[];break;case"select":o=se({},o,{value:void 0}),n=se({},n,{value:void 0}),i=[];break;case"textarea":o=Ro(e,o),n=Ro(e,n),i=[];break;default:typeof o.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=vn)}Uo(a,n);var s;a=null;for(d in o)if(!n.hasOwnProperty(d)&&o.hasOwnProperty(d)&&o[d]!=null)if(d==="style"){var x=o[d];for(s in x)x.hasOwnProperty(s)&&(a||(a={}),a[s]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(ia.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in n){var l=n[d];if(x=o!=null?o[d]:void 0,n.hasOwnProperty(d)&&l!==x&&(l!=null||x!=null))if(d==="style")if(x){for(s in x)!x.hasOwnProperty(s)||l&&l.hasOwnProperty(s)||(a||(a={}),a[s]="");for(s in l)l.hasOwnProperty(s)&&x[s]!==l[s]&&(a||(a={}),a[s]=l[s])}else a||(i||(i=[]),i.push(d,a)),a=l;else d==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,x=x?x.__html:void 0,l!=null&&x!==l&&(i=i||[]).push(d,l)):d==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(d,""+l):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(ia.hasOwnProperty(d)?(l!=null&&d==="onScroll"&&te("scroll",e),i||x===l||(i=[])):(i=i||[]).push(d,l))}a&&(i=i||[]).push("style",a);var d=i;(t.updateQueue=d)&&(t.flags|=4)}};Tx=function(e,t,a,n){a!==n&&(t.flags|=4)};function Yt(e,t){if(!ne)switch(e.tailMode){case"hidden":t=e.tail;for(var a=null;t!==null;)t.alternate!==null&&(a=t),t=t.sibling;a===null?e.tail=null:a.sibling=null;break;case"collapsed":a=e.tail;for(var n=null;a!==null;)a.alternate!==null&&(n=a),a=a.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function je(e){var t=e.alternate!==null&&e.alternate.child===e.child,a=0,n=0;if(t)for(var o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags&14680064,n|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)a|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=n,e.childLanes=a,t}function Eu(e,t,a){var n=t.pendingProps;switch($i(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return je(t),null;case 1:return Te(t.type)&&En(),je(t),null;case 3:return n=t.stateNode,Dt(),ae(Le),ae(Fe),es(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Oa(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,rr!==null&&(Ci(rr),rr=null))),pi(e,t),je(t),null;case 5:Ji(t);var o=Xr(va.current);if(a=t.type,e!==null&&t.stateNode!=null)Lx(e,t,a,n,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(z(166));return je(t),null}if(e=Xr(xr.current),Oa(t)){n=t.stateNode,a=t.type;var i=t.memoizedProps;switch(n[sr]=t,n[fa]=i,e=(t.mode&1)!==0,a){case"dialog":te("cancel",n),te("close",n);break;case"iframe":case"object":case"embed":te("load",n);break;case"video":case"audio":for(o=0;o<Gt.length;o++)te(Gt[o],n);break;case"source":te("error",n);break;case"img":case"image":case"link":te("error",n),te("load",n);break;case"details":te("toggle",n);break;case"input":js(n,i),te("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!i.multiple},te("invalid",n);break;case"textarea":Fs(n,i),te("invalid",n)}Uo(a,i),o=null;for(var s in i)if(i.hasOwnProperty(s)){var x=i[s];s==="children"?typeof x=="string"?n.textContent!==x&&(i.suppressHydrationWarning!==!0&&Ra(n.textContent,x,e),o=["children",x]):typeof x=="number"&&n.textContent!==""+x&&(i.suppressHydrationWarning!==!0&&Ra(n.textContent,x,e),o=["children",""+x]):ia.hasOwnProperty(s)&&x!=null&&s==="onScroll"&&te("scroll",n)}switch(a){case"input":Na(n),As(n,i,!0);break;case"textarea":Na(n),Ds(n);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(n.onclick=vn)}n=o,t.updateQueue=n,n!==null&&(t.flags|=4)}else{s=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=cl(a)),e==="http://www.w3.org/1999/xhtml"?a==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=s.createElement(a,{is:n.is}):(e=s.createElement(a),a==="select"&&(s=e,n.multiple?s.multiple=!0:n.size&&(s.size=n.size))):e=s.createElementNS(e,a),e[sr]=t,e[fa]=n,Mx(e,t,!1,!1),t.stateNode=e;e:{switch(s=Wo(a,n),a){case"dialog":te("cancel",e),te("close",e),o=n;break;case"iframe":case"object":case"embed":te("load",e),o=n;break;case"video":case"audio":for(o=0;o<Gt.length;o++)te(Gt[o],e);o=n;break;case"source":te("error",e),o=n;break;case"img":case"image":case"link":te("error",e),te("load",e),o=n;break;case"details":te("toggle",e),o=n;break;case"input":js(e,n),o=Lo(e,n),te("invalid",e);break;case"option":o=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},o=se({},n,{value:void 0}),te("invalid",e);break;case"textarea":Fs(e,n),o=Ro(e,n),te("invalid",e);break;default:o=n}Uo(a,o),x=o;for(i in x)if(x.hasOwnProperty(i)){var l=x[i];i==="style"?pl(e,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&ul(e,l)):i==="children"?typeof l=="string"?(a!=="textarea"||l!=="")&&sa(e,l):typeof l=="number"&&sa(e,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(ia.hasOwnProperty(i)?l!=null&&i==="onScroll"&&te("scroll",e):l!=null&&Di(e,i,l,s))}switch(a){case"input":Na(e),As(e,n,!1);break;case"textarea":Na(e),Ds(e);break;case"option":n.value!=null&&e.setAttribute("value",""+Or(n.value));break;case"select":e.multiple=!!n.multiple,i=n.value,i!=null?Et(e,!!n.multiple,i,!1):n.defaultValue!=null&&Et(e,!!n.multiple,n.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=vn)}switch(a){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return je(t),null;case 6:if(e&&t.stateNode!=null)Tx(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(z(166));if(a=Xr(va.current),Xr(xr.current),Oa(t)){if(n=t.stateNode,a=t.memoizedProps,n[sr]=t,(i=n.nodeValue!==a)&&(e=Ue,e!==null))switch(e.tag){case 3:Ra(n.nodeValue,a,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&Ra(n.nodeValue,a,(e.mode&1)!==0)}i&&(t.flags|=4)}else n=(a.nodeType===9?a:a.ownerDocument).createTextNode(n),n[sr]=t,t.stateNode=n}return je(t),null;case 13:if(ae(oe),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(ne&&Oe!==null&&t.mode&1&&!(t.flags&128))rx(),At(),t.flags|=98560,i=!1;else if(i=Oa(t),n!==null&&n.dehydrated!==null){if(e===null){if(!i)throw Error(z(318));if(i=t.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(z(317));i[sr]=t}else At(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;je(t),i=!1}else rr!==null&&(Ci(rr),rr=null),i=!0;if(!i)return t.flags&65536?t:null}return t.flags&128?(t.lanes=a,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,t.mode&1&&(e===null||oe.current&1?he===0&&(he=3):us())),t.updateQueue!==null&&(t.flags|=4),je(t),null);case 4:return Dt(),pi(e,t),e===null&&pa(t.stateNode.containerInfo),je(t),null;case 10:return Qi(t.type._context),je(t),null;case 17:return Te(t.type)&&En(),je(t),null;case 19:if(ae(oe),i=t.memoizedState,i===null)return je(t),null;if(n=(t.flags&128)!==0,s=i.rendering,s===null)if(n)Yt(i,!1);else{if(he!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=Bn(e),s!==null){for(t.flags|=128,Yt(i,!1),n=s.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=a,a=t.child;a!==null;)i=a,e=n,i.flags&=14680066,s=i.alternate,s===null?(i.childLanes=0,i.lanes=e,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=s.childLanes,i.lanes=s.lanes,i.child=s.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=s.memoizedProps,i.memoizedState=s.memoizedState,i.updateQueue=s.updateQueue,i.type=s.type,e=s.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a=a.sibling;return re(oe,oe.current&1|2),t.child}e=e.sibling}i.tail!==null&&de()>Pt&&(t.flags|=128,n=!0,Yt(i,!1),t.lanes=4194304)}else{if(!n)if(e=Bn(s),e!==null){if(t.flags|=128,n=!0,a=e.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),Yt(i,!0),i.tail===null&&i.tailMode==="hidden"&&!s.alternate&&!ne)return je(t),null}else 2*de()-i.renderingStartTime>Pt&&a!==1073741824&&(t.flags|=128,n=!0,Yt(i,!1),t.lanes=4194304);i.isBackwards?(s.sibling=t.child,t.child=s):(a=i.last,a!==null?a.sibling=s:t.child=s,i.last=s)}return i.tail!==null?(t=i.tail,i.rendering=t,i.tail=t.sibling,i.renderingStartTime=de(),t.sibling=null,a=oe.current,re(oe,n?a&1|2:a&1),t):(je(t),null);case 22:case 23:return cs(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&t.mode&1?Re&1073741824&&(je(t),t.subtreeFlags&6&&(t.flags|=8192)):je(t),null;case 24:return null;case 25:return null}throw Error(z(156,t.tag))}function bu(e,t){switch($i(t),t.tag){case 1:return Te(t.type)&&En(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return Dt(),ae(Le),ae(Fe),es(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return Ji(t),null;case 13:if(ae(oe),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(z(340));At()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return ae(oe),null;case 4:return Dt(),null;case 10:return Qi(t.type._context),null;case 22:case 23:return cs(),null;case 24:return null;default:return null}}var Ya=!1,Ae=!1,_u=typeof WeakSet=="function"?WeakSet:Set,V=null;function gt(e,t){var a=e.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(n){le(e,t,n)}else a.current=null}function hi(e,t,a){try{a()}catch(n){le(e,t,n)}}var E0=!1;function Cu(e,t){if(Zo=hn,e=Wl(),Yi(e)){if("selectionStart"in e)var a={start:e.selectionStart,end:e.selectionEnd};else e:{a=(a=e.ownerDocument)&&a.defaultView||window;var n=a.getSelection&&a.getSelection();if(n&&n.rangeCount!==0){a=n.anchorNode;var o=n.anchorOffset,i=n.focusNode;n=n.focusOffset;try{a.nodeType,i.nodeType}catch{a=null;break e}var s=0,x=-1,l=-1,d=0,u=0,p=e,f=null;r:for(;;){for(var k;p!==a||o!==0&&p.nodeType!==3||(x=s+o),p!==i||n!==0&&p.nodeType!==3||(l=s+n),p.nodeType===3&&(s+=p.nodeValue.length),(k=p.firstChild)!==null;)f=p,p=k;for(;;){if(p===e)break r;if(f===a&&++d===o&&(x=s),f===i&&++u===n&&(l=s),(k=p.nextSibling)!==null)break;p=f,f=p.parentNode}p=k}a=x===-1||l===-1?null:{start:x,end:l}}else a=null}a=a||{start:0,end:0}}else a=null;for(Jo={focusedElem:e,selectionRange:a},hn=!1,V=t;V!==null;)if(t=V,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,V=e;else for(;V!==null;){t=V;try{var C=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(C!==null){var y=C.memoizedProps,w=C.memoizedState,h=t.stateNode,m=h.getSnapshotBeforeUpdate(t.elementType===t.type?y:Je(t.type,y),w);h.__reactInternalSnapshotBeforeUpdate=m}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(z(163))}}catch(E){le(t,t.return,E)}if(e=t.sibling,e!==null){e.return=t.return,V=e;break}V=t.return}return C=E0,E0=!1,C}function ta(e,t,a){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&e)===e){var i=o.destroy;o.destroy=void 0,i!==void 0&&hi(t,a,i)}o=o.next}while(o!==n)}}function Yn(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var a=t=t.next;do{if((a.tag&e)===e){var n=a.create;a.destroy=n()}a=a.next}while(a!==t)}}function fi(e){var t=e.ref;if(t!==null){var a=e.stateNode;switch(e.tag){case 5:e=a;break;default:e=a}typeof t=="function"?t(e):t.current=e}}function Ix(e){var t=e.alternate;t!==null&&(e.alternate=null,Ix(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[sr],delete t[fa],delete t[ti],delete t[nu],delete t[ou])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Rx(e){return e.tag===5||e.tag===3||e.tag===4}function b0(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Rx(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function gi(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.nodeType===8?a.parentNode.insertBefore(e,t):a.insertBefore(e,t):(a.nodeType===8?(t=a.parentNode,t.insertBefore(e,a)):(t=a,t.appendChild(e)),a=a._reactRootContainer,a!=null||t.onclick!==null||(t.onclick=vn));else if(n!==4&&(e=e.child,e!==null))for(gi(e,t,a),e=e.sibling;e!==null;)gi(e,t,a),e=e.sibling}function vi(e,t,a){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?a.insertBefore(e,t):a.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(vi(e,t,a),e=e.sibling;e!==null;)vi(e,t,a),e=e.sibling}var ye=null,er=!1;function kr(e,t,a){for(a=a.child;a!==null;)Ox(e,t,a),a=a.sibling}function Ox(e,t,a){if(lr&&typeof lr.onCommitFiberUnmount=="function")try{lr.onCommitFiberUnmount(Mn,a)}catch{}switch(a.tag){case 5:Ae||gt(a,t);case 6:var n=ye,o=er;ye=null,kr(e,t,a),ye=n,er=o,ye!==null&&(er?(e=ye,a=a.stateNode,e.nodeType===8?e.parentNode.removeChild(a):e.removeChild(a)):ye.removeChild(a.stateNode));break;case 18:ye!==null&&(er?(e=ye,a=a.stateNode,e.nodeType===8?fo(e.parentNode,a):e.nodeType===1&&fo(e,a),ca(e)):fo(ye,a.stateNode));break;case 4:n=ye,o=er,ye=a.stateNode.containerInfo,er=!0,kr(e,t,a),ye=n,er=o;break;case 0:case 11:case 14:case 15:if(!Ae&&(n=a.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){o=n=n.next;do{var i=o,s=i.destroy;i=i.tag,s!==void 0&&(i&2||i&4)&&hi(a,t,s),o=o.next}while(o!==n)}kr(e,t,a);break;case 1:if(!Ae&&(gt(a,t),n=a.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=a.memoizedProps,n.state=a.memoizedState,n.componentWillUnmount()}catch(x){le(a,t,x)}kr(e,t,a);break;case 21:kr(e,t,a);break;case 22:a.mode&1?(Ae=(n=Ae)||a.memoizedState!==null,kr(e,t,a),Ae=n):kr(e,t,a);break;default:kr(e,t,a)}}function _0(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var a=e.stateNode;a===null&&(a=e.stateNode=new _u),t.forEach(function(n){var o=Nu.bind(null,e,n);a.has(n)||(a.add(n),n.then(o,o))})}}function Ze(e,t){var a=t.deletions;if(a!==null)for(var n=0;n<a.length;n++){var o=a[n];try{var i=e,s=t,x=s;e:for(;x!==null;){switch(x.tag){case 5:ye=x.stateNode,er=!1;break e;case 3:ye=x.stateNode.containerInfo,er=!0;break e;case 4:ye=x.stateNode.containerInfo,er=!0;break e}x=x.return}if(ye===null)throw Error(z(160));Ox(i,s,o),ye=null,er=!1;var l=o.alternate;l!==null&&(l.return=null),o.return=null}catch(d){le(o,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Ux(t,e),t=t.sibling}function Ux(e,t){var a=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ze(t,e),or(e),n&4){try{ta(3,e,e.return),Yn(3,e)}catch(y){le(e,e.return,y)}try{ta(5,e,e.return)}catch(y){le(e,e.return,y)}}break;case 1:Ze(t,e),or(e),n&512&&a!==null&&gt(a,a.return);break;case 5:if(Ze(t,e),or(e),n&512&&a!==null&&gt(a,a.return),e.flags&32){var o=e.stateNode;try{sa(o,"")}catch(y){le(e,e.return,y)}}if(n&4&&(o=e.stateNode,o!=null)){var i=e.memoizedProps,s=a!==null?a.memoizedProps:i,x=e.type,l=e.updateQueue;if(e.updateQueue=null,l!==null)try{x==="input"&&i.type==="radio"&&i.name!=null&&xl(o,i),Wo(x,s);var d=Wo(x,i);for(s=0;s<l.length;s+=2){var u=l[s],p=l[s+1];u==="style"?pl(o,p):u==="dangerouslySetInnerHTML"?ul(o,p):u==="children"?sa(o,p):Di(o,u,p,d)}switch(x){case"input":To(o,i);break;case"textarea":dl(o,i);break;case"select":var f=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!i.multiple;var k=i.value;k!=null?Et(o,!!i.multiple,k,!1):f!==!!i.multiple&&(i.defaultValue!=null?Et(o,!!i.multiple,i.defaultValue,!0):Et(o,!!i.multiple,i.multiple?[]:"",!1))}o[fa]=i}catch(y){le(e,e.return,y)}}break;case 6:if(Ze(t,e),or(e),n&4){if(e.stateNode===null)throw Error(z(162));o=e.stateNode,i=e.memoizedProps;try{o.nodeValue=i}catch(y){le(e,e.return,y)}}break;case 3:if(Ze(t,e),or(e),n&4&&a!==null&&a.memoizedState.isDehydrated)try{ca(t.containerInfo)}catch(y){le(e,e.return,y)}break;case 4:Ze(t,e),or(e);break;case 13:Ze(t,e),or(e),o=e.child,o.flags&8192&&(i=o.memoizedState!==null,o.stateNode.isHidden=i,!i||o.alternate!==null&&o.alternate.memoizedState!==null||(xs=de())),n&4&&_0(e);break;case 22:if(u=a!==null&&a.memoizedState!==null,e.mode&1?(Ae=(d=Ae)||u,Ze(t,e),Ae=d):Ze(t,e),or(e),n&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!u&&e.mode&1)for(V=e,u=e.child;u!==null;){for(p=V=u;V!==null;){switch(f=V,k=f.child,f.tag){case 0:case 11:case 14:case 15:ta(4,f,f.return);break;case 1:gt(f,f.return);var C=f.stateNode;if(typeof C.componentWillUnmount=="function"){n=f,a=f.return;try{t=n,C.props=t.memoizedProps,C.state=t.memoizedState,C.componentWillUnmount()}catch(y){le(n,a,y)}}break;case 5:gt(f,f.return);break;case 22:if(f.memoizedState!==null){y0(p);continue}}k!==null?(k.return=f,V=k):y0(p)}u=u.sibling}e:for(u=null,p=e;;){if(p.tag===5){if(u===null){u=p;try{o=p.stateNode,d?(i=o.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(x=p.stateNode,l=p.memoizedProps.style,s=l!=null&&l.hasOwnProperty("display")?l.display:null,x.style.display=ml("display",s))}catch(y){le(e,e.return,y)}}}else if(p.tag===6){if(u===null)try{p.stateNode.nodeValue=d?"":p.memoizedProps}catch(y){le(e,e.return,y)}}else if((p.tag!==22&&p.tag!==23||p.memoizedState===null||p===e)&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===e)break e;for(;p.sibling===null;){if(p.return===null||p.return===e)break e;u===p&&(u=null),p=p.return}u===p&&(u=null),p.sibling.return=p.return,p=p.sibling}}break;case 19:Ze(t,e),or(e),n&4&&_0(e);break;case 21:break;default:Ze(t,e),or(e)}}function or(e){var t=e.flags;if(t&2){try{e:{for(var a=e.return;a!==null;){if(Rx(a)){var n=a;break e}a=a.return}throw Error(z(160))}switch(n.tag){case 5:var o=n.stateNode;n.flags&32&&(sa(o,""),n.flags&=-33);var i=b0(e);vi(e,i,o);break;case 3:case 4:var s=n.stateNode.containerInfo,x=b0(e);gi(e,x,s);break;default:throw Error(z(161))}}catch(l){le(e,e.return,l)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function yu(e,t,a){V=e,Wx(e)}function Wx(e,t,a){for(var n=(e.mode&1)!==0;V!==null;){var o=V,i=o.child;if(o.tag===22&&n){var s=o.memoizedState!==null||Ya;if(!s){var x=o.alternate,l=x!==null&&x.memoizedState!==null||Ae;x=Ya;var d=Ae;if(Ya=s,(Ae=l)&&!d)for(V=o;V!==null;)s=V,l=s.child,s.tag===22&&s.memoizedState!==null?k0(o):l!==null?(l.return=s,V=l):k0(o);for(;i!==null;)V=i,Wx(i),i=i.sibling;V=o,Ya=x,Ae=d}C0(e)}else o.subtreeFlags&8772&&i!==null?(i.return=o,V=i):C0(e)}}function C0(e){for(;V!==null;){var t=V;if(t.flags&8772){var a=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:Ae||Yn(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!Ae)if(a===null)n.componentDidMount();else{var o=t.elementType===t.type?a.memoizedProps:Je(t.type,a.memoizedProps);n.componentDidUpdate(o,a.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var i=t.updateQueue;i!==null&&i0(t,i,n);break;case 3:var s=t.updateQueue;if(s!==null){if(a=null,t.child!==null)switch(t.child.tag){case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}i0(t,s,a)}break;case 5:var x=t.stateNode;if(a===null&&t.flags&4){a=x;var l=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&a.focus();break;case"img":l.src&&(a.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var u=d.memoizedState;if(u!==null){var p=u.dehydrated;p!==null&&ca(p)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(z(163))}Ae||t.flags&512&&fi(t)}catch(f){le(t,t.return,f)}}if(t===e){V=null;break}if(a=t.sibling,a!==null){a.return=t.return,V=a;break}V=t.return}}function y0(e){for(;V!==null;){var t=V;if(t===e){V=null;break}var a=t.sibling;if(a!==null){a.return=t.return,V=a;break}V=t.return}}function k0(e){for(;V!==null;){var t=V;try{switch(t.tag){case 0:case 11:case 15:var a=t.return;try{Yn(4,t)}catch(l){le(t,a,l)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var o=t.return;try{n.componentDidMount()}catch(l){le(t,o,l)}}var i=t.return;try{fi(t)}catch(l){le(t,i,l)}break;case 5:var s=t.return;try{fi(t)}catch(l){le(t,s,l)}}}catch(l){le(t,t.return,l)}if(t===e){V=null;break}var x=t.sibling;if(x!==null){x.return=t.return,V=x;break}V=t.return}}var ku=Math.ceil,Fn=Cr.ReactCurrentDispatcher,ss=Cr.ReactCurrentOwner,Qe=Cr.ReactCurrentBatchConfig,K=0,be=null,ce=null,ke=0,Re=0,vt=Vr(0),he=0,Ca=null,tt=0,Vn=0,ls=0,aa=null,ze=null,xs=0,Pt=1/0,ur=null,Dn=!1,Ei=null,Tr=null,Va=!1,Dr=null,Nn=0,na=0,bi=null,on=-1,sn=0;function Ne(){return K&6?de():on!==-1?on:on=de()}function Ir(e){return e.mode&1?K&2&&ke!==0?ke&-ke:su.transition!==null?(sn===0&&(sn=Bl()),sn):(e=J,e!==0||(e=window.event,e=e===void 0?16:Sl(e.type)),e):1}function ar(e,t,a,n){if(50<na)throw na=0,bi=null,Error(z(185));wa(e,a,n),(!(K&2)||e!==be)&&(e===be&&(!(K&2)&&(Vn|=a),he===4&&Ar(e,ke)),Ie(e,n),a===1&&K===0&&!(t.mode&1)&&(Pt=de()+500,On&&$r()))}function Ie(e,t){var a=e.callbackNode;sc(e,t);var n=pn(e,e===be?ke:0);if(n===0)a!==null&&Ss(a),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(a!=null&&Ss(a),t===1)e.tag===0?iu(w0.bind(null,e)):Zl(w0.bind(null,e)),tu(function(){!(K&6)&&$r()}),a=null;else{switch(jl(n)){case 1:a=Mi;break;case 4:a=kl;break;case 16:a=mn;break;case 536870912:a=wl;break;default:a=mn}a=Xx(a,Yx.bind(null,e))}e.callbackPriority=t,e.callbackNode=a}}function Yx(e,t){if(on=-1,sn=0,K&6)throw Error(z(327));var a=e.callbackNode;if(kt()&&e.callbackNode!==a)return null;var n=pn(e,e===be?ke:0);if(n===0)return null;if(n&30||n&e.expiredLanes||t)t=Pn(e,n);else{t=n;var o=K;K|=2;var i=$x();(be!==e||ke!==t)&&(ur=null,Pt=de()+500,Kr(e,t));do try{ju();break}catch(x){Vx(e,x)}while(!0);Gi(),Fn.current=i,K=o,ce!==null?t=0:(be=null,ke=0,t=he)}if(t!==0){if(t===2&&(o=qo(e),o!==0&&(n=o,t=_i(e,o))),t===1)throw a=Ca,Kr(e,0),Ar(e,n),Ie(e,de()),a;if(t===6)Ar(e,n);else{if(o=e.current.alternate,!(n&30)&&!wu(o)&&(t=Pn(e,n),t===2&&(i=qo(e),i!==0&&(n=i,t=_i(e,i))),t===1))throw a=Ca,Kr(e,0),Ar(e,n),Ie(e,de()),a;switch(e.finishedWork=o,e.finishedLanes=n,t){case 0:case 1:throw Error(z(345));case 2:qr(e,ze,ur);break;case 3:if(Ar(e,n),(n&130023424)===n&&(t=xs+500-de(),10<t)){if(pn(e,0)!==0)break;if(o=e.suspendedLanes,(o&n)!==n){Ne(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=ri(qr.bind(null,e,ze,ur),t);break}qr(e,ze,ur);break;case 4:if(Ar(e,n),(n&4194240)===n)break;for(t=e.eventTimes,o=-1;0<n;){var s=31-tr(n);i=1<<s,s=t[s],s>o&&(o=s),n&=~i}if(n=o,n=de()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*ku(n/1960))-n,10<n){e.timeoutHandle=ri(qr.bind(null,e,ze,ur),n);break}qr(e,ze,ur);break;case 5:qr(e,ze,ur);break;default:throw Error(z(329))}}}return Ie(e,de()),e.callbackNode===a?Yx.bind(null,e):null}function _i(e,t){var a=aa;return e.current.memoizedState.isDehydrated&&(Kr(e,t).flags|=256),e=Pn(e,t),e!==2&&(t=ze,ze=a,t!==null&&Ci(t)),e}function Ci(e){ze===null?ze=e:ze.push.apply(ze,e)}function wu(e){for(var t=e;;){if(t.flags&16384){var a=t.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var n=0;n<a.length;n++){var o=a[n],i=o.getSnapshot;o=o.value;try{if(!nr(i(),o))return!1}catch{return!1}}}if(a=t.child,t.subtreeFlags&16384&&a!==null)a.return=t,t=a;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ar(e,t){for(t&=~ls,t&=~Vn,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var a=31-tr(t),n=1<<a;e[a]=-1,t&=~n}}function w0(e){if(K&6)throw Error(z(327));kt();var t=pn(e,0);if(!(t&1))return Ie(e,de()),null;var a=Pn(e,t);if(e.tag!==0&&a===2){var n=qo(e);n!==0&&(t=n,a=_i(e,n))}if(a===1)throw a=Ca,Kr(e,0),Ar(e,t),Ie(e,de()),a;if(a===6)throw Error(z(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,qr(e,ze,ur),Ie(e,de()),null}function ds(e,t){var a=K;K|=1;try{return e(t)}finally{K=a,K===0&&(Pt=de()+500,On&&$r())}}function at(e){Dr!==null&&Dr.tag===0&&!(K&6)&&kt();var t=K;K|=1;var a=Qe.transition,n=J;try{if(Qe.transition=null,J=1,e)return e()}finally{J=n,Qe.transition=a,K=t,!(K&6)&&$r()}}function cs(){Re=vt.current,ae(vt)}function Kr(e,t){e.finishedWork=null,e.finishedLanes=0;var a=e.timeoutHandle;if(a!==-1&&(e.timeoutHandle=-1,ru(a)),ce!==null)for(a=ce.return;a!==null;){var n=a;switch($i(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&En();break;case 3:Dt(),ae(Le),ae(Fe),es();break;case 5:Ji(n);break;case 4:Dt();break;case 13:ae(oe);break;case 19:ae(oe);break;case 10:Qi(n.type._context);break;case 22:case 23:cs()}a=a.return}if(be=e,ce=e=Rr(e.current,null),ke=Re=t,he=0,Ca=null,ls=Vn=tt=0,ze=aa=null,Qr!==null){for(t=0;t<Qr.length;t++)if(a=Qr[t],n=a.interleaved,n!==null){a.interleaved=null;var o=n.next,i=a.pending;if(i!==null){var s=i.next;i.next=o,n.next=s}a.pending=n}Qr=null}return e}function Vx(e,t){do{var a=ce;try{if(Gi(),tn.current=An,jn){for(var n=ie.memoizedState;n!==null;){var o=n.queue;o!==null&&(o.pending=null),n=n.next}jn=!1}if(rt=0,ge=pe=ie=null,ra=!1,Ea=0,ss.current=null,a===null||a.return===null){he=1,Ca=t,ce=null;break}e:{var i=e,s=a.return,x=a,l=t;if(t=ke,x.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=l,u=x,p=u.tag;if(!(u.mode&1)&&(p===0||p===11||p===15)){var f=u.alternate;f?(u.updateQueue=f.updateQueue,u.memoizedState=f.memoizedState,u.lanes=f.lanes):(u.updateQueue=null,u.memoizedState=null)}var k=u0(s);if(k!==null){k.flags&=-257,m0(k,s,x,i,t),k.mode&1&&c0(i,d,t),t=k,l=d;var C=t.updateQueue;if(C===null){var y=new Set;y.add(l),t.updateQueue=y}else C.add(l);break e}else{if(!(t&1)){c0(i,d,t),us();break e}l=Error(z(426))}}else if(ne&&x.mode&1){var w=u0(s);if(w!==null){!(w.flags&65536)&&(w.flags|=256),m0(w,s,x,i,t),Hi(Nt(l,x));break e}}i=l=Nt(l,x),he!==4&&(he=2),aa===null?aa=[i]:aa.push(i),i=s;do{switch(i.tag){case 3:i.flags|=65536,t&=-t,i.lanes|=t;var h=jx(i,l,t);o0(i,h);break e;case 1:x=l;var m=i.type,g=i.stateNode;if(!(i.flags&128)&&(typeof m.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(Tr===null||!Tr.has(g)))){i.flags|=65536,t&=-t,i.lanes|=t;var E=Ax(i,x,t);o0(i,E);break e}}i=i.return}while(i!==null)}qx(a)}catch(v){t=v,ce===a&&a!==null&&(ce=a=a.return);continue}break}while(!0)}function $x(){var e=Fn.current;return Fn.current=An,e===null?An:e}function us(){(he===0||he===3||he===2)&&(he=4),be===null||!(tt&268435455)&&!(Vn&268435455)||Ar(be,ke)}function Pn(e,t){var a=K;K|=2;var n=$x();(be!==e||ke!==t)&&(ur=null,Kr(e,t));do try{Bu();break}catch(o){Vx(e,o)}while(!0);if(Gi(),K=a,Fn.current=n,ce!==null)throw Error(z(261));return be=null,ke=0,he}function Bu(){for(;ce!==null;)Hx(ce)}function ju(){for(;ce!==null&&!Zd();)Hx(ce)}function Hx(e){var t=Qx(e.alternate,e,Re);e.memoizedProps=e.pendingProps,t===null?qx(e):ce=t,ss.current=null}function qx(e){var t=e;do{var a=t.alternate;if(e=t.return,t.flags&32768){if(a=bu(a,t),a!==null){a.flags&=32767,ce=a;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{he=6,ce=null;return}}else if(a=Eu(a,t,Re),a!==null){ce=a;return}if(t=t.sibling,t!==null){ce=t;return}ce=t=e}while(t!==null);he===0&&(he=5)}function qr(e,t,a){var n=J,o=Qe.transition;try{Qe.transition=null,J=1,Au(e,t,a,n)}finally{Qe.transition=o,J=n}return null}function Au(e,t,a,n){do kt();while(Dr!==null);if(K&6)throw Error(z(327));a=e.finishedWork;var o=e.finishedLanes;if(a===null)return null;if(e.finishedWork=null,e.finishedLanes=0,a===e.current)throw Error(z(177));e.callbackNode=null,e.callbackPriority=0;var i=a.lanes|a.childLanes;if(lc(e,i),e===be&&(ce=be=null,ke=0),!(a.subtreeFlags&2064)&&!(a.flags&2064)||Va||(Va=!0,Xx(mn,function(){return kt(),null})),i=(a.flags&15990)!==0,a.subtreeFlags&15990||i){i=Qe.transition,Qe.transition=null;var s=J;J=1;var x=K;K|=4,ss.current=null,Cu(e,a),Ux(a,e),Gc(Jo),hn=!!Zo,Jo=Zo=null,e.current=a,yu(a),Jd(),K=x,J=s,Qe.transition=i}else e.current=a;if(Va&&(Va=!1,Dr=e,Nn=o),i=e.pendingLanes,i===0&&(Tr=null),tc(a.stateNode),Ie(e,de()),t!==null)for(n=e.onRecoverableError,a=0;a<t.length;a++)o=t[a],n(o.value,{componentStack:o.stack,digest:o.digest});if(Dn)throw Dn=!1,e=Ei,Ei=null,e;return Nn&1&&e.tag!==0&&kt(),i=e.pendingLanes,i&1?e===bi?na++:(na=0,bi=e):na=0,$r(),null}function kt(){if(Dr!==null){var e=jl(Nn),t=Qe.transition,a=J;try{if(Qe.transition=null,J=16>e?16:e,Dr===null)var n=!1;else{if(e=Dr,Dr=null,Nn=0,K&6)throw Error(z(331));var o=K;for(K|=4,V=e.current;V!==null;){var i=V,s=i.child;if(V.flags&16){var x=i.deletions;if(x!==null){for(var l=0;l<x.length;l++){var d=x[l];for(V=d;V!==null;){var u=V;switch(u.tag){case 0:case 11:case 15:ta(8,u,i)}var p=u.child;if(p!==null)p.return=u,V=p;else for(;V!==null;){u=V;var f=u.sibling,k=u.return;if(Ix(u),u===d){V=null;break}if(f!==null){f.return=k,V=f;break}V=k}}}var C=i.alternate;if(C!==null){var y=C.child;if(y!==null){C.child=null;do{var w=y.sibling;y.sibling=null,y=w}while(y!==null)}}V=i}}if(i.subtreeFlags&2064&&s!==null)s.return=i,V=s;else e:for(;V!==null;){if(i=V,i.flags&2048)switch(i.tag){case 0:case 11:case 15:ta(9,i,i.return)}var h=i.sibling;if(h!==null){h.return=i.return,V=h;break e}V=i.return}}var m=e.current;for(V=m;V!==null;){s=V;var g=s.child;if(s.subtreeFlags&2064&&g!==null)g.return=s,V=g;else e:for(s=m;V!==null;){if(x=V,x.flags&2048)try{switch(x.tag){case 0:case 11:case 15:Yn(9,x)}}catch(v){le(x,x.return,v)}if(x===s){V=null;break e}var E=x.sibling;if(E!==null){E.return=x.return,V=E;break e}V=x.return}}if(K=o,$r(),lr&&typeof lr.onPostCommitFiberRoot=="function")try{lr.onPostCommitFiberRoot(Mn,e)}catch{}n=!0}return n}finally{J=a,Qe.transition=t}}return!1}function B0(e,t,a){t=Nt(a,t),t=jx(e,t,1),e=Lr(e,t,1),t=Ne(),e!==null&&(wa(e,1,t),Ie(e,t))}function le(e,t,a){if(e.tag===3)B0(e,e,a);else for(;t!==null;){if(t.tag===3){B0(t,e,a);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(Tr===null||!Tr.has(n))){e=Nt(a,e),e=Ax(t,e,1),t=Lr(t,e,1),e=Ne(),t!==null&&(wa(t,1,e),Ie(t,e));break}}t=t.return}}function Fu(e,t,a){var n=e.pingCache;n!==null&&n.delete(t),t=Ne(),e.pingedLanes|=e.suspendedLanes&a,be===e&&(ke&a)===a&&(he===4||he===3&&(ke&130023424)===ke&&500>de()-xs?Kr(e,0):ls|=a),Ie(e,t)}function Gx(e,t){t===0&&(e.mode&1?(t=za,za<<=1,!(za&130023424)&&(za=4194304)):t=1);var a=Ne();e=br(e,t),e!==null&&(wa(e,t,a),Ie(e,a))}function Du(e){var t=e.memoizedState,a=0;t!==null&&(a=t.retryLane),Gx(e,a)}function Nu(e,t){var a=0;switch(e.tag){case 13:var n=e.stateNode,o=e.memoizedState;o!==null&&(a=o.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(z(314))}n!==null&&n.delete(t),Gx(e,a)}var Qx;Qx=function(e,t,a){if(e!==null)if(e.memoizedProps!==t.pendingProps||Le.current)Me=!0;else{if(!(e.lanes&a)&&!(t.flags&128))return Me=!1,vu(e,t,a);Me=!!(e.flags&131072)}else Me=!1,ne&&t.flags&1048576&&Jl(t,Cn,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;nn(e,t),e=t.pendingProps;var o=jt(t,Fe.current);yt(t,a),o=ts(null,t,n,e,o,a);var i=as();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,Te(n)?(i=!0,bn(t)):i=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,Ki(t),o.updater=Wn,t.stateNode=o,o._reactInternals=t,li(t,n,e,a),t=ci(null,t,n,!0,i,a)):(t.tag=0,ne&&i&&Vi(t),De(null,t,o,a),t=t.child),t;case 16:n=t.elementType;e:{switch(nn(e,t),e=t.pendingProps,o=n._init,n=o(n._payload),t.type=n,o=t.tag=Su(n),e=Je(n,e),o){case 0:t=di(null,t,n,e,a);break e;case 1:t=f0(null,t,n,e,a);break e;case 11:t=p0(null,t,n,e,a);break e;case 14:t=h0(null,t,n,Je(n.type,e),a);break e}throw Error(z(306,n,""))}return t;case 0:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:Je(n,o),di(e,t,n,o,a);case 1:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:Je(n,o),f0(e,t,n,o,a);case 3:e:{if(Px(t),e===null)throw Error(z(387));n=t.pendingProps,i=t.memoizedState,o=i.element,ox(e,t),wn(t,n,null,a);var s=t.memoizedState;if(n=s.element,i.isDehydrated)if(i={element:n,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=i,t.memoizedState=i,t.flags&256){o=Nt(Error(z(423)),t),t=g0(e,t,n,a,o);break e}else if(n!==o){o=Nt(Error(z(424)),t),t=g0(e,t,n,a,o);break e}else for(Oe=Mr(t.stateNode.containerInfo.firstChild),Ue=t,ne=!0,rr=null,a=ax(t,null,n,a),t.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(At(),n===o){t=_r(e,t,a);break e}De(e,t,n,a)}t=t.child}return t;case 5:return ix(t),e===null&&oi(t),n=t.type,o=t.pendingProps,i=e!==null?e.memoizedProps:null,s=o.children,ei(n,o)?s=null:i!==null&&ei(n,i)&&(t.flags|=32),Nx(e,t),De(e,t,s,a),t.child;case 6:return e===null&&oi(t),null;case 13:return Sx(e,t,a);case 4:return Zi(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=Ft(t,null,n,a):De(e,t,n,a),t.child;case 11:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:Je(n,o),p0(e,t,n,o,a);case 7:return De(e,t,t.pendingProps,a),t.child;case 8:return De(e,t,t.pendingProps.children,a),t.child;case 12:return De(e,t,t.pendingProps.children,a),t.child;case 10:e:{if(n=t.type._context,o=t.pendingProps,i=t.memoizedProps,s=o.value,re(yn,n._currentValue),n._currentValue=s,i!==null)if(nr(i.value,s)){if(i.children===o.children&&!Le.current){t=_r(e,t,a);break e}}else for(i=t.child,i!==null&&(i.return=t);i!==null;){var x=i.dependencies;if(x!==null){s=i.child;for(var l=x.firstContext;l!==null;){if(l.context===n){if(i.tag===1){l=gr(-1,a&-a),l.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var u=d.pending;u===null?l.next=l:(l.next=u.next,u.next=l),d.pending=l}}i.lanes|=a,l=i.alternate,l!==null&&(l.lanes|=a),ii(i.return,a,t),x.lanes|=a;break}l=l.next}}else if(i.tag===10)s=i.type===t.type?null:i.child;else if(i.tag===18){if(s=i.return,s===null)throw Error(z(341));s.lanes|=a,x=s.alternate,x!==null&&(x.lanes|=a),ii(s,a,t),s=i.sibling}else s=i.child;if(s!==null)s.return=i;else for(s=i;s!==null;){if(s===t){s=null;break}if(i=s.sibling,i!==null){i.return=s.return,s=i;break}s=s.return}i=s}De(e,t,o.children,a),t=t.child}return t;case 9:return o=t.type,n=t.pendingProps.children,yt(t,a),o=Xe(o),n=n(o),t.flags|=1,De(e,t,n,a),t.child;case 14:return n=t.type,o=Je(n,t.pendingProps),o=Je(n.type,o),h0(e,t,n,o,a);case 15:return Fx(e,t,t.type,t.pendingProps,a);case 17:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:Je(n,o),nn(e,t),t.tag=1,Te(n)?(e=!0,bn(t)):e=!1,yt(t,a),Bx(t,n,o),li(t,n,o,a),ci(null,t,n,!0,e,a);case 19:return zx(e,t,a);case 22:return Dx(e,t,a)}throw Error(z(156,t.tag))};function Xx(e,t){return yl(e,t)}function Pu(e,t,a,n){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ge(e,t,a,n){return new Pu(e,t,a,n)}function ms(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Su(e){if(typeof e=="function")return ms(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Pi)return 11;if(e===Si)return 14}return 2}function Rr(e,t){var a=e.alternate;return a===null?(a=Ge(e.tag,t,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=t,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&14680064,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,t=e.dependencies,a.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a}function ln(e,t,a,n,o,i){var s=2;if(n=e,typeof e=="function")ms(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case lt:return Zr(a.children,o,i,t);case Ni:s=8,o|=8;break;case Po:return e=Ge(12,a,t,o|2),e.elementType=Po,e.lanes=i,e;case So:return e=Ge(13,a,t,o),e.elementType=So,e.lanes=i,e;case zo:return e=Ge(19,a,t,o),e.elementType=zo,e.lanes=i,e;case il:return $n(a,o,i,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case nl:s=10;break e;case ol:s=9;break e;case Pi:s=11;break e;case Si:s=14;break e;case wr:s=16,n=null;break e}throw Error(z(130,e==null?e:typeof e,""))}return t=Ge(s,a,t,o),t.elementType=e,t.type=n,t.lanes=i,t}function Zr(e,t,a,n){return e=Ge(7,e,n,t),e.lanes=a,e}function $n(e,t,a,n){return e=Ge(22,e,n,t),e.elementType=il,e.lanes=a,e.stateNode={isHidden:!1},e}function ko(e,t,a){return e=Ge(6,e,null,t),e.lanes=a,e}function wo(e,t,a){return t=Ge(4,e.children!==null?e.children:[],e.key,t),t.lanes=a,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function zu(e,t,a,n,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=no(0),this.expirationTimes=no(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=no(0),this.identifierPrefix=n,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function ps(e,t,a,n,o,i,s,x,l){return e=new zu(e,t,a,x,l),t===1?(t=1,i===!0&&(t|=8)):t=0,i=Ge(3,null,null,t),e.current=i,i.stateNode=e,i.memoizedState={element:n,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Ki(i),e}function Mu(e,t,a){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:st,key:n==null?null:""+n,children:e,containerInfo:t,implementation:a}}function Kx(e){if(!e)return Ur;e=e._reactInternals;e:{if(ot(e)!==e||e.tag!==1)throw Error(z(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(Te(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(z(171))}if(e.tag===1){var a=e.type;if(Te(a))return Kl(e,a,t)}return t}function Zx(e,t,a,n,o,i,s,x,l){return e=ps(a,n,!0,e,o,i,s,x,l),e.context=Kx(null),a=e.current,n=Ne(),o=Ir(a),i=gr(n,o),i.callback=t??null,Lr(a,i,o),e.current.lanes=o,wa(e,o,n),Ie(e,n),e}function Hn(e,t,a,n){var o=t.current,i=Ne(),s=Ir(o);return a=Kx(a),t.context===null?t.context=a:t.pendingContext=a,t=gr(i,s),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=Lr(o,t,s),e!==null&&(ar(e,o,s,i),rn(e,o,s)),s}function Sn(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function j0(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<t?a:t}}function hs(e,t){j0(e,t),(e=e.alternate)&&j0(e,t)}function Lu(){return null}var Jx=typeof reportError=="function"?reportError:function(e){console.error(e)};function fs(e){this._internalRoot=e}qn.prototype.render=fs.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(z(409));Hn(e,t,null,null)};qn.prototype.unmount=fs.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;at(function(){Hn(null,e,null,null)}),t[Er]=null}};function qn(e){this._internalRoot=e}qn.prototype.unstable_scheduleHydration=function(e){if(e){var t=Dl();e={blockedOn:null,target:e,priority:t};for(var a=0;a<jr.length&&t!==0&&t<jr[a].priority;a++);jr.splice(a,0,e),a===0&&Pl(e)}};function gs(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function Gn(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function A0(){}function Tu(e,t,a,n,o){if(o){if(typeof n=="function"){var i=n;n=function(){var d=Sn(s);i.call(d)}}var s=Zx(t,n,e,0,null,!1,!1,"",A0);return e._reactRootContainer=s,e[Er]=s.current,pa(e.nodeType===8?e.parentNode:e),at(),s}for(;o=e.lastChild;)e.removeChild(o);if(typeof n=="function"){var x=n;n=function(){var d=Sn(l);x.call(d)}}var l=ps(e,0,!1,null,null,!1,!1,"",A0);return e._reactRootContainer=l,e[Er]=l.current,pa(e.nodeType===8?e.parentNode:e),at(function(){Hn(t,l,a,n)}),l}function Qn(e,t,a,n,o){var i=a._reactRootContainer;if(i){var s=i;if(typeof o=="function"){var x=o;o=function(){var l=Sn(s);x.call(l)}}Hn(t,s,e,o)}else s=Tu(a,t,e,o,n);return Sn(s)}Al=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var a=qt(t.pendingLanes);a!==0&&(Li(t,a|1),Ie(t,de()),!(K&6)&&(Pt=de()+500,$r()))}break;case 13:at(function(){var n=br(e,1);if(n!==null){var o=Ne();ar(n,e,1,o)}}),hs(e,1)}};Ti=function(e){if(e.tag===13){var t=br(e,134217728);if(t!==null){var a=Ne();ar(t,e,134217728,a)}hs(e,134217728)}};Fl=function(e){if(e.tag===13){var t=Ir(e),a=br(e,t);if(a!==null){var n=Ne();ar(a,e,t,n)}hs(e,t)}};Dl=function(){return J};Nl=function(e,t){var a=J;try{return J=e,t()}finally{J=a}};Vo=function(e,t,a){switch(t){case"input":if(To(e,a),t=a.name,a.type==="radio"&&t!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<a.length;t++){var n=a[t];if(n!==e&&n.form===e.form){var o=Rn(n);if(!o)throw Error(z(90));ll(n),To(n,o)}}}break;case"textarea":dl(e,a);break;case"select":t=a.value,t!=null&&Et(e,!!a.multiple,t,!1)}};gl=ds;vl=at;var Iu={usingClientEntryPoint:!1,Events:[ja,ut,Rn,hl,fl,ds]},Vt={findFiberByHostInstance:Gr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Ru={bundleType:Vt.bundleType,version:Vt.version,rendererPackageName:Vt.rendererPackageName,rendererConfig:Vt.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Cr.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=_l(e),e===null?null:e.stateNode},findFiberByHostInstance:Vt.findFiberByHostInstance||Lu,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var $a=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!$a.isDisabled&&$a.supportsFiber)try{Mn=$a.inject(Ru),lr=$a}catch{}}Ye.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Iu;Ye.createPortal=function(e,t){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gs(t))throw Error(z(200));return Mu(e,t,null,a)};Ye.createRoot=function(e,t){if(!gs(e))throw Error(z(299));var a=!1,n="",o=Jx;return t!=null&&(t.unstable_strictMode===!0&&(a=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=ps(e,1,!1,null,null,a,!1,n,o),e[Er]=t.current,pa(e.nodeType===8?e.parentNode:e),new fs(t)};Ye.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(z(188)):(e=Object.keys(e).join(","),Error(z(268,e)));return e=_l(t),e=e===null?null:e.stateNode,e};Ye.flushSync=function(e){return at(e)};Ye.hydrate=function(e,t,a){if(!Gn(t))throw Error(z(200));return Qn(null,e,t,!0,a)};Ye.hydrateRoot=function(e,t,a){if(!gs(e))throw Error(z(405));var n=a!=null&&a.hydratedSources||null,o=!1,i="",s=Jx;if(a!=null&&(a.unstable_strictMode===!0&&(o=!0),a.identifierPrefix!==void 0&&(i=a.identifierPrefix),a.onRecoverableError!==void 0&&(s=a.onRecoverableError)),t=Zx(t,null,e,1,a??null,o,!1,i,s),e[Er]=t.current,pa(e),n)for(e=0;e<n.length;e++)a=n[e],o=a._getVersion,o=o(a._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[a,o]:t.mutableSourceEagerHydrationData.push(a,o);return new qn(t)};Ye.render=function(e,t,a){if(!Gn(t))throw Error(z(200));return Qn(null,e,t,!1,a)};Ye.unmountComponentAtNode=function(e){if(!Gn(e))throw Error(z(40));return e._reactRootContainer?(at(function(){Qn(null,null,e,!1,function(){e._reactRootContainer=null,e[Er]=null})}),!0):!1};Ye.unstable_batchedUpdates=ds;Ye.unstable_renderSubtreeIntoContainer=function(e,t,a,n){if(!Gn(a))throw Error(z(200));if(e==null||e._reactInternals===void 0)throw Error(z(38));return Qn(e,t,a,!1,n)};Ye.version="18.3.1-next-f1338f8080-20240426";function ed(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ed)}catch(e){console.error(e)}}ed(),el.exports=Ye;var Ou=el.exports,F0=Ou;Do.createRoot=F0.createRoot,Do.hydrateRoot=F0.hydrateRoot;const vs=[{email:"user@gmail.com",password:"user123!",role:"user",name:"User"},{email:"petatt@gmail.com",password:"petatt123!",role:"pet_attendant",name:"Pet Attendant"},{email:"petgroom@gmail.com",password:"petgroom123!",role:"pet_groomer",name:"Pet Groomer"},{email:"frontdesk@gmail.com",password:"frontdesk123!",role:"frontdesk",name:"Frontdesk"},{email:"manager@gmail.com",password:"manager123!",role:"manager",name:"Manager"},{email:"pawsitivepethotel@gmail.com",password:"SecurePassword123!",role:"bussowner",name:"Business Owner"}],Bo=["user","pet_attendant","pet_groomer","frontdesk","manager"];function Uu(e,t,a=vs){return a.find(o=>o.email.toLowerCase()===e.toLowerCase()&&o.password===t)||null}const Wu=({accounts:e=[],onSwitchToSignUp:t,onSwitchToLanding:a,onLoginSuccess:n})=>{const[o,i]=B.useState(""),[s,x]=B.useState(""),[l,d]=B.useState(""),[u,p]=B.useState(!1),[f,k]=B.useState(!1),[C,y]=B.useState(!1);B.useEffect(()=>{const m=setTimeout(()=>y(!0),50);return()=>clearTimeout(m)},[]);const w=m=>{if(m.preventDefault(),d(""),!o.trim()||!s.trim()){d("Please fill in all required fields.");return}if(n){const g=Uu(o,s,e);g?n(g):d("Invalid email or password.")}},h=[{icon:"home",text:"Boutique Stays"},{icon:"heart",text:"Professional Care"},{icon:"smile",text:"Happy Tails"}];return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }

        .login-page {
          display: flex;
          min-height: 100vh;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* Left Panel */
        .login-page__left {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem 2rem;
          position: relative;
          z-index: 1;
          overflow: hidden;
        }

        .login-page__blobs {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .login-page__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
        }

        .login-page__blob--1 {
          width: 350px; height: 350px;
          background: var(--gold);
          top: -10%; right: -10%;
          animation: float 8s ease-in-out infinite;
        }

        .login-page__blob--2 {
          width: 280px; height: 280px;
          background: var(--white);
          bottom: -10%; left: -10%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .login-page__blob--3 {
          width: 200px; height: 200px;
          background: var(--gold-light);
          top: 40%; left: 20%;
          animation: float 12s ease-in-out infinite;
          opacity: 0.08;
        }

        .login-page__logo-wrap {
          text-align: center;
          animation: fadeInUp 0.8s ease-out;
        }

        .login-page__logo {
          max-width: 280px;
          width: 100%;
          height: auto;
          filter: drop-shadow(0 12px 32px rgba(0,0,0,0.25));
          margin-bottom: 1.5rem;
        }

        .login-page__tagline {
          font-size: 1.35rem;
          font-weight: 600;
          font-style: italic;
          color: var(--gold);
          letter-spacing: 0.5px;
          margin-bottom: 2rem;
          text-shadow: 0 2px 12px rgba(0,0,0,0.2);
        }

        .login-page__features {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        .login-page__feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          padding: 0.6rem 1rem;
          border-radius: 999px;
          color: rgba(255,255,255,0.85);
          font-size: 0.85rem;
          font-weight: 500;
          backdrop-filter: blur(4px);
        }

        .login-page__feature svg {
          width: 16px;
          height: 16px;
          color: var(--gold);
        }

        /* Right Panel */
        .login-page__right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1.5rem;
          position: relative;
          z-index: 1;
        }

        .login-page__card {
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 28px;
          padding: 3rem 2.5rem;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255,255,255,0.15) inset;
          position: relative;
          border: 1px solid rgba(255,255,255,0.3);
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .login-page__card.is-loaded {
          opacity: 1;
          transform: translateY(0);
        }

        .login-page__card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--teal), var(--gold), var(--teal));
          border-radius: 28px 28px 0 0;
        }

        .login-page__back {
          position: absolute;
          top: 1.25rem;
          left: 1.25rem;
          width: 40px;
          height: 40px;
          background: var(--cream);
          border: none;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal);
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        .login-page__back:hover {
          transform: translateX(-3px) scale(1.05);
          background: var(--gold);
          color: var(--white);
          box-shadow: 0 4px 14px rgba(201, 169, 110, 0.35);
        }

        .login-page__header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .login-page__title {
          color: var(--teal);
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.35rem;
          letter-spacing: -0.5px;
        }

        .login-page__subtitle {
          color: #888;
          font-size: 0.95rem;
          font-weight: 400;
        }

        .login-page__form {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        /* Floating Label Inputs */
        .login-page__field {
          position: relative;
          margin-bottom: 1.1rem;
        }

        .login-page__field-inner {
          display: flex;
          align-items: center;
          background: var(--cream);
          border-radius: 14px;
          padding: 0.75rem 1rem;
          border: 1.5px solid transparent;
          transition: all 0.3s;
        }

        .login-page__field:focus-within .login-page__field-inner {
          border-color: var(--gold);
          box-shadow: 0 0 0 4px rgba(201,169,110,0.12);
          background: #fff;
        }

        .login-page__field-icon {
          width: 20px;
          height: 20px;
          color: #bbb;
          flex-shrink: 0;
          transition: color 0.3s;
        }

        .login-page__field:focus-within .login-page__field-icon {
          color: var(--gold);
        }

        .login-page__field-input {
          border: none;
          background: transparent;
          outline: none;
          flex: 1;
          margin-left: 0.75rem;
          font-size: 1rem;
          color: #333;
          padding: 0.25rem 0;
        }

        .login-page__field-input::placeholder {
          color: #bbb;
        }

        .login-page__field-toggle {
          width: 20px;
          height: 20px;
          color: #bbb;
          flex-shrink: 0;
          cursor: pointer;
          transition: color 0.2s;
        }

        .login-page__field-toggle:hover {
          color: var(--teal);
        }

        .login-page__field-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--gold);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.35rem;
          margin-left: 0.25rem;
          display: block;
        }

        /* Error */
        .login-page__error {
          background: linear-gradient(90deg, #fff5f5, #fff0f0);
          color: #b91c1c;
          padding: 0.8rem 1rem;
          border-radius: 12px;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          text-align: center;
          font-weight: 600;
          border-left: 4px solid var(--gold);
          animation: shake 0.4s ease-in-out;
        }

        /* Remember Me */
        .login-page__remember {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          margin-top: 0.25rem;
        }

        .login-page__remember-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.9rem;
          color: #666;
          cursor: pointer;
          font-weight: 500;
        }

        .login-page__checkbox {
          width: 18px;
          height: 18px;
          accent-color: var(--teal);
          cursor: pointer;
        }

        .login-page__forgot {
          color: var(--teal-light);
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.2s;
          font-weight: 600;
        }

        .login-page__forgot:hover {
          color: var(--gold);
        }

        /* Button */
        .login-page__button {
          width: 100%;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.95rem;
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 16px rgba(201, 169, 110, 0.35);
          position: relative;
          overflow: hidden;
        }

        .login-page__button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(201, 169, 110, 0.45);
        }

        .login-page__button:active {
          transform: translateY(0);
        }

        /* Divider */
        .login-page__or-divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin: 1.5rem 0;
          color: #ccc;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .login-page__or-divider::before,
        .login-page__or-divider::after {
          content: '';
          flex: 1;
          border-top: 1px solid #e8e8e8;
        }

        /* Google Button */
        .login-page__google-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          background: var(--white);
          color: #444;
          border: 1.5px solid #e8e8e8;
          border-radius: 999px;
          padding: 0.875rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .login-page__google-btn:hover {
          background: var(--cream);
          border-color: #ddd;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
          transform: translateY(-1px);
        }

        .login-page__google-icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        /* Footer */
        .login-page__divider-line {
          border: none;
          border-top: 1px solid #eee;
          margin: 1.5rem 0 1.25rem;
        }

        .login-page__footer {
          text-align: center;
          color: #888;
          font-size: 0.9rem;
        }

        .login-page__signup {
          color: var(--teal);
          text-decoration: none;
          font-weight: 700;
          transition: color 0.2s;
        }

        .login-page__signup:hover {
          color: var(--gold);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .login-page { flex-direction: column; }
          .login-page__left {
            padding: 2.5rem 1.5rem 1.5rem;
            min-height: auto;
          }
          .login-page__logo { max-width: 180px; margin-bottom: 1rem; }
          .login-page__tagline { font-size: 1.1rem; margin-bottom: 1.25rem; }
          .login-page__features { gap: 0.75rem; }
          .login-page__feature { font-size: 0.78rem; padding: 0.5rem 0.85rem; }
          .login-page__right { padding: 1rem 1.25rem 2rem; }
          .login-page__card { padding: 2.25rem 1.5rem; border-radius: 24px; }
          .login-page__back { top: 1rem; left: 1rem; width: 36px; height: 36px; }
          .login-page__title { font-size: 1.7rem; }
        }

        @media (max-width: 480px) {
          .login-page__card { padding: 2rem 1.25rem; border-radius: 20px; }
          .login-page__title { font-size: 1.55rem; }
          .login-page__button { padding: 0.85rem; font-size: 1rem; }
          .login-page__field-inner { padding: 0.7rem 0.875rem; }
        }
      `}),r.jsxs("div",{className:"login-page",children:[r.jsxs("div",{className:"login-page__left",onClick:a,style:{cursor:"pointer"},children:[r.jsxs("div",{className:"login-page__blobs",children:[r.jsx("div",{className:"login-page__blob login-page__blob--1"}),r.jsx("div",{className:"login-page__blob login-page__blob--2"}),r.jsx("div",{className:"login-page__blob login-page__blob--3"})]}),r.jsxs("div",{className:"login-page__logo-wrap",children:[r.jsx("img",{src:"/logo.png",alt:"Pawsitive Logo",className:"login-page__logo"}),r.jsx("p",{className:"login-page__tagline",children:"Where Every Paw is Family"})]}),r.jsx("div",{className:"login-page__features",children:h.map((m,g)=>r.jsxs("div",{className:"login-page__feature",children:[r.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[m.icon==="home"&&r.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),m.icon==="home"&&r.jsx("polyline",{points:"9 22 9 12 15 12 15 22"}),m.icon==="heart"&&r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"}),m.icon==="smile"&&r.jsx("circle",{cx:"12",cy:"12",r:"10"}),m.icon==="smile"&&r.jsx("path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}),m.icon==="smile"&&r.jsx("line",{x1:"9",y1:"9",x2:"9.01",y2:"9"}),m.icon==="smile"&&r.jsx("line",{x1:"15",y1:"9",x2:"15.01",y2:"9"})]}),m.text]},g))})]}),r.jsx("div",{className:"login-page__right",children:r.jsxs("div",{className:`login-page__card ${C?"is-loaded":""}`,children:[r.jsx("button",{className:"login-page__back",onClick:a,"aria-label":"Go back",children:r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),r.jsx("polyline",{points:"12 19 5 12 12 5"})]})}),r.jsxs("div",{className:"login-page__header",children:[r.jsx("h2",{className:"login-page__title",children:"Welcome Back"}),r.jsx("p",{className:"login-page__subtitle",children:"Sign in to continue your pet's journey"})]}),r.jsxs("form",{onSubmit:w,className:"login-page__form",children:[l&&r.jsx("div",{className:"login-page__error",children:l}),r.jsxs("div",{className:"login-page__field",children:[r.jsx("label",{className:"login-page__field-label",children:"Email"}),r.jsxs("div",{className:"login-page__field-inner",children:[r.jsxs("svg",{className:"login-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),r.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),r.jsx("input",{type:"email",placeholder:"Enter your email",className:"login-page__field-input",value:o,onChange:m=>i(m.target.value)})]})]}),r.jsxs("div",{className:"login-page__field",children:[r.jsx("label",{className:"login-page__field-label",children:"Password"}),r.jsxs("div",{className:"login-page__field-inner",children:[r.jsxs("svg",{className:"login-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),r.jsx("input",{type:u?"text":"password",placeholder:"Enter your password",className:"login-page__field-input",value:s,onChange:m=>x(m.target.value)}),r.jsx("svg",{className:"login-page__field-toggle",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>p(!u),children:u?r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24"}),r.jsx("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),r.jsx("path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),r.jsx("line",{x1:"2",x2:"22",y1:"2",y2:"22"})]})})]})]}),r.jsxs("div",{className:"login-page__remember",children:[r.jsxs("label",{className:"login-page__remember-label",children:[r.jsx("input",{type:"checkbox",className:"login-page__checkbox",checked:f,onChange:m=>k(m.target.checked)}),"Remember me"]}),r.jsx("a",{href:"#",className:"login-page__forgot",onClick:m=>m.preventDefault(),children:"Forgot Password?"})]}),r.jsx("button",{type:"submit",className:"login-page__button",children:"Sign In"})]}),r.jsx("div",{className:"login-page__or-divider",children:"or"}),r.jsxs("button",{type:"button",className:"login-page__google-btn",children:[r.jsxs("svg",{className:"login-page__google-icon",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:[r.jsx("path",{d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z",fill:"#4285F4"}),r.jsx("path",{d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",fill:"#34A853"}),r.jsx("path",{d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",fill:"#FBBC05"}),r.jsx("path",{d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",fill:"#EA4335"})]}),"Continue with Google"]}),r.jsx("hr",{className:"login-page__divider-line"}),r.jsxs("p",{className:"login-page__footer",children:["Don't have an account?"," ",r.jsx("a",{href:"#",className:"login-page__signup",onClick:m=>{m.preventDefault(),t()},children:"Sign Up"})]})]})})]})]})},Yu=({onSwitchToLogin:e,onSwitchToLanding:t})=>{const[a,n]=B.useState(""),[o,i]=B.useState(""),[s,x]=B.useState(""),[l,d]=B.useState(""),[u,p]=B.useState(""),[f,k]=B.useState(!1),[C,y]=B.useState(!1),[w,h]=B.useState(!1),[m,g]=B.useState(!1);B.useEffect(()=>{const b=setTimeout(()=>g(!0),50);return()=>clearTimeout(b)},[]);const E=b=>{if(b.preventDefault(),p(""),!a.trim()||!o.trim()||!s.trim()||!l.trim()){p("Please fill in all required fields.");return}if(s!==l){p("Passwords do not match.");return}if(!w){p("Please agree to the Terms & Conditions.");return}},v=[{icon:"home",text:"Boutique Stays"},{icon:"heart",text:"Professional Care"},{icon:"smile",text:"Happy Tails"}];return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-6px); }
          40% { transform: translateX(6px); }
          60% { transform: translateX(-4px); }
          80% { transform: translateX(4px); }
        }

        .signup-page {
          display: flex;
          min-height: 100vh;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          position: relative;
          overflow: hidden;
        }

        /* Left Panel */
        .signup-page__left {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 3rem 2rem;
          position: relative;
          z-index: 1;
          overflow: hidden;
        }

        .signup-page__blobs {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .signup-page__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
        }

        .signup-page__blob--1 {
          width: 350px; height: 350px;
          background: var(--gold);
          top: -10%; right: -10%;
          animation: float 8s ease-in-out infinite;
        }

        .signup-page__blob--2 {
          width: 280px; height: 280px;
          background: var(--white);
          bottom: -10%; left: -10%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .signup-page__blob--3 {
          width: 200px; height: 200px;
          background: var(--gold-light);
          top: 40%; left: 20%;
          animation: float 12s ease-in-out infinite;
          opacity: 0.08;
        }

        .signup-page__logo-wrap {
          text-align: center;
          animation: fadeInUp 0.8s ease-out;
        }

        .signup-page__logo {
          max-width: 280px;
          width: 100%;
          height: auto;
          filter: drop-shadow(0 12px 32px rgba(0,0,0,0.25));
          margin-bottom: 1.5rem;
        }

        .signup-page__tagline {
          font-size: 1.35rem;
          font-weight: 600;
          font-style: italic;
          color: var(--gold);
          letter-spacing: 0.5px;
          margin-bottom: 2rem;
          text-shadow: 0 2px 12px rgba(0,0,0,0.2);
        }

        .signup-page__features {
          display: flex;
          gap: 1.5rem;
          justify-content: center;
          flex-wrap: wrap;
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }

        .signup-page__feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          padding: 0.6rem 1rem;
          border-radius: 999px;
          color: rgba(255,255,255,0.85);
          font-size: 0.85rem;
          font-weight: 500;
          backdrop-filter: blur(4px);
        }

        .signup-page__feature svg {
          width: 16px;
          height: 16px;
          color: var(--gold);
        }

        /* Right Panel */
        .signup-page__right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem 1.5rem;
          position: relative;
          z-index: 1;
        }

        .signup-page__card {
          background: rgba(255,255,255,0.92);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-radius: 28px;
          padding: 3rem 2.5rem;
          width: 100%;
          max-width: 440px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.2), 0 0 0 1px rgba(255,255,255,0.15) inset;
          position: relative;
          border: 1px solid rgba(255,255,255,0.3);
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .signup-page__card.is-loaded {
          opacity: 1;
          transform: translateY(0);
        }

        .signup-page__card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--teal), var(--gold), var(--teal));
          border-radius: 28px 28px 0 0;
        }

        .signup-page__back {
          position: absolute;
          top: 1.25rem;
          left: 1.25rem;
          width: 40px;
          height: 40px;
          background: var(--cream);
          border: none;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--teal);
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0,0,0,0.08);
        }

        .signup-page__back:hover {
          transform: translateX(-3px) scale(1.05);
          background: var(--gold);
          color: var(--white);
          box-shadow: 0 4px 14px rgba(201, 169, 110, 0.35);
        }

        .signup-page__header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .signup-page__title {
          color: var(--teal);
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.35rem;
          letter-spacing: -0.5px;
        }

        .signup-page__subtitle {
          color: #888;
          font-size: 0.95rem;
          font-weight: 400;
        }

        .signup-page__form {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        /* Floating Label Inputs */
        .signup-page__field {
          position: relative;
          margin-bottom: 1.1rem;
        }

        .signup-page__field-inner {
          display: flex;
          align-items: center;
          background: var(--cream);
          border-radius: 14px;
          padding: 0.75rem 1rem;
          border: 1.5px solid transparent;
          transition: all 0.3s;
        }

        .signup-page__field:focus-within .signup-page__field-inner {
          border-color: var(--gold);
          box-shadow: 0 0 0 4px rgba(201,169,110,0.12);
          background: #fff;
        }

        .signup-page__field-icon {
          width: 20px;
          height: 20px;
          color: #bbb;
          flex-shrink: 0;
          transition: color 0.3s;
        }

        .signup-page__field:focus-within .signup-page__field-icon {
          color: var(--gold);
        }

        .signup-page__field-input {
          border: none;
          background: transparent;
          outline: none;
          flex: 1;
          margin-left: 0.75rem;
          font-size: 1rem;
          color: #333;
          padding: 0.25rem 0;
        }

        .signup-page__field-input::placeholder {
          color: #bbb;
        }

        .signup-page__field-toggle {
          width: 20px;
          height: 20px;
          color: #bbb;
          flex-shrink: 0;
          cursor: pointer;
          transition: color 0.2s;
        }

        .signup-page__field-toggle:hover {
          color: var(--teal);
        }

        .signup-page__field-label {
          font-size: 0.75rem;
          font-weight: 600;
          color: var(--gold);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.35rem;
          margin-left: 0.25rem;
          display: block;
        }

        /* Error */
        .signup-page__error {
          background: linear-gradient(90deg, #fff5f5, #fff0f0);
          color: #b91c1c;
          padding: 0.8rem 1rem;
          border-radius: 12px;
          font-size: 0.9rem;
          margin-bottom: 1rem;
          text-align: center;
          font-weight: 600;
          border-left: 4px solid var(--gold);
          animation: shake 0.4s ease-in-out;
        }

        /* Terms */
        .signup-page__terms {
          display: flex;
          align-items: flex-start;
          gap: 0.6rem;
          margin-bottom: 1.5rem;
          margin-top: 0.25rem;
        }

        .signup-page__terms-checkbox {
          width: 18px;
          height: 18px;
          accent-color: var(--teal);
          cursor: pointer;
          margin-top: 2px;
          flex-shrink: 0;
        }

        .signup-page__terms-text {
          font-size: 0.85rem;
          color: #666;
          line-height: 1.5;
          font-weight: 500;
        }

        .signup-page__terms-text a {
          color: var(--teal);
          text-decoration: none;
          font-weight: 700;
          transition: color 0.2s;
        }

        .signup-page__terms-text a:hover {
          color: var(--gold);
        }

        /* Button */
        .signup-page__button {
          width: 100%;
          background: linear-gradient(135deg, var(--gold) 0%, var(--gold-light) 100%);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.95rem;
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 16px rgba(201, 169, 110, 0.35);
          position: relative;
          overflow: hidden;
        }

        .signup-page__button:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(201, 169, 110, 0.45);
        }

        .signup-page__button:active {
          transform: translateY(0);
        }

        /* Divider */
        .signup-page__or-divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin: 1.5rem 0;
          color: #ccc;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .signup-page__or-divider::before,
        .signup-page__or-divider::after {
          content: '';
          flex: 1;
          border-top: 1px solid #e8e8e8;
        }

        /* Google Button */
        .signup-page__google-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          background: var(--white);
          color: #444;
          border: 1.5px solid #e8e8e8;
          border-radius: 999px;
          padding: 0.875rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
        }

        .signup-page__google-btn:hover {
          background: var(--cream);
          border-color: #ddd;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.08);
          transform: translateY(-1px);
        }

        .signup-page__google-icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        /* Footer */
        .signup-page__divider-line {
          border: none;
          border-top: 1px solid #eee;
          margin: 1.5rem 0 1.25rem;
        }

        .signup-page__footer {
          text-align: center;
          color: #888;
          font-size: 0.9rem;
        }

        .signup-page__login {
          color: var(--teal);
          text-decoration: none;
          font-weight: 700;
          transition: color 0.2s;
        }

        .signup-page__login:hover {
          color: var(--gold);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .signup-page { flex-direction: column; }
          .signup-page__left {
            padding: 2.5rem 1.5rem 1.5rem;
            min-height: auto;
          }
          .signup-page__logo { max-width: 180px; margin-bottom: 1rem; }
          .signup-page__tagline { font-size: 1.1rem; margin-bottom: 1.25rem; }
          .signup-page__features { gap: 0.75rem; }
          .signup-page__feature { font-size: 0.78rem; padding: 0.5rem 0.85rem; }
          .signup-page__right { padding: 1rem 1.25rem 2rem; }
          .signup-page__card { padding: 2.25rem 1.5rem; border-radius: 24px; }
          .signup-page__back { top: 1rem; left: 1rem; width: 36px; height: 36px; }
          .signup-page__title { font-size: 1.7rem; }
        }

        @media (max-width: 480px) {
          .signup-page__card { padding: 2rem 1.25rem; border-radius: 20px; }
          .signup-page__title { font-size: 1.55rem; }
          .signup-page__button { padding: 0.85rem; font-size: 1rem; }
          .signup-page__field-inner { padding: 0.7rem 0.875rem; }
        }
      `}),r.jsxs("div",{className:"signup-page",children:[r.jsxs("div",{className:"signup-page__left",onClick:t,style:{cursor:"pointer"},children:[r.jsxs("div",{className:"signup-page__blobs",children:[r.jsx("div",{className:"signup-page__blob signup-page__blob--1"}),r.jsx("div",{className:"signup-page__blob signup-page__blob--2"}),r.jsx("div",{className:"signup-page__blob signup-page__blob--3"})]}),r.jsxs("div",{className:"signup-page__logo-wrap",children:[r.jsx("img",{src:"/logo.png",alt:"Pawsitive Logo",className:"signup-page__logo"}),r.jsx("p",{className:"signup-page__tagline",children:"Where Every Paw is Family"})]}),r.jsx("div",{className:"signup-page__features",children:v.map((b,c)=>r.jsxs("div",{className:"signup-page__feature",children:[r.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[b.icon==="home"&&r.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),b.icon==="home"&&r.jsx("polyline",{points:"9 22 9 12 15 12 15 22"}),b.icon==="heart"&&r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"}),b.icon==="smile"&&r.jsx("circle",{cx:"12",cy:"12",r:"10"}),b.icon==="smile"&&r.jsx("path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}),b.icon==="smile"&&r.jsx("line",{x1:"9",y1:"9",x2:"9.01",y2:"9"}),b.icon==="smile"&&r.jsx("line",{x1:"15",y1:"9",x2:"15.01",y2:"9"})]}),b.text]},c))})]}),r.jsx("div",{className:"signup-page__right",children:r.jsxs("div",{className:`signup-page__card ${m?"is-loaded":""}`,children:[r.jsx("button",{className:"signup-page__back",onClick:t,"aria-label":"Go back",children:r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),r.jsx("polyline",{points:"12 19 5 12 12 5"})]})}),r.jsxs("div",{className:"signup-page__header",children:[r.jsx("h2",{className:"signup-page__title",children:"Create Account"}),r.jsx("p",{className:"signup-page__subtitle",children:"Join the Pawsitive family today"})]}),r.jsxs("form",{onSubmit:E,className:"signup-page__form",children:[u&&r.jsx("div",{className:"signup-page__error",children:u}),r.jsxs("div",{className:"signup-page__field",children:[r.jsx("label",{className:"signup-page__field-label",children:"Email"}),r.jsxs("div",{className:"signup-page__field-inner",children:[r.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),r.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),r.jsx("input",{type:"email",placeholder:"Enter your email",className:"signup-page__field-input",value:a,onChange:b=>n(b.target.value)})]})]}),r.jsxs("div",{className:"signup-page__field",children:[r.jsx("label",{className:"signup-page__field-label",children:"Full Name"}),r.jsxs("div",{className:"signup-page__field-inner",children:[r.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),r.jsx("input",{type:"text",placeholder:"Enter your full name",className:"signup-page__field-input",value:o,onChange:b=>i(b.target.value)})]})]}),r.jsxs("div",{className:"signup-page__field",children:[r.jsx("label",{className:"signup-page__field-label",children:"Password"}),r.jsxs("div",{className:"signup-page__field-inner",children:[r.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),r.jsx("input",{type:f?"text":"password",placeholder:"Create a password",className:"signup-page__field-input",value:s,onChange:b=>x(b.target.value)}),r.jsx("svg",{className:"signup-page__field-toggle",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>k(!f),children:f?r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24"}),r.jsx("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),r.jsx("path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),r.jsx("line",{x1:"2",x2:"22",y1:"2",y2:"22"})]})})]})]}),r.jsxs("div",{className:"signup-page__field",children:[r.jsx("label",{className:"signup-page__field-label",children:"Confirm Password"}),r.jsxs("div",{className:"signup-page__field-inner",children:[r.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),r.jsx("input",{type:C?"text":"password",placeholder:"Re-enter your password",className:"signup-page__field-input",value:l,onChange:b=>d(b.target.value)}),r.jsx("svg",{className:"signup-page__field-toggle",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>y(!C),children:C?r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24"}),r.jsx("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),r.jsx("path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),r.jsx("line",{x1:"2",x2:"22",y1:"2",y2:"22"})]})})]})]}),r.jsxs("div",{className:"signup-page__terms",children:[r.jsx("input",{type:"checkbox",className:"signup-page__terms-checkbox",checked:w,onChange:b=>h(b.target.checked)}),r.jsxs("span",{className:"signup-page__terms-text",children:["I agree to the ",r.jsx("a",{href:"#",onClick:b=>b.preventDefault(),children:"Terms & Conditions"})," and ",r.jsx("a",{href:"#",onClick:b=>b.preventDefault(),children:"Privacy Policy"})]})]}),r.jsx("button",{type:"submit",className:"signup-page__button",children:"Create Account"})]}),r.jsx("div",{className:"signup-page__or-divider",children:"or"}),r.jsxs("button",{type:"button",className:"signup-page__google-btn",children:[r.jsxs("svg",{className:"signup-page__google-icon",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:[r.jsx("path",{d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z",fill:"#4285F4"}),r.jsx("path",{d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",fill:"#34A853"}),r.jsx("path",{d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",fill:"#FBBC05"}),r.jsx("path",{d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",fill:"#EA4335"})]}),"Continue with Google"]}),r.jsx("hr",{className:"signup-page__divider-line"}),r.jsxs("p",{className:"signup-page__footer",children:["Already have an account?"," ",r.jsx("a",{href:"#",className:"signup-page__login",onClick:b=>{b.preventDefault(),e()},children:"Log In"})]})]})})]})]})};/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rd=(...e)=>e.filter((t,a,n)=>!!t&&t.trim()!==""&&n.indexOf(t)===a).join(" ").trim();/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vu=e=>e.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $u=e=>e.replace(/^([A-Z])|[\s-_]+(\w)/g,(t,a,n)=>n?n.toUpperCase():a.toLowerCase());/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D0=e=>{const t=$u(e);return t.charAt(0).toUpperCase()+t.slice(1)};/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var jo={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hu=e=>{for(const t in e)if(t.startsWith("aria-")||t==="role"||t==="title")return!0;return!1},qu=B.createContext({}),Gu=()=>B.useContext(qu),Qu=B.forwardRef(({color:e,size:t,strokeWidth:a,absoluteStrokeWidth:n,className:o="",children:i,iconNode:s,...x},l)=>{const{size:d=24,strokeWidth:u=2,absoluteStrokeWidth:p=!1,color:f="currentColor",className:k=""}=Gu()??{},C=n??p?Number(a??u)*24/Number(t??d):a??u;return B.createElement("svg",{ref:l,...jo,width:t??d??jo.width,height:t??d??jo.height,stroke:e??f,strokeWidth:C,className:rd("lucide",k,o),...!i&&!Hu(x)&&{"aria-hidden":"true"},...x},[...s.map(([y,w])=>B.createElement(y,w)),...Array.isArray(i)?i:[i]])});/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const q=(e,t)=>{const a=B.forwardRef(({className:n,...o},i)=>B.createElement(Qu,{ref:i,iconNode:t,className:rd(`lucide-${Vu(D0(e))}`,`lucide-${e}`,n),...o}));return a.displayName=D0(e),a};/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xu=[["path",{d:"M10 10H6",key:"1bsnug"}],["path",{d:"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2",key:"wrbu53"}],["path",{d:"M19 18h2a1 1 0 0 0 1-1v-3.28a1 1 0 0 0-.684-.948l-1.923-.641a1 1 0 0 1-.578-.502l-1.539-3.076A1 1 0 0 0 16.382 8H14",key:"lrkjwd"}],["path",{d:"M8 8v4",key:"1fwk8c"}],["path",{d:"M9 18h6",key:"x1upvd"}],["circle",{cx:"17",cy:"18",r:"2",key:"332jqn"}],["circle",{cx:"7",cy:"18",r:"2",key:"19iecd"}]],Ku=q("ambulance",Xu);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zu=[["path",{d:"M12 6.528V3a1 1 0 0 1 1-1h0",key:"11qiee"}],["path",{d:"M18.237 21A15 15 0 0 0 22 11a6 6 0 0 0-10-4.472A6 6 0 0 0 2 11a15.1 15.1 0 0 0 3.763 10 3 3 0 0 0 3.648.648 5.5 5.5 0 0 1 5.178 0A3 3 0 0 0 18.237 21",key:"110c12"}]],Ju=q("apple",Zu);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const em=[["path",{d:"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5",key:"1u7htd"}],["path",{d:"M15 12h.01",key:"1k8ypt"}],["path",{d:"M19.38 6.813A9 9 0 0 1 20.8 10.2a2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1",key:"11xh7x"}],["path",{d:"M9 12h.01",key:"157uk2"}]],td=q("baby",em);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rm=[["path",{d:"M10 4 8 6",key:"1rru8s"}],["path",{d:"M17 19v2",key:"ts1sot"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M7 19v2",key:"12npes"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",key:"14ym8i"}]],tm=q("bath",rm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const am=[["path",{d:"M2 4v16",key:"vw9hq8"}],["path",{d:"M2 8h18a2 2 0 0 1 2 2v10",key:"1dgv2r"}],["path",{d:"M2 17h20",key:"18nfp3"}],["path",{d:"M6 8v9",key:"1yriud"}]],nm=q("bed",am);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const om=[["path",{d:"M16 7h.01",key:"1kdx03"}],["path",{d:"M3.4 18H12a8 8 0 0 0 8-8V7a4 4 0 0 0-7.28-2.3L2 20",key:"oj1oa8"}],["path",{d:"m20 7 2 .5-2 .5",key:"12nv4d"}],["path",{d:"M10 18v3",key:"1yea0a"}],["path",{d:"M14 17.75V21",key:"1pymcb"}],["path",{d:"M7 18a6 6 0 0 0 3.84-10.61",key:"1npnn0"}]],im=q("bird",om);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sm=[["path",{d:"M17 10c.7-.7 1.69 0 2.5 0a2.5 2.5 0 1 0 0-5 .5.5 0 0 1-.5-.5 2.5 2.5 0 1 0-5 0c0 .81.7 1.8 0 2.5l-7 7c-.7.7-1.69 0-2.5 0a2.5 2.5 0 0 0 0 5c.28 0 .5.22.5.5a2.5 2.5 0 1 0 5 0c0-.81-.7-1.8 0-2.5Z",key:"w610uw"}]],lm=q("bone",sm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xm=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],dm=q("book-open",xm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cm=[["path",{d:"M12 18V5",key:"adv99a"}],["path",{d:"M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4",key:"1e3is1"}],["path",{d:"M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5",key:"1gqd8o"}],["path",{d:"M17.997 5.125a4 4 0 0 1 2.526 5.77",key:"iwvgf7"}],["path",{d:"M18 18a4 4 0 0 0 2-7.464",key:"efp6ie"}],["path",{d:"M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517",key:"1gq6am"}],["path",{d:"M6 18a4 4 0 0 1-2-7.464",key:"k1g0md"}],["path",{d:"M6.003 5.125a4 4 0 0 0-2.526 5.77",key:"q97ue3"}]],um=q("brain",cm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mm=[["path",{d:"M10 12h4",key:"a56b0p"}],["path",{d:"M10 8h4",key:"1sr2af"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M6 10H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-2",key:"secmi2"}],["path",{d:"M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16",key:"16ra0t"}]],pm=q("building-2",mm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hm=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],fm=q("calendar",hm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gm=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],vm=q("car",gm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Em=[["path",{d:"M12 5c.67 0 1.35.09 2 .26 1.78-2 5.03-2.84 6.42-2.26 1.4.58-.42 7-.42 7 .57 1.07 1 2.24 1 3.44C21 17.9 16.97 21 12 21s-9-3-9-7.56c0-1.25.5-2.4 1-3.44 0 0-1.89-6.42-.5-7 1.39-.58 4.72.23 6.5 2.23A9.04 9.04 0 0 1 12 5Z",key:"x6xyqk"}],["path",{d:"M8 14v.5",key:"1nzgdb"}],["path",{d:"M16 14v.5",key:"1lajdz"}],["path",{d:"M11.25 16.25h1.5L12 17l-.75-.75Z",key:"12kq1m"}]],oa=q("cat",Em);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bm=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],_m=q("check",bm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Cm=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"1",key:"41hilf"}]],ym=q("circle-dot",Cm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const km=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"m9 14 2 2 4-4",key:"df797q"}]],wm=q("clipboard-check",km);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]],ad=q("clipboard-list",Bm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jm=[["path",{d:"M11.25 16.25h1.5L12 17z",key:"w7jh35"}],["path",{d:"M16 14v.5",key:"1lajdz"}],["path",{d:"M4.42 11.247A13.152 13.152 0 0 0 4 14.556C4 18.728 7.582 21 12 21s8-2.272 8-6.444a11.702 11.702 0 0 0-.493-3.309",key:"u7s9ue"}],["path",{d:"M8 14v.5",key:"1nzgdb"}],["path",{d:"M8.5 8.5c-.384 1.05-1.083 2.028-2.344 2.5-1.931.722-3.576-.297-3.656-1-.113-.994 1.177-6.53 4-7 1.923-.321 3.651.845 3.651 2.235A7.497 7.497 0 0 1 14 5.277c0-1.39 1.844-2.598 3.767-2.277 2.823.47 4.113 6.006 4 7-.08.703-1.725 1.722-3.656 1-1.261-.472-1.855-1.45-2.239-2.5",key:"v8hric"}]],wt=q("dog",jm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Am=[["line",{x1:"12",x2:"12",y1:"2",y2:"22",key:"7eqyqh"}],["path",{d:"M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",key:"1b0p4s"}]],Fm=q("dollar-sign",Am);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Dm=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]],N0=q("file-text",Dm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Nm=[["path",{d:"M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z",key:"15baut"}],["path",{d:"M18 12v.5",key:"18hhni"}],["path",{d:"M16 17.93a9.77 9.77 0 0 1 0-11.86",key:"16dt7o"}],["path",{d:"M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33",key:"l9di03"}],["path",{d:"M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4",key:"1kjonw"}],["path",{d:"m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98",key:"1zlm23"}]],Pm=q("fish",Nm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sm=[["path",{d:"M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2",key:"18mbvz"}],["path",{d:"M6.453 15h11.094",key:"3shlmq"}],["path",{d:"M8.5 2h7",key:"csnxdl"}]],zm=q("flask-conical",Sm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mm=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],Lm=q("gamepad-2",Mm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tm=[["path",{d:"m11 17 2 2a1 1 0 1 0 3-3",key:"efffak"}],["path",{d:"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",key:"9pr0kb"}],["path",{d:"m21 3 1 11h-2",key:"1tisrp"}],["path",{d:"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",key:"1uvwmv"}],["path",{d:"M3 4h8",key:"1ep09j"}]],Im=q("handshake",Tm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rm=[["path",{d:"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5",key:"mvr1a0"}]],Es=q("heart",Rm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Om=[["path",{d:"M12 7v4",key:"xawao1"}],["path",{d:"M14 21v-3a2 2 0 0 0-4 0v3",key:"1rgiei"}],["path",{d:"M14 9h-4",key:"1w2s2s"}],["path",{d:"M18 11h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2h2",key:"1tthqt"}],["path",{d:"M18 21V5a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16",key:"dw4p4i"}]],Um=q("hospital",Om);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wm=[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]],Ym=q("image",Wm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vm=[["path",{d:"M6 18h8",key:"1borvv"}],["path",{d:"M3 22h18",key:"8prr45"}],["path",{d:"M14 22a7 7 0 1 0 0-14h-1",key:"1jwaiy"}],["path",{d:"M9 14h2",key:"197e7h"}],["path",{d:"M9 12a2 2 0 0 1-2-2V6h6v4a2 2 0 0 1-2 2Z",key:"1bmzmy"}],["path",{d:"M12 6V3a1 1 0 0 0-1-1H9a1 1 0 0 0-1 1v3",key:"1drr47"}]],$m=q("microscope",Vm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hm=[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["polyline",{points:"3.29 7 12 12 20.71 7",key:"ousv84"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]],qm=q("package",Hm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gm=[["path",{d:"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551",key:"1miecu"}]],Qm=q("paperclip",Gm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xm=[["path",{d:"M5.8 11.3 2 22l10.7-3.79",key:"gwxi1d"}],["path",{d:"M4 3h.01",key:"1vcuye"}],["path",{d:"M22 8h.01",key:"1mrtc2"}],["path",{d:"M15 2h.01",key:"1cjtqr"}],["path",{d:"M22 20h.01",key:"1mrys2"}],["path",{d:"m22 2-2.24.75a2.9 2.9 0 0 0-1.96 3.12c.1.86-.57 1.63-1.45 1.63h-.38c-.86 0-1.6.6-1.76 1.44L14 10",key:"hbicv8"}],["path",{d:"m22 13-.82-.33c-.86-.34-1.82.2-1.98 1.11c-.11.7-.72 1.22-1.43 1.22H17",key:"1i94pl"}],["path",{d:"m11 2 .33.82c.34.86-.2 1.82-1.11 1.98C9.52 4.9 9 5.52 9 6.23V7",key:"1cofks"}],["path",{d:"M11 13c1.93 1.93 2.83 4.17 2 5-.83.83-3.07-.07-5-2-1.93-1.93-2.83-4.17-2-5 .83-.83 3.07.07 5 2Z",key:"4kbmks"}]],Km=q("party-popper",Xm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zm=[["circle",{cx:"11",cy:"4",r:"2",key:"vol9p0"}],["circle",{cx:"18",cy:"8",r:"2",key:"17gozi"}],["circle",{cx:"20",cy:"16",r:"2",key:"1v9bxh"}],["path",{d:"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z",key:"1ydw1z"}]],Nr=q("paw-print",Zm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jm=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",key:"9njp5v"}]],ep=q("phone",Jm);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rp=[["path",{d:"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z",key:"wa1lgi"}],["path",{d:"m8.5 8.5 7 7",key:"rvfmvr"}]],nd=q("pill",rp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tp=[["path",{d:"M13 16a3 3 0 0 1 2.24 5",key:"1epib5"}],["path",{d:"M18 12h.01",key:"yjnet6"}],["path",{d:"M18 21h-8a4 4 0 0 1-4-4 7 7 0 0 1 7-7h.2L9.6 6.4a1 1 0 1 1 2.8-2.8L15.8 7h.2c3.3 0 6 2.7 6 6v1a2 2 0 0 1-2 2h-1a3 3 0 0 0-3 3",key:"ue9ozu"}],["path",{d:"M20 8.54V4a2 2 0 1 0-4 0v3",key:"49iql8"}],["path",{d:"M7.612 12.524a3 3 0 1 0-1.6 4.3",key:"1e33i0"}]],ap=q("rabbit",tp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const np=[["path",{d:"M13 22H4a2 2 0 0 1 0-4h12",key:"bt3f23"}],["path",{d:"M13.236 18a3 3 0 0 0-2.2-5",key:"1tbvmo"}],["path",{d:"M16 9h.01",key:"1bdo4e"}],["path",{d:"M16.82 3.94a3 3 0 1 1 3.237 4.868l1.815 2.587a1.5 1.5 0 0 1-1.5 2.1l-2.872-.453a3 3 0 0 0-3.5 3",key:"9ch7kn"}],["path",{d:"M17 4.988a3 3 0 1 0-5.2 2.052A7 7 0 0 0 4 14.015 4 4 0 0 0 8 18",key:"3s7e9i"}]],op=q("rat",np);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ip=[["path",{d:"M3 7V5a2 2 0 0 1 2-2h2",key:"aa7l1z"}],["path",{d:"M17 3h2a2 2 0 0 1 2 2v2",key:"4qcy5o"}],["path",{d:"M21 17v2a2 2 0 0 1-2 2h-2",key:"6vwrx8"}],["path",{d:"M7 21H5a2 2 0 0 1-2-2v-2",key:"ioqczr"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}],["path",{d:"m16 16-1.9-1.9",key:"1dq9hf"}]],sp=q("scan-search",ip);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=[["circle",{cx:"6",cy:"6",r:"3",key:"1lh9wr"}],["path",{d:"M8.12 8.12 12 12",key:"1alkpv"}],["path",{d:"M20 4 8.12 15.88",key:"xgtan2"}],["circle",{cx:"6",cy:"18",r:"3",key:"fqmcym"}],["path",{d:"M14.8 14.8 20 20",key:"ptml3r"}]],P0=q("scissors",lp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xp=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],dp=q("search",xp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cp=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],od=q("shopping-cart",cp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const up=[["path",{d:"m4 4 2.5 2.5",key:"uv2vmf"}],["path",{d:"M13.5 6.5a4.95 4.95 0 0 0-7 7",key:"frdkwv"}],["path",{d:"M15 5 5 15",key:"1ag8rq"}],["path",{d:"M14 17v.01",key:"eokfpp"}],["path",{d:"M10 16v.01",key:"14uyyl"}],["path",{d:"M13 13v.01",key:"1v1k97"}],["path",{d:"M16 10v.01",key:"5169yg"}],["path",{d:"M11 20v.01",key:"cj92p8"}],["path",{d:"M17 14v.01",key:"11cswd"}],["path",{d:"M20 11v.01",key:"19e0od"}]],mp=q("shower-head",up);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pp=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 14s1.5 2 4 2 4-2 4-2",key:"1y1vjs"}],["line",{x1:"9",x2:"9.01",y1:"9",y2:"9",key:"yxxnd0"}],["line",{x1:"15",x2:"15.01",y1:"9",y2:"9",key:"1p4y9e"}]],S0=q("smile",pp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hp=[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]],fp=q("snowflake",hp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gp=[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],id=q("sparkles",gp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vp=[["path",{d:"M11 2v2",key:"1539x4"}],["path",{d:"M5 2v2",key:"1yf1q8"}],["path",{d:"M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",key:"rb5t3r"}],["path",{d:"M8 15a6 6 0 0 0 12 0v-3",key:"x18d4x"}],["circle",{cx:"20",cy:"10",r:"2",key:"ts1r5v"}]],yi=q("stethoscope",vp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ep=[["path",{d:"m18 2 4 4",key:"22kx64"}],["path",{d:"m17 7 3-3",key:"1w1zoj"}],["path",{d:"M19 9 8.7 19.3c-1 1-2.5 1-3.4 0l-.6-.6c-1-1-1-2.5 0-3.4L15 5",key:"1exhtz"}],["path",{d:"m9 11 4 4",key:"rovt3i"}],["path",{d:"m5 19-3 3",key:"59f2uf"}],["path",{d:"m14 4 6 6",key:"yqp9t2"}]],bp=q("syringe",Ep);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _p=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["circle",{cx:"12",cy:"12",r:"6",key:"1vlfrh"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}]],Cp=q("target",_p);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yp=[["path",{d:"M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978",key:"1n3hpd"}],["path",{d:"M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978",key:"rfe1zi"}],["path",{d:"M18 9h1.5a1 1 0 0 0 0-5H18",key:"7xy6bh"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z",key:"1mhfuq"}],["path",{d:"M6 9H4.5a1 1 0 0 1 0-5H6",key:"tex48p"}]],kp=q("trophy",yp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wp=[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]],bs=q("user",wp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bp=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["path",{d:"M16 3.128a4 4 0 0 1 0 7.744",key:"16gr8j"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}]],Ao=q("users",Bp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jp=[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]],Ap=q("video",jp);/**
 * @license lucide-react v1.24.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fp=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Dp=q("zap",Fp),sd="pawsitive-promotions",Ha=[{image:"/promo.png",alt:"Grand Opening",heading:"Head's Up, Pawrents!",text:"Paw's Up! The Wait is Over! Celebrate our Grand Opening with exclusive deals, paw casting, and new learnings — an unforgettable day your furry family can't miss!",btnText:"Learn More",services:["pawlor","pawtel"]},{image:"/promo2.png",alt:"Summer Grooming Sale",heading:"Summer Glow-Up!",text:"Beat the heat with our Summer Grooming Package — 20% off full spa treatments for dogs and cats all season long!",btnText:"Book Now",services:["pawlor"]},{image:"/promo3.png",alt:"Referral Rewards",heading:"Refer & Reward",text:"Invite a fellow pawrent and you both get ₱500 off your next visit. The more friends, the more savings!",btnText:"Invite Friends",services:["shop","pawtel"]},{image:"/promo4.png",alt:"Pawtel Weekend Stay",heading:"Weekend Paw-cation",text:"Leave your worries behind! Enjoy a free wellness check with every 2-night stay at Pawtel this month.",btnText:"Reserve a Room",services:["pawtel"]}],Np=()=>{if(typeof window>"u")return Ha;try{const e=window.localStorage.getItem(sd);if(!e)return Ha;const t=JSON.parse(e);return Array.isArray(t)&&t.length>0?t:Ha}catch(e){return console.error("Failed to load promotions from localStorage:",e),Ha}},ld=()=>{const[e,t]=B.useState(Np);return B.useEffect(()=>{try{window.localStorage.setItem(sd,JSON.stringify(e))}catch(a){console.error("Failed to save promotions to localStorage:",a)}},[e]),[e,t]},xd="pawsitive-feedbacks",qa=[{name:"Vic Aquino",stars:5,text:"Diet Restrictions were followed, will definitely come back!"},{name:"Sally Tsui",stars:5,text:"Poppy can now do tricks!!! Thank you Pawsitive!"},{name:"Philip Gonzales",stars:5,text:"Always love the vets for taking care of my cats :)"},{name:"Patrick Guzman",stars:4,text:"My pet's essentials are bought here, can vouch!"},{name:"Romeo Jacobo",stars:5,text:"Booking services for my pets were quick and easy"},{name:"Troy Dela Cruz",stars:5,text:"Found my go-to groomers for my doggies !!!"}],Pp=()=>{if(typeof window>"u")return qa;try{const e=window.localStorage.getItem(xd);if(!e)return qa;const t=JSON.parse(e);return Array.isArray(t)&&t.length>0?t:qa}catch(e){return console.error("Failed to load feedbacks from localStorage:",e),qa}},dd=()=>{const[e,t]=B.useState(Pp);return B.useEffect(()=>{try{window.localStorage.setItem(xd,JSON.stringify(e))}catch(a){console.error("Failed to save feedbacks to localStorage:",a)}},[e]),[e,t]},Sp=({isAuthenticated:e,onRequireAuth:t,onRequireSignUp:a,onGoToServices:n})=>{const[o]=dd(),i=[{title:"Pet Hotel",image:"/pethotel.png",desc:"A cozy home away from home with premium boarding and 24/7 staff monitoring.",icon:"hotel"},{title:"Pet Daycare",image:"/petdaycare.png",desc:"A fun, safe, and supervised daytime environment for your pet to play and socialize.",icon:"daycare"},{title:"Pet Grooming",image:"/petgrooming.png",desc:"Professional grooming to keep your pets looking and feeling their best.",icon:"groom"},{title:"Pet Training",image:"/pettraining.png",desc:"Expert trainers using positive reinforcement for lasting good behavior.",icon:"train"},{title:"Vet Consultation",image:"/vetconsultation.png",desc:"Licensed veterinarians providing compassionate, expert medical care.",icon:"vet"},{title:"Pet Essentials",image:"/essentials.png",desc:"High-quality food, toys, and supplies curated for your pet's needs.",icon:"shop"}],s=[{src:"/gallery1.png",alt:"Happy dogs playing"},{src:"/gallery2.png",alt:"Cat grooming session"},{src:"/gallery3.png",alt:"Vet checking a puppy"},{src:"/gallery4.png",alt:"Pet training class"}],x=[{num:"01",title:"Book a Visit",desc:"Schedule online or walk in — we're ready when you are.",icon:"calendar"},{num:"02",title:"Drop Off Your Pet",desc:"Our team greets your furry friend with warmth and care.",icon:"heart"},{num:"03",title:"Enjoy Peace of Mind",desc:"Receive updates and pick up a happy, healthy companion.",icon:"check"}],l=c=>{const _=["#0b3c3f","#c9a96e","#164f52","#d4a843","#2a6b6e","#b08d55"];let A=0;for(let j=0;j<c.length;j++)A=c.charCodeAt(j)+((A<<5)-A);return _[Math.abs(A)%_.length]},d=c=>c.split(" ").map(_=>_[0]).join("").slice(0,2).toUpperCase(),[u]=ld(),[p,f]=B.useState(0),[k,C]=B.useState(!0),[y,w]=B.useState(0),h=[{icon:"heart",title:"A Space that Feels Safe and Familiar",content:"We maintain our facility as a calm and welcoming space for pets to relax, play, and socialize on a steady routine."},{icon:"star",title:"A Lifestyle Destination for Pet Owners",content:"Our vision is to build a holistic and experience-driven place where pawbabies can spend meaningful time with our team and other pets. In the future, Pawsitive plans to expand with new experiences including transport service, wellness upgrades, and a companion lounge for pet owners."},{icon:"user",title:"A Capable Team They Can Rely On",content:"Our entire Pawsitive team cares for each furbaby with patience, attention, and genuine warmth. Whether it's routine care or more specific needs, the staff puts their best foot forward with joy and confidence."},{icon:"leaf",title:'A "Wellbeing First" Philosophy',content:"Everything we do begins with your pet's wellbeing. We follow consistent care and prioritize safety protocols, as well as keep pet owners updated should any concern arise."}],m=[...u,u[0]],g=()=>{f(c=>c>=u.length?c:c+1)};B.useEffect(()=>{const c=setInterval(g,5e3);return()=>clearInterval(c)},[]),B.useEffect(()=>{if(p===u.length){const c=setTimeout(()=>{C(!1),f(0)},500);return()=>clearTimeout(c)}},[p]),B.useEffect(()=>{if(!k){const c=setTimeout(()=>{C(!0)},50);return()=>clearTimeout(c)}},[k]);const E=B.useRef([]);B.useEffect(()=>{const c=new IntersectionObserver(_=>{_.forEach(A=>{A.isIntersecting&&A.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return E.current.forEach(_=>_&&c.observe(_)),()=>c.disconnect()},[]);const v=c=>{c&&!E.current.includes(c)&&E.current.push(c)},b=p%u.length;return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --text-lighter: #888888;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
          --radius-xl: 32px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(-5deg); }
        }

        @keyframes pulse-gold {
          0%, 100% { box-shadow: 0 0 0 0 rgba(201,169,110,0.4); }
          50% { box-shadow: 0 0 0 12px rgba(201,169,110,0); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideInLeft {
          from { opacity: 0; transform: translateX(-40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes slideInRight {
          from { opacity: 0; transform: translateX(40px); }
          to { opacity: 1; transform: translateX(0); }
        }

        @keyframes scaleIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }
        .reveal-delay-4 { transition-delay: 0.4s; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .landing-page {
          min-height: 100vh;
          background-color: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .landing-hero {
          position: relative;
          min-height: 92vh;
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 40%, var(--teal-light) 100%);
          color: var(--white);
          overflow: hidden;
          padding: 6rem 2rem 4rem;
        }

        .landing-hero__bg-decorations {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .hero-blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.15;
        }

        .hero-blob--1 {
          width: 500px; height: 500px;
          background: var(--gold);
          top: -10%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .hero-blob--2 {
          width: 400px; height: 400px;
          background: var(--white);
          bottom: -10%; left: -10%;
          animation: floatSlow 10s ease-in-out infinite;
        }

        .hero-paw {
          position: absolute;
          opacity: 0.08;
          color: var(--white);
          animation: float 6s ease-in-out infinite;
        }

        .hero-paw--1 { top: 15%; left: 8%; font-size: 3rem; animation-delay: 0s; }
        .hero-paw--2 { top: 60%; left: 15%; font-size: 2.2rem; animation-delay: 1.5s; }
        .hero-paw--3 { top: 25%; right: 12%; font-size: 2.5rem; animation-delay: 3s; }
        .hero-paw--4 { bottom: 20%; right: 20%; font-size: 3.5rem; animation-delay: 2s; }

        .landing-hero__container {
          max-width: 1200px;
          margin: 0 auto;
          width: 100%;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        .landing-hero__content {
          animation: slideInLeft 0.8s ease-out;
        }

        .landing-hero__badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .landing-hero__title {
          font-size: 3.8rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .landing-hero__title span {
          color: var(--gold);
          position: relative;
        }

        .landing-hero__tagline {
          font-size: 1.35rem;
          font-weight: 400;
          color: rgba(255,255,255,0.85);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .landing-hero__subheading {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.7);
          line-height: 1.7;
          margin-bottom: 2.5rem;
          max-width: 480px;
        }

        .landing-hero__btn-group {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .landing-hero__btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 1rem 2.5rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .landing-hero__btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(201, 169, 110, 0.4);
          background: var(--gold-light);
        }

        .landing-hero__btn--outline {
          background: transparent;
          color: var(--white);
          border: 2px solid rgba(255,255,255,0.25);
        }

        .landing-hero__btn--outline:hover {
          background: rgba(255,255,255,0.1);
          border-color: rgba(255,255,255,0.4);
          box-shadow: none;
        }

        .landing-hero__visual {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: scaleIn 0.9s ease-out 0.2s both;
        }

        .hero-image-ring {
          width: 420px;
          height: 420px;
          border-radius: 50%;
          background: linear-gradient(135deg, rgba(201,169,110,0.2), rgba(201,169,110,0.05));
          border: 2px solid rgba(201,169,110,0.15);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .hero-image-ring img {
          width: 340px;
          height: 340px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid rgba(255,255,255,0.1);
          box-shadow: var(--shadow-lg);
        }

        .hero-float-card {
          position: absolute;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(10px);
          border-radius: var(--radius-md);
          padding: 0.75rem 1rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          box-shadow: var(--shadow-md);
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--teal);
          animation: float 5s ease-in-out infinite;
        }

        .hero-float-card--1 {
          top: 10%; right: -10px;
          animation-delay: 0s;
        }

        .hero-float-card--2 {
          bottom: 15%; left: -20px;
          animation-delay: 2s;
        }

        .hero-scroll {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: rgba(255,255,255,0.5);
          font-size: 0.8rem;
          animation: fadeInUp 1s ease-out 1s both;
        }

        .hero-scroll__dot {
          width: 24px;
          height: 36px;
          border: 2px solid rgba(255,255,255,0.3);
          border-radius: 12px;
          position: relative;
        }

        .hero-scroll__dot::after {
          content: '';
          position: absolute;
          top: 6px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 8px;
          background: rgba(255,255,255,0.6);
          border-radius: 2px;
          animation: scrollBounce 2s infinite;
        }

        @keyframes scrollBounce {
          0%, 100% { top: 6px; opacity: 1; }
          50% { top: 16px; opacity: 0.3; }
        }

        /* ========== TRUST BAR ========== */
        .trust-bar {
          background: var(--white);
          padding: 2.5rem 2rem;
          position: relative;
          z-index: 2;
          box-shadow: var(--shadow-sm);
        }

        .trust-bar__container {
          max-width: 1000px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          text-align: center;
        }

        .trust-bar__item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
        }

        .trust-bar__number {
          font-size: 2rem;
          font-weight: 800;
          color: var(--teal);
          line-height: 1;
        }

        .trust-bar__number span {
          color: var(--gold);
        }

        .trust-bar__label {
          font-size: 0.9rem;
          color: var(--text-light);
          font-weight: 500;
        }

        /* ========== PROMOTIONS ========== */
        .landing-promo {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2rem;
        }

        .section-label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--gold);
          font-size: 0.85rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 0.75rem;
        }

        .section-label::before {
          content: '';
          width: 24px;
          height: 2px;
          background: var(--gold);
        }

        .section-header {
          margin-bottom: 2.5rem;
        }

        .section-header__title {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 0.5rem;
          line-height: 1.2;
        }

        .section-header__subtitle {
          font-size: 1.05rem;
          color: var(--text-light);
          max-width: 500px;
          line-height: 1.6;
        }

        .landing-promo__slider {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          border-radius: var(--radius-xl);
          overflow: hidden;
          color: var(--white);
          position: relative;
          min-height: 340px;
          box-shadow: var(--shadow-lg);
        }

        .landing-promo__track {
          display: flex;
          transition: transform 0.5s ease;
          height: 100%;
        }

        .landing-promo__slide {
          min-width: 100%;
          width: 100%;
          flex-shrink: 0;
          display: flex;
          align-items: center;
        }

        .landing-promo__dots {
          position: absolute;
          bottom: 1.25rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 0.5rem;
          z-index: 2;
        }

        .landing-promo__dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          border: none;
          background: rgba(255,255,255,0.3);
          cursor: pointer;
          transition: all 0.3s;
        }

        .landing-promo__dot--active {
          background: var(--gold);
          width: 28px;
          border-radius: 5px;
        }

        .landing-promo__dot:hover {
          background: rgba(255,255,255,0.6);
        }

        .landing-promo__image-wrap {
          flex: 0 0 42%;
          max-width: 440px;
          min-height: 340px;
          background: var(--teal);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .landing-promo__image-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to right, transparent 60%, rgba(11,60,63,0.5) 100%);
        }

        .landing-promo__image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .landing-promo__content {
          flex: 1;
          padding: 2.5rem 3rem;
        }

        .landing-promo__heading {
          font-size: 1.7rem;
          font-weight: 800;
          text-transform: uppercase;
          margin-bottom: 1rem;
          letter-spacing: 0.5px;
        }

        .landing-promo__text {
          font-size: 1.05rem;
          line-height: 1.7;
          color: rgba(255,255,255,0.85);
          margin-bottom: 1.75rem;
        }

        .landing-promo__text strong {
          color: var(--gold);
          font-weight: 600;
        }

        .landing-promo__btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.75rem 2rem;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
        }

        .landing-promo__btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201,169,110,0.35);
        }

        .landing-promo__arrow {
          position: absolute;
          right: 1.5rem;
          top: 50%;
          transform: translateY(-50%);
          width: 48px;
          height: 48px;
          background: rgba(255,255,255,0.1);
          border: 2px solid rgba(255,255,255,0.25);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--white);
          cursor: pointer;
          transition: all 0.3s;
          z-index: 3;
        }

        .landing-promo__arrow:hover {
          background: var(--gold);
          border-color: var(--gold);
          color: var(--teal-dark);
        }

        /* ========== ABOUT SECTIONS ========== */
        .landing-about {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2rem;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5rem;
          align-items: center;
        }

        .landing-about__image-wrap {
          border-radius: var(--radius-xl);
          overflow: hidden;
          box-shadow: var(--shadow-lg);
          position: relative;
          background: linear-gradient(135deg, #e8e8e8, #ddd);
        }

        .landing-about__image-wrap::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: var(--radius-xl);
          border: 2px solid var(--gold);
          transform: translate(16px, 16px);
          z-index: -1;
          opacity: 0.4;
        }

        .landing-about__image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          min-height: 380px;
        }

        .landing-about__content {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .landing-about__title {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--teal);
          line-height: 1.25;
        }

        .landing-about__title span {
          color: var(--gold);
        }

        .landing-about__text {
          font-size: 1.05rem;
          color: var(--text-light);
          line-height: 1.8;
        }

        .landing-about__text strong {
          color: var(--teal);
          font-weight: 600;
        }

        .landing-about__features {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin-top: 0.5rem;
        }

        .about-feature {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.95rem;
          color: var(--text);
          font-weight: 500;
        }

        .about-feature__icon {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          background: rgba(201,169,110,0.12);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .landing-about__btn {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: 999px;
          padding: 0.85rem 2rem;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          margin-top: 0.5rem;
          width: fit-content;
        }

        .landing-about__btn:hover {
          background: var(--teal-light);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        /* ========== SERVICES ========== */
        .landing-services {
          background: var(--white);
          padding: 5rem 2rem;
          position: relative;
        }

        .landing-services__container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        .service-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(0,0,0,0.04);
          position: relative;
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.2);
        }

        .service-card__badge {
          position: absolute;
          top: 1rem;
          left: 1rem;
          width: 40px;
          height: 40px;
          background: var(--white);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
          z-index: 2;
        }

        .service-card__image-wrap {
          width: 100%;
          aspect-ratio: 4 / 3;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .service-card__image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          padding: 0.75rem;
        }

        .service-card:hover .service-card__image {
          transform: scale(1.08);
        }

        .service-card__body {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .service-card__title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .service-card__text {
          font-size: 0.92rem;
          color: var(--text-light);
          line-height: 1.6;
          flex: 1;
          margin-bottom: 1rem;
        }

        .service-card__footer {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--gold);
          margin-top: auto;
        }

        .service-card__footer svg {
          transition: transform 0.3s;
        }

        .service-card:hover .service-card__footer svg {
          transform: translateX(5px);
        }

        /* ========== WHY CHOOSE US ========== */
        .landing-choose {
          background: var(--teal);
          padding: 5rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .landing-choose::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -20%;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .landing-choose__container {
          max-width: 900px;
          margin: 0 auto;
          position: relative;
          z-index: 1;
        }

        .landing-choose__title {
          font-size: 2.2rem;
          font-weight: 800;
          color: var(--gold);
          margin-bottom: 3rem;
          text-align: center;
        }

        .landing-choose__list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .landing-choose__item {
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s;
        }

        .landing-choose__item:hover {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.18);
        }

        .landing-choose__item--open {
          background: rgba(255,255,255,0.06);
          border-color: rgba(255,255,255,0.18);
        }

        .landing-choose__header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
        }

        .landing-choose__icon {
          width: 42px;
          height: 42px;
          border-radius: 12px;
          background: rgba(255,255,255,0.08);
          border: 1px solid rgba(255,255,255,0.12);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }

        .landing-choose__heading {
          flex: 1;
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--white);
        }

        .landing-choose__arrow {
          color: rgba(255,255,255,0.5);
          flex-shrink: 0;
          transition: transform 0.3s;
        }

        .landing-choose__item--open .landing-choose__arrow {
          transform: rotate(180deg);
          color: var(--gold);
        }

        .landing-choose__body {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.4s ease, padding 0.4s ease;
          padding: 0 1.5rem;
        }

        .landing-choose__item--open .landing-choose__body {
          max-height: none;
          padding: 0 1.5rem 1.5rem 4.5rem;
        }

        .landing-choose__text {
          font-size: 0.95rem;
          color: rgba(255,255,255,0.75);
          line-height: 1.7;
        }

        .landing-choose__text strong {
          color: var(--white);
          font-weight: 600;
        }

        /* ========== HOW IT WORKS ========== */
        .landing-steps {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2rem;
        }

        .steps-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
          margin-top: 2.5rem;
        }

        .step-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem 2rem;
          text-align: center;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s;
          position: relative;
        }

        .step-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
        }

        .step-card__num {
          font-size: 3.5rem;
          font-weight: 800;
          color: rgba(201,169,110,0.15);
          line-height: 1;
          margin-bottom: 1rem;
        }

        .step-card__icon {
          width: 56px;
          height: 56px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 1.25rem;
          box-shadow: var(--shadow-md);
        }

        .step-card__title {
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .step-card__desc {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        .step-connector {
          position: absolute;
          top: 50%;
          right: -2rem;
          transform: translateY(-50%);
          width: 2rem;
          height: 2px;
          background: linear-gradient(90deg, var(--gold), transparent);
          display: none;
        }

        /* ========== GALLERY ========== */
        .landing-gallery {
          background: var(--white);
          padding: 5rem 2rem;
        }

        .landing-gallery__container {
          max-width: 1200px;
          margin: 0 auto;
        }

        .gallery-masonry {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          grid-template-rows: clamp(160px, 25vw, 280px) clamp(120px, 18vw, 200px);
          gap: 1rem;
          margin-top: 2.5rem;
        }

        .gallery-item {
          border-radius: var(--radius-md);
          overflow: hidden;
          position: relative;
          background: linear-gradient(135deg, #e0e0e0, #d0d0d0);
          cursor: pointer;
        }

        .gallery-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s;
        }

        .gallery-item:hover img {
          transform: scale(1.08);
        }

        .gallery-item::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(11,60,63,0.5), transparent 60%);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .gallery-item:hover::after {
          opacity: 1;
        }

        .gallery-item__label {
          position: absolute;
          bottom: 1rem;
          left: 1rem;
          color: var(--white);
          font-weight: 600;
          font-size: 0.9rem;
          z-index: 2;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s;
        }

        .gallery-item:hover .gallery-item__label {
          opacity: 1;
          transform: translateY(0);
        }

        .gallery-item--large {
          grid-column: span 2;
          grid-row: span 2;
        }

        /* ========== FEEDBACK ========== */
        .landing-feedback {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2rem;
        }

        .feedback-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-top: 2.5rem;
        }

        .feedback-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s;
          position: relative;
        }

        .feedback-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-lg);
        }

        .feedback-card__quote {
          position: absolute;
          top: 1rem;
          right: 1.25rem;
          font-size: 3rem;
          color: rgba(201,169,110,0.12);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1;
        }

        .feedback-card__header {
          display: flex;
          align-items: center;
          gap: 0.875rem;
        }

        .feedback-card__avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--white);
          flex-shrink: 0;
          letter-spacing: 0.5px;
        }

        .feedback-card__info {
          display: flex;
          flex-direction: column;
        }

        .feedback-card__name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal);
        }

        .feedback-card__stars {
          display: flex;
          gap: 3px;
        }

        .feedback-card__star {
          width: 14px;
          height: 14px;
          color: var(--gold);
        }

        .feedback-card__text {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.65;
          font-style: italic;
        }

        /* ========== MAPS ========== */
        .landing-maps {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          padding: 4rem 2rem 0;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .landing-maps::before {
          content: '';
          position: absolute;
          top: -30%;
          left: -10%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(201,169,110,0.08) 0%, transparent 70%);
          pointer-events: none;
        }

        .landing-maps__title {
          font-size: 2rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 2rem;
          position: relative;
          z-index: 1;
        }

        .landing-maps__frame {
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          height: 420px;
          border: none;
          display: block;
          border-radius: var(--radius-lg) var(--radius-lg) 0 0;
          box-shadow: var(--shadow-lg);
          filter: saturate(1.1);
        }

        .landing-maps__link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 1.25rem;
          color: rgba(255,255,255,0.8);
          font-size: 0.9rem;
          font-weight: 500;
          text-decoration: none;
          transition: color 0.2s;
          position: relative;
          z-index: 1;
        }

        .landing-maps__link:hover {
          color: var(--gold);
        }

        @media (max-width: 768px) {
          .landing-maps {
            padding: 3rem 1rem 0;
          }

          .landing-maps__title {
            font-size: 1.6rem;
          }

          .landing-maps__frame {
            height: 300px;
            border-radius: var(--radius-md) var(--radius-md) 0 0;
          }
        }

        /* ========== CTA ========== */
        .landing-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          text-align: center;
          padding: 5rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .landing-cta::before {
          content: '';
          position: absolute;
          top: -30%;
          left: -10%;
          width: 500px;
          height: 500px;
          background: radial-gradient(circle, rgba(201,169,110,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .landing-cta::after {
          content: '';
          position: absolute;
          bottom: -30%;
          right: -10%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(255,255,255,0.05) 0%, transparent 70%);
          pointer-events: none;
        }

        .landing-cta__content {
          position: relative;
          z-index: 1;
          max-width: 600px;
          margin: 0 auto;
        }

        .landing-cta__title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 1rem;
          line-height: 1.2;
        }

        .landing-cta__text {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 2rem;
          line-height: 1.6;
        }

        .landing-cta__btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 1rem 2.75rem;
          font-size: 1.05rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .landing-cta__btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(201, 169, 110, 0.4);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 1100px) {
          .landing-hero__container {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 3rem;
          }

          .landing-hero__content {
            order: 1;
          }

          .landing-hero__visual {
            order: 2;
          }

          .landing-hero__subheading {
            margin-left: auto;
            margin-right: auto;
          }

          .landing-hero__btn-group {
            justify-content: center;
          }

          .hero-image-ring {
            width: 320px;
            height: 320px;
          }

          .hero-image-ring img {
            width: 260px;
            height: 260px;
          }

          .hero-float-card {
            display: none;
          }

          .trust-bar__container {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }

          .landing-about {
            grid-template-columns: 1fr;
            gap: 3rem;
          }

          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .steps-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .feedback-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .gallery-masonry {
            grid-template-columns: repeat(2, 1fr);
            grid-template-rows: 200px 200px;
          }

          .gallery-item--large {
            grid-column: span 2;
            grid-row: span 1;
          }
        }

        @media (max-width: 900px) {
          .landing-promo__slide {
            flex-direction: column;
          }

          .landing-promo__image-wrap {
            flex: none;
            width: 100%;
            max-width: none;
            min-height: 240px;
          }

          .landing-promo__image-wrap::after {
            background: linear-gradient(to bottom, transparent 50%, rgba(11,60,63,0.7) 100%);
          }
        }

        @media (max-width: 768px) {
          .landing-hero {
            padding: 5rem 1.5rem 3rem;
            min-height: auto;
          }

          .landing-hero__title {
            font-size: 2.5rem;
          }

          .landing-hero__tagline {
            font-size: 1.1rem;
          }

          .hero-image-ring {
            width: 260px;
            height: 260px;
          }

          .hero-image-ring img {
            width: 210px;
            height: 210px;
          }

          .trust-bar__container {
            grid-template-columns: repeat(2, 1fr);
          }

          .trust-bar {
            padding: 2rem 1.5rem;
          }

          .landing-promo__slide {
            flex-direction: column;
          }

          .landing-promo__image-wrap {
            width: 100%;
            max-width: none;
            min-height: 200px;
          }

          .landing-promo__image-wrap::after {
            background: linear-gradient(to bottom, transparent 50%, rgba(11,60,63,0.7) 100%);
          }

          .landing-promo__arrow {
            top: auto;
            bottom: 1rem;
            right: 1rem;
            transform: none;
          }

          .landing-promo__content {
            padding: 1.5rem 1.75rem;
          }

          .landing-about,
          .landing-services,
          .landing-promo,
          .landing-steps,
          .landing-feedback,
          .landing-gallery {
            padding: 3rem 1.5rem;
          }

          .section-header__title {
            font-size: 1.8rem;
          }

          .services-grid,
          .steps-grid,
          .feedback-grid {
            grid-template-columns: 1fr;
          }

          .landing-choose {
            padding: 3rem 1.5rem;
          }

          .landing-choose__title {
            font-size: 1.7rem;
            margin-bottom: 2rem;
          }

          .landing-choose__header {
            padding: 1rem 1.25rem;
          }

          .landing-choose__heading {
            font-size: 0.95rem;
          }

          .landing-choose__item--open .landing-choose__body {
            max-height: none;
            padding: 0 1.25rem 1.25rem 4rem;
          }

          .gallery-masonry {
            grid-template-columns: 1fr;
            grid-template-rows: repeat(4, 200px);
          }

          .gallery-item--large {
            grid-column: span 1;
          }

          .landing-cta__title {
            font-size: 1.9rem;
          }
        }

        @media (max-width: 480px) {
          .landing-hero__btn-group {
            flex-direction: column;
            align-items: center;
          }

          .landing-hero__btn {
            width: 100%;
            max-width: 280px;
            justify-content: center;
          }

          .trust-bar__container {
            grid-template-columns: 1fr;
            gap: 1.25rem;
          }

          .trust-bar__number {
            font-size: 1.6rem;
          }
        }
      `}),r.jsxs("div",{className:"landing-page",children:[r.jsxs("section",{className:"landing-hero",children:[r.jsxs("div",{className:"landing-hero__bg-decorations",children:[r.jsx("div",{className:"hero-blob hero-blob--1"}),r.jsx("div",{className:"hero-blob hero-blob--2"}),r.jsx("span",{className:"hero-paw hero-paw--1",children:r.jsx(Nr,{size:24})}),r.jsx("span",{className:"hero-paw hero-paw--2",children:r.jsx(Nr,{size:24})}),r.jsx("span",{className:"hero-paw hero-paw--3",children:r.jsx(Nr,{size:24})}),r.jsx("span",{className:"hero-paw hero-paw--4",children:r.jsx(Nr,{size:24})})]}),r.jsxs("div",{className:"landing-hero__container",children:[r.jsxs("div",{className:"landing-hero__content",children:[r.jsxs("div",{className:"landing-hero__badge",children:[r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"currentColor",children:r.jsx("path",{d:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"})}),"Trusted by 500+ Pawrents in Makati"]}),r.jsxs("h1",{className:"landing-hero__title",children:["Where Pets are ",r.jsx("span",{children:"Treasured"})," Like Family"]}),r.jsx("p",{className:"landing-hero__tagline",children:"All-in-one pet care in Makati City"}),r.jsx("p",{className:"landing-hero__subheading",children:"Grooming, daycare, hotel stays, training, vet consultations, and premium essentials — everything your furry family deserves under one roof."}),r.jsxs("div",{className:"landing-hero__btn-group",children:[r.jsxs("button",{className:"landing-hero__btn",onClick:n,children:["Explore Services",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]}),r.jsx("button",{className:"landing-hero__btn landing-hero__btn--outline","data-require-auth":"true",children:"Book a Visit"})]})]}),r.jsxs("div",{className:"landing-hero__visual",children:[r.jsx("div",{className:"hero-image-ring",children:r.jsx("img",{src:"/logo.png",alt:"Happy pet",onError:c=>{c.target.style.display="none"}})}),r.jsxs("div",{className:"hero-float-card hero-float-card--1",children:[r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"#c9a96e"},children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),"4.9 Rating"]}),r.jsxs("div",{className:"hero-float-card hero-float-card--2",children:[r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"#c9a96e"},children:r.jsx("polyline",{points:"20 6 9 17 4 12"})}),"Verified Care"]})]})]}),r.jsxs("div",{className:"hero-scroll",children:[r.jsx("div",{className:"hero-scroll__dot"}),r.jsx("span",{children:"Scroll to explore"})]})]}),r.jsx("div",{className:"trust-bar",children:r.jsxs("div",{className:"trust-bar__container",children:[r.jsxs("div",{className:"trust-bar__item",children:[r.jsxs("div",{className:"trust-bar__number",children:["500",r.jsx("span",{children:"+"})]}),r.jsx("div",{className:"trust-bar__label",children:"Happy Pets"})]}),r.jsxs("div",{className:"trust-bar__item",children:[r.jsx("div",{className:"trust-bar__number",children:"5"}),r.jsx("div",{className:"trust-bar__label",children:"Expert Services"})]}),r.jsxs("div",{className:"trust-bar__item",children:[r.jsx("div",{className:"trust-bar__number",children:"4.9"}),r.jsx("div",{className:"trust-bar__label",children:"Average Rating"})]}),r.jsxs("div",{className:"trust-bar__item",children:[r.jsxs("div",{className:"trust-bar__number",children:["24",r.jsx("span",{children:"/7"})]}),r.jsx("div",{className:"trust-bar__label",children:"Care Available"})]})]})}),r.jsxs("section",{className:"landing-promo",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("div",{className:"section-label",children:"Special Offers"}),r.jsx("h2",{className:"section-header__title",children:"Latest Promotions"}),r.jsx("p",{className:"section-header__subtitle",children:"Exclusive deals and events for our beloved pawrents."})]}),r.jsxs("div",{className:"landing-promo__slider",children:[r.jsx("div",{className:"landing-promo__track",style:{transform:`translateX(-${p*100}%)`,transition:k?"transform 0.5s ease":"none"},children:m.map((c,_)=>r.jsxs("div",{className:"landing-promo__slide",children:[r.jsx("div",{className:"landing-promo__image-wrap",children:r.jsx("img",{src:c.image,alt:c.alt,className:"landing-promo__image",onError:A=>{A.target.style.display="none"}})}),r.jsxs("div",{className:"landing-promo__content",children:[r.jsx("h3",{className:"landing-promo__heading",children:c.heading}),r.jsx("p",{className:"landing-promo__text",children:c.text}),r.jsxs("button",{className:"landing-promo__btn",onClick:n,children:[c.btnText,r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]},_))}),r.jsx("button",{className:"landing-promo__arrow",onClick:g,"aria-label":"Next promotion",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})}),r.jsx("div",{className:"landing-promo__dots",children:u.map((c,_)=>r.jsx("button",{className:`landing-promo__dot ${_===b?"landing-promo__dot--active":""}`,onClick:()=>f(_),"aria-label":`Go to promotion ${_+1}`},_))})]})]}),r.jsxs("section",{className:"landing-about",ref:v,children:[r.jsx("div",{className:"landing-about__image-wrap",children:r.jsx("img",{src:"/comfort-cat.png",alt:"Cat in Pawsitive condo",className:"landing-about__image",onError:c=>{c.target.style.display="none"}})}),r.jsxs("div",{className:"landing-about__content",children:[r.jsx("div",{className:"section-label",children:"About Us"}),r.jsxs("h2",{className:"landing-about__title",children:["At Pawsitive, ",r.jsx("span",{children:"comfort"})," comes first."]}),r.jsxs("p",{className:"landing-about__text",children:["It's a ",r.jsx("strong",{children:"safe and welcoming place"})," where pawbabies can stay, play, and receive professional care. From our boutique Pet Hotel (Pawtel) and active Daycare (Pawtect) to expert Grooming, Hands-on Training, and essential Pet Supplies."]}),r.jsxs("p",{className:"landing-about__text",children:["They're looked after in a way that ",r.jsx("strong",{children:"feels like home"}),", even when you're away."]}),r.jsxs("div",{className:"landing-about__features",children:[r.jsxs("div",{className:"about-feature",children:[r.jsx("span",{className:"about-feature__icon",children:r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})})}),"Licensed & insured facility"]}),r.jsxs("div",{className:"about-feature",children:[r.jsx("span",{className:"about-feature__icon",children:r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})})}),"Experienced veterinary staff"]}),r.jsxs("div",{className:"about-feature",children:[r.jsx("span",{className:"about-feature__icon",children:r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})})}),"Daily photo & video updates"]})]}),r.jsxs("button",{className:"landing-about__btn",onClick:n,children:["View All Services",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]}),r.jsxs("section",{className:"landing-about",ref:v,children:[r.jsxs("div",{className:"landing-about__content",children:[r.jsx("div",{className:"section-label",children:"Our Promise"}),r.jsxs("h2",{className:"landing-about__title",children:["Our ",r.jsx("span",{children:"Esteemed"})," Guests"]}),r.jsxs("p",{className:"landing-about__text",children:["Every pet who walks through our doors is a ",r.jsx("strong",{children:"beloved companion"})," that deserves the same ",r.jsx("strong",{children:"comfort, attention, and care"})," as a family member would."]}),r.jsxs("p",{className:"landing-about__text",children:["Have your furbaby stay, play, learn, and relax in a space that feels just right — ",r.jsx("strong",{children:"so you can have peace of mind, too."})]}),r.jsxs("button",{className:"landing-about__btn",onClick:n,children:["Meet the Team",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]}),r.jsx("div",{className:"landing-about__image-wrap",children:r.jsx("img",{src:"/esteemed-guest.png",alt:"Happy pet at Pawsitive",className:"landing-about__image",onError:c=>{c.target.style.display="none"}})})]}),r.jsx("section",{className:"landing-services",children:r.jsxs("div",{className:"landing-services__container",children:[r.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[r.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"What We Offer"}),r.jsx("h2",{className:"section-header__title",children:"Our Services"}),r.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Everything your furry friend needs under one roof — from grooming to vet care."})]}),r.jsx("div",{className:"services-grid",children:i.map((c,_)=>r.jsxs("div",{className:"service-card reveal",ref:v,onClick:n,style:{cursor:"pointer"},children:[r.jsx("div",{className:"service-card__badge",children:r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"var(--gold)"},children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})}),r.jsx("div",{className:"service-card__image-wrap",children:r.jsx("img",{src:c.image,alt:c.title,className:"service-card__image",onError:A=>{A.target.style.display="none"}})}),r.jsxs("div",{className:"service-card__body",children:[r.jsx("h4",{className:"service-card__title",children:c.title}),r.jsx("p",{className:"service-card__text",children:c.desc}),r.jsxs("div",{className:"service-card__footer",children:[r.jsx("span",{children:"Learn more"}),r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]},_))})]})}),r.jsx("section",{className:"landing-choose",children:r.jsxs("div",{className:"landing-choose__container",children:[r.jsx("h2",{className:"landing-choose__title",children:"Why Pet Owners Choose Us"}),r.jsx("div",{className:"landing-choose__list",children:h.map((c,_)=>r.jsxs("div",{className:`landing-choose__item ${y===_?"landing-choose__item--open":""}`,onClick:()=>w(y===_?-1:_),children:[r.jsxs("div",{className:"landing-choose__header",children:[r.jsxs("span",{className:"landing-choose__icon",children:[c.icon==="heart"&&r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),c.icon==="star"&&r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})}),c.icon==="user"&&r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),c.icon==="leaf"&&r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M12 22c4.97 0 9-3.58 9-8 0-2.55-1.23-4.82-3.15-6.33A6.73 6.73 0 0 0 15 2a6.6 6.6 0 0 0-3 3.24A6.6 6.6 0 0 0 9 2a6.73 6.73 0 0 0-2.85 5.67C4.23 9.18 3 11.45 3 14c0 4.42 4.03 8 9 8z"})})]}),r.jsx("span",{className:"landing-choose__heading",children:c.title}),r.jsx("svg",{className:"landing-choose__arrow",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"6 9 12 15 18 9"})})]}),r.jsx("div",{className:"landing-choose__body",children:r.jsx("p",{className:"landing-choose__text",children:c.content})})]},_))})]})}),r.jsxs("section",{className:"landing-steps",children:[r.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[r.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"Simple Process"}),r.jsx("h2",{className:"section-header__title",children:"How It Works"}),r.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Three easy steps to give your pet the care they deserve."})]}),r.jsx("div",{className:"steps-grid",children:x.map((c,_)=>r.jsxs("div",{className:"step-card reveal",ref:v,children:[r.jsx("div",{className:"step-card__num",children:c.num}),r.jsxs("div",{className:"step-card__icon",children:[c.icon==="calendar"&&r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),r.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),r.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),r.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),c.icon==="heart"&&r.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),c.icon==="check"&&r.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})})]}),r.jsx("h4",{className:"step-card__title",children:c.title}),r.jsx("p",{className:"step-card__desc",children:c.desc})]},_))})]}),r.jsx("section",{className:"landing-gallery",children:r.jsxs("div",{className:"landing-gallery__container",children:[r.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[r.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"Moments"}),r.jsx("h2",{className:"section-header__title",children:"Pawsitive's Gallery"}),r.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Snapshots of joy, care, and tail-wagging moments at our facility."})]}),r.jsxs("div",{className:"gallery-masonry",children:[r.jsxs("div",{className:"gallery-item gallery-item--large",children:[r.jsx("img",{src:s[0].src,alt:s[0].alt,onError:c=>{c.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),r.jsx("span",{className:"gallery-item__label",children:s[0].alt})]}),r.jsxs("div",{className:"gallery-item",children:[r.jsx("img",{src:s[1].src,alt:s[1].alt,onError:c=>{c.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),r.jsx("span",{className:"gallery-item__label",children:s[1].alt})]}),r.jsxs("div",{className:"gallery-item",children:[r.jsx("img",{src:s[2].src,alt:s[2].alt,onError:c=>{c.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),r.jsx("span",{className:"gallery-item__label",children:s[2].alt})]}),r.jsxs("div",{className:"gallery-item",children:[r.jsx("img",{src:s[3].src,alt:s[3].alt,onError:c=>{c.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),r.jsx("span",{className:"gallery-item__label",children:s[3].alt})]})]})]})}),r.jsxs("section",{className:"landing-feedback",children:[r.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[r.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"Testimonials"}),r.jsx("h2",{className:"section-header__title",children:"What Pawrents Say"}),r.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Real stories from real pet owners who trust Pawsitive."})]}),r.jsx("div",{className:"feedback-grid",children:o.map((c,_)=>r.jsxs("div",{className:"feedback-card reveal",ref:v,children:[r.jsx("span",{className:"feedback-card__quote",children:'"'}),r.jsxs("div",{className:"feedback-card__header",children:[r.jsx("div",{className:"feedback-card__avatar",style:{backgroundColor:l(c.name)},children:d(c.name)}),r.jsxs("div",{className:"feedback-card__info",children:[r.jsx("span",{className:"feedback-card__name",children:c.name}),r.jsx("div",{className:"feedback-card__stars",children:Array.from({length:5}).map((A,j)=>r.jsx("svg",{className:"feedback-card__star",viewBox:"0 0 24 24",fill:j<c.stars?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",children:r.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})},j))})]})]}),r.jsx("p",{className:"feedback-card__text",children:c.text})]},_))})]}),r.jsxs("section",{className:"landing-maps",children:[r.jsx("h2",{className:"landing-maps__title",children:"Check us in Google Maps"}),r.jsx("iframe",{className:"landing-maps__frame",src:"https://maps.google.com/maps?q=Pawsitive+Makati+City&t=k&z=17&ie=UTF8&iwloc=&output=embed",title:"Pawsitive Makati City Location",allowFullScreen:!0,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),r.jsxs("a",{className:"landing-maps__link",href:"https://maps.app.goo.gl/v4FNhWtxSbP2wMyy5",target:"_blank",rel:"noopener noreferrer",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),r.jsx("polyline",{points:"15 3 21 3 21 9"}),r.jsx("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),"Open in Google Maps"]})]}),!e&&r.jsx("section",{className:"landing-cta",children:r.jsxs("div",{className:"landing-cta__content",children:[r.jsx("h2",{className:"landing-cta__title",children:"Ready to get started?"}),r.jsx("p",{className:"landing-cta__text",children:"Join hundreds of happy pawrents who trust Pawsitive with their beloved companions. Your pet's happiness is just a click away."}),r.jsxs("button",{className:"landing-cta__btn",onClick:a,children:["Create an Account",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})})]})]})},zp=({onSwitchToLanding:e,onGoToService:t,isAuthenticated:a,onBookService:n})=>{const o=[{key:"pawlor",title:"Pawlor",desc:"Pet Grooming",longDesc:"Professional grooming services including baths, haircuts, nail trimming, and ear cleaning to keep your pets looking and feeling their best.",icon:"groom",img:"/petgrooming.png",features:["Full Spa Treatment","Breed-Specific Styling","Nail & Ear Care"]},{key:"pawtel",title:"Pawtel",desc:"Pet Hotel",longDesc:"A cozy home away from home with premium boarding suites, supervised play areas, and 24/7 staff monitoring for your peace of mind.",icon:"hotel",img:"/pethotel.png",features:["Private Suites","Supervised Playtime","24/7 Monitoring"]},{key:"daycare",title:"Pawtect",desc:"Pet Daycare",longDesc:"A fun, safe, and supervised daytime environment where your pet can socialize, play, and relax while you are away.",icon:"daycare",img:"/petdaycare.png",features:["Group Play Sessions","Supervised Socialization","Rest Areas"]},{key:"pawvide",title:"Pawvide",desc:"Pet Essentials",longDesc:"High-quality food, toys, accessories, and supplies carefully curated to meet every pet's unique needs and preferences.",icon:"shop",img:"/essentials.png",features:["Premium Food","Toys & Accessories","Health Supplements"]},{key:"pawcademy",title:"Pawcademy",desc:"Pet Training",longDesc:"Expert trainers using positive reinforcement techniques to teach obedience, socialization, and fun tricks for lasting good behavior.",icon:"train",img:"/pettraining.png",features:["Obedience Training","Socialization","Trick Classes"]},{key:"vet",title:"Vet Consultations",desc:"Consultations & Vaccinations",longDesc:"Licensed veterinarians providing compassionate medical care, routine check-ups, vaccinations, and health consultations.",icon:"vet",img:"/vetconsultation.png",features:["Routine Check-ups","Vaccinations","Health Certificates"]}],i=B.useRef([]);B.useEffect(()=>{const d=new IntersectionObserver(u=>{u.forEach(p=>{p.isIntersecting&&p.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return i.current.forEach(u=>u&&d.observe(u)),()=>d.disconnect()},[]);const s=d=>{d&&!i.current.includes(d)&&i.current.push(d)},x=d=>{d==="pawvide"?t&&t("shop"):d==="daycare"?a&&n?n("daycare"):t&&t("pawtel"):t&&t(d)},l=d=>{switch(d){case"groom":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"6",cy:"6",r:"3"}),r.jsx("circle",{cx:"6",cy:"18",r:"3"}),r.jsx("line",{x1:"20",y1:"4",x2:"8.12",y2:"15.88"}),r.jsx("line",{x1:"14.47",y1:"14.48",x2:"20",y2:"20"}),r.jsx("line",{x1:"8.12",y1:"8.12",x2:"12",y2:"12"})]});case"hotel":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),r.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]});case"daycare":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"5"}),r.jsx("path",{d:"M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42m12.72-12.72 1.42-1.42"})]});case"shop":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"}),r.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),r.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]});case"train":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"10"}),r.jsx("path",{d:"M8 12h8"}),r.jsx("path",{d:"M12 8v8"})]});case"vet":return r.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M22 12h-4l-3 9L9 3l-3 9H2"})});default:return null}};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(3deg); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .services-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .services-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 5rem 2rem 6rem;
          text-align: center;
          overflow: hidden;
        }

        .services-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .services-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .services-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .services-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .services-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .services-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .services-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .services-hero__title span {
          color: var(--gold);
        }

        .services-hero__subtitle {
          font-size: 1.15rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.7;
          max-width: 500px;
          margin: 0 auto;
        }

        /* ========== SERVICES GRID ========== */
        .services-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .services-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        .service-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          border: 1px solid rgba(0,0,0,0.04);
          position: relative;
        }

        .service-card:hover {
          transform: translateY(-8px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.2);
        }

        .service-card__image-wrap {
          width: 100%;
          aspect-ratio: 16 / 10;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .service-card__image-wrap::after {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(11,60,63,0.4), transparent 60%);
          opacity: 0;
          transition: opacity 0.3s;
        }

        .service-card:hover .service-card__image-wrap::after {
          opacity: 1;
        }

        .service-card__image {
          width: 100%;
          height: 100%;
          object-fit: contain;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
          padding: 0.75rem;
        }

        .service-card:hover .service-card__image {
          transform: scale(1.08);
        }

        .service-card__icon-float {
          position: absolute;
          top: 1rem;
          right: 1rem;
          width: 40px;
          height: 40px;
          background: var(--white);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-sm);
          color: var(--gold);
          z-index: 2;
        }

        .service-card__body {
          padding: 1.5rem;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .service-card__title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.35rem;
        }

        .service-card__desc {
          font-size: 0.9rem;
          color: var(--gold);
          font-weight: 600;
          margin-bottom: 0.75rem;
        }

        .service-card__text {
          font-size: 0.92rem;
          color: var(--text-light);
          line-height: 1.6;
          flex: 1;
          margin-bottom: 1rem;
        }

        .service-card__features {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin-bottom: 1.25rem;
        }

        .service-feature {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text);
        }

        .service-feature__dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--gold);
          flex-shrink: 0;
        }

        .service-card__btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: 999px;
          padding: 0.75rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          width: 100%;
        }

        .service-card__btn:hover {
          background: var(--teal-light);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        /* ========== CTA ========== */
        .services-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          text-align: center;
          padding: 4rem 2rem;
          position: relative;
          overflow: hidden;
        }

        .services-cta::before {
          content: '';
          position: absolute;
          top: -30%;
          left: -10%;
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(201,169,110,0.1) 0%, transparent 70%);
          pointer-events: none;
        }

        .services-cta__content {
          position: relative;
          z-index: 1;
          max-width: 600px;
          margin: 0 auto;
        }

        .services-cta__title {
          font-size: 2.2rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .services-cta__text {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 1.75rem;
          line-height: 1.6;
        }

        .services-cta__btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.9rem 2.5rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .services-cta__btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 12px 30px rgba(201, 169, 110, 0.4);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 1100px) {
          .services-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .services-hero {
            padding: 4rem 1.5rem 5rem;
          }

          .services-hero__title {
            font-size: 2.4rem;
          }

          .services-content {
            padding: 3rem 1.5rem;
          }

          .services-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .services-cta {
            padding: 3rem 1.5rem;
          }

          .services-cta__title {
            font-size: 1.8rem;
          }
        }
      `}),r.jsxs("div",{className:"services-page",children:[r.jsxs("section",{className:"services-hero",children:[r.jsxs("div",{className:"services-hero__bg",children:[r.jsx("div",{className:"services-hero__blob services-hero__blob--1"}),r.jsx("div",{className:"services-hero__blob services-hero__blob--2"})]}),r.jsxs("div",{className:"services-hero__content",children:[r.jsxs("div",{className:"services-hero__label",children:[r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"currentColor",children:r.jsx("path",{d:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"})}),"Premium Pet Care"]}),r.jsxs("h1",{className:"services-hero__title",children:["Our ",r.jsx("span",{children:"Services"})]}),r.jsx("p",{className:"services-hero__subtitle",children:"Everything your furry friend needs under one roof — delivered with expertise, compassion, and genuine love."})]})]}),r.jsx("main",{className:"services-content",children:r.jsx("div",{className:"services-grid",children:o.map((d,u)=>r.jsxs("div",{className:`service-card reveal reveal-delay-${u%3+1}`,ref:s,children:[r.jsxs("div",{className:"service-card__image-wrap",children:[r.jsx("img",{src:d.img,alt:d.title,className:"service-card__image",onError:p=>{p.target.style.display="none"}}),r.jsx("div",{className:"service-card__icon-float",children:l(d.icon)})]}),r.jsxs("div",{className:"service-card__body",children:[r.jsx("h3",{className:"service-card__title",children:d.title}),r.jsx("p",{className:"service-card__desc",children:d.desc}),r.jsx("p",{className:"service-card__text",children:d.longDesc}),r.jsx("div",{className:"service-card__features",children:d.features.map((p,f)=>r.jsxs("div",{className:"service-feature",children:[r.jsx("span",{className:"service-feature__dot"}),p]},f))}),r.jsxs("button",{className:"service-card__btn",onClick:()=>x(d.key),children:[a?"Book Now":"Learn More",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]},d.key))})}),r.jsx("section",{className:"services-cta",children:r.jsxs("div",{className:"services-cta__content",children:[r.jsx("h2",{className:"services-cta__title",children:"Not sure which service?"}),r.jsx("p",{className:"services-cta__text",children:"Our team is happy to help you find the perfect care plan for your beloved companion."}),r.jsxs("button",{className:"services-cta__btn","data-require-auth":"true",children:["Book a Consultation",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})})]})]})},Mp=({onSwitchToServices:e,isAuthenticated:t,onBookGrooming:a})=>{const n=B.useRef([]);B.useEffect(()=>{const i=new IntersectionObserver(s=>{s.forEach(x=>{x.isIntersecting&&x.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(s=>s&&i.observe(s)),()=>i.disconnect()},[]);const o=i=>{i&&!n.current.includes(i)&&n.current.push(i)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .pawlor-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .pawlor-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }

        .pawlor-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .pawlor-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .pawlor-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .pawlor-hero__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .pawlor-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .pawlor-hero__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
        }

        /* ========== CONTENT ========== */
        .pawlor-content {
          max-width: 1000px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .section {
          margin-bottom: 3.5rem;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .section.reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .section__title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.5rem;
          border-left: 4px solid var(--gold);
          padding-left: 1rem;
        }

        .section__text {
          font-size: 1.05rem;
          line-height: 1.8;
          color: var(--text-light);
          margin-bottom: 1.5rem;
        }

        /* ========== FEATURES GRID ========== */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .feature-card {
          background: var(--white);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          box-shadow: var(--shadow-sm);
          border-left: 4px solid var(--gold);
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .feature-card__icon {
          width: 40px;
          height: 40px;
          background: rgba(201,169,110,0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }

        .feature-card__title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .feature-card__desc {
          font-size: 0.9rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        /* ========== PRICING ========== */
        .pricing-table {
          background: var(--white);
          border-radius: var(--radius-md);
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          box-shadow: var(--shadow-md);
          margin-top: 2rem;
        }

        .pricing-table table {
          width: 100%;
          min-width: 480px;
          border-collapse: collapse;
          font-size: 1rem;
        }

        .pricing-table th {
          background: var(--teal);
          color: var(--white);
          padding: 1rem 1.5rem;
          text-align: left;
          font-weight: 700;
        }

        .pricing-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .pricing-table tr:last-child td {
          border-bottom: none;
        }

        .pricing-table tr:nth-child(even) {
          background: rgba(201,169,110,0.05);
        }

        /* ========== CTA ========== */
        .pawlor-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin-top: 3rem;
        }

        .pawlor-cta__title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .pawlor-cta__text {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .button-group {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border: none;
          border-radius: 999px;
          padding: 0.85rem 2rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .btn-primary {
          background: var(--gold);
          color: var(--teal-dark);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-secondary {
          background: var(--white);
          color: var(--teal);
          border: 2px solid var(--white);
        }

        .btn-secondary:hover {
          background: transparent;
          color: var(--white);
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-primary:disabled {
          background: var(--gold);
        }

        .btn-primary:disabled:hover {
          transform: none;
          box-shadow: var(--shadow-sm);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 768px) {
          .pawlor-hero {
            padding: 3rem 1.5rem;
          }

          .pawlor-hero__title {
            font-size: 2.2rem;
          }

          .pawlor-content {
            padding: 2.5rem 1.5rem;
          }

          .section__title {
            font-size: 1.5rem;
          }

          .pricing-table th,
          .pricing-table td {
            padding: 0.75rem;
            font-size: 0.85rem;
          }

          .button-group {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }
        }
      `}),r.jsxs("div",{className:"pawlor-page",children:[r.jsxs("section",{className:"pawlor-hero",children:[r.jsx("div",{className:"pawlor-hero__blob pawlor-hero__blob--1"}),r.jsx("div",{className:"pawlor-hero__blob pawlor-hero__blob--2"}),r.jsxs("div",{className:"pawlor-hero__content",children:[r.jsx("h1",{className:"pawlor-hero__title",children:"Pawlor"}),r.jsx("p",{className:"pawlor-hero__subtitle",children:"Professional Pet Grooming Excellence"})]})]}),r.jsxs("main",{className:"pawlor-content",children:[r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"About Pawlor"}),r.jsx("p",{className:"section__text",children:"At Pawlor, we believe that grooming is more than just a spa treatment—it's an essential part of your pet's overall health and happiness. Our team of certified professional groomers uses only premium, pet-safe products and the latest grooming techniques to ensure your furry friend leaves our salon looking and feeling their absolute best."}),r.jsx("p",{className:"section__text",children:"With years of experience handling pets of all breeds, sizes, and temperaments, we create a calm, stress-free environment where your pets feel safe and cared for. From routine maintenance to breed-specific styling, we're dedicated to maintaining your pet's hygiene and enhancing their natural beauty."})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Our Grooming Services"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(tm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Full Spa Treatment"}),r.jsx("p",{className:"feature-card__desc",children:"Luxurious bath with premium shampoos, deep conditioning, and therapeutic massage"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(P0,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Breed-Specific Styling"}),r.jsx("p",{className:"feature-card__desc",children:"Expert haircuts tailored to your pet's breed standards and your preferences"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(P0,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Nail Care"}),r.jsx("p",{className:"feature-card__desc",children:"Professional nail trimming and filing to maintain healthy paw health"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(ym,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Ear Cleaning"}),r.jsx("p",{className:"feature-card__desc",children:"Gentle ear cleaning and maintenance to prevent infections and issues"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(S0,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Dental Care"}),r.jsx("p",{className:"feature-card__desc",children:"Teeth cleaning and oral hygiene treatments for fresh breath and healthy gums"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(id,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"De-shedding Treatment"}),r.jsx("p",{className:"feature-card__desc",children:"Specialized treatment to reduce shedding and keep coats healthy and vibrant"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Service Pricing"}),r.jsx("div",{className:"pricing-table",children:r.jsxs("table",{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Service"}),r.jsx("th",{children:"Small Pets (Under 10 kg)"}),r.jsx("th",{children:"Medium Pets (10-25 kg)"}),r.jsx("th",{children:"Large Pets (25+ kg)"})]})}),r.jsxs("tbody",{children:[r.jsxs("tr",{children:[r.jsx("td",{children:"Full Spa Treatment"}),r.jsx("td",{children:"₱800"}),r.jsx("td",{children:"₱1,200"}),r.jsx("td",{children:"₱1,500"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Haircut & Styling"}),r.jsx("td",{children:"₱600"}),r.jsx("td",{children:"₱900"}),r.jsx("td",{children:"₱1,200"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Nail Trimming"}),r.jsx("td",{children:"₱200"}),r.jsx("td",{children:"₱250"}),r.jsx("td",{children:"₱300"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Ear Cleaning"}),r.jsx("td",{children:"₱250"}),r.jsx("td",{children:"₱300"}),r.jsx("td",{children:"₱350"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"De-shedding Treatment"}),r.jsx("td",{children:"₱400"}),r.jsx("td",{children:"₱600"}),r.jsx("td",{children:"₱800"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Complete Package (All Services)"}),r.jsx("td",{children:"₱1,400"}),r.jsx("td",{children:"₱2,100"}),r.jsx("td",{children:"₱2,800"})]})]})]})})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Why Choose Pawlor?"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(bs,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Certified Groomers"}),r.jsx("p",{className:"feature-card__desc",children:"Our team consists of certified professional groomers with extensive training"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(zm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Premium Products"}),r.jsx("p",{className:"feature-card__desc",children:"We only use hypoallergenic, pet-safe grooming products"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(S0,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Stress-Free Experience"}),r.jsx("p",{className:"feature-card__desc",children:"Calm environment with gentle handling techniques"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(yi,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Health Conscious"}),r.jsx("p",{className:"feature-card__desc",children:"We monitor your pet's skin and coat health during every session"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"⏰"}),r.jsx("h3",{className:"feature-card__title",children:"Quick Turnaround"}),r.jsx("p",{className:"feature-card__desc",children:"Efficient service without compromising on quality"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Es,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Pet Lovers"}),r.jsx("p",{className:"feature-card__desc",children:"We genuinely care about your pet's wellbeing"})]})]})]}),r.jsxs("div",{className:"pawlor-cta reveal",ref:o,children:[r.jsx("h2",{className:"pawlor-cta__title",children:"Ready to Pamper Your Pet?"}),r.jsx("p",{className:"pawlor-cta__text",children:"Book a grooming session today and let your furry friend experience the Pawlor difference"}),r.jsxs("div",{className:"button-group",children:[r.jsx("button",{className:"btn btn-primary",disabled:!t,onClick:a,children:"Book Grooming Session"}),r.jsx("button",{className:"btn btn-secondary",onClick:e,children:"View All Services"})]})]})]})]})]})},Lp=({onSwitchToServices:e,isAuthenticated:t,onBookService:a})=>{const n=B.useRef([]);B.useEffect(()=>{const i=new IntersectionObserver(s=>{s.forEach(x=>{x.isIntersecting&&x.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(s=>s&&i.observe(s)),()=>i.disconnect()},[]);const o=i=>{i&&!n.current.includes(i)&&n.current.push(i)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .pawtel-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .pawtel-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }

        .pawtel-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .pawtel-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .pawtel-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .pawtel-hero__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .pawtel-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .pawtel-hero__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
        }

        /* ========== CONTENT ========== */
        .pawtel-content {
          max-width: 1000px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .section {
          margin-bottom: 3.5rem;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .section.reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .section__title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.5rem;
          border-left: 4px solid var(--gold);
          padding-left: 1rem;
        }

        .section__text {
          font-size: 1.05rem;
          line-height: 1.8;
          color: var(--text-light);
          margin-bottom: 1.5rem;
        }

        /* ========== FEATURES GRID ========== */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .feature-card {
          background: var(--white);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          box-shadow: var(--shadow-sm);
          border-left: 4px solid var(--gold);
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .feature-card__icon {
          width: 40px;
          height: 40px;
          background: rgba(201,169,110,0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }

        .feature-card__title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .feature-card__desc {
          font-size: 0.9rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        /* ========== PRICING ========== */
        .pricing-table {
          background: var(--white);
          border-radius: var(--radius-md);
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          box-shadow: var(--shadow-md);
          margin-top: 2rem;
        }

        .pricing-table table {
          width: 100%;
          min-width: 480px;
          border-collapse: collapse;
          font-size: 1rem;
        }

        .pricing-table th {
          background: var(--teal);
          color: var(--white);
          padding: 1rem 1.5rem;
          text-align: left;
          font-weight: 700;
        }

        .pricing-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .pricing-table tr:last-child td {
          border-bottom: none;
        }

        .pricing-table tr:nth-child(even) {
          background: rgba(201,169,110,0.05);
        }

        /* ========== CTA ========== */
        .pawtel-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin-top: 3rem;
        }

        .pawtel-cta__title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .pawtel-cta__text {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .button-group {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border: none;
          border-radius: 999px;
          padding: 0.85rem 2rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .btn-primary {
          background: var(--gold);
          color: var(--teal-dark);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-secondary {
          background: var(--white);
          color: var(--teal);
          border: 2px solid var(--white);
        }

        .btn-secondary:hover {
          background: transparent;
          color: var(--white);
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-primary:disabled {
          background: var(--gold);
        }

        .btn-primary:disabled:hover {
          transform: none;
          box-shadow: var(--shadow-sm);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 768px) {
          .pawtel-hero {
            padding: 3rem 1.5rem;
          }

          .pawtel-hero__title {
            font-size: 2.2rem;
          }

          .pawtel-content {
            padding: 2.5rem 1.5rem;
          }

          .section__title {
            font-size: 1.5rem;
          }

          .pricing-table th,
          .pricing-table td {
            padding: 0.75rem;
            font-size: 0.85rem;
          }

          .button-group {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }
        }
      `}),r.jsxs("div",{className:"pawtel-page",children:[r.jsxs("section",{className:"pawtel-hero",children:[r.jsx("div",{className:"pawtel-hero__blob pawtel-hero__blob--1"}),r.jsx("div",{className:"pawtel-hero__blob pawtel-hero__blob--2"}),r.jsxs("div",{className:"pawtel-hero__content",children:[r.jsx("h1",{className:"pawtel-hero__title",children:"Pawtel"}),r.jsx("p",{className:"pawtel-hero__subtitle",children:"Premium Pet Hotel & Daycare"})]})]}),r.jsxs("main",{className:"pawtel-content",children:[r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"About Pawtel"}),r.jsx("p",{className:"section__text",children:"Pawtel is your pet's home away from home. Whether you're traveling, working late, or just need someone to keep your furry friend company, our premium pet hotel and daycare facility provides the perfect solution. With luxurious accommodations, expert staff, and round-the-clock care, your pet will feel like royalty."}),r.jsx("p",{className:"section__text",children:"We understand that leaving your pet can be stressful. That's why we've designed Pawtel to feel like a second home—with comfortable suites, engaging activities, and constant supervision to ensure your pet's safety, happiness, and well-being."})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Our Services"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(nm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Private Suites"}),r.jsx("p",{className:"feature-card__desc",children:"Comfortable, climate-controlled rooms with premium bedding and proper ventilation"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Lm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Supervised Playtime"}),r.jsx("p",{className:"feature-card__desc",children:"Interactive play sessions with trained staff to keep your pet active and happy"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Ap,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"24/7 Monitoring"}),r.jsx("p",{className:"feature-card__desc",children:"Live CCTV cameras and constant staff supervision for peace of mind"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(lm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Meal Services"}),r.jsx("p",{className:"feature-card__desc",children:"Proper nutrition with your pet's own food or our quality pet meals"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(nd,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Medication Administration"}),r.jsx("p",{className:"feature-card__desc",children:"Professional staff trained to administer medications on schedule"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(vm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Pick-up & Drop-off"}),r.jsx("p",{className:"feature-card__desc",children:"Convenient transportation service available upon request"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Premium Amenities"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(fp,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Climate Control"}),r.jsx("p",{className:"feature-card__desc",children:"Temperature and humidity controlled environment year-round"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(bs,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Relaxation Area"}),r.jsx("p",{className:"feature-card__desc",children:"Quiet spaces for pets that need rest and a calm environment"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(wt,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Group Play Area"}),r.jsx("p",{className:"feature-card__desc",children:"Spacious areas for socialization with other friendly pets"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(mp,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Grooming Available"}),r.jsx("p",{className:"feature-card__desc",children:"Optional grooming services during extended stays"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(ep,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Daily Updates"}),r.jsx("p",{className:"feature-card__desc",children:"Photos and updates sent to you throughout the day"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Um,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Emergency Care"}),r.jsx("p",{className:"feature-card__desc",children:"Partnership with local veterinary clinics for immediate care"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Pricing"}),r.jsx("div",{className:"pricing-table",children:r.jsxs("table",{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Service"}),r.jsx("th",{children:"Small Pets"}),r.jsx("th",{children:"Medium Pets"}),r.jsx("th",{children:"Large Pets"})]})}),r.jsxs("tbody",{children:[r.jsxs("tr",{children:[r.jsx("td",{children:"Daycare (per day)"}),r.jsx("td",{children:"₱400"}),r.jsx("td",{children:"₱500"}),r.jsx("td",{children:"₱600"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Overnight Stay"}),r.jsx("td",{children:"₱800"}),r.jsx("td",{children:"₱1,000"}),r.jsx("td",{children:"₱1,200"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Weekend Package (2 nights)"}),r.jsx("td",{children:"₱1,500"}),r.jsx("td",{children:"₱1,800"}),r.jsx("td",{children:"₱2,100"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Weekly Stay (7 nights)"}),r.jsx("td",{children:"₱5,200"}),r.jsx("td",{children:"₱6,500"}),r.jsx("td",{children:"₱7,500"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Grooming Add-on"}),r.jsx("td",{children:"₱400"}),r.jsx("td",{children:"₱600"}),r.jsx("td",{children:"₱800"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Pick-up/Drop-off"}),r.jsx("td",{colspan:"3",children:"₱300 (per trip)"})]})]})]})})]}),r.jsxs("div",{className:"pawtel-cta reveal",ref:o,children:[r.jsx("h2",{className:"pawtel-cta__title",children:"Reserve Your Pet's Stay Today"}),r.jsx("p",{className:"pawtel-cta__text",children:"Give your pet the vacation they deserve while you enjoy peace of mind"}),r.jsxs("div",{className:"button-group",children:[r.jsx("button",{className:"btn btn-primary",disabled:!t,onClick:()=>a("pawtel"),children:"Book a Stay"}),r.jsx("button",{className:"btn btn-secondary",onClick:e,children:"View All Services"})]})]})]})]})]})},Tp=({onSwitchToServices:e,isAuthenticated:t,onBookService:a})=>{const n=B.useRef([]);B.useEffect(()=>{const i=new IntersectionObserver(s=>{s.forEach(x=>{x.isIntersecting&&x.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(s=>s&&i.observe(s)),()=>i.disconnect()},[]);const o=i=>{i&&!n.current.includes(i)&&n.current.push(i)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .pawcademy-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .pawcademy-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }

        .pawcademy-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .pawcademy-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .pawcademy-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .pawcademy-hero__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .pawcademy-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .pawcademy-hero__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
        }

        /* ========== CONTENT ========== */
        .pawcademy-content {
          max-width: 1000px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .section {
          margin-bottom: 3.5rem;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .section.reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .section__title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.5rem;
          border-left: 4px solid var(--gold);
          padding-left: 1rem;
        }

        .section__text {
          font-size: 1.05rem;
          line-height: 1.8;
          color: var(--text-light);
          margin-bottom: 1.5rem;
        }

        /* ========== FEATURES GRID ========== */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .feature-card {
          background: var(--white);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          box-shadow: var(--shadow-sm);
          border-left: 4px solid var(--gold);
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .feature-card__icon {
          width: 40px;
          height: 40px;
          background: rgba(201,169,110,0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }

        .feature-card__title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .feature-card__desc {
          font-size: 0.9rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        /* ========== PRICING ========== */
        .pricing-table {
          background: var(--white);
          border-radius: var(--radius-md);
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          box-shadow: var(--shadow-md);
          margin-top: 2rem;
        }

        .pricing-table table {
          width: 100%;
          min-width: 480px;
          border-collapse: collapse;
          font-size: 1rem;
        }

        .pricing-table th {
          background: var(--teal);
          color: var(--white);
          padding: 1rem 1.5rem;
          text-align: left;
          font-weight: 700;
        }

        .pricing-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .pricing-table tr:last-child td {
          border-bottom: none;
        }

        .pricing-table tr:nth-child(even) {
          background: rgba(201,169,110,0.05);
        }

        /* ========== CTA ========== */
        .pawcademy-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin-top: 3rem;
        }

        .pawcademy-cta__title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .pawcademy-cta__text {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .button-group {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border: none;
          border-radius: 999px;
          padding: 0.85rem 2rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .btn-primary {
          background: var(--gold);
          color: var(--teal-dark);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-secondary {
          background: var(--white);
          color: var(--teal);
          border: 2px solid var(--white);
        }

        .btn-secondary:hover {
          background: transparent;
          color: var(--white);
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-primary:disabled {
          background: var(--gold);
        }

        .btn-primary:disabled:hover {
          transform: none;
          box-shadow: var(--shadow-sm);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 768px) {
          .pawcademy-hero {
            padding: 3rem 1.5rem;
          }

          .pawcademy-hero__title {
            font-size: 2.2rem;
          }

          .pawcademy-content {
            padding: 2.5rem 1.5rem;
          }

          .section__title {
            font-size: 1.5rem;
          }

          .pricing-table th,
          .pricing-table td {
            padding: 0.75rem;
            font-size: 0.85rem;
          }

          .button-group {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }
        }
      `}),r.jsxs("div",{className:"pawcademy-page",children:[r.jsxs("section",{className:"pawcademy-hero",children:[r.jsx("div",{className:"pawcademy-hero__blob pawcademy-hero__blob--1"}),r.jsx("div",{className:"pawcademy-hero__blob pawcademy-hero__blob--2"}),r.jsxs("div",{className:"pawcademy-hero__content",children:[r.jsx("h1",{className:"pawcademy-hero__title",children:"Pawcademy"}),r.jsx("p",{className:"pawcademy-hero__subtitle",children:"Expert Pet Training for Well-Behaved Companions"})]})]}),r.jsxs("main",{className:"pawcademy-content",children:[r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"About Pawcademy"}),r.jsx("p",{className:"section__text",children:"Pawcademy is dedicated to building a stronger bond between you and your pet through professional, positive-reinforcement-based training. Our certified trainers use proven methods that focus on understanding canine behavior and rewarding good choices, ensuring that your pet learns faster and retains training better."}),r.jsx("p",{className:"section__text",children:"Whether your pet is a young puppy or an adult dog needing to break bad habits, Pawcademy tailors each training program to your pet's unique personality, age, and learning style. We believe that every pet has the potential to be a well-mannered, confident companion."})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Training Programs"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(td,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Puppy Kindergarten"}),r.jsx("p",{className:"feature-card__desc",children:"Foundation training for puppies (8 weeks - 6 months) covering basics and socialization"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(dm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Obedience Training"}),r.jsx("p",{className:"feature-card__desc",children:"Complete obedience program teaching sit, stay, recall, heel, and leash manners"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Ao,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Socialization"}),r.jsx("p",{className:"feature-card__desc",children:"Controlled exposure to different environments, people, and other dogs"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Km,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Trick Classes"}),r.jsx("p",{className:"feature-card__desc",children:"Fun and entertaining tricks to keep your pet mentally stimulated"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Dp,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Behavioral Modification"}),r.jsx("p",{className:"feature-card__desc",children:"Address aggression, anxiety, leash reactivity, and other behavior problems"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Ao,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Family Classes"}),r.jsx("p",{className:"feature-card__desc",children:"Train with your family to ensure everyone applies consistent techniques"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Our Training Philosophy"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Es,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Positive Reinforcement"}),r.jsx("p",{className:"feature-card__desc",children:"Reward-based training that encourages good behavior through praise and treats"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(um,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Science-Based Methods"}),r.jsx("p",{className:"feature-card__desc",children:"Training techniques backed by behavioral science and research"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Cp,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Goal-Oriented"}),r.jsx("p",{className:"feature-card__desc",children:"Clear objectives and measurable progress to track your pet's development"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"⏳"}),r.jsx("h3",{className:"feature-card__title",children:"Patience & Consistency"}),r.jsx("p",{className:"feature-card__desc",children:"We work at your pet's pace with consistent, repetitive practice"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Ao,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Family Involvement"}),r.jsx("p",{className:"feature-card__desc",children:"We teach YOU to train your pet for long-term success"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(kp,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Certified Trainers"}),r.jsx("p",{className:"feature-card__desc",children:"All trainers are certified and continuously updated with latest techniques"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Training Packages & Pricing"}),r.jsx("div",{className:"pricing-table",children:r.jsxs("table",{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Program"}),r.jsx("th",{children:"Duration"}),r.jsx("th",{children:"Sessions"}),r.jsx("th",{children:"Price"})]})}),r.jsxs("tbody",{children:[r.jsxs("tr",{children:[r.jsx("td",{children:"Puppy Kindergarten"}),r.jsx("td",{children:"4 weeks"}),r.jsx("td",{children:"4 sessions"}),r.jsx("td",{children:"₱2,400"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Basic Obedience"}),r.jsx("td",{children:"8 weeks"}),r.jsx("td",{children:"8 sessions"}),r.jsx("td",{children:"₱4,800"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Advanced Obedience"}),r.jsx("td",{children:"12 weeks"}),r.jsx("td",{children:"12 sessions"}),r.jsx("td",{children:"₱7,200"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Socialization Program"}),r.jsx("td",{children:"6 weeks"}),r.jsx("td",{children:"6 sessions"}),r.jsx("td",{children:"₱3,600"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Trick Classes"}),r.jsx("td",{children:"4 weeks"}),r.jsx("td",{children:"4 sessions"}),r.jsx("td",{children:"₱2,000"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Behavioral Modification"}),r.jsx("td",{children:"Custom"}),r.jsx("td",{children:"Variable"}),r.jsx("td",{children:"₱800/session"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"One-on-One Session"}),r.jsx("td",{children:"1 hour"}),r.jsx("td",{children:"Single"}),r.jsx("td",{children:"₱800"})]})]})]})})]}),r.jsxs("div",{className:"pawcademy-cta reveal",ref:o,children:[r.jsx("h2",{className:"pawcademy-cta__title",children:"Start Your Pet's Training Journey"}),r.jsx("p",{className:"pawcademy-cta__text",children:"Enroll today and unlock your pet's full potential with expert guidance and positive reinforcement"}),r.jsxs("div",{className:"button-group",children:[r.jsx("button",{className:"btn btn-primary",disabled:!t,onClick:()=>a("pawcademy"),children:"Enroll Now"}),r.jsx("button",{className:"btn btn-secondary",onClick:e,children:"View All Services"})]})]})]})]})]})},Ip=({onSwitchToServices:e,isAuthenticated:t,onBookService:a})=>{const n=B.useRef([]);B.useEffect(()=>{const i=new IntersectionObserver(s=>{s.forEach(x=>{x.isIntersecting&&x.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(s=>s&&i.observe(s)),()=>i.disconnect()},[]);const o=i=>{i&&!n.current.includes(i)&&n.current.push(i)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .vet-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }

        /* ========== HERO ========== */
        .vet-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }

        .vet-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .vet-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .vet-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .vet-hero__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .vet-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .vet-hero__subtitle {
          font-size: 1.2rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
        }

        /* ========== CONTENT ========== */
        .vet-content {
          max-width: 1000px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .section {
          margin-bottom: 3.5rem;
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .section.reveal.is-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .section__title {
          font-size: 2rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.5rem;
          border-left: 4px solid var(--gold);
          padding-left: 1rem;
        }

        .section__text {
          font-size: 1.05rem;
          line-height: 1.8;
          color: var(--text-light);
          margin-bottom: 1.5rem;
        }

        /* ========== FEATURES GRID ========== */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }

        .feature-card {
          background: var(--white);
          border-radius: var(--radius-md);
          padding: 1.5rem;
          box-shadow: var(--shadow-sm);
          border-left: 4px solid var(--gold);
          transition: all 0.3s ease;
        }

        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-md);
        }

        .feature-card__icon {
          width: 40px;
          height: 40px;
          background: rgba(201,169,110,0.15);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          margin-bottom: 1rem;
          font-size: 1.5rem;
        }

        .feature-card__title {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .feature-card__desc {
          font-size: 0.9rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        /* ========== PRICING ========== */
        .pricing-table {
          background: var(--white);
          border-radius: var(--radius-md);
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
          box-shadow: var(--shadow-md);
          margin-top: 2rem;
        }

        .pricing-table table {
          width: 100%;
          min-width: 480px;
          border-collapse: collapse;
          font-size: 1rem;
        }

        .pricing-table th {
          background: var(--teal);
          color: var(--white);
          padding: 1rem 1.5rem;
          text-align: left;
          font-weight: 700;
        }

        .pricing-table td {
          padding: 1rem 1.5rem;
          border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .pricing-table tr:last-child td {
          border-bottom: none;
        }

        .pricing-table tr:nth-child(even) {
          background: rgba(201,169,110,0.05);
        }

        /* ========== CTA ========== */
        .vet-cta {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          color: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          text-align: center;
          margin-top: 3rem;
        }

        .vet-cta__title {
          font-size: 1.8rem;
          font-weight: 800;
          margin-bottom: 0.75rem;
        }

        .vet-cta__text {
          font-size: 1.05rem;
          color: rgba(255,255,255,0.8);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }

        .button-group {
          display: flex;
          gap: 1rem;
          justify-content: center;
          flex-wrap: wrap;
        }

        .btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          border: none;
          border-radius: 999px;
          padding: 0.85rem 2rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .btn-primary {
          background: var(--gold);
          color: var(--teal-dark);
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-lg);
        }

        .btn-secondary {
          background: var(--white);
          color: var(--teal);
          border: 2px solid var(--white);
        }

        .btn-secondary:hover {
          background: transparent;
          color: var(--white);
        }

        .btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .btn-primary:disabled {
          background: var(--gold);
        }

        .btn-primary:disabled:hover {
          transform: none;
          box-shadow: var(--shadow-sm);
        }

        /* ========== RESPONSIVE ========== */
        @media (max-width: 768px) {
          .vet-hero {
            padding: 3rem 1.5rem;
          }

          .vet-hero__title {
            font-size: 2.2rem;
          }

          .vet-content {
            padding: 2.5rem 1.5rem;
          }

          .section__title {
            font-size: 1.5rem;
          }

          .pricing-table th,
          .pricing-table td {
            padding: 0.75rem;
            font-size: 0.85rem;
          }

          .button-group {
            flex-direction: column;
          }

          .btn {
            width: 100%;
          }
        }
      `}),r.jsxs("div",{className:"vet-page",children:[r.jsxs("section",{className:"vet-hero",children:[r.jsx("div",{className:"vet-hero__blob vet-hero__blob--1"}),r.jsx("div",{className:"vet-hero__blob vet-hero__blob--2"}),r.jsxs("div",{className:"vet-hero__content",children:[r.jsx("h1",{className:"vet-hero__title",children:"Vet Consultations"}),r.jsx("p",{className:"vet-hero__subtitle",children:"Professional Veterinary Care & Health Services"})]})]}),r.jsxs("main",{className:"vet-content",children:[r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"About Our Veterinary Services"}),r.jsx("p",{className:"section__text",children:"Your pet's health is our top priority. Our team of licensed veterinarians provides compassionate, comprehensive medical care to ensure your beloved companion lives a long, healthy, and happy life. From routine check-ups to specialized treatments, we're equipped to handle all your pet's healthcare needs."}),r.jsx("p",{className:"section__text",children:"We believe in preventive medicine and educating pet owners about proper nutrition, exercise, and health maintenance. Our state-of-the-art facility is equipped with modern diagnostic tools to quickly and accurately assess your pet's condition."})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Veterinary Services"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(dp,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Routine Check-ups"}),r.jsx("p",{className:"feature-card__desc",children:"Comprehensive physical exams and health assessments for early disease detection"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(bp,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Vaccinations"}),r.jsx("p",{className:"feature-card__desc",children:"Complete vaccination schedules to protect against common diseases"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(wm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Health Certificates"}),r.jsx("p",{className:"feature-card__desc",children:"Official health documentation for travel and pet registration"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx($m,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Laboratory Tests"}),r.jsx("p",{className:"feature-card__desc",children:"Blood work, urinalysis, and other diagnostic tests for accurate diagnosis"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(yi,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Minor Procedures"}),r.jsx("p",{className:"feature-card__desc",children:"Wound treatment, foreign body removal, and other outpatient procedures"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(nd,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Prescription & Medications"}),r.jsx("p",{className:"feature-card__desc",children:"Prescribed medications with detailed instructions for optimal pet health"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Specialized Services"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(sp,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Dental Care"}),r.jsx("p",{className:"feature-card__desc",children:"Professional cleaning and dental treatment to prevent oral diseases"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Ym,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"X-rays & Imaging"}),r.jsx("p",{className:"feature-card__desc",children:"Digital radiography for detailed internal examination and diagnosis"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Ku,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Emergency Care"}),r.jsx("p",{className:"feature-card__desc",children:"Urgent care services for accidents, injuries, and acute illnesses"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Ju,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Nutritional Counseling"}),r.jsx("p",{className:"feature-card__desc",children:"Expert advice on proper diet and supplements for optimal health"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(yi,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Chronic Disease Management"}),r.jsx("p",{className:"feature-card__desc",children:"Ongoing care for conditions like diabetes, arthritis, and kidney disease"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(td,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Geriatric Care"}),r.jsx("p",{className:"feature-card__desc",children:"Specialized care for senior pets to ensure comfort and quality of life"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Why Choose Our Vet Services?"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(bs,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Licensed Veterinarians"}),r.jsx("p",{className:"feature-card__desc",children:"Experienced, licensed professionals with years of pet care expertise"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(pm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Modern Facility"}),r.jsx("p",{className:"feature-card__desc",children:"State-of-the-art equipment and sterile environment for best outcomes"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Es,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Compassionate Care"}),r.jsx("p",{className:"feature-card__desc",children:"We treat your pet like our own with gentle handling and patience"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Im,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Communication"}),r.jsx("p",{className:"feature-card__desc",children:"We keep you informed and involved in all treatment decisions"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"⏰"}),r.jsx("h3",{className:"feature-card__title",children:"Convenient Hours"}),r.jsx("p",{className:"feature-card__desc",children:"Extended hours and flexible scheduling for your convenience"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:r.jsx(Fm,{size:32})}),r.jsx("h3",{className:"feature-card__title",children:"Affordable Care"}),r.jsx("p",{className:"feature-card__desc",children:"Quality veterinary services at competitive prices"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:o,children:[r.jsx("h2",{className:"section__title",children:"Service Pricing"}),r.jsx("div",{className:"pricing-table",children:r.jsxs("table",{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Service"}),r.jsx("th",{children:"Price"})]})}),r.jsxs("tbody",{children:[r.jsxs("tr",{children:[r.jsx("td",{children:"General Consultation"}),r.jsx("td",{children:"₱500"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Routine Physical Exam"}),r.jsx("td",{children:"₱600"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Vaccination (per shot)"}),r.jsx("td",{children:"₱300"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Health Certificate"}),r.jsx("td",{children:"₱400"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Laboratory Tests (Blood Work)"}),r.jsx("td",{children:"₱1,200"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"X-rays"}),r.jsx("td",{children:"₱800"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Dental Cleaning"}),r.jsx("td",{children:"₱2,000"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Medication (varies by type)"}),r.jsx("td",{children:"₱300-1,500"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Minor Procedures"}),r.jsx("td",{children:"₱1,000-3,000"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Emergency Consultation (after hours)"}),r.jsx("td",{children:"₱800"})]})]})]})})]}),r.jsxs("div",{className:"vet-cta reveal",ref:o,children:[r.jsx("h2",{className:"vet-cta__title",children:"Schedule Your Pet's Appointment"}),r.jsx("p",{className:"vet-cta__text",children:"Give your pet the professional veterinary care they deserve. Book a consultation today."}),r.jsxs("div",{className:"button-group",children:[r.jsx("button",{className:"btn btn-primary",disabled:!t,onClick:()=>a("vet"),children:"Book Consultation"}),r.jsx("button",{className:"btn btn-secondary",onClick:e,children:"View All Services"})]})]})]})]})]})},Rp=["All","Pawvide Fresh Pet Meals","Pawvide Freeze-Dried Treats","Pawvide Pet Food Boosters"],Op=[{value:"default",label:"Featured"},{value:"price-low",label:"Price: Low to High"},{value:"price-high",label:"Price: High to Low"},{value:"name-az",label:"Name: A to Z"},{value:"name-za",label:"Name: Z to A"}],xn=[{id:1,name:"Pawvide Rabbit Pet Food 500g",price:720,rating:5,image:"/products/pawvide-rabbit.png",badge:"New",category:"Pawvide Fresh Pet Meals"},{id:2,name:"Pawvide Buffalo Pet Food 500g",price:390,rating:5,image:"/products/pawvide-buffalo.png",badge:"New",category:"Pawvide Fresh Pet Meals"},{id:3,name:"Pawvide Salmon Pet Food 500g",price:390,rating:5,image:"/products/pawvide-salmon.png",badge:"New",category:"Pawvide Fresh Pet Meals"},{id:4,name:"Pawvide Chicken Pet Food 500g",price:280,rating:5,image:"/products/pawvide-chicken.png",badge:"New",category:"Pawvide Fresh Pet Meals"},{id:5,name:"Pawvide Beef and Pork Pet Food 500g",price:280,rating:5,image:"/products/pawvide-beef-pork.png",badge:"New",category:"Pawvide Fresh Pet Meals"},{id:6,name:"Pawvide Freeze-dried Cat Grass Cubes 50g",price:110,rating:5,image:"/products/pawvide-cat-grass.png",badge:"New",category:"Pawvide Freeze-Dried Treats"},{id:7,name:"Pawvide Freeze-dried Salmon Fillet 50g",price:280,rating:5,image:"/products/pawvide-salmon-fillet.png",badge:"New",category:"Pawvide Freeze-Dried Treats"},{id:8,name:"Pawvide Freeze-dried Goat Milk Sticks 50g",price:220,rating:5,image:"/products/pawvide-goat-milk-sticks.png",badge:"New",category:"Pawvide Freeze-Dried Treats"},{id:9,name:"Pawvide Freeze-dried Duck Liver 50g",price:220,rating:5,image:"/products/pawvide-duck-liver.png",badge:"New",category:"Pawvide Freeze-Dried Treats"},{id:10,name:"Pawvide Freeze-dried Chicken Cubes 50g",price:220,rating:5,image:"/products/pawvide-chicken-cubes.png",badge:"New",category:"Pawvide Freeze-Dried Treats"},{id:11,name:"Pawvide Freeze-dried Beef Liver 50g",price:220,rating:5,image:"/products/pawvide-beef-liver.png",badge:"New",category:"Pawvide Freeze-Dried Treats"},{id:12,name:"Pawvide Wheat Bran Booster 35g",price:170,rating:5,image:"/products/pawvide-wheat-bran.png",badge:"New",category:"Pawvide Pet Food Boosters"},{id:13,name:"Pawvide Turmeric Booster 35g",price:170,rating:5,image:"/products/pawvide-turmeric.png",badge:"New",category:"Pawvide Pet Food Boosters"},{id:14,name:"Pawvide Moringa Booster 35g",price:170,rating:5,image:"/products/pawvide-moringa.png",badge:"New",category:"Pawvide Pet Food Boosters"},{id:15,name:"Pawvide Eggshell Booster 35g",price:170,rating:5,image:"/products/pawvide-eggshell.png",badge:"New",category:"Pawvide Pet Food Boosters"},{id:16,name:"Pawvide Chia Seeds Booster 35g",price:170,rating:5,image:"/products/pawvide-chia-seeds.png",badge:"New",category:"Pawvide Pet Food Boosters"}],Up=({rating:e})=>r.jsxs("div",{className:"product-card__stars",children:[[...Array(5)].map((t,a)=>r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:a<e?"#c9a96e":"none",stroke:a<e?"#c9a96e":"#ccc",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})},a)),r.jsxs("span",{className:"product-card__rating-count",children:["(",e,".0)"]})]}),Wp=({cartItems:e=[],wishlist:t=new Set,onAddToCart:a,onToggleWishlist:n,onGoToCart:o,onRemoveFromCart:i})=>{const[s,x]=B.useState("All"),[l,d]=B.useState(""),[u,p]=B.useState("default"),[f,k]=B.useState(""),[C,y]=B.useState(""),[w,h]=B.useState(!1),[m,g]=B.useState(!1),[E,v]=B.useState(!1),[b,c]=B.useState("");B.useEffect(()=>{const F=()=>{window.innerWidth>1024&&h(!1)};return window.addEventListener("resize",F),()=>window.removeEventListener("resize",F)},[]);const _=B.useMemo(()=>{let F=[...xn];if(s!=="All"&&(F=F.filter(D=>D.category===s)),l.trim()){const D=l.toLowerCase();F=F.filter(M=>M.name.toLowerCase().includes(D))}const $=parseFloat(f),W=parseFloat(C);switch(isNaN($)||(F=F.filter(D=>D.price>=$)),isNaN(W)||(F=F.filter(D=>D.price<=W)),u){case"price-low":F.sort((D,M)=>D.price-M.price);break;case"price-high":F.sort((D,M)=>M.price-D.price);break;case"name-az":F.sort((D,M)=>D.name.localeCompare(M.name));break;case"name-za":F.sort((D,M)=>M.name.localeCompare(D.name));break}return F},[s,l,u,f,C]),A=[];s!=="All"&&A.push({type:"category",label:s}),l.trim()&&A.push({type:"search",label:`Search: "${l}"`}),f&&A.push({type:"min",label:`Min: ₱${f}`}),C&&A.push({type:"max",label:`Max: ₱${C}`});const j=()=>{x("All"),d(""),k(""),y("")},N=F=>{a&&a(F),c("Item added to cart!"),v(!0),setTimeout(()=>{v(!1)},1500)},S=B.useMemo(()=>m?xn.filter(F=>t.has(F.id)):_,[_,m,t,xn]),O=B.useRef([]);B.useEffect(()=>{const F=new IntersectionObserver($=>{$.forEach(W=>{W.isIntersecting&&W.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return O.current.forEach($=>$&&F.observe($)),()=>F.disconnect()},[_]);const U=F=>{F&&!O.current.includes(F)&&O.current.push(F)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(100px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }
        .reveal-delay-3 { transition-delay: 0.3s; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .shop-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .shop-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5rem;
          text-align: center;
          overflow: hidden;
        }

        .shop-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .shop-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .shop-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .shop-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .shop-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .shop-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .shop-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }

        .shop-hero__title span { color: var(--gold); }

        .shop-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
        }

        /* Content */
        .shop-content {
          max-width: 1200px;
          margin: 0 auto;
          padding: 3rem 2rem 4rem;
        }

        .shop-topbar {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .shop-search-bar {
          display: flex;
          align-items: center;
          flex: 1;
          background: var(--white);
          border-radius: 999px;
          box-shadow: var(--shadow-sm);
          overflow: hidden;
          transition: all 0.3s;
          border: 1.5px solid transparent;
        }

        .shop-search-bar:focus-within {
          box-shadow: var(--shadow-md);
          border-color: var(--gold);
        }

        .shop-search {
          position: relative;
          flex: 1;
          display: flex;
          align-items: center;
          min-width: 0;
        }

        .shop-search__input {
          width: 100%;
          padding: 0.85rem 1rem 0.85rem 2.75rem;
          border: none;
          font-size: 0.95rem;
          font-family: inherit;
          background: transparent;
          color: #333;
          outline: none;
        }

        .shop-search__input::placeholder { color: #bbb; }

        .shop-search__icon {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--gold);
          pointer-events: none;
        }

        .shop-search__divider {
          width: 1px;
          height: 28px;
          background: #eee;
          flex-shrink: 0;
        }

        .shop-sort {
          position: relative;
          flex-shrink: 0;
        }

        .shop-sort__select {
          appearance: none;
          -webkit-appearance: none;
          background: transparent;
          border: none;
          padding: 0.85rem 2.25rem 0.85rem 1rem;
          font-size: 0.9rem;
          font-family: inherit;
          color: #555;
          cursor: pointer;
          outline: none;
          min-width: 140px;
        }

        .shop-sort__arrow {
          position: absolute;
          right: 0.85rem;
          top: 50%;
          transform: translateY(-50%);
          color: #888;
          pointer-events: none;
        }

        .shop-mobile-filter-btn {
          display: none;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          flex-shrink: 0;
          background: var(--white);
          border: 1.5px solid rgba(0,0,0,0.08);
          border-radius: 999px;
          padding: 0.75rem 1.25rem;
          font-size: 0.9rem;
          font-family: inherit;
          color: var(--text);
          cursor: pointer;
          min-height: 44px;
          font-weight: 500;
          transition: all 0.3s;
        }

        .shop-mobile-filter-btn:hover {
          border-color: var(--gold);
          color: var(--gold);
        }

        .shop-layout {
          display: flex;
          gap: 2rem;
        }

        .shop-sidebar {
          flex: 0 0 240px;
        }

        .shop-sidebar__panel {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 1.75rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
        }

        .shop-sidebar__section {
          margin-bottom: 1.75rem;
        }

        .shop-sidebar__section:last-child {
          margin-bottom: 0;
        }

        .shop-sidebar__title {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--teal);
          text-transform: uppercase;
          letter-spacing: 1.5px;
          margin-bottom: 1rem;
        }

        .shop-sidebar__list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .shop-sidebar__item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.92rem;
          color: var(--text-light);
          cursor: pointer;
          padding: 0.5rem 0;
          transition: all 0.2s;
          line-height: 1.3;
          user-select: none;
          font-weight: 500;
        }

        .shop-sidebar__item:hover {
          color: var(--teal);
        }

        .shop-sidebar__item--active {
          color: var(--teal);
          font-weight: 700;
        }

        .shop-sidebar__radio {
          width: 18px;
          height: 18px;
          border: 2px solid #ddd;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 0.2s;
        }

        .shop-sidebar__item:hover .shop-sidebar__radio {
          border-color: var(--gold);
        }

        .shop-sidebar__item--active .shop-sidebar__radio {
          border-color: var(--gold);
        }

        .shop-sidebar__radio-inner {
          width: 8px;
          height: 8px;
          background: var(--gold);
          border-radius: 50%;
          transform: scale(0);
          transition: transform 0.2s;
        }

        .shop-sidebar__item--active .shop-sidebar__radio-inner {
          transform: scale(1);
        }

        .shop-sidebar__price-wrap {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .shop-sidebar__price-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }

        .shop-sidebar__price-input {
          width: 100%;
          padding: 0.6rem 0.75rem;
          border: 1.5px solid #eee;
          border-radius: 10px;
          font-size: 0.9rem;
          font-family: inherit;
          color: #333;
          outline: none;
          transition: all 0.3s;
          background: var(--white);
        }

        .shop-sidebar__price-input:focus {
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201,169,110,0.1);
        }

        .shop-sidebar__price-input::placeholder {
          color: #bbb;
        }

        .shop-sidebar__price-dash {
          color: #888;
          font-size: 0.9rem;
        }

        .products-area {
          flex: 1;
          min-width: 0;
        }

        .products-meta {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.75rem;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
        }

        .products-count {
          font-size: 0.9rem;
          color: var(--text-light);
          font-weight: 500;
        }

        .products-count span {
          color: var(--teal);
          font-weight: 700;
        }

        .active-filters {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .filter-chip {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: var(--white);
          border: 1.5px solid rgba(0,0,0,0.08);
          border-radius: 999px;
          padding: 0.35rem 0.85rem;
          font-size: 0.8rem;
          color: var(--text-light);
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          font-weight: 500;
        }

        .filter-chip:hover {
          background: #fff0f0;
          border-color: #ff6b6b;
          color: #ff6b6b;
        }

        .filter-chip svg {
          width: 12px;
          height: 12px;
        }

        .filter-chip--clear {
          background: var(--teal);
          border-color: var(--teal);
          color: var(--white);
          font-weight: 600;
        }

        .filter-chip--clear:hover {
          background: var(--teal-light);
          border-color: var(--teal-light);
          color: var(--white);
        }

        .products-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.75rem;
        }

        .product-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .product-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.15);
        }

        .product-card__image-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .product-card__image-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .product-card:hover .product-card__image-wrap img {
          transform: scale(1.08);
        }

        .product-card__placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #e0e0e0 0%, #f0f0f0 100%);
          color: #bbb;
        }

        .product-card__badge {
          position: absolute;
          top: 0.75rem;
          right: 0.75rem;
          background: var(--white);
          color: var(--teal);
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 0.3rem 0.7rem;
          border-radius: 8px;
          box-shadow: var(--shadow-sm);
        }

        .product-card__body {
          padding: 1.25rem;
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .product-card__name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal);
          line-height: 1.3;
        }

        .product-card__stars {
          display: flex;
          align-items: center;
          gap: 0.15rem;
        }

        .product-card__rating-count {
          font-size: 0.75rem;
          color: #888;
          margin-left: 0.25rem;
        }

        .product-card__price {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--teal);
        }

        .product-card__actions {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-top: 0.5rem;
        }

        .product-card__btn {
          flex: 1;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: 999px;
          padding: 0.6rem 1rem;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .product-card__btn:hover {
          background: var(--teal-light);
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .product-card__wishlist {
          width: 36px;
          height: 36px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--cream);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          color: #aaa;
          transition: all 0.3s;
          flex-shrink: 0;
        }

        .product-card__wishlist:hover {
          color: #ff6b6b;
          background: #fff0f0;
          transform: scale(1.1);
        }

        .product-card__wishlist--active {
          color: #ff6b6b;
          background: #fff0f0;
        }

        .products-empty {
          text-align: center;
          padding: 5rem 1rem;
          color: var(--text-light);
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
        }

        .products-empty__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        @media (max-width: 1100px) {
          .shop-layout {
            flex-direction: column;
            gap: 1.5rem;
          }

          .shop-sidebar {
            flex: none;
          }

          .shop-sidebar__list {
            flex-direction: row;
            flex-wrap: wrap;
            gap: 0.5rem;
          }

          .shop-sidebar__item {
            white-space: nowrap;
          }

          .products-grid {
            grid-template-columns: repeat(3, 1fr);
            gap: 1.5rem;
          }
        }

        @media (max-width: 768px) {
          .shop-content {
            padding: 2rem 1.5rem 3rem;
          }

          .shop-topbar {
            flex-wrap: wrap;
            gap: 0.75rem;
          }

          .shop-search-bar {
            min-width: 100%;
          }

          .shop-search-bar {
            border-radius: 999px;
          }

          .shop-search__divider {
            display: none;
          }

          .shop-sort {
            display: none;
          }

          .shop-mobile-filter-btn {
            display: flex;
          }

          .shop-sidebar {
            display: none;
          }

          .shop-sidebar--open {
            display: block;
            animation: slideDown 0.25s ease;
          }

          @keyframes slideDown {
            from { opacity: 0; transform: translateY(-8px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .products-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }

          .shop-hero__title {
            font-size: 2.4rem;
          }

          .products-meta {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
        }

        @media (max-width: 480px) {
          .products-grid {
            grid-template-columns: 1fr;
          }

          .shop-content {
            padding: 1.5rem 1.25rem 2.5rem;
          }
        }
      `}),r.jsxs("div",{className:"shop-page",children:[r.jsxs("section",{className:"shop-hero",children:[r.jsxs("div",{className:"shop-hero__bg",children:[r.jsx("div",{className:"shop-hero__blob shop-hero__blob--1"}),r.jsx("div",{className:"shop-hero__blob shop-hero__blob--2"})]}),r.jsxs("div",{className:"shop-hero__content",children:[r.jsx("div",{className:"shop-hero__label",children:"Premium Essentials"}),r.jsxs("h1",{className:"shop-hero__title",children:["Pet ",r.jsx("span",{children:"Shop"})]}),r.jsx("p",{className:"shop-hero__subtitle",children:"High-quality food, treats, and supplies curated for your furry family."})]})]}),r.jsxs("main",{className:"shop-content",children:[r.jsxs("div",{className:"shop-topbar",children:[r.jsxs("div",{className:"shop-search-bar",children:[r.jsxs("div",{className:"shop-search",children:[r.jsx("span",{className:"shop-search__icon",children:r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"11",cy:"11",r:"8"}),r.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]})}),r.jsx("input",{className:"shop-search__input",type:"text",placeholder:"Search products...",value:l,onChange:F=>d(F.target.value)})]}),r.jsx("span",{className:"shop-search__divider"}),r.jsxs("div",{className:"shop-sort",children:[r.jsx("select",{className:"shop-sort__select",value:u,onChange:F=>p(F.target.value),children:Op.map(F=>r.jsx("option",{value:F.value,children:F.label},F.value))}),r.jsx("span",{className:"shop-sort__arrow",children:r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"6 9 12 15 18 9"})})})]})]}),r.jsxs("button",{className:"shop-mobile-filter-btn",onClick:()=>h(F=>!F),"aria-label":"Toggle filters",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"4",y1:"21",x2:"4",y2:"14"}),r.jsx("line",{x1:"4",y1:"10",x2:"4",y2:"3"}),r.jsx("line",{x1:"12",y1:"21",x2:"12",y2:"12"}),r.jsx("line",{x1:"12",y1:"8",x2:"12",y2:"3"}),r.jsx("line",{x1:"20",y1:"21",x2:"20",y2:"16"}),r.jsx("line",{x1:"20",y1:"12",x2:"20",y2:"3"}),r.jsx("line",{x1:"1",y1:"14",x2:"7",y2:"14"}),r.jsx("line",{x1:"9",y1:"8",x2:"15",y2:"8"}),r.jsx("line",{x1:"17",y1:"16",x2:"23",y2:"16"})]}),"Filters"]})]}),r.jsxs("div",{className:"shop-layout",children:[r.jsx("aside",{className:`shop-sidebar ${w?"shop-sidebar--open":""}`,children:r.jsxs("div",{className:"shop-sidebar__panel",children:[r.jsxs("div",{className:"shop-sidebar__section",children:[r.jsx("h2",{className:"shop-sidebar__title",children:"Categories"}),r.jsx("ul",{className:"shop-sidebar__list",children:Rp.map(F=>r.jsxs("li",{className:`shop-sidebar__item ${s===F?"shop-sidebar__item--active":""}`,onClick:()=>x(F),children:[r.jsx("span",{className:"shop-sidebar__radio",children:r.jsx("span",{className:"shop-sidebar__radio-inner"})}),F]},F))})]}),r.jsxs("div",{className:"shop-sidebar__section",children:[r.jsx("h2",{className:"shop-sidebar__title",children:"Price Range"}),r.jsx("div",{className:"shop-sidebar__price-wrap",children:r.jsxs("div",{className:"shop-sidebar__price-row",children:[r.jsx("input",{className:"shop-sidebar__price-input",type:"number",placeholder:"Min",min:"0",value:f,onChange:F=>k(F.target.value)}),r.jsx("span",{className:"shop-sidebar__price-dash",children:"–"}),r.jsx("input",{className:"shop-sidebar__price-input",type:"number",placeholder:"Max",min:"0",value:C,onChange:F=>y(F.target.value)})]})})]})]})}),r.jsxs("div",{className:"products-area",children:[r.jsxs("div",{className:"products-meta",children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem"},children:[r.jsxs("p",{className:"products-count",children:[r.jsx("span",{children:m?t.size:S.length}),m?"item":"product",(m?t.size:S.length)!==1?"s":""," ",m?"in wishlist":"found"]}),r.jsxs("button",{onClick:()=>g(!m),style:{background:m?"var(--teal)":"var(--white)",color:m?"var(--white)":"var(--teal)",border:"1.5px solid var(--teal)",padding:"0.5rem 1rem",borderRadius:"999px",cursor:"pointer",fontSize:"0.9rem",fontWeight:"600",transition:"all 0.3s",display:"flex",alignItems:"center",gap:"0.5rem"},children:[r.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:m?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),m?"Wishlist":"View Wishlist"]})]}),A.length>0&&r.jsxs("div",{className:"active-filters",children:[A.map((F,$)=>r.jsxs("button",{className:"filter-chip",onClick:()=>{F.type==="category"&&x("All"),F.type==="search"&&d(""),F.type==="min"&&k(""),F.type==="max"&&y("")},children:[F.label,r.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),r.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})]},$)),r.jsx("button",{className:"filter-chip filter-chip--clear",onClick:j,children:"Clear all"})]})]}),S.length===0?r.jsxs("div",{className:"products-empty",children:[r.jsx("p",{className:"products-empty__title",children:"No products found"}),r.jsx("p",{children:"Try adjusting your search or filters."})]}):r.jsx("div",{className:"products-grid",children:S.map((F,$)=>r.jsxs("div",{className:`product-card reveal reveal-delay-${$%3+1}`,ref:U,children:[r.jsxs("div",{className:"product-card__image-wrap",children:[r.jsx("img",{src:F.image,alt:F.name,onError:W=>{W.target.style.display="none";const D=W.target.parentElement.querySelector(".product-card__placeholder");D&&(D.style.display="flex")}}),r.jsx("div",{className:"product-card__placeholder",style:{display:"none"},children:r.jsxs("svg",{width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]})}),F.badge&&r.jsx("span",{className:"product-card__badge",children:F.badge})]}),r.jsxs("div",{className:"product-card__body",children:[r.jsx("span",{className:"product-card__name",children:F.name}),r.jsx(Up,{rating:F.rating}),r.jsxs("span",{className:"product-card__price",children:["₱",F.price.toFixed(2)]}),r.jsxs("div",{className:"product-card__actions",children:[r.jsx("button",{className:"product-card__btn",onClick:()=>N(F.id),children:"Add to Cart"}),r.jsx("button",{className:`product-card__wishlist ${t.has(F.id)?"product-card__wishlist--active":""}`,onClick:()=>n(F.id),"aria-label":"Add to wishlist",children:r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:t.has(F.id)?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})})})]})]})]},F.id))})]})]})]}),E&&r.jsxs("div",{style:{position:"fixed",bottom:"2rem",left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg, var(--teal) 0%, var(--teal-light) 100%)",color:"var(--white)",padding:"1rem 1.5rem",borderRadius:"999px",boxShadow:"var(--shadow-lg)",display:"flex",alignItems:"center",gap:"0.75rem",fontSize:"0.95rem",fontWeight:"600",zIndex:1e3,animation:"slideInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)"},children:[r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})}),b]})]})]})},Yp=({onSwitchToLanding:e,onSwitchToServices:t,onGoToCheckout:a,cartItems:n=[],onRemoveFromCart:o})=>{const[i,s]=B.useState("delivery"),x=n,l=x.reduce((d,u)=>d+u.price*u.quantity,0);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .cart-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .cart-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5rem;
          text-align: center;
          overflow: hidden;
        }

        .cart-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .cart-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .cart-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .cart-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .cart-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .cart-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .cart-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }

        .cart-hero__title span { color: var(--gold); }

        .cart-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
        }

        /* Content */
        .cart-content {
          max-width: 900px;
          margin: 0 auto;
          padding: 3rem 2rem 4rem;
        }

        .cart-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          margin-bottom: 1.5rem;
          transition: all 0.4s;
        }

        .cart-card:hover {
          box-shadow: var(--shadow-md);
        }

        .cart-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.25rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }

        .cart-item:last-child {
          border-bottom: none;
        }

        .cart-item__info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .cart-item__icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, rgba(201,169,110,0.12), rgba(201,169,110,0.05));
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
        }

        .cart-item__name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text);
        }

        .cart-item__qty {
          font-size: 0.9rem;
          color: var(--text-light);
          margin-top: 0.15rem;
        }

        .cart-item__price {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
        }

        .cart-empty {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--text-light);
        }

        .cart-empty__icon {
          width: 80px;
          height: 80px;
          color: rgba(201,169,110,0.3);
          margin-bottom: 1rem;
        }

        .cart-empty__text {
          font-size: 1.1rem;
          font-weight: 600;
          color: var(--teal);
          margin-bottom: 0.25rem;
        }

        .cart-empty__hint {
          font-size: 0.9rem;
        }

        .cart-summary {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem 2.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s;
        }

        .cart-summary:hover {
          box-shadow: var(--shadow-md);
        }

        .cart-summary__row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .cart-options {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .cart-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          color: var(--text);
          cursor: pointer;
          padding: 0.5rem 0;
          font-weight: 500;
        }

        .cart-option input[type="radio"] {
          width: 20px;
          height: 20px;
          accent-color: var(--teal);
          cursor: pointer;
        }

        .cart-total {
          text-align: right;
        }

        .cart-total__label {
          font-size: 1rem;
          color: var(--text-light);
          display: block;
          margin-bottom: 0.25rem;
        }

        .cart-total__value {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--teal);
        }

        .cart-divider {
          border: none;
          border-top: 1px solid rgba(0,0,0,0.06);
          margin: 1.5rem 0;
        }

        .cart-actions {
          display: flex;
          justify-content: flex-end;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .cart-btn {
          padding: 0.875rem 2rem;
          border-radius: 999px;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          border: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .cart-btn:hover {
          transform: translateY(-2px);
        }

        .cart-btn--secondary {
          background: var(--white);
          color: var(--text);
          border: 1.5px solid rgba(0,0,0,0.1);
        }

        .cart-btn--secondary:hover {
          background: var(--cream);
          border-color: var(--teal);
          color: var(--teal);
        }

        .cart-btn--primary {
          background: var(--teal);
          color: var(--white);
          box-shadow: var(--shadow-md);
        }

        .cart-btn--primary:hover {
          background: var(--teal-light);
          box-shadow: var(--shadow-lg);
        }

        @media (max-width: 768px) {
          .cart-content { padding: 2rem 1.5rem 3rem; }
          .cart-card, .cart-summary { padding: 1.5rem; }
          .cart-summary__row { flex-direction: column; align-items: flex-start; gap: 1rem; }
          .cart-actions { flex-direction: column; }
          .cart-btn { width: 100%; justify-content: center; }
          .cart-hero__title { font-size: 2.4rem; }
        }
      `}),r.jsxs("div",{className:"cart-page",children:[r.jsxs("section",{className:"cart-hero",children:[r.jsxs("div",{className:"cart-hero__bg",children:[r.jsx("div",{className:"cart-hero__blob cart-hero__blob--1"}),r.jsx("div",{className:"cart-hero__blob cart-hero__blob--2"})]}),r.jsxs("div",{className:"cart-hero__content",children:[r.jsx("div",{className:"cart-hero__label",children:"Shopping"}),r.jsxs("h1",{className:"cart-hero__title",children:["Your ",r.jsx("span",{children:"Cart"})]}),r.jsx("p",{className:"cart-hero__subtitle",children:"Review your items and proceed to checkout when ready."})]})]}),r.jsxs("main",{className:"cart-content",children:[r.jsx("div",{className:"cart-card",children:x.length>0?x.map((d,u)=>r.jsxs("div",{className:"cart-item",children:[r.jsxs("div",{className:"cart-item__info",children:[r.jsx("div",{className:"cart-item__icon",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}),r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]})}),r.jsxs("div",{children:[r.jsx("p",{className:"cart-item__name",children:d.name}),r.jsxs("p",{className:"cart-item__qty",children:["Qty: ",d.quantity," × ₱",d.price.toFixed(2)]})]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.5rem"},children:[r.jsxs("span",{className:"cart-item__price",children:["₱",(d.price*d.quantity).toFixed(2)]}),r.jsx("button",{onClick:()=>o(d.id),style:{background:"none",border:"none",color:"#c9a96e",cursor:"pointer",fontSize:"1.1rem",padding:"0.5rem",display:"flex",alignItems:"center",justifyContent:"center",transition:"color 0.3s"},onMouseEnter:p=>p.target.style.color="#e74c3c",onMouseLeave:p=>p.target.style.color="#c9a96e",title:"Remove item",children:"✕"})]})]},u)):r.jsxs("div",{className:"cart-empty",children:[r.jsxs("svg",{className:"cart-empty__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}),r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]}),r.jsx("p",{className:"cart-empty__text",children:"Your cart is empty."}),r.jsx("p",{className:"cart-empty__hint",children:"Add items from our shop to get started."})]})}),r.jsxs("div",{className:"cart-summary",children:[r.jsxs("div",{className:"cart-summary__row",children:[r.jsxs("div",{className:"cart-options",children:[r.jsxs("label",{className:"cart-option",children:[r.jsx("input",{type:"radio",name:"delivery",value:"delivery",checked:i==="delivery",onChange:()=>s("delivery")}),"Delivery"]}),r.jsxs("label",{className:"cart-option",children:[r.jsx("input",{type:"radio",name:"delivery",value:"pickup",checked:i==="pickup",onChange:()=>s("pickup")}),"Pickup"]})]}),r.jsxs("div",{className:"cart-total",children:[r.jsx("span",{className:"cart-total__label",children:"Total"}),r.jsxs("span",{className:"cart-total__value",children:["₱",l.toLocaleString()]})]})]}),r.jsx("hr",{className:"cart-divider"}),r.jsxs("div",{className:"cart-actions",children:[r.jsxs("button",{className:"cart-btn cart-btn--secondary",onClick:t,children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),r.jsx("polyline",{points:"12 19 5 12 12 5"})]}),"Add More Items"]}),r.jsxs("button",{className:"cart-btn cart-btn--primary",onClick:a,"data-require-auth":"true",children:["Checkout",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]})]})]})]})},cd=({isOpen:e,onClose:t,onConfirm:a,title:n="Confirm",message:o,confirmText:i="Confirm",cancelText:s="Cancel"})=>e?r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .confirm-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
          animation: confirmFadeIn 0.2s ease;
        }
        .confirm-modal {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          padding: 1.5rem;
          width: 100%;
          max-width: 420px;
          box-shadow: var(--shadow-lg, 0 16px 40px rgba(11, 60, 63, 0.15));
          animation: confirmSlideUp 0.25s ease;
        }
        .confirm-modal__title {
          margin: 0 0 0.5rem;
          font-size: 1.15rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
        }
        .confirm-modal__message {
          font-size: 0.95rem;
          color: var(--text, #333333);
          line-height: 1.5;
          margin: 0 0 1.5rem;
        }
        .confirm-modal__actions {
          display: flex;
          gap: 0.75rem;
          justify-content: flex-end;
        }
        .confirm-modal__btn {
          padding: 0.75rem 1.5rem;
          border-radius: 999px;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          border: none;
          font-family: inherit;
          transition: opacity 0.2s, transform 0.15s;
        }
        .confirm-modal__btn:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }
        .confirm-modal__btn--primary {
          background: var(--gold, #c9a96e);
          color: var(--teal-dark, #061d1e);
        }
        .confirm-modal__btn--danger {
          background: #c62828;
          color: #ffffff;
        }
        .confirm-modal__btn--secondary {
          background: transparent;
          border: 1.5px solid var(--teal, #0b3c3f);
          color: var(--teal, #0b3c3f);
        }
        @keyframes confirmFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes confirmSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}),r.jsx("div",{className:"confirm-modal-overlay",onClick:t,children:r.jsxs("div",{className:"confirm-modal",onClick:x=>x.stopPropagation(),children:[r.jsx("h3",{className:"confirm-modal__title",children:n}),r.jsx("p",{className:"confirm-modal__message",children:o}),r.jsxs("div",{className:"confirm-modal__actions",children:[r.jsx("button",{className:"confirm-modal__btn confirm-modal__btn--secondary",onClick:t,children:s}),r.jsx("button",{className:`confirm-modal__btn ${i.toLowerCase().includes("delete")?"confirm-modal__btn--danger":"confirm-modal__btn--primary"}`,onClick:a,children:i})]})]})})]}):null,Vp=({cartItems:e=[],userName:t="",onBack:a,onPlaceOrder:n,onContinueShopping:o})=>{const[i,s]=B.useState("delivery"),[x,l]=B.useState({fullName:t||"",phone:"",email:"",address:"",city:"",zip:"",notes:""}),[d,u]=B.useState(!1),[p,f]=B.useState(!1),[k,C]=B.useState(!1),[y,w]=B.useState(null),h=e.some(N=>N.category!=="Service"),m=e.some(N=>N.category==="Service");B.useEffect(()=>{!h&&m&&i==="delivery"&&s("pickup")},[h,m,i]);const g=B.useMemo(()=>e.reduce((N,S)=>N+S.price*S.quantity,0),[e]),E=i==="delivery"?50:0,v=g+E,b=N=>N.category==="Service",c=()=>{const{fullName:N,phone:S,email:O,address:U,city:F,zip:$}=x;return!(!N.trim()||!S.trim()||!O.trim()||i==="delivery"&&(!U.trim()||!F.trim()||!$.trim()))},_=N=>{const{name:S,value:O}=N.target;l(U=>({...U,[S]:O}))},A=()=>{c()&&f(!0)},j=()=>{f(!1),u(!0);const N=`ORD-${Date.now()}`;w(N),setTimeout(()=>{n({id:N,items:[...e],formData:x,deliveryMethod:i,subtotal:g,deliveryFee:E,total:v}),u(!1),C(!0)},800)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --border: rgba(0,0,0,0.06);
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .checkout-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        .checkout-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5rem;
          text-align: center;
          overflow: hidden;
        }

        .checkout-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .checkout-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .checkout-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .checkout-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .checkout-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .checkout-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .checkout-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }

        .checkout-hero__title span { color: var(--gold); }

        .checkout-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
        }

        .checkout-content {
          max-width: 1100px;
          margin: 0 auto;
          padding: 3rem 2rem 4rem;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 2rem;
          align-items: start;
        }

        .checkout-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem 2.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          margin-bottom: 1.5rem;
          transition: all 0.4s;
        }

        .checkout-card:hover { box-shadow: var(--shadow-md); }

        .checkout-card__title {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .checkout-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
        }

        .checkout-item:last-child { border-bottom: none; }

        .checkout-item__info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .checkout-item__icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, rgba(201,169,110,0.12), rgba(201,169,110,0.05));
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          flex-shrink: 0;
        }

        .checkout-item__name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text);
        }

        .checkout-item__meta {
          font-size: 0.85rem;
          color: var(--text-light);
          margin-top: 0.15rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }

        .checkout-item__badge {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          background: rgba(11, 60, 63, 0.08);
          color: var(--teal);
          padding: 0.15rem 0.5rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
        }

        .checkout-item__price {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
          white-space: nowrap;
        }

        .checkout-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .checkout-form__row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .checkout-form__group {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }

        .checkout-form__label {
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--text);
        }

        .checkout-form__input,
        .checkout-form__textarea {
          padding: 0.85rem 1rem;
          border: 1.5px solid rgba(0,0,0,0.1);
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: 0.95rem;
          transition: all 0.2s;
          background: var(--white);
          color: var(--text);
        }

        .checkout-form__input:focus,
        .checkout-form__textarea:focus {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201,169,110,0.12);
        }

        .checkout-form__textarea {
          resize: vertical;
          min-height: 80px;
        }

        .checkout-summary {
          position: sticky;
          top: 2rem;
        }

        .checkout-summary__row {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem 0;
          color: var(--text);
        }

        .checkout-summary__row--total {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--teal);
          border-top: 2px solid var(--teal);
          margin-top: 0.75rem;
          padding-top: 1rem;
        }

        .checkout-options {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          margin: 1rem 0;
        }

        .checkout-option {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 1rem;
          color: var(--text);
          cursor: pointer;
          padding: 0.5rem 0;
          font-weight: 500;
        }

        .checkout-option input[type="radio"] {
          width: 20px;
          height: 20px;
          accent-color: var(--teal);
          cursor: pointer;
        }

        .checkout-btn {
          width: 100%;
          padding: 0.95rem 1rem;
          border-radius: 999px;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          border: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }

        .checkout-btn:hover { transform: translateY(-2px); }

        .checkout-btn--primary {
          background: var(--teal);
          color: var(--white);
          box-shadow: var(--shadow-md);
        }

        .checkout-btn--primary:hover { background: var(--teal-light); box-shadow: var(--shadow-lg); }

        .checkout-btn--primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          transform: none;
        }

        .checkout-btn--secondary {
          background: var(--white);
          color: var(--text);
          border: 1.5px solid rgba(0,0,0,0.1);
          margin-top: 0.75rem;
        }

        .checkout-btn--secondary:hover {
          background: var(--cream);
          border-color: var(--teal);
          color: var(--teal);
        }

        .checkout-empty {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--text-light);
        }

        .checkout-empty__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }
        .checkout-empty__btn {
          margin-top: 1.5rem;
          max-width: 240px;
          margin-inline: auto;
        }

        .success-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
          animation: fadeInUp 0.3s ease-out;
        }

        .success-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          max-width: 420px;
          width: 100%;
          text-align: center;
          box-shadow: var(--shadow-lg);
        }

        .success-card__icon {
          width: 64px;
          height: 64px;
          background: rgba(201,169,110,0.15);
          color: var(--gold);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          margin: 0 auto 1.5rem;
        }

        .success-card__title {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 0.75rem;
        }

        .success-card__text {
          color: var(--text-light);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .success-card__order {
          background: var(--cream);
          border-radius: var(--radius-sm);
          padding: 1rem;
          margin-bottom: 1.5rem;
          text-align: left;
        }

        .success-card__order-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.95rem;
          margin-bottom: 0.35rem;
        }

        .success-card__order-row:last-child { margin-bottom: 0; }

        @media (max-width: 768px) {
          .checkout-content {
            grid-template-columns: 1fr;
            padding: 2rem 1.5rem 3rem;
          }
          .checkout-summary { position: static; }
          .checkout-hero__title { font-size: 2.4rem; }
          .checkout-card { padding: 1.5rem; }
          .checkout-form__row { grid-template-columns: 1fr; }
        }
      `}),r.jsxs("div",{className:"checkout-page",children:[r.jsxs("section",{className:"checkout-hero",children:[r.jsxs("div",{className:"checkout-hero__bg",children:[r.jsx("div",{className:"checkout-hero__blob checkout-hero__blob--1"}),r.jsx("div",{className:"checkout-hero__blob checkout-hero__blob--2"})]}),r.jsxs("div",{className:"checkout-hero__content",children:[r.jsx("div",{className:"checkout-hero__label",children:"Secure Checkout"}),r.jsxs("h1",{className:"checkout-hero__title",children:["Complete Your ",r.jsx("span",{children:"Order"})]}),r.jsx("p",{className:"checkout-hero__subtitle",children:"Review your items, fill in your details, and place your order."})]})]}),r.jsx("main",{className:"checkout-content",children:e.length===0?r.jsx("div",{className:"checkout-card",style:{gridColumn:"1 / -1"},children:r.jsxs("div",{className:"checkout-empty",children:[r.jsx("div",{className:"checkout-empty__title",children:"Your cart is empty"}),r.jsx("p",{children:"Add items to your cart before checking out."}),r.jsx("button",{className:"checkout-btn checkout-btn--secondary checkout-empty__btn",onClick:a,children:"Back to Cart"})]})}):r.jsxs(r.Fragment,{children:[r.jsxs("div",{children:[r.jsxs("div",{className:"checkout-card",children:[r.jsxs("div",{className:"checkout-card__title",children:[r.jsx(od,{size:20})," Order Items"]}),e.map(N=>r.jsxs("div",{className:"checkout-item",children:[r.jsxs("div",{className:"checkout-item__info",children:[r.jsx("div",{className:"checkout-item__icon",children:b(N)?r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),r.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),r.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),r.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}):r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}),r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]})}),r.jsxs("div",{children:[r.jsx("p",{className:"checkout-item__name",children:N.name}),r.jsxs("p",{className:"checkout-item__meta",children:[r.jsx("span",{className:"checkout-item__badge",children:b(N)?"Service":"Product"}),r.jsxs("span",{children:["Qty: ",N.quantity," × ₱",N.price.toFixed(2)]})]})]})]}),r.jsxs("span",{className:"checkout-item__price",children:["₱",(N.price*N.quantity).toFixed(2)]})]},N.id))]}),r.jsxs("div",{className:"checkout-card",children:[r.jsxs("div",{className:"checkout-card__title",children:[r.jsx(qm,{size:20})," Customer Details"]}),r.jsxs("form",{className:"checkout-form",onSubmit:N=>N.preventDefault(),children:[r.jsxs("div",{className:"checkout-form__row",children:[r.jsxs("div",{className:"checkout-form__group",children:[r.jsx("label",{className:"checkout-form__label",children:"Full Name *"}),r.jsx("input",{className:"checkout-form__input",type:"text",name:"fullName",value:x.fullName,onChange:_,placeholder:"Juan Dela Cruz",required:!0})]}),r.jsxs("div",{className:"checkout-form__group",children:[r.jsx("label",{className:"checkout-form__label",children:"Phone Number *"}),r.jsx("input",{className:"checkout-form__input",type:"tel",name:"phone",value:x.phone,onChange:_,placeholder:"09XXXXXXXXX",required:!0})]})]}),r.jsxs("div",{className:"checkout-form__group",children:[r.jsx("label",{className:"checkout-form__label",children:"Email Address *"}),r.jsx("input",{className:"checkout-form__input",type:"email",name:"email",value:x.email,onChange:_,placeholder:"you@example.com",required:!0})]}),i==="delivery"&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"checkout-form__group",children:[r.jsx("label",{className:"checkout-form__label",children:"Street Address *"}),r.jsx("input",{className:"checkout-form__input",type:"text",name:"address",value:x.address,onChange:_,placeholder:"123 Main Street",required:!0})]}),r.jsxs("div",{className:"checkout-form__row",children:[r.jsxs("div",{className:"checkout-form__group",children:[r.jsx("label",{className:"checkout-form__label",children:"City *"}),r.jsx("input",{className:"checkout-form__input",type:"text",name:"city",value:x.city,onChange:_,placeholder:"Manila",required:!0})]}),r.jsxs("div",{className:"checkout-form__group",children:[r.jsx("label",{className:"checkout-form__label",children:"ZIP Code *"}),r.jsx("input",{className:"checkout-form__input",type:"text",name:"zip",value:x.zip,onChange:_,placeholder:"1000",required:!0})]})]})]}),r.jsxs("div",{className:"checkout-form__group",children:[r.jsx("label",{className:"checkout-form__label",children:"Order Notes (optional)"}),r.jsx("textarea",{className:"checkout-form__textarea",name:"notes",value:x.notes,onChange:_,placeholder:"Any special instructions..."})]})]})]})]}),r.jsx("div",{className:"checkout-summary",children:r.jsxs("div",{className:"checkout-card",children:[r.jsxs("div",{className:"checkout-card__title",children:[r.jsx(ad,{size:20})," Order Summary"]}),r.jsxs("div",{className:"checkout-options",children:[r.jsxs("label",{className:"checkout-option",children:[r.jsx("input",{type:"radio",name:"deliveryMethod",value:"delivery",checked:i==="delivery",onChange:()=>s("delivery"),disabled:!h&&m}),"Delivery (₱50)"]}),r.jsxs("label",{className:"checkout-option",children:[r.jsx("input",{type:"radio",name:"deliveryMethod",value:"pickup",checked:i==="pickup",onChange:()=>s("pickup")}),"Pickup (Free)"]})]}),r.jsxs("div",{className:"checkout-summary__row",children:[r.jsx("span",{children:"Subtotal"}),r.jsxs("span",{children:["₱",g.toFixed(2)]})]}),r.jsxs("div",{className:"checkout-summary__row",children:[r.jsx("span",{children:"Delivery Fee"}),r.jsx("span",{children:E>0?`₱${E.toFixed(2)}`:"Free"})]}),r.jsxs("div",{className:"checkout-summary__row checkout-summary__row--total",children:[r.jsx("span",{children:"Total"}),r.jsxs("span",{children:["₱",v.toFixed(2)]})]}),r.jsx("button",{className:"checkout-btn checkout-btn--primary",onClick:A,disabled:!c()||d,children:d?"Placing Order...":"Place Order"}),r.jsx("button",{className:"checkout-btn checkout-btn--secondary",onClick:a,children:"Back to Cart"})]})})]})})]}),r.jsx(cd,{isOpen:p,onClose:()=>f(!1),onConfirm:j,title:"Place Order",message:`Are you sure you want to place this order for ₱${v.toFixed(2)}?`,confirmText:"Place Order",cancelText:"Cancel"}),k&&r.jsx("div",{className:"success-overlay",children:r.jsxs("div",{className:"success-card",children:[r.jsx("div",{className:"success-card__icon",children:r.jsx(_m,{size:40})}),r.jsx("h2",{className:"success-card__title",children:"Order Placed!"}),r.jsx("p",{className:"success-card__text",children:"Thank you for your order. Your booking and items are being processed."}),r.jsxs("div",{className:"success-card__order",children:[r.jsxs("div",{className:"success-card__order-row",children:[r.jsx("span",{children:"Order ID"}),r.jsx("strong",{children:y})]}),r.jsxs("div",{className:"success-card__order-row",children:[r.jsx("span",{children:"Total"}),r.jsxs("strong",{children:["₱",v.toFixed(2)]})]}),r.jsxs("div",{className:"success-card__order-row",children:[r.jsx("span",{children:"Method"}),r.jsx("strong",{children:i==="delivery"?"Delivery":"Pickup"})]})]}),r.jsx("button",{className:"checkout-btn checkout-btn--primary",onClick:o,children:"Continue Shopping"})]})})]})},$p=({scrollToFaq:e,scrollToMap:t})=>{const a=B.useRef([]),n=B.useRef(null),o=B.useRef(null),[i,s]=B.useState(-1);B.useEffect(()=>{const d=new IntersectionObserver(u=>{u.forEach(p=>{p.isIntersecting&&p.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return a.current.forEach(u=>u&&d.observe(u)),()=>d.disconnect()},[]),B.useEffect(()=>{e&&n.current&&n.current.scrollIntoView({behavior:"smooth",block:"start"})},[e]),B.useEffect(()=>{t&&o.current&&o.current.scrollIntoView({behavior:"smooth",block:"start"})},[t]);const x=d=>{d&&!a.current.includes(d)&&a.current.push(d)},l=[{question:"What services do you offer?",answer:r.jsx(r.Fragment,{children:"We offer a comprehensive range of pet care services including boutique pet hotel & daycare, luxury grooming & spa, veterinary care (vaccinations), professional dog training, and in-store pet essentials."})},{question:"What are your service hours?",answer:r.jsx(r.Fragment,{children:r.jsxs("ul",{style:{paddingLeft:"1.25rem",margin:0,display:"flex",flexDirection:"column",gap:"0.75rem"},children:[r.jsxs("li",{children:[r.jsx("strong",{children:"Pawtel"})," (pet hotel and daycare) is open ",r.jsx("strong",{children:"24 hours"})," a day, even during the holidays. Walk-ins are encouraged between ",r.jsx("strong",{children:"9:00 A.M. to 6:00 P.M."})," Early check-in and late check-out fees apply earlier and beyond those times, respectively."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Pawlor"})," (luxury grooming & spa) is open daily, including holidays, from ",r.jsx("strong",{children:"10:00 A.M. to 7:00 P.M."})," While walk-ins are welcome, we encourage scheduling online through our ",r.jsx("strong",{children:"Book Now"})," page to ensure your space is reserved. A ",r.jsx("strong",{children:"₱100 non-refundable deposit"})," is required to secure your slot and will be deducted from your final bill."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Pawtect"})," (veterinary care) is open for vaccinations only and is scheduled by appointment."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Pawcademy"})," (dog training) hours are scheduled by appointment only."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Pawvide"})," (in-store pet essentials) is open from ",r.jsx("strong",{children:"9:00 A.M. to 6:00 P.M."})]})]})})},{question:"Do you also accept hourly stays?",answer:r.jsxs(r.Fragment,{children:["Yes, we do. Our daycare service offers hourly rates for both walk-ins and online bookings via our ",r.jsx("strong",{children:"Book Now"})," page."]})},{question:"Do you have any restrictions for accommodating pets?",answer:r.jsxs(r.Fragment,{children:[r.jsx("p",{style:{marginBottom:"0.75rem"},children:"Yes — this is to ensure all accommodated pets remain risk-free."}),r.jsx("p",{style:{marginBottom:"0.5rem",fontWeight:700,color:"var(--teal)"},children:"Key Restrictions:"}),r.jsxs("ul",{style:{paddingLeft:"1.25rem",margin:0,display:"flex",flexDirection:"column",gap:"0.4rem"},children:[r.jsxs("li",{children:["Pets with incomplete ",r.jsx("strong",{children:"vaccinations"})]}),r.jsxs("li",{children:["Pets with ticks, fleas, and other internal and external ",r.jsx("strong",{children:"parasites"})]}),r.jsxs("li",{children:["Pets with ",r.jsx("strong",{children:"illnesses"}),", ",r.jsx("strong",{children:"injuries"}),", and ",r.jsx("strong",{children:"ongoing medications"})]}),r.jsxs("li",{children:["Pets with extreme ",r.jsx("strong",{children:"aggression"})]}),r.jsxs("li",{children:["Pets who are ",r.jsx("strong",{children:"in heat"}),", ",r.jsx("strong",{children:"lactating"}),", or ",r.jsx("strong",{children:"pregnant"})]}),r.jsxs("li",{children:["Pets ",r.jsx("strong",{children:"younger than 6 months"})," old"]})]}),r.jsx("p",{style:{marginTop:"0.75rem"},children:"Pets over 10 years old require a quick safety assessment before their stay."})]})},{question:"Where are you located?",answer:r.jsxs(r.Fragment,{children:["Pawsitive is located on the ",r.jsx("strong",{children:"3rd Floor of Allianceland Tower, Paseo de Roxas cor. Dela Rosa St., Legazpi Village, Makati City"}),", an area surrounded by many nearby establishments including restaurants, wellness clinics, and other lifestyle destinations."]})},{question:"How can I book a service?",answer:r.jsxs(r.Fragment,{children:["You may book through our website's ",r.jsx("strong",{children:"Book Now"})," page or contact us directly through our ",r.jsx("strong",{children:"Facebook Messenger"})," for assistance."]})},{question:"Do you provide updates on our pets during their stay or visit?",answer:r.jsx(r.Fragment,{children:"Yes. We can provide scheduled updates, photos, or video calls upon the request of pet owners."})}];return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }
        .reveal-delay-1 { transition-delay: 0.1s; }
        .reveal-delay-2 { transition-delay: 0.2s; }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .about-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .about-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 5rem 2rem 6rem;
          text-align: center;
          overflow: hidden;
        }

        .about-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .about-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .about-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .about-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .about-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .about-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .about-hero__title {
          font-size: 3.2rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 1rem;
          letter-spacing: -1px;
        }

        .about-hero__title span { color: var(--gold); }

        .about-hero__subtitle {
          font-size: 1.15rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.7;
          max-width: 500px;
          margin: 0 auto;
        }

        /* Content */
        .about-content {
          max-width: 1100px;
          margin: 0 auto;
          padding: 4rem 2rem;
        }

        .about-tagline-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 3rem;
          text-align: center;
          box-shadow: var(--shadow-md);
          margin-bottom: 3rem;
          border: 1px solid rgba(0,0,0,0.04);
          position: relative;
          overflow: hidden;
        }

        .about-tagline-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--teal), var(--gold));
        }

        .about-tagline {
          font-size: 1.8rem;
          font-weight: 700;
          font-style: italic;
          color: var(--teal);
          margin-bottom: 1.25rem;
        }

        .about-tagline span { color: var(--gold); }

        .about-intro {
          font-size: 1.05rem;
          line-height: 1.8;
          color: var(--text-light);
          max-width: 800px;
          margin: 0 auto;
        }

        .about-sections {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          margin-bottom: 3rem;
        }

        .about-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2.5rem;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .about-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.2);
        }

        .about-card__icon {
          width: 52px;
          height: 52px;
          border-radius: 14px;
          background: rgba(201,169,110,0.12);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.25rem;
        }

        .about-card__title {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1rem;
        }

        .about-card__text {
          font-size: 1rem;
          line-height: 1.8;
          color: var(--text-light);
        }

        .about-contact__list {
          display: flex;
          flex-direction: column;
          gap: 0.875rem;
          margin-top: 1.5rem;
        }

        .about-contact__item {
          display: flex;
          align-items: flex-start;
          gap: 0.875rem;
          font-size: 0.95rem;
          line-height: 1.6;
          color: var(--text-light);
        }

        .about-contact__icon {
          width: 20px;
          height: 20px;
          color: var(--gold);
          flex-shrink: 0;
          margin-top: 2px;
        }

        .about-contact__label {
          font-weight: 700;
          color: var(--teal);
        }

        /* FAQ Section */
        .about-faq {
          margin-bottom: 3rem;
        }

        .about-faq__title {
          font-size: 1.6rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .about-faq__list {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .about-faq__item {
          background: var(--white);
          border-bottom: 1px solid rgba(201,169,110,0.35);
          transition: background 0.2s;
        }

        .about-faq__item:first-child {
          border-top: 1px solid rgba(201,169,110,0.35);
        }

        .about-faq__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          padding: 1.1rem 1.25rem;
          cursor: pointer;
          user-select: none;
        }

        .about-faq__question {
          font-size: 1.05rem;
          font-weight: 600;
          color: var(--teal);
          line-height: 1.4;
        }

        .about-faq__arrow {
          flex-shrink: 0;
          color: var(--gold);
          transition: transform 0.3s;
        }

        .about-faq__item--open .about-faq__arrow {
          transform: rotate(180deg);
        }

        .about-faq__body {
          max-height: 0;
          overflow: hidden;
          transition: max-height 0.35s ease, padding 0.35s ease;
          padding: 0 1.25rem;
        }

        .about-faq__item--open .about-faq__body {
          max-height: none;
          padding: 0 1.25rem 1.25rem;
        }

        .about-faq__answer {
          font-size: 0.98rem;
          line-height: 1.75;
          color: var(--text-light);
        }

        .about-faq__answer strong {
          color: var(--teal);
        }

        .about-faq__answer ul {
          list-style: disc;
        }

        .about-faq__answer li::marker {
          color: var(--gold);
        }

        /* Map Section */
        .about-map {
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          overflow: hidden;
          margin-bottom: 3rem;
          border: 1px solid rgba(0,0,0,0.04);
        }

        .about-map__header {
          padding: 1.75rem 2rem 0.5rem;
          text-align: center;
        }

        .about-map__title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--gold);
          margin-bottom: 0.25rem;
        }

        .about-map__subtitle {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.6;
        }

        .about-map__frame {
          width: 100%;
          height: 420px;
          border: none;
          display: block;
        }

        .about-map__footer {
          padding: 1rem 2rem 1.5rem;
          text-align: center;
        }

        .about-map__link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--teal);
          font-size: 0.95rem;
          font-weight: 600;
          text-decoration: none;
          transition: color 0.2s;
        }

        .about-map__link:hover {
          color: var(--gold);
        }

        .about-footer {
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
          border-radius: var(--radius-lg);
          padding: 2rem;
          text-align: center;
          position: relative;
          overflow: hidden;
        }

        .about-footer__text {
          font-size: 1.2rem;
          font-weight: 700;
          font-style: italic;
          color: var(--gold);
          letter-spacing: 0.5px;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 768px) {
          .about-hero__blob--1 { width: 250px; height: 250px; }
          .about-hero__blob--2 { width: 180px; height: 180px; }
          .about-content { padding: 3rem 1.5rem; }
          .about-tagline-card { padding: 2rem 1.5rem; }
          .about-tagline { font-size: 1.4rem; }
          .about-sections { grid-template-columns: 1fr; gap: 1.5rem; }
          .about-card { padding: 1.75rem; }
          .about-hero__title { font-size: 2.4rem; }
          .about-faq__title { font-size: 1.35rem; }
          .about-faq__question { font-size: 0.95rem; }
          .about-faq__answer { font-size: 0.9rem; }
          .about-faq__header { padding: 1rem; }
          .about-faq__item--open .about-faq__body { padding: 0 1rem 1rem; }
          .about-map__frame { height: 300px; }
          .about-map__header { padding: 1.25rem 1.5rem 0.25rem; }
          .about-map__footer { padding: 0.75rem 1.5rem 1.25rem; }
          .about-map__title { font-size: 1.25rem; }
        }
      `}),r.jsxs("div",{className:"about-page",children:[r.jsxs("section",{className:"about-hero",children:[r.jsxs("div",{className:"about-hero__bg",children:[r.jsx("div",{className:"about-hero__blob about-hero__blob--1"}),r.jsx("div",{className:"about-hero__blob about-hero__blob--2"})]}),r.jsxs("div",{className:"about-hero__content",children:[r.jsx("div",{className:"about-hero__label",children:"Get to Know Us"}),r.jsxs("h1",{className:"about-hero__title",children:["About ",r.jsx("span",{children:"Pawsitive"})]}),r.jsx("p",{className:"about-hero__subtitle",children:"Refined stays, professional care, and happy tails in the heart of Makati City."})]})]}),r.jsxs("main",{className:"about-content",children:[r.jsxs("div",{className:"about-tagline-card reveal",ref:x,children:[r.jsxs("p",{className:"about-tagline",children:["Where Every Paw is ",r.jsx("span",{children:"Family"}),"."]}),r.jsx("p",{className:"about-intro",children:"Located in the heart of Makati, Pawsitive is a boutique pet hotel and wellness hub designed for the modern pet parent. We believe that pet care should be more than just a service — it should be a refined experience. From boutique-style stays to professional clinical care, we provide a sanctuary where safety, comfort, and style meet."})]}),r.jsxs("div",{className:"about-sections",children:[r.jsxs("div",{className:"about-card reveal reveal-delay-1",ref:x,children:[r.jsx("div",{className:"about-card__icon",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"}),r.jsx("path",{d:"M12 7v5l3 3"})]})}),r.jsx("h2",{className:"about-card__title",children:"Our Philosophy"}),r.jsx("p",{className:"about-card__text",children:`At Pawsitive, we understand that your pets are your "pawbabies." That's why we've moved away from the traditional kennel model, opting instead for a structured, calm, and sophisticated environment. Whether your pet is here for a weekend getaway in our hotel or a foundational session at our Academy, they receive personalized attention from handlers who truly care.`})]}),r.jsxs("div",{className:"about-card reveal reveal-delay-2",ref:x,children:[r.jsx("div",{className:"about-card__icon",children:r.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})})}),r.jsx("h2",{className:"about-card__title",children:"Connect With Us"}),r.jsx("p",{className:"about-card__text",children:"Experience the Pawsitive difference. Whether you need a ride to the clinic or a luxury stay for your furry friend, we are here to help."}),r.jsxs("div",{className:"about-contact__list",children:[r.jsxs("div",{className:"about-contact__item",children:[r.jsxs("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),r.jsxs("span",{children:[r.jsx("span",{className:"about-contact__label",children:"Location:"})," 3/F, Allianceland Tower, Paseo de Roxas cor. Dela Rosa St, Legazpi Village, Makati, Philippines, 1200"]})]}),r.jsxs("div",{className:"about-contact__item",children:[r.jsx("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),r.jsxs("span",{children:[r.jsx("span",{className:"about-contact__label",children:"Phone:"})," 0956 274 8619"]})]}),r.jsxs("div",{className:"about-contact__item",children:[r.jsxs("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),r.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),r.jsxs("span",{children:[r.jsx("span",{className:"about-contact__label",children:"Email:"})," pawsitivemakati@gmail.com"]})]}),r.jsxs("div",{className:"about-contact__item",children:[r.jsxs("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"10"}),r.jsx("path",{d:"M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"})]}),r.jsxs("span",{children:[r.jsx("span",{className:"about-contact__label",children:"Socials:"})," @pawsitivemakati"]})]})]})]})]}),r.jsxs("section",{className:"about-faq reveal",ref:d=>{x(d),n.current=d},children:[r.jsx("h2",{className:"about-faq__title",children:"FAQ — General Questions"}),r.jsx("div",{className:"about-faq__list",children:l.map((d,u)=>r.jsxs("div",{className:`about-faq__item ${i===u?"about-faq__item--open":""}`,onClick:()=>s(i===u?-1:u),children:[r.jsxs("div",{className:"about-faq__header",children:[r.jsx("span",{className:"about-faq__question",children:d.question}),r.jsx("svg",{className:"about-faq__arrow",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"6 9 12 15 18 9"})})]}),r.jsx("div",{className:"about-faq__body",children:r.jsx("div",{className:"about-faq__answer",children:d.answer})})]},u))})]}),r.jsxs("section",{className:"about-map reveal",ref:d=>{x(d),o.current=d},children:[r.jsxs("div",{className:"about-map__header",children:[r.jsx("h2",{className:"about-map__title",children:"Check us in Google Maps"}),r.jsx("p",{className:"about-map__subtitle",children:"3/F, Allianceland Tower, Paseo de Roxas cor. Dela Rosa St, Legazpi Village, Makati"})]}),r.jsx("iframe",{className:"about-map__frame",src:"https://maps.google.com/maps?q=Pawsitive+Makati+City&t=k&z=17&ie=UTF8&iwloc=&output=embed",title:"Pawsitive Makati City Location",allowFullScreen:!0,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),r.jsx("div",{className:"about-map__footer",children:r.jsxs("a",{className:"about-map__link",href:"https://maps.app.goo.gl/v4FNhWtxSbP2wMyy5",target:"_blank",rel:"noopener noreferrer",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),r.jsx("polyline",{points:"15 3 21 3 21 9"}),r.jsx("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),"Open in Google Maps"]})})]}),r.jsx("div",{className:"about-footer",children:r.jsx("p",{className:"about-footer__text",children:"Refined Stays. Professional Care. Happy Tails."})})]})]})]})},ya=({type:e,...t})=>{const a=(e||"").toLowerCase();return a.includes("cat")?r.jsx(oa,{...t}):a.includes("bird")?r.jsx(im,{...t}):a.includes("rabbit")||a.includes("bunny")?r.jsx(ap,{...t}):a.includes("hamster")||a.includes("rodent")?r.jsx(op,{...t}):a.includes("fish")?r.jsx(Pm,{...t}):r.jsx(wt,{...t})},Hp=["Akita","American Shorthair","Australian Shepherd","Abyssinian","Beagle","Bichon Frise","Birman","Bombay","Border Collie","Boxer","Brittany Spaniel","Bulldog","Burmese","Chihuahua","Chow Chow","Cocker Spaniel","Cornish Rex","Corgi","Dachshund","Dalmatian","Devon Rex","Doberman Pinscher","Egyptian Mau","Exotic Shorthair","German Shepherd","Golden Retriever","Great Dane","Greyhound","Husky","Jack Russell Terrier","Korat","Lhasa Apso","LaPerm","Labrador Retriever","Maltese","Mastiff","Maine Coon","Miniature Pinscher","Newfoundland","Ocicat","Papillon","Peterbald","Pitbull","Pomeranian","Poodle","Pug","Ragdoll","Ragamuffin","Rottweiler","Russian Blue","Saint Bernard","Samoyed","Savannah","Schnauzer","Scottish Fold","Selkirk Rex","Shar Pei","Shiba Inu","Shih Tzu","Siberian","Siamese","Singapura","Sphynx","Tonkinese","Turkish Angora","Turkish Van","Yorkshire Terrier"].sort(),qp=["Abyssinian","American Shorthair","Ocicat","Balinese","Bengal","Birman","Bombay","British Shorthair","Burmese","Cornish Rex","Cymric","Devon Rex","Egyptian Mau","Exotic Shorthair","Javanese","Korat","LaPerm","Lhasa Apso","Maine Coon","Manx","Norwegian Forest Cat","Persian","Peterbald","Ragamuffin","Ragdoll","Russian Blue","Savannah","Scottish Fold","Selkirk Rex","Shar Pei","Shiba Inu","Shih Tzu","Siberian","Siamese","Singapura","Sphynx","Tonkinese","Turkish Angora","Turkish Van","Ragdoll"].sort(),Gp=({pets:e=[],onAddPet:t,onViewPet:a,onBack:n})=>{const[o,i]=B.useState(null),[s,x]=B.useState(!1),[l,d]=B.useState(null),[u,p]=B.useState(!1),[f,k]=B.useState({name:"",breed:"",birthdate:"",age:"",sex:"",weight:"",vaccinationRecords:"",dietaryRestrictions:"",allergies:"",medications:"",disability:"",image:"",qrCode:"",temperament:"",triggers:"",socialPreference:"",compatibility:"",room:"",kennelNo:"",ownerName:"",contactNo:""}),C=()=>{x(!0)},y=j=>{d(j),x(!1),p(!0),k({...f,type:j})},w=j=>{const{name:N,value:S}=j.target;k({...f,[N]:S})},h=j=>{const N=j.target.value.replace(/\D/g,"").slice(0,11);k({...f,contactNo:N})},m=j=>{const{name:N,files:S}=j.target;if(S&&S[0]){const O=new FileReader;O.onload=U=>{k(F=>({...F,[N]:U.target.result}))},O.readAsDataURL(S[0])}},g=()=>{if(["name","breed","birthdate","age","sex","weight","vaccinationRecords","dietaryRestrictions","allergies","medications","disability","temperament","triggers","socialPreference","compatibility","ownerName","contactNo"].filter(U=>!f[U]).length>0){alert("Please fill in all required fields");return}if(!/^\d{11}$/.test(f.contactNo)){alert("Contact number must be exactly 11 digits");return}const S=`PET-${Math.random().toString(36).substr(2,9).toUpperCase()}`,O=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`Pet ID: ${S} | Name: ${f.name}`)}`;t&&t({...f,id:S,qrCode:O,type:l}),p(!1),d(null),k({name:"",breed:"",birthdate:"",age:"",sex:"",weight:"",vaccinationRecords:"",dietaryRestrictions:"",allergies:"",medications:"",disability:"",image:"",qrCode:"",temperament:"",triggers:"",socialPreference:"",compatibility:"",room:"",kennelNo:"",ownerName:"",contactNo:""})},E=()=>{p(!1),d(null)},v=e,b=e.length===0,c=B.useRef(null),_=B.useRef([]);B.useEffect(()=>(c.current=new IntersectionObserver(j=>{j.forEach(N=>{N.isIntersecting&&N.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"}),_.current.forEach(j=>j&&c.current.observe(j)),()=>{var j;(j=c.current)==null||j.disconnect(),c.current=null}),[]);const A=j=>{j&&!_.current.includes(j)&&(_.current.push(j),c.current&&c.current.observe(j))};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .mypet-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .mypet-hero {
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5.5rem;
          position: relative;
          overflow: hidden;
          text-align: center;
        }

        .mypet-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .mypet-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .mypet-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .mypet-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .mypet-hero__content {
          position: relative;
          z-index: 1;
          animation: fadeInUp 0.8s ease-out;
        }

        .mypet-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .mypet-hero__title {
          font-size: 2.8rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
          letter-spacing: -0.5px;
        }

        .mypet-hero__title span { color: var(--gold); }

        .mypet-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          max-width: 450px;
          margin: 0 auto;
          line-height: 1.5;
        }

        /* Wave */
        .mypet-wave {
          display: block;
          width: 100%;
          height: 50px;
          background: var(--cream);
          position: relative;
          margin-top: -1px;
        }

        .mypet-wave svg {
          position: absolute;
          top: -49px;
          left: 0;
          width: 100%;
          height: 50px;
        }

        /* Content */
        .mypet-content {
          max-width: 1100px;
          margin: 0 auto;
          padding: 2rem 2rem 4rem;
        }

        /* Section Header */
        .mypet-section__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.25rem;
        }

        .mypet-section__title {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--teal);
        }

        .mypet-add-btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.55rem 1.25rem;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
          display: flex;
          align-items: center;
          gap: 0.4rem;
        }

        .mypet-add-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201,169,110,0.4);
        }

        /* Pet Grid */
        .mypet-grid {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .pet-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
          position: relative;
          display: flex;
          align-items: center;
          padding: 1rem 1.5rem;
          gap: 1.5rem;
        }

        .pet-card:hover {
          transform: translateY(-3px);
          box-shadow: var(--shadow-md);
          border-color: rgba(201,169,110,0.15);
        }

        .pet-card__image {
          width: 80px;
          height: 80px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--cream), #f0ece4);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2.5rem;
          flex-shrink: 0;
          border: 2px solid rgba(11,60,63,0.08);
          overflow: hidden;
        }

        .pet-card__image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pet-card__info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .pet-card__name {
          font-size: 1.35rem;
          font-weight: 800;
          color: var(--text);
          line-height: 1.2;
          overflow-wrap: break-word;
          word-break: break-word;
        }

        .pet-card__breed {
          font-size: 0.95rem;
          color: var(--text-light);
          font-weight: 500;
        }

        .pet-card__id {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1rem;
          color: var(--text);
          font-weight: 500;
        }

        .pet-card__id-label {
          color: var(--text-light);
          font-weight: 400;
        }

        .pet-card__qr {
          width: 80px;
          height: 80px;
          border-radius: var(--radius-sm);
          background: var(--white);
          border: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
        }

        .pet-card__qr img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .pet-card__qr-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: repeating-linear-gradient(
            45deg,
            #f8f8f8,
            #f8f8f8 4px,
            #eeeeee 4px,
            #eeeeee 8px
          );
          color: var(--text-muted);
        }

        .pet-card__qr-placeholder svg {
          width: 32px;
          height: 32px;
          opacity: 0.5;
        }

        /* Add Pet Card */
        .form-section__content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-section__content--full {
          grid-template-columns: 1fr;
        }

        @media (max-width: 600px) {
          .form-section__content {
            grid-template-columns: 1fr;
          }
        }

        .add-pet-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          border: 2px dashed rgba(0,0,0,0.12);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          padding: 2rem;
          min-height: clamp(180px, 25vh, 260px);
          cursor: pointer;
          transition: all 0.4s;
        }

        .add-pet-card:hover {
          border-color: var(--gold);
          background: rgba(201,169,110,0.04);
          transform: translateY(-4px);
          box-shadow: var(--shadow-md);
        }

        .add-pet-card__icon {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, rgba(201,169,110,0.12), rgba(201,169,110,0.05));
          border-radius: var(--radius-sm);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          transition: all 0.3s;
        }

        .add-pet-card:hover .add-pet-card__icon {
          background: var(--gold);
          color: var(--white);
        }

        .add-pet-card__text {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text);
        }

        .add-pet-card__sub {
          font-size: 0.8rem;
          color: var(--text-light);
          text-align: center;
        }

        /* Empty State */
        .mypet-empty {
          text-align: center;
          padding: 3rem 1.5rem;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          max-width: 480px;
          margin: 0 auto;
        }

        .mypet-empty__art {
          font-size: 4rem;
          margin-bottom: 1rem;
          opacity: 0.9;
        }

        .mypet-empty__title {
          font-size: 1.3rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .mypet-empty__text {
          font-size: 0.95rem;
          color: var(--text-light);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }

        .mypet-empty__btn {
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.75rem 2rem;
          font-size: 1rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .mypet-empty__btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201,169,110,0.4);
        }

        @media (max-width: 600px) {
          .mypet-hero { padding: 3rem 1.25rem 4rem; }
          .mypet-hero__title { font-size: 2rem; }
          .mypet-content { padding: 1.5rem 1.25rem 3rem; }
          .pet-card {
            padding: 1rem;
            gap: 1rem;
          }
          .pet-card__image,
          .pet-card__qr {
            width: 64px;
            height: 64px;
          }
          .pet-card__name {
            font-size: 1.1rem;
          }
          .pet-card__id {
            font-size: 0.9rem;
          }
        }

        /* Modal Overlay */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.3s ease-out;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        /* Pet Type Selection Modal */
        .pet-type-modal {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          max-width: 500px;
          width: 90%;
          box-shadow: var(--shadow-lg);
          animation: slideUp 0.3s ease-out;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        @keyframes slideUp {
          from { transform: translateY(30px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .pet-type-modal__title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1.5rem;
          text-align: center;
        }

        .pet-type-modal__options {
          display: flex;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .pet-type-option {
          flex: 1;
          padding: 1.5rem;
          border: 2px solid #e0e0e0;
          border-radius: var(--radius-md);
          cursor: pointer;
          transition: all 0.3s;
          text-align: center;
          background: var(--white);
        }

        .pet-type-option:hover {
          border-color: var(--gold);
          background: rgba(201, 169, 110, 0.05);
        }

        .pet-type-option__emoji {
          font-size: 2.5rem;
          display: block;
          margin-bottom: 0.5rem;
        }

        .pet-type-option__label {
          font-weight: 600;
          color: var(--text);
        }

        .pet-type-modal__actions {
          display: flex;
          gap: 1rem;
        }

        .modal-btn {
          flex: 1;
          padding: 0.75rem;
          border-radius: 999px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.95rem;
        }

        .modal-btn--primary {
          background: var(--gold);
          color: var(--teal-dark);
        }

        .modal-btn--primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201, 169, 110, 0.4);
        }

        .modal-btn--secondary {
          background: #f0f0f0;
          color: var(--text);
        }

        .modal-btn--secondary:hover {
          background: #e0e0e0;
        }

        /* Pet Form Modal */
        .pet-form-modal {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          max-width: 700px;
          width: 90%;
          max-height: 90vh;
          overflow-y: auto;
          box-shadow: var(--shadow-lg);
          animation: slideUp 0.3s ease-out;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .pet-form-modal__header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .pet-form-modal__title {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--teal);
        }

        .pet-form-modal__close {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: #ccc;
        }

        .pet-form-modal__close:hover {
          color: var(--text);
        }

        .pet-form-avatar {
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .pet-form-avatar__preview {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: var(--cream);
          border: 2px dashed rgba(11, 60, 63, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          overflow: hidden;
          position: relative;
        }

        .pet-form-avatar__preview img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .pet-form-avatar__input {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          opacity: 0;
          cursor: pointer;
          z-index: 2;
        }

        .pet-form-avatar__label {
          margin-top: 0.75rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--teal);
          cursor: pointer;
        }

        .form-section {
          margin-bottom: 1.5rem;
        }

        .form-section__title {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--teal);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 1rem;
          display: block;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .form-group {
          display: flex;
          flex-direction: column;
        }

        .form-group__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text);
          margin-bottom: 0.4rem;
        }

        .form-group__input,
        .form-group__select {
          padding: 0.6rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-family: inherit;
          font-size: 0.9rem;
          color: var(--text);
          background-color: #fff;
          transition: all 0.2s ease;
        }

        .form-group__select {
          cursor: pointer;
          appearance: none;
          background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%230b3c3f' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
          background-repeat: no-repeat;
          background-position: right 0.5rem center;
          background-size: 1.5em 1.5em;
          padding-right: 2.5rem;
        }

        .form-group__input:focus,
        .form-group__select:focus {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.1);
        }

        .pet-form-modal__actions {
          display: flex;
          gap: 1rem;
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid #e0e0e0;
        }

        .pet-form-modal__action-btn {
          flex: 1;
          padding: 0.8rem;
          border-radius: 999px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.95rem;
        }

        .pet-form-modal__action-btn--save {
          background: var(--gold);
          color: var(--teal-dark);
        }

        .pet-form-modal__action-btn--save:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(201, 169, 110, 0.4);
        }

        .pet-form-modal__action-btn--cancel {
          background: #f0f0f0;
          color: var(--text);
        }

        .pet-form-modal__action-btn--cancel:hover {
          background: #e0e0e0;
        }
      `}),r.jsxs("div",{className:"mypet-page",children:[r.jsxs("div",{className:"mypet-hero",children:[r.jsxs("div",{className:"mypet-hero__bg",children:[r.jsx("div",{className:"mypet-hero__blob mypet-hero__blob--1"}),r.jsx("div",{className:"mypet-hero__blob mypet-hero__blob--2"})]}),r.jsxs("div",{className:"mypet-hero__content",children:[r.jsx("div",{className:"mypet-hero__label",children:"Your Companions"}),r.jsxs("h1",{className:"mypet-hero__title",children:["My Pets ",r.jsx("span",{children:r.jsx(Nr,{size:48})})]}),r.jsx("p",{className:"mypet-hero__subtitle",children:b?"Your furry family starts here. Add your first pet!":"Keep track of your companions, appointments, and health."})]})]}),r.jsx("div",{className:"mypet-wave",children:r.jsx("svg",{viewBox:"0 0 1440 50",preserveAspectRatio:"none",children:r.jsx("path",{fill:"#faf8f5",d:"M0,30 C360,60 720,10 1080,35 C1260,48 1380,45 1440,35 L1440,50 L0,50 Z"})})}),r.jsx("div",{className:"mypet-content",children:b?r.jsxs("div",{className:"mypet-empty reveal",ref:A,children:[r.jsxs("div",{className:"mypet-empty__art",children:[r.jsx(wt,{size:64}),r.jsx(oa,{size:64})]}),r.jsx("h2",{className:"mypet-empty__title",children:"No pets yet"}),r.jsx("p",{className:"mypet-empty__text",children:"Add your pet to keep track of their health, appointments, and services all in one place."}),r.jsx("button",{className:"mypet-empty__btn",onClick:C,"data-require-auth":"true",children:"Add Your First Pet"})]}):r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"mypet-section__header",children:[r.jsx("h2",{className:"mypet-section__title",children:"Your Companions"}),r.jsxs("button",{className:"mypet-add-btn",onClick:C,"data-require-auth":"true",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",children:[r.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]}),"Add Pet"]})]}),r.jsxs("div",{className:"mypet-grid",children:[v.map(j=>r.jsxs("div",{className:"pet-card reveal",ref:A,onClick:()=>a(j),children:[r.jsx("div",{className:"pet-card__image",children:j.image?r.jsx("img",{src:j.image,alt:j.name}):r.jsx(ya,{type:j.type,size:40})}),r.jsxs("div",{className:"pet-card__info",children:[r.jsx("div",{className:"pet-card__name",children:j.name}),r.jsxs("div",{className:"pet-card__breed",children:["Breed: ",j.breed]})]}),r.jsxs("div",{className:"pet-card__id",children:[r.jsx("span",{className:"pet-card__id-label",children:"ID:"}),r.jsx("span",{children:j.id})]}),r.jsx("div",{className:"pet-card__qr",children:j.qrCode?r.jsx("img",{src:j.qrCode,alt:"QR Code"}):r.jsx("div",{className:"pet-card__qr-placeholder",children:r.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"})]})})})]},j.id)),r.jsxs("div",{className:"add-pet-card",onClick:C,"data-require-auth":"true",children:[r.jsx("div",{className:"add-pet-card__icon",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",children:[r.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]})}),r.jsx("span",{className:"add-pet-card__text",children:"Add Pet"}),r.jsx("span",{className:"add-pet-card__sub",children:"Register a new companion"})]})]})]})})]}),s&&r.jsx("div",{className:"modal-overlay",onClick:()=>x(!1),children:r.jsxs("div",{className:"pet-type-modal",onClick:j=>j.stopPropagation(),children:[r.jsx("h2",{className:"pet-type-modal__title",children:"What type of pet are you adding?"}),r.jsxs("div",{className:"pet-type-modal__options",children:[r.jsxs("div",{className:"pet-type-option",onClick:()=>y("Dog"),children:[r.jsx("span",{className:"pet-type-option__emoji",children:r.jsx(wt,{size:40})}),r.jsx("span",{className:"pet-type-option__label",children:"Dog"})]}),r.jsxs("div",{className:"pet-type-option",onClick:()=>y("Cat"),children:[r.jsx("span",{className:"pet-type-option__emoji",children:r.jsx(oa,{size:40})}),r.jsx("span",{className:"pet-type-option__label",children:"Cat"})]})]}),r.jsx("div",{className:"pet-type-modal__actions",children:r.jsx("button",{className:"modal-btn modal-btn--secondary",onClick:()=>x(!1),children:"Cancel"})})]})}),u&&r.jsx("div",{className:"modal-overlay",onClick:E,children:r.jsxs("div",{className:"pet-form-modal",onClick:j=>j.stopPropagation(),children:[r.jsxs("div",{className:"pet-form-modal__header",children:[r.jsxs("h2",{className:"pet-form-modal__title",children:["Add ",l]}),r.jsx("button",{className:"pet-form-modal__close",onClick:E,children:"✕"})]}),r.jsxs("div",{className:"pet-form-avatar",children:[r.jsxs("div",{className:"pet-form-avatar__preview",children:[f.image?r.jsx("img",{src:f.image,alt:"Pet preview"}):r.jsx("span",{children:l?l==="Cat"?r.jsx(oa,{size:48}):r.jsx(wt,{size:48}):r.jsx(Nr,{size:48})}),r.jsx("input",{type:"file",id:"pet-image-input",className:"pet-form-avatar__input",name:"image",accept:"image/*",onChange:m})]}),r.jsx("label",{htmlFor:"pet-image-input",className:"pet-form-avatar__label",children:"Upload Profile Picture"})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("label",{className:"form-section__title",children:"Physical & Health Records"}),r.jsxs("div",{className:"form-section__content",children:[r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Pet Name ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"name",value:f.name,onChange:w,placeholder:"e.g., Bella",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Breed ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsxs("select",{className:"form-group__select",name:"breed",value:f.breed,onChange:w,required:!0,children:[r.jsx("option",{value:"",children:"-- Select a Breed --"}),(l==="Dog"?Hp:qp).map(j=>r.jsx("option",{value:j,children:j},j))]})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Birthdate ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"date",className:"form-group__input",name:"birthdate",value:f.birthdate,onChange:w,required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Age ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"age",value:f.age,onChange:w,placeholder:"e.g., 4 months",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Sex ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsxs("select",{className:"form-group__select",name:"sex",value:f.sex,onChange:w,required:!0,children:[r.jsx("option",{value:"",children:"Select"}),r.jsx("option",{value:"Male",children:"Male"}),r.jsx("option",{value:"Female",children:"Female"})]})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Weight ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"weight",value:f.weight,onChange:w,placeholder:"e.g., 8 lbs",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Vaccination Records ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"vaccinationRecords",value:f.vaccinationRecords,onChange:w,placeholder:"e.g., None",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Dietary Restrictions ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"dietaryRestrictions",value:f.dietaryRestrictions,onChange:w,placeholder:"e.g., None",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Allergies ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"allergies",value:f.allergies,onChange:w,placeholder:"e.g., None",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Disability ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"disability",value:f.disability,onChange:w,placeholder:"e.g., None",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Medications ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"medications",value:f.medications,onChange:w,placeholder:"e.g., Vitamins",required:!0})]})]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("label",{className:"form-section__title",children:"Behavioral & Conflict-Aware"}),r.jsxs("div",{className:"form-section__content",children:[r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Temperament ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"temperament",value:f.temperament,onChange:w,placeholder:"e.g., Amicous",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Triggers ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"triggers",value:f.triggers,onChange:w,placeholder:"e.g., Loud Noise",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Social Preference ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"socialPreference",value:f.socialPreference,onChange:w,placeholder:"e.g., Solo",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Compatibility ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"compatibility",value:f.compatibility,onChange:w,placeholder:"e.g., Dogs",required:!0})]})]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("label",{className:"form-section__title",children:"Contact Details"}),r.jsxs("div",{className:"form-section__content",children:[r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Owner's Name ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"ownerName",value:f.ownerName,onChange:w,placeholder:"e.g., Paolo De Jesus",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Contact No. ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"tel",className:"form-group__input",name:"contactNo",value:f.contactNo,onChange:h,placeholder:"e.g., 09123456789",maxLength:11,pattern:"\\d{11}",required:!0})]})]})]}),r.jsxs("div",{className:"pet-form-modal__actions",children:[r.jsx("button",{className:"pet-form-modal__action-btn pet-form-modal__action-btn--save",onClick:g,children:"Save"}),r.jsx("button",{className:"pet-form-modal__action-btn pet-form-modal__action-btn--cancel",onClick:E,children:"Cancel"})]})]})})]})},Qp=({pet:e,onBack:t,onDelete:a,isAuthenticated:n,userMenuItems:o})=>{const[i,s]=B.useState(!1);if(!e)return null;const x=()=>{s(!0)},l=()=>{s(!1),a&&a(e),t&&t()},d=()=>{s(!1)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --danger: #e76f51;
          --danger-dark: #c0532f;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-lg: 24px;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .petprofile-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }

        .petprofile-hero {
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 2rem;
          position: relative;
          overflow: hidden;
        }

        .petprofile-hero__back {
          position: absolute;
          top: 1.5rem;
          left: 1.5rem;
          background: rgba(255,255,255,0.12);
          border: 1px solid rgba(255,255,255,0.2);
          color: var(--white);
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
        }

        .petprofile-hero__back:hover {
          background: rgba(255,255,255,0.25);
          transform: translateX(-3px);
        }

        .petprofile-hero__delete {
          position: absolute;
          top: 1.5rem;
          right: 1.5rem;
          background: rgba(231,111,81,0.18);
          border: 1px solid rgba(231,111,81,0.4);
          color: #ffd9cc;
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
        }

        .petprofile-hero__delete:hover {
          background: var(--danger);
          color: var(--white);
          border-color: var(--danger);
        }

        .petprofile-hero__content {
          max-width: 720px;
          margin: 0 auto;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          position: relative;
          z-index: 1;
        }

        .petprofile-hero__image {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          background: var(--white);
          border: 4px solid rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          flex-shrink: 0;
          overflow: hidden;
        }

        .petprofile-hero__image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .petprofile-hero__info {
          flex: 0 1 auto;
          min-width: 180px;
        }

        .petprofile-hero__title {
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 0.25rem;
        }

        .petprofile-hero__breed {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.85);
          margin-bottom: 0.5rem;
        }

        .petprofile-hero__id {
          font-size: 1rem;
          color: rgba(255,255,255,0.7);
          font-weight: 500;
        }

        .petprofile-hero__qr {
          width: 100px;
          height: 100px;
          border-radius: var(--radius-sm);
          background: var(--white);
          border: 1px solid rgba(255,255,255,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          overflow: hidden;
        }

        .petprofile-hero__qr img {
          width: 100%;
          height: 100%;
          object-fit: contain;
        }

        .petprofile-hero__qr-placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: repeating-linear-gradient(
            45deg,
            #f8f8f8,
            #f8f8f8 4px,
            #eeeeee 4px,
            #eeeeee 8px
          );
          color: var(--text-muted);
        }

        .petprofile-hero__qr-placeholder svg {
          width: 40px;
          height: 40px;
          opacity: 0.5;
        }

        .petprofile-container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
        }

        .petprofile-content {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          animation: slideUp 0.3s ease-out;
        }

        .petprofile-section {
          padding: 2rem;
          border-bottom: 1px solid #e0e0e0;
        }

        .petprofile-section:last-child {
          border-bottom: none;
        }

        .petprofile-section__title {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 2px solid var(--gold);
        }

        .petprofile-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }

        .petprofile-item {
          display: flex;
          flex-direction: column;
        }

        .petprofile-item__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.4rem;
        }

        .petprofile-item__value {
          font-size: 1rem;
          color: var(--text);
          font-weight: 500;
        }

        /* Delete Confirmation Modal */
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.6);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.3s ease-out;
        }

        .delete-confirm-modal {
          background: var(--white);
          border-radius: var(--radius-lg);
          padding: 2rem;
          max-width: 420px;
          width: 90%;
          box-shadow: var(--shadow-lg);
          animation: slideUp 0.3s ease-out;
          text-align: center;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .delete-confirm-modal__icon {
          width: 64px;
          height: 64px;
          margin: 0 auto 1rem;
          border-radius: 50%;
          background: rgba(231,111,81,0.1);
          color: var(--danger);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .delete-confirm-modal__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .delete-confirm-modal__text {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }

        .delete-confirm-modal__text strong {
          color: var(--text);
        }

        .delete-confirm-modal__actions {
          display: flex;
          gap: 0.75rem;
        }

        .modal-btn {
          flex: 1;
          padding: 0.75rem;
          border-radius: 999px;
          font-weight: 600;
          border: none;
          cursor: pointer;
          transition: all 0.3s;
          font-size: 0.95rem;
          font-family: inherit;
        }

        .modal-btn--danger {
          background: var(--danger);
          color: var(--white);
        }

        .modal-btn--danger:hover {
          background: var(--danger-dark);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(231,111,81,0.4);
        }

        .modal-btn--secondary {
          background: #f0f0f0;
          color: var(--text);
        }

        .modal-btn--secondary:hover {
          background: #e0e0e0;
        }

        @media (max-width: 768px) {
          .petprofile-grid {
            grid-template-columns: 1fr;
          }
          .petprofile-hero__content {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
          .petprofile-hero__image {
            width: 100px;
            height: 100px;
          }
          .petprofile-hero__qr {
            width: 80px;
            height: 80px;
          }
          .petprofile-hero__title {
            font-size: 2rem;
          }
          .petprofile-container {
            padding: 1rem;
          }
          .petprofile-section {
            padding: 1.5rem;
          }
          .petprofile-hero__delete span {
            display: none;
          }
        }
      `}),r.jsxs("div",{className:"petprofile-page",children:[r.jsxs("div",{className:"petprofile-hero",children:[r.jsx("button",{className:"petprofile-hero__back",onClick:t,children:"← Back"}),r.jsxs("button",{className:"petprofile-hero__delete",onClick:x,children:[r.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("polyline",{points:"3 6 5 6 21 6"}),r.jsx("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),r.jsx("path",{d:"M10 11v6"}),r.jsx("path",{d:"M14 11v6"}),r.jsx("path",{d:"M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"})]}),r.jsx("span",{children:"Delete"})]}),r.jsxs("div",{className:"petprofile-hero__content",children:[r.jsx("div",{className:"petprofile-hero__image",children:e.image?r.jsx("img",{src:e.image,alt:e.name}):r.jsx(ya,{type:e.type,size:80})}),r.jsxs("div",{className:"petprofile-hero__info",children:[r.jsx("h1",{className:"petprofile-hero__title",children:e.name}),r.jsxs("p",{className:"petprofile-hero__breed",children:["Breed: ",e.breed]}),r.jsxs("p",{className:"petprofile-hero__id",children:["ID: ",e.id]})]}),r.jsx("div",{className:"petprofile-hero__qr",children:e.qrCode?r.jsx("img",{src:e.qrCode,alt:"QR Code"}):r.jsx("div",{className:"petprofile-hero__qr-placeholder",children:r.jsxs("svg",{width:"40",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"})]})})})]})]}),r.jsx("div",{className:"petprofile-container",children:r.jsxs("div",{className:"petprofile-content",children:[r.jsxs("div",{className:"petprofile-section",children:[r.jsx("h2",{className:"petprofile-section__title",children:"Basic Information"}),r.jsxs("div",{className:"petprofile-grid",children:[r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Pet ID"}),r.jsx("span",{className:"petprofile-item__value",children:e.id})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Breed"}),r.jsx("span",{className:"petprofile-item__value",children:e.breed})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Birthdate"}),r.jsx("span",{className:"petprofile-item__value",children:e.birthdate})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Age"}),r.jsx("span",{className:"petprofile-item__value",children:e.age})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Sex"}),r.jsx("span",{className:"petprofile-item__value",children:e.sex})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Weight"}),r.jsx("span",{className:"petprofile-item__value",children:e.weight})]})]})]}),r.jsxs("div",{className:"petprofile-section",children:[r.jsx("h2",{className:"petprofile-section__title",children:"Health Information"}),r.jsxs("div",{className:"petprofile-grid",children:[r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Vaccination Records"}),r.jsx("span",{className:"petprofile-item__value",children:e.vaccinationRecords})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Dietary Restrictions"}),r.jsx("span",{className:"petprofile-item__value",children:e.dietaryRestrictions})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Allergies"}),r.jsx("span",{className:"petprofile-item__value",children:e.allergies})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Medications"}),r.jsx("span",{className:"petprofile-item__value",children:e.medications})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Disability"}),r.jsx("span",{className:"petprofile-item__value",children:e.disability||"None"})]})]})]}),r.jsxs("div",{className:"petprofile-section",children:[r.jsx("h2",{className:"petprofile-section__title",children:"Behavioral Information"}),r.jsxs("div",{className:"petprofile-grid",children:[r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Temperament"}),r.jsx("span",{className:"petprofile-item__value",children:e.temperament})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Triggers"}),r.jsx("span",{className:"petprofile-item__value",children:e.triggers})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Social Preference"}),r.jsx("span",{className:"petprofile-item__value",children:e.socialPreference})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Compatibility"}),r.jsx("span",{className:"petprofile-item__value",children:e.compatibility})]})]})]}),r.jsxs("div",{className:"petprofile-section",children:[r.jsx("h2",{className:"petprofile-section__title",children:"Owner Contact"}),r.jsxs("div",{className:"petprofile-grid",children:[r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Owner Name"}),r.jsx("span",{className:"petprofile-item__value",children:e.ownerName})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Contact Number"}),r.jsx("span",{className:"petprofile-item__value",children:e.contactNo})]})]})]})]})})]}),i&&r.jsx("div",{className:"modal-overlay",onClick:d,children:r.jsxs("div",{className:"delete-confirm-modal",onClick:u=>u.stopPropagation(),children:[r.jsx("div",{className:"delete-confirm-modal__icon",children:r.jsxs("svg",{width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("polyline",{points:"3 6 5 6 21 6"}),r.jsx("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),r.jsx("path",{d:"M10 11v6"}),r.jsx("path",{d:"M14 11v6"})]})}),r.jsx("h3",{className:"delete-confirm-modal__title",children:"Delete this profile?"}),r.jsxs("p",{className:"delete-confirm-modal__text",children:["Are you sure you want to delete ",r.jsx("strong",{children:e.name}),"'s profile? This action cannot be undone."]}),r.jsxs("div",{className:"delete-confirm-modal__actions",children:[r.jsx("button",{className:"modal-btn modal-btn--secondary",onClick:d,children:"Cancel"}),r.jsx("button",{className:"modal-btn modal-btn--danger",onClick:l,children:"Delete"})]})]})})]})},Xp={Upcoming:{bg:"rgba(42,158,143,0.1)",color:"#2a9d8f",label:"Upcoming"},Completed:{bg:"rgba(102,102,102,0.1)",color:"#666",label:"Completed"},Cancelled:{bg:"rgba(231,111,81,0.1)",color:"#e76f51",label:"Cancelled"},"In Progress":{bg:"rgba(201,169,110,0.15)",color:"#b8860b",label:"In Progress"},"Checked In":{bg:"rgba(11,60,63,0.08)",color:"#0b3c3f",label:"Checked In"},"Checked Out":{bg:"rgba(102,102,102,0.1)",color:"#666",label:"Checked Out"}},Kp=e=>Xp[e]||{bg:"rgba(102,102,102,0.1)",color:"#666",label:e},Zp=({bookings:e=[],onRemoveBooking:t})=>{const[a,n]=B.useState("All"),[o,i]=B.useState(null),s=a==="All"?e:e.filter(u=>u.status===a),x=B.useRef(null),l=B.useRef([]);B.useEffect(()=>(x.current=new IntersectionObserver(u=>{u.forEach(p=>{p.isIntersecting&&p.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"}),l.current.forEach(u=>u&&x.current.observe(u)),()=>{var u;(u=x.current)==null||u.disconnect(),x.current=null}),[]);const d=u=>{u&&!l.current.includes(u)&&(l.current.push(u),x.current&&x.current.observe(u))};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .reveal {
          opacity: 0;
          transform: translateY(30px);
          transition: opacity 0.7s cubic-bezier(0.16, 1, 0.3, 1), transform 0.7s cubic-bezier(0.16, 1, 0.3, 1);
        }
        .reveal.is-visible { opacity: 1; transform: translateY(0); }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .booked-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          overflow-x: hidden;
          color: var(--text);
        }

        /* Hero */
        .booked-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem 5rem;
          text-align: center;
          overflow: hidden;
        }

        .booked-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }

        .booked-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }

        .booked-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }

        .booked-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }

        .booked-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }

        .booked-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }

        .booked-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }

        .booked-hero__title span { color: var(--gold); }

        .booked-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.8);
          line-height: 1.6;
          max-width: 500px;
          margin: 0 auto;
        }

        /* Content */
        .booked-content {
          max-width: 1100px;
          margin: 0 auto;
          padding: 3rem 2rem 4rem;
        }

        .booked-filters {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 2rem;
          flex-wrap: wrap;
        }

        .booked-filter-btn {
          background: var(--white);
          border: 1px solid rgba(0,0,0,0.08);
          border-radius: 999px;
          padding: 0.55rem 1.35rem;
          font-size: 0.85rem;
          font-family: inherit;
          color: var(--text-light);
          cursor: pointer;
          transition: all 0.3s;
          font-weight: 500;
          box-shadow: var(--shadow-sm);
        }

        .booked-filter-btn:hover {
          border-color: var(--teal);
          color: var(--teal);
          transform: translateY(-2px);
        }

        .booked-filter-btn--active {
          background: var(--teal);
          border-color: var(--teal);
          color: var(--white);
          font-weight: 600;
        }

        .booked-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }

        .booked-card {
          background: var(--white);
          border-radius: var(--radius-lg);
          overflow: hidden;
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          display: flex;
          flex-direction: row;
        }

        .booked-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.15);
        }

        .booked-card__image {
          flex: 0 0 160px;
          background: linear-gradient(135deg, #f8f8f8, #f0f0f0);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          position: relative;
        }

        .booked-card__image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
        }

        .booked-card__placeholder {
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, #e0e0e0 0%, #f0f0f0 100%);
          color: #bbb;
        }

        .booked-card__body {
          flex: 1;
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .booked-card__top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          margin-bottom: 0.25rem;
        }

        .booked-card__service {
          font-size: 1.1rem;
          font-weight: 700;
          color: var(--teal);
        }

        .booked-card__status {
          font-size: 0.7rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 0.3rem 0.75rem;
          border-radius: 999px;
          white-space: nowrap;
        }

        .booked-card__location {
          font-size: 0.85rem;
          color: var(--text-light);
        }

        .booked-card__row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.85rem;
          color: var(--text-light);
        }

        .booked-card__row svg {
          color: var(--gold);
          flex-shrink: 0;
        }

        .booked-card__pet {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.8rem;
          color: var(--teal-light);
          font-weight: 600;
          margin-top: 0.25rem;
        }

        .booked-card__actions {
          display: flex;
          gap: 0.75rem;
          margin-top: auto;
          padding-top: 1rem;
        }

        .booked-card__btn {
          background: transparent;
          color: var(--text-light);
          border: 1.5px solid rgba(0,0,0,0.08);
          border-radius: 10px;
          padding: 0.5rem 1rem;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.3s;
        }

        .booked-card__btn:hover {
          background: var(--teal);
          color: var(--white);
          border-color: var(--teal);
        }

        .booked-card__btn--primary {
          background: var(--gold);
          color: var(--white);
          border-color: var(--gold);
        }

        .booked-card__btn--primary:hover {
          background: var(--gold-light);
          border-color: var(--gold-light);
        }

        .booked-empty {
          text-align: center;
          padding: 5rem 1rem;
          color: var(--text-light);
          grid-column: 1 / -1;
          background: var(--white);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          border: 1px solid rgba(0,0,0,0.04);
        }

        .booked-empty__icon {
          width: 64px;
          height: 64px;
          color: rgba(201,169,110,0.3);
          margin-bottom: 1rem;
        }

        .booked-empty__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.5rem;
        }

        .booking-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }

        .booking-modal {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 2rem;
          max-width: 480px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
        }

        .booking-modal__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
        }

        .booking-modal__title {
          font-size: 1.25rem;
          font-weight: 800;
          color: var(--teal);
        }

        .booking-modal__close {
          background: none;
          border: none;
          font-size: 1.5rem;
          cursor: pointer;
          color: var(--text-light);
        }

        .booking-modal__row {
          display: flex;
          justify-content: space-between;
          padding: 0.75rem 0;
          border-bottom: 1px solid rgba(0,0,0,0.06);
          font-size: 0.95rem;
        }

        .booking-modal__label {
          color: var(--text-light);
        }

        .booking-modal__value {
          font-weight: 600;
          color: var(--teal);
          text-align: right;
        }

        .booking-modal__actions {
          display: flex;
          gap: 0.75rem;
          margin-top: 1.5rem;
        }

        .booking-modal__btn {
          flex: 1;
          padding: 0.85rem;
          border-radius: 999px;
          border: none;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s;
        }

        .booking-modal__btn--remove {
          background: #e76f51;
          color: var(--white);
        }

        .booking-modal__btn--remove:hover {
          background: #d65a3b;
        }

        .booking-modal__btn--close {
          background: var(--cream);
          color: var(--text);
          border: 1px solid var(--border);
        }

        .booking-modal__btn--close:hover {
          border-color: var(--teal);
          color: var(--teal);
        }

        @media (max-width: 768px) {
          .booked-content { padding: 2rem 1.5rem 3rem; }
          .booked-grid { grid-template-columns: 1fr; }
          .booked-card__image { flex: 0 0 120px; }
          .booked-hero__title { font-size: 2.4rem; }
        }
      `}),r.jsxs("div",{className:"booked-page",children:[r.jsxs("section",{className:"booked-hero",children:[r.jsxs("div",{className:"booked-hero__bg",children:[r.jsx("div",{className:"booked-hero__blob booked-hero__blob--1"}),r.jsx("div",{className:"booked-hero__blob booked-hero__blob--2"})]}),r.jsxs("div",{className:"booked-hero__content",children:[r.jsx("div",{className:"booked-hero__label",children:"Appointments"}),r.jsxs("h1",{className:"booked-hero__title",children:["My ",r.jsx("span",{children:"Bookings"})]}),r.jsx("p",{className:"booked-hero__subtitle",children:"Manage your appointments and service history with ease."})]})]}),r.jsxs("main",{className:"booked-content",children:[r.jsx("div",{className:"booked-filters",children:["All","Upcoming","Completed","Cancelled"].map(u=>r.jsx("button",{className:`booked-filter-btn ${a===u?"booked-filter-btn--active":""}`,onClick:()=>n(u),children:u},u))}),r.jsx("div",{className:"booked-grid",children:s.length===0?r.jsxs("div",{className:"booked-empty reveal",ref:d,children:[r.jsxs("svg",{className:"booked-empty__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),r.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),r.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),r.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),r.jsx("p",{className:"booked-empty__title",children:"No bookings found"}),r.jsxs("p",{children:["You don't have any ",a.toLowerCase()," appointments."]})]}):s.map(u=>{const p=Kp(u.status);return r.jsxs("div",{className:"booked-card reveal",ref:d,children:[r.jsxs("div",{className:"booked-card__image",children:[u.image?r.jsx("img",{src:u.image,alt:u.service,onError:f=>{f.target.style.display="none";const k=f.target.parentElement.querySelector(".booked-card__placeholder");k&&(k.style.display="flex")}}):null,r.jsx("div",{className:"booked-card__placeholder",style:{display:u.image?"none":"flex"},children:r.jsxs("svg",{width:"40",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]})})]}),r.jsxs("div",{className:"booked-card__body",children:[r.jsxs("div",{className:"booked-card__top",children:[r.jsx("span",{className:"booked-card__service",children:u.service}),r.jsx("span",{className:"booked-card__status",style:{background:p.bg,color:p.color},children:p.label})]}),r.jsx("span",{className:"booked-card__location",children:u.location}),r.jsxs("div",{className:"booked-card__row",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),r.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),r.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),r.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),u.date]}),r.jsxs("div",{className:"booked-card__row",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"10"}),r.jsx("polyline",{points:"12 6 12 12 16 14"})]}),u.time]}),r.jsxs("div",{className:"booked-card__pet",children:[r.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),u.pet]}),r.jsxs("div",{className:"booked-card__actions",children:[r.jsx("button",{className:"booked-card__btn booked-card__btn--primary",onClick:()=>i(u),children:"View Details"}),u.status==="Upcoming"&&r.jsx("button",{className:"booked-card__btn",onClick:()=>t&&t(u.id),children:"Remove"})]})]})]},u.id)})})]})]}),o&&r.jsx("div",{className:"booking-modal-overlay",onClick:()=>i(null),children:r.jsxs("div",{className:"booking-modal",onClick:u=>u.stopPropagation(),children:[r.jsxs("div",{className:"booking-modal__header",children:[r.jsx("h2",{className:"booking-modal__title",children:o.service}),r.jsx("button",{className:"booking-modal__close",onClick:()=>i(null),children:"✕"})]}),r.jsxs("div",{className:"booking-modal__row",children:[r.jsx("span",{className:"booking-modal__label",children:"Pet"}),r.jsx("span",{className:"booking-modal__value",children:o.pet})]}),r.jsxs("div",{className:"booking-modal__row",children:[r.jsx("span",{className:"booking-modal__label",children:"Date"}),r.jsx("span",{className:"booking-modal__value",children:o.date||"—"})]}),r.jsxs("div",{className:"booking-modal__row",children:[r.jsx("span",{className:"booking-modal__label",children:"Time"}),r.jsx("span",{className:"booking-modal__value",children:o.time})]}),r.jsxs("div",{className:"booking-modal__row",children:[r.jsx("span",{className:"booking-modal__label",children:"Status"}),r.jsx("span",{className:"booking-modal__value",children:o.status})]}),r.jsxs("div",{className:"booking-modal__row",children:[r.jsx("span",{className:"booking-modal__label",children:"Staff"}),r.jsx("span",{className:"booking-modal__value",children:o.staff})]}),r.jsxs("div",{className:"booking-modal__row",children:[r.jsx("span",{className:"booking-modal__label",children:"Customer"}),r.jsx("span",{className:"booking-modal__value",children:o.customer})]}),o.addOns&&o.addOns.length>0&&r.jsxs("div",{className:"booking-modal__row",children:[r.jsx("span",{className:"booking-modal__label",children:"Add-ons"}),r.jsx("span",{className:"booking-modal__value",children:o.addOns.join(", ")})]}),r.jsxs("div",{className:"booking-modal__actions",children:[r.jsx("button",{className:"booking-modal__btn booking-modal__btn--close",onClick:()=>i(null),children:"Close"}),r.jsx("button",{className:"booking-modal__btn booking-modal__btn--remove",onClick:()=>{t&&t(o.id),i(null)},children:"Remove"})]})]})})]})},z0={pawlor:{title:"Book a Grooming Session",service:"Pet Grooming",type:"grooming",basePrice:1250,addOns:[{key:"nail_trim",label:"Nail Trimming",price:200},{key:"teeth_brush",label:"Teeth Brushing",price:250},{key:"deshed",label:"De-shedding Treatment",price:450},{key:"premium_shampoo",label:"Premium Shampoo",price:300},{key:"ear_cleaning",label:"Ear Cleaning",price:200},{key:"facial",label:"Pet Facial Scrub",price:250}]},pawtel:{title:"Book a Pet Hotel Stay",service:"Pet Hotel",type:"hotel",basePrice:1500,addOns:[{key:"extra_night",label:"Extra Night",price:1200},{key:"premium_suite",label:"Premium Suite Upgrade",price:800},{key:"playtime",label:"Extra Playtime",price:300},{key:"pickup_dropoff",label:"Pick-up / Drop-off",price:300}]},pawcademy:{title:"Book Pet Training",service:"Pet Training",type:"training",basePrice:1800,addOns:[{key:"private_session",label:"Private Session",price:500},{key:"obedience_kit",label:"Obedience Kit",price:350},{key:"agility_course",label:"Agility Course",price:450},{key:"certification",label:"Certification",price:600}]},vet:{title:"Book Vet Consultation",service:"Vet Consultation",type:"vet",basePrice:800,addOns:[{key:"vaccination",label:"Vaccination",price:300},{key:"blood_test",label:"Blood Test",price:1200},{key:"xray",label:"X-ray",price:800},{key:"health_certificate",label:"Health Certificate",price:400}]},daycare:{title:"Book Pet Daycare",service:"Pet Daycare",type:"daycare",basePrice:600,addOns:[{key:"extended_hours",label:"Extended Hours",price:200},{key:"lunch_meal",label:"Lunch Meal",price:150},{key:"group_play",label:"Group Play Session",price:100},{key:"nap_time",label:"Premium Nap Time",price:100}]}},Jp=["09:00 AM","09:30 AM","10:00 AM","10:30 AM","11:00 AM","11:30 AM","01:00 PM","01:30 PM","02:00 PM","02:30 PM","03:00 PM","03:30 PM","04:00 PM","04:30 PM","05:00 PM"],eh=e=>{const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),n=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${n}`},rh=({serviceType:e="pawlor",pets:t=[],existingBookings:a=[],userName:n="",onBack:o,onBook:i,onAddPet:s,onAddToCart:x,onGoToCart:l})=>{const d=z0[e]||z0.pawlor,u=new Date,p=(R,G)=>R.getFullYear()===G.getFullYear()&&R.getMonth()===G.getMonth()&&R.getDate()===G.getDate(),f=R=>{const G=new Date(R.getFullYear(),R.getMonth(),R.getDate()),ee=new Date(u.getFullYear(),u.getMonth(),u.getDate());return G<ee},k=R=>{const G=R.getFullYear(),ee=R.getMonth(),cr=new Date(G,ee,1).getDay(),$e=new Date(G,ee+1,0).getDate(),Zn=[];for(let Ce=0;Ce<cr;Ce++)Zn.push(null);for(let Ce=1;Ce<=$e;Ce++)Zn.push(new Date(G,ee,Ce));return Zn},[C,y]=B.useState(new Date(u.getFullYear(),u.getMonth(),1)),[w,h]=B.useState(u),[m,g]=B.useState(""),[E,v]=B.useState(""),[b,c]=B.useState([]),[_,A]=B.useState(!1),[j,N]=B.useState(null),[S,O]=B.useState(!1),[U,F]=B.useState(10),$=B.useMemo(()=>{const R=new Map;return a.forEach(G=>{G.date&&G.time&&R.set(`${G.date}__${G.time}`,!0)}),R},[a]),W=eh(w),D=R=>!$.get(`${W}__${R}`),M=R=>{c(G=>G.includes(R)?G.filter(ee=>ee!==R):[...G,R])},I=t.find(R=>R.id===E),P=b.reduce((R,G)=>{const ee=d.addOns.find(me=>me.key===G);return R+(ee?ee.price:0)},0),Q=d.basePrice+P,T=()=>{const R=b.map(G=>{const ee=d.addOns.find(me=>me.key===G);return ee?ee.label:G});return`TEMPORARY WAIVER

Service: ${d.service}
Date: ${dr[w.getMonth()]} ${w.getDate()}, ${w.getFullYear()}
Time: ${m||"—"}
Pet: ${I?I.name:"—"}
Customer: ${n||"—"}
Add-ons: ${R.length>0?R.join(", "):"None"}
Total: ₱${Q.toLocaleString()}

I, the undersigned, acknowledge that I have read and understood the terms and conditions for the above service. I release the facility from any liability arising from the service, except in cases of proven negligence. I confirm that the information provided is accurate and that I will bring my pet in good health condition.

Signature: ___________________________
Date Signed: _______________________
`},Y=()=>{const R=T(),G=new Blob([R],{type:"text/plain"}),ee=URL.createObjectURL(G),me=document.createElement("a");me.href=ee,me.download=`TemporaryWaiver_${d.type}_${W}.txt`,document.body.appendChild(me),me.click(),me.remove(),URL.revokeObjectURL(ee)},xe=R=>{var G;N(((G=R.target.files)==null?void 0:G[0])||null)},L=R=>{if(R.preventDefault(),!m||!I||!_||!j)return;const G=`BK-${Date.now()}`,ee={id:G,service:d.service,pet:I.name,customer:n,date:W,time:m,status:"Upcoming",staff:"TBD",type:d.type,addOns:b.map(me=>d.addOns.find(cr=>cr.key===me).label),waiverSigned:!0,waiverFileName:j.name};i&&i(ee),x&&x({id:G,name:`${d.service} Booking`,price:Q,quantity:1,category:"Service"}),O(!0),F(10)};B.useEffect(()=>{if(!S)return;if(U<=0){l&&l();return}const R=setTimeout(()=>F(G=>G-1),1e3);return()=>clearTimeout(R)},[S,U,l]);const H=()=>{O(!1),F(10)},Z=()=>{y(R=>new Date(R.getFullYear(),R.getMonth()-1,1))},ue=()=>{y(R=>new Date(R.getFullYear(),R.getMonth()+1,1))},_e=R=>{!R||f(R)||(h(R),g(""))},yr=B.useMemo(()=>k(C),[C]),Kn=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],dr=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .booking-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }
        .booking-header {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 4rem 2rem;
          text-align: center;
          overflow: hidden;
        }
        .booking-header__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }
        .booking-header__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }
        .booking-header__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }
        .booking-header__back {
          position: absolute;
          top: 1.5rem;
          left: 1.5rem;
          z-index: 2;
          background: rgba(255,255,255,0.15);
          border: none;
          color: var(--white);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          cursor: pointer;
          font-weight: 600;
          transition: background 0.2s;
        }
        .booking-header__back:hover { background: rgba(255,255,255,0.25); }
        .booking-header__content {
          position: relative;
          z-index: 1;
          max-width: 800px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }
        .booking-header__title { font-size: 3.2rem; font-weight: 800; margin: 0 0 1rem; letter-spacing: -1px; }
        .booking-header__subtitle { font-size: 1.2rem; color: rgba(255,255,255,0.8); line-height: 1.6; }
        .booking-content {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }
        @media (max-width: 768px) {
          .booking-header__title { font-size: 2.4rem; }
          .booking-content { padding: 1.5rem 1rem; }
        }
        @media (max-width: 480px) {
          .booking-header__title { font-size: 1.85rem; }
          .booking-content { padding: 1.25rem 0.75rem; }
        }
        .booking-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          padding: 1.5rem;
        }
        .booking-card__title {
          font-size: 1.15rem;
          font-weight: 800;
          color: var(--teal);
          margin-bottom: 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .datetime-card {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
          align-items: start;
        }
        @media (max-width: 768px) {
          .datetime-card { grid-template-columns: 1fr; gap: 1.5rem; }
        }
        .calendar-section { display: flex; flex-direction: column; gap: 1rem; }
        .calendar-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
        }
        .calendar-header__label {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--teal);
          text-transform: capitalize;
        }
        .calendar-nav {
          background: var(--cream);
          border: 1px solid var(--border);
          color: var(--teal);
          width: 32px;
          height: 32px;
          border-radius: 50%;
          cursor: pointer;
          font-size: 1rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s;
        }
        .calendar-nav:hover { background: var(--gold-light); border-color: var(--gold); }
        .calendar-grid {
          display: grid;
          grid-template-columns: repeat(7, 1fr);
          gap: 0.5rem;
          text-align: center;
        }
        .calendar-weekday {
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-light);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 0.5rem 0;
        }
        .calendar-cell { aspect-ratio: 1; }
        .calendar-day {
          width: 100%;
          height: 100%;
          border: 2px solid transparent;
          border-radius: 50%;
          background: transparent;
          color: var(--text);
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .calendar-day:hover:not(:disabled):not(.calendar-day--selected) {
          border-color: var(--gold);
          color: var(--teal);
        }
        .calendar-day--selected {
          background: var(--teal);
          border-color: var(--teal);
          color: var(--white);
        }
        .calendar-day--disabled {
          color: var(--border);
          cursor: not-allowed;
        }
        .calendar-day--empty { visibility: hidden; }
        .slots-section { display: flex; flex-direction: column; gap: 1rem; }
        .slots-section__title {
          font-size: 1.1rem;
          font-weight: 800;
          color: var(--teal);
        }
        .slots-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(80px, 1fr));
          gap: 0.75rem;
        }
        @media (max-width: 480px) {
          .slots-grid { grid-template-columns: repeat(auto-fill, minmax(70px, 1fr)); }
          .slot-btn { padding: 0.55rem 0.25rem; font-size: 0.85rem; }
        }
        .slot-btn {
          border: 2px solid var(--border);
          background: var(--white);
          color: var(--text);
          padding: 0.65rem 0.5rem;
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-weight: 600;
          transition: all 0.2s;
        }
        .slot-btn:hover:not(:disabled) { border-color: var(--gold); color: var(--teal); }
        .slot-btn--selected { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .slot-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          text-decoration: line-through;
        }
        .pets-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
          gap: 1rem;
        }
        .pet-card {
          border: 2px solid var(--border);
          border-radius: var(--radius-md);
          padding: 1rem;
          cursor: pointer;
          transition: all 0.2s;
          text-align: center;
        }
        .pet-card:hover { border-color: var(--gold); }
        .pet-card--selected { border-color: var(--teal); background: rgba(11, 60, 63, 0.04); }
        .pet-card__avatar {
          width: 56px; height: 56px; border-radius: 50%;
          background: var(--gold-light); color: var(--teal);
          display: flex; align-items: center; justify-content: center;
          font-size: 1.5rem; margin: 0 auto 0.75rem;
        }
        .pet-card__name { font-weight: 700; color: var(--teal); }
        .pet-card__breed { font-size: 0.85rem; color: var(--text-light); }
        .add-ons-list {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
          gap: 0.75rem;
        }
        .add-on-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          border: 1px solid var(--border);
          border-radius: var(--radius-sm);
          padding: 0.85rem 1rem;
          cursor: pointer;
          transition: all 0.2s;
        }
        .add-on-item:hover { border-color: var(--gold); }
        .add-on-item input { accent-color: var(--teal); width: 18px; height: 18px; }
        .add-on-item__label { flex: 1; font-weight: 600; color: var(--teal); }
        .add-on-item__price { font-size: 0.85rem; color: var(--text-light); }
        .waiver-box {
          background: #fff8e1;
          border: 1px solid #ffecb3;
          border-radius: var(--radius-sm);
          padding: 1rem;
          display: flex;
          gap: 0.75rem;
          align-items: flex-start;
          margin-bottom: 1rem;
        }
        .waiver-box input { accent-color: var(--teal); width: 18px; height: 18px; margin-top: 0.2rem; }
        .waiver-box__text { font-size: 0.95rem; color: var(--text); line-height: 1.5; }
        .waiver-download-btn {
          width: 100%;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: 999px;
          padding: 0.75rem 1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          margin-bottom: 1rem;
        }
        .waiver-download-btn:hover { background: var(--teal-light); }
        .waiver-upload-label {
          display: block;
          border: 2px dashed var(--border);
          border-radius: var(--radius-sm);
          padding: 1rem;
          text-align: center;
          cursor: pointer;
          color: var(--text-light);
          font-weight: 600;
          transition: all 0.2s;
        }
        .waiver-upload-label:hover { border-color: var(--gold); color: var(--teal); }
        .waiver-upload-input { display: none; }
        .waiver-file-name {
          margin-top: 0.75rem;
          font-size: 0.9rem;
          color: var(--teal);
          word-break: break-all;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          padding: 0.6rem 0;
          border-bottom: 1px solid var(--border);
        }
        .summary-row:last-child { border-bottom: none; }
        .summary-row__label { color: var(--text-light); }
        .summary-row__value { font-weight: 700; color: var(--teal); }
        .summary-total {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--teal);
          margin-top: 1rem;
          padding-top: 1rem;
          border-top: 2px solid var(--teal);
        }
        .submit-btn {
          width: 100%;
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 1rem;
          font-size: 1.05rem;
          font-weight: 800;
          cursor: pointer;
          transition: all 0.3s;
          margin-top: 1.5rem;
        }
        .submit-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: var(--shadow-lg); }
        .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }
        .empty-state { text-align: center; padding: 2rem; color: var(--text-light); }
        .add-pet-link {
          color: var(--teal);
          font-weight: 700;
          cursor: pointer;
          text-decoration: underline;
        }
        .popup-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          padding: 1rem;
        }
        .popup-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 2rem;
          max-width: 420px;
          width: 100%;
          text-align: center;
        }
        .popup-card__title { font-size: 1.25rem; font-weight: 800; color: var(--teal); margin-bottom: 0.75rem; }
        .popup-card__text { color: var(--text-light); margin-bottom: 1.5rem; line-height: 1.5; }
        .popup-actions { display: flex; flex-direction: column; gap: 0.75rem; }
        .popup-btn {
          width: 100%;
          padding: 0.85rem 1rem;
          border-radius: 999px;
          border: none;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
        }
        .popup-btn--primary { background: var(--teal); color: var(--white); }
        .popup-btn--primary:hover { background: var(--teal-light); }
        .popup-btn--secondary { background: var(--cream); color: var(--text); border: 1px solid var(--border); }
        .popup-btn--secondary:hover { border-color: var(--teal); color: var(--teal); }
        @media (max-width: 768px) {
          .booking-content { padding: 1.5rem 1rem; }
        }
      `}),r.jsxs("div",{className:"booking-page",children:[r.jsxs("header",{className:"booking-header",children:[r.jsx("div",{className:"booking-header__blob booking-header__blob--1"}),r.jsx("div",{className:"booking-header__blob booking-header__blob--2"}),r.jsx("button",{className:"booking-header__back",onClick:o,children:"← Back"}),r.jsxs("div",{className:"booking-header__content",children:[r.jsx("h1",{className:"booking-header__title",children:d.title}),r.jsx("p",{className:"booking-header__subtitle",children:"Choose a date, time, and pet for your appointment"})]})]}),r.jsxs("form",{className:"booking-content",onSubmit:L,children:[r.jsxs("div",{className:"booking-card",children:[r.jsxs("div",{className:"booking-card__title",children:[r.jsx(fm,{size:20})," Select Date & Time"]}),r.jsxs("div",{className:"datetime-card",children:[r.jsxs("div",{className:"calendar-section",children:[r.jsxs("div",{className:"calendar-header",children:[r.jsx("button",{type:"button",className:"calendar-nav",onClick:Z,children:"←"}),r.jsxs("span",{className:"calendar-header__label",children:[dr[C.getMonth()]," ",C.getFullYear()]}),r.jsx("button",{type:"button",className:"calendar-nav",onClick:ue,children:"→"})]}),r.jsxs("div",{className:"calendar-grid",children:[["S","M","T","W","T","F","S"].map((R,G)=>r.jsx("div",{className:"calendar-weekday",children:R},G)),yr.map((R,G)=>{if(!R)return r.jsx("div",{className:"calendar-cell calendar-day--empty"},`empty-${G}`);const ee=f(R),me=p(R,w);return r.jsx("div",{className:"calendar-cell",children:r.jsx("button",{type:"button",disabled:ee,className:`calendar-day ${me?"calendar-day--selected":""} ${ee?"calendar-day--disabled":""}`,onClick:()=>_e(R),children:R.getDate()})},R.toISOString())})]})]}),r.jsxs("div",{className:"slots-section",children:[r.jsxs("div",{className:"slots-section__title",children:[Kn[w.getDay()],", ",dr[w.getMonth()]," ",w.getDate(),", ",w.getFullYear()]}),r.jsx("div",{className:"slots-grid",children:Jp.map(R=>{const G=D(R);return r.jsx("button",{type:"button",disabled:!G,className:`slot-btn ${m===R?"slot-btn--selected":""}`,onClick:()=>G&&g(R),children:R},R)})})]})]})]}),r.jsxs("div",{className:"booking-card",children:[r.jsxs("div",{className:"booking-card__title",children:[r.jsx(Nr,{size:20})," Select Pet"]}),t.length===0?r.jsx("div",{className:"empty-state",children:r.jsxs("p",{children:["No pets found. Please ",r.jsx("span",{className:"add-pet-link",onClick:s,children:"add a pet"})," first."]})}):r.jsx("div",{className:"pets-grid",children:t.map(R=>r.jsxs("div",{className:`pet-card ${E===R.id?"pet-card--selected":""}`,onClick:()=>v(R.id),children:[r.jsx("div",{className:"pet-card__avatar",children:R.type==="Cat"?r.jsx(oa,{size:24}):r.jsx(wt,{size:24})}),r.jsx("div",{className:"pet-card__name",children:R.name}),r.jsx("div",{className:"pet-card__breed",children:R.breed})]},R.id))})]}),r.jsxs("div",{className:"booking-card",children:[r.jsxs("div",{className:"booking-card__title",children:[r.jsx(id,{size:20})," Add-on Services"]}),r.jsx("div",{className:"add-ons-list",children:d.addOns.map(R=>r.jsxs("label",{className:"add-on-item",children:[r.jsx("input",{type:"checkbox",checked:b.includes(R.key),onChange:()=>M(R.key)}),r.jsx("span",{className:"add-on-item__label",children:R.label}),r.jsxs("span",{className:"add-on-item__price",children:["₱",R.price]})]},R.key))})]}),r.jsxs("div",{className:"booking-card",children:[r.jsxs("div",{className:"booking-card__title",children:[r.jsx(N0,{size:20})," Temporary Waiver"]}),r.jsxs("label",{className:"waiver-box",children:[r.jsx("input",{type:"checkbox",checked:_,onChange:R=>A(R.target.checked)}),r.jsxs("span",{className:"waiver-box__text",children:["I understand that I need to sign the temporary waiver before the appointment. I agree to the terms and conditions for ",d.service.toLowerCase()," services."]})]}),r.jsx("button",{type:"button",className:"waiver-download-btn",onClick:Y,children:"⬇️ Download Temporary Waiver"}),r.jsxs("label",{className:"waiver-upload-label",children:[j?r.jsxs(r.Fragment,{children:[r.jsx(N0,{size:18})," Replace Signed Waiver"]}):r.jsxs(r.Fragment,{children:[r.jsx(Qm,{size:18})," Upload Signed Waiver"]}),r.jsx("input",{type:"file",className:"waiver-upload-input",accept:".pdf,.doc,.docx,.png,.jpg,.jpeg",onChange:xe})]}),j&&r.jsxs("div",{className:"waiver-file-name",children:["Selected file: ",j.name]})]}),r.jsxs("div",{className:"booking-card",children:[r.jsxs("div",{className:"booking-card__title",children:[r.jsx(ad,{size:20})," Booking Summary"]}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{className:"summary-row__label",children:"Service"}),r.jsx("span",{className:"summary-row__value",children:d.service})]}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{className:"summary-row__label",children:"Date"}),r.jsxs("span",{className:"summary-row__value",children:[dr[w.getMonth()]," ",w.getDate(),", ",w.getFullYear()]})]}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{className:"summary-row__label",children:"Time"}),r.jsx("span",{className:"summary-row__value",children:m||"—"})]}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{className:"summary-row__label",children:"Pet"}),r.jsx("span",{className:"summary-row__value",children:I?I.name:"—"})]}),r.jsxs("div",{className:"summary-row",children:[r.jsx("span",{className:"summary-row__label",children:"Add-ons"}),r.jsx("span",{className:"summary-row__value",children:b.length===0?"None":b.map(R=>d.addOns.find(G=>G.key===R).label).join(", ")})]}),r.jsxs("div",{className:"summary-total",children:[r.jsx("span",{children:"Total"}),r.jsxs("span",{children:["₱",Q.toLocaleString()]})]}),r.jsx("button",{type:"submit",className:"submit-btn",disabled:!m||!I||!_||!j,children:"Add to Cart"})]})]}),S&&r.jsx("div",{className:"popup-overlay",children:r.jsxs("div",{className:"popup-card",children:[r.jsxs("div",{className:"popup-card__title",children:[r.jsx(od,{size:20})," Added to Cart"]}),r.jsxs("p",{className:"popup-card__text",children:["Your booking has been added to the cart. Redirecting to cart in ",r.jsx("strong",{children:U})," second",U!==1?"s":"","..."]}),r.jsxs("div",{className:"popup-actions",children:[r.jsx("button",{className:"popup-btn popup-btn--primary",onClick:l,children:"Go to Cart Now"}),r.jsx("button",{className:"popup-btn popup-btn--secondary",onClick:H,children:"Stay Here"})]})]})})]})]})};function th(){const[e,t]=B.useState(!0),[a,n]=B.useState(!1);return B.useEffect(()=>{const o=setTimeout(()=>{n(!0),setTimeout(()=>t(!1),500)},2e3);return()=>clearTimeout(o)},[]),e?r.jsx("div",{style:{position:"fixed",top:0,left:0,width:"100vw",height:"100vh",display:"flex",justifyContent:"center",alignItems:"center",backgroundColor:"rgba(255, 255, 255, 0.5)",zIndex:9999,opacity:a?0:1,transition:"opacity 0.5s ease-out",pointerEvents:a?"none":"auto"},children:r.jsx("img",{src:"/loading.gif",alt:"Loading...",style:{maxWidth:"200px",maxHeight:"200px"}})}):null}const ah=({brandText:e,onBrandClick:t,links:a,rightLinks:n,rightAction:o,pets:i=[],userName:s=""})=>{const[x,l]=B.useState(!1);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .navbar {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          padding: 0 2.5rem;
          height: 72px;
          box-sizing: border-box;
          background: rgba(0, 79, 73, 0.95);
          border-bottom: 1px solid rgba(255,255,255,0.1);
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .navbar__spacer {
          display: block;
          height: 72px;
          box-sizing: border-box;
        }

        .navbar__brand {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          cursor: pointer;
        }

        .navbar__logo {
          width: 40px;
          height: 40px;
        }

        .navbar__brand-text {
          font-size: 0.85rem;
          font-weight: 600;
          color: #c9a96e;
          letter-spacing: 1px;
          max-width: 160px;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }

        .navbar__links {
          display: flex;
          align-items: center;
          gap: 2.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
          flex-wrap: wrap;
        }

        .navbar__right {
          display: flex;
          align-items: center;
          gap: 2rem;
          list-style: none;
          margin: 0 0 0 auto;
          padding: 0;
        }

        .navbar__item {
          position: relative;
          margin: 0;
          padding: 0;
        }

        .navbar__link {
          background: none;
          border: none;
          font-size: 1rem;
          color: #fff;
          cursor: pointer;
          padding: 0.25rem 0;
          margin: 0;
          position: relative;
          font-family: inherit;
          transition: color 0.2s;
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .navbar__link:hover {
          color: #c9a96e;
        }

        .navbar__link--active {
          font-weight: 600;
          color: #c9a96e;
        }

        .navbar__link--cta {
          font-weight: 500;
        }

        .navbar__actions {
          display: flex;
          align-items: center;
          gap: 0.35rem;
        }

        .navbar__user {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #fff;
          font-size: 0.95rem;
          font-weight: 600;
          cursor: pointer;
          background: none;
          border: none;
          font-family: inherit;
          padding: 0.25rem 0.5rem;
          border-radius: 999px;
          transition: background 0.2s, color 0.2s;
        }

        .navbar__user:hover {
          color: #c9a96e;
          background: rgba(255, 255, 255, 0.1);
        }

        .navbar__user-name {
          white-space: nowrap;
        }

        @media (max-width: 768px) {
          .navbar__user-name {
            display: none;
          }
        }

        .navbar__actions-divider {
          color: rgba(255,255,255,0.5);
          font-size: 0.85rem;
          user-select: none;
        }

        .navbar__dropdown {
          position: absolute;
          top: calc(100% + 0.5rem);
          left: 0;
          background: #fff;
          border-radius: 8px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.15);
          padding: 0.75rem 0;
          min-width: 220px;
          z-index: 1001;
          opacity: 0;
          visibility: hidden;
          transform: translateY(-4px);
          transition: opacity 0.2s, transform 0.2s, visibility 0.2s;
          display: flex;
          flex-direction: column;
        }

        .navbar__dropdown--wide {
          min-width: 220px;
          max-width: calc(100vw - 2rem);
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.25rem;
          padding: 1rem;
        }

        .navbar__item:hover .navbar__dropdown {
          opacity: 1;
          visibility: visible;
          transform: translateY(0);
        }

        .navbar__dropdown-title {
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #888;
          padding: 0.25rem 1.25rem 0.5rem;
          pointer-events: none;
        }

        .navbar__dropdown-item {
          background: none;
          border: none;
          text-align: left;
          padding: 0.5rem 1.25rem;
          margin: 0;
          font-size: 0.95rem;
          color: #333;
          cursor: pointer;
          font-family: inherit;
          transition: background 0.15s, color 0.15s;
          white-space: nowrap;
        }

        .navbar__dropdown-item:hover {
          background: #f4f4f4;
          color: #0b3c3f;
        }

        .navbar__dropdown-item--muted {
          color: #888;
          cursor: default;
        }

        .navbar__dropdown-item--muted:hover {
          background: transparent;
          color: #888;
        }

        .navbar__menu-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: #fff;
          margin: 0;
          padding: 0;
        }

        @media (max-width: 768px) {
          .navbar {
            padding: 0 1.25rem;
            height: 64px;
          }

          .navbar__spacer {
            height: 64px;
          }

          .navbar__links {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: #004F49;
            flex-direction: column;
            padding: 1rem 1.25rem;
            gap: 1rem;
            border-bottom: 1px solid rgba(255,255,255,0.1);
          }

          .navbar__right {
            display: none;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: #004F49;
            flex-direction: column;
            padding: 0 1.25rem 1rem;
            gap: 1rem;
            border-bottom: 1px solid rgba(255,255,255,0.1);
          }

          .navbar__links.open,
          .navbar__right.open {
            display: flex;
          }

          .navbar__menu-btn {
            display: block;
          }

          .navbar__dropdown {
            display: none !important;
          }
        }
      `}),r.jsxs("nav",{className:"navbar",children:[r.jsxs("div",{className:"navbar__brand",onClick:t,children:[r.jsx("img",{src:"/logo.png",alt:"Pawsitive Logo",className:"navbar__logo"}),r.jsx("span",{className:"navbar__brand-text",children:e})]}),r.jsxs("ul",{className:`navbar__right ${x?"open":""}`,children:[a&&a.map(d=>r.jsxs("li",{className:"navbar__item",children:[r.jsx("button",{className:`navbar__link ${d.active?"navbar__link--active":""}`,onClick:()=>{l(!1),d.onClick()},children:d.label}),d.dropdown&&d.dropdown.length>0&&r.jsx("div",{className:`navbar__dropdown ${d.dropdown.length>4?"navbar__dropdown--wide":""}`,children:d.dropdown.map(u=>r.jsx("button",{className:"navbar__dropdown-item",onClick:()=>{l(!1),u.onClick()},children:u.label},u.label))}),d.label==="My Pet"&&r.jsxs("div",{className:"navbar__dropdown",children:[r.jsx("div",{className:"navbar__dropdown-title",children:"My Pets"}),i&&i.length>0?i.map((u,p)=>r.jsx("span",{className:"navbar__dropdown-item navbar__dropdown-item--muted",children:u.name||u},p)):r.jsx("span",{className:"navbar__dropdown-item navbar__dropdown-item--muted",children:"No pets added yet"})]})]},d.label)),n&&n.map(d=>r.jsx("li",{className:"navbar__item",children:d.label==="Cart"?r.jsx("button",{className:`navbar__link ${d.active?"navbar__link--active":""}`,onClick:()=>{l(!1),d.onClick()},"aria-label":"Cart",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"9",cy:"21",r:"1"}),r.jsx("circle",{cx:"20",cy:"21",r:"1"}),r.jsx("path",{d:"M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"})]})}):r.jsx("button",{className:`navbar__link ${d.active?"navbar__link--active":""}`,onClick:()=>{l(!1),d.onClick()},children:d.label})},d.label)),o&&(Array.isArray(o)?r.jsx("li",{className:"navbar__actions",children:o.map((d,u)=>r.jsxs(r.Fragment,{children:[u>0&&r.jsx("span",{className:"navbar__actions-divider",children:"/"}),r.jsx("button",{className:"navbar__link navbar__link--cta",onClick:()=>{l(!1),d.onClick()},children:d.label},u)]}))}):r.jsx("li",{children:r.jsxs("button",{className:"navbar__user",onClick:()=>{l(!1),o.onClick()},"aria-label":o.label||"Profile",children:[o.icon==="user"&&r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),s&&r.jsxs("span",{className:"navbar__user-name",children:["Hello, ",s]})]})}))]}),r.jsx("button",{className:"navbar__menu-btn",onClick:()=>l(!x),"aria-label":"Toggle menu",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:[r.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),r.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12"}),r.jsx("line",{x1:"3",y1:"18",x2:"21",y2:"18"})]})})]}),r.jsx("div",{className:"navbar__spacer"})]})},nh=({isOpen:e,onClose:t,onSignIn:a,onSignUp:n})=>e?r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .auth-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 200;
          animation: fadeIn 0.2s ease;
        }

        .auth-modal {
          background: #fff;
          border-radius: 20px;
          padding: 2.5rem 2rem;
          width: 90%;
          max-width: 400px;
          text-align: center;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
          animation: slideUp 0.25s ease;
        }

        .auth-modal__icon {
          width: 56px;
          height: 56px;
          margin: 0 auto 1rem;
          color: #0b3c3f;
        }

        .auth-modal__title {
          font-size: 1.35rem;
          font-weight: 700;
          color: #111;
          margin-bottom: 0.5rem;
        }

        .auth-modal__text {
          font-size: 0.95rem;
          color: #555;
          line-height: 1.5;
          margin-bottom: 1.5rem;
        }

        .auth-modal__actions {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .auth-modal__btn {
          width: 100%;
          padding: 0.75rem;
          border-radius: 999px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          border: none;
          font-family: inherit;
          transition: opacity 0.2s, transform 0.15s;
        }

        .auth-modal__btn:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }

        .auth-modal__btn--primary {
          background: #c9a96e;
          color: #0b3c3f;
        }

        .auth-modal__btn--secondary {
          background: #0b3c3f;
          color: #fff;
        }

        .auth-modal__btn--ghost {
          background: transparent;
          color: #888;
          font-weight: 500;
        }

        .auth-modal__btn--ghost:hover {
          color: #555;
          transform: none;
          opacity: 1;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}),r.jsx("div",{className:"auth-modal-overlay",onClick:t,children:r.jsxs("div",{className:"auth-modal",onClick:o=>o.stopPropagation(),children:[r.jsxs("svg",{className:"auth-modal__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),r.jsx("h3",{className:"auth-modal__title",children:"Welcome to Pawsitive!"}),r.jsx("p",{className:"auth-modal__text",children:"Sign in to your account or create one to access services, book appointments, and more."}),r.jsxs("div",{className:"auth-modal__actions",children:[r.jsx("button",{className:"auth-modal__btn auth-modal__btn--primary",onClick:a,children:"Sign In"}),r.jsx("button",{className:"auth-modal__btn auth-modal__btn--secondary",onClick:n,children:"Sign Up"}),r.jsx("button",{className:"auth-modal__btn auth-modal__btn--ghost",onClick:t,children:"Maybe Later"})]})]})})]}):null,fe=({children:e,isAuthenticated:t,onRequireAuth:a,onRequireSignUp:n})=>{const[o,i]=B.useState(!1),s=x=>{t||!x.target.closest("[data-require-auth]")||(x.stopPropagation(),i(!0))};return r.jsxs(r.Fragment,{children:[r.jsx("div",{onClickCapture:s,children:e}),r.jsx(nh,{isOpen:o,onClose:()=>i(!1),onSignIn:()=>{i(!1),a()},onSignUp:()=>{i(!1),n()}})]})},oh=({onLogout:e,onBack:t})=>{const[a,n]=B.useState("userInfo"),[o,i]=B.useState({currentPassword:"",newPassword:"",confirmPassword:""}),[s,x]=B.useState({marketingEmails:!0,shareData:!1,profileVisible:!0}),[l,d]=B.useState({cardName:"",cardNumber:"",expiry:"",cvv:""}),[u,p]=B.useState({bookingReminders:!0,promotions:!1,smsUpdates:!0}),[f,k]=B.useState(!1),[C,y]=B.useState(!1),[w,h]=B.useState({role:"Customer",email:"user@gmail.com",memberSince:"21 June 2026",status:"Active",address:"Makati City, Philippines"}),m=c=>{const{name:_,value:A}=c.target;h(j=>({...j,[_]:A}))},g=c=>{c.preventDefault(),alert("User information updated."),k(!1)},E=c=>{const{name:_,value:A}=c.target;i(j=>({...j,[_]:A}))},v=c=>{if(c.preventDefault(),o.newPassword!==o.confirmPassword){alert("New passwords do not match.");return}alert("Password updated successfully."),i({currentPassword:"",newPassword:"",confirmPassword:""})},b=[{key:"userInfo",label:"User information"},{key:"account",label:"Account settings"},{key:"privacy",label:"Privacy"},{key:"billing",label:"Billing"},{key:"notifications",label:"Notifications"},{key:"password",label:"Change password"}];return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --border: rgba(0, 0, 0, 0.06);
          --shadow-sm: 0 2px 8px rgba(11, 60, 63, 0.08);
          --shadow-md: 0 8px 24px rgba(11, 60, 63, 0.12);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-15px); }
        }

        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .settings-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }
        .settings-hero {
          position: relative;
          background: linear-gradient(135deg, var(--teal-dark) 0%, var(--teal) 50%, var(--teal-light) 100%);
          color: var(--white);
          padding: 3rem 2rem 4rem;
          text-align: center;
          overflow: hidden;
        }
        .settings-hero__bg {
          position: absolute;
          inset: 0;
          pointer-events: none;
          overflow: hidden;
        }
        .settings-hero__blob {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          opacity: 0.12;
        }
        .settings-hero__blob--1 {
          width: 400px; height: 400px;
          background: var(--gold);
          top: -20%; right: -5%;
          animation: float 8s ease-in-out infinite;
        }
        .settings-hero__blob--2 {
          width: 300px; height: 300px;
          background: var(--white);
          bottom: -20%; left: -5%;
          animation: float 10s ease-in-out infinite reverse;
        }
        .settings-hero__content {
          position: relative;
          z-index: 1;
          max-width: 700px;
          margin: 0 auto;
          animation: fadeInUp 0.8s ease-out;
        }
        .settings-hero__label {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          background: rgba(201,169,110,0.15);
          border: 1px solid rgba(201,169,110,0.3);
          color: var(--gold);
          padding: 0.5rem 1rem;
          border-radius: 999px;
          font-size: 0.85rem;
          font-weight: 600;
          margin-bottom: 1.5rem;
          letter-spacing: 0.5px;
        }
        .settings-hero__title {
          font-size: 3rem;
          font-weight: 800;
          line-height: 1.1;
          margin-bottom: 0.75rem;
          letter-spacing: -1px;
        }
        .settings-hero__title span {
          color: var(--gold);
        }
        .settings-hero__subtitle {
          font-size: 1.1rem;
          color: rgba(255,255,255,0.85);
          max-width: 500px;
          margin: 0 auto;
          line-height: 1.6;
        }
        .settings-container {
          max-width: 1100px;
          margin: 0 auto;
          padding: 2rem;
          display: grid;
          grid-template-columns: 260px 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        .settings-sidebar {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
        }
        .settings-sidebar__item {
          width: 100%;
          text-align: left;
          padding: 0.85rem 1.25rem;
          border: none;
          background: transparent;
          color: var(--text);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          border-bottom: 1px solid var(--border);
          position: relative;
        }
        .settings-sidebar__item:last-child {
          border-bottom: none;
        }
        .settings-sidebar__item:hover {
          background: rgba(11,60,63,0.03);
          color: var(--teal);
        }
        .settings-sidebar__item--active {
          background: rgba(201,169,110,0.12);
          color: var(--teal);
          font-weight: 700;
          border-left: 4px solid var(--gold);
        }
        .settings-sidebar__footer {
          margin-top: auto;
          padding: 1rem;
          border-top: 1px solid var(--border);
        }
        .settings-sidebar__logout {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          padding: 0.75rem;
          background: transparent;
          border: 1.5px solid #c62828;
          border-radius: var(--radius-sm);
          color: #c62828;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
        }
        .settings-sidebar__logout:hover {
          background: #c62828;
          color: var(--white);
        }
        .settings-main {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          padding: 2rem;
        }
        .settings-main__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .settings-main__title svg {
          color: var(--gold);
        }
        .settings-section-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border);
          flex-wrap: wrap;
          gap: 1rem;
        }
        .settings-section-header__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin: 0;
        }
        .settings-section-header__title svg {
          color: var(--gold);
        }
        .settings-form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          max-width: 500px;
        }
        .settings-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.25rem;
        }
        .settings-field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .settings-field--inline {
          display: grid;
          grid-template-columns: 160px 1fr;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--border);
        }
        .settings-field--inline:last-child {
          border-bottom: none;
        }
        .settings-field__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-light);
        }
        .settings-field__value {
          font-size: 0.95rem;
          color: var(--text);
          font-weight: 500;
        }
        .settings-field__input {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-size: 0.95rem;
          color: var(--text);
          font-family: inherit;
          width: 100%;
        }
        .settings-field__input:focus {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px rgba(201,169,110,0.1);
        }
        .settings-field__select {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-size: 0.95rem;
          color: var(--text);
          font-family: inherit;
          background: #fff;
          width: 100%;
        }
        .settings-btn {
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: var(--radius-sm);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          width: fit-content;
        }
        .settings-btn:hover {
          background: var(--teal-light);
        }
        .settings-btn--gold {
          background: var(--gold);
          color: var(--teal-dark);
        }
        .settings-btn--gold:hover {
          background: var(--gold-light);
        }
        .settings-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 0;
          border-bottom: 1px solid var(--border);
        }
        .settings-toggle:last-child {
          border-bottom: none;
        }
        .settings-toggle__label {
          font-weight: 600;
          color: var(--text);
          font-size: 0.95rem;
        }
        .settings-toggle__desc {
          font-size: 0.85rem;
          color: var(--text-light);
        }
        .settings-switch {
          width: 44px;
          height: 24px;
          background: #ddd;
          border-radius: 999px;
          position: relative;
          cursor: pointer;
          transition: background 0.3s;
          flex-shrink: 0;
        }
        .settings-switch--on {
          background: var(--teal);
        }
        .settings-switch__thumb {
          width: 20px;
          height: 20px;
          background: var(--white);
          border-radius: 50%;
          position: absolute;
          top: 2px;
          left: 2px;
          transition: transform 0.3s;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .settings-switch--on .settings-switch__thumb {
          transform: translateX(20px);
        }
        .logout-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          animation: fadeIn 0.2s ease-out;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .logout-modal__card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 2rem;
          max-width: 380px;
          width: 90%;
          text-align: center;
        }
        .logout-modal__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin-bottom: 0.75rem;
        }
        .logout-modal__text {
          font-size: 0.95rem;
          color: var(--text-light);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }
        .logout-modal__actions {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
        }
        .logout-modal__btn {
          padding: 0.65rem 1.5rem;
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          border: none;
        }
        .logout-modal__btn--cancel {
          background: #f0f0f0;
          color: var(--text);
        }
        .logout-modal__btn--cancel:hover {
          background: #e0e0e0;
        }
        .logout-modal__btn--confirm {
          background: #c62828;
          color: var(--white);
        }
        .logout-modal__btn--confirm:hover {
          background: #a91d2a;
        }
        @media (max-width: 768px) {
          .settings-hero { padding: 2.5rem 1.25rem 3rem; }
          .settings-hero__title { font-size: 2rem; }
          .settings-hero__subtitle { font-size: 0.95rem; }
          .settings-hero__back { left: 1rem; top: 1rem; padding: 0.35rem 0.85rem; font-size: 0.8rem; }
          .settings-container {
            grid-template-columns: 1fr;
            padding: 1rem;
          }
          .settings-sidebar {
            display: flex;
            overflow-x: auto;
          }
          .settings-sidebar__item {
            border-bottom: none;
            border-right: 1px solid var(--border);
            white-space: nowrap;
          }
          .settings-main { padding: 1.25rem; }
          .settings-section-header { align-items: flex-start; }
          .settings-row {
            grid-template-columns: 1fr;
          }
          .settings-field--inline {
            grid-template-columns: 1fr;
            gap: 0.35rem;
          }
          .settings-profile-header {
            flex-direction: column;
            align-items: flex-start;
            text-align: center;
          }
        }
        @media (max-width: 480px) {
          .settings-hero__title { font-size: 1.65rem; }
          .settings-hero__label { font-size: 0.75rem; padding: 0.4rem 0.85rem; }
          .settings-main__title { font-size: 1.05rem; }
          .settings-section-header__title { font-size: 1.05rem; }
          .settings-btn { padding: 0.55rem 1rem; font-size: 0.85rem; }
        }
      `}),r.jsxs("div",{className:"settings-page",children:[r.jsxs("header",{className:"settings-hero",children:[r.jsxs("div",{className:"settings-hero__bg",children:[r.jsx("div",{className:"settings-hero__blob settings-hero__blob--1"}),r.jsx("div",{className:"settings-hero__blob settings-hero__blob--2"})]}),r.jsxs("div",{className:"settings-hero__content",children:[r.jsxs("div",{className:"settings-hero__label",children:[r.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z"})]}),"Account"]}),r.jsxs("h1",{className:"settings-hero__title",children:["Your ",r.jsx("span",{children:"Settings"})]}),r.jsx("p",{className:"settings-hero__subtitle",children:"Manage your account details, privacy preferences, and notification settings."})]})]}),r.jsxs("div",{className:"settings-container",children:[r.jsxs("aside",{className:"settings-sidebar",children:[b.map(c=>r.jsx("button",{className:`settings-sidebar__item ${a===c.key?"settings-sidebar__item--active":""}`,onClick:()=>n(c.key),children:c.label},c.key)),r.jsx("div",{className:"settings-sidebar__footer",children:r.jsxs("button",{className:"settings-sidebar__logout",onClick:()=>y(!0),children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("polyline",{points:"16 17 21 12 16 7"}),r.jsx("line",{x1:"21",y1:"12",x2:"9",y2:"12"})]}),"Logout"]})})]}),r.jsxs("main",{className:"settings-main",children:[a==="userInfo"&&r.jsxs("form",{id:"userInfoForm",onSubmit:g,children:[r.jsxs("div",{className:"settings-section-header",children:[r.jsxs("h2",{className:"settings-section-header__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),"User information"]}),f?r.jsx("button",{type:"submit",className:"settings-btn settings-btn--gold",children:"Save changes"}):r.jsx("button",{type:"button",className:"settings-btn",onClick:c=>{c.preventDefault(),k(!0)},children:"Edit"})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Role"}),f?r.jsx("input",{className:"settings-field__input",type:"text",name:"role",value:w.role,onChange:m}):r.jsx("span",{className:"settings-field__value",children:w.role})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Email"}),f?r.jsx("input",{className:"settings-field__input",type:"email",name:"email",value:w.email,onChange:m}):r.jsx("span",{className:"settings-field__value",children:w.email})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Member since"}),f?r.jsx("input",{className:"settings-field__input",type:"text",name:"memberSince",value:w.memberSince,onChange:m}):r.jsx("span",{className:"settings-field__value",children:w.memberSince})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Account status"}),f?r.jsx("input",{className:"settings-field__input",type:"text",name:"status",value:w.status,onChange:m}):r.jsx("span",{className:"settings-field__value",children:w.status})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Address"}),f?r.jsx("input",{className:"settings-field__input",type:"text",name:"address",value:w.address,onChange:m}):r.jsx("span",{className:"settings-field__value",children:w.address})]})]}),a==="account"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",ry:"2"}),r.jsx("line",{x1:"2",y1:"10",x2:"22",y2:"10"})]}),"Account settings"]}),r.jsxs("form",{className:"settings-form",onSubmit:c=>{c.preventDefault(),alert("Account updated.")},children:[r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Display name"}),r.jsx("input",{className:"settings-field__input",type:"text",placeholder:"Your name"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Phone number"}),r.jsx("input",{className:"settings-field__input",type:"tel",placeholder:"09123456789"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Country"}),r.jsxs("select",{className:"settings-field__select",children:[r.jsx("option",{children:"Philippines"}),r.jsx("option",{children:"United States"}),r.jsx("option",{children:"United Kingdom"})]})]}),r.jsx("button",{type:"submit",className:"settings-btn",children:"Save changes"})]})]}),a==="password"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),"Change password"]}),r.jsxs("form",{className:"settings-form",onSubmit:v,children:[r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Current password"}),r.jsx("input",{className:"settings-field__input",type:"password",name:"currentPassword",value:o.currentPassword,onChange:E,placeholder:"Enter current password"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"New password"}),r.jsx("input",{className:"settings-field__input",type:"password",name:"newPassword",value:o.newPassword,onChange:E,placeholder:"Enter new password"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Confirm new password"}),r.jsx("input",{className:"settings-field__input",type:"password",name:"confirmPassword",value:o.confirmPassword,onChange:E,placeholder:"Re-enter new password"})]}),r.jsx("button",{type:"submit",className:"settings-btn",children:"Update password"})]})]}),a==="privacy"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),"Privacy"]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Marketing emails"}),r.jsx("div",{className:"settings-toggle__desc",children:"Receive offers and newsletters."})]}),r.jsx("div",{className:`settings-switch ${s.marketingEmails?"settings-switch--on":""}`,onClick:()=>x(c=>({...c,marketingEmails:!c.marketingEmails})),children:r.jsx("div",{className:"settings-switch__thumb"})})]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Share usage data"}),r.jsx("div",{className:"settings-toggle__desc",children:"Help us improve with anonymous data."})]}),r.jsx("div",{className:`settings-switch ${s.shareData?"settings-switch--on":""}`,onClick:()=>x(c=>({...c,shareData:!c.shareData})),children:r.jsx("div",{className:"settings-switch__thumb"})})]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Public profile"}),r.jsx("div",{className:"settings-toggle__desc",children:"Allow others to see your profile."})]}),r.jsx("div",{className:`settings-switch ${s.profileVisible?"settings-switch--on":""}`,onClick:()=>x(c=>({...c,profileVisible:!c.profileVisible})),children:r.jsx("div",{className:"settings-switch__thumb"})})]})]}),a==="billing"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}),r.jsx("line",{x1:"2",y1:"10",x2:"22",y2:"10"})]}),"Billing"]}),r.jsxs("form",{className:"settings-form",onSubmit:c=>{c.preventDefault(),alert("Payment method saved.")},children:[r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Cardholder name"}),r.jsx("input",{className:"settings-field__input",type:"text",value:l.cardName,onChange:c=>d(_=>({..._,cardName:c.target.value})),placeholder:"e.g. Maria Santos"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Card number"}),r.jsx("input",{className:"settings-field__input",type:"text",value:l.cardNumber,onChange:c=>d(_=>({..._,cardNumber:c.target.value})),placeholder:"0000 0000 0000 0000"})]}),r.jsxs("div",{className:"settings-row",children:[r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Expiry"}),r.jsx("input",{className:"settings-field__input",type:"text",value:l.expiry,onChange:c=>d(_=>({..._,expiry:c.target.value})),placeholder:"MM/YY"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"CVV"}),r.jsx("input",{className:"settings-field__input",type:"text",value:l.cvv,onChange:c=>d(_=>({..._,cvv:c.target.value})),placeholder:"123"})]})]}),r.jsx("button",{type:"submit",className:"settings-btn settings-btn--gold",children:"Save payment method"})]})]}),a==="notifications"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),"Notifications"]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Booking reminders"}),r.jsx("div",{className:"settings-toggle__desc",children:"Get notified before appointments."})]}),r.jsx("div",{className:`settings-switch ${u.bookingReminders?"settings-switch--on":""}`,onClick:()=>p(c=>({...c,bookingReminders:!c.bookingReminders})),children:r.jsx("div",{className:"settings-switch__thumb"})})]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Promotions & offers"}),r.jsx("div",{className:"settings-toggle__desc",children:"Receive deals and pawrent perks."})]}),r.jsx("div",{className:`settings-switch ${u.promotions?"settings-switch--on":""}`,onClick:()=>p(c=>({...c,promotions:!c.promotions})),children:r.jsx("div",{className:"settings-switch__thumb"})})]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Email updates"}),r.jsx("div",{className:"settings-toggle__desc",children:"Get email updates when your pet is ready."})]}),r.jsx("div",{className:`settings-switch ${u.smsUpdates?"settings-switch--on":""}`,onClick:()=>p(c=>({...c,smsUpdates:!c.smsUpdates})),children:r.jsx("div",{className:"settings-switch__thumb"})})]})]}),C&&r.jsx("div",{className:"logout-modal",onClick:()=>y(!1),children:r.jsxs("div",{className:"logout-modal__card",onClick:c=>c.stopPropagation(),children:[r.jsx("h3",{className:"logout-modal__title",children:"Are you sure?"}),r.jsx("p",{className:"logout-modal__text",children:"Do you really want to log out of your account?"}),r.jsxs("div",{className:"logout-modal__actions",children:[r.jsx("button",{className:"logout-modal__btn logout-modal__btn--cancel",onClick:()=>y(!1),children:"Cancel"}),r.jsx("button",{className:"logout-modal__btn logout-modal__btn--confirm",onClick:e,children:"Logout"})]})]})})]})]})]})]})},Xn=({title:e,userName:t="User",role:a,navItems:n=[],activeNav:o,onLogout:i,onSettings:s,children:x})=>{const[l,d]=B.useState(!1),u=B.useRef(null),p=B.useMemo(()=>new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}),[]),f=t||"User",C=a?`(${(y=>y?y.replace(/_/g," ").replace(/\b\w/g,w=>w.toUpperCase()):"")(a)})`:"";return B.useEffect(()=>{u.current&&(u.current.scrollTop=0)},[e]),r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .sidebar-layout {
          display: flex;
          min-height: 100vh;
          background: var(--cream, #faf8f5);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }

        .sidebar {
          width: 260px;
          height: 100vh;
          background: linear-gradient(180deg, var(--teal, #0b3c3f) 0%, var(--teal-dark, #061d1e) 100%);
          color: var(--white, #ffffff);
          display: flex;
          flex-direction: column;
          padding: 1.5rem 0;
          position: fixed;
          top: 0;
          left: 0;
          z-index: 100;
          transition: transform 0.3s ease;
          -webkit-overflow-scrolling: touch;
        }

        .sidebar-welcome {
          padding: 1.5rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          position: relative;
          text-align: center;
        }

        .sidebar-close {
          display: none;
          background: none;
          border: none;
          color: var(--white, #ffffff);
          cursor: pointer;
          padding: 0.25rem;
          position: absolute;
          top: 1rem;
          right: 1rem;
        }

        .sidebar-nav {
          flex: 1;
          min-height: 0;
          padding: 1rem 0;
          overflow-y: auto;
        }

        .sidebar-nav__item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.85rem 1.5rem;
          background: transparent;
          border: none;
          color: rgba(255, 255, 255, 0.85);
          font-size: 0.95rem;
          font-weight: 500;
          text-align: left;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          border-left: 4px solid transparent;
        }

        .sidebar-nav__item:hover {
          background: rgba(255, 255, 255, 0.08);
          color: var(--white, #ffffff);
        }

        .sidebar-nav__item--active {
          background: rgba(201, 169, 110, 0.15);
          color: var(--gold, #c9a96e);
          border-left-color: var(--gold, #c9a96e);
          font-weight: 700;
        }

        .sidebar-nav__icon {
          width: 20px;
          height: 20px;
          flex-shrink: 0;
        }

        .sidebar-footer {
          flex-shrink: 0;
          padding: 1rem 1.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .sidebar-logo {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          color: var(--gold, #c9a96e);
          font-weight: 700;
          font-size: 0.9rem;
          letter-spacing: 1px;
          text-transform: uppercase;
        }

        .sidebar-logo__img {
          width: 64px;
          height: 64px;
          object-fit: contain;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.08);
          padding: 0.5rem;
        }

        .sidebar-logout {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          width: 100%;
          padding: 0.85rem 0.75rem;
          background: transparent;
          border: 1.5px solid var(--gold, #c9a96e);
          border-radius: 999px;
          color: var(--gold, #c9a96e);
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          -webkit-tap-highlight-color: transparent;
        }

        .sidebar-logout:hover,
        .sidebar-logout:active {
          background: rgba(201, 169, 110, 0.15);
          border-color: var(--gold-light, #d4b87e);
          color: var(--gold-light, #d4b87e);
        }

        .sidebar-logout svg {
          flex-shrink: 0;
        }

        .sidebar-main {
          flex: 1;
          margin-left: 260px;
          display: flex;
          flex-direction: column;
          height: 100vh;
          height: 100dvh;
          overflow-y: auto;
          scroll-behavior: auto;
        }

        .sidebar-topbar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1rem 1.25rem;
          background: var(--cream, #faf8f5);
          position: sticky;
          top: 0;
          z-index: 90;
          gap: 1rem;
        }

        .sidebar-topbar__menu {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          color: var(--teal, #0b3c3f);
          flex-shrink: 0;
        }

        .sidebar-profile {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          background: var(--white, #ffffff);
          border: 1px solid var(--border, rgba(0,0,0,0.06));
          border-radius: 999px;
          padding: 0.35rem 0.75rem 0.35rem 0.35rem;
          cursor: pointer;
          transition: box-shadow 0.2s;
          flex-shrink: 0;
        }

        .sidebar-profile:hover {
          box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08));
        }

        .sidebar-profile__avatar {
          width: 32px;
          height: 32px;
          border-radius: 50%;
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          flex-shrink: 0;
        }

        .sidebar-profile__info {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }

        .sidebar-profile__name {
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
        }

        .sidebar-profile__role {
          font-size: 0.75rem;
          color: var(--text-muted, #888888);
        }

        .sidebar-content {
          flex: 1;
          padding: 0 1.25rem 1.5rem;
        }

        .sidebar-content__header {
          margin-bottom: 1.5rem;
        }

        .sidebar-content__title {
          font-size: 1.5rem;
          font-weight: 800;
          color: var(--teal, #0b3c3f);
          margin: 0 0 0.35rem;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .sidebar-content__date {
          font-size: 0.9rem;
          color: var(--text-light, #666666);
        }

        .sidebar-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 99;
        }

        @media (max-width: 768px) {
          .sidebar {
            transform: translateX(-100%);
            width: 280px;
          }

          .sidebar--open {
            transform: translateX(0);
          }

          .sidebar-main {
            margin-left: 0;
          }

          .sidebar-topbar__menu {
            display: block;
          }

          .sidebar-overlay {
            display: block;
          }

          .sidebar-close {
            display: block;
          }

          .sidebar-content {
            padding: 0 1rem 1.25rem;
          }
        }

        @media (max-width: 480px) {
          .sidebar-logo__img {
            width: 44px;
            height: 44px;
          }

          .sidebar-footer {
            padding: 0.75rem 1rem 1rem;
            gap: 0.75rem;
          }

          .sidebar-logo {
            font-size: 0.8rem;
          }

          .sidebar-logout {
            padding: 0.75rem 0.5rem;
            font-size: 0.9rem;
          }
        }

        @media (min-width: 769px) {
          .sidebar-content {
            padding: 0 2rem 2rem;
          }

          .sidebar-content__title {
            font-size: 1.75rem;
          }

          .sidebar-content__date {
            font-size: 0.95rem;
          }

          .sidebar-topbar {
            padding: 1.5rem 2rem;
          }

          .sidebar-profile {
            padding: 0.5rem 1rem 0.5rem 0.5rem;
          }
        }

        @media (max-width: 480px) {
          .sidebar-profile__info {
            display: none;
          }

          .sidebar-profile {
            padding: 0.35rem;
          }

          .sidebar-content__title {
            font-size: 1.25rem;
          }
        }
      `}),r.jsxs("div",{className:"sidebar-layout",children:[l&&r.jsx("div",{className:"sidebar-overlay",onClick:()=>d(!1)}),r.jsxs("aside",{className:`sidebar ${l?"sidebar--open":""}`,children:[r.jsxs("div",{className:"sidebar-welcome",children:[r.jsx("button",{className:"sidebar-close",onClick:()=>d(!1),"aria-label":"Close menu",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),r.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})}),r.jsxs("div",{className:"sidebar-logo",children:[r.jsx("img",{className:"sidebar-logo__img",src:"/logo.png",alt:"Pawsitive"}),r.jsx("span",{children:"PAWSITIVE"})]})]}),r.jsx("nav",{className:"sidebar-nav",children:n.map((y,w)=>r.jsxs("button",{className:`sidebar-nav__item ${o===y.label?"sidebar-nav__item--active":""}`,onClick:()=>{d(!1),u.current&&(u.current.scrollTop=0),y.onClick&&y.onClick()},children:[y.icon&&r.jsx("span",{className:"sidebar-nav__icon",children:y.icon}),r.jsx("span",{children:y.label})]},w))}),r.jsx("div",{className:"sidebar-footer",children:r.jsxs("button",{type:"button",className:"sidebar-logout",onClick:()=>{d(!1),i&&i()},children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("polyline",{points:"16 17 21 12 16 7"}),r.jsx("line",{x1:"21",y1:"12",x2:"9",y2:"12"})]}),r.jsx("span",{children:"Logout"})]})})]}),r.jsxs("main",{className:"sidebar-main",ref:u,children:[r.jsxs("header",{className:"sidebar-topbar",children:[r.jsx("button",{className:"sidebar-topbar__menu",onClick:()=>d(!l),"aria-label":"Toggle menu",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),r.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12"}),r.jsx("line",{x1:"3",y1:"18",x2:"21",y2:"18"})]})}),r.jsx("div",{}),r.jsxs("div",{className:"sidebar-profile",onClick:s,children:[r.jsx("div",{className:"sidebar-profile__avatar",children:f.charAt(0).toUpperCase()}),r.jsxs("div",{className:"sidebar-profile__info",children:[r.jsx("span",{className:"sidebar-profile__name",children:f}),a&&r.jsx("span",{className:"sidebar-profile__role",children:C})]})]})]}),r.jsxs("div",{className:"sidebar-content",children:[r.jsxs("div",{className:"sidebar-content__header",children:[r.jsx("h1",{className:"sidebar-content__title",children:e}),r.jsx("div",{className:"sidebar-content__date",children:p})]}),x]})]})]})]})},ve=({title:e,children:t,className:a=""})=>r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .dashboard-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          overflow: hidden;
        }
        .dashboard-card__header {
          padding: 1rem 1.25rem;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .dashboard-card__title {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal);
          margin: 0;
        }
        .dashboard-card__body {
          padding: 1.25rem;
        }
      `}),r.jsxs("div",{className:`dashboard-card ${a}`,children:[e&&r.jsx("div",{className:"dashboard-card__header",children:r.jsx("h3",{className:"dashboard-card__title",children:e})}),r.jsx("div",{className:"dashboard-card__body",children:t})]})]}),Ee=({label:e,value:t,icon:a})=>r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .metric-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .metric-card__icon {
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: rgba(201, 169, 110, 0.15);
          color: var(--gold);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .metric-card__icon svg {
          width: 24px;
          height: 24px;
        }
        .metric-card__value {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--teal);
          line-height: 1;
          margin-bottom: 0.25rem;
        }
        .metric-card__label {
          font-size: 0.85rem;
          color: var(--text-light);
          font-weight: 500;
        }
      `}),r.jsxs("div",{className:"metric-card",children:[r.jsx("div",{className:"metric-card__icon",children:r.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:a})}),r.jsxs("div",{children:[r.jsx("div",{className:"metric-card__value",children:t}),r.jsx("div",{className:"metric-card__label",children:e})]})]})]}),Wr=({columns:e,data:t,renderRow:a})=>r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .dashboard-table-wrapper {
          width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }

        .dashboard-table {
          width: 100%;
          min-width: 100%;
          border-collapse: collapse;
        }
        .dashboard-table__head {
          text-align: left;
        }
        .dashboard-table__head th {
          padding: 0.75rem 1rem;
          font-size: 0.75rem;
          font-weight: 700;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.5px;
          border-bottom: 1px solid var(--border);
        }
        .dashboard-table__body td {
          padding: 1rem;
          font-size: 0.9rem;
          color: var(--text);
          border-bottom: 1px solid var(--border);
        }
        .dashboard-table__row:last-child td {
          border-bottom: none;
        }
        .dashboard-table__empty {
          padding: 2rem;
          text-align: center;
          color: var(--text-muted);
          font-size: 0.9rem;
        }
      `}),r.jsx("div",{className:"dashboard-table-wrapper",children:r.jsxs("table",{className:"dashboard-table",children:[r.jsx("thead",{className:"dashboard-table__head",children:r.jsx("tr",{children:e.map((n,o)=>r.jsx("th",{children:n},o))})}),r.jsx("tbody",{className:"dashboard-table__body",children:t.length===0?r.jsx("tr",{children:r.jsx("td",{colSpan:e.length,className:"dashboard-table__empty",children:"No data available"})}):t.map((n,o)=>r.jsx("tr",{className:"dashboard-table__row",children:a(n,o)},o))})]})})]}),fr=[{id:1,service:"Pet Grooming",pet:"Bella",customer:"Maria Santos",date:"2026-07-08",time:"09:00 AM",status:"In Progress",staff:"Anna",type:"grooming",addOns:["Nail Trimming","Ear Cleaning"]},{id:2,service:"Daycare",pet:"Max",customer:"Juan Cruz",date:"2026-07-07",time:"10:30 AM",status:"Checked In",staff:"Carlo",type:"daycare",addOns:["Group Play Session"]},{id:3,service:"Vet Consultation",pet:"Luna",customer:"Sarah Lee",date:"2026-07-09",time:"11:00 AM",status:"Upcoming",staff:"Dr. Reyes",type:"vet",addOns:["Vaccination"]}],M0=[{id:1,name:"Anna",role:"Groomer",status:"Active"},{id:2,name:"Carlo",role:"Attendant",status:"Active"},{id:3,name:"Dr. Reyes",role:"Veterinarian",status:"Active"},{id:4,name:"Mark",role:"Trainer",status:"Off"},{id:5,name:"Jen",role:"Frontdesk",status:"Active"}],Fo=[{month:"Jan",amount:125e3},{month:"Feb",amount:132e3},{month:"Mar",amount:145e3},{month:"Apr",amount:138e3},{month:"May",amount:155e3},{month:"Jun",amount:162e3}],ih=[{category:"Grooming",value:35,color:"#0b3c3f"},{category:"Hotel",value:30,color:"#164f52"},{category:"Vet",value:20,color:"#c9a96e"},{category:"Shop",value:15,color:"#d4b87e"}],sh=[{id:1,name:"Blue Wilderness Treats",sold:42,revenue:756},{id:2,name:"Whimzees Dental Chews",sold:38,revenue:684},{id:3,name:"Premium Wet Food Tub",sold:29,revenue:580}],lh=[{id:1,type:"warning",message:"Low stock: Blue Wilderness Treats (3 left)"},{id:2,type:"critical",message:"Overdue checkout: Max (Juan Cruz)"},{id:3,type:"info",message:"New booking from Sarah Lee for Luna"}],xh=[{id:1,label:"Prep grooming station",completed:!0},{id:2,label:"Bath Bella",completed:!0},{id:3,label:"Trim Coco",completed:!1},{id:4,label:"Clean kennels",completed:!1}],dh=({onSettings:e,userName:t,role:a,onLogout:n})=>{const o=Fo.reduce((l,d)=>l+d.amount,0),i=fr.length+124,s=18,x=Math.round(o/(i||1));return r.jsxs(Xn,{title:"Dashboard",userName:t,role:a,onLogout:n,onSettings:e,activeNav:"Dashboard",navItems:[{label:"Dashboard"}],children:[r.jsx("style",{children:`
        .owner-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .owner-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .owner-chart { display: flex; align-items: flex-end; gap: 0.75rem; height: 200px; padding-top: 1rem; }
        .owner-bar { flex: 1; background: var(--teal); border-radius: var(--radius-sm); min-height: 20px; opacity: 0.85; transition: opacity 0.2s; }
        .owner-bar:hover { opacity: 1; }
        .owner-breakdown { margin-top: 1.5rem; }
        .owner-breakdown-item { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 0.75rem; }
        .owner-breakdown-color { width: 16px; height: 16px; border-radius: 4px; }
        .owner-breakdown-label { flex: 1; font-size: 0.9rem; color: var(--text); }
        .owner-breakdown-value { font-weight: 700; color: var(--teal); }
        @media (max-width: 1024px) {
          .owner-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .owner-metrics { grid-template-columns: 1fr; }
          .owner-grid { grid-template-columns: 1fr; }
          .owner-chart { height: 160px; }
        }
      `}),r.jsxs("div",{className:"owner-metrics",children:[r.jsx(Ee,{label:"Monthly Revenue",value:`₱${o.toLocaleString()}`,icon:r.jsx("path",{d:"M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.171-.879 1.171-2.303 0-3.182C13.536 12.219 12 11 12 11s-1.536 1.219-2.121 1.607c-1.171.879-1.171 2.303 0 3.182.586.439 1.35.439 2.121 0z"})}),r.jsx(Ee,{label:"Total Bookings",value:i,icon:r.jsx("path",{d:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"})}),r.jsx(Ee,{label:"New Customers",value:s,icon:r.jsx("path",{d:"M15 19.128a9.38 9.38 0 0 0 2.496.463c.5.027.876-.126.97-.32a.91.91 0 0 0 .053-.224M15.19 16.89c-1.03-1.03-2.69-1.03-3.72 0m3.72-7.69c-1.03-1.03-2.69-1.03-3.72 0m3.72 3.69a2.25 2.25 0 1 1-3.72 0M6 12.75l6 6m0-6l-6-6"})}),r.jsx(Ee,{label:"Avg. Order Value",value:`₱${x.toLocaleString()}`,icon:r.jsx("path",{d:"M2.25 3h1.5c.621 0 1.125.504 1.125 1.125v17.25c0 .621-.504 1.125-1.125 1.125h-1.5a.75.75 0 0 1-.75-.75V3.75a.75.75 0 0 1 .75-.75zM7.5 9.75h13.5a1.5 1.5 0 0 1 1.5 1.5v1.5a1.5 1.5 0 0 1-1.5 1.5H7.5a1.5 1.5 0 0 1-1.5-1.5v-1.5a1.5 1.5 0 0 1 1.5-1.5z"})})]}),r.jsxs("div",{className:"owner-grid",children:[r.jsx(ve,{title:"Revenue Trend",children:r.jsx("div",{className:"owner-chart",children:Fo.map((l,d)=>{const u=Math.max(...Fo.map(p=>p.amount));return r.jsx("div",{className:"owner-bar",style:{height:`${l.amount/u*100}%`},title:`${l.month}: ₱${l.amount.toLocaleString()}`},d)})})}),r.jsxs("div",{children:[r.jsx(ve,{title:"Revenue Breakdown",children:ih.map(l=>r.jsxs("div",{className:"owner-breakdown-item",children:[r.jsx("div",{className:"owner-breakdown-color",style:{background:l.color}}),r.jsx("span",{className:"owner-breakdown-label",children:l.category}),r.jsxs("span",{className:"owner-breakdown-value",children:[l.value,"%"]})]},l.category))}),r.jsx("div",{className:"owner-breakdown",children:r.jsx(ve,{title:"Top Products",children:r.jsx(Wr,{columns:["Product","Sold","Revenue"],data:sh,renderRow:l=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:l.name}),r.jsx("td",{children:l.sold}),r.jsxs("td",{children:["₱",l.revenue]})]})})})})]})]})]})},ch={upcoming:{bg:"#e6f4f1",color:"#0b3c3f"},"in progress":{bg:"#fff6e5",color:"#b36d00"},completed:{bg:"#e6f6e8",color:"#2e7d32"},cancelled:{bg:"#ffebee",color:"#c62828"},"checked in":{bg:"#e3f2fd",color:"#1565c0"},"checked out":{bg:"#f3e5f5",color:"#6a1b9a"},pending:{bg:"#fff8e1",color:"#f57f17"},warning:{bg:"#fff3e0",color:"#ef6c00"},critical:{bg:"#ffebee",color:"#c62828"},"in stock":{bg:"#e6f6e8",color:"#2e7d32"},"low stock":{bg:"#fff3e0",color:"#ef6c00"},"out of stock":{bg:"#ffebee",color:"#c62828"}},St=({status:e})=>{const t=String(e).toLowerCase(),a=ch[t]||{bg:"#f5f5f5",color:"#333333"};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .status-badge {
          display: inline-block;
          padding: 0.35rem 0.75rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: capitalize;
          letter-spacing: 0.3px;
        }
      `}),r.jsx("span",{className:"status-badge",style:{backgroundColor:a.bg,color:a.color},children:e})]})},Ga=["Pet foods","Shampoos","Soaps for dogs and cats","Other essentials"],L0=[{id:"inv-1",name:"Blue Wilderness Treats",category:"Pet foods",stock:12,unit:"pcs",lowStockThreshold:5},{id:"inv-2",name:"Grain-Free Wet Food",category:"Pet foods",stock:8,unit:"cans",lowStockThreshold:5},{id:"inv-3",name:"Premium Wet Food Tub",category:"Pet foods",stock:15,unit:"tubs",lowStockThreshold:5},{id:"inv-4",name:"Oatmeal Shampoo",category:"Shampoos",stock:6,unit:"bottles",lowStockThreshold:3},{id:"inv-5",name:"Hypoallergenic Shampoo",category:"Shampoos",stock:4,unit:"bottles",lowStockThreshold:3},{id:"inv-6",name:"Dog Soap Bar",category:"Soaps for dogs and cats",stock:20,unit:"pcs",lowStockThreshold:5},{id:"inv-7",name:"Cat Soap Bar",category:"Soaps for dogs and cats",stock:2,unit:"pcs",lowStockThreshold:5},{id:"inv-8",name:"Waste Bags",category:"Other essentials",stock:50,unit:"rolls",lowStockThreshold:10},{id:"inv-9",name:"Pet Wipes",category:"Other essentials",stock:18,unit:"packs",lowStockThreshold:5}],Qt=e=>e.stock<=0?"Out of Stock":e.stock<=e.lowStockThreshold?"Low Stock":"In Stock",uh=e=>e.filter(t=>t.stock>0&&t.stock<=t.lowStockThreshold),mh=e=>e.filter(t=>t.stock<=0),ph=({onSettings:e,userName:t,role:a,onLogout:n,inventory:o})=>{const[i,s]=B.useState(""),[x,l]=B.useState(fr),d=x.filter(m=>m.status==="Checked In").length,u=x.filter(m=>m.status==="Checked Out").length,p=x.filter(m=>m.status==="Upcoming").length,f=m=>{l(g=>g.map(E=>E.id===m?{...E,status:"Checked In"}:E))},k=m=>{l(g=>g.map(E=>E.id===m?{...E,status:"Checked Out"}:E))},C=x.filter(m=>m.customer.toLowerCase().includes(i.toLowerCase())||m.pet.toLowerCase().includes(i.toLowerCase())),y=uh(o),w=mh(o),h=y.length>0||w.length>0;return r.jsxs(Xn,{title:"Dashboard",userName:t,role:a,onLogout:n,onSettings:e,activeNav:"Dashboard",navItems:[{label:"Dashboard"}],children:[r.jsx("style",{children:`
        .frontdesk-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .frontdesk-search { width: 100%; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); margin-bottom: 1rem; font-size: 0.95rem; }
        .frontdesk-btn { background: var(--teal); color: var(--white); border: none; border-radius: var(--radius-sm); padding: 0.35rem 0.75rem; font-size: 0.8rem; cursor: pointer; margin-right: 0.35rem; }
        .frontdesk-btn--out { background: var(--gold); color: var(--teal-dark); }
        .frontdesk-inventory-alert { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-sm); margin-bottom: 0.5rem; background: #fff; border: 1px solid var(--border); }
        .frontdesk-inventory-alert__icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .frontdesk-inventory-alert__text { font-size: 0.9rem; color: var(--text); }
        @media (max-width: 900px) {
          .frontdesk-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .frontdesk-metrics { grid-template-columns: 1fr; }
        }
      `}),r.jsxs("div",{className:"frontdesk-metrics",children:[r.jsx(Ee,{label:"Checked In",value:d,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})}),r.jsx(Ee,{label:"Checked Out",value:u,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})}),r.jsx(Ee,{label:"Upcoming",value:p,icon:r.jsx("path",{d:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"})})]}),h&&r.jsx("div",{style:{marginBottom:"1.5rem"},children:r.jsxs(ve,{title:"Inventory Alerts",children:[y.map(m=>r.jsxs("div",{className:"frontdesk-inventory-alert",children:[r.jsx("div",{className:"frontdesk-inventory-alert__icon",style:{background:"#fff3e0",color:"#ef6c00"},children:r.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75"})})}),r.jsxs("span",{className:"frontdesk-inventory-alert__text",children:["Low stock: ",m.name," (",m.stock," ",m.unit," left)"]})]},m.id)),w.map(m=>r.jsxs("div",{className:"frontdesk-inventory-alert",children:[r.jsx("div",{className:"frontdesk-inventory-alert__icon",style:{background:"#ffebee",color:"#c62828"},children:r.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75"})})}),r.jsxs("span",{className:"frontdesk-inventory-alert__text",children:["Out of stock: ",m.name]})]},m.id))]})}),r.jsxs(ve,{title:"Appointments",children:[r.jsx("input",{className:"frontdesk-search",type:"text",placeholder:"Search customer or pet...",value:i,onChange:m=>s(m.target.value)}),r.jsx(Wr,{columns:["Time","Service","Pet","Customer","Status","Actions"],data:C,renderRow:m=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:m.time}),r.jsx("td",{children:m.service}),r.jsx("td",{children:m.pet}),r.jsx("td",{children:m.customer}),r.jsx("td",{children:r.jsx(St,{status:m.status})}),r.jsxs("td",{children:[m.status!=="Checked In"&&r.jsx("button",{className:"frontdesk-btn",onClick:()=>f(m.id),children:"Check In"}),m.status==="Checked In"&&r.jsx("button",{className:"frontdesk-btn frontdesk-btn--out",onClick:()=>k(m.id),children:"Check Out"})]})]})})]})]})};var ud={exports:{}};(function(e,t){(function(n,o){e.exports=o()})(typeof self<"u"?self:md,function(){return function(a){var n={};function o(i){if(n[i])return n[i].exports;var s=n[i]={i,l:!1,exports:{}};return a[i].call(s.exports,s,s.exports,o),s.l=!0,s.exports}return o.m=a,o.c=n,o.d=function(i,s,x){o.o(i,s)||Object.defineProperty(i,s,{configurable:!1,enumerable:!0,get:x})},o.n=function(i){var s=i&&i.__esModule?function(){return i.default}:function(){return i};return o.d(s,"a",s),s},o.o=function(i,s){return Object.prototype.hasOwnProperty.call(i,s)},o.p="",o(o.s=3)}([function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=function(){function s(x,l){this.width=l,this.height=x.length/l,this.data=x}return s.createEmpty=function(x,l){return new s(new Uint8ClampedArray(x*l),x)},s.prototype.get=function(x,l){return x<0||x>=this.width||l<0||l>=this.height?!1:!!this.data[l*this.width+x]},s.prototype.set=function(x,l,d){this.data[l*this.width+x]=d?1:0},s.prototype.setRegion=function(x,l,d,u,p){for(var f=l;f<l+u;f++)for(var k=x;k<x+d;k++)this.set(k,f,!!p)},s}();n.BitMatrix=i},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=o(2);function s(l,d){return l^d}n.addOrSubtractGF=s;var x=function(){function l(d,u,p){this.primitive=d,this.size=u,this.generatorBase=p,this.expTable=new Array(this.size),this.logTable=new Array(this.size);for(var f=1,k=0;k<this.size;k++)this.expTable[k]=f,f=f*2,f>=this.size&&(f=(f^this.primitive)&this.size-1);for(var k=0;k<this.size-1;k++)this.logTable[this.expTable[k]]=k;this.zero=new i.default(this,Uint8ClampedArray.from([0])),this.one=new i.default(this,Uint8ClampedArray.from([1]))}return l.prototype.multiply=function(d,u){return d===0||u===0?0:this.expTable[(this.logTable[d]+this.logTable[u])%(this.size-1)]},l.prototype.inverse=function(d){if(d===0)throw new Error("Can't invert 0");return this.expTable[this.size-this.logTable[d]-1]},l.prototype.buildMonomial=function(d,u){if(d<0)throw new Error("Invalid monomial degree less than 0");if(u===0)return this.zero;var p=new Uint8ClampedArray(d+1);return p[0]=u,new i.default(this,p)},l.prototype.log=function(d){if(d===0)throw new Error("Can't take log(0)");return this.logTable[d]},l.prototype.exp=function(d){return this.expTable[d]},l}();n.default=x},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=o(1),s=function(){function x(l,d){if(d.length===0)throw new Error("No coefficients.");this.field=l;var u=d.length;if(u>1&&d[0]===0){for(var p=1;p<u&&d[p]===0;)p++;if(p===u)this.coefficients=l.zero.coefficients;else{this.coefficients=new Uint8ClampedArray(u-p);for(var f=0;f<this.coefficients.length;f++)this.coefficients[f]=d[p+f]}}else this.coefficients=d}return x.prototype.degree=function(){return this.coefficients.length-1},x.prototype.isZero=function(){return this.coefficients[0]===0},x.prototype.getCoefficient=function(l){return this.coefficients[this.coefficients.length-1-l]},x.prototype.addOrSubtract=function(l){var d;if(this.isZero())return l;if(l.isZero())return this;var u=this.coefficients,p=l.coefficients;u.length>p.length&&(d=[p,u],u=d[0],p=d[1]);for(var f=new Uint8ClampedArray(p.length),k=p.length-u.length,C=0;C<k;C++)f[C]=p[C];for(var C=k;C<p.length;C++)f[C]=i.addOrSubtractGF(u[C-k],p[C]);return new x(this.field,f)},x.prototype.multiply=function(l){if(l===0)return this.field.zero;if(l===1)return this;for(var d=this.coefficients.length,u=new Uint8ClampedArray(d),p=0;p<d;p++)u[p]=this.field.multiply(this.coefficients[p],l);return new x(this.field,u)},x.prototype.multiplyPoly=function(l){if(this.isZero()||l.isZero())return this.field.zero;for(var d=this.coefficients,u=d.length,p=l.coefficients,f=p.length,k=new Uint8ClampedArray(u+f-1),C=0;C<u;C++)for(var y=d[C],w=0;w<f;w++)k[C+w]=i.addOrSubtractGF(k[C+w],this.field.multiply(y,p[w]));return new x(this.field,k)},x.prototype.multiplyByMonomial=function(l,d){if(l<0)throw new Error("Invalid degree less than 0");if(d===0)return this.field.zero;for(var u=this.coefficients.length,p=new Uint8ClampedArray(u+l),f=0;f<u;f++)p[f]=this.field.multiply(this.coefficients[f],d);return new x(this.field,p)},x.prototype.evaluateAt=function(l){var d=0;if(l===0)return this.getCoefficient(0);var u=this.coefficients.length;if(l===1)return this.coefficients.forEach(function(f){d=i.addOrSubtractGF(d,f)}),d;d=this.coefficients[0];for(var p=1;p<u;p++)d=i.addOrSubtractGF(this.field.multiply(l,d),this.coefficients[p]);return d},x}();n.default=s},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=o(4),s=o(5),x=o(11),l=o(12);function d(f){var k=l.locate(f);if(!k)return null;for(var C=0,y=k;C<y.length;C++){var w=y[C],h=x.extract(f,w),m=s.decode(h.matrix);if(m)return{binaryData:m.bytes,data:m.text,chunks:m.chunks,version:m.version,location:{topRightCorner:h.mappingFunction(w.dimension,0),topLeftCorner:h.mappingFunction(0,0),bottomRightCorner:h.mappingFunction(w.dimension,w.dimension),bottomLeftCorner:h.mappingFunction(0,w.dimension),topRightFinderPattern:w.topRight,topLeftFinderPattern:w.topLeft,bottomLeftFinderPattern:w.bottomLeft,bottomRightAlignmentPattern:w.alignmentPattern}}}return null}var u={inversionAttempts:"attemptBoth"};function p(f,k,C,y){y===void 0&&(y={});var w=u;Object.keys(w||{}).forEach(function(c){w[c]=y[c]||w[c]});var h=w.inversionAttempts==="attemptBoth"||w.inversionAttempts==="invertFirst",m=w.inversionAttempts==="onlyInvert"||w.inversionAttempts==="invertFirst",g=i.binarize(f,k,C,h),E=g.binarized,v=g.inverted,b=d(m?v:E);return!b&&(w.inversionAttempts==="attemptBoth"||w.inversionAttempts==="invertFirst")&&(b=d(m?E:v)),b}p.default=p,n.default=p},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=o(0),s=8,x=24;function l(p,f,k){return p<f?f:p>k?k:p}var d=function(){function p(f,k){this.width=f,this.data=new Uint8ClampedArray(f*k)}return p.prototype.get=function(f,k){return this.data[k*this.width+f]},p.prototype.set=function(f,k,C){this.data[k*this.width+f]=C},p}();function u(p,f,k,C){if(p.length!==f*k*4)throw new Error("Malformed data passed to binarizer.");for(var y=new d(f,k),w=0;w<f;w++)for(var h=0;h<k;h++){var m=p[(h*f+w)*4+0],g=p[(h*f+w)*4+1],E=p[(h*f+w)*4+2];y.set(w,h,.2126*m+.7152*g+.0722*E)}for(var v=Math.ceil(f/s),b=Math.ceil(k/s),c=new d(v,b),_=0;_<b;_++)for(var A=0;A<v;A++){for(var j=0,N=1/0,S=0,h=0;h<s;h++)for(var w=0;w<s;w++){var O=y.get(A*s+w,_*s+h);j+=O,N=Math.min(N,O),S=Math.max(S,O)}var U=j/Math.pow(s,2);if(S-N<=x&&(U=N/2,_>0&&A>0)){var F=(c.get(A,_-1)+2*c.get(A-1,_)+c.get(A-1,_-1))/4;N<F&&(U=F)}c.set(A,_,U)}var $=i.BitMatrix.createEmpty(f,k),W=null;C&&(W=i.BitMatrix.createEmpty(f,k));for(var _=0;_<b;_++)for(var A=0;A<v;A++){for(var D=l(A,2,v-3),M=l(_,2,b-3),j=0,I=-2;I<=2;I++)for(var P=-2;P<=2;P++)j+=c.get(D+I,M+P);for(var Q=j/25,I=0;I<s;I++)for(var P=0;P<s;P++){var w=A*s+I,h=_*s+P,T=y.get(w,h);$.set(w,h,T<=Q),C&&W.set(w,h,!(T<=Q))}}return C?{binarized:$,inverted:W}:{binarized:$}}n.binarize=u},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=o(0),s=o(6),x=o(9),l=o(10);function d(E,v){for(var b=E^v,c=0;b;)c++,b&=b-1;return c}function u(E,v){return v<<1|E}var p=[{bits:21522,formatInfo:{errorCorrectionLevel:1,dataMask:0}},{bits:20773,formatInfo:{errorCorrectionLevel:1,dataMask:1}},{bits:24188,formatInfo:{errorCorrectionLevel:1,dataMask:2}},{bits:23371,formatInfo:{errorCorrectionLevel:1,dataMask:3}},{bits:17913,formatInfo:{errorCorrectionLevel:1,dataMask:4}},{bits:16590,formatInfo:{errorCorrectionLevel:1,dataMask:5}},{bits:20375,formatInfo:{errorCorrectionLevel:1,dataMask:6}},{bits:19104,formatInfo:{errorCorrectionLevel:1,dataMask:7}},{bits:30660,formatInfo:{errorCorrectionLevel:0,dataMask:0}},{bits:29427,formatInfo:{errorCorrectionLevel:0,dataMask:1}},{bits:32170,formatInfo:{errorCorrectionLevel:0,dataMask:2}},{bits:30877,formatInfo:{errorCorrectionLevel:0,dataMask:3}},{bits:26159,formatInfo:{errorCorrectionLevel:0,dataMask:4}},{bits:25368,formatInfo:{errorCorrectionLevel:0,dataMask:5}},{bits:27713,formatInfo:{errorCorrectionLevel:0,dataMask:6}},{bits:26998,formatInfo:{errorCorrectionLevel:0,dataMask:7}},{bits:5769,formatInfo:{errorCorrectionLevel:3,dataMask:0}},{bits:5054,formatInfo:{errorCorrectionLevel:3,dataMask:1}},{bits:7399,formatInfo:{errorCorrectionLevel:3,dataMask:2}},{bits:6608,formatInfo:{errorCorrectionLevel:3,dataMask:3}},{bits:1890,formatInfo:{errorCorrectionLevel:3,dataMask:4}},{bits:597,formatInfo:{errorCorrectionLevel:3,dataMask:5}},{bits:3340,formatInfo:{errorCorrectionLevel:3,dataMask:6}},{bits:2107,formatInfo:{errorCorrectionLevel:3,dataMask:7}},{bits:13663,formatInfo:{errorCorrectionLevel:2,dataMask:0}},{bits:12392,formatInfo:{errorCorrectionLevel:2,dataMask:1}},{bits:16177,formatInfo:{errorCorrectionLevel:2,dataMask:2}},{bits:14854,formatInfo:{errorCorrectionLevel:2,dataMask:3}},{bits:9396,formatInfo:{errorCorrectionLevel:2,dataMask:4}},{bits:8579,formatInfo:{errorCorrectionLevel:2,dataMask:5}},{bits:11994,formatInfo:{errorCorrectionLevel:2,dataMask:6}},{bits:11245,formatInfo:{errorCorrectionLevel:2,dataMask:7}}],f=[function(E){return(E.y+E.x)%2===0},function(E){return E.y%2===0},function(E){return E.x%3===0},function(E){return(E.y+E.x)%3===0},function(E){return(Math.floor(E.y/2)+Math.floor(E.x/3))%2===0},function(E){return E.x*E.y%2+E.x*E.y%3===0},function(E){return(E.y*E.x%2+E.y*E.x%3)%2===0},function(E){return((E.y+E.x)%2+E.y*E.x%3)%2===0}];function k(E){var v=17+4*E.versionNumber,b=i.BitMatrix.createEmpty(v,v);b.setRegion(0,0,9,9,!0),b.setRegion(v-8,0,8,9,!0),b.setRegion(0,v-8,9,8,!0);for(var c=0,_=E.alignmentPatternCenters;c<_.length;c++)for(var A=_[c],j=0,N=E.alignmentPatternCenters;j<N.length;j++){var S=N[j];A===6&&S===6||A===6&&S===v-7||A===v-7&&S===6||b.setRegion(A-2,S-2,5,5,!0)}return b.setRegion(6,9,1,v-17,!0),b.setRegion(9,6,v-17,1,!0),E.versionNumber>6&&(b.setRegion(v-11,0,3,6,!0),b.setRegion(0,v-11,6,3,!0)),b}function C(E,v,b){for(var c=f[b.dataMask],_=E.height,A=k(v),j=[],N=0,S=0,O=!0,U=_-1;U>0;U-=2){U===6&&U--;for(var F=0;F<_;F++)for(var $=O?_-1-F:F,W=0;W<2;W++){var D=U-W;if(!A.get(D,$)){S++;var M=E.get(D,$);c({y:$,x:D})&&(M=!M),N=u(M,N),S===8&&(j.push(N),S=0,N=0)}}O=!O}return j}function y(E){var v=E.height,b=Math.floor((v-17)/4);if(b<=6)return l.VERSIONS[b-1];for(var c=0,_=5;_>=0;_--)for(var A=v-9;A>=v-11;A--)c=u(E.get(A,_),c);for(var j=0,A=5;A>=0;A--)for(var _=v-9;_>=v-11;_--)j=u(E.get(A,_),j);for(var N=1/0,S,O=0,U=l.VERSIONS;O<U.length;O++){var F=U[O];if(F.infoBits===c||F.infoBits===j)return F;var $=d(c,F.infoBits);$<N&&(S=F,N=$),$=d(j,F.infoBits),$<N&&(S=F,N=$)}if(N<=3)return S}function w(E){for(var v=0,b=0;b<=8;b++)b!==6&&(v=u(E.get(b,8),v));for(var c=7;c>=0;c--)c!==6&&(v=u(E.get(8,c),v));for(var _=E.height,A=0,c=_-1;c>=_-7;c--)A=u(E.get(8,c),A);for(var b=_-8;b<_;b++)A=u(E.get(b,8),A);for(var j=1/0,N=null,S=0,O=p;S<O.length;S++){var U=O[S],F=U.bits,$=U.formatInfo;if(F===v||F===A)return $;var W=d(v,F);W<j&&(N=$,j=W),v!==A&&(W=d(A,F),W<j&&(N=$,j=W))}return j<=3?N:null}function h(E,v,b){var c=v.errorCorrectionLevels[b],_=[],A=0;if(c.ecBlocks.forEach(function(M){for(var I=0;I<M.numBlocks;I++)_.push({numDataCodewords:M.dataCodewordsPerBlock,codewords:[]}),A+=M.dataCodewordsPerBlock+c.ecCodewordsPerBlock}),E.length<A)return null;E=E.slice(0,A);for(var j=c.ecBlocks[0].dataCodewordsPerBlock,N=0;N<j;N++)for(var S=0,O=_;S<O.length;S++){var U=O[S];U.codewords.push(E.shift())}if(c.ecBlocks.length>1)for(var F=c.ecBlocks[0].numBlocks,$=c.ecBlocks[1].numBlocks,N=0;N<$;N++)_[F+N].codewords.push(E.shift());for(;E.length>0;)for(var W=0,D=_;W<D.length;W++){var U=D[W];U.codewords.push(E.shift())}return _}function m(E){var v=y(E);if(!v)return null;var b=w(E);if(!b)return null;var c=C(E,v,b),_=h(c,v,b.errorCorrectionLevel);if(!_)return null;for(var A=_.reduce(function(W,D){return W+D.numDataCodewords},0),j=new Uint8ClampedArray(A),N=0,S=0,O=_;S<O.length;S++){var U=O[S],F=x.decode(U.codewords,U.codewords.length-U.numDataCodewords);if(!F)return null;for(var $=0;$<U.numDataCodewords;$++)j[N++]=F[$]}try{return s.decode(j,v.versionNumber)}catch{return null}}function g(E){if(E==null)return null;var v=m(E);if(v)return v;for(var b=0;b<E.width;b++)for(var c=b+1;c<E.height;c++)E.get(b,c)!==E.get(c,b)&&(E.set(b,c,!E.get(b,c)),E.set(c,b,!E.get(c,b)));return m(E)}n.decode=g},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=o(7),s=o(8),x;(function(y){y.Numeric="numeric",y.Alphanumeric="alphanumeric",y.Byte="byte",y.Kanji="kanji",y.ECI="eci"})(x=n.Mode||(n.Mode={}));var l;(function(y){y[y.Terminator=0]="Terminator",y[y.Numeric=1]="Numeric",y[y.Alphanumeric=2]="Alphanumeric",y[y.Byte=4]="Byte",y[y.Kanji=8]="Kanji",y[y.ECI=7]="ECI"})(l||(l={}));function d(y,w){for(var h=[],m="",g=[10,12,14][w],E=y.readBits(g);E>=3;){var v=y.readBits(10);if(v>=1e3)throw new Error("Invalid numeric value above 999");var b=Math.floor(v/100),c=Math.floor(v/10)%10,_=v%10;h.push(48+b,48+c,48+_),m+=b.toString()+c.toString()+_.toString(),E-=3}if(E===2){var v=y.readBits(7);if(v>=100)throw new Error("Invalid numeric value above 99");var b=Math.floor(v/10),c=v%10;h.push(48+b,48+c),m+=b.toString()+c.toString()}else if(E===1){var v=y.readBits(4);if(v>=10)throw new Error("Invalid numeric value above 9");h.push(48+v),m+=v.toString()}return{bytes:h,text:m}}var u=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function p(y,w){for(var h=[],m="",g=[9,11,13][w],E=y.readBits(g);E>=2;){var v=y.readBits(11),b=Math.floor(v/45),c=v%45;h.push(u[b].charCodeAt(0),u[c].charCodeAt(0)),m+=u[b]+u[c],E-=2}if(E===1){var b=y.readBits(6);h.push(u[b].charCodeAt(0)),m+=u[b]}return{bytes:h,text:m}}function f(y,w){for(var h=[],m="",g=[8,16,16][w],E=y.readBits(g),v=0;v<E;v++){var b=y.readBits(8);h.push(b)}try{m+=decodeURIComponent(h.map(function(c){return"%"+("0"+c.toString(16)).substr(-2)}).join(""))}catch{}return{bytes:h,text:m}}function k(y,w){for(var h=[],m="",g=[8,10,12][w],E=y.readBits(g),v=0;v<E;v++){var b=y.readBits(13),c=Math.floor(b/192)<<8|b%192;c<7936?c+=33088:c+=49472,h.push(c>>8,c&255),m+=String.fromCharCode(s.shiftJISTable[c])}return{bytes:h,text:m}}function C(y,w){for(var h,m,g,E,v=new i.BitStream(y),b=w<=9?0:w<=26?1:2,c={text:"",bytes:[],chunks:[],version:w};v.available()>=4;){var _=v.readBits(4);if(_===l.Terminator)return c;if(_===l.ECI)v.readBits(1)===0?c.chunks.push({type:x.ECI,assignmentNumber:v.readBits(7)}):v.readBits(1)===0?c.chunks.push({type:x.ECI,assignmentNumber:v.readBits(14)}):v.readBits(1)===0?c.chunks.push({type:x.ECI,assignmentNumber:v.readBits(21)}):c.chunks.push({type:x.ECI,assignmentNumber:-1});else if(_===l.Numeric){var A=d(v,b);c.text+=A.text,(h=c.bytes).push.apply(h,A.bytes),c.chunks.push({type:x.Numeric,text:A.text})}else if(_===l.Alphanumeric){var j=p(v,b);c.text+=j.text,(m=c.bytes).push.apply(m,j.bytes),c.chunks.push({type:x.Alphanumeric,text:j.text})}else if(_===l.Byte){var N=f(v,b);c.text+=N.text,(g=c.bytes).push.apply(g,N.bytes),c.chunks.push({type:x.Byte,bytes:N.bytes,text:N.text})}else if(_===l.Kanji){var S=k(v,b);c.text+=S.text,(E=c.bytes).push.apply(E,S.bytes),c.chunks.push({type:x.Kanji,bytes:S.bytes,text:S.text})}}if(v.available()===0||v.readBits(v.available())===0)return c}n.decode=C},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=function(){function s(x){this.byteOffset=0,this.bitOffset=0,this.bytes=x}return s.prototype.readBits=function(x){if(x<1||x>32||x>this.available())throw new Error("Cannot read "+x.toString()+" bits");var l=0;if(this.bitOffset>0){var d=8-this.bitOffset,u=x<d?x:d,p=d-u,f=255>>8-u<<p;l=(this.bytes[this.byteOffset]&f)>>p,x-=u,this.bitOffset+=u,this.bitOffset===8&&(this.bitOffset=0,this.byteOffset++)}if(x>0){for(;x>=8;)l=l<<8|this.bytes[this.byteOffset]&255,this.byteOffset++,x-=8;if(x>0){var p=8-x,f=255>>p<<p;l=l<<x|(this.bytes[this.byteOffset]&f)>>p,this.bitOffset+=x}}return l},s.prototype.available=function(){return 8*(this.bytes.length-this.byteOffset)-this.bitOffset},s}();n.BitStream=i},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0}),n.shiftJISTable={32:32,33:33,34:34,35:35,36:36,37:37,38:38,39:39,40:40,41:41,42:42,43:43,44:44,45:45,46:46,47:47,48:48,49:49,50:50,51:51,52:52,53:53,54:54,55:55,56:56,57:57,58:58,59:59,60:60,61:61,62:62,63:63,64:64,65:65,66:66,67:67,68:68,69:69,70:70,71:71,72:72,73:73,74:74,75:75,76:76,77:77,78:78,79:79,80:80,81:81,82:82,83:83,84:84,85:85,86:86,87:87,88:88,89:89,90:90,91:91,92:165,93:93,94:94,95:95,96:96,97:97,98:98,99:99,100:100,101:101,102:102,103:103,104:104,105:105,106:106,107:107,108:108,109:109,110:110,111:111,112:112,113:113,114:114,115:115,116:116,117:117,118:118,119:119,120:120,121:121,122:122,123:123,124:124,125:125,126:8254,33088:12288,33089:12289,33090:12290,33091:65292,33092:65294,33093:12539,33094:65306,33095:65307,33096:65311,33097:65281,33098:12443,33099:12444,33100:180,33101:65344,33102:168,33103:65342,33104:65507,33105:65343,33106:12541,33107:12542,33108:12445,33109:12446,33110:12291,33111:20189,33112:12293,33113:12294,33114:12295,33115:12540,33116:8213,33117:8208,33118:65295,33119:92,33120:12316,33121:8214,33122:65372,33123:8230,33124:8229,33125:8216,33126:8217,33127:8220,33128:8221,33129:65288,33130:65289,33131:12308,33132:12309,33133:65339,33134:65341,33135:65371,33136:65373,33137:12296,33138:12297,33139:12298,33140:12299,33141:12300,33142:12301,33143:12302,33144:12303,33145:12304,33146:12305,33147:65291,33148:8722,33149:177,33150:215,33152:247,33153:65309,33154:8800,33155:65308,33156:65310,33157:8806,33158:8807,33159:8734,33160:8756,33161:9794,33162:9792,33163:176,33164:8242,33165:8243,33166:8451,33167:65509,33168:65284,33169:162,33170:163,33171:65285,33172:65283,33173:65286,33174:65290,33175:65312,33176:167,33177:9734,33178:9733,33179:9675,33180:9679,33181:9678,33182:9671,33183:9670,33184:9633,33185:9632,33186:9651,33187:9650,33188:9661,33189:9660,33190:8251,33191:12306,33192:8594,33193:8592,33194:8593,33195:8595,33196:12307,33208:8712,33209:8715,33210:8838,33211:8839,33212:8834,33213:8835,33214:8746,33215:8745,33224:8743,33225:8744,33226:172,33227:8658,33228:8660,33229:8704,33230:8707,33242:8736,33243:8869,33244:8978,33245:8706,33246:8711,33247:8801,33248:8786,33249:8810,33250:8811,33251:8730,33252:8765,33253:8733,33254:8757,33255:8747,33256:8748,33264:8491,33265:8240,33266:9839,33267:9837,33268:9834,33269:8224,33270:8225,33271:182,33276:9711,33359:65296,33360:65297,33361:65298,33362:65299,33363:65300,33364:65301,33365:65302,33366:65303,33367:65304,33368:65305,33376:65313,33377:65314,33378:65315,33379:65316,33380:65317,33381:65318,33382:65319,33383:65320,33384:65321,33385:65322,33386:65323,33387:65324,33388:65325,33389:65326,33390:65327,33391:65328,33392:65329,33393:65330,33394:65331,33395:65332,33396:65333,33397:65334,33398:65335,33399:65336,33400:65337,33401:65338,33409:65345,33410:65346,33411:65347,33412:65348,33413:65349,33414:65350,33415:65351,33416:65352,33417:65353,33418:65354,33419:65355,33420:65356,33421:65357,33422:65358,33423:65359,33424:65360,33425:65361,33426:65362,33427:65363,33428:65364,33429:65365,33430:65366,33431:65367,33432:65368,33433:65369,33434:65370,33439:12353,33440:12354,33441:12355,33442:12356,33443:12357,33444:12358,33445:12359,33446:12360,33447:12361,33448:12362,33449:12363,33450:12364,33451:12365,33452:12366,33453:12367,33454:12368,33455:12369,33456:12370,33457:12371,33458:12372,33459:12373,33460:12374,33461:12375,33462:12376,33463:12377,33464:12378,33465:12379,33466:12380,33467:12381,33468:12382,33469:12383,33470:12384,33471:12385,33472:12386,33473:12387,33474:12388,33475:12389,33476:12390,33477:12391,33478:12392,33479:12393,33480:12394,33481:12395,33482:12396,33483:12397,33484:12398,33485:12399,33486:12400,33487:12401,33488:12402,33489:12403,33490:12404,33491:12405,33492:12406,33493:12407,33494:12408,33495:12409,33496:12410,33497:12411,33498:12412,33499:12413,33500:12414,33501:12415,33502:12416,33503:12417,33504:12418,33505:12419,33506:12420,33507:12421,33508:12422,33509:12423,33510:12424,33511:12425,33512:12426,33513:12427,33514:12428,33515:12429,33516:12430,33517:12431,33518:12432,33519:12433,33520:12434,33521:12435,33600:12449,33601:12450,33602:12451,33603:12452,33604:12453,33605:12454,33606:12455,33607:12456,33608:12457,33609:12458,33610:12459,33611:12460,33612:12461,33613:12462,33614:12463,33615:12464,33616:12465,33617:12466,33618:12467,33619:12468,33620:12469,33621:12470,33622:12471,33623:12472,33624:12473,33625:12474,33626:12475,33627:12476,33628:12477,33629:12478,33630:12479,33631:12480,33632:12481,33633:12482,33634:12483,33635:12484,33636:12485,33637:12486,33638:12487,33639:12488,33640:12489,33641:12490,33642:12491,33643:12492,33644:12493,33645:12494,33646:12495,33647:12496,33648:12497,33649:12498,33650:12499,33651:12500,33652:12501,33653:12502,33654:12503,33655:12504,33656:12505,33657:12506,33658:12507,33659:12508,33660:12509,33661:12510,33662:12511,33664:12512,33665:12513,33666:12514,33667:12515,33668:12516,33669:12517,33670:12518,33671:12519,33672:12520,33673:12521,33674:12522,33675:12523,33676:12524,33677:12525,33678:12526,33679:12527,33680:12528,33681:12529,33682:12530,33683:12531,33684:12532,33685:12533,33686:12534,33695:913,33696:914,33697:915,33698:916,33699:917,33700:918,33701:919,33702:920,33703:921,33704:922,33705:923,33706:924,33707:925,33708:926,33709:927,33710:928,33711:929,33712:931,33713:932,33714:933,33715:934,33716:935,33717:936,33718:937,33727:945,33728:946,33729:947,33730:948,33731:949,33732:950,33733:951,33734:952,33735:953,33736:954,33737:955,33738:956,33739:957,33740:958,33741:959,33742:960,33743:961,33744:963,33745:964,33746:965,33747:966,33748:967,33749:968,33750:969,33856:1040,33857:1041,33858:1042,33859:1043,33860:1044,33861:1045,33862:1025,33863:1046,33864:1047,33865:1048,33866:1049,33867:1050,33868:1051,33869:1052,33870:1053,33871:1054,33872:1055,33873:1056,33874:1057,33875:1058,33876:1059,33877:1060,33878:1061,33879:1062,33880:1063,33881:1064,33882:1065,33883:1066,33884:1067,33885:1068,33886:1069,33887:1070,33888:1071,33904:1072,33905:1073,33906:1074,33907:1075,33908:1076,33909:1077,33910:1105,33911:1078,33912:1079,33913:1080,33914:1081,33915:1082,33916:1083,33917:1084,33918:1085,33920:1086,33921:1087,33922:1088,33923:1089,33924:1090,33925:1091,33926:1092,33927:1093,33928:1094,33929:1095,33930:1096,33931:1097,33932:1098,33933:1099,33934:1100,33935:1101,33936:1102,33937:1103,33951:9472,33952:9474,33953:9484,33954:9488,33955:9496,33956:9492,33957:9500,33958:9516,33959:9508,33960:9524,33961:9532,33962:9473,33963:9475,33964:9487,33965:9491,33966:9499,33967:9495,33968:9507,33969:9523,33970:9515,33971:9531,33972:9547,33973:9504,33974:9519,33975:9512,33976:9527,33977:9535,33978:9501,33979:9520,33980:9509,33981:9528,33982:9538,34975:20124,34976:21782,34977:23043,34978:38463,34979:21696,34980:24859,34981:25384,34982:23030,34983:36898,34984:33909,34985:33564,34986:31312,34987:24746,34988:25569,34989:28197,34990:26093,34991:33894,34992:33446,34993:39925,34994:26771,34995:22311,34996:26017,34997:25201,34998:23451,34999:22992,35e3:34427,35001:39156,35002:32098,35003:32190,35004:39822,35005:25110,35006:31903,35007:34999,35008:23433,35009:24245,35010:25353,35011:26263,35012:26696,35013:38343,35014:38797,35015:26447,35016:20197,35017:20234,35018:20301,35019:20381,35020:20553,35021:22258,35022:22839,35023:22996,35024:23041,35025:23561,35026:24799,35027:24847,35028:24944,35029:26131,35030:26885,35031:28858,35032:30031,35033:30064,35034:31227,35035:32173,35036:32239,35037:32963,35038:33806,35039:34915,35040:35586,35041:36949,35042:36986,35043:21307,35044:20117,35045:20133,35046:22495,35047:32946,35048:37057,35049:30959,35050:19968,35051:22769,35052:28322,35053:36920,35054:31282,35055:33576,35056:33419,35057:39983,35058:20801,35059:21360,35060:21693,35061:21729,35062:22240,35063:23035,35064:24341,35065:39154,35066:28139,35067:32996,35068:34093,35136:38498,35137:38512,35138:38560,35139:38907,35140:21515,35141:21491,35142:23431,35143:28879,35144:32701,35145:36802,35146:38632,35147:21359,35148:40284,35149:31418,35150:19985,35151:30867,35152:33276,35153:28198,35154:22040,35155:21764,35156:27421,35157:34074,35158:39995,35159:23013,35160:21417,35161:28006,35162:29916,35163:38287,35164:22082,35165:20113,35166:36939,35167:38642,35168:33615,35169:39180,35170:21473,35171:21942,35172:23344,35173:24433,35174:26144,35175:26355,35176:26628,35177:27704,35178:27891,35179:27945,35180:29787,35181:30408,35182:31310,35183:38964,35184:33521,35185:34907,35186:35424,35187:37613,35188:28082,35189:30123,35190:30410,35191:39365,35192:24742,35193:35585,35194:36234,35195:38322,35196:27022,35197:21421,35198:20870,35200:22290,35201:22576,35202:22852,35203:23476,35204:24310,35205:24616,35206:25513,35207:25588,35208:27839,35209:28436,35210:28814,35211:28948,35212:29017,35213:29141,35214:29503,35215:32257,35216:33398,35217:33489,35218:34199,35219:36960,35220:37467,35221:40219,35222:22633,35223:26044,35224:27738,35225:29989,35226:20985,35227:22830,35228:22885,35229:24448,35230:24540,35231:25276,35232:26106,35233:27178,35234:27431,35235:27572,35236:29579,35237:32705,35238:35158,35239:40236,35240:40206,35241:40644,35242:23713,35243:27798,35244:33659,35245:20740,35246:23627,35247:25014,35248:33222,35249:26742,35250:29281,35251:20057,35252:20474,35253:21368,35254:24681,35255:28201,35256:31311,35257:38899,35258:19979,35259:21270,35260:20206,35261:20309,35262:20285,35263:20385,35264:20339,35265:21152,35266:21487,35267:22025,35268:22799,35269:23233,35270:23478,35271:23521,35272:31185,35273:26247,35274:26524,35275:26550,35276:27468,35277:27827,35278:28779,35279:29634,35280:31117,35281:31166,35282:31292,35283:31623,35284:33457,35285:33499,35286:33540,35287:33655,35288:33775,35289:33747,35290:34662,35291:35506,35292:22057,35293:36008,35294:36838,35295:36942,35296:38686,35297:34442,35298:20420,35299:23784,35300:25105,35301:29273,35302:30011,35303:33253,35304:33469,35305:34558,35306:36032,35307:38597,35308:39187,35309:39381,35310:20171,35311:20250,35312:35299,35313:22238,35314:22602,35315:22730,35316:24315,35317:24555,35318:24618,35319:24724,35320:24674,35321:25040,35322:25106,35323:25296,35324:25913,35392:39745,35393:26214,35394:26800,35395:28023,35396:28784,35397:30028,35398:30342,35399:32117,35400:33445,35401:34809,35402:38283,35403:38542,35404:35997,35405:20977,35406:21182,35407:22806,35408:21683,35409:23475,35410:23830,35411:24936,35412:27010,35413:28079,35414:30861,35415:33995,35416:34903,35417:35442,35418:37799,35419:39608,35420:28012,35421:39336,35422:34521,35423:22435,35424:26623,35425:34510,35426:37390,35427:21123,35428:22151,35429:21508,35430:24275,35431:25313,35432:25785,35433:26684,35434:26680,35435:27579,35436:29554,35437:30906,35438:31339,35439:35226,35440:35282,35441:36203,35442:36611,35443:37101,35444:38307,35445:38548,35446:38761,35447:23398,35448:23731,35449:27005,35450:38989,35451:38990,35452:25499,35453:31520,35454:27179,35456:27263,35457:26806,35458:39949,35459:28511,35460:21106,35461:21917,35462:24688,35463:25324,35464:27963,35465:28167,35466:28369,35467:33883,35468:35088,35469:36676,35470:19988,35471:39993,35472:21494,35473:26907,35474:27194,35475:38788,35476:26666,35477:20828,35478:31427,35479:33970,35480:37340,35481:37772,35482:22107,35483:40232,35484:26658,35485:33541,35486:33841,35487:31909,35488:21e3,35489:33477,35490:29926,35491:20094,35492:20355,35493:20896,35494:23506,35495:21002,35496:21208,35497:21223,35498:24059,35499:21914,35500:22570,35501:23014,35502:23436,35503:23448,35504:23515,35505:24178,35506:24185,35507:24739,35508:24863,35509:24931,35510:25022,35511:25563,35512:25954,35513:26577,35514:26707,35515:26874,35516:27454,35517:27475,35518:27735,35519:28450,35520:28567,35521:28485,35522:29872,35523:29976,35524:30435,35525:30475,35526:31487,35527:31649,35528:31777,35529:32233,35530:32566,35531:32752,35532:32925,35533:33382,35534:33694,35535:35251,35536:35532,35537:36011,35538:36996,35539:37969,35540:38291,35541:38289,35542:38306,35543:38501,35544:38867,35545:39208,35546:33304,35547:20024,35548:21547,35549:23736,35550:24012,35551:29609,35552:30284,35553:30524,35554:23721,35555:32747,35556:36107,35557:38593,35558:38929,35559:38996,35560:39e3,35561:20225,35562:20238,35563:21361,35564:21916,35565:22120,35566:22522,35567:22855,35568:23305,35569:23492,35570:23696,35571:24076,35572:24190,35573:24524,35574:25582,35575:26426,35576:26071,35577:26082,35578:26399,35579:26827,35580:26820,35648:27231,35649:24112,35650:27589,35651:27671,35652:27773,35653:30079,35654:31048,35655:23395,35656:31232,35657:32e3,35658:24509,35659:35215,35660:35352,35661:36020,35662:36215,35663:36556,35664:36637,35665:39138,35666:39438,35667:39740,35668:20096,35669:20605,35670:20736,35671:22931,35672:23452,35673:25135,35674:25216,35675:25836,35676:27450,35677:29344,35678:30097,35679:31047,35680:32681,35681:34811,35682:35516,35683:35696,35684:25516,35685:33738,35686:38816,35687:21513,35688:21507,35689:21931,35690:26708,35691:27224,35692:35440,35693:30759,35694:26485,35695:40653,35696:21364,35697:23458,35698:33050,35699:34384,35700:36870,35701:19992,35702:20037,35703:20167,35704:20241,35705:21450,35706:21560,35707:23470,35708:24339,35709:24613,35710:25937,35712:26429,35713:27714,35714:27762,35715:27875,35716:28792,35717:29699,35718:31350,35719:31406,35720:31496,35721:32026,35722:31998,35723:32102,35724:26087,35725:29275,35726:21435,35727:23621,35728:24040,35729:25298,35730:25312,35731:25369,35732:28192,35733:34394,35734:35377,35735:36317,35736:37624,35737:28417,35738:31142,35739:39770,35740:20136,35741:20139,35742:20140,35743:20379,35744:20384,35745:20689,35746:20807,35747:31478,35748:20849,35749:20982,35750:21332,35751:21281,35752:21375,35753:21483,35754:21932,35755:22659,35756:23777,35757:24375,35758:24394,35759:24623,35760:24656,35761:24685,35762:25375,35763:25945,35764:27211,35765:27841,35766:29378,35767:29421,35768:30703,35769:33016,35770:33029,35771:33288,35772:34126,35773:37111,35774:37857,35775:38911,35776:39255,35777:39514,35778:20208,35779:20957,35780:23597,35781:26241,35782:26989,35783:23616,35784:26354,35785:26997,35786:29577,35787:26704,35788:31873,35789:20677,35790:21220,35791:22343,35792:24062,35793:37670,35794:26020,35795:27427,35796:27453,35797:29748,35798:31105,35799:31165,35800:31563,35801:32202,35802:33465,35803:33740,35804:34943,35805:35167,35806:35641,35807:36817,35808:37329,35809:21535,35810:37504,35811:20061,35812:20534,35813:21477,35814:21306,35815:29399,35816:29590,35817:30697,35818:33510,35819:36527,35820:39366,35821:39368,35822:39378,35823:20855,35824:24858,35825:34398,35826:21936,35827:31354,35828:20598,35829:23507,35830:36935,35831:38533,35832:20018,35833:27355,35834:37351,35835:23633,35836:23624,35904:25496,35905:31391,35906:27795,35907:38772,35908:36705,35909:31402,35910:29066,35911:38536,35912:31874,35913:26647,35914:32368,35915:26705,35916:37740,35917:21234,35918:21531,35919:34219,35920:35347,35921:32676,35922:36557,35923:37089,35924:21350,35925:34952,35926:31041,35927:20418,35928:20670,35929:21009,35930:20804,35931:21843,35932:22317,35933:29674,35934:22411,35935:22865,35936:24418,35937:24452,35938:24693,35939:24950,35940:24935,35941:25001,35942:25522,35943:25658,35944:25964,35945:26223,35946:26690,35947:28179,35948:30054,35949:31293,35950:31995,35951:32076,35952:32153,35953:32331,35954:32619,35955:33550,35956:33610,35957:34509,35958:35336,35959:35427,35960:35686,35961:36605,35962:38938,35963:40335,35964:33464,35965:36814,35966:39912,35968:21127,35969:25119,35970:25731,35971:28608,35972:38553,35973:26689,35974:20625,35975:27424,35976:27770,35977:28500,35978:31348,35979:32080,35980:34880,35981:35363,35982:26376,35983:20214,35984:20537,35985:20518,35986:20581,35987:20860,35988:21048,35989:21091,35990:21927,35991:22287,35992:22533,35993:23244,35994:24314,35995:25010,35996:25080,35997:25331,35998:25458,35999:26908,36e3:27177,36001:29309,36002:29356,36003:29486,36004:30740,36005:30831,36006:32121,36007:30476,36008:32937,36009:35211,36010:35609,36011:36066,36012:36562,36013:36963,36014:37749,36015:38522,36016:38997,36017:39443,36018:40568,36019:20803,36020:21407,36021:21427,36022:24187,36023:24358,36024:28187,36025:28304,36026:29572,36027:29694,36028:32067,36029:33335,36030:35328,36031:35578,36032:38480,36033:20046,36034:20491,36035:21476,36036:21628,36037:22266,36038:22993,36039:23396,36040:24049,36041:24235,36042:24359,36043:25144,36044:25925,36045:26543,36046:28246,36047:29392,36048:31946,36049:34996,36050:32929,36051:32993,36052:33776,36053:34382,36054:35463,36055:36328,36056:37431,36057:38599,36058:39015,36059:40723,36060:20116,36061:20114,36062:20237,36063:21320,36064:21577,36065:21566,36066:23087,36067:24460,36068:24481,36069:24735,36070:26791,36071:27278,36072:29786,36073:30849,36074:35486,36075:35492,36076:35703,36077:37264,36078:20062,36079:39881,36080:20132,36081:20348,36082:20399,36083:20505,36084:20502,36085:20809,36086:20844,36087:21151,36088:21177,36089:21246,36090:21402,36091:21475,36092:21521,36160:21518,36161:21897,36162:22353,36163:22434,36164:22909,36165:23380,36166:23389,36167:23439,36168:24037,36169:24039,36170:24055,36171:24184,36172:24195,36173:24218,36174:24247,36175:24344,36176:24658,36177:24908,36178:25239,36179:25304,36180:25511,36181:25915,36182:26114,36183:26179,36184:26356,36185:26477,36186:26657,36187:26775,36188:27083,36189:27743,36190:27946,36191:28009,36192:28207,36193:28317,36194:30002,36195:30343,36196:30828,36197:31295,36198:31968,36199:32005,36200:32024,36201:32094,36202:32177,36203:32789,36204:32771,36205:32943,36206:32945,36207:33108,36208:33167,36209:33322,36210:33618,36211:34892,36212:34913,36213:35611,36214:36002,36215:36092,36216:37066,36217:37237,36218:37489,36219:30783,36220:37628,36221:38308,36222:38477,36224:38917,36225:39321,36226:39640,36227:40251,36228:21083,36229:21163,36230:21495,36231:21512,36232:22741,36233:25335,36234:28640,36235:35946,36236:36703,36237:40633,36238:20811,36239:21051,36240:21578,36241:22269,36242:31296,36243:37239,36244:40288,36245:40658,36246:29508,36247:28425,36248:33136,36249:29969,36250:24573,36251:24794,36252:39592,36253:29403,36254:36796,36255:27492,36256:38915,36257:20170,36258:22256,36259:22372,36260:22718,36261:23130,36262:24680,36263:25031,36264:26127,36265:26118,36266:26681,36267:26801,36268:28151,36269:30165,36270:32058,36271:33390,36272:39746,36273:20123,36274:20304,36275:21449,36276:21766,36277:23919,36278:24038,36279:24046,36280:26619,36281:27801,36282:29811,36283:30722,36284:35408,36285:37782,36286:35039,36287:22352,36288:24231,36289:25387,36290:20661,36291:20652,36292:20877,36293:26368,36294:21705,36295:22622,36296:22971,36297:23472,36298:24425,36299:25165,36300:25505,36301:26685,36302:27507,36303:28168,36304:28797,36305:37319,36306:29312,36307:30741,36308:30758,36309:31085,36310:25998,36311:32048,36312:33756,36313:35009,36314:36617,36315:38555,36316:21092,36317:22312,36318:26448,36319:32618,36320:36001,36321:20916,36322:22338,36323:38442,36324:22586,36325:27018,36326:32948,36327:21682,36328:23822,36329:22524,36330:30869,36331:40442,36332:20316,36333:21066,36334:21643,36335:25662,36336:26152,36337:26388,36338:26613,36339:31364,36340:31574,36341:32034,36342:37679,36343:26716,36344:39853,36345:31545,36346:21273,36347:20874,36348:21047,36416:23519,36417:25334,36418:25774,36419:25830,36420:26413,36421:27578,36422:34217,36423:38609,36424:30352,36425:39894,36426:25420,36427:37638,36428:39851,36429:30399,36430:26194,36431:19977,36432:20632,36433:21442,36434:23665,36435:24808,36436:25746,36437:25955,36438:26719,36439:29158,36440:29642,36441:29987,36442:31639,36443:32386,36444:34453,36445:35715,36446:36059,36447:37240,36448:39184,36449:26028,36450:26283,36451:27531,36452:20181,36453:20180,36454:20282,36455:20351,36456:21050,36457:21496,36458:21490,36459:21987,36460:22235,36461:22763,36462:22987,36463:22985,36464:23039,36465:23376,36466:23629,36467:24066,36468:24107,36469:24535,36470:24605,36471:25351,36472:25903,36473:23388,36474:26031,36475:26045,36476:26088,36477:26525,36478:27490,36480:27515,36481:27663,36482:29509,36483:31049,36484:31169,36485:31992,36486:32025,36487:32043,36488:32930,36489:33026,36490:33267,36491:35222,36492:35422,36493:35433,36494:35430,36495:35468,36496:35566,36497:36039,36498:36060,36499:38604,36500:39164,36501:27503,36502:20107,36503:20284,36504:20365,36505:20816,36506:23383,36507:23546,36508:24904,36509:25345,36510:26178,36511:27425,36512:28363,36513:27835,36514:29246,36515:29885,36516:30164,36517:30913,36518:31034,36519:32780,36520:32819,36521:33258,36522:33940,36523:36766,36524:27728,36525:40575,36526:24335,36527:35672,36528:40235,36529:31482,36530:36600,36531:23437,36532:38635,36533:19971,36534:21489,36535:22519,36536:22833,36537:23241,36538:23460,36539:24713,36540:28287,36541:28422,36542:30142,36543:36074,36544:23455,36545:34048,36546:31712,36547:20594,36548:26612,36549:33437,36550:23649,36551:34122,36552:32286,36553:33294,36554:20889,36555:23556,36556:25448,36557:36198,36558:26012,36559:29038,36560:31038,36561:32023,36562:32773,36563:35613,36564:36554,36565:36974,36566:34503,36567:37034,36568:20511,36569:21242,36570:23610,36571:26451,36572:28796,36573:29237,36574:37196,36575:37320,36576:37675,36577:33509,36578:23490,36579:24369,36580:24825,36581:20027,36582:21462,36583:23432,36584:25163,36585:26417,36586:27530,36587:29417,36588:29664,36589:31278,36590:33131,36591:36259,36592:37202,36593:39318,36594:20754,36595:21463,36596:21610,36597:23551,36598:25480,36599:27193,36600:32172,36601:38656,36602:22234,36603:21454,36604:21608,36672:23447,36673:23601,36674:24030,36675:20462,36676:24833,36677:25342,36678:27954,36679:31168,36680:31179,36681:32066,36682:32333,36683:32722,36684:33261,36685:33311,36686:33936,36687:34886,36688:35186,36689:35728,36690:36468,36691:36655,36692:36913,36693:37195,36694:37228,36695:38598,36696:37276,36697:20160,36698:20303,36699:20805,36700:21313,36701:24467,36702:25102,36703:26580,36704:27713,36705:28171,36706:29539,36707:32294,36708:37325,36709:37507,36710:21460,36711:22809,36712:23487,36713:28113,36714:31069,36715:32302,36716:31899,36717:22654,36718:29087,36719:20986,36720:34899,36721:36848,36722:20426,36723:23803,36724:26149,36725:30636,36726:31459,36727:33308,36728:39423,36729:20934,36730:24490,36731:26092,36732:26991,36733:27529,36734:28147,36736:28310,36737:28516,36738:30462,36739:32020,36740:24033,36741:36981,36742:37255,36743:38918,36744:20966,36745:21021,36746:25152,36747:26257,36748:26329,36749:28186,36750:24246,36751:32210,36752:32626,36753:26360,36754:34223,36755:34295,36756:35576,36757:21161,36758:21465,36759:22899,36760:24207,36761:24464,36762:24661,36763:37604,36764:38500,36765:20663,36766:20767,36767:21213,36768:21280,36769:21319,36770:21484,36771:21736,36772:21830,36773:21809,36774:22039,36775:22888,36776:22974,36777:23100,36778:23477,36779:23558,36780:23567,36781:23569,36782:23578,36783:24196,36784:24202,36785:24288,36786:24432,36787:25215,36788:25220,36789:25307,36790:25484,36791:25463,36792:26119,36793:26124,36794:26157,36795:26230,36796:26494,36797:26786,36798:27167,36799:27189,36800:27836,36801:28040,36802:28169,36803:28248,36804:28988,36805:28966,36806:29031,36807:30151,36808:30465,36809:30813,36810:30977,36811:31077,36812:31216,36813:31456,36814:31505,36815:31911,36816:32057,36817:32918,36818:33750,36819:33931,36820:34121,36821:34909,36822:35059,36823:35359,36824:35388,36825:35412,36826:35443,36827:35937,36828:36062,36829:37284,36830:37478,36831:37758,36832:37912,36833:38556,36834:38808,36835:19978,36836:19976,36837:19998,36838:20055,36839:20887,36840:21104,36841:22478,36842:22580,36843:22732,36844:23330,36845:24120,36846:24773,36847:25854,36848:26465,36849:26454,36850:27972,36851:29366,36852:30067,36853:31331,36854:33976,36855:35698,36856:37304,36857:37664,36858:22065,36859:22516,36860:39166,36928:25325,36929:26893,36930:27542,36931:29165,36932:32340,36933:32887,36934:33394,36935:35302,36936:39135,36937:34645,36938:36785,36939:23611,36940:20280,36941:20449,36942:20405,36943:21767,36944:23072,36945:23517,36946:23529,36947:24515,36948:24910,36949:25391,36950:26032,36951:26187,36952:26862,36953:27035,36954:28024,36955:28145,36956:30003,36957:30137,36958:30495,36959:31070,36960:31206,36961:32051,36962:33251,36963:33455,36964:34218,36965:35242,36966:35386,36967:36523,36968:36763,36969:36914,36970:37341,36971:38663,36972:20154,36973:20161,36974:20995,36975:22645,36976:22764,36977:23563,36978:29978,36979:23613,36980:33102,36981:35338,36982:36805,36983:38499,36984:38765,36985:31525,36986:35535,36987:38920,36988:37218,36989:22259,36990:21416,36992:36887,36993:21561,36994:22402,36995:24101,36996:25512,36997:27700,36998:28810,36999:30561,37e3:31883,37001:32736,37002:34928,37003:36930,37004:37204,37005:37648,37006:37656,37007:38543,37008:29790,37009:39620,37010:23815,37011:23913,37012:25968,37013:26530,37014:36264,37015:38619,37016:25454,37017:26441,37018:26905,37019:33733,37020:38935,37021:38592,37022:35070,37023:28548,37024:25722,37025:23544,37026:19990,37027:28716,37028:30045,37029:26159,37030:20932,37031:21046,37032:21218,37033:22995,37034:24449,37035:24615,37036:25104,37037:25919,37038:25972,37039:26143,37040:26228,37041:26866,37042:26646,37043:27491,37044:28165,37045:29298,37046:29983,37047:30427,37048:31934,37049:32854,37050:22768,37051:35069,37052:35199,37053:35488,37054:35475,37055:35531,37056:36893,37057:37266,37058:38738,37059:38745,37060:25993,37061:31246,37062:33030,37063:38587,37064:24109,37065:24796,37066:25114,37067:26021,37068:26132,37069:26512,37070:30707,37071:31309,37072:31821,37073:32318,37074:33034,37075:36012,37076:36196,37077:36321,37078:36447,37079:30889,37080:20999,37081:25305,37082:25509,37083:25666,37084:25240,37085:35373,37086:31363,37087:31680,37088:35500,37089:38634,37090:32118,37091:33292,37092:34633,37093:20185,37094:20808,37095:21315,37096:21344,37097:23459,37098:23554,37099:23574,37100:24029,37101:25126,37102:25159,37103:25776,37104:26643,37105:26676,37106:27849,37107:27973,37108:27927,37109:26579,37110:28508,37111:29006,37112:29053,37113:26059,37114:31359,37115:31661,37116:32218,37184:32330,37185:32680,37186:33146,37187:33307,37188:33337,37189:34214,37190:35438,37191:36046,37192:36341,37193:36984,37194:36983,37195:37549,37196:37521,37197:38275,37198:39854,37199:21069,37200:21892,37201:28472,37202:28982,37203:20840,37204:31109,37205:32341,37206:33203,37207:31950,37208:22092,37209:22609,37210:23720,37211:25514,37212:26366,37213:26365,37214:26970,37215:29401,37216:30095,37217:30094,37218:30990,37219:31062,37220:31199,37221:31895,37222:32032,37223:32068,37224:34311,37225:35380,37226:38459,37227:36961,37228:40736,37229:20711,37230:21109,37231:21452,37232:21474,37233:20489,37234:21930,37235:22766,37236:22863,37237:29245,37238:23435,37239:23652,37240:21277,37241:24803,37242:24819,37243:25436,37244:25475,37245:25407,37246:25531,37248:25805,37249:26089,37250:26361,37251:24035,37252:27085,37253:27133,37254:28437,37255:29157,37256:20105,37257:30185,37258:30456,37259:31379,37260:31967,37261:32207,37262:32156,37263:32865,37264:33609,37265:33624,37266:33900,37267:33980,37268:34299,37269:35013,37270:36208,37271:36865,37272:36973,37273:37783,37274:38684,37275:39442,37276:20687,37277:22679,37278:24974,37279:33235,37280:34101,37281:36104,37282:36896,37283:20419,37284:20596,37285:21063,37286:21363,37287:24687,37288:25417,37289:26463,37290:28204,37291:36275,37292:36895,37293:20439,37294:23646,37295:36042,37296:26063,37297:32154,37298:21330,37299:34966,37300:20854,37301:25539,37302:23384,37303:23403,37304:23562,37305:25613,37306:26449,37307:36956,37308:20182,37309:22810,37310:22826,37311:27760,37312:35409,37313:21822,37314:22549,37315:22949,37316:24816,37317:25171,37318:26561,37319:33333,37320:26965,37321:38464,37322:39364,37323:39464,37324:20307,37325:22534,37326:23550,37327:32784,37328:23729,37329:24111,37330:24453,37331:24608,37332:24907,37333:25140,37334:26367,37335:27888,37336:28382,37337:32974,37338:33151,37339:33492,37340:34955,37341:36024,37342:36864,37343:36910,37344:38538,37345:40667,37346:39899,37347:20195,37348:21488,37349:22823,37350:31532,37351:37261,37352:38988,37353:40441,37354:28381,37355:28711,37356:21331,37357:21828,37358:23429,37359:25176,37360:25246,37361:25299,37362:27810,37363:28655,37364:29730,37365:35351,37366:37944,37367:28609,37368:35582,37369:33592,37370:20967,37371:34552,37372:21482,37440:21481,37441:20294,37442:36948,37443:36784,37444:22890,37445:33073,37446:24061,37447:31466,37448:36799,37449:26842,37450:35895,37451:29432,37452:40008,37453:27197,37454:35504,37455:20025,37456:21336,37457:22022,37458:22374,37459:25285,37460:25506,37461:26086,37462:27470,37463:28129,37464:28251,37465:28845,37466:30701,37467:31471,37468:31658,37469:32187,37470:32829,37471:32966,37472:34507,37473:35477,37474:37723,37475:22243,37476:22727,37477:24382,37478:26029,37479:26262,37480:27264,37481:27573,37482:30007,37483:35527,37484:20516,37485:30693,37486:22320,37487:24347,37488:24677,37489:26234,37490:27744,37491:30196,37492:31258,37493:32622,37494:33268,37495:34584,37496:36933,37497:39347,37498:31689,37499:30044,37500:31481,37501:31569,37502:33988,37504:36880,37505:31209,37506:31378,37507:33590,37508:23265,37509:30528,37510:20013,37511:20210,37512:23449,37513:24544,37514:25277,37515:26172,37516:26609,37517:27880,37518:34411,37519:34935,37520:35387,37521:37198,37522:37619,37523:39376,37524:27159,37525:28710,37526:29482,37527:33511,37528:33879,37529:36015,37530:19969,37531:20806,37532:20939,37533:21899,37534:23541,37535:24086,37536:24115,37537:24193,37538:24340,37539:24373,37540:24427,37541:24500,37542:25074,37543:25361,37544:26274,37545:26397,37546:28526,37547:29266,37548:30010,37549:30522,37550:32884,37551:33081,37552:33144,37553:34678,37554:35519,37555:35548,37556:36229,37557:36339,37558:37530,37559:38263,37560:38914,37561:40165,37562:21189,37563:25431,37564:30452,37565:26389,37566:27784,37567:29645,37568:36035,37569:37806,37570:38515,37571:27941,37572:22684,37573:26894,37574:27084,37575:36861,37576:37786,37577:30171,37578:36890,37579:22618,37580:26626,37581:25524,37582:27131,37583:20291,37584:28460,37585:26584,37586:36795,37587:34086,37588:32180,37589:37716,37590:26943,37591:28528,37592:22378,37593:22775,37594:23340,37595:32044,37596:29226,37597:21514,37598:37347,37599:40372,37600:20141,37601:20302,37602:20572,37603:20597,37604:21059,37605:35998,37606:21576,37607:22564,37608:23450,37609:24093,37610:24213,37611:24237,37612:24311,37613:24351,37614:24716,37615:25269,37616:25402,37617:25552,37618:26799,37619:27712,37620:30855,37621:31118,37622:31243,37623:32224,37624:33351,37625:35330,37626:35558,37627:36420,37628:36883,37696:37048,37697:37165,37698:37336,37699:40718,37700:27877,37701:25688,37702:25826,37703:25973,37704:28404,37705:30340,37706:31515,37707:36969,37708:37841,37709:28346,37710:21746,37711:24505,37712:25764,37713:36685,37714:36845,37715:37444,37716:20856,37717:22635,37718:22825,37719:23637,37720:24215,37721:28155,37722:32399,37723:29980,37724:36028,37725:36578,37726:39003,37727:28857,37728:20253,37729:27583,37730:28593,37731:3e4,37732:38651,37733:20814,37734:21520,37735:22581,37736:22615,37737:22956,37738:23648,37739:24466,37740:26007,37741:26460,37742:28193,37743:30331,37744:33759,37745:36077,37746:36884,37747:37117,37748:37709,37749:30757,37750:30778,37751:21162,37752:24230,37753:22303,37754:22900,37755:24594,37756:20498,37757:20826,37758:20908,37760:20941,37761:20992,37762:21776,37763:22612,37764:22616,37765:22871,37766:23445,37767:23798,37768:23947,37769:24764,37770:25237,37771:25645,37772:26481,37773:26691,37774:26812,37775:26847,37776:30423,37777:28120,37778:28271,37779:28059,37780:28783,37781:29128,37782:24403,37783:30168,37784:31095,37785:31561,37786:31572,37787:31570,37788:31958,37789:32113,37790:21040,37791:33891,37792:34153,37793:34276,37794:35342,37795:35588,37796:35910,37797:36367,37798:36867,37799:36879,37800:37913,37801:38518,37802:38957,37803:39472,37804:38360,37805:20685,37806:21205,37807:21516,37808:22530,37809:23566,37810:24999,37811:25758,37812:27934,37813:30643,37814:31461,37815:33012,37816:33796,37817:36947,37818:37509,37819:23776,37820:40199,37821:21311,37822:24471,37823:24499,37824:28060,37825:29305,37826:30563,37827:31167,37828:31716,37829:27602,37830:29420,37831:35501,37832:26627,37833:27233,37834:20984,37835:31361,37836:26932,37837:23626,37838:40182,37839:33515,37840:23493,37841:37193,37842:28702,37843:22136,37844:23663,37845:24775,37846:25958,37847:27788,37848:35930,37849:36929,37850:38931,37851:21585,37852:26311,37853:37389,37854:22856,37855:37027,37856:20869,37857:20045,37858:20970,37859:34201,37860:35598,37861:28760,37862:25466,37863:37707,37864:26978,37865:39348,37866:32260,37867:30071,37868:21335,37869:26976,37870:36575,37871:38627,37872:27741,37873:20108,37874:23612,37875:24336,37876:36841,37877:21250,37878:36049,37879:32905,37880:34425,37881:24319,37882:26085,37883:20083,37884:20837,37952:22914,37953:23615,37954:38894,37955:20219,37956:22922,37957:24525,37958:35469,37959:28641,37960:31152,37961:31074,37962:23527,37963:33905,37964:29483,37965:29105,37966:24180,37967:24565,37968:25467,37969:25754,37970:29123,37971:31896,37972:20035,37973:24316,37974:20043,37975:22492,37976:22178,37977:24745,37978:28611,37979:32013,37980:33021,37981:33075,37982:33215,37983:36786,37984:35223,37985:34468,37986:24052,37987:25226,37988:25773,37989:35207,37990:26487,37991:27874,37992:27966,37993:29750,37994:30772,37995:23110,37996:32629,37997:33453,37998:39340,37999:20467,38e3:24259,38001:25309,38002:25490,38003:25943,38004:26479,38005:30403,38006:29260,38007:32972,38008:32954,38009:36649,38010:37197,38011:20493,38012:22521,38013:23186,38014:26757,38016:26995,38017:29028,38018:29437,38019:36023,38020:22770,38021:36064,38022:38506,38023:36889,38024:34687,38025:31204,38026:30695,38027:33833,38028:20271,38029:21093,38030:21338,38031:25293,38032:26575,38033:27850,38034:30333,38035:31636,38036:31893,38037:33334,38038:34180,38039:36843,38040:26333,38041:28448,38042:29190,38043:32283,38044:33707,38045:39361,38046:40614,38047:20989,38048:31665,38049:30834,38050:31672,38051:32903,38052:31560,38053:27368,38054:24161,38055:32908,38056:30033,38057:30048,38058:20843,38059:37474,38060:28300,38061:30330,38062:37271,38063:39658,38064:20240,38065:32624,38066:25244,38067:31567,38068:38309,38069:40169,38070:22138,38071:22617,38072:34532,38073:38588,38074:20276,38075:21028,38076:21322,38077:21453,38078:21467,38079:24070,38080:25644,38081:26001,38082:26495,38083:27710,38084:27726,38085:29256,38086:29359,38087:29677,38088:30036,38089:32321,38090:33324,38091:34281,38092:36009,38093:31684,38094:37318,38095:29033,38096:38930,38097:39151,38098:25405,38099:26217,38100:30058,38101:30436,38102:30928,38103:34115,38104:34542,38105:21290,38106:21329,38107:21542,38108:22915,38109:24199,38110:24444,38111:24754,38112:25161,38113:25209,38114:25259,38115:26e3,38116:27604,38117:27852,38118:30130,38119:30382,38120:30865,38121:31192,38122:32203,38123:32631,38124:32933,38125:34987,38126:35513,38127:36027,38128:36991,38129:38750,38130:39131,38131:27147,38132:31800,38133:20633,38134:23614,38135:24494,38136:26503,38137:27608,38138:29749,38139:30473,38140:32654,38208:40763,38209:26570,38210:31255,38211:21305,38212:30091,38213:39661,38214:24422,38215:33181,38216:33777,38217:32920,38218:24380,38219:24517,38220:30050,38221:31558,38222:36924,38223:26727,38224:23019,38225:23195,38226:32016,38227:30334,38228:35628,38229:20469,38230:24426,38231:27161,38232:27703,38233:28418,38234:29922,38235:31080,38236:34920,38237:35413,38238:35961,38239:24287,38240:25551,38241:30149,38242:31186,38243:33495,38244:37672,38245:37618,38246:33948,38247:34541,38248:39981,38249:21697,38250:24428,38251:25996,38252:27996,38253:28693,38254:36007,38255:36051,38256:38971,38257:25935,38258:29942,38259:19981,38260:20184,38261:22496,38262:22827,38263:23142,38264:23500,38265:20904,38266:24067,38267:24220,38268:24598,38269:25206,38270:25975,38272:26023,38273:26222,38274:28014,38275:29238,38276:31526,38277:33104,38278:33178,38279:33433,38280:35676,38281:36e3,38282:36070,38283:36212,38284:38428,38285:38468,38286:20398,38287:25771,38288:27494,38289:33310,38290:33889,38291:34154,38292:37096,38293:23553,38294:26963,38295:39080,38296:33914,38297:34135,38298:20239,38299:21103,38300:24489,38301:24133,38302:26381,38303:31119,38304:33145,38305:35079,38306:35206,38307:28149,38308:24343,38309:25173,38310:27832,38311:20175,38312:29289,38313:39826,38314:20998,38315:21563,38316:22132,38317:22707,38318:24996,38319:25198,38320:28954,38321:22894,38322:31881,38323:31966,38324:32027,38325:38640,38326:25991,38327:32862,38328:19993,38329:20341,38330:20853,38331:22592,38332:24163,38333:24179,38334:24330,38335:26564,38336:20006,38337:34109,38338:38281,38339:38491,38340:31859,38341:38913,38342:20731,38343:22721,38344:30294,38345:30887,38346:21029,38347:30629,38348:34065,38349:31622,38350:20559,38351:22793,38352:29255,38353:31687,38354:32232,38355:36794,38356:36820,38357:36941,38358:20415,38359:21193,38360:23081,38361:24321,38362:38829,38363:20445,38364:33303,38365:37610,38366:22275,38367:25429,38368:27497,38369:29995,38370:35036,38371:36628,38372:31298,38373:21215,38374:22675,38375:24917,38376:25098,38377:26286,38378:27597,38379:31807,38380:33769,38381:20515,38382:20472,38383:21253,38384:21574,38385:22577,38386:22857,38387:23453,38388:23792,38389:23791,38390:23849,38391:24214,38392:25265,38393:25447,38394:25918,38395:26041,38396:26379,38464:27861,38465:27873,38466:28921,38467:30770,38468:32299,38469:32990,38470:33459,38471:33804,38472:34028,38473:34562,38474:35090,38475:35370,38476:35914,38477:37030,38478:37586,38479:39165,38480:40179,38481:40300,38482:20047,38483:20129,38484:20621,38485:21078,38486:22346,38487:22952,38488:24125,38489:24536,38490:24537,38491:25151,38492:26292,38493:26395,38494:26576,38495:26834,38496:20882,38497:32033,38498:32938,38499:33192,38500:35584,38501:35980,38502:36031,38503:37502,38504:38450,38505:21536,38506:38956,38507:21271,38508:20693,38509:21340,38510:22696,38511:25778,38512:26420,38513:29287,38514:30566,38515:31302,38516:37350,38517:21187,38518:27809,38519:27526,38520:22528,38521:24140,38522:22868,38523:26412,38524:32763,38525:20961,38526:30406,38528:25705,38529:30952,38530:39764,38531:40635,38532:22475,38533:22969,38534:26151,38535:26522,38536:27598,38537:21737,38538:27097,38539:24149,38540:33180,38541:26517,38542:39850,38543:26622,38544:40018,38545:26717,38546:20134,38547:20451,38548:21448,38549:25273,38550:26411,38551:27819,38552:36804,38553:20397,38554:32365,38555:40639,38556:19975,38557:24930,38558:28288,38559:28459,38560:34067,38561:21619,38562:26410,38563:39749,38564:24051,38565:31637,38566:23724,38567:23494,38568:34588,38569:28234,38570:34001,38571:31252,38572:33032,38573:22937,38574:31885,38575:27665,38576:30496,38577:21209,38578:22818,38579:28961,38580:29279,38581:30683,38582:38695,38583:40289,38584:26891,38585:23167,38586:23064,38587:20901,38588:21517,38589:21629,38590:26126,38591:30431,38592:36855,38593:37528,38594:40180,38595:23018,38596:29277,38597:28357,38598:20813,38599:26825,38600:32191,38601:32236,38602:38754,38603:40634,38604:25720,38605:27169,38606:33538,38607:22916,38608:23391,38609:27611,38610:29467,38611:30450,38612:32178,38613:32791,38614:33945,38615:20786,38616:26408,38617:40665,38618:30446,38619:26466,38620:21247,38621:39173,38622:23588,38623:25147,38624:31870,38625:36016,38626:21839,38627:24758,38628:32011,38629:38272,38630:21249,38631:20063,38632:20918,38633:22812,38634:29242,38635:32822,38636:37326,38637:24357,38638:30690,38639:21380,38640:24441,38641:32004,38642:34220,38643:35379,38644:36493,38645:38742,38646:26611,38647:34222,38648:37971,38649:24841,38650:24840,38651:27833,38652:30290,38720:35565,38721:36664,38722:21807,38723:20305,38724:20778,38725:21191,38726:21451,38727:23461,38728:24189,38729:24736,38730:24962,38731:25558,38732:26377,38733:26586,38734:28263,38735:28044,38736:29494,38737:29495,38738:30001,38739:31056,38740:35029,38741:35480,38742:36938,38743:37009,38744:37109,38745:38596,38746:34701,38747:22805,38748:20104,38749:20313,38750:19982,38751:35465,38752:36671,38753:38928,38754:20653,38755:24188,38756:22934,38757:23481,38758:24248,38759:25562,38760:25594,38761:25793,38762:26332,38763:26954,38764:27096,38765:27915,38766:28342,38767:29076,38768:29992,38769:31407,38770:32650,38771:32768,38772:33865,38773:33993,38774:35201,38775:35617,38776:36362,38777:36965,38778:38525,38779:39178,38780:24958,38781:25233,38782:27442,38784:27779,38785:28020,38786:32716,38787:32764,38788:28096,38789:32645,38790:34746,38791:35064,38792:26469,38793:33713,38794:38972,38795:38647,38796:27931,38797:32097,38798:33853,38799:37226,38800:20081,38801:21365,38802:23888,38803:27396,38804:28651,38805:34253,38806:34349,38807:35239,38808:21033,38809:21519,38810:23653,38811:26446,38812:26792,38813:29702,38814:29827,38815:30178,38816:35023,38817:35041,38818:37324,38819:38626,38820:38520,38821:24459,38822:29575,38823:31435,38824:33870,38825:25504,38826:30053,38827:21129,38828:27969,38829:28316,38830:29705,38831:30041,38832:30827,38833:31890,38834:38534,38835:31452,38836:40845,38837:20406,38838:24942,38839:26053,38840:34396,38841:20102,38842:20142,38843:20698,38844:20001,38845:20940,38846:23534,38847:26009,38848:26753,38849:28092,38850:29471,38851:30274,38852:30637,38853:31260,38854:31975,38855:33391,38856:35538,38857:36988,38858:37327,38859:38517,38860:38936,38861:21147,38862:32209,38863:20523,38864:21400,38865:26519,38866:28107,38867:29136,38868:29747,38869:33256,38870:36650,38871:38563,38872:40023,38873:40607,38874:29792,38875:22593,38876:28057,38877:32047,38878:39006,38879:20196,38880:20278,38881:20363,38882:20919,38883:21169,38884:23994,38885:24604,38886:29618,38887:31036,38888:33491,38889:37428,38890:38583,38891:38646,38892:38666,38893:40599,38894:40802,38895:26278,38896:27508,38897:21015,38898:21155,38899:28872,38900:35010,38901:24265,38902:24651,38903:24976,38904:28451,38905:29001,38906:31806,38907:32244,38908:32879,38976:34030,38977:36899,38978:37676,38979:21570,38980:39791,38981:27347,38982:28809,38983:36034,38984:36335,38985:38706,38986:21172,38987:23105,38988:24266,38989:24324,38990:26391,38991:27004,38992:27028,38993:28010,38994:28431,38995:29282,38996:29436,38997:31725,38998:32769,38999:32894,39e3:34635,39001:37070,39002:20845,39003:40595,39004:31108,39005:32907,39006:37682,39007:35542,39008:20525,39009:21644,39010:35441,39011:27498,39012:36036,39013:33031,39014:24785,39015:26528,39016:40434,39017:20121,39018:20120,39019:39952,39020:35435,39021:34241,39022:34152,39023:26880,39024:28286,39025:30871,39026:33109,39071:24332,39072:19984,39073:19989,39074:20010,39075:20017,39076:20022,39077:20028,39078:20031,39079:20034,39080:20054,39081:20056,39082:20098,39083:20101,39084:35947,39085:20106,39086:33298,39087:24333,39088:20110,39089:20126,39090:20127,39091:20128,39092:20130,39093:20144,39094:20147,39095:20150,39096:20174,39097:20173,39098:20164,39099:20166,39100:20162,39101:20183,39102:20190,39103:20205,39104:20191,39105:20215,39106:20233,39107:20314,39108:20272,39109:20315,39110:20317,39111:20311,39112:20295,39113:20342,39114:20360,39115:20367,39116:20376,39117:20347,39118:20329,39119:20336,39120:20369,39121:20335,39122:20358,39123:20374,39124:20760,39125:20436,39126:20447,39127:20430,39128:20440,39129:20443,39130:20433,39131:20442,39132:20432,39133:20452,39134:20453,39135:20506,39136:20520,39137:20500,39138:20522,39139:20517,39140:20485,39141:20252,39142:20470,39143:20513,39144:20521,39145:20524,39146:20478,39147:20463,39148:20497,39149:20486,39150:20547,39151:20551,39152:26371,39153:20565,39154:20560,39155:20552,39156:20570,39157:20566,39158:20588,39159:20600,39160:20608,39161:20634,39162:20613,39163:20660,39164:20658,39232:20681,39233:20682,39234:20659,39235:20674,39236:20694,39237:20702,39238:20709,39239:20717,39240:20707,39241:20718,39242:20729,39243:20725,39244:20745,39245:20737,39246:20738,39247:20758,39248:20757,39249:20756,39250:20762,39251:20769,39252:20794,39253:20791,39254:20796,39255:20795,39256:20799,39257:20800,39258:20818,39259:20812,39260:20820,39261:20834,39262:31480,39263:20841,39264:20842,39265:20846,39266:20864,39267:20866,39268:22232,39269:20876,39270:20873,39271:20879,39272:20881,39273:20883,39274:20885,39275:20886,39276:20900,39277:20902,39278:20898,39279:20905,39280:20906,39281:20907,39282:20915,39283:20913,39284:20914,39285:20912,39286:20917,39287:20925,39288:20933,39289:20937,39290:20955,39291:20960,39292:34389,39293:20969,39294:20973,39296:20976,39297:20981,39298:20990,39299:20996,39300:21003,39301:21012,39302:21006,39303:21031,39304:21034,39305:21038,39306:21043,39307:21049,39308:21071,39309:21060,39310:21067,39311:21068,39312:21086,39313:21076,39314:21098,39315:21108,39316:21097,39317:21107,39318:21119,39319:21117,39320:21133,39321:21140,39322:21138,39323:21105,39324:21128,39325:21137,39326:36776,39327:36775,39328:21164,39329:21165,39330:21180,39331:21173,39332:21185,39333:21197,39334:21207,39335:21214,39336:21219,39337:21222,39338:39149,39339:21216,39340:21235,39341:21237,39342:21240,39343:21241,39344:21254,39345:21256,39346:30008,39347:21261,39348:21264,39349:21263,39350:21269,39351:21274,39352:21283,39353:21295,39354:21297,39355:21299,39356:21304,39357:21312,39358:21318,39359:21317,39360:19991,39361:21321,39362:21325,39363:20950,39364:21342,39365:21353,39366:21358,39367:22808,39368:21371,39369:21367,39370:21378,39371:21398,39372:21408,39373:21414,39374:21413,39375:21422,39376:21424,39377:21430,39378:21443,39379:31762,39380:38617,39381:21471,39382:26364,39383:29166,39384:21486,39385:21480,39386:21485,39387:21498,39388:21505,39389:21565,39390:21568,39391:21548,39392:21549,39393:21564,39394:21550,39395:21558,39396:21545,39397:21533,39398:21582,39399:21647,39400:21621,39401:21646,39402:21599,39403:21617,39404:21623,39405:21616,39406:21650,39407:21627,39408:21632,39409:21622,39410:21636,39411:21648,39412:21638,39413:21703,39414:21666,39415:21688,39416:21669,39417:21676,39418:21700,39419:21704,39420:21672,39488:21675,39489:21698,39490:21668,39491:21694,39492:21692,39493:21720,39494:21733,39495:21734,39496:21775,39497:21780,39498:21757,39499:21742,39500:21741,39501:21754,39502:21730,39503:21817,39504:21824,39505:21859,39506:21836,39507:21806,39508:21852,39509:21829,39510:21846,39511:21847,39512:21816,39513:21811,39514:21853,39515:21913,39516:21888,39517:21679,39518:21898,39519:21919,39520:21883,39521:21886,39522:21912,39523:21918,39524:21934,39525:21884,39526:21891,39527:21929,39528:21895,39529:21928,39530:21978,39531:21957,39532:21983,39533:21956,39534:21980,39535:21988,39536:21972,39537:22036,39538:22007,39539:22038,39540:22014,39541:22013,39542:22043,39543:22009,39544:22094,39545:22096,39546:29151,39547:22068,39548:22070,39549:22066,39550:22072,39552:22123,39553:22116,39554:22063,39555:22124,39556:22122,39557:22150,39558:22144,39559:22154,39560:22176,39561:22164,39562:22159,39563:22181,39564:22190,39565:22198,39566:22196,39567:22210,39568:22204,39569:22209,39570:22211,39571:22208,39572:22216,39573:22222,39574:22225,39575:22227,39576:22231,39577:22254,39578:22265,39579:22272,39580:22271,39581:22276,39582:22281,39583:22280,39584:22283,39585:22285,39586:22291,39587:22296,39588:22294,39589:21959,39590:22300,39591:22310,39592:22327,39593:22328,39594:22350,39595:22331,39596:22336,39597:22351,39598:22377,39599:22464,39600:22408,39601:22369,39602:22399,39603:22409,39604:22419,39605:22432,39606:22451,39607:22436,39608:22442,39609:22448,39610:22467,39611:22470,39612:22484,39613:22482,39614:22483,39615:22538,39616:22486,39617:22499,39618:22539,39619:22553,39620:22557,39621:22642,39622:22561,39623:22626,39624:22603,39625:22640,39626:27584,39627:22610,39628:22589,39629:22649,39630:22661,39631:22713,39632:22687,39633:22699,39634:22714,39635:22750,39636:22715,39637:22712,39638:22702,39639:22725,39640:22739,39641:22737,39642:22743,39643:22745,39644:22744,39645:22757,39646:22748,39647:22756,39648:22751,39649:22767,39650:22778,39651:22777,39652:22779,39653:22780,39654:22781,39655:22786,39656:22794,39657:22800,39658:22811,39659:26790,39660:22821,39661:22828,39662:22829,39663:22834,39664:22840,39665:22846,39666:31442,39667:22869,39668:22864,39669:22862,39670:22874,39671:22872,39672:22882,39673:22880,39674:22887,39675:22892,39676:22889,39744:22904,39745:22913,39746:22941,39747:20318,39748:20395,39749:22947,39750:22962,39751:22982,39752:23016,39753:23004,39754:22925,39755:23001,39756:23002,39757:23077,39758:23071,39759:23057,39760:23068,39761:23049,39762:23066,39763:23104,39764:23148,39765:23113,39766:23093,39767:23094,39768:23138,39769:23146,39770:23194,39771:23228,39772:23230,39773:23243,39774:23234,39775:23229,39776:23267,39777:23255,39778:23270,39779:23273,39780:23254,39781:23290,39782:23291,39783:23308,39784:23307,39785:23318,39786:23346,39787:23248,39788:23338,39789:23350,39790:23358,39791:23363,39792:23365,39793:23360,39794:23377,39795:23381,39796:23386,39797:23387,39798:23397,39799:23401,39800:23408,39801:23411,39802:23413,39803:23416,39804:25992,39805:23418,39806:23424,39808:23427,39809:23462,39810:23480,39811:23491,39812:23495,39813:23497,39814:23508,39815:23504,39816:23524,39817:23526,39818:23522,39819:23518,39820:23525,39821:23531,39822:23536,39823:23542,39824:23539,39825:23557,39826:23559,39827:23560,39828:23565,39829:23571,39830:23584,39831:23586,39832:23592,39833:23608,39834:23609,39835:23617,39836:23622,39837:23630,39838:23635,39839:23632,39840:23631,39841:23409,39842:23660,39843:23662,39844:20066,39845:23670,39846:23673,39847:23692,39848:23697,39849:23700,39850:22939,39851:23723,39852:23739,39853:23734,39854:23740,39855:23735,39856:23749,39857:23742,39858:23751,39859:23769,39860:23785,39861:23805,39862:23802,39863:23789,39864:23948,39865:23786,39866:23819,39867:23829,39868:23831,39869:23900,39870:23839,39871:23835,39872:23825,39873:23828,39874:23842,39875:23834,39876:23833,39877:23832,39878:23884,39879:23890,39880:23886,39881:23883,39882:23916,39883:23923,39884:23926,39885:23943,39886:23940,39887:23938,39888:23970,39889:23965,39890:23980,39891:23982,39892:23997,39893:23952,39894:23991,39895:23996,39896:24009,39897:24013,39898:24019,39899:24018,39900:24022,39901:24027,39902:24043,39903:24050,39904:24053,39905:24075,39906:24090,39907:24089,39908:24081,39909:24091,39910:24118,39911:24119,39912:24132,39913:24131,39914:24128,39915:24142,39916:24151,39917:24148,39918:24159,39919:24162,39920:24164,39921:24135,39922:24181,39923:24182,39924:24186,39925:40636,39926:24191,39927:24224,39928:24257,39929:24258,39930:24264,39931:24272,39932:24271,4e4:24278,40001:24291,40002:24285,40003:24282,40004:24283,40005:24290,40006:24289,40007:24296,40008:24297,40009:24300,40010:24305,40011:24307,40012:24304,40013:24308,40014:24312,40015:24318,40016:24323,40017:24329,40018:24413,40019:24412,40020:24331,40021:24337,40022:24342,40023:24361,40024:24365,40025:24376,40026:24385,40027:24392,40028:24396,40029:24398,40030:24367,40031:24401,40032:24406,40033:24407,40034:24409,40035:24417,40036:24429,40037:24435,40038:24439,40039:24451,40040:24450,40041:24447,40042:24458,40043:24456,40044:24465,40045:24455,40046:24478,40047:24473,40048:24472,40049:24480,40050:24488,40051:24493,40052:24508,40053:24534,40054:24571,40055:24548,40056:24568,40057:24561,40058:24541,40059:24755,40060:24575,40061:24609,40062:24672,40064:24601,40065:24592,40066:24617,40067:24590,40068:24625,40069:24603,40070:24597,40071:24619,40072:24614,40073:24591,40074:24634,40075:24666,40076:24641,40077:24682,40078:24695,40079:24671,40080:24650,40081:24646,40082:24653,40083:24675,40084:24643,40085:24676,40086:24642,40087:24684,40088:24683,40089:24665,40090:24705,40091:24717,40092:24807,40093:24707,40094:24730,40095:24708,40096:24731,40097:24726,40098:24727,40099:24722,40100:24743,40101:24715,40102:24801,40103:24760,40104:24800,40105:24787,40106:24756,40107:24560,40108:24765,40109:24774,40110:24757,40111:24792,40112:24909,40113:24853,40114:24838,40115:24822,40116:24823,40117:24832,40118:24820,40119:24826,40120:24835,40121:24865,40122:24827,40123:24817,40124:24845,40125:24846,40126:24903,40127:24894,40128:24872,40129:24871,40130:24906,40131:24895,40132:24892,40133:24876,40134:24884,40135:24893,40136:24898,40137:24900,40138:24947,40139:24951,40140:24920,40141:24921,40142:24922,40143:24939,40144:24948,40145:24943,40146:24933,40147:24945,40148:24927,40149:24925,40150:24915,40151:24949,40152:24985,40153:24982,40154:24967,40155:25004,40156:24980,40157:24986,40158:24970,40159:24977,40160:25003,40161:25006,40162:25036,40163:25034,40164:25033,40165:25079,40166:25032,40167:25027,40168:25030,40169:25018,40170:25035,40171:32633,40172:25037,40173:25062,40174:25059,40175:25078,40176:25082,40177:25076,40178:25087,40179:25085,40180:25084,40181:25086,40182:25088,40183:25096,40184:25097,40185:25101,40186:25100,40187:25108,40188:25115,40256:25118,40257:25121,40258:25130,40259:25134,40260:25136,40261:25138,40262:25139,40263:25153,40264:25166,40265:25182,40266:25187,40267:25179,40268:25184,40269:25192,40270:25212,40271:25218,40272:25225,40273:25214,40274:25234,40275:25235,40276:25238,40277:25300,40278:25219,40279:25236,40280:25303,40281:25297,40282:25275,40283:25295,40284:25343,40285:25286,40286:25812,40287:25288,40288:25308,40289:25292,40290:25290,40291:25282,40292:25287,40293:25243,40294:25289,40295:25356,40296:25326,40297:25329,40298:25383,40299:25346,40300:25352,40301:25327,40302:25333,40303:25424,40304:25406,40305:25421,40306:25628,40307:25423,40308:25494,40309:25486,40310:25472,40311:25515,40312:25462,40313:25507,40314:25487,40315:25481,40316:25503,40317:25525,40318:25451,40320:25449,40321:25534,40322:25577,40323:25536,40324:25542,40325:25571,40326:25545,40327:25554,40328:25590,40329:25540,40330:25622,40331:25652,40332:25606,40333:25619,40334:25638,40335:25654,40336:25885,40337:25623,40338:25640,40339:25615,40340:25703,40341:25711,40342:25718,40343:25678,40344:25898,40345:25749,40346:25747,40347:25765,40348:25769,40349:25736,40350:25788,40351:25818,40352:25810,40353:25797,40354:25799,40355:25787,40356:25816,40357:25794,40358:25841,40359:25831,40360:33289,40361:25824,40362:25825,40363:25260,40364:25827,40365:25839,40366:25900,40367:25846,40368:25844,40369:25842,40370:25850,40371:25856,40372:25853,40373:25880,40374:25884,40375:25861,40376:25892,40377:25891,40378:25899,40379:25908,40380:25909,40381:25911,40382:25910,40383:25912,40384:30027,40385:25928,40386:25942,40387:25941,40388:25933,40389:25944,40390:25950,40391:25949,40392:25970,40393:25976,40394:25986,40395:25987,40396:35722,40397:26011,40398:26015,40399:26027,40400:26039,40401:26051,40402:26054,40403:26049,40404:26052,40405:26060,40406:26066,40407:26075,40408:26073,40409:26080,40410:26081,40411:26097,40412:26482,40413:26122,40414:26115,40415:26107,40416:26483,40417:26165,40418:26166,40419:26164,40420:26140,40421:26191,40422:26180,40423:26185,40424:26177,40425:26206,40426:26205,40427:26212,40428:26215,40429:26216,40430:26207,40431:26210,40432:26224,40433:26243,40434:26248,40435:26254,40436:26249,40437:26244,40438:26264,40439:26269,40440:26305,40441:26297,40442:26313,40443:26302,40444:26300,40512:26308,40513:26296,40514:26326,40515:26330,40516:26336,40517:26175,40518:26342,40519:26345,40520:26352,40521:26357,40522:26359,40523:26383,40524:26390,40525:26398,40526:26406,40527:26407,40528:38712,40529:26414,40530:26431,40531:26422,40532:26433,40533:26424,40534:26423,40535:26438,40536:26462,40537:26464,40538:26457,40539:26467,40540:26468,40541:26505,40542:26480,40543:26537,40544:26492,40545:26474,40546:26508,40547:26507,40548:26534,40549:26529,40550:26501,40551:26551,40552:26607,40553:26548,40554:26604,40555:26547,40556:26601,40557:26552,40558:26596,40559:26590,40560:26589,40561:26594,40562:26606,40563:26553,40564:26574,40565:26566,40566:26599,40567:27292,40568:26654,40569:26694,40570:26665,40571:26688,40572:26701,40573:26674,40574:26702,40576:26803,40577:26667,40578:26713,40579:26723,40580:26743,40581:26751,40582:26783,40583:26767,40584:26797,40585:26772,40586:26781,40587:26779,40588:26755,40589:27310,40590:26809,40591:26740,40592:26805,40593:26784,40594:26810,40595:26895,40596:26765,40597:26750,40598:26881,40599:26826,40600:26888,40601:26840,40602:26914,40603:26918,40604:26849,40605:26892,40606:26829,40607:26836,40608:26855,40609:26837,40610:26934,40611:26898,40612:26884,40613:26839,40614:26851,40615:26917,40616:26873,40617:26848,40618:26863,40619:26920,40620:26922,40621:26906,40622:26915,40623:26913,40624:26822,40625:27001,40626:26999,40627:26972,40628:27e3,40629:26987,40630:26964,40631:27006,40632:26990,40633:26937,40634:26996,40635:26941,40636:26969,40637:26928,40638:26977,40639:26974,40640:26973,40641:27009,40642:26986,40643:27058,40644:27054,40645:27088,40646:27071,40647:27073,40648:27091,40649:27070,40650:27086,40651:23528,40652:27082,40653:27101,40654:27067,40655:27075,40656:27047,40657:27182,40658:27025,40659:27040,40660:27036,40661:27029,40662:27060,40663:27102,40664:27112,40665:27138,40666:27163,40667:27135,40668:27402,40669:27129,40670:27122,40671:27111,40672:27141,40673:27057,40674:27166,40675:27117,40676:27156,40677:27115,40678:27146,40679:27154,40680:27329,40681:27171,40682:27155,40683:27204,40684:27148,40685:27250,40686:27190,40687:27256,40688:27207,40689:27234,40690:27225,40691:27238,40692:27208,40693:27192,40694:27170,40695:27280,40696:27277,40697:27296,40698:27268,40699:27298,40700:27299,40768:27287,40769:34327,40770:27323,40771:27331,40772:27330,40773:27320,40774:27315,40775:27308,40776:27358,40777:27345,40778:27359,40779:27306,40780:27354,40781:27370,40782:27387,40783:27397,40784:34326,40785:27386,40786:27410,40787:27414,40788:39729,40789:27423,40790:27448,40791:27447,40792:30428,40793:27449,40794:39150,40795:27463,40796:27459,40797:27465,40798:27472,40799:27481,40800:27476,40801:27483,40802:27487,40803:27489,40804:27512,40805:27513,40806:27519,40807:27520,40808:27524,40809:27523,40810:27533,40811:27544,40812:27541,40813:27550,40814:27556,40815:27562,40816:27563,40817:27567,40818:27570,40819:27569,40820:27571,40821:27575,40822:27580,40823:27590,40824:27595,40825:27603,40826:27615,40827:27628,40828:27627,40829:27635,40830:27631,40832:40638,40833:27656,40834:27667,40835:27668,40836:27675,40837:27684,40838:27683,40839:27742,40840:27733,40841:27746,40842:27754,40843:27778,40844:27789,40845:27802,40846:27777,40847:27803,40848:27774,40849:27752,40850:27763,40851:27794,40852:27792,40853:27844,40854:27889,40855:27859,40856:27837,40857:27863,40858:27845,40859:27869,40860:27822,40861:27825,40862:27838,40863:27834,40864:27867,40865:27887,40866:27865,40867:27882,40868:27935,40869:34893,40870:27958,40871:27947,40872:27965,40873:27960,40874:27929,40875:27957,40876:27955,40877:27922,40878:27916,40879:28003,40880:28051,40881:28004,40882:27994,40883:28025,40884:27993,40885:28046,40886:28053,40887:28644,40888:28037,40889:28153,40890:28181,40891:28170,40892:28085,40893:28103,40894:28134,40895:28088,40896:28102,40897:28140,40898:28126,40899:28108,40900:28136,40901:28114,40902:28101,40903:28154,40904:28121,40905:28132,40906:28117,40907:28138,40908:28142,40909:28205,40910:28270,40911:28206,40912:28185,40913:28274,40914:28255,40915:28222,40916:28195,40917:28267,40918:28203,40919:28278,40920:28237,40921:28191,40922:28227,40923:28218,40924:28238,40925:28196,40926:28415,40927:28189,40928:28216,40929:28290,40930:28330,40931:28312,40932:28361,40933:28343,40934:28371,40935:28349,40936:28335,40937:28356,40938:28338,40939:28372,40940:28373,40941:28303,40942:28325,40943:28354,40944:28319,40945:28481,40946:28433,40947:28748,40948:28396,40949:28408,40950:28414,40951:28479,40952:28402,40953:28465,40954:28399,40955:28466,40956:28364,161:65377,162:65378,163:65379,164:65380,165:65381,166:65382,167:65383,168:65384,169:65385,170:65386,171:65387,172:65388,173:65389,174:65390,175:65391,176:65392,177:65393,178:65394,179:65395,180:65396,181:65397,182:65398,183:65399,184:65400,185:65401,186:65402,187:65403,188:65404,189:65405,190:65406,191:65407,192:65408,193:65409,194:65410,195:65411,196:65412,197:65413,198:65414,199:65415,200:65416,201:65417,202:65418,203:65419,204:65420,205:65421,206:65422,207:65423,208:65424,209:65425,210:65426,211:65427,212:65428,213:65429,214:65430,215:65431,216:65432,217:65433,218:65434,219:65435,220:65436,221:65437,222:65438,223:65439,57408:28478,57409:28435,57410:28407,57411:28550,57412:28538,57413:28536,57414:28545,57415:28544,57416:28527,57417:28507,57418:28659,57419:28525,57420:28546,57421:28540,57422:28504,57423:28558,57424:28561,57425:28610,57426:28518,57427:28595,57428:28579,57429:28577,57430:28580,57431:28601,57432:28614,57433:28586,57434:28639,57435:28629,57436:28652,57437:28628,57438:28632,57439:28657,57440:28654,57441:28635,57442:28681,57443:28683,57444:28666,57445:28689,57446:28673,57447:28687,57448:28670,57449:28699,57450:28698,57451:28532,57452:28701,57453:28696,57454:28703,57455:28720,57456:28734,57457:28722,57458:28753,57459:28771,57460:28825,57461:28818,57462:28847,57463:28913,57464:28844,57465:28856,57466:28851,57467:28846,57468:28895,57469:28875,57470:28893,57472:28889,57473:28937,57474:28925,57475:28956,57476:28953,57477:29029,57478:29013,57479:29064,57480:29030,57481:29026,57482:29004,57483:29014,57484:29036,57485:29071,57486:29179,57487:29060,57488:29077,57489:29096,57490:29100,57491:29143,57492:29113,57493:29118,57494:29138,57495:29129,57496:29140,57497:29134,57498:29152,57499:29164,57500:29159,57501:29173,57502:29180,57503:29177,57504:29183,57505:29197,57506:29200,57507:29211,57508:29224,57509:29229,57510:29228,57511:29232,57512:29234,57513:29243,57514:29244,57515:29247,57516:29248,57517:29254,57518:29259,57519:29272,57520:29300,57521:29310,57522:29314,57523:29313,57524:29319,57525:29330,57526:29334,57527:29346,57528:29351,57529:29369,57530:29362,57531:29379,57532:29382,57533:29380,57534:29390,57535:29394,57536:29410,57537:29408,57538:29409,57539:29433,57540:29431,57541:20495,57542:29463,57543:29450,57544:29468,57545:29462,57546:29469,57547:29492,57548:29487,57549:29481,57550:29477,57551:29502,57552:29518,57553:29519,57554:40664,57555:29527,57556:29546,57557:29544,57558:29552,57559:29560,57560:29557,57561:29563,57562:29562,57563:29640,57564:29619,57565:29646,57566:29627,57567:29632,57568:29669,57569:29678,57570:29662,57571:29858,57572:29701,57573:29807,57574:29733,57575:29688,57576:29746,57577:29754,57578:29781,57579:29759,57580:29791,57581:29785,57582:29761,57583:29788,57584:29801,57585:29808,57586:29795,57587:29802,57588:29814,57589:29822,57590:29835,57591:29854,57592:29863,57593:29898,57594:29903,57595:29908,57596:29681,57664:29920,57665:29923,57666:29927,57667:29929,57668:29934,57669:29938,57670:29936,57671:29937,57672:29944,57673:29943,57674:29956,57675:29955,57676:29957,57677:29964,57678:29966,57679:29965,57680:29973,57681:29971,57682:29982,57683:29990,57684:29996,57685:30012,57686:30020,57687:30029,57688:30026,57689:30025,57690:30043,57691:30022,57692:30042,57693:30057,57694:30052,57695:30055,57696:30059,57697:30061,57698:30072,57699:30070,57700:30086,57701:30087,57702:30068,57703:30090,57704:30089,57705:30082,57706:30100,57707:30106,57708:30109,57709:30117,57710:30115,57711:30146,57712:30131,57713:30147,57714:30133,57715:30141,57716:30136,57717:30140,57718:30129,57719:30157,57720:30154,57721:30162,57722:30169,57723:30179,57724:30174,57725:30206,57726:30207,57728:30204,57729:30209,57730:30192,57731:30202,57732:30194,57733:30195,57734:30219,57735:30221,57736:30217,57737:30239,57738:30247,57739:30240,57740:30241,57741:30242,57742:30244,57743:30260,57744:30256,57745:30267,57746:30279,57747:30280,57748:30278,57749:30300,57750:30296,57751:30305,57752:30306,57753:30312,57754:30313,57755:30314,57756:30311,57757:30316,57758:30320,57759:30322,57760:30326,57761:30328,57762:30332,57763:30336,57764:30339,57765:30344,57766:30347,57767:30350,57768:30358,57769:30355,57770:30361,57771:30362,57772:30384,57773:30388,57774:30392,57775:30393,57776:30394,57777:30402,57778:30413,57779:30422,57780:30418,57781:30430,57782:30433,57783:30437,57784:30439,57785:30442,57786:34351,57787:30459,57788:30472,57789:30471,57790:30468,57791:30505,57792:30500,57793:30494,57794:30501,57795:30502,57796:30491,57797:30519,57798:30520,57799:30535,57800:30554,57801:30568,57802:30571,57803:30555,57804:30565,57805:30591,57806:30590,57807:30585,57808:30606,57809:30603,57810:30609,57811:30624,57812:30622,57813:30640,57814:30646,57815:30649,57816:30655,57817:30652,57818:30653,57819:30651,57820:30663,57821:30669,57822:30679,57823:30682,57824:30684,57825:30691,57826:30702,57827:30716,57828:30732,57829:30738,57830:31014,57831:30752,57832:31018,57833:30789,57834:30862,57835:30836,57836:30854,57837:30844,57838:30874,57839:30860,57840:30883,57841:30901,57842:30890,57843:30895,57844:30929,57845:30918,57846:30923,57847:30932,57848:30910,57849:30908,57850:30917,57851:30922,57852:30956,57920:30951,57921:30938,57922:30973,57923:30964,57924:30983,57925:30994,57926:30993,57927:31001,57928:31020,57929:31019,57930:31040,57931:31072,57932:31063,57933:31071,57934:31066,57935:31061,57936:31059,57937:31098,57938:31103,57939:31114,57940:31133,57941:31143,57942:40779,57943:31146,57944:31150,57945:31155,57946:31161,57947:31162,57948:31177,57949:31189,57950:31207,57951:31212,57952:31201,57953:31203,57954:31240,57955:31245,57956:31256,57957:31257,57958:31264,57959:31263,57960:31104,57961:31281,57962:31291,57963:31294,57964:31287,57965:31299,57966:31319,57967:31305,57968:31329,57969:31330,57970:31337,57971:40861,57972:31344,57973:31353,57974:31357,57975:31368,57976:31383,57977:31381,57978:31384,57979:31382,57980:31401,57981:31432,57982:31408,57984:31414,57985:31429,57986:31428,57987:31423,57988:36995,57989:31431,57990:31434,57991:31437,57992:31439,57993:31445,57994:31443,57995:31449,57996:31450,57997:31453,57998:31457,57999:31458,58e3:31462,58001:31469,58002:31472,58003:31490,58004:31503,58005:31498,58006:31494,58007:31539,58008:31512,58009:31513,58010:31518,58011:31541,58012:31528,58013:31542,58014:31568,58015:31610,58016:31492,58017:31565,58018:31499,58019:31564,58020:31557,58021:31605,58022:31589,58023:31604,58024:31591,58025:31600,58026:31601,58027:31596,58028:31598,58029:31645,58030:31640,58031:31647,58032:31629,58033:31644,58034:31642,58035:31627,58036:31634,58037:31631,58038:31581,58039:31641,58040:31691,58041:31681,58042:31692,58043:31695,58044:31668,58045:31686,58046:31709,58047:31721,58048:31761,58049:31764,58050:31718,58051:31717,58052:31840,58053:31744,58054:31751,58055:31763,58056:31731,58057:31735,58058:31767,58059:31757,58060:31734,58061:31779,58062:31783,58063:31786,58064:31775,58065:31799,58066:31787,58067:31805,58068:31820,58069:31811,58070:31828,58071:31823,58072:31808,58073:31824,58074:31832,58075:31839,58076:31844,58077:31830,58078:31845,58079:31852,58080:31861,58081:31875,58082:31888,58083:31908,58084:31917,58085:31906,58086:31915,58087:31905,58088:31912,58089:31923,58090:31922,58091:31921,58092:31918,58093:31929,58094:31933,58095:31936,58096:31941,58097:31938,58098:31960,58099:31954,58100:31964,58101:31970,58102:39739,58103:31983,58104:31986,58105:31988,58106:31990,58107:31994,58108:32006,58176:32002,58177:32028,58178:32021,58179:32010,58180:32069,58181:32075,58182:32046,58183:32050,58184:32063,58185:32053,58186:32070,58187:32115,58188:32086,58189:32078,58190:32114,58191:32104,58192:32110,58193:32079,58194:32099,58195:32147,58196:32137,58197:32091,58198:32143,58199:32125,58200:32155,58201:32186,58202:32174,58203:32163,58204:32181,58205:32199,58206:32189,58207:32171,58208:32317,58209:32162,58210:32175,58211:32220,58212:32184,58213:32159,58214:32176,58215:32216,58216:32221,58217:32228,58218:32222,58219:32251,58220:32242,58221:32225,58222:32261,58223:32266,58224:32291,58225:32289,58226:32274,58227:32305,58228:32287,58229:32265,58230:32267,58231:32290,58232:32326,58233:32358,58234:32315,58235:32309,58236:32313,58237:32323,58238:32311,58240:32306,58241:32314,58242:32359,58243:32349,58244:32342,58245:32350,58246:32345,58247:32346,58248:32377,58249:32362,58250:32361,58251:32380,58252:32379,58253:32387,58254:32213,58255:32381,58256:36782,58257:32383,58258:32392,58259:32393,58260:32396,58261:32402,58262:32400,58263:32403,58264:32404,58265:32406,58266:32398,58267:32411,58268:32412,58269:32568,58270:32570,58271:32581,58272:32588,58273:32589,58274:32590,58275:32592,58276:32593,58277:32597,58278:32596,58279:32600,58280:32607,58281:32608,58282:32616,58283:32617,58284:32615,58285:32632,58286:32642,58287:32646,58288:32643,58289:32648,58290:32647,58291:32652,58292:32660,58293:32670,58294:32669,58295:32666,58296:32675,58297:32687,58298:32690,58299:32697,58300:32686,58301:32694,58302:32696,58303:35697,58304:32709,58305:32710,58306:32714,58307:32725,58308:32724,58309:32737,58310:32742,58311:32745,58312:32755,58313:32761,58314:39132,58315:32774,58316:32772,58317:32779,58318:32786,58319:32792,58320:32793,58321:32796,58322:32801,58323:32808,58324:32831,58325:32827,58326:32842,58327:32838,58328:32850,58329:32856,58330:32858,58331:32863,58332:32866,58333:32872,58334:32883,58335:32882,58336:32880,58337:32886,58338:32889,58339:32893,58340:32895,58341:32900,58342:32902,58343:32901,58344:32923,58345:32915,58346:32922,58347:32941,58348:20880,58349:32940,58350:32987,58351:32997,58352:32985,58353:32989,58354:32964,58355:32986,58356:32982,58357:33033,58358:33007,58359:33009,58360:33051,58361:33065,58362:33059,58363:33071,58364:33099,58432:38539,58433:33094,58434:33086,58435:33107,58436:33105,58437:33020,58438:33137,58439:33134,58440:33125,58441:33126,58442:33140,58443:33155,58444:33160,58445:33162,58446:33152,58447:33154,58448:33184,58449:33173,58450:33188,58451:33187,58452:33119,58453:33171,58454:33193,58455:33200,58456:33205,58457:33214,58458:33208,58459:33213,58460:33216,58461:33218,58462:33210,58463:33225,58464:33229,58465:33233,58466:33241,58467:33240,58468:33224,58469:33242,58470:33247,58471:33248,58472:33255,58473:33274,58474:33275,58475:33278,58476:33281,58477:33282,58478:33285,58479:33287,58480:33290,58481:33293,58482:33296,58483:33302,58484:33321,58485:33323,58486:33336,58487:33331,58488:33344,58489:33369,58490:33368,58491:33373,58492:33370,58493:33375,58494:33380,58496:33378,58497:33384,58498:33386,58499:33387,58500:33326,58501:33393,58502:33399,58503:33400,58504:33406,58505:33421,58506:33426,58507:33451,58508:33439,58509:33467,58510:33452,58511:33505,58512:33507,58513:33503,58514:33490,58515:33524,58516:33523,58517:33530,58518:33683,58519:33539,58520:33531,58521:33529,58522:33502,58523:33542,58524:33500,58525:33545,58526:33497,58527:33589,58528:33588,58529:33558,58530:33586,58531:33585,58532:33600,58533:33593,58534:33616,58535:33605,58536:33583,58537:33579,58538:33559,58539:33560,58540:33669,58541:33690,58542:33706,58543:33695,58544:33698,58545:33686,58546:33571,58547:33678,58548:33671,58549:33674,58550:33660,58551:33717,58552:33651,58553:33653,58554:33696,58555:33673,58556:33704,58557:33780,58558:33811,58559:33771,58560:33742,58561:33789,58562:33795,58563:33752,58564:33803,58565:33729,58566:33783,58567:33799,58568:33760,58569:33778,58570:33805,58571:33826,58572:33824,58573:33725,58574:33848,58575:34054,58576:33787,58577:33901,58578:33834,58579:33852,58580:34138,58581:33924,58582:33911,58583:33899,58584:33965,58585:33902,58586:33922,58587:33897,58588:33862,58589:33836,58590:33903,58591:33913,58592:33845,58593:33994,58594:33890,58595:33977,58596:33983,58597:33951,58598:34009,58599:33997,58600:33979,58601:34010,58602:34e3,58603:33985,58604:33990,58605:34006,58606:33953,58607:34081,58608:34047,58609:34036,58610:34071,58611:34072,58612:34092,58613:34079,58614:34069,58615:34068,58616:34044,58617:34112,58618:34147,58619:34136,58620:34120,58688:34113,58689:34306,58690:34123,58691:34133,58692:34176,58693:34212,58694:34184,58695:34193,58696:34186,58697:34216,58698:34157,58699:34196,58700:34203,58701:34282,58702:34183,58703:34204,58704:34167,58705:34174,58706:34192,58707:34249,58708:34234,58709:34255,58710:34233,58711:34256,58712:34261,58713:34269,58714:34277,58715:34268,58716:34297,58717:34314,58718:34323,58719:34315,58720:34302,58721:34298,58722:34310,58723:34338,58724:34330,58725:34352,58726:34367,58727:34381,58728:20053,58729:34388,58730:34399,58731:34407,58732:34417,58733:34451,58734:34467,58735:34473,58736:34474,58737:34443,58738:34444,58739:34486,58740:34479,58741:34500,58742:34502,58743:34480,58744:34505,58745:34851,58746:34475,58747:34516,58748:34526,58749:34537,58750:34540,58752:34527,58753:34523,58754:34543,58755:34578,58756:34566,58757:34568,58758:34560,58759:34563,58760:34555,58761:34577,58762:34569,58763:34573,58764:34553,58765:34570,58766:34612,58767:34623,58768:34615,58769:34619,58770:34597,58771:34601,58772:34586,58773:34656,58774:34655,58775:34680,58776:34636,58777:34638,58778:34676,58779:34647,58780:34664,58781:34670,58782:34649,58783:34643,58784:34659,58785:34666,58786:34821,58787:34722,58788:34719,58789:34690,58790:34735,58791:34763,58792:34749,58793:34752,58794:34768,58795:38614,58796:34731,58797:34756,58798:34739,58799:34759,58800:34758,58801:34747,58802:34799,58803:34802,58804:34784,58805:34831,58806:34829,58807:34814,58808:34806,58809:34807,58810:34830,58811:34770,58812:34833,58813:34838,58814:34837,58815:34850,58816:34849,58817:34865,58818:34870,58819:34873,58820:34855,58821:34875,58822:34884,58823:34882,58824:34898,58825:34905,58826:34910,58827:34914,58828:34923,58829:34945,58830:34942,58831:34974,58832:34933,58833:34941,58834:34997,58835:34930,58836:34946,58837:34967,58838:34962,58839:34990,58840:34969,58841:34978,58842:34957,58843:34980,58844:34992,58845:35007,58846:34993,58847:35011,58848:35012,58849:35028,58850:35032,58851:35033,58852:35037,58853:35065,58854:35074,58855:35068,58856:35060,58857:35048,58858:35058,58859:35076,58860:35084,58861:35082,58862:35091,58863:35139,58864:35102,58865:35109,58866:35114,58867:35115,58868:35137,58869:35140,58870:35131,58871:35126,58872:35128,58873:35148,58874:35101,58875:35168,58876:35166,58944:35174,58945:35172,58946:35181,58947:35178,58948:35183,58949:35188,58950:35191,58951:35198,58952:35203,58953:35208,58954:35210,58955:35219,58956:35224,58957:35233,58958:35241,58959:35238,58960:35244,58961:35247,58962:35250,58963:35258,58964:35261,58965:35263,58966:35264,58967:35290,58968:35292,58969:35293,58970:35303,58971:35316,58972:35320,58973:35331,58974:35350,58975:35344,58976:35340,58977:35355,58978:35357,58979:35365,58980:35382,58981:35393,58982:35419,58983:35410,58984:35398,58985:35400,58986:35452,58987:35437,58988:35436,58989:35426,58990:35461,58991:35458,58992:35460,58993:35496,58994:35489,58995:35473,58996:35493,58997:35494,58998:35482,58999:35491,59e3:35524,59001:35533,59002:35522,59003:35546,59004:35563,59005:35571,59006:35559,59008:35556,59009:35569,59010:35604,59011:35552,59012:35554,59013:35575,59014:35550,59015:35547,59016:35596,59017:35591,59018:35610,59019:35553,59020:35606,59021:35600,59022:35607,59023:35616,59024:35635,59025:38827,59026:35622,59027:35627,59028:35646,59029:35624,59030:35649,59031:35660,59032:35663,59033:35662,59034:35657,59035:35670,59036:35675,59037:35674,59038:35691,59039:35679,59040:35692,59041:35695,59042:35700,59043:35709,59044:35712,59045:35724,59046:35726,59047:35730,59048:35731,59049:35734,59050:35737,59051:35738,59052:35898,59053:35905,59054:35903,59055:35912,59056:35916,59057:35918,59058:35920,59059:35925,59060:35938,59061:35948,59062:35960,59063:35962,59064:35970,59065:35977,59066:35973,59067:35978,59068:35981,59069:35982,59070:35988,59071:35964,59072:35992,59073:25117,59074:36013,59075:36010,59076:36029,59077:36018,59078:36019,59079:36014,59080:36022,59081:36040,59082:36033,59083:36068,59084:36067,59085:36058,59086:36093,59087:36090,59088:36091,59089:36100,59090:36101,59091:36106,59092:36103,59093:36111,59094:36109,59095:36112,59096:40782,59097:36115,59098:36045,59099:36116,59100:36118,59101:36199,59102:36205,59103:36209,59104:36211,59105:36225,59106:36249,59107:36290,59108:36286,59109:36282,59110:36303,59111:36314,59112:36310,59113:36300,59114:36315,59115:36299,59116:36330,59117:36331,59118:36319,59119:36323,59120:36348,59121:36360,59122:36361,59123:36351,59124:36381,59125:36382,59126:36368,59127:36383,59128:36418,59129:36405,59130:36400,59131:36404,59132:36426,59200:36423,59201:36425,59202:36428,59203:36432,59204:36424,59205:36441,59206:36452,59207:36448,59208:36394,59209:36451,59210:36437,59211:36470,59212:36466,59213:36476,59214:36481,59215:36487,59216:36485,59217:36484,59218:36491,59219:36490,59220:36499,59221:36497,59222:36500,59223:36505,59224:36522,59225:36513,59226:36524,59227:36528,59228:36550,59229:36529,59230:36542,59231:36549,59232:36552,59233:36555,59234:36571,59235:36579,59236:36604,59237:36603,59238:36587,59239:36606,59240:36618,59241:36613,59242:36629,59243:36626,59244:36633,59245:36627,59246:36636,59247:36639,59248:36635,59249:36620,59250:36646,59251:36659,59252:36667,59253:36665,59254:36677,59255:36674,59256:36670,59257:36684,59258:36681,59259:36678,59260:36686,59261:36695,59262:36700,59264:36706,59265:36707,59266:36708,59267:36764,59268:36767,59269:36771,59270:36781,59271:36783,59272:36791,59273:36826,59274:36837,59275:36834,59276:36842,59277:36847,59278:36999,59279:36852,59280:36869,59281:36857,59282:36858,59283:36881,59284:36885,59285:36897,59286:36877,59287:36894,59288:36886,59289:36875,59290:36903,59291:36918,59292:36917,59293:36921,59294:36856,59295:36943,59296:36944,59297:36945,59298:36946,59299:36878,59300:36937,59301:36926,59302:36950,59303:36952,59304:36958,59305:36968,59306:36975,59307:36982,59308:38568,59309:36978,59310:36994,59311:36989,59312:36993,59313:36992,59314:37002,59315:37001,59316:37007,59317:37032,59318:37039,59319:37041,59320:37045,59321:37090,59322:37092,59323:25160,59324:37083,59325:37122,59326:37138,59327:37145,59328:37170,59329:37168,59330:37194,59331:37206,59332:37208,59333:37219,59334:37221,59335:37225,59336:37235,59337:37234,59338:37259,59339:37257,59340:37250,59341:37282,59342:37291,59343:37295,59344:37290,59345:37301,59346:37300,59347:37306,59348:37312,59349:37313,59350:37321,59351:37323,59352:37328,59353:37334,59354:37343,59355:37345,59356:37339,59357:37372,59358:37365,59359:37366,59360:37406,59361:37375,59362:37396,59363:37420,59364:37397,59365:37393,59366:37470,59367:37463,59368:37445,59369:37449,59370:37476,59371:37448,59372:37525,59373:37439,59374:37451,59375:37456,59376:37532,59377:37526,59378:37523,59379:37531,59380:37466,59381:37583,59382:37561,59383:37559,59384:37609,59385:37647,59386:37626,59387:37700,59388:37678,59456:37657,59457:37666,59458:37658,59459:37667,59460:37690,59461:37685,59462:37691,59463:37724,59464:37728,59465:37756,59466:37742,59467:37718,59468:37808,59469:37804,59470:37805,59471:37780,59472:37817,59473:37846,59474:37847,59475:37864,59476:37861,59477:37848,59478:37827,59479:37853,59480:37840,59481:37832,59482:37860,59483:37914,59484:37908,59485:37907,59486:37891,59487:37895,59488:37904,59489:37942,59490:37931,59491:37941,59492:37921,59493:37946,59494:37953,59495:37970,59496:37956,59497:37979,59498:37984,59499:37986,59500:37982,59501:37994,59502:37417,59503:38e3,59504:38005,59505:38007,59506:38013,59507:37978,59508:38012,59509:38014,59510:38017,59511:38015,59512:38274,59513:38279,59514:38282,59515:38292,59516:38294,59517:38296,59518:38297,59520:38304,59521:38312,59522:38311,59523:38317,59524:38332,59525:38331,59526:38329,59527:38334,59528:38346,59529:28662,59530:38339,59531:38349,59532:38348,59533:38357,59534:38356,59535:38358,59536:38364,59537:38369,59538:38373,59539:38370,59540:38433,59541:38440,59542:38446,59543:38447,59544:38466,59545:38476,59546:38479,59547:38475,59548:38519,59549:38492,59550:38494,59551:38493,59552:38495,59553:38502,59554:38514,59555:38508,59556:38541,59557:38552,59558:38549,59559:38551,59560:38570,59561:38567,59562:38577,59563:38578,59564:38576,59565:38580,59566:38582,59567:38584,59568:38585,59569:38606,59570:38603,59571:38601,59572:38605,59573:35149,59574:38620,59575:38669,59576:38613,59577:38649,59578:38660,59579:38662,59580:38664,59581:38675,59582:38670,59583:38673,59584:38671,59585:38678,59586:38681,59587:38692,59588:38698,59589:38704,59590:38713,59591:38717,59592:38718,59593:38724,59594:38726,59595:38728,59596:38722,59597:38729,59598:38748,59599:38752,59600:38756,59601:38758,59602:38760,59603:21202,59604:38763,59605:38769,59606:38777,59607:38789,59608:38780,59609:38785,59610:38778,59611:38790,59612:38795,59613:38799,59614:38800,59615:38812,59616:38824,59617:38822,59618:38819,59619:38835,59620:38836,59621:38851,59622:38854,59623:38856,59624:38859,59625:38876,59626:38893,59627:40783,59628:38898,59629:31455,59630:38902,59631:38901,59632:38927,59633:38924,59634:38968,59635:38948,59636:38945,59637:38967,59638:38973,59639:38982,59640:38991,59641:38987,59642:39019,59643:39023,59644:39024,59712:39025,59713:39028,59714:39027,59715:39082,59716:39087,59717:39089,59718:39094,59719:39108,59720:39107,59721:39110,59722:39145,59723:39147,59724:39171,59725:39177,59726:39186,59727:39188,59728:39192,59729:39201,59730:39197,59731:39198,59732:39204,59733:39200,59734:39212,59735:39214,59736:39229,59737:39230,59738:39234,59739:39241,59740:39237,59741:39248,59742:39243,59743:39249,59744:39250,59745:39244,59746:39253,59747:39319,59748:39320,59749:39333,59750:39341,59751:39342,59752:39356,59753:39391,59754:39387,59755:39389,59756:39384,59757:39377,59758:39405,59759:39406,59760:39409,59761:39410,59762:39419,59763:39416,59764:39425,59765:39439,59766:39429,59767:39394,59768:39449,59769:39467,59770:39479,59771:39493,59772:39490,59773:39488,59774:39491,59776:39486,59777:39509,59778:39501,59779:39515,59780:39511,59781:39519,59782:39522,59783:39525,59784:39524,59785:39529,59786:39531,59787:39530,59788:39597,59789:39600,59790:39612,59791:39616,59792:39631,59793:39633,59794:39635,59795:39636,59796:39646,59797:39647,59798:39650,59799:39651,59800:39654,59801:39663,59802:39659,59803:39662,59804:39668,59805:39665,59806:39671,59807:39675,59808:39686,59809:39704,59810:39706,59811:39711,59812:39714,59813:39715,59814:39717,59815:39719,59816:39720,59817:39721,59818:39722,59819:39726,59820:39727,59821:39730,59822:39748,59823:39747,59824:39759,59825:39757,59826:39758,59827:39761,59828:39768,59829:39796,59830:39827,59831:39811,59832:39825,59833:39830,59834:39831,59835:39839,59836:39840,59837:39848,59838:39860,59839:39872,59840:39882,59841:39865,59842:39878,59843:39887,59844:39889,59845:39890,59846:39907,59847:39906,59848:39908,59849:39892,59850:39905,59851:39994,59852:39922,59853:39921,59854:39920,59855:39957,59856:39956,59857:39945,59858:39955,59859:39948,59860:39942,59861:39944,59862:39954,59863:39946,59864:39940,59865:39982,59866:39963,59867:39973,59868:39972,59869:39969,59870:39984,59871:40007,59872:39986,59873:40006,59874:39998,59875:40026,59876:40032,59877:40039,59878:40054,59879:40056,59880:40167,59881:40172,59882:40176,59883:40201,59884:40200,59885:40171,59886:40195,59887:40198,59888:40234,59889:40230,59890:40367,59891:40227,59892:40223,59893:40260,59894:40213,59895:40210,59896:40257,59897:40255,59898:40254,59899:40262,59900:40264,59968:40285,59969:40286,59970:40292,59971:40273,59972:40272,59973:40281,59974:40306,59975:40329,59976:40327,59977:40363,59978:40303,59979:40314,59980:40346,59981:40356,59982:40361,59983:40370,59984:40388,59985:40385,59986:40379,59987:40376,59988:40378,59989:40390,59990:40399,59991:40386,59992:40409,59993:40403,59994:40440,59995:40422,59996:40429,59997:40431,59998:40445,59999:40474,6e4:40475,60001:40478,60002:40565,60003:40569,60004:40573,60005:40577,60006:40584,60007:40587,60008:40588,60009:40594,60010:40597,60011:40593,60012:40605,60013:40613,60014:40617,60015:40632,60016:40618,60017:40621,60018:38753,60019:40652,60020:40654,60021:40655,60022:40656,60023:40660,60024:40668,60025:40670,60026:40669,60027:40672,60028:40677,60029:40680,60030:40687,60032:40692,60033:40694,60034:40695,60035:40697,60036:40699,60037:40700,60038:40701,60039:40711,60040:40712,60041:30391,60042:40725,60043:40737,60044:40748,60045:40766,60046:40778,60047:40786,60048:40788,60049:40803,60050:40799,60051:40800,60052:40801,60053:40806,60054:40807,60055:40812,60056:40810,60057:40823,60058:40818,60059:40822,60060:40853,60061:40860,60062:40864,60063:22575,60064:27079,60065:36953,60066:29796,60067:20956,60068:29081}},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=o(1),s=o(2);function x(p,f,k,C){var y;f.degree()<k.degree()&&(y=[k,f],f=y[0],k=y[1]);for(var w=f,h=k,m=p.zero,g=p.one;h.degree()>=C/2;){var E=w,v=m;if(w=h,m=g,w.isZero())return null;h=E;for(var b=p.zero,c=w.getCoefficient(w.degree()),_=p.inverse(c);h.degree()>=w.degree()&&!h.isZero();){var A=h.degree()-w.degree(),j=p.multiply(h.getCoefficient(h.degree()),_);b=b.addOrSubtract(p.buildMonomial(A,j)),h=h.addOrSubtract(w.multiplyByMonomial(A,j))}if(g=b.multiplyPoly(m).addOrSubtract(v),h.degree()>=w.degree())return null}var N=g.getCoefficient(0);if(N===0)return null;var S=p.inverse(N);return[g.multiply(S),h.multiply(S)]}function l(p,f){var k=f.degree();if(k===1)return[f.getCoefficient(1)];for(var C=new Array(k),y=0,w=1;w<p.size&&y<k;w++)f.evaluateAt(w)===0&&(C[y]=p.inverse(w),y++);return y!==k?null:C}function d(p,f,k){for(var C=k.length,y=new Array(C),w=0;w<C;w++){for(var h=p.inverse(k[w]),m=1,g=0;g<C;g++)w!==g&&(m=p.multiply(m,i.addOrSubtractGF(1,p.multiply(k[g],h))));y[w]=p.multiply(f.evaluateAt(h),p.inverse(m)),p.generatorBase!==0&&(y[w]=p.multiply(y[w],h))}return y}function u(p,f){var k=new Uint8ClampedArray(p.length);k.set(p);for(var C=new i.default(285,256,0),y=new s.default(C,k),w=new Uint8ClampedArray(f),h=!1,m=0;m<f;m++){var g=y.evaluateAt(C.exp(m+C.generatorBase));w[w.length-1-m]=g,g!==0&&(h=!0)}if(!h)return k;var E=new s.default(C,w),v=x(C,C.buildMonomial(f,1),E,f);if(v===null)return null;var b=l(C,v[0]);if(b==null)return null;for(var c=d(C,v[1],b),_=0;_<b.length;_++){var A=k.length-1-C.log(b[_]);if(A<0)return null;k[A]=i.addOrSubtractGF(k[A],c[_])}return k}n.decode=u},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0}),n.VERSIONS=[{infoBits:null,versionNumber:1,alignmentPatternCenters:[],errorCorrectionLevels:[{ecCodewordsPerBlock:7,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:13,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:13}]},{ecCodewordsPerBlock:17,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:2,alignmentPatternCenters:[6,18],errorCorrectionLevels:[{ecCodewordsPerBlock:10,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:34}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:28}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:16}]}]},{infoBits:null,versionNumber:3,alignmentPatternCenters:[6,22],errorCorrectionLevels:[{ecCodewordsPerBlock:15,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:55}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:13}]}]},{infoBits:null,versionNumber:4,alignmentPatternCenters:[6,26],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:80}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:32}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:9}]}]},{infoBits:null,versionNumber:5,alignmentPatternCenters:[6,30],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:43}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:11},{numBlocks:2,dataCodewordsPerBlock:12}]}]},{infoBits:null,versionNumber:6,alignmentPatternCenters:[6,34],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68}]},{ecCodewordsPerBlock:16,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:27}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:31892,versionNumber:7,alignmentPatternCenters:[6,22,38],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:78}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:31}]},{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:13},{numBlocks:1,dataCodewordsPerBlock:14}]}]},{infoBits:34236,versionNumber:8,alignmentPatternCenters:[6,24,42],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:97}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:38},{numBlocks:2,dataCodewordsPerBlock:39}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:18},{numBlocks:2,dataCodewordsPerBlock:19}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:14},{numBlocks:2,dataCodewordsPerBlock:15}]}]},{infoBits:39577,versionNumber:9,alignmentPatternCenters:[6,26,46],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:12},{numBlocks:4,dataCodewordsPerBlock:13}]}]},{infoBits:42195,versionNumber:10,alignmentPatternCenters:[6,28,50],errorCorrectionLevels:[{ecCodewordsPerBlock:18,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:68},{numBlocks:2,dataCodewordsPerBlock:69}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:43},{numBlocks:1,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:15},{numBlocks:2,dataCodewordsPerBlock:16}]}]},{infoBits:48118,versionNumber:11,alignmentPatternCenters:[6,30,54],errorCorrectionLevels:[{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:81}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:50},{numBlocks:4,dataCodewordsPerBlock:51}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:22},{numBlocks:4,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:12},{numBlocks:8,dataCodewordsPerBlock:13}]}]},{infoBits:51042,versionNumber:12,alignmentPatternCenters:[6,32,58],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:92},{numBlocks:2,dataCodewordsPerBlock:93}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:36},{numBlocks:2,dataCodewordsPerBlock:37}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:20},{numBlocks:6,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:14},{numBlocks:4,dataCodewordsPerBlock:15}]}]},{infoBits:55367,versionNumber:13,alignmentPatternCenters:[6,34,62],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:37},{numBlocks:1,dataCodewordsPerBlock:38}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:20},{numBlocks:4,dataCodewordsPerBlock:21}]},{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:11},{numBlocks:4,dataCodewordsPerBlock:12}]}]},{infoBits:58893,versionNumber:14,alignmentPatternCenters:[6,26,46,66],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:40},{numBlocks:5,dataCodewordsPerBlock:41}]},{ecCodewordsPerBlock:20,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:16},{numBlocks:5,dataCodewordsPerBlock:17}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:5,dataCodewordsPerBlock:13}]}]},{infoBits:63784,versionNumber:15,alignmentPatternCenters:[6,26,48,70],errorCorrectionLevels:[{ecCodewordsPerBlock:22,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:87},{numBlocks:1,dataCodewordsPerBlock:88}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:41},{numBlocks:5,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:12},{numBlocks:7,dataCodewordsPerBlock:13}]}]},{infoBits:68472,versionNumber:16,alignmentPatternCenters:[6,26,50,74],errorCorrectionLevels:[{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:98},{numBlocks:1,dataCodewordsPerBlock:99}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:19},{numBlocks:2,dataCodewordsPerBlock:20}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:70749,versionNumber:17,alignmentPatternCenters:[6,30,54,78],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:1,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:22},{numBlocks:15,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:17,dataCodewordsPerBlock:15}]}]},{infoBits:76311,versionNumber:18,alignmentPatternCenters:[6,30,56,82],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:120},{numBlocks:1,dataCodewordsPerBlock:121}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:43},{numBlocks:4,dataCodewordsPerBlock:44}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:1,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:14},{numBlocks:19,dataCodewordsPerBlock:15}]}]},{infoBits:79154,versionNumber:19,alignmentPatternCenters:[6,30,58,86],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:113},{numBlocks:4,dataCodewordsPerBlock:114}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:44},{numBlocks:11,dataCodewordsPerBlock:45}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:21},{numBlocks:4,dataCodewordsPerBlock:22}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:9,dataCodewordsPerBlock:13},{numBlocks:16,dataCodewordsPerBlock:14}]}]},{infoBits:84390,versionNumber:20,alignmentPatternCenters:[6,34,62,90],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:107},{numBlocks:5,dataCodewordsPerBlock:108}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:41},{numBlocks:13,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:5,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:15},{numBlocks:10,dataCodewordsPerBlock:16}]}]},{infoBits:87683,versionNumber:21,alignmentPatternCenters:[6,28,50,72,94],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:116},{numBlocks:4,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:42}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:16},{numBlocks:6,dataCodewordsPerBlock:17}]}]},{infoBits:92361,versionNumber:22,alignmentPatternCenters:[6,26,50,74,98],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:111},{numBlocks:7,dataCodewordsPerBlock:112}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:24,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:13}]}]},{infoBits:96236,versionNumber:23,alignmentPatternCenters:[6,30,54,74,102],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:121},{numBlocks:5,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:47},{numBlocks:14,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:16,dataCodewordsPerBlock:15},{numBlocks:14,dataCodewordsPerBlock:16}]}]},{infoBits:102084,versionNumber:24,alignmentPatternCenters:[6,28,54,80,106],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:45},{numBlocks:14,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:24},{numBlocks:16,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:30,dataCodewordsPerBlock:16},{numBlocks:2,dataCodewordsPerBlock:17}]}]},{infoBits:102881,versionNumber:25,alignmentPatternCenters:[6,32,58,84,110],errorCorrectionLevels:[{ecCodewordsPerBlock:26,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:106},{numBlocks:4,dataCodewordsPerBlock:107}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:47},{numBlocks:13,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:13,dataCodewordsPerBlock:16}]}]},{infoBits:110507,versionNumber:26,alignmentPatternCenters:[6,30,58,86,114],errorCorrectionLevels:[{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:114},{numBlocks:2,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:46},{numBlocks:4,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:28,dataCodewordsPerBlock:22},{numBlocks:6,dataCodewordsPerBlock:23}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:33,dataCodewordsPerBlock:16},{numBlocks:4,dataCodewordsPerBlock:17}]}]},{infoBits:110734,versionNumber:27,alignmentPatternCenters:[6,34,62,90,118],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:45},{numBlocks:3,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:8,dataCodewordsPerBlock:23},{numBlocks:26,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:117786,versionNumber:28,alignmentPatternCenters:[6,26,50,74,98,122],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:117},{numBlocks:10,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:3,dataCodewordsPerBlock:45},{numBlocks:23,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:24},{numBlocks:31,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:31,dataCodewordsPerBlock:16}]}]},{infoBits:119615,versionNumber:29,alignmentPatternCenters:[6,30,54,78,102,126],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:7,dataCodewordsPerBlock:116},{numBlocks:7,dataCodewordsPerBlock:117}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:21,dataCodewordsPerBlock:45},{numBlocks:7,dataCodewordsPerBlock:46}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:1,dataCodewordsPerBlock:23},{numBlocks:37,dataCodewordsPerBlock:24}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:26,dataCodewordsPerBlock:16}]}]},{infoBits:126325,versionNumber:30,alignmentPatternCenters:[6,26,52,78,104,130],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:5,dataCodewordsPerBlock:115},{numBlocks:10,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:47},{numBlocks:10,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:15,dataCodewordsPerBlock:24},{numBlocks:25,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:25,dataCodewordsPerBlock:16}]}]},{infoBits:127568,versionNumber:31,alignmentPatternCenters:[6,30,56,82,108,134],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:3,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:46},{numBlocks:29,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:24},{numBlocks:1,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:23,dataCodewordsPerBlock:15},{numBlocks:28,dataCodewordsPerBlock:16}]}]},{infoBits:133589,versionNumber:32,alignmentPatternCenters:[6,34,60,86,112,138],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:24},{numBlocks:35,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:15},{numBlocks:35,dataCodewordsPerBlock:16}]}]},{infoBits:136944,versionNumber:33,alignmentPatternCenters:[6,30,58,86,114,142],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:115},{numBlocks:1,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:21,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:24},{numBlocks:19,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:11,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:141498,versionNumber:34,alignmentPatternCenters:[6,34,62,90,118,146],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:115},{numBlocks:6,dataCodewordsPerBlock:116}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:14,dataCodewordsPerBlock:46},{numBlocks:23,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:44,dataCodewordsPerBlock:24},{numBlocks:7,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:59,dataCodewordsPerBlock:16},{numBlocks:1,dataCodewordsPerBlock:17}]}]},{infoBits:145311,versionNumber:35,alignmentPatternCenters:[6,30,54,78,102,126,150],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:121},{numBlocks:7,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:12,dataCodewordsPerBlock:47},{numBlocks:26,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:39,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:22,dataCodewordsPerBlock:15},{numBlocks:41,dataCodewordsPerBlock:16}]}]},{infoBits:150283,versionNumber:36,alignmentPatternCenters:[6,24,50,76,102,128,154],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:121},{numBlocks:14,dataCodewordsPerBlock:122}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:6,dataCodewordsPerBlock:47},{numBlocks:34,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:46,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:2,dataCodewordsPerBlock:15},{numBlocks:64,dataCodewordsPerBlock:16}]}]},{infoBits:152622,versionNumber:37,alignmentPatternCenters:[6,28,54,80,106,132,158],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:17,dataCodewordsPerBlock:122},{numBlocks:4,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:29,dataCodewordsPerBlock:46},{numBlocks:14,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:49,dataCodewordsPerBlock:24},{numBlocks:10,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:24,dataCodewordsPerBlock:15},{numBlocks:46,dataCodewordsPerBlock:16}]}]},{infoBits:158308,versionNumber:38,alignmentPatternCenters:[6,32,58,84,110,136,162],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:4,dataCodewordsPerBlock:122},{numBlocks:18,dataCodewordsPerBlock:123}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:13,dataCodewordsPerBlock:46},{numBlocks:32,dataCodewordsPerBlock:47}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:48,dataCodewordsPerBlock:24},{numBlocks:14,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:42,dataCodewordsPerBlock:15},{numBlocks:32,dataCodewordsPerBlock:16}]}]},{infoBits:161089,versionNumber:39,alignmentPatternCenters:[6,26,54,82,110,138,166],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:117},{numBlocks:4,dataCodewordsPerBlock:118}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:40,dataCodewordsPerBlock:47},{numBlocks:7,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:43,dataCodewordsPerBlock:24},{numBlocks:22,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:10,dataCodewordsPerBlock:15},{numBlocks:67,dataCodewordsPerBlock:16}]}]},{infoBits:167017,versionNumber:40,alignmentPatternCenters:[6,30,58,86,114,142,170],errorCorrectionLevels:[{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:19,dataCodewordsPerBlock:118},{numBlocks:6,dataCodewordsPerBlock:119}]},{ecCodewordsPerBlock:28,ecBlocks:[{numBlocks:18,dataCodewordsPerBlock:47},{numBlocks:31,dataCodewordsPerBlock:48}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:34,dataCodewordsPerBlock:24},{numBlocks:34,dataCodewordsPerBlock:25}]},{ecCodewordsPerBlock:30,ecBlocks:[{numBlocks:20,dataCodewordsPerBlock:15},{numBlocks:61,dataCodewordsPerBlock:16}]}]}]},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=o(0);function s(u,p,f,k){var C=u.x-p.x+f.x-k.x,y=u.y-p.y+f.y-k.y;if(C===0&&y===0)return{a11:p.x-u.x,a12:p.y-u.y,a13:0,a21:f.x-p.x,a22:f.y-p.y,a23:0,a31:u.x,a32:u.y,a33:1};var w=p.x-f.x,h=k.x-f.x,m=p.y-f.y,g=k.y-f.y,E=w*g-h*m,v=(C*g-h*y)/E,b=(w*y-C*m)/E;return{a11:p.x-u.x+v*p.x,a12:p.y-u.y+v*p.y,a13:v,a21:k.x-u.x+b*k.x,a22:k.y-u.y+b*k.y,a23:b,a31:u.x,a32:u.y,a33:1}}function x(u,p,f,k){var C=s(u,p,f,k);return{a11:C.a22*C.a33-C.a23*C.a32,a12:C.a13*C.a32-C.a12*C.a33,a13:C.a12*C.a23-C.a13*C.a22,a21:C.a23*C.a31-C.a21*C.a33,a22:C.a11*C.a33-C.a13*C.a31,a23:C.a13*C.a21-C.a11*C.a23,a31:C.a21*C.a32-C.a22*C.a31,a32:C.a12*C.a31-C.a11*C.a32,a33:C.a11*C.a22-C.a12*C.a21}}function l(u,p){return{a11:u.a11*p.a11+u.a21*p.a12+u.a31*p.a13,a12:u.a12*p.a11+u.a22*p.a12+u.a32*p.a13,a13:u.a13*p.a11+u.a23*p.a12+u.a33*p.a13,a21:u.a11*p.a21+u.a21*p.a22+u.a31*p.a23,a22:u.a12*p.a21+u.a22*p.a22+u.a32*p.a23,a23:u.a13*p.a21+u.a23*p.a22+u.a33*p.a23,a31:u.a11*p.a31+u.a21*p.a32+u.a31*p.a33,a32:u.a12*p.a31+u.a22*p.a32+u.a32*p.a33,a33:u.a13*p.a31+u.a23*p.a32+u.a33*p.a33}}function d(u,p){for(var f=x({x:3.5,y:3.5},{x:p.dimension-3.5,y:3.5},{x:p.dimension-6.5,y:p.dimension-6.5},{x:3.5,y:p.dimension-3.5}),k=s(p.topLeft,p.topRight,p.alignmentPattern,p.bottomLeft),C=l(k,f),y=i.BitMatrix.createEmpty(p.dimension,p.dimension),w=function(b,c){var _=C.a13*b+C.a23*c+C.a33;return{x:(C.a11*b+C.a21*c+C.a31)/_,y:(C.a12*b+C.a22*c+C.a32)/_}},h=0;h<p.dimension;h++)for(var m=0;m<p.dimension;m++){var g=m+.5,E=h+.5,v=w(g,E);y.set(m,h,u.get(Math.floor(v.x),Math.floor(v.y)))}return{matrix:y,mappingFunction:w}}n.extract=d},function(a,n,o){Object.defineProperty(n,"__esModule",{value:!0});var i=4,s=.5,x=1.5,l=function(g,E){return Math.sqrt(Math.pow(E.x-g.x,2)+Math.pow(E.y-g.y,2))};function d(g){return g.reduce(function(E,v){return E+v})}function u(g,E,v){var b,c,_,A,j=l(g,E),N=l(E,v),S=l(g,v),O,U,F;return N>=j&&N>=S?(b=[E,g,v],O=b[0],U=b[1],F=b[2]):S>=N&&S>=j?(c=[g,E,v],O=c[0],U=c[1],F=c[2]):(_=[g,v,E],O=_[0],U=_[1],F=_[2]),(F.x-U.x)*(O.y-U.y)-(F.y-U.y)*(O.x-U.x)<0&&(A=[F,O],O=A[0],F=A[1]),{bottomLeft:O,topLeft:U,topRight:F}}function p(g,E,v,b){var c=(d(k(g,v,b,5))/7+d(k(g,E,b,5))/7+d(k(v,g,b,5))/7+d(k(E,g,b,5))/7)/4;if(c<1)throw new Error("Invalid module size");var _=Math.round(l(g,E)/c),A=Math.round(l(g,v)/c),j=Math.floor((_+A)/2)+7;switch(j%4){case 0:j++;break;case 2:j--;break}return{dimension:j,moduleSize:c}}function f(g,E,v,b){var c=[{x:Math.floor(g.x),y:Math.floor(g.y)}],_=Math.abs(E.y-g.y)>Math.abs(E.x-g.x),A,j,N,S;_?(A=Math.floor(g.y),j=Math.floor(g.x),N=Math.floor(E.y),S=Math.floor(E.x)):(A=Math.floor(g.x),j=Math.floor(g.y),N=Math.floor(E.x),S=Math.floor(E.y));for(var O=Math.abs(N-A),U=Math.abs(S-j),F=Math.floor(-O/2),$=A<N?1:-1,W=j<S?1:-1,D=!0,M=A,I=j;M!==N+$;M+=$){var P=_?I:M,Q=_?M:I;if(v.get(P,Q)!==D&&(D=!D,c.push({x:P,y:Q}),c.length===b+1))break;if(F+=U,F>0){if(I===S)break;I+=W,F-=O}}for(var T=[],Y=0;Y<b;Y++)c[Y]&&c[Y+1]?T.push(l(c[Y],c[Y+1])):T.push(0);return T}function k(g,E,v,b){var c,_=E.y-g.y,A=E.x-g.x,j=f(g,E,v,Math.ceil(b/2)),N=f(g,{x:g.x-A,y:g.y-_},v,Math.ceil(b/2)),S=j.shift()+N.shift()-1;return(c=N.concat(S)).concat.apply(c,j)}function C(g,E){var v=d(g)/d(E),b=0;return E.forEach(function(c,_){b+=Math.pow(g[_]-c*v,2)}),{averageSize:v,error:b}}function y(g,E,v){try{var b=k(g,{x:-1,y:g.y},v,E.length),c=k(g,{x:g.x,y:-1},v,E.length),_={x:Math.max(0,g.x-g.y)-1,y:Math.max(0,g.y-g.x)-1},A=k(g,_,v,E.length),j={x:Math.min(v.width,g.x+g.y)+1,y:Math.min(v.height,g.y+g.x)+1},N=k(g,j,v,E.length),S=C(b,E),O=C(c,E),U=C(A,E),F=C(N,E),$=Math.sqrt(S.error*S.error+O.error*O.error+U.error*U.error+F.error*F.error),W=(S.averageSize+O.averageSize+U.averageSize+F.averageSize)/4,D=(Math.pow(S.averageSize-W,2)+Math.pow(O.averageSize-W,2)+Math.pow(U.averageSize-W,2)+Math.pow(F.averageSize-W,2))/W;return $+D}catch{return 1/0}}function w(g,E){for(var v=Math.round(E.x);g.get(v,Math.round(E.y));)v--;for(var b=Math.round(E.x);g.get(b,Math.round(E.y));)b++;for(var c=(v+b)/2,_=Math.round(E.y);g.get(Math.round(c),_);)_--;for(var A=Math.round(E.y);g.get(Math.round(c),A);)A++;var j=(_+A)/2;return{x:c,y:j}}function h(g){for(var E=[],v=[],b=[],c=[],_=function(P){for(var Q=0,T=!1,Y=[0,0,0,0,0],xe=function(H){var Z=g.get(H,P);if(Z===T)Q++;else{Y=[Y[1],Y[2],Y[3],Y[4],Q],Q=1,T=Z;var ue=d(Y)/7,_e=Math.abs(Y[0]-ue)<ue&&Math.abs(Y[1]-ue)<ue&&Math.abs(Y[2]-3*ue)<3*ue&&Math.abs(Y[3]-ue)<ue&&Math.abs(Y[4]-ue)<ue&&!Z,yr=d(Y.slice(-3))/3,Kn=Math.abs(Y[2]-yr)<yr&&Math.abs(Y[3]-yr)<yr&&Math.abs(Y[4]-yr)<yr&&Z;if(_e){var dr=H-Y[3]-Y[4],R=dr-Y[2],G={startX:R,endX:dr,y:P},ee=v.filter(function($e){return R>=$e.bottom.startX&&R<=$e.bottom.endX||dr>=$e.bottom.startX&&R<=$e.bottom.endX||R<=$e.bottom.startX&&dr>=$e.bottom.endX&&Y[2]/($e.bottom.endX-$e.bottom.startX)<x&&Y[2]/($e.bottom.endX-$e.bottom.startX)>s});ee.length>0?ee[0].bottom=G:v.push({top:G,bottom:G})}if(Kn){var me=H-Y[4],cr=me-Y[3],G={startX:cr,y:P,endX:me},ee=c.filter(function(Ce){return cr>=Ce.bottom.startX&&cr<=Ce.bottom.endX||me>=Ce.bottom.startX&&cr<=Ce.bottom.endX||cr<=Ce.bottom.startX&&me>=Ce.bottom.endX&&Y[2]/(Ce.bottom.endX-Ce.bottom.startX)<x&&Y[2]/(Ce.bottom.endX-Ce.bottom.startX)>s});ee.length>0?ee[0].bottom=G:c.push({top:G,bottom:G})}}},L=-1;L<=g.width;L++)xe(L);E.push.apply(E,v.filter(function(H){return H.bottom.y!==P&&H.bottom.y-H.top.y>=2})),v=v.filter(function(H){return H.bottom.y===P}),b.push.apply(b,c.filter(function(H){return H.bottom.y!==P})),c=c.filter(function(H){return H.bottom.y===P})},A=0;A<=g.height;A++)_(A);E.push.apply(E,v.filter(function(P){return P.bottom.y-P.top.y>=2})),b.push.apply(b,c);var j=E.filter(function(P){return P.bottom.y-P.top.y>=2}).map(function(P){var Q=(P.top.startX+P.top.endX+P.bottom.startX+P.bottom.endX)/4,T=(P.top.y+P.bottom.y+1)/2;if(g.get(Math.round(Q),Math.round(T))){var Y=[P.top.endX-P.top.startX,P.bottom.endX-P.bottom.startX,P.bottom.y-P.top.y+1],xe=d(Y)/Y.length,L=y({x:Math.round(Q),y:Math.round(T)},[1,1,3,1,1],g);return{score:L,x:Q,y:T,size:xe}}}).filter(function(P){return!!P}).sort(function(P,Q){return P.score-Q.score}).map(function(P,Q,T){if(Q>i)return null;var Y=T.filter(function(L,H){return Q!==H}).map(function(L){return{x:L.x,y:L.y,score:L.score+Math.pow(L.size-P.size,2)/P.size,size:L.size}}).sort(function(L,H){return L.score-H.score});if(Y.length<2)return null;var xe=P.score+Y[0].score+Y[1].score;return{points:[P].concat(Y.slice(0,2)),score:xe}}).filter(function(P){return!!P}).sort(function(P,Q){return P.score-Q.score});if(j.length===0)return null;var N=u(j[0].points[0],j[0].points[1],j[0].points[2]),S=N.topRight,O=N.topLeft,U=N.bottomLeft,F=m(g,b,S,O,U),$=[];F&&$.push({alignmentPattern:{x:F.alignmentPattern.x,y:F.alignmentPattern.y},bottomLeft:{x:U.x,y:U.y},dimension:F.dimension,topLeft:{x:O.x,y:O.y},topRight:{x:S.x,y:S.y}});var W=w(g,S),D=w(g,O),M=w(g,U),I=m(g,b,W,D,M);return I&&$.push({alignmentPattern:{x:I.alignmentPattern.x,y:I.alignmentPattern.y},bottomLeft:{x:M.x,y:M.y},topLeft:{x:D.x,y:D.y},topRight:{x:W.x,y:W.y},dimension:I.dimension}),$.length===0?null:$}n.locate=h;function m(g,E,v,b,c){var _,A,j;try{_=p(b,v,c,g),A=_.dimension,j=_.moduleSize}catch{return null}var N={x:v.x-b.x+c.x,y:v.y-b.y+c.y},S=(l(b,c)+l(b,v))/2/j,O=1-3/S,U={x:b.x+O*(N.x-b.x),y:b.y+O*(N.y-b.y)},F=E.map(function(W){var D=(W.top.startX+W.top.endX+W.bottom.startX+W.bottom.endX)/4,M=(W.top.y+W.bottom.y+1)/2;if(g.get(Math.floor(D),Math.floor(M))){var I=[W.top.endX-W.top.startX,W.bottom.endX-W.bottom.startX,W.bottom.y-W.top.y+1];d(I)/I.length;var P=y({x:Math.floor(D),y:Math.floor(M)},[1,1,1],g),Q=P+l({x:D,y:M},U);return{x:D,y:M,score:Q}}}).filter(function(W){return!!W}).sort(function(W,D){return W.score-D.score}),$=S>=15&&F.length?F[0]:U;return{alignmentPattern:$,dimension:A}}}]).default})})(ud);var hh=ud.exports;const fh=W0(hh),gh=[{serviceId:"PG-350",petName:"Choco",status:"In Progress"},{serviceId:"PG-351",petName:"Chuu",status:"In Progress"},{serviceId:"PG-352",petName:"Kirby",status:"Pending"},{serviceId:"PG-353",petName:"Mochi",status:"Completed"},{serviceId:"PG-354",petName:"Oreo",status:"Pending"},{serviceId:"PG-354",petName:"Lily",status:"Pending"},{serviceId:"PG-354",petName:"Snow",status:"Pending"}],vh=[{id:1,name:"Bella",owner:"Pet Owner: Pablo De Jesus",breed:"Shih Tzu",age:"2y",color:"#c9a96e",type:"Dog"},{id:2,name:"Kimchi",owner:"Pet Owner: Mhae Regaliza",breed:"Poodle",age:"3y",color:"#0b3c3f",type:"Dog"},{id:3,name:"Buddy",owner:"Pet Owner: Trish Morgan",breed:"Husky",age:"4y",color:"#164f52",type:"Dog"},{id:4,name:"Snow",owner:"Pet Owner: Sasha Cruz",breed:"Persian Cat",age:"1y",color:"#8a9bb0",type:"Cat"},{id:5,name:"Mocha",owner:"Pet Owner: Jun Hernandez",breed:"Corgi",age:"5y",color:"#b87333",type:"Dog"},{id:6,name:"Spike",owner:"Pet Owner: Levi Dela Cruz",breed:"Dalmatian",age:"3y",color:"#333333",type:"Dog"},{id:7,name:"Leon",owner:"Pet Owner: Tony Bernardo",breed:"Maine Coon",age:"2y",color:"#6b4f3a",type:"Cat"}],Eh={Dashboard:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"})]}),Scanner:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"3",width:"5",height:"5"}),r.jsx("rect",{x:"16",y:"3",width:"5",height:"5"}),r.jsx("rect",{x:"3",y:"16",width:"5",height:"5"}),r.jsx("path",{d:"M11 3h2M21 11v2M3 11h2M11 21v-2M21 3h-2M3 21h2M21 21h-2M3 3h2"})]}),Records:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"}),r.jsx("polyline",{points:"14 2 14 8 20 8"}),r.jsx("line",{x1:"8",y1:"13",x2:"16",y2:"13"}),r.jsx("line",{x1:"8",y1:"17",x2:"16",y2:"17"})]}),"Pet Profiles":r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]})},bh=({onScanResult:e})=>{const t=B.useRef(null),a=B.useRef(null),n=B.useRef(null),o=B.useRef(null),[i,s]=B.useState("idle"),[x,l]=B.useState(""),[d,u]=B.useState(null),[p,f]=B.useState(!1),[k,C]=B.useState(!1),y=B.useCallback(()=>{n.current&&cancelAnimationFrame(n.current),o.current&&(o.current.getTracks().forEach(v=>v.stop()),o.current=null),t.current&&(t.current.srcObject=null),n.current=null},[]),w=B.useCallback(()=>{const v=t.current,b=a.current;if(!v||!b||v.readyState<2){n.current=requestAnimationFrame(w);return}const c=b.getContext("2d",{willReadFrequently:!0});b.width=v.videoWidth,b.height=v.videoHeight,c.drawImage(v,0,0,b.width,b.height);const _=c.getImageData(0,0,b.width,b.height),A=fh(_.data,_.width,_.height,{inversionAttempts:"dontInvert"});if(A){y(),u(A.data),s("found"),console.log("[QR Scanned]",A.data),e&&e(A.data);return}n.current=requestAnimationFrame(w)},[y,e]),h=B.useCallback(async()=>{s("requesting"),u(null),l("");try{const v=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:"environment"},width:{ideal:1280},height:{ideal:720}},audio:!1});o.current=v;const b=t.current;b.srcObject=v,await b.play();const c=v.getVideoTracks()[0],_=c.getCapabilities?c.getCapabilities():{};C(!!_.torch),s("active"),n.current=requestAnimationFrame(w)}catch(v){const b=v.name==="NotAllowedError"||v.name==="PermissionDeniedError";l(b?"Camera permission denied. Please allow camera access in your browser settings and try again.":`Camera error: ${v.message}`),s("error")}},[w]),m=async()=>{if(!o.current)return;const v=o.current.getVideoTracks()[0];try{await v.applyConstraints({advanced:[{torch:!p}]}),f(b=>!b)}catch{}};B.useEffect(()=>y,[y]);const g=()=>{s("idle"),u(null),l(""),f(!1)},E=i==="active";return r.jsxs("div",{className:"scanner-view",children:[r.jsxs("div",{className:"scanner-viewport-wrap",children:[r.jsx("video",{ref:t,className:"scanner-video",muted:!0,playsInline:!0,style:{display:E?"block":"none"}}),r.jsx("canvas",{ref:a,style:{display:"none"}}),E&&r.jsxs("div",{className:"scanner-overlay",children:[r.jsx("div",{className:"scanner-bracket scanner-bracket--tl"}),r.jsx("div",{className:"scanner-bracket scanner-bracket--tr"}),r.jsx("div",{className:"scanner-bracket scanner-bracket--bl"}),r.jsx("div",{className:"scanner-bracket scanner-bracket--br"}),r.jsx("div",{className:"scanner-laser"})]}),!E&&i!=="found"&&r.jsx("div",{className:"scanner-placeholder",children:r.jsxs("svg",{width:"72",height:"72",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"var(--teal)",opacity:.35},children:[r.jsx("rect",{x:"3",y:"3",width:"5",height:"5"}),r.jsx("rect",{x:"16",y:"3",width:"5",height:"5"}),r.jsx("rect",{x:"3",y:"16",width:"5",height:"5"}),r.jsx("path",{d:"M11 3h2M21 11v2M3 11h2M11 21v-2M21 3h-2M3 21h2M21 21h-2M3 3h2"})]})}),i==="found"&&r.jsx("div",{className:"scanner-success-overlay",children:r.jsx("div",{className:"scanner-success-icon",children:r.jsx("svg",{width:"36",height:"36",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20 6L9 17l-5-5"})})})}),E&&k&&r.jsx("button",{className:`scanner-torch-btn ${p?"on":""}`,onClick:m,title:"Toggle flashlight",children:r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:p?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M9 2h6l-1 7h-4L9 2z"}),r.jsx("path",{d:"M10 9l-4 13h12L14 9"})]})})]}),i==="idle"&&r.jsxs(r.Fragment,{children:[r.jsx("p",{className:"scanner-hint",children:"Ready to scan"}),r.jsx("p",{className:"scanner-sub",children:"Point camera at a pet's QR code"})]}),i==="requesting"&&r.jsxs(r.Fragment,{children:[r.jsx("p",{className:"scanner-hint",children:"Requesting camera…"}),r.jsx("p",{className:"scanner-sub",children:"Please allow camera access when prompted"})]}),E&&r.jsxs(r.Fragment,{children:[r.jsx("p",{className:"scanner-hint scanner-hint--active",children:"Scanning…"}),r.jsx("p",{className:"scanner-sub",children:"Hold the QR code steady in frame"})]}),i==="found"&&r.jsxs(r.Fragment,{children:[r.jsx("p",{className:"scanner-hint scanner-hint--success",children:"QR Code detected!"}),r.jsxs("div",{className:"scanner-result-box",children:[r.jsx("span",{className:"scanner-result-label",children:"Data"}),r.jsx("span",{className:"scanner-result-value",children:d})]})]}),i==="error"&&r.jsxs(r.Fragment,{children:[r.jsx("p",{className:"scanner-hint scanner-hint--error",children:"Camera unavailable"}),r.jsx("p",{className:"scanner-sub scanner-sub--error",children:x})]}),r.jsxs("div",{className:"scanner-actions",children:[(i==="idle"||i==="error")&&r.jsxs("button",{className:"scanner-btn",onClick:h,children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M23 7l-7 5 7 5V7z"}),r.jsx("rect",{x:"1",y:"5",width:"15",height:"14",rx:"2",ry:"2"})]}),"Open Camera"]}),i==="requesting"&&r.jsxs("button",{className:"scanner-btn",disabled:!0,children:[r.jsx("span",{className:"scanner-btn-spinner"}),"Waiting for permission…"]}),E&&r.jsxs("button",{className:"scanner-btn scanner-btn--stop",onClick:()=>{y(),s("idle")},children:[r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"currentColor",stroke:"none",children:r.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"})}),"Stop Camera"]}),i==="found"&&r.jsxs(r.Fragment,{children:[r.jsxs("button",{className:"scanner-btn",onClick:h,children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("polyline",{points:"23 4 23 10 17 10"}),r.jsx("path",{d:"M20.49 15a9 9 0 1 1-2.12-9.36L23 10"})]}),"Scan Again"]}),r.jsx("button",{className:"scanner-btn scanner-btn--outline",onClick:g,children:"Clear"})]})]})]})},_h=()=>{const[e,t]=B.useState("All"),[a,n]=B.useState(gh),o=["All","April 30, 2026","May 2026","June 2026"],i=e==="All"?a:a.filter(x=>x.status!=="Completed"),s=(x,l)=>{n(d=>d.map(u=>u.serviceId===x?{...u,status:l}:u))};return r.jsxs("div",{className:"records-view",children:[r.jsxs("div",{className:"records-header",children:[r.jsx("h2",{className:"records-section-title",children:"Appointments"}),r.jsx("select",{className:"records-filter",value:e,onChange:x=>t(x.target.value),children:o.map(x=>r.jsx("option",{value:x,children:x},x))})]}),r.jsx("div",{className:"records-table-wrap",children:r.jsxs("table",{className:"records-table",children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Service ID"}),r.jsx("th",{children:"Pet Name"}),r.jsx("th",{children:"Status"})]})}),r.jsx("tbody",{children:i.map((x,l)=>r.jsxs("tr",{children:[r.jsx("td",{className:"records-id",children:x.serviceId}),r.jsx("td",{children:x.petName}),r.jsx("td",{children:r.jsxs("div",{className:`status-select-wrapper status-${x.status.replace(/\s+/g,"-").toLowerCase()}`,children:[r.jsxs("select",{value:x.status,onChange:d=>s(x.serviceId,d.target.value),className:"status-select",children:[r.jsx("option",{value:"Pending",children:"Pending"}),r.jsx("option",{value:"In Progress",children:"In Progress"}),r.jsx("option",{value:"Completed",children:"Completed"})]}),r.jsx("svg",{className:"status-select-icon",width:"12",height:"12",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"6 9 12 15 18 9"})})]})})]},l))})]})}),r.jsx("button",{className:"records-load-more",children:"Load more records"})]})},Ch=()=>{const[e,t]=B.useState(""),[a,n]=B.useState(null),o=vh.filter(i=>i.name.toLowerCase().includes(e.toLowerCase())||i.owner.toLowerCase().includes(e.toLowerCase()));return r.jsxs("div",{className:"petprofiles-view",children:[r.jsxs("div",{className:"petprofiles-search-row",children:[r.jsxs("div",{className:"petprofiles-search-wrap",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"11",cy:"11",r:"8"}),r.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]}),r.jsx("input",{className:"petprofiles-search",placeholder:"Search…",value:e,onChange:i=>t(i.target.value)})]}),r.jsx("button",{className:"petprofiles-filter-btn",title:"Filter",children:r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"4",y1:"6",x2:"20",y2:"6"}),r.jsx("line",{x1:"8",y1:"12",x2:"16",y2:"12"}),r.jsx("line",{x1:"11",y1:"18",x2:"13",y2:"18"})]})}),r.jsxs("select",{className:"petprofiles-sort",children:[r.jsx("option",{children:"A–Z"}),r.jsx("option",{children:"Z–A"}),r.jsx("option",{children:"Newest"})]})]}),r.jsxs("div",{className:"petprofiles-list",children:[o.map(i=>r.jsxs("div",{className:"petprofile-card",children:[r.jsx("div",{className:"petprofile-avatar",style:{background:i.color},children:r.jsx("span",{children:r.jsx(ya,{type:i.type,size:24})})}),r.jsxs("div",{className:"petprofile-info",children:[r.jsx("div",{className:"petprofile-name",children:i.name}),r.jsxs("div",{className:"petprofile-meta",children:[i.breed," · ",i.age]}),r.jsx("div",{className:"petprofile-owner",children:i.owner})]}),r.jsx("button",{className:"petprofile-view-btn",onClick:()=>n(i),children:"View Profile"})]},i.id)),o.length===0&&r.jsx("p",{style:{textAlign:"center",color:"var(--text-muted)",padding:"2rem"},children:"No pets found."})]}),a&&r.jsx("div",{className:"pet-modal-overlay",onClick:()=>n(null),children:r.jsxs("div",{className:"pet-modal-content",onClick:i=>i.stopPropagation(),children:[r.jsx("button",{className:"pet-modal-close",onClick:()=>n(null),children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),r.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})}),r.jsxs("div",{className:"pet-modal-header",children:[r.jsx("div",{className:"pet-modal-avatar",style:{background:a.color},children:r.jsx(ya,{type:a.type,size:40})}),r.jsxs("div",{children:[r.jsx("h3",{className:"pet-modal-title",children:a.name}),r.jsxs("p",{className:"pet-modal-subtitle",children:[a.breed," • ",a.age]})]})]}),r.jsxs("div",{className:"pet-modal-body",children:[r.jsx("h4",{className:"pet-modal-section-title",children:"PHYSICAL & HEALTH RECORDS"}),r.jsxs("div",{className:"pet-modal-grid",children:[r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Pet Name ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:a.name})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Breed ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:a.breed})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Birthdate ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"10/12/2023"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Age ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:a.age})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Sex ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"Male"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Weight ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"12 lbs"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Vaccination Records ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"Up to date"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Dietary Restrictions ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"None"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Allergies ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"None"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Disability ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"None"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Medications ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"Vitamins"})]})]}),r.jsx("h4",{className:"pet-modal-section-title",children:"BEHAVIORAL & CONFLICT-AWARE"}),r.jsxs("div",{className:"pet-modal-grid",children:[r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Temperament ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"Friendly"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Triggers ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"Loud Noises"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Social Preference ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"Social"})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Compatibility ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"Dogs, Cats"})]})]}),r.jsx("h4",{className:"pet-modal-section-title",children:"CONTACT DETAILS"}),r.jsxs("div",{className:"pet-modal-grid",children:[r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Owner's Name ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:a.owner.replace("Pet Owner: ","")})]}),r.jsxs("div",{className:"pet-modal-field",children:[r.jsxs("label",{children:["Contact No. ",r.jsx("span",{children:"*"})]}),r.jsx("input",{type:"text",readOnly:!0,value:"09123456789"})]})]})]})]})})]})},yh=({onSettings:e,userName:t,role:a,onLogout:n,inventory:o})=>{const[i,s]=B.useState("Dashboard"),[x,l]=B.useState(xh),d=o.filter(h=>h.category==="Shampoos"||h.category==="Soaps for dogs and cats"),u=fr.filter(h=>h.staff==="Anna"||h.staff==="Carlo"),p=u.filter(h=>h.status==="In Progress").length,f=u.filter(h=>h.status==="Upcoming").length,k=u.filter(h=>h.status==="Completed"||h.status==="Checked Out").length,C=h=>l(m=>m.map(g=>g.id===h?{...g,completed:!g.completed}:g)),y=["Dashboard","Scanner","Records","Pet Profiles"].map(h=>({label:h,icon:Eh[h],onClick:()=>s(h)})),w={Dashboard:"Home",Scanner:"Scanner",Records:"Records","Pet Profiles":"Pet Profiles"};return r.jsxs(Xn,{title:w[i]??i,userName:t,role:a,onLogout:n,onSettings:e,activeNav:i,navItems:y,children:[r.jsx("style",{children:`
        /* ── shared ── */
        .ga-section { animation: ga-fade .25s ease; }
        @keyframes ga-fade { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }

        /* ── Dashboard tab (original layout) ── */
        .grommer-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .grommer-grid    { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .grommer-task { display: flex; align-items: center; gap: .75rem; padding: .75rem; border-bottom: 1px solid var(--border); }
        .grommer-task:last-child { border-bottom: none; }
        .grommer-task input { width: 18px; height: 18px; accent-color: var(--teal); cursor: pointer; }
        .grommer-task label { font-size: .9rem; color: var(--text); cursor: pointer; }
        .grommer-task.completed label { text-decoration: line-through; color: var(--text-muted); }
        .ga-inventory-list { display: flex; flex-direction: column; gap: .75rem; }
        .ga-inventory-item { display: flex; align-items: center; justify-content: space-between; padding: .75rem; background: var(--cream); border-radius: var(--radius-sm); }
        .ga-inventory-info { display: flex; flex-direction: column; gap: .15rem; }
        .ga-inventory-name { font-size: .95rem; font-weight: 700; color: var(--teal); }
        .ga-inventory-meta { font-size: .8rem; color: var(--text-muted); }

        /* ── Scanner tab ── */
        .scanner-view { display: flex; flex-direction: column; align-items: center; padding: 1.25rem 1rem 2rem; gap: 1rem; width: 100%; box-sizing: border-box; }

        /* viewfinder */
        .scanner-viewport-wrap { position: relative; width: 100%; max-width: 360px; aspect-ratio: 1/1; background: #0a0a0a; border-radius: var(--radius-md); overflow: hidden; box-shadow: var(--shadow-md); flex-shrink: 0; }
        .scanner-video { width: 100%; height: 100%; object-fit: cover; display: block; }
        .scanner-placeholder { position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: #f0ede8; }

        /* corner brackets */
        .scanner-overlay { position: absolute; inset: 0; pointer-events: none; }
        .scanner-bracket { position: absolute; width: 32px; height: 32px; border-color: var(--gold); border-style: solid; border-width: 0; }
        .scanner-bracket--tl { top: 16px; left: 16px; border-top-width: 3px; border-left-width: 3px; border-radius: 3px 0 0 0; }
        .scanner-bracket--tr { top: 16px; right: 16px; border-top-width: 3px; border-right-width: 3px; border-radius: 0 3px 0 0; }
        .scanner-bracket--bl { bottom: 16px; left: 16px; border-bottom-width: 3px; border-left-width: 3px; border-radius: 0 0 0 3px; }
        .scanner-bracket--br { bottom: 16px; right: 16px; border-bottom-width: 3px; border-right-width: 3px; border-radius: 0 0 3px 0; }
        .scanner-laser { position: absolute; left: 16px; right: 16px; height: 2px; background: linear-gradient(90deg, transparent, var(--gold), transparent); box-shadow: 0 0 8px var(--gold); animation: laser-sweep 2s ease-in-out infinite; }
        @keyframes laser-sweep { 0%,100% { top: 16px; opacity: .5; } 50% { top: calc(100% - 16px); opacity: 1; } }

        /* success overlay */
        .scanner-success-overlay { position: absolute; inset: 0; background: rgba(0,0,0,.55); display: flex; align-items: center; justify-content: center; animation: ga-fade .2s ease; }
        .scanner-success-icon { width: 72px; height: 72px; border-radius: 50%; background: #2e7d32; color: #fff; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 0 6px rgba(46,125,50,.25); }

        /* torch */
        .scanner-torch-btn { position: absolute; bottom: 12px; right: 12px; width: 38px; height: 38px; border-radius: 50%; border: none; background: rgba(0,0,0,.5); color: rgba(255,255,255,.8); display: flex; align-items: center; justify-content: center; cursor: pointer; backdrop-filter: blur(4px); transition: background .2s; }
        .scanner-torch-btn.on { background: var(--gold); color: var(--teal); }
        .scanner-torch-btn:hover { background: rgba(0,0,0,.7); }
        .scanner-torch-btn.on:hover { background: var(--gold-light); }

        /* status text */
        .scanner-hint { font-size: 1.05rem; font-weight: 700; color: var(--teal); margin: 0; text-align: center; }
        .scanner-hint--active  { color: var(--teal); }
        .scanner-hint--success { color: #2e7d32; }
        .scanner-hint--error   { color: #c62828; }
        .scanner-sub  { font-size: .85rem; color: var(--text-light); margin: 0; text-align: center; max-width: 300px; line-height: 1.5; }
        .scanner-sub--error { color: #c62828; }

        /* result box */
        .scanner-result-box { background: var(--cream); border: 1px solid var(--border); border-radius: var(--radius-sm); padding: .75rem 1rem; width: 100%; max-width: 360px; box-sizing: border-box; }
        .scanner-result-label { display: block; font-size: .72rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: .5px; margin-bottom: .25rem; }
        .scanner-result-value { display: block; font-size: .88rem; font-weight: 600; color: var(--teal); word-break: break-all; }

        /* buttons */
        .scanner-actions { display: flex; gap: .65rem; flex-wrap: wrap; justify-content: center; }
        .scanner-btn { display: inline-flex; align-items: center; gap: .5rem; padding: .8rem 1.8rem; background: var(--teal); color: var(--white); border: none; border-radius: 999px; font-size: .9rem; font-weight: 700; cursor: pointer; transition: background .2s, transform .1s; font-family: inherit; letter-spacing: .4px; white-space: nowrap; }
        .scanner-btn:hover:not(:disabled) { background: var(--teal-light); transform: translateY(-1px); }
        .scanner-btn:disabled { opacity: .65; cursor: not-allowed; }
        .scanner-btn--stop { background: #c62828; }
        .scanner-btn--stop:hover:not(:disabled) { background: #b71c1c; }
        .scanner-btn--outline { background: transparent; border: 1.5px solid var(--teal); color: var(--teal); }
        .scanner-btn--outline:hover { background: rgba(11,60,63,.06); }
        .scanner-btn-spinner { width: 16px; height: 16px; border: 2px solid rgba(255,255,255,.4); border-top-color: white; border-radius: 50%; animation: spin .7s linear infinite; display: inline-block; flex-shrink: 0; }
        @keyframes spin { to { transform: rotate(360deg); } }

        @media (max-width: 480px) {
          .scanner-viewport-wrap { max-width: 100%; }
        }

        /* ── Records tab ── */
        .records-view { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); border: 1px solid var(--border); overflow: hidden; }
        .records-header { display: flex; align-items: center; justify-content: space-between; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); gap: .75rem; flex-wrap: wrap; }
        .records-section-title { font-size: 1rem; font-weight: 700; color: var(--teal); margin: 0; }
        .records-filter { font-size: .8rem; padding: .35rem .65rem; border: 1px solid var(--border); border-radius: var(--radius-sm); color: var(--text); background: var(--cream); font-family: inherit; cursor: pointer; outline: none; }
        .records-table-wrap { overflow-x: auto; }
        .records-table { width: 100%; border-collapse: collapse; font-size: .88rem; }
        .records-table th { padding: .7rem 1.25rem; text-align: left; font-size: .75rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: .4px; background: var(--cream); border-bottom: 1px solid var(--border); }
        .records-table td { padding: .75rem 1.25rem; border-bottom: 1px solid var(--border); color: var(--text); }
        .records-table tr:last-child td { border-bottom: none; }
        .records-table tr:hover td { background: rgba(11,60,63,.03); }
        .records-id { font-weight: 600; color: var(--teal); font-size: .8rem; }
        .records-load-more { display: block; width: 100%; padding: .85rem; background: transparent; border: none; border-top: 1px solid var(--border); color: var(--teal); font-size: .88rem; font-weight: 600; cursor: pointer; font-family: inherit; transition: background .15s; }
        .records-load-more:hover { background: var(--cream); }

        /* ── Pet Profiles tab ── */
        .petprofiles-view { display: flex; flex-direction: column; gap: 1rem; }
        .petprofiles-search-row { display: flex; align-items: center; gap: .6rem; }
        .petprofiles-search-wrap { flex: 1; display: flex; align-items: center; gap: .5rem; background: var(--white); border: 1px solid var(--border); border-radius: 999px; padding: .45rem .9rem; }
        .petprofiles-search-wrap svg { color: var(--text-muted); flex-shrink: 0; }
        .petprofiles-search { flex: 1; border: none; outline: none; font-size: .88rem; font-family: inherit; background: transparent; color: var(--text); }
        .petprofiles-filter-btn { width: 36px; height: 36px; border-radius: 50%; border: 1px solid var(--border); background: var(--white); color: var(--teal); cursor: pointer; display: flex; align-items: center; justify-content: center; flex-shrink: 0; transition: background .15s; }
        .petprofiles-filter-btn:hover { background: var(--cream); }
        .petprofiles-sort { font-size: .8rem; padding: .35rem .6rem; border: 1px solid var(--border); border-radius: var(--radius-sm); background: var(--white); color: var(--text); font-family: inherit; cursor: pointer; outline: none; }
        .petprofiles-list { display: flex; flex-direction: column; gap: .75rem; }
        .petprofile-card { display: flex; align-items: center; gap: .85rem; background: var(--white); border: 1px solid var(--border); border-radius: var(--radius-md); padding: .85rem 1rem; box-shadow: var(--shadow-sm); transition: box-shadow .2s; }
        .petprofile-card:hover { box-shadow: var(--shadow-md); }
        .petprofile-avatar { width: 48px; height: 48px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.4rem; flex-shrink: 0; }
        .petprofile-info { flex: 1; min-width: 0; }
        .petprofile-name { font-size: .95rem; font-weight: 700; color: var(--teal); }
        .petprofile-meta { font-size: .78rem; color: var(--text-muted); margin-top: .1rem; }
        .petprofile-owner { font-size: .78rem; color: var(--text-light); margin-top: .1rem; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .petprofile-view-btn { flex-shrink: 0; padding: .4rem .85rem; background: var(--teal); color: var(--white); border: none; border-radius: 999px; font-size: .78rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background .2s; white-space: nowrap; }
        .petprofile-view-btn:hover { background: var(--teal-light); }

        /* ── Status Select ── */
        .status-select-wrapper { display: inline-flex; align-items: center; position: relative; border-radius: 999px; padding: 0.35rem 0.75rem; font-size: 0.75rem; font-weight: 700; text-transform: capitalize; letter-spacing: 0.3px; }
        .status-select { appearance: none; background: transparent; border: none; font-weight: inherit; font-size: inherit; color: inherit; font-family: inherit; cursor: pointer; outline: none; padding-right: 1.25rem; }
        .status-select-icon { position: absolute; right: 0.5rem; pointer-events: none; }
        .status-pending { background-color: #fff8e1; color: #f57f17; }
        .status-in-progress { background-color: #fff6e5; color: #b36d00; }
        .status-completed { background-color: #e6f6e8; color: #2e7d32; }

        /* ── Pet Modal ── */
        .pet-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 1000; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: ga-fade .2s ease; }
        .pet-modal-content { background: var(--white); width: 100%; max-width: 600px; max-height: 90vh; border-radius: var(--radius-md); overflow-y: auto; position: relative; display: flex; flex-direction: column; }
        .pet-modal-close { position: absolute; top: 1rem; right: 1rem; background: #333333; color: white; border: none; border-radius: 50%; width: 40px; height: 40px; display: flex; align-items: center; justify-content: center; cursor: pointer; z-index: 10; box-shadow: var(--shadow-sm); transition: transform 0.2s; }
        .pet-modal-close:hover { transform: scale(1.05); }
        .pet-modal-header { display: flex; align-items: center; gap: 1rem; padding: 1.5rem; border-bottom: 1px solid var(--border); }
        .pet-modal-avatar { width: 64px; height: 64px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 2rem; flex-shrink: 0; }
        .pet-modal-title { margin: 0; font-size: 1.25rem; font-weight: 700; color: var(--teal); }
        .pet-modal-subtitle { margin: 0.25rem 0 0; font-size: 0.9rem; color: var(--text-light); }
        .pet-modal-body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1.5rem; }
        .pet-modal-section-title { margin: 0 0 1rem; font-size: 0.85rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: 0.5px; }
        .pet-modal-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .pet-modal-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .pet-modal-field label { font-size: 0.8rem; font-weight: 600; color: var(--teal); }
        .pet-modal-field label span { color: #d32f2f; }
        .pet-modal-field input { padding: 0.6rem 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.85rem; color: var(--text); background: var(--white); outline: none; transition: border-color 0.2s; }
        .pet-modal-field input:focus { border-color: var(--teal); }

        /* ── responsive ── */
        @media (max-width: 1024px) {
          .grommer-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .grommer-grid    { grid-template-columns: 1fr; }
          .petprofile-view-btn { padding: .35rem .65rem; font-size: .72rem; }
        }
        @media (max-width: 480px) {
          .grommer-metrics { grid-template-columns: 1fr; }
          .records-table th, .records-table td { padding: .6rem .85rem; }
          .pet-modal-grid { grid-template-columns: 1fr; }
        }
      `}),i==="Dashboard"&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"ga-section",children:[r.jsxs("div",{className:"grommer-metrics",children:[r.jsx(Ee,{label:"In Progress",value:p,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})}),r.jsx(Ee,{label:"Pending",value:f,icon:r.jsx("path",{d:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"})}),r.jsx(Ee,{label:"Completed",value:k,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})})]}),r.jsxs("div",{className:"grommer-grid",children:[r.jsx(ve,{title:"My Schedule",children:r.jsx(Wr,{columns:["Time","Service","Pet","Customer","Status"],data:u,renderRow:h=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:h.time}),r.jsx("td",{children:h.service}),r.jsx("td",{children:h.pet}),r.jsx("td",{children:h.customer}),r.jsx("td",{children:r.jsx(St,{status:h.status})})]})})}),r.jsx(ve,{title:"My Tasks",children:x.map(h=>r.jsxs("div",{className:`grommer-task ${h.completed?"completed":""}`,children:[r.jsx("input",{id:`task-${h.id}`,type:"checkbox",checked:h.completed,onChange:()=>C(h.id)}),r.jsx("label",{htmlFor:`task-${h.id}`,children:h.label})]},h.id))})]})]}),r.jsx("div",{className:"ga-inventory",style:{marginTop:"1.5rem"},children:r.jsx(ve,{title:"Grooming Supplies",children:d.length===0?r.jsx("p",{style:{textAlign:"center",color:"var(--text-muted)",padding:"1rem"},children:"No grooming supplies found."}):r.jsx("div",{className:"ga-inventory-list",children:d.map(h=>r.jsxs("div",{className:"ga-inventory-item",children:[r.jsxs("div",{className:"ga-inventory-info",children:[r.jsx("div",{className:"ga-inventory-name",children:h.name}),r.jsxs("div",{className:"ga-inventory-meta",children:[h.stock," ",h.unit]})]}),r.jsx("div",{className:"ga-inventory-status",children:r.jsx(St,{status:Qt(h)})})]},h.id))})})})]}),i==="Scanner"&&r.jsx("div",{className:"ga-section",children:r.jsx(ve,{title:"QR Scanner",children:r.jsx(bh,{})})}),i==="Records"&&r.jsx("div",{className:"ga-section",children:r.jsx(_h,{})}),i==="Pet Profiles"&&r.jsx("div",{className:"ga-section",children:r.jsx(Ch,{})})]})},kh=({isOpen:e,onClose:t,onConfirm:a,title:n="Manager Authorization",description:o="Enter the 6-digit code to confirm this change.",expectedCode:i="123456"})=>{const[s,x]=B.useState(["","","","","",""]),[l,d]=B.useState(""),u=B.useRef([]);if(B.useEffect(()=>{e&&(x(["","","","","",""]),d(""),setTimeout(()=>{var y;(y=u.current[0])==null||y.focus()},50))},[e]),!e)return null;const p=(y,w)=>{var g;if(!/^\d*$/.test(w))return;const h=w.slice(-1),m=[...s];m[y]=h,x(m),d(""),h&&y<5&&((g=u.current[y+1])==null||g.focus())},f=(y,w)=>{var h;w.key==="Backspace"&&!s[y]&&y>0&&((h=u.current[y-1])==null||h.focus()),w.key==="Enter"&&k()},k=()=>{const y=s.join("");if(y.length!==6){d("Please enter all 6 digits.");return}if(y!==i){d("Invalid code. Please try again.");return}a(y),x(["","","","","",""])},C=()=>{x(["","","","","",""]),d(""),t()};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .pin-modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: pinFadeIn 0.2s ease;
          padding: 1rem;
        }
        .pin-modal {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          padding: 2rem;
          width: 100%;
          max-width: 420px;
          text-align: center;
          box-shadow: var(--shadow-lg, 0 16px 40px rgba(11, 60, 63, 0.15));
          animation: pinSlideUp 0.25s ease;
        }
        .pin-modal__icon {
          width: 56px;
          height: 56px;
          margin: 0 auto 1rem;
          color: var(--teal, #0b3c3f);
        }
        .pin-modal__title {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          margin: 0 0 0.5rem;
        }
        .pin-modal__text {
          font-size: 0.95rem;
          color: var(--text-light, #666666);
          line-height: 1.5;
          margin: 0 0 1.5rem;
        }
        .pin-modal__inputs {
          display: flex;
          justify-content: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }
        .pin-modal__input {
          width: 44px;
          height: 56px;
          border: 2px solid var(--border, rgba(0,0,0,0.06));
          border-radius: var(--radius-sm, 12px);
          text-align: center;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
          font-family: inherit;
        }
        .pin-modal__input:focus {
          border-color: var(--gold, #c9a96e);
          box-shadow: 0 0 0 3px rgba(201, 169, 110, 0.2);
        }
        .pin-modal__error {
          color: #c62828;
          font-size: 0.85rem;
          min-height: 1.25rem;
          margin-bottom: 1rem;
        }
        .pin-modal__actions {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
        }
        .pin-modal__btn {
          padding: 0.75rem 1.5rem;
          border-radius: 999px;
          font-size: 0.95rem;
          font-weight: 700;
          cursor: pointer;
          border: none;
          font-family: inherit;
          transition: opacity 0.2s, transform 0.15s;
        }
        .pin-modal__btn:hover {
          opacity: 0.92;
          transform: translateY(-1px);
        }
        .pin-modal__btn--primary {
          background: var(--gold, #c9a96e);
          color: var(--teal-dark, #061d1e);
        }
        .pin-modal__btn--secondary {
          background: transparent;
          border: 1.5px solid var(--teal, #0b3c3f);
          color: var(--teal, #0b3c3f);
        }
        @keyframes pinFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes pinSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (max-width: 480px) {
          .pin-modal__input {
            width: 38px;
            height: 48px;
            font-size: 1.25rem;
          }
        }
      `}),r.jsx("div",{className:"pin-modal-overlay",onClick:C,children:r.jsxs("div",{className:"pin-modal",onClick:y=>y.stopPropagation(),children:[r.jsxs("svg",{className:"pin-modal__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),r.jsx("h3",{className:"pin-modal__title",children:n}),r.jsx("p",{className:"pin-modal__text",children:o}),r.jsx("div",{className:"pin-modal__inputs",children:s.map((y,w)=>r.jsx("input",{ref:h=>u.current[w]=h,className:"pin-modal__input",type:"text",inputMode:"numeric",maxLength:1,value:y,onChange:h=>p(w,h.target.value),onKeyDown:h=>f(w,h),"aria-label":`PIN digit ${w+1}`},w))}),r.jsx("div",{className:"pin-modal__error",children:l||""}),r.jsxs("div",{className:"pin-modal__actions",children:[r.jsx("button",{className:"pin-modal__btn pin-modal__btn--primary",onClick:k,children:"Confirm"}),r.jsx("button",{className:"pin-modal__btn pin-modal__btn--secondary",onClick:C,children:"Cancel"})]})]})})]})},wh=({inventory:e,onAddItem:t,onAdjustStock:a})=>{const[n,o]=B.useState("All"),[i,s]=B.useState(""),[x,l]=B.useState(!1),[d,u]=B.useState(!1),[p,f]=B.useState(!1),[k,C]=B.useState(null),[y,w]=B.useState(null),[h,m]=B.useState(""),[g,E]=B.useState(""),[v,b]=B.useState({name:"",category:Ga[0],stock:"",unit:"",lowStockThreshold:""}),[c,_]=B.useState(""),A=B.useMemo(()=>{const T=i.toLowerCase().trim();return e.filter(Y=>{const xe=n==="All"||Y.category===n,L=Y.name.toLowerCase().includes(T)||Y.category.toLowerCase().includes(T);return xe&&L})},[e,n,i]),j=e.length,N=e.filter(T=>Qt(T)==="In Stock").length,S=e.filter(T=>Qt(T)==="Low Stock").length,O=e.filter(T=>Qt(T)==="Out of Stock").length,U=T=>{C(()=>T),f(!0)},F=T=>{T==="123456"&&(k&&k(),C(null),f(!1))},$=()=>{b({name:"",category:Ga[0],stock:"",unit:"",lowStockThreshold:""}),_("")},W=()=>{$(),U(()=>l(!0))},D=()=>{l(!1)},M=T=>{T.preventDefault();const Y=parseInt(v.stock,10),xe=parseInt(v.lowStockThreshold,10);if(!v.name.trim()||!v.unit.trim()||Number.isNaN(Y)||Number.isNaN(xe)){_("Please fill in all fields with valid values.");return}const L=e.find(H=>H.name.trim().toLowerCase()===v.name.trim().toLowerCase()&&H.category===v.category);L?(a(L.id,Y),l(!1)):(t({name:v.name.trim(),category:v.category,stock:Math.max(0,Y),unit:v.unit.trim(),lowStockThreshold:Math.max(0,xe)}),l(!1))},I=T=>{U(()=>{w(T),m(T.stock),E(""),u(!0)})},P=()=>{u(!1),w(null),m(""),E("")},Q=T=>{if(T.preventDefault(),!y)return;const Y=parseInt(h,10);if(Number.isNaN(Y)||Y<0){E("Please enter a valid stock quantity.");return}const xe=Y-y.stock;xe!==0&&a(y.id,xe),u(!1),w(null),m(""),E("")};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .inventory-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .inventory-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .inventory-search { flex: 1; min-width: 200px; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .inventory-search:focus { border-color: var(--gold); }
        .inventory-add-btn { padding: 0.75rem 1.25rem; background: var(--gold); color: var(--teal-dark); border: none; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; white-space: nowrap; }
        .inventory-add-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .inventory-tabs { display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .inventory-tab { padding: 0.5rem 1rem; background: transparent; border: 1.5px solid var(--border); border-radius: 999px; color: var(--text); font-size: 0.85rem; font-weight: 600; cursor: pointer; font-family: inherit; transition: all 0.2s; white-space: nowrap; }
        .inventory-tab:hover { border-color: var(--gold); color: var(--teal); }
        .inventory-tab--active { background: var(--teal); border-color: var(--teal); color: var(--white); }
        .inventory-tab--active:hover { background: var(--teal-light); border-color: var(--teal-light); color: var(--white); }
        .inventory-action-btn { width: 28px; height: 28px; border-radius: 50%; border: none; background: var(--teal); color: var(--white); font-size: 1rem; font-weight: 700; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; transition: background 0.2s; }
        .inventory-action-btn:hover { background: var(--teal-light); }
        .inventory-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 900; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: pinFadeIn 0.2s ease; }
        .inventory-modal { background: var(--white); border-radius: var(--radius-md); width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; box-shadow: var(--shadow-lg); animation: pinSlideUp 0.25s ease; }
        .inventory-modal__header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
        .inventory-modal__title { margin: 0; font-size: 1.15rem; font-weight: 700; color: var(--teal); }
        .inventory-modal__close { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; display: flex; align-items: center; justify-content: center; }
        .inventory-modal__close:hover { color: var(--text); }
        .inventory-modal__body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
        .inventory-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .inventory-field label { font-size: 0.85rem; font-weight: 600; color: var(--teal); }
        .inventory-field input, .inventory-field select { padding: 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.95rem; color: var(--text); font-family: inherit; outline: none; }
        .inventory-field input:focus, .inventory-field select:focus { border-color: var(--gold); }
        .inventory-field input:disabled { background: #f5f5f5; color: var(--text-muted); cursor: not-allowed; }
        .inventory-field__row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .inventory-modal__actions { display: flex; gap: 0.75rem; justify-content: flex-end; padding-top: 0.5rem; }
        .inventory-modal__btn { padding: 0.75rem 1.5rem; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; border: none; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .inventory-modal__btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .inventory-modal__btn--primary { background: var(--gold); color: var(--teal-dark); }
        .inventory-modal__btn--secondary { background: transparent; border: 1.5px solid var(--teal); color: var(--teal); }
        .inventory-form-error { color: #c62828; font-size: 0.85rem; }
        @keyframes pinFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes pinSlideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 900px) {
          .inventory-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .inventory-metrics { grid-template-columns: 1fr; }
          .inventory-controls { flex-direction: column; align-items: stretch; }
          .inventory-field__row { grid-template-columns: 1fr; }
        }
      `}),r.jsxs("div",{className:"inventory-metrics",children:[r.jsx(Ee,{label:"Total SKUs",value:j,icon:r.jsx("path",{d:"M20 7l-8-4-8 4v10l8 4 8-4V7z"})}),r.jsx(Ee,{label:"In Stock",value:N,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})}),r.jsx(Ee,{label:"Low Stock",value:S,icon:r.jsx("path",{d:"M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75"})}),r.jsx(Ee,{label:"Out of Stock",value:O,icon:r.jsx("path",{d:"M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75"})})]}),r.jsxs(ve,{title:"Inventory List",children:[r.jsxs("div",{className:"inventory-controls",children:[r.jsx("input",{className:"inventory-search",type:"text",placeholder:"Search item or category...",value:i,onChange:T=>s(T.target.value)}),r.jsx("button",{className:"inventory-add-btn",onClick:W,children:"+ Add Supply"})]}),r.jsx("div",{className:"inventory-tabs",children:["All",...Ga].map(T=>r.jsx("button",{className:`inventory-tab ${n===T?"inventory-tab--active":""}`,onClick:()=>o(T),children:T},T))}),r.jsx(Wr,{columns:["Item","Category","Stock","Unit","Status","Actions"],data:A,renderRow:T=>{const Y=Qt(T);return r.jsxs(r.Fragment,{children:[r.jsx("td",{children:T.name}),r.jsx("td",{children:T.category}),r.jsx("td",{children:T.stock}),r.jsx("td",{children:T.unit}),r.jsx("td",{children:r.jsx(St,{status:Y})}),r.jsx("td",{children:r.jsx("button",{className:"inventory-action-btn",onClick:()=>I(T),title:"Edit supply",children:r.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"}),r.jsx("path",{d:"M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"})]})})})]})}})]}),x&&r.jsx("div",{className:"inventory-modal-overlay",onClick:D,children:r.jsxs("div",{className:"inventory-modal",onClick:T=>T.stopPropagation(),children:[r.jsxs("div",{className:"inventory-modal__header",children:[r.jsx("h3",{className:"inventory-modal__title",children:"Add Supply"}),r.jsx("button",{className:"inventory-modal__close",onClick:D,"aria-label":"Close",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),r.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})})]}),r.jsxs("form",{onSubmit:M,className:"inventory-modal__body",children:[r.jsxs("div",{className:"inventory-field",children:[r.jsx("label",{htmlFor:"inv-name",children:"Item Name"}),r.jsx("input",{id:"inv-name",type:"text",value:v.name,onChange:T=>b({...v,name:T.target.value}),placeholder:"e.g. Blue Wilderness Treats",required:!0})]}),r.jsxs("div",{className:"inventory-field",children:[r.jsx("label",{htmlFor:"inv-category",children:"Category"}),r.jsx("select",{id:"inv-category",value:v.category,onChange:T=>b({...v,category:T.target.value}),required:!0,children:Ga.map(T=>r.jsx("option",{value:T,children:T},T))})]}),r.jsxs("div",{className:"inventory-field__row",children:[r.jsxs("div",{className:"inventory-field",children:[r.jsx("label",{htmlFor:"inv-stock",children:"Quantity"}),r.jsx("input",{id:"inv-stock",type:"number",min:"0",value:v.stock,onChange:T=>b({...v,stock:T.target.value}),placeholder:"0",required:!0})]}),r.jsxs("div",{className:"inventory-field",children:[r.jsx("label",{htmlFor:"inv-unit",children:"Unit"}),r.jsx("input",{id:"inv-unit",type:"text",value:v.unit,onChange:T=>b({...v,unit:T.target.value}),placeholder:"e.g. pcs, bottles",required:!0})]})]}),r.jsxs("div",{className:"inventory-field",children:[r.jsx("label",{htmlFor:"inv-threshold",children:"Low Stock Threshold"}),r.jsx("input",{id:"inv-threshold",type:"number",min:"0",value:v.lowStockThreshold,onChange:T=>b({...v,lowStockThreshold:T.target.value}),placeholder:"0",required:!0})]}),c&&r.jsx("div",{className:"inventory-form-error",children:c}),r.jsxs("div",{className:"inventory-modal__actions",children:[r.jsx("button",{type:"button",className:"inventory-modal__btn inventory-modal__btn--secondary",onClick:D,children:"Cancel"}),r.jsx("button",{type:"submit",className:"inventory-modal__btn inventory-modal__btn--primary",children:"Confirm"})]})]})]})}),d&&y&&r.jsx("div",{className:"inventory-modal-overlay",onClick:P,children:r.jsxs("div",{className:"inventory-modal",onClick:T=>T.stopPropagation(),children:[r.jsxs("div",{className:"inventory-modal__header",children:[r.jsx("h3",{className:"inventory-modal__title",children:"Edit Supply"}),r.jsx("button",{className:"inventory-modal__close",onClick:P,"aria-label":"Close",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),r.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})})]}),r.jsxs("form",{onSubmit:Q,className:"inventory-modal__body",children:[r.jsxs("div",{className:"inventory-field",children:[r.jsx("label",{htmlFor:"edit-name",children:"Item Name"}),r.jsx("input",{id:"edit-name",type:"text",value:y.name,disabled:!0})]}),r.jsxs("div",{className:"inventory-field__row",children:[r.jsxs("div",{className:"inventory-field",children:[r.jsx("label",{htmlFor:"edit-category",children:"Category"}),r.jsx("input",{id:"edit-category",type:"text",value:y.category,disabled:!0})]}),r.jsxs("div",{className:"inventory-field",children:[r.jsx("label",{htmlFor:"edit-unit",children:"Unit"}),r.jsx("input",{id:"edit-unit",type:"text",value:y.unit,disabled:!0})]})]}),r.jsxs("div",{className:"inventory-field",children:[r.jsx("label",{htmlFor:"edit-stock",children:"Stock Quantity"}),r.jsx("input",{id:"edit-stock",type:"number",min:"0",value:h,onChange:T=>{m(T.target.value),E("")},placeholder:"0",required:!0})]}),g&&r.jsx("div",{className:"inventory-form-error",children:g}),r.jsxs("div",{className:"inventory-modal__actions",children:[r.jsx("button",{type:"button",className:"inventory-modal__btn inventory-modal__btn--secondary",onClick:P,children:"Cancel"}),r.jsx("button",{type:"submit",className:"inventory-modal__btn inventory-modal__btn--primary",children:"Save"})]})]})]})}),r.jsx(kh,{isOpen:p,onClose:()=>f(!1),onConfirm:F,title:"Manager Authorization",description:"Enter the 6-digit code to confirm this inventory change.",expectedCode:"123456"})]})},T0=e=>e?e.replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase()):"",Bh=({accounts:e,onAddAccount:t,onDeleteAccount:a,managerEmail:n})=>{const[o,i]=B.useState(""),[s,x]=B.useState(!1),[l,d]=B.useState(null),[u,p]=B.useState({name:"",email:"",password:"",confirmPassword:"",role:Bo[0]}),[f,k]=B.useState(""),C=B.useMemo(()=>{const c=o.toLowerCase().trim();return e.filter(_=>_.role!=="bussowner"&&(_.name.toLowerCase().includes(c)||_.email.toLowerCase().includes(c)||_.role.toLowerCase().includes(c)))},[e,o]),y=()=>{p({name:"",email:"",password:"",confirmPassword:"",role:Bo[0]}),k("")},w=()=>{y(),x(!0)},h=()=>{x(!1)},m=c=>{c.preventDefault();const _={name:u.name.trim(),email:u.email.trim().toLowerCase(),password:u.password,role:u.role};if(!_.name||!_.email||!_.password){k("Please fill in all fields.");return}if(_.password!==u.confirmPassword){k("Passwords do not match.");return}if(e.some(A=>A.email.toLowerCase()===_.email)){k("An account with this email already exists.");return}d({type:"add",data:_,title:"Confirm Add Account",message:`Are you sure you want to add the account for ${_.email}?`,confirmText:"Add Account"})},g=()=>{!l||l.type!=="add"||(t(l.data),d(null),x(!1),y())},E=c=>{d({type:"delete",data:c,title:"Confirm Delete Account",message:`Are you sure you want to delete the account for ${c.email}? This action cannot be undone.`,confirmText:"Delete Account"})},v=()=>{!l||l.type!=="delete"||(a(l.data.email),d(null))},b=()=>{d(null)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .accounts-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .accounts-search { flex: 1; min-width: 200px; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .accounts-search:focus { border-color: var(--gold); }
        .accounts-add-btn { padding: 0.75rem 1.25rem; background: var(--gold); color: var(--teal-dark); border: none; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; white-space: nowrap; }
        .accounts-add-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .accounts-delete-btn { padding: 0.5rem 1rem; background: #c62828; color: #fff; border: none; border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .accounts-delete-btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .accounts-delete-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
        .accounts-modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.5); z-index: 900; display: flex; align-items: center; justify-content: center; padding: 1rem; animation: accountFadeIn 0.2s ease; }
        .accounts-modal { background: var(--white); border-radius: var(--radius-md); width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; box-shadow: var(--shadow-lg); animation: accountSlideUp 0.25s ease; }
        .accounts-modal__header { padding: 1.25rem 1.5rem; border-bottom: 1px solid var(--border); display: flex; align-items: center; justify-content: space-between; }
        .accounts-modal__title { margin: 0; font-size: 1.15rem; font-weight: 700; color: var(--teal); }
        .accounts-modal__close { background: none; border: none; color: var(--text-muted); cursor: pointer; padding: 0.25rem; display: flex; align-items: center; justify-content: center; }
        .accounts-modal__close:hover { color: var(--text); }
        .accounts-modal__body { padding: 1.5rem; display: flex; flex-direction: column; gap: 1rem; }
        .accounts-field { display: flex; flex-direction: column; gap: 0.35rem; }
        .accounts-field label { font-size: 0.85rem; font-weight: 600; color: var(--teal); }
        .accounts-field input, .accounts-field select { padding: 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-size: 0.95rem; color: var(--text); font-family: inherit; outline: none; }
        .accounts-field input:focus, .accounts-field select:focus { border-color: var(--gold); }
        .accounts-field__row { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .accounts-modal__actions { display: flex; gap: 0.75rem; justify-content: flex-end; padding-top: 0.5rem; }
        .accounts-modal__btn { padding: 0.75rem 1.5rem; border-radius: 999px; font-size: 0.95rem; font-weight: 700; cursor: pointer; border: none; font-family: inherit; transition: opacity 0.2s, transform 0.15s; }
        .accounts-modal__btn:hover { opacity: 0.92; transform: translateY(-1px); }
        .accounts-modal__btn--primary { background: var(--gold); color: var(--teal-dark); }
        .accounts-modal__btn--secondary { background: transparent; border: 1.5px solid var(--teal); color: var(--teal); }
        .accounts-form-error { color: #c62828; font-size: 0.85rem; }
        @keyframes accountFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes accountSlideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @media (max-width: 768px) {
          .accounts-controls { flex-direction: column; align-items: stretch; }
          .accounts-field__row { grid-template-columns: 1fr; }
        }
      `}),r.jsxs(ve,{title:"Accounts",children:[r.jsxs("div",{className:"accounts-controls",children:[r.jsx("input",{className:"accounts-search",type:"text",placeholder:"Search account...",value:o,onChange:c=>i(c.target.value)}),r.jsx("button",{className:"accounts-add-btn",onClick:w,children:"+ Add Account"})]}),r.jsx(Wr,{columns:["Name","Email","Role","Actions"],data:C,renderRow:c=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:c.name}),r.jsx("td",{children:c.email}),r.jsx("td",{children:T0(c.role)}),r.jsx("td",{children:r.jsx("button",{className:"accounts-delete-btn",onClick:()=>E(c),disabled:c.email.toLowerCase()===(n||"").toLowerCase(),children:"Delete"})})]})})]}),s&&r.jsx("div",{className:"accounts-modal-overlay",onClick:h,children:r.jsxs("div",{className:"accounts-modal",onClick:c=>c.stopPropagation(),children:[r.jsxs("div",{className:"accounts-modal__header",children:[r.jsx("h3",{className:"accounts-modal__title",children:"Add Account"}),r.jsx("button",{className:"accounts-modal__close",onClick:h,"aria-label":"Close",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),r.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})})]}),r.jsxs("form",{onSubmit:m,className:"accounts-modal__body",children:[r.jsxs("div",{className:"accounts-field",children:[r.jsx("label",{htmlFor:"acc-name",children:"Full Name"}),r.jsx("input",{id:"acc-name",type:"text",value:u.name,onChange:c=>p({...u,name:c.target.value}),placeholder:"e.g. Jane Doe",required:!0})]}),r.jsxs("div",{className:"accounts-field",children:[r.jsx("label",{htmlFor:"acc-email",children:"Email"}),r.jsx("input",{id:"acc-email",type:"email",value:u.email,onChange:c=>p({...u,email:c.target.value}),placeholder:"e.g. staff@gmail.com",required:!0})]}),r.jsxs("div",{className:"accounts-field__row",children:[r.jsxs("div",{className:"accounts-field",children:[r.jsx("label",{htmlFor:"acc-password",children:"Password"}),r.jsx("input",{id:"acc-password",type:"password",value:u.password,onChange:c=>p({...u,password:c.target.value}),placeholder:"••••••",required:!0})]}),r.jsxs("div",{className:"accounts-field",children:[r.jsx("label",{htmlFor:"acc-confirm",children:"Confirm Password"}),r.jsx("input",{id:"acc-confirm",type:"password",value:u.confirmPassword,onChange:c=>p({...u,confirmPassword:c.target.value}),placeholder:"••••••",required:!0})]})]}),r.jsxs("div",{className:"accounts-field",children:[r.jsx("label",{htmlFor:"acc-role",children:"Role"}),r.jsx("select",{id:"acc-role",value:u.role,onChange:c=>p({...u,role:c.target.value}),required:!0,children:Bo.map(c=>r.jsx("option",{value:c,children:T0(c)},c))})]}),f&&r.jsx("div",{className:"accounts-form-error",children:f}),r.jsxs("div",{className:"accounts-modal__actions",children:[r.jsx("button",{type:"button",className:"accounts-modal__btn accounts-modal__btn--secondary",onClick:h,children:"Cancel"}),r.jsx("button",{type:"submit",className:"accounts-modal__btn accounts-modal__btn--primary",children:"Add Account"})]})]})]})}),r.jsx(cd,{isOpen:!!l,onClose:b,onConfirm:(l==null?void 0:l.type)==="delete"?v:g,title:(l==null?void 0:l.title)||"Confirm",message:(l==null?void 0:l.message)||"",confirmText:(l==null?void 0:l.confirmText)||"Confirm"})]})},jh=({pets:e=[],onViewPet:t})=>{const[a,n]=B.useState(""),o=B.useMemo(()=>{const i=a.toLowerCase().trim();return e.filter(s=>s.name.toLowerCase().includes(i)||s.breed.toLowerCase().includes(i)||s.type.toLowerCase().includes(i)||s.ownerName.toLowerCase().includes(i))},[e,a]);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .pet-profiles-controls { display: flex; align-items: center; justify-content: space-between; gap: 1rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .pet-profiles-search { flex: 1; min-width: 200px; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); font-size: 0.95rem; outline: none; font-family: inherit; }
        .pet-profiles-search:focus { border-color: var(--gold); }
        .pet-profiles-view-btn { padding: 0.5rem 1rem; background: var(--teal); color: #fff; border: none; border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: background 0.2s, transform 0.15s; }
        .pet-profiles-view-btn:hover { background: var(--teal-light); transform: translateY(-1px); }
      `}),r.jsxs(ve,{title:"Pet Profiles",children:[r.jsx("div",{className:"pet-profiles-controls",children:r.jsx("input",{className:"pet-profiles-search",type:"text",placeholder:"Search pet, breed, or owner...",value:a,onChange:i=>n(i.target.value)})}),r.jsx(Wr,{columns:["Pet","Breed","Type","Owner","Contact","Actions"],data:o,renderRow:i=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:i.name}),r.jsx("td",{children:i.breed}),r.jsx("td",{children:i.type}),r.jsx("td",{children:i.ownerName}),r.jsx("td",{children:i.contactNo}),r.jsx("td",{children:r.jsx("button",{className:"pet-profiles-view-btn",onClick:()=>t(i),children:"View"})})]})})]})]})},Ah=[{id:"PET-001",name:"Bella",type:"Dog",breed:"Golden Retriever",birthdate:"2020-05-12",age:"5 years",sex:"Female",weight:"25 kg",vaccinationRecords:"Rabies, DHPP",dietaryRestrictions:"None",allergies:"None",medications:"None",disability:"None",temperament:"Friendly and playful",triggers:"Loud noises",socialPreference:"Enjoys company of other dogs",compatibility:"Good with children and other pets",ownerName:"Maria Santos",contactNo:"0917 123 4567",image:"",qrCode:""},{id:"PET-002",name:"Max",type:"Dog",breed:"Beagle",birthdate:"2019-08-20",age:"5 years",sex:"Male",weight:"12 kg",vaccinationRecords:"Rabies, DHPP, Bordetella",dietaryRestrictions:"Sensitive stomach – limited treats",allergies:"Chicken",medications:"Antihistamine as needed",disability:"None",temperament:"Curious and energetic",triggers:"Small animals running",socialPreference:"Prefers one-on-one play",compatibility:"Good with older children",ownerName:"Juan Cruz",contactNo:"0918 234 5678",image:"",qrCode:""},{id:"PET-003",name:"Luna",type:"Cat",breed:"Siamese",birthdate:"2021-02-14",age:"4 years",sex:"Female",weight:"4 kg",vaccinationRecords:"Rabies, FVRCP",dietaryRestrictions:"Wet food only",allergies:"Grains",medications:"None",disability:"None",temperament:"Calm and affectionate",triggers:"Sudden movements",socialPreference:"Shy around strangers",compatibility:"Prefers quiet homes",ownerName:"Sarah Lee",contactNo:"0919 345 6789",image:"",qrCode:""}],I0=[{id:"TXN-001",petId:"PET-001",service:"Pet Grooming",date:"2025-06-15",staff:"Anna",amount:1250,paymentStatus:"Paid",waiverSigned:!0,updates:[{date:"2025-06-15 09:00",note:"Bella checked in for grooming."},{date:"2025-06-15 10:30",note:"Bath and blow-dry completed."},{date:"2025-06-15 11:30",note:"Grooming finished, owner notified for pickup."}]},{id:"TXN-002",petId:"PET-001",service:"Daycare",date:"2025-06-20",staff:"Carlo",amount:800,paymentStatus:"Pending",waiverSigned:!0,updates:[{date:"2025-06-20 08:00",note:"Dropped off for daycare."},{date:"2025-06-20 12:00",note:"Played in the outdoor yard, socialized well."}]},{id:"TXN-003",petId:"PET-002",service:"Pet Hotel",date:"2025-06-18",staff:"Carlo",amount:2500,paymentStatus:"Paid",waiverSigned:!0,updates:[{date:"2025-06-18 10:00",note:"Max checked in for a 2-night stay."},{date:"2025-06-18 18:00",note:"Settled into kennel, ate dinner well."},{date:"2025-06-19 08:00",note:"Morning walk completed, energetic."}]},{id:"TXN-004",petId:"PET-003",service:"Vet Consultation",date:"2025-06-22",staff:"Dr. Reyes",amount:1500,paymentStatus:"Paid",waiverSigned:!0,updates:[{date:"2025-06-22 11:00",note:"Luna brought in for annual check-up."},{date:"2025-06-22 11:45",note:"Vaccines updated, overall health is good."}]}],Fh=()=>r.jsx("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M19.5 13.572 12 21l-7.5-7.428A5 5 0 1 1 12 7.006a5 5 0 1 1 7.5 6.572Z"})}),Dh=()=>r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),Nh=()=>r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M4 7V4h16v3"}),r.jsx("path",{d:"M4 11h16"}),r.jsx("path",{d:"M4 15h16"}),r.jsx("path",{d:"M4 19h16"})]}),Ph=({pet:e,onBack:t})=>{const[a,n]=B.useState(""),[o,i]=B.useState(""),s=B.useMemo(()=>{const l=new Set(I0.map(d=>d.service));return Array.from(l).sort()},[]),x=B.useMemo(()=>{let l=I0.filter(d=>d.petId===e.id);return o&&(l=l.filter(d=>d.service===o)),a&&(l=l.filter(d=>d.date===a)),l.sort((d,u)=>new Date(u.date)-new Date(d.date))},[e.id,o,a]);return e?r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        @keyframes profileFadeIn {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .pet-profile-page { animation: profileFadeIn 0.4s ease; }
        .pet-profile-back { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.45rem 1rem; background: transparent; border: 1.5px solid var(--teal); color: var(--teal); border-radius: 999px; font-size: 0.9rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all 0.2s; margin-bottom: 1.25rem; }
        .pet-profile-back:hover { background: var(--teal); color: #fff; }
        .pet-profile-hero { position: relative; overflow: hidden; display: flex; align-items: center; gap: 1.5rem; padding: 2.25rem 2rem; margin-bottom: 1.5rem; border-radius: var(--radius-lg); color: var(--white); background: linear-gradient(120deg, var(--teal-dark) 0%, var(--teal) 55%, var(--teal-light) 100%); box-shadow: 0 12px 32px rgba(11, 60, 63, 0.25); }
        .pet-profile-hero::before, .pet-profile-hero::after { content: ''; position: absolute; border-radius: 50%; background: rgba(255,255,255,0.06); pointer-events: none; }
        .pet-profile-hero::before { width: 220px; height: 220px; top: -60px; right: -40px; }
        .pet-profile-hero::after { width: 140px; height: 140px; bottom: -40px; right: 100px; }
        .pet-profile-hero__image { position: relative; z-index: 1; width: 100px; height: 100px; border-radius: 50%; background: var(--white); border: 4px solid rgba(255,255,255,0.3); display: flex; align-items: center; justify-content: center; font-size: 3rem; flex-shrink: 0; box-shadow: 0 8px 24px rgba(0,0,0,0.15); }
        .pet-profile-hero__image img { width: 100%; height: 100%; object-fit: cover; border-radius: 50%; }
        .pet-profile-hero__content { position: relative; z-index: 1; flex: 1; }
        .pet-profile-hero__name { font-size: 2.25rem; font-weight: 800; margin: 0 0 0.35rem; letter-spacing: -0.02em; }
        .pet-profile-hero__meta { margin: 0; font-size: 1rem; opacity: 0.9; }
        .pet-profile-hero__chips { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.9rem; }
        .pet-profile-chip { display: inline-flex; align-items: center; gap: 0.35rem; padding: 0.35rem 0.85rem; border-radius: 999px; background: rgba(255,255,255,0.15); border: 1px solid rgba(255,255,255,0.25); font-size: 0.85rem; font-weight: 600; backdrop-filter: blur(4px); }
        .pet-profile-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; align-items: start; margin-bottom: 1.5rem; }
        .pet-profile-card { background: var(--white); border-radius: var(--radius-md); box-shadow: var(--shadow-sm); border: 1px solid var(--border); overflow: hidden; transition: transform 0.2s, box-shadow 0.2s; }
        .pet-profile-card:hover { transform: translateY(-3px); box-shadow: 0 12px 30px rgba(11,60,63,0.1); }
        .pet-profile-card__header { display: flex; align-items: center; gap: 0.6rem; padding: 1rem 1.25rem; border-bottom: 1px solid var(--border); }
        .pet-profile-card__icon { color: var(--gold); display: inline-flex; }
        .pet-profile-card__title { font-size: 0.95rem; font-weight: 700; color: var(--teal); margin: 0; text-transform: uppercase; letter-spacing: 0.5px; }
        .pet-profile-card__body { padding: 1.25rem; }
        .pet-profile-fields { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
        .pet-profile-field { display: flex; flex-direction: column; gap: 0.25rem; }
        .pet-profile-field__label { font-size: 0.7rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; letter-spacing: 0.5px; }
        .pet-profile-field__value { font-size: 0.95rem; color: var(--text); font-weight: 500; line-height: 1.4; }
        .pet-profile-owner-card { min-height: 180px; }
        .pet-profile-owner-card .pet-profile-fields { grid-template-columns: 1fr; gap: 0.75rem; }
        .pet-profile-filters { display: flex; align-items: end; gap: 0.75rem; margin-bottom: 1rem; flex-wrap: wrap; }
        .pet-profile-filter { display: flex; flex-direction: column; gap: 0.25rem; flex: 1; min-width: 160px; }
        .pet-profile-filter label { font-size: 0.75rem; font-weight: 700; color: var(--teal); text-transform: uppercase; letter-spacing: 0.5px; }
        .pet-profile-filter input, .pet-profile-filter select { padding: 0.55rem 0.75rem; border: 1px solid var(--border); border-radius: var(--radius-sm); font-family: inherit; font-size: 0.9rem; color: var(--text); outline: none; background: var(--white); }
        .pet-profile-filter input:focus, .pet-profile-filter select:focus { border-color: var(--gold); }
        .pet-profile-clear-btn { padding: 0.55rem 1rem; background: transparent; border: 1.5px solid var(--teal); color: var(--teal); border-radius: 999px; font-size: 0.85rem; font-weight: 700; cursor: pointer; font-family: inherit; transition: all 0.2s; }
        .pet-profile-clear-btn:hover { background: var(--teal); color: #fff; }
        .pet-profile-transactions { display: flex; flex-direction: column; gap: 1.25rem; position: relative; padding-left: 1rem; }
        .pet-profile-transaction { position: relative; background: #fafafa; border: 1px solid var(--border); border-radius: var(--radius-md); padding: 1.1rem 1.25rem; }
        .pet-profile-transaction::before { content: ''; position: absolute; left: -1.25rem; top: 1.6rem; width: 10px; height: 10px; border-radius: 50%; background: var(--gold); border: 2px solid var(--white); box-shadow: 0 0 0 2px var(--gold); }
        .pet-profile-transaction__header { display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.75rem; }
        .pet-profile-transaction__service { font-weight: 700; color: var(--teal); margin: 0; font-size: 1rem; }
        .pet-profile-transaction__date { font-size: 0.85rem; color: var(--text-muted); }
        .pet-profile-badges { display: flex; gap: 0.5rem; flex-wrap: wrap; margin-bottom: 0.75rem; }
        .pet-profile-badge { padding: 0.25rem 0.65rem; border-radius: 999px; font-size: 0.75rem; font-weight: 700; }
        .pet-profile-badge--paid { background: #e8f5e9; color: #2e7d32; }
        .pet-profile-badge--pending { background: #fff3e0; color: #ef6c00; }
        .pet-profile-badge--waiver { background: #e3f2fd; color: #1565c0; }
        .pet-profile-timeline-line { position: absolute; left: 0; top: 1rem; bottom: 1rem; width: 2px; background: linear-gradient(180deg, var(--gold) 0%, rgba(201,169,110,0.2) 100%); border-radius: 2px; }
        .pet-profile-updates { list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 0.5rem; }
        .pet-profile-updates li { font-size: 0.9rem; color: var(--text); padding: 0.55rem 0.75rem; background: var(--white); border-radius: var(--radius-sm); border: 1px solid var(--border); }
        .pet-profile-updates li strong { color: var(--teal); }
        .pet-profile-empty { text-align: center; color: var(--text-muted); padding: 2rem; font-size: 0.95rem; }
        @media (max-width: 1024px) {
          .pet-profile-grid { grid-template-columns: 1fr 1fr; }
        }
        @media (max-width: 768px) {
          .pet-profile-grid { grid-template-columns: 1fr; }
          .pet-profile-fields { grid-template-columns: 1fr; }
          .pet-profile-hero { flex-direction: column; text-align: center; padding: 1.75rem; }
          .pet-profile-hero__image { width: 80px; height: 80px; font-size: 2.5rem; }
        }
      `}),r.jsx("button",{className:"pet-profile-back",onClick:t,children:"← Back to Pet Profiles"}),r.jsxs("div",{className:"pet-profile-hero",children:[r.jsx("div",{className:"pet-profile-hero__image",children:e.image?r.jsx("img",{src:e.image,alt:e.name}):r.jsx(ya,{type:e.type,size:80})}),r.jsxs("div",{className:"pet-profile-hero__content",children:[r.jsx("h2",{className:"pet-profile-hero__name",children:e.name}),r.jsxs("p",{className:"pet-profile-hero__meta",children:[e.breed," · ID: ",e.id]}),r.jsxs("div",{className:"pet-profile-hero__chips",children:[r.jsx("span",{className:"pet-profile-chip",children:e.type}),r.jsx("span",{className:"pet-profile-chip",children:e.sex}),r.jsx("span",{className:"pet-profile-chip",children:e.age})]})]})]}),r.jsxs("div",{className:"pet-profile-grid",children:[r.jsxs("div",{className:"pet-profile-card",children:[r.jsxs("div",{className:"pet-profile-card__header",children:[r.jsx("span",{className:"pet-profile-card__icon",children:r.jsx(Nr,{size:20})}),r.jsx("h3",{className:"pet-profile-card__title",children:"Basic Information"})]}),r.jsx("div",{className:"pet-profile-card__body",children:r.jsxs("div",{className:"pet-profile-fields",children:[r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Type"}),r.jsx("span",{className:"pet-profile-field__value",children:e.type})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Breed"}),r.jsx("span",{className:"pet-profile-field__value",children:e.breed})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Birthdate"}),r.jsx("span",{className:"pet-profile-field__value",children:e.birthdate})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Age"}),r.jsx("span",{className:"pet-profile-field__value",children:e.age})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Sex"}),r.jsx("span",{className:"pet-profile-field__value",children:e.sex})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Weight"}),r.jsx("span",{className:"pet-profile-field__value",children:e.weight})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Vaccination"}),r.jsx("span",{className:"pet-profile-field__value",children:e.vaccinationRecords})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Social Preference"}),r.jsx("span",{className:"pet-profile-field__value",children:e.socialPreference})]})]})})]}),r.jsxs("div",{className:"pet-profile-card",children:[r.jsxs("div",{className:"pet-profile-card__header",children:[r.jsx("span",{className:"pet-profile-card__icon",children:r.jsx(Fh,{})}),r.jsx("h3",{className:"pet-profile-card__title",children:"Health & Behavior"})]}),r.jsx("div",{className:"pet-profile-card__body",children:r.jsxs("div",{className:"pet-profile-fields",children:[r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Dietary Restrictions"}),r.jsx("span",{className:"pet-profile-field__value",children:e.dietaryRestrictions})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Allergies"}),r.jsx("span",{className:"pet-profile-field__value",children:e.allergies})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Medications"}),r.jsx("span",{className:"pet-profile-field__value",children:e.medications})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Disability"}),r.jsx("span",{className:"pet-profile-field__value",children:e.disability})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Temperament"}),r.jsx("span",{className:"pet-profile-field__value",children:e.temperament})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Triggers"}),r.jsx("span",{className:"pet-profile-field__value",children:e.triggers})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Compatibility"}),r.jsx("span",{className:"pet-profile-field__value",children:e.compatibility})]})]})})]}),r.jsxs("div",{className:"pet-profile-card pet-profile-owner-card",children:[r.jsxs("div",{className:"pet-profile-card__header",children:[r.jsx("span",{className:"pet-profile-card__icon",children:r.jsx(Dh,{})}),r.jsx("h3",{className:"pet-profile-card__title",children:"Owner Information"})]}),r.jsx("div",{className:"pet-profile-card__body",children:r.jsxs("div",{className:"pet-profile-fields",children:[r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Owner Name"}),r.jsx("span",{className:"pet-profile-field__value",children:e.ownerName})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Contact Number"}),r.jsx("span",{className:"pet-profile-field__value",children:e.contactNo})]})]})})]})]}),r.jsxs(ve,{title:r.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"0.5rem"},children:[r.jsx(Nh,{})," Transaction History"]}),children:[r.jsxs("div",{className:"pet-profile-filters",children:[r.jsxs("div",{className:"pet-profile-filter",children:[r.jsx("label",{htmlFor:"profile-txn-service",children:"Service"}),r.jsxs("select",{id:"profile-txn-service",value:o,onChange:l=>i(l.target.value),children:[r.jsx("option",{value:"",children:"All services"}),s.map(l=>r.jsx("option",{value:l,children:l},l))]})]}),r.jsxs("div",{className:"pet-profile-filter",children:[r.jsx("label",{htmlFor:"profile-txn-date",children:"Date"}),r.jsx("input",{id:"profile-txn-date",type:"date",value:a,onChange:l=>n(l.target.value)})]}),r.jsx("button",{className:"pet-profile-clear-btn",onClick:()=>{i(""),n("")},children:"Clear Filters"})]}),x.length===0?r.jsx("p",{className:"pet-profile-empty",children:"No transactions match the selected filters."}):r.jsxs("div",{className:"pet-profile-transactions",children:[r.jsx("div",{className:"pet-profile-timeline-line"}),x.map(l=>r.jsxs("div",{className:"pet-profile-transaction",children:[r.jsxs("div",{className:"pet-profile-transaction__header",children:[r.jsx("p",{className:"pet-profile-transaction__service",children:l.service}),r.jsx("span",{className:"pet-profile-transaction__date",children:l.date})]}),r.jsxs("div",{className:"pet-profile-fields",style:{gridTemplateColumns:"repeat(2, 1fr)",marginBottom:"0.75rem"},children:[r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Staff"}),r.jsx("span",{className:"pet-profile-field__value",children:l.staff})]}),r.jsxs("div",{className:"pet-profile-field",children:[r.jsx("span",{className:"pet-profile-field__label",children:"Amount"}),r.jsxs("span",{className:"pet-profile-field__value",children:["₱",l.amount.toLocaleString()]})]})]}),r.jsxs("div",{className:"pet-profile-badges",children:[r.jsx("span",{className:`pet-profile-badge ${l.paymentStatus==="Paid"?"pet-profile-badge--paid":"pet-profile-badge--pending"}`,children:l.paymentStatus}),l.waiverSigned&&r.jsx("span",{className:"pet-profile-badge pet-profile-badge--waiver",children:"Waiver Signed"})]}),r.jsx("ul",{className:"pet-profile-updates",children:l.updates.map((d,u)=>r.jsxs("li",{children:[r.jsx("strong",{children:d.date})," — ",d.note]},u))})]},l.id))]})]})]}):null},R0=[{key:"pawlor",label:"Pet Grooming"},{key:"pawtel",label:"Pet Hotel"},{key:"daycare",label:"Pet Daycare"},{key:"pawcademy",label:"Pet Training"},{key:"vet",label:"Vet Consultation"},{key:"shop",label:"Pet Essentials"}],Qa={image:"",alt:"New Promotion",heading:"",text:"",btnText:"Learn More",services:[]},Sh=()=>{const[e,t]=ld(),[a,n]=B.useState(!1),[o,i]=B.useState("add"),[s,x]=B.useState(null),[l,d]=B.useState({...Qa}),[u,p]=B.useState(null),f=B.useRef(null),k=v=>{var _;const b=(_=v.target.files)==null?void 0:_[0];if(!b)return;const c=URL.createObjectURL(b);d(A=>({...A,image:c,alt:b.name}))},C=()=>{d(v=>({...v,image:"",alt:""}))},y=()=>{i("add"),x(null),d({...Qa}),n(!0)},w=v=>{i("edit"),x(v),d({...e[v]}),n(!0)},h=()=>{n(!1),d({...Qa})},m=v=>{d(b=>{const c=b.services.includes(v)?b.services.filter(_=>_!==v):[...b.services,v];return{...b,services:c}})},g=()=>{l.heading.trim()===""||l.text.trim()===""||p({type:"save",title:o==="add"?"Add promotion?":"Save changes?",message:o==="add"?"Are you sure you want to add this promotion?":"Are you sure you want to save these changes?",onConfirm:()=>{t(o==="add"?v=>[...v,{...l}]:v=>v.map((b,c)=>c===s?{...l}:b)),n(!1),d({...Qa}),p(null)}})},E=v=>{t(b=>b.filter((c,_)=>_!==v))};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --border: rgba(0, 0, 0, 0.06);
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --shadow-lg: 0 16px 40px rgba(11,60,63,0.15);
          --radius-sm: 12px;
          --radius-md: 16px;
          --radius-lg: 24px;
        }
        .promo-page { display: flex; flex-direction: column; gap: 1.5rem; }
        .promo-page__header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .promo-page__title { font-size: 1.25rem; font-weight: 700; color: var(--teal); margin: 0; }
        .promo-page__add {
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: var(--radius-sm);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
        }
        .promo-page__add:hover { background: var(--teal-light); }
        .promo-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1.5rem; }
        .promo-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: all 0.3s;
        }
        .promo-card:hover { box-shadow: var(--shadow-md); }
        .promo-card__image-wrap { width: 100%; height: 200px; background: linear-gradient(135deg, var(--teal-dark), var(--teal)); overflow: hidden; position: relative; }
        .promo-card__image { width: 100%; height: 100%; object-fit: cover; display: block; }
        .promo-card__body { padding: 1.5rem; flex: 1; display: flex; flex-direction: column; gap: 0.75rem; }
        .promo-card__heading { font-size: 1.15rem; font-weight: 700; color: var(--teal); margin: 0; }
        .promo-card__text { font-size: 0.95rem; color: var(--text-light); line-height: 1.6; }
        .promo-card__btn {
          width: fit-content;
          background: var(--gold);
          color: var(--teal-dark);
          border: none;
          border-radius: 999px;
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
        }
        .promo-card__services { display: flex; flex-wrap: wrap; gap: 0.35rem; margin-top: 0.5rem; }
        .promo-card__tag {
          background: rgba(11,60,63,0.06);
          color: var(--teal);
          font-size: 0.75rem;
          font-weight: 600;
          padding: 0.25rem 0.6rem;
          border-radius: 999px;
        }
        .promo-card__actions { display: flex; gap: 0.5rem; margin-top: auto; padding-top: 1rem; }
        .promo-card__edit, .promo-card__delete {
          flex: 1;
          padding: 0.55rem 1rem;
          border-radius: var(--radius-sm);
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          border: none;
          transition: all 0.2s;
        }
        .promo-card__edit { background: var(--teal); color: var(--white); }
        .promo-card__edit:hover { background: var(--teal-light); }
        .promo-card__delete { background: #ffebee; color: #c62828; }
        .promo-card__delete:hover { background: #c62828; color: var(--white); }
        .promo-form { display: flex; flex-direction: column; gap: 1rem; }
        .promo-form__field { display: flex; flex-direction: column; gap: 0.35rem; }
        .promo-form__label { font-size: 0.85rem; font-weight: 600; color: var(--text-light); }
        .promo-form__input, .promo-form__textarea {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm);
          font-size: 0.95rem;
          color: var(--text);
          font-family: inherit;
          width: 100%;
        }
        .promo-form__textarea { min-height: 100px; resize: vertical; }
        .promo-form__input:focus, .promo-form__textarea:focus { outline: none; border-color: var(--gold); box-shadow: 0 0 0 3px rgba(201,169,110,0.1); }
        .promo-form__file {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .promo-form__file-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.35rem;
          background: var(--teal);
          color: var(--white);
          border: none;
          border-radius: var(--radius-sm);
          padding: 0.55rem 1rem;
          font-size: 0.85rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          transition: all 0.2s;
        }
        .promo-form__file-btn:hover { background: var(--teal-light); }
        .promo-form__file-input { display: none; }
        .promo-form__file-name {
          font-size: 0.85rem;
          color: var(--text-light);
          max-width: 100%;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .promo-form__file-preview {
          width: 100%;
          height: 120px;
          border-radius: var(--radius-sm);
          object-fit: cover;
          border: 1px solid var(--border);
          margin-top: 0.5rem;
        }
        .promo-form__remove-btn {
          background: transparent;
          color: #c62828;
          border: none;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          padding: 0.25rem 0.5rem;
          border-radius: var(--radius-sm);
          transition: all 0.2s;
          font-family: inherit;
        }
        .promo-form__remove-btn:hover { background: #ffebee; }
        .promo-form__services { display: flex; flex-wrap: wrap; gap: 0.5rem; }
        .promo-form__service {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.45rem 0.75rem;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: var(--cream);
          cursor: pointer;
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text);
          transition: all 0.2s;
          user-select: none;
        }
        .promo-form__service--active { background: rgba(201,169,110,0.15); border-color: var(--gold); color: var(--teal); }
        .promo-form__actions { display: flex; gap: 0.75rem; margin-top: 0.5rem; }
        .promo-form__save, .promo-form__cancel {
          flex: 1;
          padding: 0.65rem 1rem;
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          border: none;
          transition: all 0.2s;
        }
        .promo-form__save { background: var(--gold); color: var(--teal-dark); }
        .promo-form__save:hover { background: var(--gold-light); }
        .promo-form__cancel { background: #f0f0f0; color: var(--text); }
        .promo-form__cancel:hover { background: #e0e0e0; }

        .promo-modal {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 2000;
          padding: 1rem;
          animation: fadeIn 0.2s ease-out;
        }
        .promo-modal__card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-lg);
          padding: 2rem;
          max-width: 560px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
        }
        .promo-modal__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin: 0 0 0.5rem;
        }
        .promo-modal__text {
          font-size: 0.95rem;
          color: var(--text-light);
          margin-bottom: 1.5rem;
          line-height: 1.5;
        }
        .promo-modal__actions { display: flex; gap: 0.75rem; justify-content: flex-end; }
        .promo-modal__btn {
          padding: 0.65rem 1.5rem;
          border-radius: var(--radius-sm);
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          font-family: inherit;
          border: none;
          transition: all 0.2s;
        }
        .promo-modal__btn--confirm { background: var(--gold); color: var(--teal-dark); }
        .promo-modal__btn--confirm:hover { background: var(--gold-light); }
        .promo-modal__btn--cancel { background: #f0f0f0; color: var(--text); }
        .promo-modal__btn--cancel:hover { background: #e0e0e0; }
        .promo-modal__close {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: none;
          border: none;
          color: var(--text-light);
          cursor: pointer;
          padding: 0.25rem;
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @media (max-width: 768px) {
          .promo-grid { grid-template-columns: 1fr; }
          .promo-page__header { flex-direction: column; align-items: flex-start; }
          .promo-page__add { width: 100%; justify-content: center; }
          .promo-card__body { padding: 1.25rem; }
          .promo-modal { align-items: flex-end; padding: 0; }
          .promo-modal__card {
            max-width: 100%;
            width: 100%;
            border-radius: var(--radius-md) var(--radius-md) 0 0;
            max-height: 90vh;
            padding: 1.5rem 1rem 1.5rem;
          }
          .promo-modal__title { font-size: 1.15rem; }
          .promo-modal__text { font-size: 0.9rem; }
          .promo-form__input, .promo-form__textarea { padding: 0.85rem 1rem; font-size: 1rem; }
          .promo-form__textarea { min-height: 120px; }
          .promo-form__label { font-size: 0.9rem; }
          .promo-form__actions { flex-direction: column; }
          .promo-form__save, .promo-form__cancel { width: 100%; padding: 0.85rem; }
          .promo-form__file { flex-direction: column; align-items: flex-start; }
          .promo-form__file-btn { width: 100%; justify-content: center; padding: 0.75rem; }
          .promo-form__file-preview { height: 160px; }
          .promo-form__service { padding: 0.55rem 0.85rem; font-size: 0.85rem; }
        }
        @media (max-width: 480px) {
          .promo-page { gap: 1rem; }
          .promo-card__image-wrap { height: 160px; }
          .promo-card__heading { font-size: 1.05rem; }
          .promo-card__text { font-size: 0.9rem; }
          .promo-modal__title { font-size: 1.1rem; }
          .promo-form__service { padding: 0.45rem 0.7rem; font-size: 0.8rem; }
        }
      `}),r.jsxs("div",{className:"promo-page",children:[r.jsxs("div",{className:"promo-page__header",children:[r.jsx("h2",{className:"promo-page__title",children:"Latest Promotions"}),r.jsx("button",{className:"promo-page__add",onClick:y,children:"+ Add promotion"})]}),r.jsx("div",{className:"promo-grid",children:e.map((v,b)=>r.jsxs("div",{className:"promo-card",children:[r.jsx("div",{className:"promo-card__image-wrap",children:r.jsx("img",{className:"promo-card__image",src:v.image,alt:v.alt,onError:c=>{c.target.style.display="none"}})}),r.jsxs("div",{className:"promo-card__body",children:[r.jsx("h3",{className:"promo-card__heading",children:v.heading}),r.jsx("p",{className:"promo-card__text",children:v.text}),r.jsx("button",{type:"button",className:"promo-card__btn",children:v.btnText}),r.jsx("div",{className:"promo-card__services",children:v.services.length>0?v.services.map(c=>{const _=R0.find(A=>A.key===c);return r.jsx("span",{className:"promo-card__tag",children:(_==null?void 0:_.label)||c},c)}):r.jsx("span",{className:"promo-card__tag",children:"All services"})}),r.jsxs("div",{className:"promo-card__actions",children:[r.jsx("button",{type:"button",className:"promo-card__edit",onClick:()=>w(b),children:"Edit"}),r.jsx("button",{type:"button",className:"promo-card__delete",onClick:()=>E(b),children:"Delete"})]})]})]},b))})]}),a&&r.jsx("div",{className:"promo-modal",onClick:h,children:r.jsxs("div",{className:"promo-modal__card",onClick:v=>v.stopPropagation(),children:[r.jsx("button",{className:"promo-modal__close",onClick:h,"aria-label":"Close",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),r.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})}),r.jsx("h3",{className:"promo-modal__title",children:o==="add"?"Add promotion":"Edit promotion"}),r.jsx("p",{className:"promo-modal__text",children:o==="add"?"Create a new promotion with image, content, and service choices.":"Update this promotion with image, content, and service choices."}),r.jsxs("div",{className:"promo-form",children:[r.jsxs("div",{className:"promo-form__field",children:[r.jsx("label",{className:"promo-form__label",children:"Heading"}),r.jsx("input",{className:"promo-form__input",value:l.heading,onChange:v=>d(b=>({...b,heading:v.target.value}))})]}),r.jsxs("div",{className:"promo-form__field",children:[r.jsx("label",{className:"promo-form__label",children:"Description"}),r.jsx("textarea",{className:"promo-form__textarea",value:l.text,onChange:v=>d(b=>({...b,text:v.target.value}))})]}),r.jsxs("div",{className:"promo-form__field",children:[r.jsx("label",{className:"promo-form__label",children:"Button text"}),r.jsx("input",{className:"promo-form__input",value:l.btnText,onChange:v=>d(b=>({...b,btnText:v.target.value}))})]}),r.jsxs("div",{className:"promo-form__field",children:[r.jsx("label",{className:"promo-form__label",children:"Promotion image"}),r.jsxs("div",{className:"promo-form__file",children:[r.jsx("input",{type:"file",accept:"image/*",className:"promo-form__file-input",ref:f,onChange:k}),r.jsxs("button",{type:"button",className:"promo-form__file-btn",onClick:()=>{var v;return(v=f.current)==null?void 0:v.click()},children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}),r.jsx("polyline",{points:"17 8 12 3 7 8"}),r.jsx("line",{x1:"12",y1:"3",x2:"12",y2:"15"})]}),"Upload picture"]}),r.jsx("span",{className:"promo-form__file-name",children:l.alt}),l.image&&r.jsx("button",{type:"button",className:"promo-form__remove-btn",onClick:C,children:"Remove"})]}),l.image&&r.jsx("img",{className:"promo-form__file-preview",src:l.image,alt:"Preview"})]}),r.jsxs("div",{className:"promo-form__field",children:[r.jsx("label",{className:"promo-form__label",children:"Applies to services"}),r.jsx("div",{className:"promo-form__services",children:R0.map(v=>r.jsx("button",{type:"button",className:`promo-form__service ${l.services.includes(v.key)?"promo-form__service--active":""}`,onClick:()=>m(v.key),children:v.label},v.key))})]}),r.jsxs("div",{className:"promo-form__actions",children:[r.jsx("button",{type:"button",className:"promo-form__save",onClick:g,children:o==="add"?"Save":"Update"}),r.jsx("button",{type:"button",className:"promo-form__cancel",onClick:h,children:"Cancel"})]})]})]})}),u&&r.jsx("div",{className:"promo-modal",onClick:()=>p(null),children:r.jsxs("div",{className:"promo-modal__card",onClick:v=>v.stopPropagation(),children:[r.jsx("h3",{className:"promo-modal__title",children:u.title}),r.jsx("p",{className:"promo-modal__text",children:u.message}),r.jsxs("div",{className:"promo-modal__actions",children:[r.jsx("button",{type:"button",className:"promo-modal__btn promo-modal__btn--cancel",onClick:()=>p(null),children:"Cancel"}),r.jsx("button",{type:"button",className:"promo-modal__btn promo-modal__btn--confirm",onClick:u.onConfirm,children:"Confirm"})]})]})})]})},zh=e=>{const t=["#0b3c3f","#c9a96e","#164f52","#d4a843","#2a6b6e","#b08d55"];let a=0;for(let n=0;n<e.length;n++)a=e.charCodeAt(n)+((a<<5)-a);return t[Math.abs(a)%t.length]},Mh=e=>e.split(" ").map(t=>t[0]).join("").slice(0,2).toUpperCase(),Lh=({stars:e})=>r.jsx("div",{className:"feedback-page__stars",children:Array.from({length:5}).map((t,a)=>r.jsx("svg",{className:"feedback-page__star",viewBox:"0 0 24 24",fill:a<e?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",children:r.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})},a))}),Th=()=>{const[e]=dd(),t=e.length,a=t>0?(e.reduce((n,o)=>n+o.stars,0)/t).toFixed(1):"0.0";return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        :root {
          --teal: #0b3c3f;
          --teal-light: #164f52;
          --teal-dark: #061d1e;
          --gold: #c9a96e;
          --gold-light: #d4b87e;
          --cream: #faf8f5;
          --white: #ffffff;
          --text: #333333;
          --text-light: #666666;
          --border: rgba(0, 0, 0, 0.06);
          --shadow-sm: 0 2px 8px rgba(11,60,63,0.08);
          --shadow-md: 0 8px 24px rgba(11,60,63,0.12);
          --radius-sm: 12px;
          --radius-md: 16px;
        }

        .feedback-page { display: flex; flex-direction: column; gap: 1.5rem; }
        .feedback-page__header { margin-bottom: 0.25rem; }
        .feedback-page__title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal);
          margin: 0 0 0.35rem;
        }
        .feedback-page__subtitle {
          font-size: 0.95rem;
          color: var(--text-light);
          margin: 0;
        }

        .feedback-page__stats {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        .feedback-page__stat-value {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--teal);
          margin: 0 0 0.25rem;
        }
        .feedback-page__stat-label {
          font-size: 0.85rem;
          color: var(--text-light);
          font-weight: 500;
        }

        .feedback-page__grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        .feedback-card {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
          transition: all 0.3s;
          position: relative;
        }
        .feedback-card:hover { box-shadow: var(--shadow-md); }
        .feedback-card__quote {
          position: absolute;
          top: 1rem;
          right: 1.25rem;
          font-size: 3rem;
          color: rgba(201,169,110,0.12);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          line-height: 1;
        }
        .feedback-card__header {
          display: flex;
          align-items: center;
          gap: 0.875rem;
        }
        .feedback-card__avatar {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.85rem;
          font-weight: 700;
          color: var(--white);
          flex-shrink: 0;
          letter-spacing: 0.5px;
        }
        .feedback-card__info {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }
        .feedback-card__name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--teal);
        }
        .feedback-page__stars {
          display: flex;
          gap: 3px;
        }
        .feedback-page__star {
          width: 14px;
          height: 14px;
          color: var(--gold);
        }
        .feedback-card__text {
          font-size: 0.95rem;
          color: var(--text-light);
          line-height: 1.65;
          font-style: italic;
          margin: 0;
        }

        @media (max-width: 768px) {
          .feedback-page__grid { grid-template-columns: 1fr; }
        }
      `}),r.jsxs("div",{className:"feedback-page",children:[r.jsxs("div",{className:"feedback-page__header",children:[r.jsx("h2",{className:"feedback-page__title",children:"Customer Feedback"}),r.jsx("p",{className:"feedback-page__subtitle",children:"Read what pawrents are saying about Pawsitive."})]}),r.jsxs("div",{className:"feedback-page__stats",children:[r.jsxs(ve,{children:[r.jsx("div",{className:"feedback-page__stat-value",children:t}),r.jsx("div",{className:"feedback-page__stat-label",children:"Total Feedbacks"})]}),r.jsxs(ve,{children:[r.jsx("div",{className:"feedback-page__stat-value",children:a}),r.jsx("div",{className:"feedback-page__stat-label",children:"Average Rating"})]})]}),r.jsx("div",{className:"feedback-page__grid",children:e.map((n,o)=>r.jsxs("div",{className:"feedback-card",children:[r.jsx("span",{className:"feedback-card__quote",children:'"'}),r.jsxs("div",{className:"feedback-card__header",children:[r.jsx("div",{className:"feedback-card__avatar",style:{backgroundColor:zh(n.name)},children:Mh(n.name)}),r.jsxs("div",{className:"feedback-card__info",children:[r.jsx("span",{className:"feedback-card__name",children:n.name}),r.jsx(Lh,{stars:n.stars})]})]}),r.jsx("p",{className:"feedback-card__text",children:n.text})]},o))})]})]})},Ih=({onSettings:e,userName:t,role:a,onLogout:n,inventory:o,onAddInventoryItem:i,onAdjustInventoryStock:s})=>{const[x]=B.useState(lh),[l,d]=B.useState("Dashboard"),[u,p]=B.useState(vs),[f]=B.useState(Ah),[k,C]=B.useState(null),y=c=>{p(_=>[..._,c])},w=c=>{p(_=>_.filter(A=>A.email!==c))},h=[{label:"Dashboard",onClick:()=>d("Dashboard")},{label:"Inventory",onClick:()=>d("Inventory")},{label:"Accounts",onClick:()=>d("Accounts")},{label:"Pet Profiles",onClick:()=>{C(null),d("Pet Profiles")}},{label:"Promotions",onClick:()=>d("Promotions")},{label:"Feedback",onClick:()=>d("Feedback")}],m=l==="Pet Profile"?"Pet Profiles":l,g=fr.length,E=fr.filter(c=>c.status==="Checked In").length,v=M0.filter(c=>c.status==="Active").length,b=fr.length*1250;return r.jsxs(Xn,{title:l,userName:t,role:a,onLogout:n,onSettings:e,activeNav:m,navItems:h,children:[r.jsx("style",{children:`
        .manager-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .manager-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .manager-staff { margin-top: 1.5rem; }
        .manager-alert { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-sm); margin-bottom: 0.5rem; background: #fff; border: 1px solid var(--border); }
        .manager-alert__icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .manager-alert__text { font-size: 0.9rem; color: var(--text); }
        @media (max-width: 1024px) {
          .manager-metrics { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 768px) {
          .manager-metrics { grid-template-columns: 1fr; }
          .manager-grid { grid-template-columns: 1fr; }
        }
      `}),l==="Dashboard"&&r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"manager-metrics",children:[r.jsx(Ee,{label:"Today's Bookings",value:g,icon:r.jsx("path",{d:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"})}),r.jsx(Ee,{label:"Active Pets",value:E,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})}),r.jsx(Ee,{label:"Staff on Duty",value:v,icon:r.jsx("path",{d:"M15 19.128a9.38 9.38 0 0 0 2.496.463c.5.027.876-.126.97-.32a.91.91 0 0 0 .053-.224M15.19 16.89c-1.03-1.03-2.69-1.03-3.72 0m3.72-7.69c-1.03-1.03-2.69-1.03-3.72 0m3.72 3.69a2.25 2.25 0 1 1-3.72 0M6 12.75l6 6m0-6l-6-6"})}),r.jsx(Ee,{label:"Today's Revenue",value:`₱${b.toLocaleString()}`,icon:r.jsx("path",{d:"M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.171-.879 1.171-2.303 0-3.182C13.536 12.219 12 11 12 11s-1.536 1.219-2.121 1.607c-1.171.879-1.171 2.303 0 3.182.586.439 1.35.439 2.121 0z"})})]}),r.jsxs("div",{className:"manager-grid",children:[r.jsx(ve,{title:"Today's Schedule",children:r.jsx(Wr,{columns:["Time","Service","Pet","Customer","Staff","Status"],data:fr,renderRow:c=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:c.time}),r.jsx("td",{children:c.service}),r.jsx("td",{children:c.pet}),r.jsx("td",{children:c.customer}),r.jsx("td",{children:c.staff}),r.jsx("td",{children:r.jsx(St,{status:c.status})})]})})}),r.jsxs("div",{children:[r.jsx(ve,{title:"Alerts",children:x.map(c=>r.jsxs("div",{className:"manager-alert",children:[r.jsx("div",{className:"manager-alert__icon",style:{background:c.type==="critical"?"#ffebee":c.type==="warning"?"#fff3e0":"#e3f2fd",color:c.type==="critical"?"#c62828":c.type==="warning"?"#ef6c00":"#1565c0"},children:r.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75"})})}),r.jsx("span",{className:"manager-alert__text",children:c.message})]},c.id))}),r.jsx("div",{className:"manager-staff",children:r.jsx(ve,{title:"Staff on Duty",children:r.jsx(Wr,{columns:["Name","Role","Status"],data:M0,renderRow:c=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:c.name}),r.jsx("td",{children:c.role}),r.jsx("td",{children:r.jsx(St,{status:c.status})})]})})})})]})]})]}),l==="Inventory"&&r.jsx(wh,{inventory:o,onAddItem:i,onAdjustStock:s}),l==="Accounts"&&r.jsx(Bh,{accounts:u,onAddAccount:y,onDeleteAccount:w,managerEmail:"manager@gmail.com"}),l==="Pet Profiles"&&r.jsx(jh,{pets:f,onViewPet:c=>{C(c),d("Pet Profile")}}),l==="Pet Profile"&&k&&r.jsx(Ph,{pet:k,onBack:()=>{C(null),d("Pet Profiles")}}),l==="Promotions"&&r.jsx(Sh,{}),l==="Feedback"&&r.jsx(Th,{})]})},Rh={manager:"Manager Settings",frontdesk:"Frontdesk Settings",grommer_attendant:"Groomer & Attendant Settings",bussowner:"Business Owner Settings"},O0={manager:[{key:"account",label:"Account"},{key:"staff",label:"Staff Management"},{key:"notifications",label:"Notifications"}],frontdesk:[{key:"account",label:"Account"},{key:"appointments",label:"Appointments"},{key:"notifications",label:"Notifications"}],grommer_attendant:[{key:"account",label:"Account"},{key:"schedule",label:"My Schedule"},{key:"notifications",label:"Notifications"}],bussowner:[{key:"account",label:"Account"},{key:"business",label:"Business"},{key:"notifications",label:"Notifications"}]},Oh=({role:e,onLogout:t,onBack:a})=>{var k,C,y;const[n,o]=B.useState("account"),[i,s]=B.useState({currentPassword:"",newPassword:"",confirmPassword:""}),[x,l]=B.useState({bookingReminders:!0,promotions:!1,smsUpdates:!0}),d=Rh[e]||"Settings",u=O0[e]||O0.manager,p=w=>{const{name:h,value:m}=w.target;s(g=>({...g,[h]:m}))},f=w=>{if(w.preventDefault(),i.newPassword!==i.confirmPassword){alert("New passwords do not match.");return}alert("Password updated successfully."),s({currentPassword:"",newPassword:"",confirmPassword:""})};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .role-settings {
          min-height: 100vh;
          background: var(--cream, #faf8f5);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text, #333333);
        }
        .role-settings__header {
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          padding: 1.25rem 2rem;
          display: grid;
          grid-template-columns: 1fr auto 1fr;
          align-items: center;
          min-height: 64px;
          box-shadow: var(--shadow-md, 0 8px 24px rgba(11,60,63,0.12));
        }
        .role-settings__title {
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          justify-self: start;
          grid-column: 1;
        }
        .role-settings__title svg {
          color: var(--gold, #c9a96e);
        }
        .role-settings__back {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: var(--white, #ffffff);
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          justify-self: end;
          grid-column: 3;
        }
        .role-settings__back:hover {
          background: rgba(255,255,255,0.2);
        }
        .role-settings__container {
          max-width: 900px;
          margin: 0 auto;
          padding: 2rem;
          display: grid;
          grid-template-columns: 220px 1fr;
          gap: 1.5rem;
          align-items: start;
        }
        .role-settings__sidebar {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08));
          border: 1px solid var(--border, rgba(0,0,0,0.06));
          overflow: hidden;
        }
        .role-settings__tab {
          width: 100%;
          text-align: left;
          padding: 0.85rem 1.25rem;
          border: none;
          background: transparent;
          color: var(--text, #333333);
          font-size: 0.9rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s;
          font-family: inherit;
          border-bottom: 1px solid var(--border, rgba(0,0,0,0.06));
          border-left: 4px solid transparent;
        }
        .role-settings__tab:last-child {
          border-bottom: none;
        }
        .role-settings__tab:hover {
          background: rgba(11,60,63,0.03);
          color: var(--teal, #0b3c3f);
        }
        .role-settings__tab--active {
          background: rgba(201,169,110,0.12);
          color: var(--teal, #0b3c3f);
          font-weight: 700;
          border-left-color: var(--gold, #c9a96e);
        }
        .role-settings__main {
          background: var(--white, #ffffff);
          border-radius: var(--radius-md, 16px);
          box-shadow: var(--shadow-sm, 0 2px 8px rgba(11,60,63,0.08));
          border: 1px solid var(--border, rgba(0,0,0,0.06));
          padding: 2rem;
          min-height: 420px;
        }
        .role-settings__section-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--teal, #0b3c3f);
          margin: 0 0 1.5rem;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid var(--border, rgba(0,0,0,0.06));
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .role-settings__section-title svg {
          color: var(--gold, #c9a96e);
        }
        .role-settings__form {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
          max-width: 500px;
        }
        .role-settings__field {
          display: flex;
          flex-direction: column;
          gap: 0.4rem;
        }
        .role-settings__label {
          font-size: 0.85rem;
          font-weight: 600;
          color: var(--text-light, #666666);
        }
        .role-settings__input {
          padding: 0.65rem 0.9rem;
          border: 1px solid #d0d0d0;
          border-radius: var(--radius-sm, 12px);
          font-size: 0.95rem;
          color: var(--text, #333333);
          font-family: inherit;
          width: 100%;
        }
        .role-settings__input:focus {
          outline: none;
          border-color: var(--gold, #c9a96e);
          box-shadow: 0 0 0 3px rgba(201,169,110,0.1);
        }
        .role-settings__btn {
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          border: none;
          border-radius: var(--radius-sm, 12px);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          width: fit-content;
        }
        .role-settings__btn:hover {
          background: var(--teal-light, #164f52);
        }
        .role-settings__toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.85rem 0;
          border-bottom: 1px solid var(--border, rgba(0,0,0,0.06));
        }
        .role-settings__toggle:last-child {
          border-bottom: none;
        }
        .role-settings__toggle-label {
          font-weight: 600;
          color: var(--text, #333333);
          font-size: 0.95rem;
        }
        .role-settings__toggle-desc {
          font-size: 0.85rem;
          color: var(--text-light, #666666);
        }
        .role-settings__switch {
          width: 44px;
          height: 24px;
          background: #ddd;
          border-radius: 999px;
          position: relative;
          cursor: pointer;
          transition: background 0.3s;
          flex-shrink: 0;
        }
        .role-settings__switch--on {
          background: var(--teal, #0b3c3f);
        }
        .role-settings__switch-thumb {
          width: 20px;
          height: 20px;
          background: var(--white, #ffffff);
          border-radius: 50%;
          position: absolute;
          top: 2px;
          left: 2px;
          transition: transform 0.3s;
          box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }
        .role-settings__switch--on .role-settings__switch-thumb {
          transform: translateX(20px);
        }
        .role-settings__logout {
          background: transparent;
          color: #c62828;
          border: 1.5px solid #c62828;
          border-radius: var(--radius-sm, 12px);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          margin-top: 2rem;
        }
        .role-settings__logout:hover {
          background: #c62828;
          color: var(--white, #ffffff);
        }
        @media (max-width: 768px) {
          .role-settings__container {
            grid-template-columns: 1fr;
            padding: 1rem;
          }
          .role-settings__sidebar {
            display: flex;
            overflow-x: auto;
          }
          .role-settings__tab {
            border-bottom: none;
            border-right: 1px solid var(--border, rgba(0,0,0,0.06));
            white-space: nowrap;
          }
          .role-settings__main {
            padding: 1.25rem;
          }
        }
      `}),r.jsxs("div",{className:"role-settings",children:[r.jsxs("header",{className:"role-settings__header",children:[r.jsxs("h1",{className:"role-settings__title",children:[r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z"})]}),d]}),r.jsx("button",{className:"role-settings__back",onClick:a,children:"Back to Dashboard"})]}),r.jsxs("div",{className:"role-settings__container",children:[r.jsx("aside",{className:"role-settings__sidebar",children:u.map(w=>r.jsx("button",{className:`role-settings__tab ${n===w.key?"role-settings__tab--active":""}`,onClick:()=>o(w.key),children:w.label},w.key))}),r.jsxs("main",{className:"role-settings__main",children:[n==="account"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"role-settings__section-title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),"Change Password"]}),r.jsxs("form",{className:"role-settings__form",onSubmit:f,children:[r.jsxs("div",{className:"role-settings__field",children:[r.jsx("label",{className:"role-settings__label",children:"Current password"}),r.jsx("input",{className:"role-settings__input",type:"password",name:"currentPassword",value:i.currentPassword,onChange:p,placeholder:"Enter current password"})]}),r.jsxs("div",{className:"role-settings__field",children:[r.jsx("label",{className:"role-settings__label",children:"New password"}),r.jsx("input",{className:"role-settings__input",type:"password",name:"newPassword",value:i.newPassword,onChange:p,placeholder:"Enter new password"})]}),r.jsxs("div",{className:"role-settings__field",children:[r.jsx("label",{className:"role-settings__label",children:"Confirm new password"}),r.jsx("input",{className:"role-settings__input",type:"password",name:"confirmPassword",value:i.confirmPassword,onChange:p,placeholder:"Re-enter new password"})]}),r.jsx("button",{type:"submit",className:"role-settings__btn",children:"Update password"})]})]}),(n==="staff"||n==="appointments"||n==="schedule"||n==="business")&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"role-settings__section-title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"})]}),(k=u.find(w=>w.key===n))==null?void 0:k.label]}),r.jsxs("p",{style:{color:"var(--text-light, #666666)",lineHeight:1.6},children:["This section can be expanded with role-specific options for ",d,". For now it serves as a placeholder for the ",(y=(C=u.find(w=>w.key===n))==null?void 0:C.label)==null?void 0:y.toLowerCase()," controls."]})]}),n==="notifications"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"role-settings__section-title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),"Notifications"]}),Object.entries({bookingReminders:{label:"Booking reminders",desc:"Get notified before appointments."},promotions:{label:"Promotions & offers",desc:"Receive deals and pawrent perks."},smsUpdates:{label:"SMS updates",desc:"Get text updates when your pet is ready."}}).map(([w,{label:h,desc:m}])=>r.jsxs("div",{className:"role-settings__toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"role-settings__toggle-label",children:h}),r.jsx("div",{className:"role-settings__toggle-desc",children:m})]}),r.jsx("div",{className:`role-settings__switch ${x[w]?"role-settings__switch--on":""}`,onClick:()=>l(g=>({...g,[w]:!g[w]})),children:r.jsx("div",{className:"role-settings__switch-thumb"})})]},w))]}),r.jsx("button",{className:"role-settings__logout",onClick:t,children:"Logout"})]})]})]})]})};function Uh(){const[e,t]=B.useState(()=>localStorage.getItem("currentView")||"landing"),[a,n]=B.useState(()=>localStorage.getItem("isAuthenticated")==="true"),[o,i]=B.useState(()=>localStorage.getItem("role")||null),[s,x]=B.useState(()=>localStorage.getItem("userName")||""),[l,d]=B.useState("landing"),[u,p]=B.useState(()=>{try{const L=localStorage.getItem("userName")||"",H=L?localStorage.getItem(`pawsitive_pets_${L}`):null;return H?JSON.parse(H):[]}catch{return[]}}),[f,k]=B.useState(null),[C,y]=B.useState(!1),[w,h]=B.useState(!1),[m,g]=B.useState([]),[E,v]=B.useState(new Set),[b,c]=B.useState(()=>{try{const L=localStorage.getItem("pawsitive_inventory");return L?JSON.parse(L):L0}catch{return L0}}),[_,A]=B.useState(()=>{try{const L=localStorage.getItem("pawsitive_bookings");return L?JSON.parse(L):fr}catch{return fr}}),[j,N]=B.useState("pawlor");B.useEffect(()=>{localStorage.setItem("pawsitive_inventory",JSON.stringify(b))},[b]),B.useEffect(()=>{localStorage.setItem("pawsitive_bookings",JSON.stringify(_))},[_]),B.useEffect(()=>{localStorage.setItem("currentView",e)},[e]),B.useEffect(()=>{["landing","login","signup","services","cart","checkout","about","mypet","shop","bookings","pawlor","pawtel","pawcademy","vet","petprofile","settings","manager","frontdesk","grommer_attendant","bussowner","booking"].includes(e)||t("landing")},[]),B.useEffect(()=>{o?localStorage.setItem("role",o):localStorage.removeItem("role")},[o]),B.useEffect(()=>{localStorage.setItem("isAuthenticated",a?"true":"false")},[a]),B.useEffect(()=>{s?localStorage.setItem("userName",s):localStorage.removeItem("userName")},[s]),B.useEffect(()=>{if(!s){p([]);return}try{const L=localStorage.getItem(`pawsitive_pets_${s}`);p(L?JSON.parse(L):[])}catch{p([])}},[s]),B.useEffect(()=>{s&&localStorage.setItem(`pawsitive_pets_${s}`,JSON.stringify(u))},[u,s]);const S=L=>{if(typeof L=="number"||typeof L=="string"){const H=xn.find(Z=>Z.id===L);if(!H)return;g(Z=>Z.find(_e=>_e.id===H.id)?Z.map(_e=>_e.id===H.id?{..._e,quantity:_e.quantity+1}:_e):[...Z,{...H,quantity:1}])}else{const H=L;g(Z=>Z.find(_e=>_e.id===H.id)?Z.map(_e=>_e.id===H.id?{..._e,quantity:_e.quantity+(H.quantity||1)}:_e):[...Z,{...H,quantity:H.quantity||1}])}},O=L=>{g(m.filter(H=>H.id!==L))},U=L=>{v(H=>{const Z=new Set(H);return Z.has(L)?Z.delete(L):Z.add(L),Z})},F=L=>{c(H=>[...H,{...L,id:`inv-${Date.now()}`}])},$=(L,H)=>{c(Z=>Z.map(ue=>ue.id===L?{...ue,stock:Math.max(0,ue.stock+H)}:ue))},W=L=>{A(H=>[L,...H])},D=L=>{N(L),t("booking")},M=[{label:"Pet Grooming",onClick:()=>t("pawlor")},{label:"Pet Hotel",onClick:()=>t("pawtel")},{label:"Pet Daycare",onClick:()=>t("pawtel")},{label:"Pet Training",onClick:()=>t("pawcademy")},{label:"Vet Consultation",onClick:()=>t("vet")},{label:"Pet Essentials",onClick:()=>t("shop")}],I=[{label:"FAQs",onClick:()=>{y(!0),t("about")}},{label:"Location Map",onClick:()=>{h(!0),t("about")}}],P=()=>{d(e),t("login")},Q=L=>{n(!0),i(L.role),x(L.name||"");const Z={manager:"manager",frontdesk:"frontdesk",pet_attendant:"grommer_attendant",pet_groomer:"grommer_attendant",bussowner:"bussowner"}[L.role];t(Z||"landing")},T=()=>{n(!1),i(null),x(""),t("landing")};B.useEffect(()=>{if(e==="about"){const L=setTimeout(()=>{y(!1),h(!1)},600);return()=>clearTimeout(L)}},[e]),B.useEffect(()=>{e==="about"&&(C||w)||window.scrollTo({top:0,behavior:"auto"})},[e]);const Y=B.useMemo(()=>{const L=()=>{d(e),t("login")};return e==="landing"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>window.scrollTo({top:0,behavior:"smooth"}),links:[{label:"Home",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),active:!0},{label:"Services",onClick:()=>t("services"),dropdown:M},{label:"About Us",onClick:()=>t("about"),dropdown:I},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:e==="services"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>{},active:!0,dropdown:M},{label:"About Us",onClick:()=>t("about"),dropdown:I},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:e==="cart"||e==="checkout"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:M},{label:"About Us",onClick:()=>t("about"),dropdown:I},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart"),active:e==="cart"}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:e==="about"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:M},{label:"About Us",onClick:()=>{},active:!0,dropdown:I},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:e==="mypet"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:M},{label:"About Us",onClick:()=>t("about"),dropdown:I},{label:"My Pet",onClick:()=>{},active:!0},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:e==="shop"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:M},{label:"About Us",onClick:()=>t("about"),dropdown:I},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>{},active:!0}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:e==="bookings"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:M},{label:"About Us",onClick:()=>t("about"),dropdown:I},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>{},active:!0},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:e==="pawlor"||e==="pawtel"||e==="pawcademy"||e==="vet"||e==="booking"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:M},{label:"About Us",onClick:()=>t("about"),dropdown:I},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:e==="petprofile"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:M},{label:"About Us",onClick:()=>t("about"),dropdown:I},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:e==="settings"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:M},{label:"About Us",onClick:()=>t("about"),dropdown:I},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:a?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:L},{label:"Sign up",onClick:()=>t("signup")}],pets:u}:null},[e,a,u]),xe=e==="landing"||e==="services"||e==="cart"||e==="checkout"||e==="about"||e==="mypet"||e==="shop"||e==="bookings"||e==="pawlor"||e==="pawtel"||e==="pawcademy"||e==="vet"||e==="petprofile"||e==="booking"||e==="settings"&&!["manager","frontdesk","grommer_attendant","bussowner"].includes(o);return r.jsxs(r.Fragment,{children:[r.jsx(th,{}),xe&&Y&&r.jsx(ah,{...Y,userName:s}),e==="landing"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Sp,{isAuthenticated:a,onGoToServices:()=>t("services"),onRequireSignUp:()=>t("signup")})}),e==="login"&&r.jsx(Wu,{accounts:vs,onSwitchToSignUp:()=>t("signup"),onSwitchToLanding:()=>t("landing"),onLoginSuccess:Q}),e==="signup"&&r.jsx(Yu,{onSwitchToLogin:()=>t("login"),onSwitchToLanding:()=>t("landing")}),e==="services"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(zp,{onSwitchToLanding:()=>t("landing"),onGoToService:L=>t(L),isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),onLogout:T,onBookService:D})}),e==="shop"&&r.jsx(Wp,{cartItems:m,wishlist:E,onAddToCart:S,onRemoveFromCart:O,onToggleWishlist:U,onGoToCart:()=>t("cart")}),e==="cart"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Yp,{onSwitchToLanding:()=>t("landing"),onSwitchToServices:()=>t("services"),onGoToCheckout:()=>t("checkout"),cartItems:m,onRemoveFromCart:O})}),e==="checkout"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Vp,{cartItems:m,userName:s,onBack:()=>t("cart"),onPlaceOrder:()=>{g([])},onContinueShopping:()=>t("shop")})}),e==="about"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx($p,{scrollToFaq:C,scrollToMap:w})}),e==="mypet"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Gp,{pets:u,onAddPet:L=>{const H={...L,id:Date.now().toString(),color:"#0b3c3f"};p([...u,H])},onViewPet:L=>{k(L),t("petprofile")},onBack:()=>t("landing")})}),e==="petprofile"&&f&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Qp,{pet:f,onBack:()=>{k(null),t("mypet")},onDelete:L=>{p(H=>H.filter(Z=>Z.id!==L.id)),k(null)},isAuthenticated:a})}),e==="bookings"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Zp,{bookings:_,onRemoveBooking:L=>A(H=>H.filter(Z=>Z.id!==L))})}),e==="pawlor"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Mp,{onSwitchToServices:()=>t("services"),isAuthenticated:a,onBookGrooming:()=>D("pawlor")})}),e==="booking"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(rh,{serviceType:j,pets:u,existingBookings:_,userName:s,onBack:()=>t(j==="daycare"?"pawtel":j),onBook:W,onAddPet:()=>t("mypet"),onAddToCart:S,onGoToCart:()=>t("cart")})}),e==="pawtel"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Lp,{onSwitchToServices:()=>t("services"),isAuthenticated:a,onBookService:D})}),e==="pawcademy"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Tp,{onSwitchToServices:()=>t("services"),isAuthenticated:a,onBookService:D})}),e==="vet"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Ip,{onSwitchToServices:()=>t("services"),isAuthenticated:a,onBookService:D})}),e==="bussowner"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(dh,{userName:s,role:o,onLogout:T,onSettings:()=>t("settings")})}),e==="frontdesk"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(ph,{userName:s,role:o,onLogout:T,onSettings:()=>t("settings"),inventory:b})}),e==="grommer_attendant"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(yh,{userName:s,role:o,onLogout:T,onSettings:()=>t("settings"),inventory:b})}),e==="manager"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:r.jsx(Ih,{userName:s,role:o,onLogout:T,onSettings:()=>t("settings"),inventory:b,onAddInventoryItem:F,onAdjustInventoryStock:$})}),e==="settings"&&r.jsx(fe,{isAuthenticated:a,onRequireAuth:P,onRequireSignUp:()=>t("signup"),children:["manager","frontdesk","grommer_attendant","bussowner"].includes(o)?r.jsx(Oh,{role:o,onLogout:T,onBack:()=>t(o==="manager"?"manager":o==="frontdesk"?"frontdesk":o==="grommer_attendant"?"grommer_attendant":"bussowner")}):r.jsx(oh,{onLogout:T,onBack:()=>t("landing")})})]})}const Wh="modulepreload",Yh=function(e){return"/"+e},U0={},Vh=function(t,a,n){let o=Promise.resolve();if(a&&a.length>0){document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),x=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));o=Promise.allSettled(a.map(l=>{if(l=Yh(l),l in U0)return;U0[l]=!0;const d=l.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${u}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":Wh,d||(p.as="script"),p.crossOrigin="",p.href=l,x&&p.setAttribute("nonce",x),document.head.appendChild(p),d)return new Promise((f,k)=>{p.addEventListener("load",f),p.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(s){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=s,window.dispatchEvent(x),!x.defaultPrevented)throw s}return o.then(s=>{for(const x of s||[])x.status==="rejected"&&i(x.reason);return t().catch(i)})};function $h(e={}){const{immediate:t=!1,onNeedReload:a,onNeedRefresh:n,onOfflineReady:o,onRegistered:i,onRegisteredSW:s,onRegisterError:x}=e;let l,d;const u=async(f=!0)=>{await d};async function p(){if("serviceWorker"in navigator){if(l=await Vh(async()=>{const{Workbox:f}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:f}},[]).then(({Workbox:f})=>new f("/sw.js",{scope:"/",type:"classic"})).catch(f=>{x==null||x(f)}),!l)return;l.addEventListener("activated",f=>{(f.isUpdate||f.isExternal)&&(a?a():window.location.reload())}),l.addEventListener("installed",f=>{f.isUpdate||o==null||o()}),l.register({immediate:t}).then(f=>{s?s("/sw.js",f):i==null||i(f)}).catch(f=>{x==null||x(f)})}}return d=p(),u}$h({immediate:!0});Do.createRoot(document.getElementById("root")).render(r.jsx(Fd.StrictMode,{children:r.jsx(Uh,{})}));
