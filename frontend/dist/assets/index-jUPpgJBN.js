(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))a(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function a(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();function gc(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var nl={exports:{}},ca={},al={exports:{}},A={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var rn=Symbol.for("react.element"),fc=Symbol.for("react.portal"),xc=Symbol.for("react.fragment"),vc=Symbol.for("react.strict_mode"),_c=Symbol.for("react.profiler"),bc=Symbol.for("react.provider"),yc=Symbol.for("react.context"),wc=Symbol.for("react.forward_ref"),jc=Symbol.for("react.suspense"),kc=Symbol.for("react.memo"),Nc=Symbol.for("react.lazy"),Vo=Symbol.iterator;function Cc(e){return e===null||typeof e!="object"?null:(e=Vo&&e[Vo]||e["@@iterator"],typeof e=="function"?e:null)}var il={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ol=Object.assign,sl={};function gr(e,t,n){this.props=e,this.context=t,this.refs=sl,this.updater=n||il}gr.prototype.isReactComponent={};gr.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};gr.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function ll(){}ll.prototype=gr.prototype;function Qi(e,t,n){this.props=e,this.context=t,this.refs=sl,this.updater=n||il}var Ki=Qi.prototype=new ll;Ki.constructor=Qi;ol(Ki,gr.prototype);Ki.isPureReactComponent=!0;var Ho=Array.isArray,dl=Object.prototype.hasOwnProperty,Xi={current:null},cl={key:!0,ref:!0,__self:!0,__source:!0};function ul(e,t,n){var a,i={},o=null,s=null;if(t!=null)for(a in t.ref!==void 0&&(s=t.ref),t.key!==void 0&&(o=""+t.key),t)dl.call(t,a)&&!cl.hasOwnProperty(a)&&(i[a]=t[a]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var d=Array(l),c=0;c<l;c++)d[c]=arguments[c+2];i.children=d}if(e&&e.defaultProps)for(a in l=e.defaultProps,l)i[a]===void 0&&(i[a]=l[a]);return{$$typeof:rn,type:e,key:o,ref:s,props:i,_owner:Xi.current}}function Sc(e,t){return{$$typeof:rn,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Zi(e){return typeof e=="object"&&e!==null&&e.$$typeof===rn}function zc(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(n){return t[n]})}var qo=/\/+/g;function za(e,t){return typeof e=="object"&&e!==null&&e.key!=null?zc(""+e.key):t.toString(36)}function Sn(e,t,n,a,i){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var s=!1;if(e===null)s=!0;else switch(o){case"string":case"number":s=!0;break;case"object":switch(e.$$typeof){case rn:case fc:s=!0}}if(s)return s=e,i=i(s),e=a===""?"."+za(s,0):a,Ho(i)?(n="",e!=null&&(n=e.replace(qo,"$&/")+"/"),Sn(i,t,n,"",function(c){return c})):i!=null&&(Zi(i)&&(i=Sc(i,n+(!i.key||s&&s.key===i.key?"":(""+i.key).replace(qo,"$&/")+"/")+e)),t.push(i)),1;if(s=0,a=a===""?".":a+":",Ho(e))for(var l=0;l<e.length;l++){o=e[l];var d=a+za(o,l);s+=Sn(o,t,n,d,i)}else if(d=Cc(e),typeof d=="function")for(e=d.call(e),l=0;!(o=e.next()).done;)o=o.value,d=a+za(o,l++),s+=Sn(o,t,n,d,i);else if(o==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return s}function cn(e,t,n){if(e==null)return e;var a=[],i=0;return Sn(e,a,"","",function(o){return t.call(n,o,i++)}),a}function Pc(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n)},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var fe={current:null},zn={transition:null},Lc={ReactCurrentDispatcher:fe,ReactCurrentBatchConfig:zn,ReactCurrentOwner:Xi};function pl(){throw Error("act(...) is not supported in production builds of React.")}A.Children={map:cn,forEach:function(e,t,n){cn(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return cn(e,function(){t++}),t},toArray:function(e){return cn(e,function(t){return t})||[]},only:function(e){if(!Zi(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};A.Component=gr;A.Fragment=xc;A.Profiler=_c;A.PureComponent=Qi;A.StrictMode=vc;A.Suspense=jc;A.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Lc;A.act=pl;A.cloneElement=function(e,t,n){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var a=ol({},e.props),i=e.key,o=e.ref,s=e._owner;if(t!=null){if(t.ref!==void 0&&(o=t.ref,s=Xi.current),t.key!==void 0&&(i=""+t.key),e.type&&e.type.defaultProps)var l=e.type.defaultProps;for(d in t)dl.call(t,d)&&!cl.hasOwnProperty(d)&&(a[d]=t[d]===void 0&&l!==void 0?l[d]:t[d])}var d=arguments.length-2;if(d===1)a.children=n;else if(1<d){l=Array(d);for(var c=0;c<d;c++)l[c]=arguments[c+2];a.children=l}return{$$typeof:rn,type:e.type,key:i,ref:o,props:a,_owner:s}};A.createContext=function(e){return e={$$typeof:yc,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:bc,_context:e},e.Consumer=e};A.createElement=ul;A.createFactory=function(e){var t=ul.bind(null,e);return t.type=e,t};A.createRef=function(){return{current:null}};A.forwardRef=function(e){return{$$typeof:wc,render:e}};A.isValidElement=Zi;A.lazy=function(e){return{$$typeof:Nc,_payload:{_status:-1,_result:e},_init:Pc}};A.memo=function(e,t){return{$$typeof:kc,type:e,compare:t===void 0?null:t}};A.startTransition=function(e){var t=zn.transition;zn.transition={};try{e()}finally{zn.transition=t}};A.unstable_act=pl;A.useCallback=function(e,t){return fe.current.useCallback(e,t)};A.useContext=function(e){return fe.current.useContext(e)};A.useDebugValue=function(){};A.useDeferredValue=function(e){return fe.current.useDeferredValue(e)};A.useEffect=function(e,t){return fe.current.useEffect(e,t)};A.useId=function(){return fe.current.useId()};A.useImperativeHandle=function(e,t,n){return fe.current.useImperativeHandle(e,t,n)};A.useInsertionEffect=function(e,t){return fe.current.useInsertionEffect(e,t)};A.useLayoutEffect=function(e,t){return fe.current.useLayoutEffect(e,t)};A.useMemo=function(e,t){return fe.current.useMemo(e,t)};A.useReducer=function(e,t,n){return fe.current.useReducer(e,t,n)};A.useRef=function(e){return fe.current.useRef(e)};A.useState=function(e){return fe.current.useState(e)};A.useSyncExternalStore=function(e,t,n){return fe.current.useSyncExternalStore(e,t,n)};A.useTransition=function(){return fe.current.useTransition()};A.version="18.3.1";al.exports=A;var w=al.exports;const Ec=gc(w);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mc=w,Tc=Symbol.for("react.element"),Rc=Symbol.for("react.fragment"),Ic=Object.prototype.hasOwnProperty,Fc=Mc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ac={key:!0,ref:!0,__self:!0,__source:!0};function ml(e,t,n){var a,i={},o=null,s=null;n!==void 0&&(o=""+n),t.key!==void 0&&(o=""+t.key),t.ref!==void 0&&(s=t.ref);for(a in t)Ic.call(t,a)&&!Ac.hasOwnProperty(a)&&(i[a]=t[a]);if(e&&e.defaultProps)for(a in t=e.defaultProps,t)i[a]===void 0&&(i[a]=t[a]);return{$$typeof:Tc,type:e,key:o,ref:s,props:i,_owner:Fc.current}}ca.Fragment=Rc;ca.jsx=ml;ca.jsxs=ml;nl.exports=ca;var r=nl.exports,ri={},hl={exports:{}},Se={},gl={exports:{}},fl={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(k,T){var I=k.length;k.push(T);e:for(;0<I;){var K=I-1>>>1,te=k[K];if(0<i(te,T))k[K]=T,k[I]=te,I=K;else break e}}function n(k){return k.length===0?null:k[0]}function a(k){if(k.length===0)return null;var T=k[0],I=k.pop();if(I!==T){k[0]=I;e:for(var K=0,te=k.length,ln=te>>>1;K<ln;){var Ct=2*(K+1)-1,Sa=k[Ct],St=Ct+1,dn=k[St];if(0>i(Sa,I))St<te&&0>i(dn,Sa)?(k[K]=dn,k[St]=I,K=St):(k[K]=Sa,k[Ct]=I,K=Ct);else if(St<te&&0>i(dn,I))k[K]=dn,k[St]=I,K=St;else break e}}return T}function i(k,T){var I=k.sortIndex-T.sortIndex;return I!==0?I:k.id-T.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;e.unstable_now=function(){return o.now()}}else{var s=Date,l=s.now();e.unstable_now=function(){return s.now()-l}}var d=[],c=[],g=1,h=null,m=3,b=!1,_=!1,j=!1,C=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function f(k){for(var T=n(c);T!==null;){if(T.callback===null)a(c);else if(T.startTime<=k)a(c),T.sortIndex=T.expirationTime,t(d,T);else break;T=n(c)}}function y(k){if(j=!1,f(k),!_)if(n(d)!==null)_=!0,R(P);else{var T=n(c);T!==null&&Y(y,T.startTime-k)}}function P(k,T){_=!1,j&&(j=!1,p(z),z=-1),b=!0;var I=m;try{for(f(T),h=n(d);h!==null&&(!(h.expirationTime>T)||k&&!F());){var K=h.callback;if(typeof K=="function"){h.callback=null,m=h.priorityLevel;var te=K(h.expirationTime<=T);T=e.unstable_now(),typeof te=="function"?h.callback=te:h===n(d)&&a(d),f(T)}else a(d);h=n(d)}if(h!==null)var ln=!0;else{var Ct=n(c);Ct!==null&&Y(y,Ct.startTime-T),ln=!1}return ln}finally{h=null,m=I,b=!1}}var x=!1,v=null,z=-1,S=5,L=-1;function F(){return!(e.unstable_now()-L<S)}function ie(){if(v!==null){var k=e.unstable_now();L=k;var T=!0;try{T=v(!0,k)}finally{T?Q():(x=!1,v=null)}}else x=!1}var Q;if(typeof u=="function")Q=function(){u(ie)};else if(typeof MessageChannel<"u"){var Ge=new MessageChannel,E=Ge.port2;Ge.port1.onmessage=ie,Q=function(){E.postMessage(null)}}else Q=function(){C(ie,0)};function R(k){v=k,x||(x=!0,Q())}function Y(k,T){z=C(function(){k(e.unstable_now())},T)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(k){k.callback=null},e.unstable_continueExecution=function(){_||b||(_=!0,R(P))},e.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<k?Math.floor(1e3/k):5},e.unstable_getCurrentPriorityLevel=function(){return m},e.unstable_getFirstCallbackNode=function(){return n(d)},e.unstable_next=function(k){switch(m){case 1:case 2:case 3:var T=3;break;default:T=m}var I=m;m=T;try{return k()}finally{m=I}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(k,T){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var I=m;m=k;try{return T()}finally{m=I}},e.unstable_scheduleCallback=function(k,T,I){var K=e.unstable_now();switch(typeof I=="object"&&I!==null?(I=I.delay,I=typeof I=="number"&&0<I?K+I:K):I=K,k){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=I+te,k={id:g++,callback:T,priorityLevel:k,startTime:I,expirationTime:te,sortIndex:-1},I>K?(k.sortIndex=I,t(c,k),n(d)===null&&k===n(c)&&(j?(p(z),z=-1):j=!0,Y(y,I-K))):(k.sortIndex=te,t(d,k),_||b||(_=!0,R(P))),k},e.unstable_shouldYield=F,e.unstable_wrapCallback=function(k){var T=m;return function(){var I=m;m=T;try{return k.apply(this,arguments)}finally{m=I}}}})(fl);gl.exports=fl;var Bc=gl.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Dc=w,Ce=Bc;function N(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,n=1;n<arguments.length;n++)t+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var xl=new Set,Dr={};function Ut(e,t){sr(e,t),sr(e+"Capture",t)}function sr(e,t){for(Dr[e]=t,e=0;e<t.length;e++)xl.add(t[e])}var tt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ni=Object.prototype.hasOwnProperty,Uc=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,$o={},Go={};function Oc(e){return ni.call(Go,e)?!0:ni.call($o,e)?!1:Uc.test(e)?Go[e]=!0:($o[e]=!0,!1)}function Wc(e,t,n,a){if(n!==null&&n.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return a?!1:n!==null?!n.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Yc(e,t,n,a){if(t===null||typeof t>"u"||Wc(e,t,n,a))return!0;if(a)return!1;if(n!==null)switch(n.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function xe(e,t,n,a,i,o,s){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=a,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=e,this.type=t,this.sanitizeURL=o,this.removeEmptyString=s}var de={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){de[e]=new xe(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];de[t]=new xe(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){de[e]=new xe(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){de[e]=new xe(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){de[e]=new xe(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){de[e]=new xe(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){de[e]=new xe(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){de[e]=new xe(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){de[e]=new xe(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ji=/[\-:]([a-z])/g;function eo(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ji,eo);de[t]=new xe(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ji,eo);de[t]=new xe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ji,eo);de[t]=new xe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){de[e]=new xe(e,1,!1,e.toLowerCase(),null,!1,!1)});de.xlinkHref=new xe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){de[e]=new xe(e,1,!1,e.toLowerCase(),null,!0,!0)});function to(e,t,n,a){var i=de.hasOwnProperty(t)?de[t]:null;(i!==null?i.type!==0:a||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Yc(t,n,i,a)&&(n=null),a||i===null?Oc(t)&&(n===null?e.removeAttribute(t):e.setAttribute(t,""+n)):i.mustUseProperty?e[i.propertyName]=n===null?i.type===3?!1:"":n:(t=i.attributeName,a=i.attributeNamespace,n===null?e.removeAttribute(t):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,a?e.setAttributeNS(a,t,n):e.setAttribute(t,n))))}var it=Dc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,un=Symbol.for("react.element"),Yt=Symbol.for("react.portal"),Vt=Symbol.for("react.fragment"),ro=Symbol.for("react.strict_mode"),ai=Symbol.for("react.profiler"),vl=Symbol.for("react.provider"),_l=Symbol.for("react.context"),no=Symbol.for("react.forward_ref"),ii=Symbol.for("react.suspense"),oi=Symbol.for("react.suspense_list"),ao=Symbol.for("react.memo"),st=Symbol.for("react.lazy"),bl=Symbol.for("react.offscreen"),Qo=Symbol.iterator;function vr(e){return e===null||typeof e!="object"?null:(e=Qo&&e[Qo]||e["@@iterator"],typeof e=="function"?e:null)}var $=Object.assign,Pa;function Cr(e){if(Pa===void 0)try{throw Error()}catch(n){var t=n.stack.trim().match(/\n( *(at )?)/);Pa=t&&t[1]||""}return`
`+Pa+e}var La=!1;function Ea(e,t){if(!e||La)return"";La=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(c){var a=c}Reflect.construct(e,[],t)}else{try{t.call()}catch(c){a=c}e.call(t.prototype)}else{try{throw Error()}catch(c){a=c}e()}}catch(c){if(c&&a&&typeof c.stack=="string"){for(var i=c.stack.split(`
`),o=a.stack.split(`
`),s=i.length-1,l=o.length-1;1<=s&&0<=l&&i[s]!==o[l];)l--;for(;1<=s&&0<=l;s--,l--)if(i[s]!==o[l]){if(s!==1||l!==1)do if(s--,l--,0>l||i[s]!==o[l]){var d=`
`+i[s].replace(" at new "," at ");return e.displayName&&d.includes("<anonymous>")&&(d=d.replace("<anonymous>",e.displayName)),d}while(1<=s&&0<=l);break}}}finally{La=!1,Error.prepareStackTrace=n}return(e=e?e.displayName||e.name:"")?Cr(e):""}function Vc(e){switch(e.tag){case 5:return Cr(e.type);case 16:return Cr("Lazy");case 13:return Cr("Suspense");case 19:return Cr("SuspenseList");case 0:case 2:case 15:return e=Ea(e.type,!1),e;case 11:return e=Ea(e.type.render,!1),e;case 1:return e=Ea(e.type,!0),e;default:return""}}function si(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Vt:return"Fragment";case Yt:return"Portal";case ai:return"Profiler";case ro:return"StrictMode";case ii:return"Suspense";case oi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case _l:return(e.displayName||"Context")+".Consumer";case vl:return(e._context.displayName||"Context")+".Provider";case no:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case ao:return t=e.displayName||null,t!==null?t:si(e.type)||"Memo";case st:t=e._payload,e=e._init;try{return si(e(t))}catch{}}return null}function Hc(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return si(t);case 8:return t===ro?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function yt(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function yl(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function qc(e){var t=yl(e)?"checked":"value",n=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),a=""+e[t];if(!e.hasOwnProperty(t)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(s){a=""+s,o.call(this,s)}}),Object.defineProperty(e,t,{enumerable:n.enumerable}),{getValue:function(){return a},setValue:function(s){a=""+s},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function pn(e){e._valueTracker||(e._valueTracker=qc(e))}function wl(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),a="";return e&&(a=yl(e)?e.checked?"true":"false":e.value),e=a,e!==n?(t.setValue(e),!0):!1}function Dn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function li(e,t){var n=t.checked;return $({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??e._wrapperState.initialChecked})}function Ko(e,t){var n=t.defaultValue==null?"":t.defaultValue,a=t.checked!=null?t.checked:t.defaultChecked;n=yt(t.value!=null?t.value:n),e._wrapperState={initialChecked:a,initialValue:n,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function jl(e,t){t=t.checked,t!=null&&to(e,"checked",t,!1)}function di(e,t){jl(e,t);var n=yt(t.value),a=t.type;if(n!=null)a==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+n):e.value!==""+n&&(e.value=""+n);else if(a==="submit"||a==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?ci(e,t.type,n):t.hasOwnProperty("defaultValue")&&ci(e,t.type,yt(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Xo(e,t,n){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var a=t.type;if(!(a!=="submit"&&a!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,n||t===e.value||(e.value=t),e.defaultValue=t}n=e.name,n!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,n!==""&&(e.name=n)}function ci(e,t,n){(t!=="number"||Dn(e.ownerDocument)!==e)&&(n==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+n&&(e.defaultValue=""+n))}var Sr=Array.isArray;function tr(e,t,n,a){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t["$"+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty("$"+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&a&&(e[n].defaultSelected=!0)}else{for(n=""+yt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,a&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function ui(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(N(91));return $({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Zo(e,t){var n=t.value;if(n==null){if(n=t.children,t=t.defaultValue,n!=null){if(t!=null)throw Error(N(92));if(Sr(n)){if(1<n.length)throw Error(N(93));n=n[0]}t=n}t==null&&(t=""),n=t}e._wrapperState={initialValue:yt(n)}}function kl(e,t){var n=yt(t.value),a=yt(t.defaultValue);n!=null&&(n=""+n,n!==e.value&&(e.value=n),t.defaultValue==null&&e.defaultValue!==n&&(e.defaultValue=n)),a!=null&&(e.defaultValue=""+a)}function Jo(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function Nl(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function pi(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?Nl(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var mn,Cl=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,n,a,i){MSApp.execUnsafeLocalFunction(function(){return e(t,n,a,i)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(mn=mn||document.createElement("div"),mn.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=mn.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Ur(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var Lr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},$c=["Webkit","ms","Moz","O"];Object.keys(Lr).forEach(function(e){$c.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),Lr[t]=Lr[e]})});function Sl(e,t,n){return t==null||typeof t=="boolean"||t===""?"":n||typeof t!="number"||t===0||Lr.hasOwnProperty(e)&&Lr[e]?(""+t).trim():t+"px"}function zl(e,t){e=e.style;for(var n in t)if(t.hasOwnProperty(n)){var a=n.indexOf("--")===0,i=Sl(n,t[n],a);n==="float"&&(n="cssFloat"),a?e.setProperty(n,i):e[n]=i}}var Gc=$({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function mi(e,t){if(t){if(Gc[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(N(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(N(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(N(61))}if(t.style!=null&&typeof t.style!="object")throw Error(N(62))}}function hi(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var gi=null;function io(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var fi=null,rr=null,nr=null;function es(e){if(e=on(e)){if(typeof fi!="function")throw Error(N(280));var t=e.stateNode;t&&(t=ga(t),fi(e.stateNode,e.type,t))}}function Pl(e){rr?nr?nr.push(e):nr=[e]:rr=e}function Ll(){if(rr){var e=rr,t=nr;if(nr=rr=null,es(e),t)for(e=0;e<t.length;e++)es(t[e])}}function El(e,t){return e(t)}function Ml(){}var Ma=!1;function Tl(e,t,n){if(Ma)return e(t,n);Ma=!0;try{return El(e,t,n)}finally{Ma=!1,(rr!==null||nr!==null)&&(Ml(),Ll())}}function Or(e,t){var n=e.stateNode;if(n===null)return null;var a=ga(n);if(a===null)return null;n=a[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(e=e.type,a=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!a;break e;default:e=!1}if(e)return null;if(n&&typeof n!="function")throw Error(N(231,t,typeof n));return n}var xi=!1;if(tt)try{var _r={};Object.defineProperty(_r,"passive",{get:function(){xi=!0}}),window.addEventListener("test",_r,_r),window.removeEventListener("test",_r,_r)}catch{xi=!1}function Qc(e,t,n,a,i,o,s,l,d){var c=Array.prototype.slice.call(arguments,3);try{t.apply(n,c)}catch(g){this.onError(g)}}var Er=!1,Un=null,On=!1,vi=null,Kc={onError:function(e){Er=!0,Un=e}};function Xc(e,t,n,a,i,o,s,l,d){Er=!1,Un=null,Qc.apply(Kc,arguments)}function Zc(e,t,n,a,i,o,s,l,d){if(Xc.apply(this,arguments),Er){if(Er){var c=Un;Er=!1,Un=null}else throw Error(N(198));On||(On=!0,vi=c)}}function Ot(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function Rl(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function ts(e){if(Ot(e)!==e)throw Error(N(188))}function Jc(e){var t=e.alternate;if(!t){if(t=Ot(e),t===null)throw Error(N(188));return t!==e?null:e}for(var n=e,a=t;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return ts(i),e;if(o===a)return ts(i),t;o=o.sibling}throw Error(N(188))}if(n.return!==a.return)n=i,a=o;else{for(var s=!1,l=i.child;l;){if(l===n){s=!0,n=i,a=o;break}if(l===a){s=!0,a=i,n=o;break}l=l.sibling}if(!s){for(l=o.child;l;){if(l===n){s=!0,n=o,a=i;break}if(l===a){s=!0,a=o,n=i;break}l=l.sibling}if(!s)throw Error(N(189))}}if(n.alternate!==a)throw Error(N(190))}if(n.tag!==3)throw Error(N(188));return n.stateNode.current===n?e:t}function Il(e){return e=Jc(e),e!==null?Fl(e):null}function Fl(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Fl(e);if(t!==null)return t;e=e.sibling}return null}var Al=Ce.unstable_scheduleCallback,rs=Ce.unstable_cancelCallback,eu=Ce.unstable_shouldYield,tu=Ce.unstable_requestPaint,X=Ce.unstable_now,ru=Ce.unstable_getCurrentPriorityLevel,oo=Ce.unstable_ImmediatePriority,Bl=Ce.unstable_UserBlockingPriority,Wn=Ce.unstable_NormalPriority,nu=Ce.unstable_LowPriority,Dl=Ce.unstable_IdlePriority,ua=null,qe=null;function au(e){if(qe&&typeof qe.onCommitFiberRoot=="function")try{qe.onCommitFiberRoot(ua,e,void 0,(e.current.flags&128)===128)}catch{}}var De=Math.clz32?Math.clz32:su,iu=Math.log,ou=Math.LN2;function su(e){return e>>>=0,e===0?32:31-(iu(e)/ou|0)|0}var hn=64,gn=4194304;function zr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function Yn(e,t){var n=e.pendingLanes;if(n===0)return 0;var a=0,i=e.suspendedLanes,o=e.pingedLanes,s=n&268435455;if(s!==0){var l=s&~i;l!==0?a=zr(l):(o&=s,o!==0&&(a=zr(o)))}else s=n&~i,s!==0?a=zr(s):o!==0&&(a=zr(o));if(a===0)return 0;if(t!==0&&t!==a&&!(t&i)&&(i=a&-a,o=t&-t,i>=o||i===16&&(o&4194240)!==0))return t;if(a&4&&(a|=n&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=a;0<t;)n=31-De(t),i=1<<n,a|=e[n],t&=~i;return a}function lu(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function du(e,t){for(var n=e.suspendedLanes,a=e.pingedLanes,i=e.expirationTimes,o=e.pendingLanes;0<o;){var s=31-De(o),l=1<<s,d=i[s];d===-1?(!(l&n)||l&a)&&(i[s]=lu(l,t)):d<=t&&(e.expiredLanes|=l),o&=~l}}function _i(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Ul(){var e=hn;return hn<<=1,!(hn&4194240)&&(hn=64),e}function Ta(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function nn(e,t,n){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-De(t),e[t]=n}function cu(e,t){var n=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var a=e.eventTimes;for(e=e.expirationTimes;0<n;){var i=31-De(n),o=1<<i;t[i]=0,a[i]=-1,e[i]=-1,n&=~o}}function so(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var a=31-De(n),i=1<<a;i&t|e[a]&t&&(e[a]|=t),n&=~i}}var D=0;function Ol(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Wl,lo,Yl,Vl,Hl,bi=!1,fn=[],mt=null,ht=null,gt=null,Wr=new Map,Yr=new Map,dt=[],uu="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ns(e,t){switch(e){case"focusin":case"focusout":mt=null;break;case"dragenter":case"dragleave":ht=null;break;case"mouseover":case"mouseout":gt=null;break;case"pointerover":case"pointerout":Wr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Yr.delete(t.pointerId)}}function br(e,t,n,a,i,o){return e===null||e.nativeEvent!==o?(e={blockedOn:t,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[i]},t!==null&&(t=on(t),t!==null&&lo(t)),e):(e.eventSystemFlags|=a,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function pu(e,t,n,a,i){switch(t){case"focusin":return mt=br(mt,e,t,n,a,i),!0;case"dragenter":return ht=br(ht,e,t,n,a,i),!0;case"mouseover":return gt=br(gt,e,t,n,a,i),!0;case"pointerover":var o=i.pointerId;return Wr.set(o,br(Wr.get(o)||null,e,t,n,a,i)),!0;case"gotpointercapture":return o=i.pointerId,Yr.set(o,br(Yr.get(o)||null,e,t,n,a,i)),!0}return!1}function ql(e){var t=Lt(e.target);if(t!==null){var n=Ot(t);if(n!==null){if(t=n.tag,t===13){if(t=Rl(n),t!==null){e.blockedOn=t,Hl(e.priority,function(){Yl(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Pn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=yi(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(n===null){n=e.nativeEvent;var a=new n.constructor(n.type,n);gi=a,n.target.dispatchEvent(a),gi=null}else return t=on(n),t!==null&&lo(t),e.blockedOn=n,!1;t.shift()}return!0}function as(e,t,n){Pn(e)&&n.delete(t)}function mu(){bi=!1,mt!==null&&Pn(mt)&&(mt=null),ht!==null&&Pn(ht)&&(ht=null),gt!==null&&Pn(gt)&&(gt=null),Wr.forEach(as),Yr.forEach(as)}function yr(e,t){e.blockedOn===t&&(e.blockedOn=null,bi||(bi=!0,Ce.unstable_scheduleCallback(Ce.unstable_NormalPriority,mu)))}function Vr(e){function t(i){return yr(i,e)}if(0<fn.length){yr(fn[0],e);for(var n=1;n<fn.length;n++){var a=fn[n];a.blockedOn===e&&(a.blockedOn=null)}}for(mt!==null&&yr(mt,e),ht!==null&&yr(ht,e),gt!==null&&yr(gt,e),Wr.forEach(t),Yr.forEach(t),n=0;n<dt.length;n++)a=dt[n],a.blockedOn===e&&(a.blockedOn=null);for(;0<dt.length&&(n=dt[0],n.blockedOn===null);)ql(n),n.blockedOn===null&&dt.shift()}var ar=it.ReactCurrentBatchConfig,Vn=!0;function hu(e,t,n,a){var i=D,o=ar.transition;ar.transition=null;try{D=1,co(e,t,n,a)}finally{D=i,ar.transition=o}}function gu(e,t,n,a){var i=D,o=ar.transition;ar.transition=null;try{D=4,co(e,t,n,a)}finally{D=i,ar.transition=o}}function co(e,t,n,a){if(Vn){var i=yi(e,t,n,a);if(i===null)Ya(e,t,a,Hn,n),ns(e,a);else if(pu(i,e,t,n,a))a.stopPropagation();else if(ns(e,a),t&4&&-1<uu.indexOf(e)){for(;i!==null;){var o=on(i);if(o!==null&&Wl(o),o=yi(e,t,n,a),o===null&&Ya(e,t,a,Hn,n),o===i)break;i=o}i!==null&&a.stopPropagation()}else Ya(e,t,a,null,n)}}var Hn=null;function yi(e,t,n,a){if(Hn=null,e=io(a),e=Lt(e),e!==null)if(t=Ot(e),t===null)e=null;else if(n=t.tag,n===13){if(e=Rl(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return Hn=e,null}function $l(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ru()){case oo:return 1;case Bl:return 4;case Wn:case nu:return 16;case Dl:return 536870912;default:return 16}default:return 16}}var ut=null,uo=null,Ln=null;function Gl(){if(Ln)return Ln;var e,t=uo,n=t.length,a,i="value"in ut?ut.value:ut.textContent,o=i.length;for(e=0;e<n&&t[e]===i[e];e++);var s=n-e;for(a=1;a<=s&&t[n-a]===i[o-a];a++);return Ln=i.slice(e,1<a?1-a:void 0)}function En(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function xn(){return!0}function is(){return!1}function ze(e){function t(n,a,i,o,s){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=o,this.target=s,this.currentTarget=null;for(var l in e)e.hasOwnProperty(l)&&(n=e[l],this[l]=n?n(o):o[l]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?xn:is,this.isPropagationStopped=is,this}return $(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=xn)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=xn)},persist:function(){},isPersistent:xn}),t}var fr={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},po=ze(fr),an=$({},fr,{view:0,detail:0}),fu=ze(an),Ra,Ia,wr,pa=$({},an,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mo,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==wr&&(wr&&e.type==="mousemove"?(Ra=e.screenX-wr.screenX,Ia=e.screenY-wr.screenY):Ia=Ra=0,wr=e),Ra)},movementY:function(e){return"movementY"in e?e.movementY:Ia}}),os=ze(pa),xu=$({},pa,{dataTransfer:0}),vu=ze(xu),_u=$({},an,{relatedTarget:0}),Fa=ze(_u),bu=$({},fr,{animationName:0,elapsedTime:0,pseudoElement:0}),yu=ze(bu),wu=$({},fr,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ju=ze(wu),ku=$({},fr,{data:0}),ss=ze(ku),Nu={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Cu={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Su={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function zu(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Su[e])?!!t[e]:!1}function mo(){return zu}var Pu=$({},an,{key:function(e){if(e.key){var t=Nu[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=En(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Cu[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mo,charCode:function(e){return e.type==="keypress"?En(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?En(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Lu=ze(Pu),Eu=$({},pa,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ls=ze(Eu),Mu=$({},an,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mo}),Tu=ze(Mu),Ru=$({},fr,{propertyName:0,elapsedTime:0,pseudoElement:0}),Iu=ze(Ru),Fu=$({},pa,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Au=ze(Fu),Bu=[9,13,27,32],ho=tt&&"CompositionEvent"in window,Mr=null;tt&&"documentMode"in document&&(Mr=document.documentMode);var Du=tt&&"TextEvent"in window&&!Mr,Ql=tt&&(!ho||Mr&&8<Mr&&11>=Mr),ds=" ",cs=!1;function Kl(e,t){switch(e){case"keyup":return Bu.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xl(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ht=!1;function Uu(e,t){switch(e){case"compositionend":return Xl(t);case"keypress":return t.which!==32?null:(cs=!0,ds);case"textInput":return e=t.data,e===ds&&cs?null:e;default:return null}}function Ou(e,t){if(Ht)return e==="compositionend"||!ho&&Kl(e,t)?(e=Gl(),Ln=uo=ut=null,Ht=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return Ql&&t.locale!=="ko"?null:t.data;default:return null}}var Wu={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function us(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Wu[e.type]:t==="textarea"}function Zl(e,t,n,a){Pl(a),t=qn(t,"onChange"),0<t.length&&(n=new po("onChange","change",null,n,a),e.push({event:n,listeners:t}))}var Tr=null,Hr=null;function Yu(e){dd(e,0)}function ma(e){var t=Gt(e);if(wl(t))return e}function Vu(e,t){if(e==="change")return t}var Jl=!1;if(tt){var Aa;if(tt){var Ba="oninput"in document;if(!Ba){var ps=document.createElement("div");ps.setAttribute("oninput","return;"),Ba=typeof ps.oninput=="function"}Aa=Ba}else Aa=!1;Jl=Aa&&(!document.documentMode||9<document.documentMode)}function ms(){Tr&&(Tr.detachEvent("onpropertychange",ed),Hr=Tr=null)}function ed(e){if(e.propertyName==="value"&&ma(Hr)){var t=[];Zl(t,Hr,e,io(e)),Tl(Yu,t)}}function Hu(e,t,n){e==="focusin"?(ms(),Tr=t,Hr=n,Tr.attachEvent("onpropertychange",ed)):e==="focusout"&&ms()}function qu(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ma(Hr)}function $u(e,t){if(e==="click")return ma(t)}function Gu(e,t){if(e==="input"||e==="change")return ma(t)}function Qu(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var We=typeof Object.is=="function"?Object.is:Qu;function qr(e,t){if(We(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var n=Object.keys(e),a=Object.keys(t);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!ni.call(t,i)||!We(e[i],t[i]))return!1}return!0}function hs(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function gs(e,t){var n=hs(e);e=0;for(var a;n;){if(n.nodeType===3){if(a=e+n.textContent.length,e<=t&&a>=t)return{node:n,offset:t-e};e=a}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=hs(n)}}function td(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?td(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function rd(){for(var e=window,t=Dn();t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href=="string"}catch{n=!1}if(n)e=t.contentWindow;else break;t=Dn(e.document)}return t}function go(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Ku(e){var t=rd(),n=e.focusedElem,a=e.selectionRange;if(t!==n&&n&&n.ownerDocument&&td(n.ownerDocument.documentElement,n)){if(a!==null&&go(n)){if(t=a.start,e=a.end,e===void 0&&(e=t),"selectionStart"in n)n.selectionStart=t,n.selectionEnd=Math.min(e,n.value.length);else if(e=(t=n.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var i=n.textContent.length,o=Math.min(a.start,i);a=a.end===void 0?o:Math.min(a.end,i),!e.extend&&o>a&&(i=a,a=o,o=i),i=gs(n,o);var s=gs(n,a);i&&s&&(e.rangeCount!==1||e.anchorNode!==i.node||e.anchorOffset!==i.offset||e.focusNode!==s.node||e.focusOffset!==s.offset)&&(t=t.createRange(),t.setStart(i.node,i.offset),e.removeAllRanges(),o>a?(e.addRange(t),e.extend(s.node,s.offset)):(t.setEnd(s.node,s.offset),e.addRange(t)))}}for(t=[],e=n;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<t.length;n++)e=t[n],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Xu=tt&&"documentMode"in document&&11>=document.documentMode,qt=null,wi=null,Rr=null,ji=!1;function fs(e,t,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ji||qt==null||qt!==Dn(a)||(a=qt,"selectionStart"in a&&go(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Rr&&qr(Rr,a)||(Rr=a,a=qn(wi,"onSelect"),0<a.length&&(t=new po("onSelect","select",null,t,n),e.push({event:t,listeners:a}),t.target=qt)))}function vn(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n["Webkit"+e]="webkit"+t,n["Moz"+e]="moz"+t,n}var $t={animationend:vn("Animation","AnimationEnd"),animationiteration:vn("Animation","AnimationIteration"),animationstart:vn("Animation","AnimationStart"),transitionend:vn("Transition","TransitionEnd")},Da={},nd={};tt&&(nd=document.createElement("div").style,"AnimationEvent"in window||(delete $t.animationend.animation,delete $t.animationiteration.animation,delete $t.animationstart.animation),"TransitionEvent"in window||delete $t.transitionend.transition);function ha(e){if(Da[e])return Da[e];if(!$t[e])return e;var t=$t[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in nd)return Da[e]=t[n];return e}var ad=ha("animationend"),id=ha("animationiteration"),od=ha("animationstart"),sd=ha("transitionend"),ld=new Map,xs="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function jt(e,t){ld.set(e,t),Ut(t,[e])}for(var Ua=0;Ua<xs.length;Ua++){var Oa=xs[Ua],Zu=Oa.toLowerCase(),Ju=Oa[0].toUpperCase()+Oa.slice(1);jt(Zu,"on"+Ju)}jt(ad,"onAnimationEnd");jt(id,"onAnimationIteration");jt(od,"onAnimationStart");jt("dblclick","onDoubleClick");jt("focusin","onFocus");jt("focusout","onBlur");jt(sd,"onTransitionEnd");sr("onMouseEnter",["mouseout","mouseover"]);sr("onMouseLeave",["mouseout","mouseover"]);sr("onPointerEnter",["pointerout","pointerover"]);sr("onPointerLeave",["pointerout","pointerover"]);Ut("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ut("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ut("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ut("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ut("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ut("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Pr="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ep=new Set("cancel close invalid load scroll toggle".split(" ").concat(Pr));function vs(e,t,n){var a=e.type||"unknown-event";e.currentTarget=n,Zc(a,t,void 0,e),e.currentTarget=null}function dd(e,t){t=(t&4)!==0;for(var n=0;n<e.length;n++){var a=e[n],i=a.event;a=a.listeners;e:{var o=void 0;if(t)for(var s=a.length-1;0<=s;s--){var l=a[s],d=l.instance,c=l.currentTarget;if(l=l.listener,d!==o&&i.isPropagationStopped())break e;vs(i,l,c),o=d}else for(s=0;s<a.length;s++){if(l=a[s],d=l.instance,c=l.currentTarget,l=l.listener,d!==o&&i.isPropagationStopped())break e;vs(i,l,c),o=d}}}if(On)throw e=vi,On=!1,vi=null,e}function O(e,t){var n=t[zi];n===void 0&&(n=t[zi]=new Set);var a=e+"__bubble";n.has(a)||(cd(t,e,2,!1),n.add(a))}function Wa(e,t,n){var a=0;t&&(a|=4),cd(n,e,a,t)}var _n="_reactListening"+Math.random().toString(36).slice(2);function $r(e){if(!e[_n]){e[_n]=!0,xl.forEach(function(n){n!=="selectionchange"&&(ep.has(n)||Wa(n,!1,e),Wa(n,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[_n]||(t[_n]=!0,Wa("selectionchange",!1,t))}}function cd(e,t,n,a){switch($l(t)){case 1:var i=hu;break;case 4:i=gu;break;default:i=co}n=i.bind(null,t,n,e),i=void 0,!xi||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(i=!0),a?i!==void 0?e.addEventListener(t,n,{capture:!0,passive:i}):e.addEventListener(t,n,!0):i!==void 0?e.addEventListener(t,n,{passive:i}):e.addEventListener(t,n,!1)}function Ya(e,t,n,a,i){var o=a;if(!(t&1)&&!(t&2)&&a!==null)e:for(;;){if(a===null)return;var s=a.tag;if(s===3||s===4){var l=a.stateNode.containerInfo;if(l===i||l.nodeType===8&&l.parentNode===i)break;if(s===4)for(s=a.return;s!==null;){var d=s.tag;if((d===3||d===4)&&(d=s.stateNode.containerInfo,d===i||d.nodeType===8&&d.parentNode===i))return;s=s.return}for(;l!==null;){if(s=Lt(l),s===null)return;if(d=s.tag,d===5||d===6){a=o=s;continue e}l=l.parentNode}}a=a.return}Tl(function(){var c=o,g=io(n),h=[];e:{var m=ld.get(e);if(m!==void 0){var b=po,_=e;switch(e){case"keypress":if(En(n)===0)break e;case"keydown":case"keyup":b=Lu;break;case"focusin":_="focus",b=Fa;break;case"focusout":_="blur",b=Fa;break;case"beforeblur":case"afterblur":b=Fa;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":b=os;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":b=vu;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":b=Tu;break;case ad:case id:case od:b=yu;break;case sd:b=Iu;break;case"scroll":b=fu;break;case"wheel":b=Au;break;case"copy":case"cut":case"paste":b=ju;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":b=ls}var j=(t&4)!==0,C=!j&&e==="scroll",p=j?m!==null?m+"Capture":null:m;j=[];for(var u=c,f;u!==null;){f=u;var y=f.stateNode;if(f.tag===5&&y!==null&&(f=y,p!==null&&(y=Or(u,p),y!=null&&j.push(Gr(u,y,f)))),C)break;u=u.return}0<j.length&&(m=new b(m,_,null,n,g),h.push({event:m,listeners:j}))}}if(!(t&7)){e:{if(m=e==="mouseover"||e==="pointerover",b=e==="mouseout"||e==="pointerout",m&&n!==gi&&(_=n.relatedTarget||n.fromElement)&&(Lt(_)||_[rt]))break e;if((b||m)&&(m=g.window===g?g:(m=g.ownerDocument)?m.defaultView||m.parentWindow:window,b?(_=n.relatedTarget||n.toElement,b=c,_=_?Lt(_):null,_!==null&&(C=Ot(_),_!==C||_.tag!==5&&_.tag!==6)&&(_=null)):(b=null,_=c),b!==_)){if(j=os,y="onMouseLeave",p="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(j=ls,y="onPointerLeave",p="onPointerEnter",u="pointer"),C=b==null?m:Gt(b),f=_==null?m:Gt(_),m=new j(y,u+"leave",b,n,g),m.target=C,m.relatedTarget=f,y=null,Lt(g)===c&&(j=new j(p,u+"enter",_,n,g),j.target=f,j.relatedTarget=C,y=j),C=y,b&&_)t:{for(j=b,p=_,u=0,f=j;f;f=Wt(f))u++;for(f=0,y=p;y;y=Wt(y))f++;for(;0<u-f;)j=Wt(j),u--;for(;0<f-u;)p=Wt(p),f--;for(;u--;){if(j===p||p!==null&&j===p.alternate)break t;j=Wt(j),p=Wt(p)}j=null}else j=null;b!==null&&_s(h,m,b,j,!1),_!==null&&C!==null&&_s(h,C,_,j,!0)}}e:{if(m=c?Gt(c):window,b=m.nodeName&&m.nodeName.toLowerCase(),b==="select"||b==="input"&&m.type==="file")var P=Vu;else if(us(m))if(Jl)P=Gu;else{P=qu;var x=Hu}else(b=m.nodeName)&&b.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(P=$u);if(P&&(P=P(e,c))){Zl(h,P,n,g);break e}x&&x(e,m,c),e==="focusout"&&(x=m._wrapperState)&&x.controlled&&m.type==="number"&&ci(m,"number",m.value)}switch(x=c?Gt(c):window,e){case"focusin":(us(x)||x.contentEditable==="true")&&(qt=x,wi=c,Rr=null);break;case"focusout":Rr=wi=qt=null;break;case"mousedown":ji=!0;break;case"contextmenu":case"mouseup":case"dragend":ji=!1,fs(h,n,g);break;case"selectionchange":if(Xu)break;case"keydown":case"keyup":fs(h,n,g)}var v;if(ho)e:{switch(e){case"compositionstart":var z="onCompositionStart";break e;case"compositionend":z="onCompositionEnd";break e;case"compositionupdate":z="onCompositionUpdate";break e}z=void 0}else Ht?Kl(e,n)&&(z="onCompositionEnd"):e==="keydown"&&n.keyCode===229&&(z="onCompositionStart");z&&(Ql&&n.locale!=="ko"&&(Ht||z!=="onCompositionStart"?z==="onCompositionEnd"&&Ht&&(v=Gl()):(ut=g,uo="value"in ut?ut.value:ut.textContent,Ht=!0)),x=qn(c,z),0<x.length&&(z=new ss(z,e,null,n,g),h.push({event:z,listeners:x}),v?z.data=v:(v=Xl(n),v!==null&&(z.data=v)))),(v=Du?Uu(e,n):Ou(e,n))&&(c=qn(c,"onBeforeInput"),0<c.length&&(g=new ss("onBeforeInput","beforeinput",null,n,g),h.push({event:g,listeners:c}),g.data=v))}dd(h,t)})}function Gr(e,t,n){return{instance:e,listener:t,currentTarget:n}}function qn(e,t){for(var n=t+"Capture",a=[];e!==null;){var i=e,o=i.stateNode;i.tag===5&&o!==null&&(i=o,o=Or(e,n),o!=null&&a.unshift(Gr(e,o,i)),o=Or(e,t),o!=null&&a.push(Gr(e,o,i))),e=e.return}return a}function Wt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function _s(e,t,n,a,i){for(var o=t._reactName,s=[];n!==null&&n!==a;){var l=n,d=l.alternate,c=l.stateNode;if(d!==null&&d===a)break;l.tag===5&&c!==null&&(l=c,i?(d=Or(n,o),d!=null&&s.unshift(Gr(n,d,l))):i||(d=Or(n,o),d!=null&&s.push(Gr(n,d,l)))),n=n.return}s.length!==0&&e.push({event:t,listeners:s})}var tp=/\r\n?/g,rp=/\u0000|\uFFFD/g;function bs(e){return(typeof e=="string"?e:""+e).replace(tp,`
`).replace(rp,"")}function bn(e,t,n){if(t=bs(t),bs(e)!==t&&n)throw Error(N(425))}function $n(){}var ki=null,Ni=null;function Ci(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Si=typeof setTimeout=="function"?setTimeout:void 0,np=typeof clearTimeout=="function"?clearTimeout:void 0,ys=typeof Promise=="function"?Promise:void 0,ap=typeof queueMicrotask=="function"?queueMicrotask:typeof ys<"u"?function(e){return ys.resolve(null).then(e).catch(ip)}:Si;function ip(e){setTimeout(function(){throw e})}function Va(e,t){var n=t,a=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(a===0){e.removeChild(i),Vr(t);return}a--}else n!=="$"&&n!=="$?"&&n!=="$!"||a++;n=i}while(n);Vr(t)}function ft(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function ws(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="$"||n==="$!"||n==="$?"){if(t===0)return e;t--}else n==="/$"&&t++}e=e.previousSibling}return null}var xr=Math.random().toString(36).slice(2),He="__reactFiber$"+xr,Qr="__reactProps$"+xr,rt="__reactContainer$"+xr,zi="__reactEvents$"+xr,op="__reactListeners$"+xr,sp="__reactHandles$"+xr;function Lt(e){var t=e[He];if(t)return t;for(var n=e.parentNode;n;){if(t=n[rt]||n[He]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=ws(e);e!==null;){if(n=e[He])return n;e=ws(e)}return t}e=n,n=e.parentNode}return null}function on(e){return e=e[He]||e[rt],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Gt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(N(33))}function ga(e){return e[Qr]||null}var Pi=[],Qt=-1;function kt(e){return{current:e}}function W(e){0>Qt||(e.current=Pi[Qt],Pi[Qt]=null,Qt--)}function U(e,t){Qt++,Pi[Qt]=e.current,e.current=t}var wt={},me=kt(wt),be=kt(!1),It=wt;function lr(e,t){var n=e.type.contextTypes;if(!n)return wt;var a=e.stateNode;if(a&&a.__reactInternalMemoizedUnmaskedChildContext===t)return a.__reactInternalMemoizedMaskedChildContext;var i={},o;for(o in n)i[o]=t[o];return a&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=i),i}function ye(e){return e=e.childContextTypes,e!=null}function Gn(){W(be),W(me)}function js(e,t,n){if(me.current!==wt)throw Error(N(168));U(me,t),U(be,n)}function ud(e,t,n){var a=e.stateNode;if(t=t.childContextTypes,typeof a.getChildContext!="function")return n;a=a.getChildContext();for(var i in a)if(!(i in t))throw Error(N(108,Hc(e)||"Unknown",i));return $({},n,a)}function Qn(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||wt,It=me.current,U(me,e),U(be,be.current),!0}function ks(e,t,n){var a=e.stateNode;if(!a)throw Error(N(169));n?(e=ud(e,t,It),a.__reactInternalMemoizedMergedChildContext=e,W(be),W(me),U(me,e)):W(be),U(be,n)}var Ke=null,fa=!1,Ha=!1;function pd(e){Ke===null?Ke=[e]:Ke.push(e)}function lp(e){fa=!0,pd(e)}function Nt(){if(!Ha&&Ke!==null){Ha=!0;var e=0,t=D;try{var n=Ke;for(D=1;e<n.length;e++){var a=n[e];do a=a(!0);while(a!==null)}Ke=null,fa=!1}catch(i){throw Ke!==null&&(Ke=Ke.slice(e+1)),Al(oo,Nt),i}finally{D=t,Ha=!1}}return null}var Kt=[],Xt=0,Kn=null,Xn=0,Pe=[],Le=0,Ft=null,Xe=1,Ze="";function zt(e,t){Kt[Xt++]=Xn,Kt[Xt++]=Kn,Kn=e,Xn=t}function md(e,t,n){Pe[Le++]=Xe,Pe[Le++]=Ze,Pe[Le++]=Ft,Ft=e;var a=Xe;e=Ze;var i=32-De(a)-1;a&=~(1<<i),n+=1;var o=32-De(t)+i;if(30<o){var s=i-i%5;o=(a&(1<<s)-1).toString(32),a>>=s,i-=s,Xe=1<<32-De(t)+i|n<<i|a,Ze=o+e}else Xe=1<<o|n<<i|a,Ze=e}function fo(e){e.return!==null&&(zt(e,1),md(e,1,0))}function xo(e){for(;e===Kn;)Kn=Kt[--Xt],Kt[Xt]=null,Xn=Kt[--Xt],Kt[Xt]=null;for(;e===Ft;)Ft=Pe[--Le],Pe[Le]=null,Ze=Pe[--Le],Pe[Le]=null,Xe=Pe[--Le],Pe[Le]=null}var Ne=null,ke=null,V=!1,Be=null;function hd(e,t){var n=Ee(5,null,null,0);n.elementType="DELETED",n.stateNode=t,n.return=e,t=e.deletions,t===null?(e.deletions=[n],e.flags|=16):t.push(n)}function Ns(e,t){switch(e.tag){case 5:var n=e.type;return t=t.nodeType!==1||n.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Ne=e,ke=ft(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Ne=e,ke=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(n=Ft!==null?{id:Xe,overflow:Ze}:null,e.memoizedState={dehydrated:t,treeContext:n,retryLane:1073741824},n=Ee(18,null,null,0),n.stateNode=t,n.return=e,e.child=n,Ne=e,ke=null,!0):!1;default:return!1}}function Li(e){return(e.mode&1)!==0&&(e.flags&128)===0}function Ei(e){if(V){var t=ke;if(t){var n=t;if(!Ns(e,t)){if(Li(e))throw Error(N(418));t=ft(n.nextSibling);var a=Ne;t&&Ns(e,t)?hd(a,n):(e.flags=e.flags&-4097|2,V=!1,Ne=e)}}else{if(Li(e))throw Error(N(418));e.flags=e.flags&-4097|2,V=!1,Ne=e}}}function Cs(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Ne=e}function yn(e){if(e!==Ne)return!1;if(!V)return Cs(e),V=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!Ci(e.type,e.memoizedProps)),t&&(t=ke)){if(Li(e))throw gd(),Error(N(418));for(;t;)hd(e,t),t=ft(t.nextSibling)}if(Cs(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(N(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var n=e.data;if(n==="/$"){if(t===0){ke=ft(e.nextSibling);break e}t--}else n!=="$"&&n!=="$!"&&n!=="$?"||t++}e=e.nextSibling}ke=null}}else ke=Ne?ft(e.stateNode.nextSibling):null;return!0}function gd(){for(var e=ke;e;)e=ft(e.nextSibling)}function dr(){ke=Ne=null,V=!1}function vo(e){Be===null?Be=[e]:Be.push(e)}var dp=it.ReactCurrentBatchConfig;function jr(e,t,n){if(e=n.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(N(309));var a=n.stateNode}if(!a)throw Error(N(147,e));var i=a,o=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===o?t.ref:(t=function(s){var l=i.refs;s===null?delete l[o]:l[o]=s},t._stringRef=o,t)}if(typeof e!="string")throw Error(N(284));if(!n._owner)throw Error(N(290,e))}return e}function wn(e,t){throw e=Object.prototype.toString.call(t),Error(N(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function Ss(e){var t=e._init;return t(e._payload)}function fd(e){function t(p,u){if(e){var f=p.deletions;f===null?(p.deletions=[u],p.flags|=16):f.push(u)}}function n(p,u){if(!e)return null;for(;u!==null;)t(p,u),u=u.sibling;return null}function a(p,u){for(p=new Map;u!==null;)u.key!==null?p.set(u.key,u):p.set(u.index,u),u=u.sibling;return p}function i(p,u){return p=bt(p,u),p.index=0,p.sibling=null,p}function o(p,u,f){return p.index=f,e?(f=p.alternate,f!==null?(f=f.index,f<u?(p.flags|=2,u):f):(p.flags|=2,u)):(p.flags|=1048576,u)}function s(p){return e&&p.alternate===null&&(p.flags|=2),p}function l(p,u,f,y){return u===null||u.tag!==6?(u=Za(f,p.mode,y),u.return=p,u):(u=i(u,f),u.return=p,u)}function d(p,u,f,y){var P=f.type;return P===Vt?g(p,u,f.props.children,y,f.key):u!==null&&(u.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===st&&Ss(P)===u.type)?(y=i(u,f.props),y.ref=jr(p,u,f),y.return=p,y):(y=Bn(f.type,f.key,f.props,null,p.mode,y),y.ref=jr(p,u,f),y.return=p,y)}function c(p,u,f,y){return u===null||u.tag!==4||u.stateNode.containerInfo!==f.containerInfo||u.stateNode.implementation!==f.implementation?(u=Ja(f,p.mode,y),u.return=p,u):(u=i(u,f.children||[]),u.return=p,u)}function g(p,u,f,y,P){return u===null||u.tag!==7?(u=Rt(f,p.mode,y,P),u.return=p,u):(u=i(u,f),u.return=p,u)}function h(p,u,f){if(typeof u=="string"&&u!==""||typeof u=="number")return u=Za(""+u,p.mode,f),u.return=p,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case un:return f=Bn(u.type,u.key,u.props,null,p.mode,f),f.ref=jr(p,null,u),f.return=p,f;case Yt:return u=Ja(u,p.mode,f),u.return=p,u;case st:var y=u._init;return h(p,y(u._payload),f)}if(Sr(u)||vr(u))return u=Rt(u,p.mode,f,null),u.return=p,u;wn(p,u)}return null}function m(p,u,f,y){var P=u!==null?u.key:null;if(typeof f=="string"&&f!==""||typeof f=="number")return P!==null?null:l(p,u,""+f,y);if(typeof f=="object"&&f!==null){switch(f.$$typeof){case un:return f.key===P?d(p,u,f,y):null;case Yt:return f.key===P?c(p,u,f,y):null;case st:return P=f._init,m(p,u,P(f._payload),y)}if(Sr(f)||vr(f))return P!==null?null:g(p,u,f,y,null);wn(p,f)}return null}function b(p,u,f,y,P){if(typeof y=="string"&&y!==""||typeof y=="number")return p=p.get(f)||null,l(u,p,""+y,P);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case un:return p=p.get(y.key===null?f:y.key)||null,d(u,p,y,P);case Yt:return p=p.get(y.key===null?f:y.key)||null,c(u,p,y,P);case st:var x=y._init;return b(p,u,f,x(y._payload),P)}if(Sr(y)||vr(y))return p=p.get(f)||null,g(u,p,y,P,null);wn(u,y)}return null}function _(p,u,f,y){for(var P=null,x=null,v=u,z=u=0,S=null;v!==null&&z<f.length;z++){v.index>z?(S=v,v=null):S=v.sibling;var L=m(p,v,f[z],y);if(L===null){v===null&&(v=S);break}e&&v&&L.alternate===null&&t(p,v),u=o(L,u,z),x===null?P=L:x.sibling=L,x=L,v=S}if(z===f.length)return n(p,v),V&&zt(p,z),P;if(v===null){for(;z<f.length;z++)v=h(p,f[z],y),v!==null&&(u=o(v,u,z),x===null?P=v:x.sibling=v,x=v);return V&&zt(p,z),P}for(v=a(p,v);z<f.length;z++)S=b(v,p,z,f[z],y),S!==null&&(e&&S.alternate!==null&&v.delete(S.key===null?z:S.key),u=o(S,u,z),x===null?P=S:x.sibling=S,x=S);return e&&v.forEach(function(F){return t(p,F)}),V&&zt(p,z),P}function j(p,u,f,y){var P=vr(f);if(typeof P!="function")throw Error(N(150));if(f=P.call(f),f==null)throw Error(N(151));for(var x=P=null,v=u,z=u=0,S=null,L=f.next();v!==null&&!L.done;z++,L=f.next()){v.index>z?(S=v,v=null):S=v.sibling;var F=m(p,v,L.value,y);if(F===null){v===null&&(v=S);break}e&&v&&F.alternate===null&&t(p,v),u=o(F,u,z),x===null?P=F:x.sibling=F,x=F,v=S}if(L.done)return n(p,v),V&&zt(p,z),P;if(v===null){for(;!L.done;z++,L=f.next())L=h(p,L.value,y),L!==null&&(u=o(L,u,z),x===null?P=L:x.sibling=L,x=L);return V&&zt(p,z),P}for(v=a(p,v);!L.done;z++,L=f.next())L=b(v,p,z,L.value,y),L!==null&&(e&&L.alternate!==null&&v.delete(L.key===null?z:L.key),u=o(L,u,z),x===null?P=L:x.sibling=L,x=L);return e&&v.forEach(function(ie){return t(p,ie)}),V&&zt(p,z),P}function C(p,u,f,y){if(typeof f=="object"&&f!==null&&f.type===Vt&&f.key===null&&(f=f.props.children),typeof f=="object"&&f!==null){switch(f.$$typeof){case un:e:{for(var P=f.key,x=u;x!==null;){if(x.key===P){if(P=f.type,P===Vt){if(x.tag===7){n(p,x.sibling),u=i(x,f.props.children),u.return=p,p=u;break e}}else if(x.elementType===P||typeof P=="object"&&P!==null&&P.$$typeof===st&&Ss(P)===x.type){n(p,x.sibling),u=i(x,f.props),u.ref=jr(p,x,f),u.return=p,p=u;break e}n(p,x);break}else t(p,x);x=x.sibling}f.type===Vt?(u=Rt(f.props.children,p.mode,y,f.key),u.return=p,p=u):(y=Bn(f.type,f.key,f.props,null,p.mode,y),y.ref=jr(p,u,f),y.return=p,p=y)}return s(p);case Yt:e:{for(x=f.key;u!==null;){if(u.key===x)if(u.tag===4&&u.stateNode.containerInfo===f.containerInfo&&u.stateNode.implementation===f.implementation){n(p,u.sibling),u=i(u,f.children||[]),u.return=p,p=u;break e}else{n(p,u);break}else t(p,u);u=u.sibling}u=Ja(f,p.mode,y),u.return=p,p=u}return s(p);case st:return x=f._init,C(p,u,x(f._payload),y)}if(Sr(f))return _(p,u,f,y);if(vr(f))return j(p,u,f,y);wn(p,f)}return typeof f=="string"&&f!==""||typeof f=="number"?(f=""+f,u!==null&&u.tag===6?(n(p,u.sibling),u=i(u,f),u.return=p,p=u):(n(p,u),u=Za(f,p.mode,y),u.return=p,p=u),s(p)):n(p,u)}return C}var cr=fd(!0),xd=fd(!1),Zn=kt(null),Jn=null,Zt=null,_o=null;function bo(){_o=Zt=Jn=null}function yo(e){var t=Zn.current;W(Zn),e._currentValue=t}function Mi(e,t,n){for(;e!==null;){var a=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,a!==null&&(a.childLanes|=t)):a!==null&&(a.childLanes&t)!==t&&(a.childLanes|=t),e===n)break;e=e.return}}function ir(e,t){Jn=e,_o=Zt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(_e=!0),e.firstContext=null)}function Te(e){var t=e._currentValue;if(_o!==e)if(e={context:e,memoizedValue:t,next:null},Zt===null){if(Jn===null)throw Error(N(308));Zt=e,Jn.dependencies={lanes:0,firstContext:e}}else Zt=Zt.next=e;return t}var Et=null;function wo(e){Et===null?Et=[e]:Et.push(e)}function vd(e,t,n,a){var i=t.interleaved;return i===null?(n.next=n,wo(t)):(n.next=i.next,i.next=n),t.interleaved=n,nt(e,a)}function nt(e,t){e.lanes|=t;var n=e.alternate;for(n!==null&&(n.lanes|=t),n=e,e=e.return;e!==null;)e.childLanes|=t,n=e.alternate,n!==null&&(n.childLanes|=t),n=e,e=e.return;return n.tag===3?n.stateNode:null}var lt=!1;function jo(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _d(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function et(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function xt(e,t,n){var a=e.updateQueue;if(a===null)return null;if(a=a.shared,B&2){var i=a.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),a.pending=t,nt(e,n)}return i=a.interleaved,i===null?(t.next=t,wo(a)):(t.next=i.next,i.next=t),a.interleaved=t,nt(e,n)}function Mn(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,(n&4194240)!==0)){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,so(e,n)}}function zs(e,t){var n=e.updateQueue,a=e.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var s={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};o===null?i=o=s:o=o.next=s,n=n.next}while(n!==null);o===null?i=o=t:o=o.next=t}else i=o=t;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:a.shared,effects:a.effects},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}function ea(e,t,n,a){var i=e.updateQueue;lt=!1;var o=i.firstBaseUpdate,s=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var d=l,c=d.next;d.next=null,s===null?o=c:s.next=c,s=d;var g=e.alternate;g!==null&&(g=g.updateQueue,l=g.lastBaseUpdate,l!==s&&(l===null?g.firstBaseUpdate=c:l.next=c,g.lastBaseUpdate=d))}if(o!==null){var h=i.baseState;s=0,g=c=d=null,l=o;do{var m=l.lane,b=l.eventTime;if((a&m)===m){g!==null&&(g=g.next={eventTime:b,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var _=e,j=l;switch(m=t,b=n,j.tag){case 1:if(_=j.payload,typeof _=="function"){h=_.call(b,h,m);break e}h=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=j.payload,m=typeof _=="function"?_.call(b,h,m):_,m==null)break e;h=$({},h,m);break e;case 2:lt=!0}}l.callback!==null&&l.lane!==0&&(e.flags|=64,m=i.effects,m===null?i.effects=[l]:m.push(l))}else b={eventTime:b,lane:m,tag:l.tag,payload:l.payload,callback:l.callback,next:null},g===null?(c=g=b,d=h):g=g.next=b,s|=m;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;m=l,l=m.next,m.next=null,i.lastBaseUpdate=m,i.shared.pending=null}}while(!0);if(g===null&&(d=h),i.baseState=d,i.firstBaseUpdate=c,i.lastBaseUpdate=g,t=i.shared.interleaved,t!==null){i=t;do s|=i.lane,i=i.next;while(i!==t)}else o===null&&(i.shared.lanes=0);Bt|=s,e.lanes=s,e.memoizedState=h}}function Ps(e,t,n){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var a=e[t],i=a.callback;if(i!==null){if(a.callback=null,a=n,typeof i!="function")throw Error(N(191,i));i.call(a)}}}var sn={},$e=kt(sn),Kr=kt(sn),Xr=kt(sn);function Mt(e){if(e===sn)throw Error(N(174));return e}function ko(e,t){switch(U(Xr,t),U(Kr,e),U($e,sn),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:pi(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=pi(t,e)}W($e),U($e,t)}function ur(){W($e),W(Kr),W(Xr)}function bd(e){Mt(Xr.current);var t=Mt($e.current),n=pi(t,e.type);t!==n&&(U(Kr,e),U($e,n))}function No(e){Kr.current===e&&(W($e),W(Kr))}var H=kt(0);function ta(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var qa=[];function Co(){for(var e=0;e<qa.length;e++)qa[e]._workInProgressVersionPrimary=null;qa.length=0}var Tn=it.ReactCurrentDispatcher,$a=it.ReactCurrentBatchConfig,At=0,q=null,J=null,re=null,ra=!1,Ir=!1,Zr=0,cp=0;function ce(){throw Error(N(321))}function So(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!We(e[n],t[n]))return!1;return!0}function zo(e,t,n,a,i,o){if(At=o,q=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Tn.current=e===null||e.memoizedState===null?hp:gp,e=n(a,i),Ir){o=0;do{if(Ir=!1,Zr=0,25<=o)throw Error(N(301));o+=1,re=J=null,t.updateQueue=null,Tn.current=fp,e=n(a,i)}while(Ir)}if(Tn.current=na,t=J!==null&&J.next!==null,At=0,re=J=q=null,ra=!1,t)throw Error(N(300));return e}function Po(){var e=Zr!==0;return Zr=0,e}function Ve(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return re===null?q.memoizedState=re=e:re=re.next=e,re}function Re(){if(J===null){var e=q.alternate;e=e!==null?e.memoizedState:null}else e=J.next;var t=re===null?q.memoizedState:re.next;if(t!==null)re=t,J=e;else{if(e===null)throw Error(N(310));J=e,e={memoizedState:J.memoizedState,baseState:J.baseState,baseQueue:J.baseQueue,queue:J.queue,next:null},re===null?q.memoizedState=re=e:re=re.next=e}return re}function Jr(e,t){return typeof t=="function"?t(e):t}function Ga(e){var t=Re(),n=t.queue;if(n===null)throw Error(N(311));n.lastRenderedReducer=e;var a=J,i=a.baseQueue,o=n.pending;if(o!==null){if(i!==null){var s=i.next;i.next=o.next,o.next=s}a.baseQueue=i=o,n.pending=null}if(i!==null){o=i.next,a=a.baseState;var l=s=null,d=null,c=o;do{var g=c.lane;if((At&g)===g)d!==null&&(d=d.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),a=c.hasEagerState?c.eagerState:e(a,c.action);else{var h={lane:g,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};d===null?(l=d=h,s=a):d=d.next=h,q.lanes|=g,Bt|=g}c=c.next}while(c!==null&&c!==o);d===null?s=a:d.next=l,We(a,t.memoizedState)||(_e=!0),t.memoizedState=a,t.baseState=s,t.baseQueue=d,n.lastRenderedState=a}if(e=n.interleaved,e!==null){i=e;do o=i.lane,q.lanes|=o,Bt|=o,i=i.next;while(i!==e)}else i===null&&(n.lanes=0);return[t.memoizedState,n.dispatch]}function Qa(e){var t=Re(),n=t.queue;if(n===null)throw Error(N(311));n.lastRenderedReducer=e;var a=n.dispatch,i=n.pending,o=t.memoizedState;if(i!==null){n.pending=null;var s=i=i.next;do o=e(o,s.action),s=s.next;while(s!==i);We(o,t.memoizedState)||(_e=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,a]}function yd(){}function wd(e,t){var n=q,a=Re(),i=t(),o=!We(a.memoizedState,i);if(o&&(a.memoizedState=i,_e=!0),a=a.queue,Lo(Nd.bind(null,n,a,e),[e]),a.getSnapshot!==t||o||re!==null&&re.memoizedState.tag&1){if(n.flags|=2048,en(9,kd.bind(null,n,a,i,t),void 0,null),ae===null)throw Error(N(349));At&30||jd(n,t,i)}return i}function jd(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=q.updateQueue,t===null?(t={lastEffect:null,stores:null},q.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function kd(e,t,n,a){t.value=n,t.getSnapshot=a,Cd(t)&&Sd(e)}function Nd(e,t,n){return n(function(){Cd(t)&&Sd(e)})}function Cd(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!We(e,n)}catch{return!0}}function Sd(e){var t=nt(e,1);t!==null&&Ue(t,e,1,-1)}function Ls(e){var t=Ve();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Jr,lastRenderedState:e},t.queue=e,e=e.dispatch=mp.bind(null,q,e),[t.memoizedState,e]}function en(e,t,n,a){return e={tag:e,create:t,destroy:n,deps:a,next:null},t=q.updateQueue,t===null?(t={lastEffect:null,stores:null},q.updateQueue=t,t.lastEffect=e.next=e):(n=t.lastEffect,n===null?t.lastEffect=e.next=e:(a=n.next,n.next=e,e.next=a,t.lastEffect=e)),e}function zd(){return Re().memoizedState}function Rn(e,t,n,a){var i=Ve();q.flags|=e,i.memoizedState=en(1|t,n,void 0,a===void 0?null:a)}function xa(e,t,n,a){var i=Re();a=a===void 0?null:a;var o=void 0;if(J!==null){var s=J.memoizedState;if(o=s.destroy,a!==null&&So(a,s.deps)){i.memoizedState=en(t,n,o,a);return}}q.flags|=e,i.memoizedState=en(1|t,n,o,a)}function Es(e,t){return Rn(8390656,8,e,t)}function Lo(e,t){return xa(2048,8,e,t)}function Pd(e,t){return xa(4,2,e,t)}function Ld(e,t){return xa(4,4,e,t)}function Ed(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Md(e,t,n){return n=n!=null?n.concat([e]):null,xa(4,4,Ed.bind(null,t,e),n)}function Eo(){}function Td(e,t){var n=Re();t=t===void 0?null:t;var a=n.memoizedState;return a!==null&&t!==null&&So(t,a[1])?a[0]:(n.memoizedState=[e,t],e)}function Rd(e,t){var n=Re();t=t===void 0?null:t;var a=n.memoizedState;return a!==null&&t!==null&&So(t,a[1])?a[0]:(e=e(),n.memoizedState=[e,t],e)}function Id(e,t,n){return At&21?(We(n,t)||(n=Ul(),q.lanes|=n,Bt|=n,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,_e=!0),e.memoizedState=n)}function up(e,t){var n=D;D=n!==0&&4>n?n:4,e(!0);var a=$a.transition;$a.transition={};try{e(!1),t()}finally{D=n,$a.transition=a}}function Fd(){return Re().memoizedState}function pp(e,t,n){var a=_t(e);if(n={lane:a,action:n,hasEagerState:!1,eagerState:null,next:null},Ad(e))Bd(t,n);else if(n=vd(e,t,n,a),n!==null){var i=ge();Ue(n,e,a,i),Dd(n,t,a)}}function mp(e,t,n){var a=_t(e),i={lane:a,action:n,hasEagerState:!1,eagerState:null,next:null};if(Ad(e))Bd(t,i);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=t.lastRenderedReducer,o!==null))try{var s=t.lastRenderedState,l=o(s,n);if(i.hasEagerState=!0,i.eagerState=l,We(l,s)){var d=t.interleaved;d===null?(i.next=i,wo(t)):(i.next=d.next,d.next=i),t.interleaved=i;return}}catch{}finally{}n=vd(e,t,i,a),n!==null&&(i=ge(),Ue(n,e,a,i),Dd(n,t,a))}}function Ad(e){var t=e.alternate;return e===q||t!==null&&t===q}function Bd(e,t){Ir=ra=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Dd(e,t,n){if(n&4194240){var a=t.lanes;a&=e.pendingLanes,n|=a,t.lanes=n,so(e,n)}}var na={readContext:Te,useCallback:ce,useContext:ce,useEffect:ce,useImperativeHandle:ce,useInsertionEffect:ce,useLayoutEffect:ce,useMemo:ce,useReducer:ce,useRef:ce,useState:ce,useDebugValue:ce,useDeferredValue:ce,useTransition:ce,useMutableSource:ce,useSyncExternalStore:ce,useId:ce,unstable_isNewReconciler:!1},hp={readContext:Te,useCallback:function(e,t){return Ve().memoizedState=[e,t===void 0?null:t],e},useContext:Te,useEffect:Es,useImperativeHandle:function(e,t,n){return n=n!=null?n.concat([e]):null,Rn(4194308,4,Ed.bind(null,t,e),n)},useLayoutEffect:function(e,t){return Rn(4194308,4,e,t)},useInsertionEffect:function(e,t){return Rn(4,2,e,t)},useMemo:function(e,t){var n=Ve();return t=t===void 0?null:t,e=e(),n.memoizedState=[e,t],e},useReducer:function(e,t,n){var a=Ve();return t=n!==void 0?n(t):t,a.memoizedState=a.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},a.queue=e,e=e.dispatch=pp.bind(null,q,e),[a.memoizedState,e]},useRef:function(e){var t=Ve();return e={current:e},t.memoizedState=e},useState:Ls,useDebugValue:Eo,useDeferredValue:function(e){return Ve().memoizedState=e},useTransition:function(){var e=Ls(!1),t=e[0];return e=up.bind(null,e[1]),Ve().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,n){var a=q,i=Ve();if(V){if(n===void 0)throw Error(N(407));n=n()}else{if(n=t(),ae===null)throw Error(N(349));At&30||jd(a,t,n)}i.memoizedState=n;var o={value:n,getSnapshot:t};return i.queue=o,Es(Nd.bind(null,a,o,e),[e]),a.flags|=2048,en(9,kd.bind(null,a,o,n,t),void 0,null),n},useId:function(){var e=Ve(),t=ae.identifierPrefix;if(V){var n=Ze,a=Xe;n=(a&~(1<<32-De(a)-1)).toString(32)+n,t=":"+t+"R"+n,n=Zr++,0<n&&(t+="H"+n.toString(32)),t+=":"}else n=cp++,t=":"+t+"r"+n.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},gp={readContext:Te,useCallback:Td,useContext:Te,useEffect:Lo,useImperativeHandle:Md,useInsertionEffect:Pd,useLayoutEffect:Ld,useMemo:Rd,useReducer:Ga,useRef:zd,useState:function(){return Ga(Jr)},useDebugValue:Eo,useDeferredValue:function(e){var t=Re();return Id(t,J.memoizedState,e)},useTransition:function(){var e=Ga(Jr)[0],t=Re().memoizedState;return[e,t]},useMutableSource:yd,useSyncExternalStore:wd,useId:Fd,unstable_isNewReconciler:!1},fp={readContext:Te,useCallback:Td,useContext:Te,useEffect:Lo,useImperativeHandle:Md,useInsertionEffect:Pd,useLayoutEffect:Ld,useMemo:Rd,useReducer:Qa,useRef:zd,useState:function(){return Qa(Jr)},useDebugValue:Eo,useDeferredValue:function(e){var t=Re();return J===null?t.memoizedState=e:Id(t,J.memoizedState,e)},useTransition:function(){var e=Qa(Jr)[0],t=Re().memoizedState;return[e,t]},useMutableSource:yd,useSyncExternalStore:wd,useId:Fd,unstable_isNewReconciler:!1};function Fe(e,t){if(e&&e.defaultProps){t=$({},t),e=e.defaultProps;for(var n in e)t[n]===void 0&&(t[n]=e[n]);return t}return t}function Ti(e,t,n,a){t=e.memoizedState,n=n(a,t),n=n==null?t:$({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var va={isMounted:function(e){return(e=e._reactInternals)?Ot(e)===e:!1},enqueueSetState:function(e,t,n){e=e._reactInternals;var a=ge(),i=_t(e),o=et(a,i);o.payload=t,n!=null&&(o.callback=n),t=xt(e,o,i),t!==null&&(Ue(t,e,i,a),Mn(t,e,i))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var a=ge(),i=_t(e),o=et(a,i);o.tag=1,o.payload=t,n!=null&&(o.callback=n),t=xt(e,o,i),t!==null&&(Ue(t,e,i,a),Mn(t,e,i))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=ge(),a=_t(e),i=et(n,a);i.tag=2,t!=null&&(i.callback=t),t=xt(e,i,a),t!==null&&(Ue(t,e,a,n),Mn(t,e,a))}};function Ms(e,t,n,a,i,o,s){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(a,o,s):t.prototype&&t.prototype.isPureReactComponent?!qr(n,a)||!qr(i,o):!0}function Ud(e,t,n){var a=!1,i=wt,o=t.contextType;return typeof o=="object"&&o!==null?o=Te(o):(i=ye(t)?It:me.current,a=t.contextTypes,o=(a=a!=null)?lr(e,i):wt),t=new t(n,o),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=va,e.stateNode=t,t._reactInternals=e,a&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=i,e.__reactInternalMemoizedMaskedChildContext=o),t}function Ts(e,t,n,a){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(n,a),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(n,a),t.state!==e&&va.enqueueReplaceState(t,t.state,null)}function Ri(e,t,n,a){var i=e.stateNode;i.props=n,i.state=e.memoizedState,i.refs={},jo(e);var o=t.contextType;typeof o=="object"&&o!==null?i.context=Te(o):(o=ye(t)?It:me.current,i.context=lr(e,o)),i.state=e.memoizedState,o=t.getDerivedStateFromProps,typeof o=="function"&&(Ti(e,t,o,n),i.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(t=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),t!==i.state&&va.enqueueReplaceState(i,i.state,null),ea(e,n,i,a),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308)}function pr(e,t){try{var n="",a=t;do n+=Vc(a),a=a.return;while(a);var i=n}catch(o){i=`
Error generating stack: `+o.message+`
`+o.stack}return{value:e,source:t,stack:i,digest:null}}function Ka(e,t,n){return{value:e,source:null,stack:n??null,digest:t??null}}function Ii(e,t){try{console.error(t.value)}catch(n){setTimeout(function(){throw n})}}var xp=typeof WeakMap=="function"?WeakMap:Map;function Od(e,t,n){n=et(-1,n),n.tag=3,n.payload={element:null};var a=t.value;return n.callback=function(){ia||(ia=!0,Hi=a),Ii(e,t)},n}function Wd(e,t,n){n=et(-1,n),n.tag=3;var a=e.type.getDerivedStateFromError;if(typeof a=="function"){var i=t.value;n.payload=function(){return a(i)},n.callback=function(){Ii(e,t)}}var o=e.stateNode;return o!==null&&typeof o.componentDidCatch=="function"&&(n.callback=function(){Ii(e,t),typeof a!="function"&&(vt===null?vt=new Set([this]):vt.add(this));var s=t.stack;this.componentDidCatch(t.value,{componentStack:s!==null?s:""})}),n}function Rs(e,t,n){var a=e.pingCache;if(a===null){a=e.pingCache=new xp;var i=new Set;a.set(t,i)}else i=a.get(t),i===void 0&&(i=new Set,a.set(t,i));i.has(n)||(i.add(n),e=Ep.bind(null,e,t,n),t.then(e,e))}function Is(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Fs(e,t,n,a,i){return e.mode&1?(e.flags|=65536,e.lanes=i,e):(e===t?e.flags|=65536:(e.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(t=et(-1,1),t.tag=2,xt(n,t,1))),n.lanes|=1),e)}var vp=it.ReactCurrentOwner,_e=!1;function he(e,t,n,a){t.child=e===null?xd(t,null,n,a):cr(t,e.child,n,a)}function As(e,t,n,a,i){n=n.render;var o=t.ref;return ir(t,i),a=zo(e,t,n,a,o,i),n=Po(),e!==null&&!_e?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,at(e,t,i)):(V&&n&&fo(t),t.flags|=1,he(e,t,a,i),t.child)}function Bs(e,t,n,a,i){if(e===null){var o=n.type;return typeof o=="function"&&!Do(o)&&o.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(t.tag=15,t.type=o,Yd(e,t,o,a,i)):(e=Bn(n.type,null,a,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(o=e.child,!(e.lanes&i)){var s=o.memoizedProps;if(n=n.compare,n=n!==null?n:qr,n(s,a)&&e.ref===t.ref)return at(e,t,i)}return t.flags|=1,e=bt(o,a),e.ref=t.ref,e.return=t,t.child=e}function Yd(e,t,n,a,i){if(e!==null){var o=e.memoizedProps;if(qr(o,a)&&e.ref===t.ref)if(_e=!1,t.pendingProps=a=o,(e.lanes&i)!==0)e.flags&131072&&(_e=!0);else return t.lanes=e.lanes,at(e,t,i)}return Fi(e,t,n,a,i)}function Vd(e,t,n){var a=t.pendingProps,i=a.children,o=e!==null?e.memoizedState:null;if(a.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},U(er,je),je|=n;else{if(!(n&1073741824))return e=o!==null?o.baseLanes|n:n,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,U(er,je),je|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},a=o!==null?o.baseLanes:n,U(er,je),je|=a}else o!==null?(a=o.baseLanes|n,t.memoizedState=null):a=n,U(er,je),je|=a;return he(e,t,i,n),t.child}function Hd(e,t){var n=t.ref;(e===null&&n!==null||e!==null&&e.ref!==n)&&(t.flags|=512,t.flags|=2097152)}function Fi(e,t,n,a,i){var o=ye(n)?It:me.current;return o=lr(t,o),ir(t,i),n=zo(e,t,n,a,o,i),a=Po(),e!==null&&!_e?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~i,at(e,t,i)):(V&&a&&fo(t),t.flags|=1,he(e,t,n,i),t.child)}function Ds(e,t,n,a,i){if(ye(n)){var o=!0;Qn(t)}else o=!1;if(ir(t,i),t.stateNode===null)In(e,t),Ud(t,n,a),Ri(t,n,a,i),a=!0;else if(e===null){var s=t.stateNode,l=t.memoizedProps;s.props=l;var d=s.context,c=n.contextType;typeof c=="object"&&c!==null?c=Te(c):(c=ye(n)?It:me.current,c=lr(t,c));var g=n.getDerivedStateFromProps,h=typeof g=="function"||typeof s.getSnapshotBeforeUpdate=="function";h||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==a||d!==c)&&Ts(t,s,a,c),lt=!1;var m=t.memoizedState;s.state=m,ea(t,a,s,i),d=t.memoizedState,l!==a||m!==d||be.current||lt?(typeof g=="function"&&(Ti(t,n,g,a),d=t.memoizedState),(l=lt||Ms(t,n,l,a,m,d,c))?(h||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount()),typeof s.componentDidMount=="function"&&(t.flags|=4194308)):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=a,t.memoizedState=d),s.props=a,s.state=d,s.context=c,a=l):(typeof s.componentDidMount=="function"&&(t.flags|=4194308),a=!1)}else{s=t.stateNode,_d(e,t),l=t.memoizedProps,c=t.type===t.elementType?l:Fe(t.type,l),s.props=c,h=t.pendingProps,m=s.context,d=n.contextType,typeof d=="object"&&d!==null?d=Te(d):(d=ye(n)?It:me.current,d=lr(t,d));var b=n.getDerivedStateFromProps;(g=typeof b=="function"||typeof s.getSnapshotBeforeUpdate=="function")||typeof s.UNSAFE_componentWillReceiveProps!="function"&&typeof s.componentWillReceiveProps!="function"||(l!==h||m!==d)&&Ts(t,s,a,d),lt=!1,m=t.memoizedState,s.state=m,ea(t,a,s,i);var _=t.memoizedState;l!==h||m!==_||be.current||lt?(typeof b=="function"&&(Ti(t,n,b,a),_=t.memoizedState),(c=lt||Ms(t,n,c,a,m,_,d)||!1)?(g||typeof s.UNSAFE_componentWillUpdate!="function"&&typeof s.componentWillUpdate!="function"||(typeof s.componentWillUpdate=="function"&&s.componentWillUpdate(a,_,d),typeof s.UNSAFE_componentWillUpdate=="function"&&s.UNSAFE_componentWillUpdate(a,_,d)),typeof s.componentDidUpdate=="function"&&(t.flags|=4),typeof s.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),t.memoizedProps=a,t.memoizedState=_),s.props=a,s.state=_,s.context=d,a=c):(typeof s.componentDidUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=4),typeof s.getSnapshotBeforeUpdate!="function"||l===e.memoizedProps&&m===e.memoizedState||(t.flags|=1024),a=!1)}return Ai(e,t,n,a,o,i)}function Ai(e,t,n,a,i,o){Hd(e,t);var s=(t.flags&128)!==0;if(!a&&!s)return i&&ks(t,n,!1),at(e,t,o);a=t.stateNode,vp.current=t;var l=s&&typeof n.getDerivedStateFromError!="function"?null:a.render();return t.flags|=1,e!==null&&s?(t.child=cr(t,e.child,null,o),t.child=cr(t,null,l,o)):he(e,t,l,o),t.memoizedState=a.state,i&&ks(t,n,!0),t.child}function qd(e){var t=e.stateNode;t.pendingContext?js(e,t.pendingContext,t.pendingContext!==t.context):t.context&&js(e,t.context,!1),ko(e,t.containerInfo)}function Us(e,t,n,a,i){return dr(),vo(i),t.flags|=256,he(e,t,n,a),t.child}var Bi={dehydrated:null,treeContext:null,retryLane:0};function Di(e){return{baseLanes:e,cachePool:null,transitions:null}}function $d(e,t,n){var a=t.pendingProps,i=H.current,o=!1,s=(t.flags&128)!==0,l;if((l=s)||(l=e!==null&&e.memoizedState===null?!1:(i&2)!==0),l?(o=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(i|=1),U(H,i&1),e===null)return Ei(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(s=a.children,e=a.fallback,o?(a=t.mode,o=t.child,s={mode:"hidden",children:s},!(a&1)&&o!==null?(o.childLanes=0,o.pendingProps=s):o=ya(s,a,0,null),e=Rt(e,a,n,null),o.return=t,e.return=t,o.sibling=e,t.child=o,t.child.memoizedState=Di(n),t.memoizedState=Bi,e):Mo(t,s));if(i=e.memoizedState,i!==null&&(l=i.dehydrated,l!==null))return _p(e,t,s,a,l,i,n);if(o){o=a.fallback,s=t.mode,i=e.child,l=i.sibling;var d={mode:"hidden",children:a.children};return!(s&1)&&t.child!==i?(a=t.child,a.childLanes=0,a.pendingProps=d,t.deletions=null):(a=bt(i,d),a.subtreeFlags=i.subtreeFlags&14680064),l!==null?o=bt(l,o):(o=Rt(o,s,n,null),o.flags|=2),o.return=t,a.return=t,a.sibling=o,t.child=a,a=o,o=t.child,s=e.child.memoizedState,s=s===null?Di(n):{baseLanes:s.baseLanes|n,cachePool:null,transitions:s.transitions},o.memoizedState=s,o.childLanes=e.childLanes&~n,t.memoizedState=Bi,a}return o=e.child,e=o.sibling,a=bt(o,{mode:"visible",children:a.children}),!(t.mode&1)&&(a.lanes=n),a.return=t,a.sibling=null,e!==null&&(n=t.deletions,n===null?(t.deletions=[e],t.flags|=16):n.push(e)),t.child=a,t.memoizedState=null,a}function Mo(e,t){return t=ya({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function jn(e,t,n,a){return a!==null&&vo(a),cr(t,e.child,null,n),e=Mo(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function _p(e,t,n,a,i,o,s){if(n)return t.flags&256?(t.flags&=-257,a=Ka(Error(N(422))),jn(e,t,s,a)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(o=a.fallback,i=t.mode,a=ya({mode:"visible",children:a.children},i,0,null),o=Rt(o,i,s,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,t.mode&1&&cr(t,e.child,null,s),t.child.memoizedState=Di(s),t.memoizedState=Bi,o);if(!(t.mode&1))return jn(e,t,s,null);if(i.data==="$!"){if(a=i.nextSibling&&i.nextSibling.dataset,a)var l=a.dgst;return a=l,o=Error(N(419)),a=Ka(o,a,void 0),jn(e,t,s,a)}if(l=(s&e.childLanes)!==0,_e||l){if(a=ae,a!==null){switch(s&-s){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(a.suspendedLanes|s)?0:i,i!==0&&i!==o.retryLane&&(o.retryLane=i,nt(e,i),Ue(a,e,i,-1))}return Bo(),a=Ka(Error(N(421))),jn(e,t,s,a)}return i.data==="$?"?(t.flags|=128,t.child=e.child,t=Mp.bind(null,e),i._reactRetry=t,null):(e=o.treeContext,ke=ft(i.nextSibling),Ne=t,V=!0,Be=null,e!==null&&(Pe[Le++]=Xe,Pe[Le++]=Ze,Pe[Le++]=Ft,Xe=e.id,Ze=e.overflow,Ft=t),t=Mo(t,a.children),t.flags|=4096,t)}function Os(e,t,n){e.lanes|=t;var a=e.alternate;a!==null&&(a.lanes|=t),Mi(e.return,t,n)}function Xa(e,t,n,a,i){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=a,o.tail=n,o.tailMode=i)}function Gd(e,t,n){var a=t.pendingProps,i=a.revealOrder,o=a.tail;if(he(e,t,a.children,n),a=H.current,a&2)a=a&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Os(e,n,t);else if(e.tag===19)Os(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}a&=1}if(U(H,a),!(t.mode&1))t.memoizedState=null;else switch(i){case"forwards":for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&ta(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Xa(t,!1,i,n,o);break;case"backwards":for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&ta(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Xa(t,!0,n,null,o);break;case"together":Xa(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function In(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function at(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Bt|=t.lanes,!(n&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(N(153));if(t.child!==null){for(e=t.child,n=bt(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=bt(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function bp(e,t,n){switch(t.tag){case 3:qd(t),dr();break;case 5:bd(t);break;case 1:ye(t.type)&&Qn(t);break;case 4:ko(t,t.stateNode.containerInfo);break;case 10:var a=t.type._context,i=t.memoizedProps.value;U(Zn,a._currentValue),a._currentValue=i;break;case 13:if(a=t.memoizedState,a!==null)return a.dehydrated!==null?(U(H,H.current&1),t.flags|=128,null):n&t.child.childLanes?$d(e,t,n):(U(H,H.current&1),e=at(e,t,n),e!==null?e.sibling:null);U(H,H.current&1);break;case 19:if(a=(n&t.childLanes)!==0,e.flags&128){if(a)return Gd(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),U(H,H.current),a)break;return null;case 22:case 23:return t.lanes=0,Vd(e,t,n)}return at(e,t,n)}var Qd,Ui,Kd,Xd;Qd=function(e,t){for(var n=t.child;n!==null;){if(n.tag===5||n.tag===6)e.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Ui=function(){};Kd=function(e,t,n,a){var i=e.memoizedProps;if(i!==a){e=t.stateNode,Mt($e.current);var o=null;switch(n){case"input":i=li(e,i),a=li(e,a),o=[];break;case"select":i=$({},i,{value:void 0}),a=$({},a,{value:void 0}),o=[];break;case"textarea":i=ui(e,i),a=ui(e,a),o=[];break;default:typeof i.onClick!="function"&&typeof a.onClick=="function"&&(e.onclick=$n)}mi(n,a);var s;n=null;for(c in i)if(!a.hasOwnProperty(c)&&i.hasOwnProperty(c)&&i[c]!=null)if(c==="style"){var l=i[c];for(s in l)l.hasOwnProperty(s)&&(n||(n={}),n[s]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Dr.hasOwnProperty(c)?o||(o=[]):(o=o||[]).push(c,null));for(c in a){var d=a[c];if(l=i!=null?i[c]:void 0,a.hasOwnProperty(c)&&d!==l&&(d!=null||l!=null))if(c==="style")if(l){for(s in l)!l.hasOwnProperty(s)||d&&d.hasOwnProperty(s)||(n||(n={}),n[s]="");for(s in d)d.hasOwnProperty(s)&&l[s]!==d[s]&&(n||(n={}),n[s]=d[s])}else n||(o||(o=[]),o.push(c,n)),n=d;else c==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,l=l?l.__html:void 0,d!=null&&l!==d&&(o=o||[]).push(c,d)):c==="children"?typeof d!="string"&&typeof d!="number"||(o=o||[]).push(c,""+d):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Dr.hasOwnProperty(c)?(d!=null&&c==="onScroll"&&O("scroll",e),o||l===d||(o=[])):(o=o||[]).push(c,d))}n&&(o=o||[]).push("style",n);var c=o;(t.updateQueue=c)&&(t.flags|=4)}};Xd=function(e,t,n,a){n!==a&&(t.flags|=4)};function kr(e,t){if(!V)switch(e.tailMode){case"hidden":t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case"collapsed":n=e.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:a.sibling=null}}function ue(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,a=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&14680064,a|=i.flags&14680064,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=a,e.childLanes=n,t}function yp(e,t,n){var a=t.pendingProps;switch(xo(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ue(t),null;case 1:return ye(t.type)&&Gn(),ue(t),null;case 3:return a=t.stateNode,ur(),W(be),W(me),Co(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(yn(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Be!==null&&(Gi(Be),Be=null))),Ui(e,t),ue(t),null;case 5:No(t);var i=Mt(Xr.current);if(n=t.type,e!==null&&t.stateNode!=null)Kd(e,t,n,a,i),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!a){if(t.stateNode===null)throw Error(N(166));return ue(t),null}if(e=Mt($e.current),yn(t)){a=t.stateNode,n=t.type;var o=t.memoizedProps;switch(a[He]=t,a[Qr]=o,e=(t.mode&1)!==0,n){case"dialog":O("cancel",a),O("close",a);break;case"iframe":case"object":case"embed":O("load",a);break;case"video":case"audio":for(i=0;i<Pr.length;i++)O(Pr[i],a);break;case"source":O("error",a);break;case"img":case"image":case"link":O("error",a),O("load",a);break;case"details":O("toggle",a);break;case"input":Ko(a,o),O("invalid",a);break;case"select":a._wrapperState={wasMultiple:!!o.multiple},O("invalid",a);break;case"textarea":Zo(a,o),O("invalid",a)}mi(n,o),i=null;for(var s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="children"?typeof l=="string"?a.textContent!==l&&(o.suppressHydrationWarning!==!0&&bn(a.textContent,l,e),i=["children",l]):typeof l=="number"&&a.textContent!==""+l&&(o.suppressHydrationWarning!==!0&&bn(a.textContent,l,e),i=["children",""+l]):Dr.hasOwnProperty(s)&&l!=null&&s==="onScroll"&&O("scroll",a)}switch(n){case"input":pn(a),Xo(a,o,!0);break;case"textarea":pn(a),Jo(a);break;case"select":case"option":break;default:typeof o.onClick=="function"&&(a.onclick=$n)}a=i,t.updateQueue=a,a!==null&&(t.flags|=4)}else{s=i.nodeType===9?i:i.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=Nl(n)),e==="http://www.w3.org/1999/xhtml"?n==="script"?(e=s.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof a.is=="string"?e=s.createElement(n,{is:a.is}):(e=s.createElement(n),n==="select"&&(s=e,a.multiple?s.multiple=!0:a.size&&(s.size=a.size))):e=s.createElementNS(e,n),e[He]=t,e[Qr]=a,Qd(e,t,!1,!1),t.stateNode=e;e:{switch(s=hi(n,a),n){case"dialog":O("cancel",e),O("close",e),i=a;break;case"iframe":case"object":case"embed":O("load",e),i=a;break;case"video":case"audio":for(i=0;i<Pr.length;i++)O(Pr[i],e);i=a;break;case"source":O("error",e),i=a;break;case"img":case"image":case"link":O("error",e),O("load",e),i=a;break;case"details":O("toggle",e),i=a;break;case"input":Ko(e,a),i=li(e,a),O("invalid",e);break;case"option":i=a;break;case"select":e._wrapperState={wasMultiple:!!a.multiple},i=$({},a,{value:void 0}),O("invalid",e);break;case"textarea":Zo(e,a),i=ui(e,a),O("invalid",e);break;default:i=a}mi(n,i),l=i;for(o in l)if(l.hasOwnProperty(o)){var d=l[o];o==="style"?zl(e,d):o==="dangerouslySetInnerHTML"?(d=d?d.__html:void 0,d!=null&&Cl(e,d)):o==="children"?typeof d=="string"?(n!=="textarea"||d!=="")&&Ur(e,d):typeof d=="number"&&Ur(e,""+d):o!=="suppressContentEditableWarning"&&o!=="suppressHydrationWarning"&&o!=="autoFocus"&&(Dr.hasOwnProperty(o)?d!=null&&o==="onScroll"&&O("scroll",e):d!=null&&to(e,o,d,s))}switch(n){case"input":pn(e),Xo(e,a,!1);break;case"textarea":pn(e),Jo(e);break;case"option":a.value!=null&&e.setAttribute("value",""+yt(a.value));break;case"select":e.multiple=!!a.multiple,o=a.value,o!=null?tr(e,!!a.multiple,o,!1):a.defaultValue!=null&&tr(e,!!a.multiple,a.defaultValue,!0);break;default:typeof i.onClick=="function"&&(e.onclick=$n)}switch(n){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break e;case"img":a=!0;break e;default:a=!1}}a&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ue(t),null;case 6:if(e&&t.stateNode!=null)Xd(e,t,e.memoizedProps,a);else{if(typeof a!="string"&&t.stateNode===null)throw Error(N(166));if(n=Mt(Xr.current),Mt($e.current),yn(t)){if(a=t.stateNode,n=t.memoizedProps,a[He]=t,(o=a.nodeValue!==n)&&(e=Ne,e!==null))switch(e.tag){case 3:bn(a.nodeValue,n,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&bn(a.nodeValue,n,(e.mode&1)!==0)}o&&(t.flags|=4)}else a=(n.nodeType===9?n:n.ownerDocument).createTextNode(a),a[He]=t,t.stateNode=a}return ue(t),null;case 13:if(W(H),a=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(V&&ke!==null&&t.mode&1&&!(t.flags&128))gd(),dr(),t.flags|=98560,o=!1;else if(o=yn(t),a!==null&&a.dehydrated!==null){if(e===null){if(!o)throw Error(N(318));if(o=t.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(N(317));o[He]=t}else dr(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ue(t),o=!1}else Be!==null&&(Gi(Be),Be=null),o=!0;if(!o)return t.flags&65536?t:null}return t.flags&128?(t.lanes=n,t):(a=a!==null,a!==(e!==null&&e.memoizedState!==null)&&a&&(t.child.flags|=8192,t.mode&1&&(e===null||H.current&1?ee===0&&(ee=3):Bo())),t.updateQueue!==null&&(t.flags|=4),ue(t),null);case 4:return ur(),Ui(e,t),e===null&&$r(t.stateNode.containerInfo),ue(t),null;case 10:return yo(t.type._context),ue(t),null;case 17:return ye(t.type)&&Gn(),ue(t),null;case 19:if(W(H),o=t.memoizedState,o===null)return ue(t),null;if(a=(t.flags&128)!==0,s=o.rendering,s===null)if(a)kr(o,!1);else{if(ee!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(s=ta(e),s!==null){for(t.flags|=128,kr(o,!1),a=s.updateQueue,a!==null&&(t.updateQueue=a,t.flags|=4),t.subtreeFlags=0,a=n,n=t.child;n!==null;)o=n,e=a,o.flags&=14680066,s=o.alternate,s===null?(o.childLanes=0,o.lanes=e,o.child=null,o.subtreeFlags=0,o.memoizedProps=null,o.memoizedState=null,o.updateQueue=null,o.dependencies=null,o.stateNode=null):(o.childLanes=s.childLanes,o.lanes=s.lanes,o.child=s.child,o.subtreeFlags=0,o.deletions=null,o.memoizedProps=s.memoizedProps,o.memoizedState=s.memoizedState,o.updateQueue=s.updateQueue,o.type=s.type,e=s.dependencies,o.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),n=n.sibling;return U(H,H.current&1|2),t.child}e=e.sibling}o.tail!==null&&X()>mr&&(t.flags|=128,a=!0,kr(o,!1),t.lanes=4194304)}else{if(!a)if(e=ta(s),e!==null){if(t.flags|=128,a=!0,n=e.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),kr(o,!0),o.tail===null&&o.tailMode==="hidden"&&!s.alternate&&!V)return ue(t),null}else 2*X()-o.renderingStartTime>mr&&n!==1073741824&&(t.flags|=128,a=!0,kr(o,!1),t.lanes=4194304);o.isBackwards?(s.sibling=t.child,t.child=s):(n=o.last,n!==null?n.sibling=s:t.child=s,o.last=s)}return o.tail!==null?(t=o.tail,o.rendering=t,o.tail=t.sibling,o.renderingStartTime=X(),t.sibling=null,n=H.current,U(H,a?n&1|2:n&1),t):(ue(t),null);case 22:case 23:return Ao(),a=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==a&&(t.flags|=8192),a&&t.mode&1?je&1073741824&&(ue(t),t.subtreeFlags&6&&(t.flags|=8192)):ue(t),null;case 24:return null;case 25:return null}throw Error(N(156,t.tag))}function wp(e,t){switch(xo(t),t.tag){case 1:return ye(t.type)&&Gn(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ur(),W(be),W(me),Co(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return No(t),null;case 13:if(W(H),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(N(340));dr()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return W(H),null;case 4:return ur(),null;case 10:return yo(t.type._context),null;case 22:case 23:return Ao(),null;case 24:return null;default:return null}}var kn=!1,pe=!1,jp=typeof WeakSet=="function"?WeakSet:Set,M=null;function Jt(e,t){var n=e.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(a){G(e,t,a)}else n.current=null}function Oi(e,t,n){try{n()}catch(a){G(e,t,a)}}var Ws=!1;function kp(e,t){if(ki=Vn,e=rd(),go(e)){if("selectionStart"in e)var n={start:e.selectionStart,end:e.selectionEnd};else e:{n=(n=e.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break e}var s=0,l=-1,d=-1,c=0,g=0,h=e,m=null;t:for(;;){for(var b;h!==n||i!==0&&h.nodeType!==3||(l=s+i),h!==o||a!==0&&h.nodeType!==3||(d=s+a),h.nodeType===3&&(s+=h.nodeValue.length),(b=h.firstChild)!==null;)m=h,h=b;for(;;){if(h===e)break t;if(m===n&&++c===i&&(l=s),m===o&&++g===a&&(d=s),(b=h.nextSibling)!==null)break;h=m,m=h.parentNode}h=b}n=l===-1||d===-1?null:{start:l,end:d}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ni={focusedElem:e,selectionRange:n},Vn=!1,M=t;M!==null;)if(t=M,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,M=e;else for(;M!==null;){t=M;try{var _=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var j=_.memoizedProps,C=_.memoizedState,p=t.stateNode,u=p.getSnapshotBeforeUpdate(t.elementType===t.type?j:Fe(t.type,j),C);p.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var f=t.stateNode.containerInfo;f.nodeType===1?f.textContent="":f.nodeType===9&&f.documentElement&&f.removeChild(f.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(N(163))}}catch(y){G(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,M=e;break}M=t.return}return _=Ws,Ws=!1,_}function Fr(e,t,n){var a=t.updateQueue;if(a=a!==null?a.lastEffect:null,a!==null){var i=a=a.next;do{if((i.tag&e)===e){var o=i.destroy;i.destroy=void 0,o!==void 0&&Oi(t,n,o)}i=i.next}while(i!==a)}}function _a(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var n=t=t.next;do{if((n.tag&e)===e){var a=n.create;n.destroy=a()}n=n.next}while(n!==t)}}function Wi(e){var t=e.ref;if(t!==null){var n=e.stateNode;switch(e.tag){case 5:e=n;break;default:e=n}typeof t=="function"?t(e):t.current=e}}function Zd(e){var t=e.alternate;t!==null&&(e.alternate=null,Zd(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[He],delete t[Qr],delete t[zi],delete t[op],delete t[sp])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Jd(e){return e.tag===5||e.tag===3||e.tag===4}function Ys(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Jd(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Yi(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.nodeType===8?n.parentNode.insertBefore(e,t):n.insertBefore(e,t):(n.nodeType===8?(t=n.parentNode,t.insertBefore(e,n)):(t=n,t.appendChild(e)),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=$n));else if(a!==4&&(e=e.child,e!==null))for(Yi(e,t,n),e=e.sibling;e!==null;)Yi(e,t,n),e=e.sibling}function Vi(e,t,n){var a=e.tag;if(a===5||a===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(a!==4&&(e=e.child,e!==null))for(Vi(e,t,n),e=e.sibling;e!==null;)Vi(e,t,n),e=e.sibling}var se=null,Ae=!1;function ot(e,t,n){for(n=n.child;n!==null;)ec(e,t,n),n=n.sibling}function ec(e,t,n){if(qe&&typeof qe.onCommitFiberUnmount=="function")try{qe.onCommitFiberUnmount(ua,n)}catch{}switch(n.tag){case 5:pe||Jt(n,t);case 6:var a=se,i=Ae;se=null,ot(e,t,n),se=a,Ae=i,se!==null&&(Ae?(e=se,n=n.stateNode,e.nodeType===8?e.parentNode.removeChild(n):e.removeChild(n)):se.removeChild(n.stateNode));break;case 18:se!==null&&(Ae?(e=se,n=n.stateNode,e.nodeType===8?Va(e.parentNode,n):e.nodeType===1&&Va(e,n),Vr(e)):Va(se,n.stateNode));break;case 4:a=se,i=Ae,se=n.stateNode.containerInfo,Ae=!0,ot(e,t,n),se=a,Ae=i;break;case 0:case 11:case 14:case 15:if(!pe&&(a=n.updateQueue,a!==null&&(a=a.lastEffect,a!==null))){i=a=a.next;do{var o=i,s=o.destroy;o=o.tag,s!==void 0&&(o&2||o&4)&&Oi(n,t,s),i=i.next}while(i!==a)}ot(e,t,n);break;case 1:if(!pe&&(Jt(n,t),a=n.stateNode,typeof a.componentWillUnmount=="function"))try{a.props=n.memoizedProps,a.state=n.memoizedState,a.componentWillUnmount()}catch(l){G(n,t,l)}ot(e,t,n);break;case 21:ot(e,t,n);break;case 22:n.mode&1?(pe=(a=pe)||n.memoizedState!==null,ot(e,t,n),pe=a):ot(e,t,n);break;default:ot(e,t,n)}}function Vs(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var n=e.stateNode;n===null&&(n=e.stateNode=new jp),t.forEach(function(a){var i=Tp.bind(null,e,a);n.has(a)||(n.add(a),a.then(i,i))})}}function Ie(e,t){var n=t.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a];try{var o=e,s=t,l=s;e:for(;l!==null;){switch(l.tag){case 5:se=l.stateNode,Ae=!1;break e;case 3:se=l.stateNode.containerInfo,Ae=!0;break e;case 4:se=l.stateNode.containerInfo,Ae=!0;break e}l=l.return}if(se===null)throw Error(N(160));ec(o,s,i),se=null,Ae=!1;var d=i.alternate;d!==null&&(d.return=null),i.return=null}catch(c){G(i,t,c)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)tc(t,e),t=t.sibling}function tc(e,t){var n=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(Ie(t,e),Ye(e),a&4){try{Fr(3,e,e.return),_a(3,e)}catch(j){G(e,e.return,j)}try{Fr(5,e,e.return)}catch(j){G(e,e.return,j)}}break;case 1:Ie(t,e),Ye(e),a&512&&n!==null&&Jt(n,n.return);break;case 5:if(Ie(t,e),Ye(e),a&512&&n!==null&&Jt(n,n.return),e.flags&32){var i=e.stateNode;try{Ur(i,"")}catch(j){G(e,e.return,j)}}if(a&4&&(i=e.stateNode,i!=null)){var o=e.memoizedProps,s=n!==null?n.memoizedProps:o,l=e.type,d=e.updateQueue;if(e.updateQueue=null,d!==null)try{l==="input"&&o.type==="radio"&&o.name!=null&&jl(i,o),hi(l,s);var c=hi(l,o);for(s=0;s<d.length;s+=2){var g=d[s],h=d[s+1];g==="style"?zl(i,h):g==="dangerouslySetInnerHTML"?Cl(i,h):g==="children"?Ur(i,h):to(i,g,h,c)}switch(l){case"input":di(i,o);break;case"textarea":kl(i,o);break;case"select":var m=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!o.multiple;var b=o.value;b!=null?tr(i,!!o.multiple,b,!1):m!==!!o.multiple&&(o.defaultValue!=null?tr(i,!!o.multiple,o.defaultValue,!0):tr(i,!!o.multiple,o.multiple?[]:"",!1))}i[Qr]=o}catch(j){G(e,e.return,j)}}break;case 6:if(Ie(t,e),Ye(e),a&4){if(e.stateNode===null)throw Error(N(162));i=e.stateNode,o=e.memoizedProps;try{i.nodeValue=o}catch(j){G(e,e.return,j)}}break;case 3:if(Ie(t,e),Ye(e),a&4&&n!==null&&n.memoizedState.isDehydrated)try{Vr(t.containerInfo)}catch(j){G(e,e.return,j)}break;case 4:Ie(t,e),Ye(e);break;case 13:Ie(t,e),Ye(e),i=e.child,i.flags&8192&&(o=i.memoizedState!==null,i.stateNode.isHidden=o,!o||i.alternate!==null&&i.alternate.memoizedState!==null||(Io=X())),a&4&&Vs(e);break;case 22:if(g=n!==null&&n.memoizedState!==null,e.mode&1?(pe=(c=pe)||g,Ie(t,e),pe=c):Ie(t,e),Ye(e),a&8192){if(c=e.memoizedState!==null,(e.stateNode.isHidden=c)&&!g&&e.mode&1)for(M=e,g=e.child;g!==null;){for(h=M=g;M!==null;){switch(m=M,b=m.child,m.tag){case 0:case 11:case 14:case 15:Fr(4,m,m.return);break;case 1:Jt(m,m.return);var _=m.stateNode;if(typeof _.componentWillUnmount=="function"){a=m,n=m.return;try{t=a,_.props=t.memoizedProps,_.state=t.memoizedState,_.componentWillUnmount()}catch(j){G(a,n,j)}}break;case 5:Jt(m,m.return);break;case 22:if(m.memoizedState!==null){qs(h);continue}}b!==null?(b.return=m,M=b):qs(h)}g=g.sibling}e:for(g=null,h=e;;){if(h.tag===5){if(g===null){g=h;try{i=h.stateNode,c?(o=i.style,typeof o.setProperty=="function"?o.setProperty("display","none","important"):o.display="none"):(l=h.stateNode,d=h.memoizedProps.style,s=d!=null&&d.hasOwnProperty("display")?d.display:null,l.style.display=Sl("display",s))}catch(j){G(e,e.return,j)}}}else if(h.tag===6){if(g===null)try{h.stateNode.nodeValue=c?"":h.memoizedProps}catch(j){G(e,e.return,j)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===e)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===e)break e;for(;h.sibling===null;){if(h.return===null||h.return===e)break e;g===h&&(g=null),h=h.return}g===h&&(g=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:Ie(t,e),Ye(e),a&4&&Vs(e);break;case 21:break;default:Ie(t,e),Ye(e)}}function Ye(e){var t=e.flags;if(t&2){try{e:{for(var n=e.return;n!==null;){if(Jd(n)){var a=n;break e}n=n.return}throw Error(N(160))}switch(a.tag){case 5:var i=a.stateNode;a.flags&32&&(Ur(i,""),a.flags&=-33);var o=Ys(e);Vi(e,o,i);break;case 3:case 4:var s=a.stateNode.containerInfo,l=Ys(e);Yi(e,l,s);break;default:throw Error(N(161))}}catch(d){G(e,e.return,d)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Np(e,t,n){M=e,rc(e)}function rc(e,t,n){for(var a=(e.mode&1)!==0;M!==null;){var i=M,o=i.child;if(i.tag===22&&a){var s=i.memoizedState!==null||kn;if(!s){var l=i.alternate,d=l!==null&&l.memoizedState!==null||pe;l=kn;var c=pe;if(kn=s,(pe=d)&&!c)for(M=i;M!==null;)s=M,d=s.child,s.tag===22&&s.memoizedState!==null?$s(i):d!==null?(d.return=s,M=d):$s(i);for(;o!==null;)M=o,rc(o),o=o.sibling;M=i,kn=l,pe=c}Hs(e)}else i.subtreeFlags&8772&&o!==null?(o.return=i,M=o):Hs(e)}}function Hs(e){for(;M!==null;){var t=M;if(t.flags&8772){var n=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:pe||_a(5,t);break;case 1:var a=t.stateNode;if(t.flags&4&&!pe)if(n===null)a.componentDidMount();else{var i=t.elementType===t.type?n.memoizedProps:Fe(t.type,n.memoizedProps);a.componentDidUpdate(i,n.memoizedState,a.__reactInternalSnapshotBeforeUpdate)}var o=t.updateQueue;o!==null&&Ps(t,o,a);break;case 3:var s=t.updateQueue;if(s!==null){if(n=null,t.child!==null)switch(t.child.tag){case 5:n=t.child.stateNode;break;case 1:n=t.child.stateNode}Ps(t,s,n)}break;case 5:var l=t.stateNode;if(n===null&&t.flags&4){n=l;var d=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":d.autoFocus&&n.focus();break;case"img":d.src&&(n.src=d.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var c=t.alternate;if(c!==null){var g=c.memoizedState;if(g!==null){var h=g.dehydrated;h!==null&&Vr(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(N(163))}pe||t.flags&512&&Wi(t)}catch(m){G(t,t.return,m)}}if(t===e){M=null;break}if(n=t.sibling,n!==null){n.return=t.return,M=n;break}M=t.return}}function qs(e){for(;M!==null;){var t=M;if(t===e){M=null;break}var n=t.sibling;if(n!==null){n.return=t.return,M=n;break}M=t.return}}function $s(e){for(;M!==null;){var t=M;try{switch(t.tag){case 0:case 11:case 15:var n=t.return;try{_a(4,t)}catch(d){G(t,n,d)}break;case 1:var a=t.stateNode;if(typeof a.componentDidMount=="function"){var i=t.return;try{a.componentDidMount()}catch(d){G(t,i,d)}}var o=t.return;try{Wi(t)}catch(d){G(t,o,d)}break;case 5:var s=t.return;try{Wi(t)}catch(d){G(t,s,d)}}}catch(d){G(t,t.return,d)}if(t===e){M=null;break}var l=t.sibling;if(l!==null){l.return=t.return,M=l;break}M=t.return}}var Cp=Math.ceil,aa=it.ReactCurrentDispatcher,To=it.ReactCurrentOwner,Me=it.ReactCurrentBatchConfig,B=0,ae=null,Z=null,le=0,je=0,er=kt(0),ee=0,tn=null,Bt=0,ba=0,Ro=0,Ar=null,ve=null,Io=0,mr=1/0,Qe=null,ia=!1,Hi=null,vt=null,Nn=!1,pt=null,oa=0,Br=0,qi=null,Fn=-1,An=0;function ge(){return B&6?X():Fn!==-1?Fn:Fn=X()}function _t(e){return e.mode&1?B&2&&le!==0?le&-le:dp.transition!==null?(An===0&&(An=Ul()),An):(e=D,e!==0||(e=window.event,e=e===void 0?16:$l(e.type)),e):1}function Ue(e,t,n,a){if(50<Br)throw Br=0,qi=null,Error(N(185));nn(e,n,a),(!(B&2)||e!==ae)&&(e===ae&&(!(B&2)&&(ba|=n),ee===4&&ct(e,le)),we(e,a),n===1&&B===0&&!(t.mode&1)&&(mr=X()+500,fa&&Nt()))}function we(e,t){var n=e.callbackNode;du(e,t);var a=Yn(e,e===ae?le:0);if(a===0)n!==null&&rs(n),e.callbackNode=null,e.callbackPriority=0;else if(t=a&-a,e.callbackPriority!==t){if(n!=null&&rs(n),t===1)e.tag===0?lp(Gs.bind(null,e)):pd(Gs.bind(null,e)),ap(function(){!(B&6)&&Nt()}),n=null;else{switch(Ol(a)){case 1:n=oo;break;case 4:n=Bl;break;case 16:n=Wn;break;case 536870912:n=Dl;break;default:n=Wn}n=cc(n,nc.bind(null,e))}e.callbackPriority=t,e.callbackNode=n}}function nc(e,t){if(Fn=-1,An=0,B&6)throw Error(N(327));var n=e.callbackNode;if(or()&&e.callbackNode!==n)return null;var a=Yn(e,e===ae?le:0);if(a===0)return null;if(a&30||a&e.expiredLanes||t)t=sa(e,a);else{t=a;var i=B;B|=2;var o=ic();(ae!==e||le!==t)&&(Qe=null,mr=X()+500,Tt(e,t));do try{Pp();break}catch(l){ac(e,l)}while(!0);bo(),aa.current=o,B=i,Z!==null?t=0:(ae=null,le=0,t=ee)}if(t!==0){if(t===2&&(i=_i(e),i!==0&&(a=i,t=$i(e,i))),t===1)throw n=tn,Tt(e,0),ct(e,a),we(e,X()),n;if(t===6)ct(e,a);else{if(i=e.current.alternate,!(a&30)&&!Sp(i)&&(t=sa(e,a),t===2&&(o=_i(e),o!==0&&(a=o,t=$i(e,o))),t===1))throw n=tn,Tt(e,0),ct(e,a),we(e,X()),n;switch(e.finishedWork=i,e.finishedLanes=a,t){case 0:case 1:throw Error(N(345));case 2:Pt(e,ve,Qe);break;case 3:if(ct(e,a),(a&130023424)===a&&(t=Io+500-X(),10<t)){if(Yn(e,0)!==0)break;if(i=e.suspendedLanes,(i&a)!==a){ge(),e.pingedLanes|=e.suspendedLanes&i;break}e.timeoutHandle=Si(Pt.bind(null,e,ve,Qe),t);break}Pt(e,ve,Qe);break;case 4:if(ct(e,a),(a&4194240)===a)break;for(t=e.eventTimes,i=-1;0<a;){var s=31-De(a);o=1<<s,s=t[s],s>i&&(i=s),a&=~o}if(a=i,a=X()-a,a=(120>a?120:480>a?480:1080>a?1080:1920>a?1920:3e3>a?3e3:4320>a?4320:1960*Cp(a/1960))-a,10<a){e.timeoutHandle=Si(Pt.bind(null,e,ve,Qe),a);break}Pt(e,ve,Qe);break;case 5:Pt(e,ve,Qe);break;default:throw Error(N(329))}}}return we(e,X()),e.callbackNode===n?nc.bind(null,e):null}function $i(e,t){var n=Ar;return e.current.memoizedState.isDehydrated&&(Tt(e,t).flags|=256),e=sa(e,t),e!==2&&(t=ve,ve=n,t!==null&&Gi(t)),e}function Gi(e){ve===null?ve=e:ve.push.apply(ve,e)}function Sp(e){for(var t=e;;){if(t.flags&16384){var n=t.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var a=0;a<n.length;a++){var i=n[a],o=i.getSnapshot;i=i.value;try{if(!We(o(),i))return!1}catch{return!1}}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function ct(e,t){for(t&=~Ro,t&=~ba,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var n=31-De(t),a=1<<n;e[n]=-1,t&=~a}}function Gs(e){if(B&6)throw Error(N(327));or();var t=Yn(e,0);if(!(t&1))return we(e,X()),null;var n=sa(e,t);if(e.tag!==0&&n===2){var a=_i(e);a!==0&&(t=a,n=$i(e,a))}if(n===1)throw n=tn,Tt(e,0),ct(e,t),we(e,X()),n;if(n===6)throw Error(N(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,Pt(e,ve,Qe),we(e,X()),null}function Fo(e,t){var n=B;B|=1;try{return e(t)}finally{B=n,B===0&&(mr=X()+500,fa&&Nt())}}function Dt(e){pt!==null&&pt.tag===0&&!(B&6)&&or();var t=B;B|=1;var n=Me.transition,a=D;try{if(Me.transition=null,D=1,e)return e()}finally{D=a,Me.transition=n,B=t,!(B&6)&&Nt()}}function Ao(){je=er.current,W(er)}function Tt(e,t){e.finishedWork=null,e.finishedLanes=0;var n=e.timeoutHandle;if(n!==-1&&(e.timeoutHandle=-1,np(n)),Z!==null)for(n=Z.return;n!==null;){var a=n;switch(xo(a),a.tag){case 1:a=a.type.childContextTypes,a!=null&&Gn();break;case 3:ur(),W(be),W(me),Co();break;case 5:No(a);break;case 4:ur();break;case 13:W(H);break;case 19:W(H);break;case 10:yo(a.type._context);break;case 22:case 23:Ao()}n=n.return}if(ae=e,Z=e=bt(e.current,null),le=je=t,ee=0,tn=null,Ro=ba=Bt=0,ve=Ar=null,Et!==null){for(t=0;t<Et.length;t++)if(n=Et[t],a=n.interleaved,a!==null){n.interleaved=null;var i=a.next,o=n.pending;if(o!==null){var s=o.next;o.next=i,a.next=s}n.pending=a}Et=null}return e}function ac(e,t){do{var n=Z;try{if(bo(),Tn.current=na,ra){for(var a=q.memoizedState;a!==null;){var i=a.queue;i!==null&&(i.pending=null),a=a.next}ra=!1}if(At=0,re=J=q=null,Ir=!1,Zr=0,To.current=null,n===null||n.return===null){ee=1,tn=t,Z=null;break}e:{var o=e,s=n.return,l=n,d=t;if(t=le,l.flags|=32768,d!==null&&typeof d=="object"&&typeof d.then=="function"){var c=d,g=l,h=g.tag;if(!(g.mode&1)&&(h===0||h===11||h===15)){var m=g.alternate;m?(g.updateQueue=m.updateQueue,g.memoizedState=m.memoizedState,g.lanes=m.lanes):(g.updateQueue=null,g.memoizedState=null)}var b=Is(s);if(b!==null){b.flags&=-257,Fs(b,s,l,o,t),b.mode&1&&Rs(o,c,t),t=b,d=c;var _=t.updateQueue;if(_===null){var j=new Set;j.add(d),t.updateQueue=j}else _.add(d);break e}else{if(!(t&1)){Rs(o,c,t),Bo();break e}d=Error(N(426))}}else if(V&&l.mode&1){var C=Is(s);if(C!==null){!(C.flags&65536)&&(C.flags|=256),Fs(C,s,l,o,t),vo(pr(d,l));break e}}o=d=pr(d,l),ee!==4&&(ee=2),Ar===null?Ar=[o]:Ar.push(o),o=s;do{switch(o.tag){case 3:o.flags|=65536,t&=-t,o.lanes|=t;var p=Od(o,d,t);zs(o,p);break e;case 1:l=d;var u=o.type,f=o.stateNode;if(!(o.flags&128)&&(typeof u.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(vt===null||!vt.has(f)))){o.flags|=65536,t&=-t,o.lanes|=t;var y=Wd(o,l,t);zs(o,y);break e}}o=o.return}while(o!==null)}sc(n)}catch(P){t=P,Z===n&&n!==null&&(Z=n=n.return);continue}break}while(!0)}function ic(){var e=aa.current;return aa.current=na,e===null?na:e}function Bo(){(ee===0||ee===3||ee===2)&&(ee=4),ae===null||!(Bt&268435455)&&!(ba&268435455)||ct(ae,le)}function sa(e,t){var n=B;B|=2;var a=ic();(ae!==e||le!==t)&&(Qe=null,Tt(e,t));do try{zp();break}catch(i){ac(e,i)}while(!0);if(bo(),B=n,aa.current=a,Z!==null)throw Error(N(261));return ae=null,le=0,ee}function zp(){for(;Z!==null;)oc(Z)}function Pp(){for(;Z!==null&&!eu();)oc(Z)}function oc(e){var t=dc(e.alternate,e,je);e.memoizedProps=e.pendingProps,t===null?sc(e):Z=t,To.current=null}function sc(e){var t=e;do{var n=t.alternate;if(e=t.return,t.flags&32768){if(n=wp(n,t),n!==null){n.flags&=32767,Z=n;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{ee=6,Z=null;return}}else if(n=yp(n,t,je),n!==null){Z=n;return}if(t=t.sibling,t!==null){Z=t;return}Z=t=e}while(t!==null);ee===0&&(ee=5)}function Pt(e,t,n){var a=D,i=Me.transition;try{Me.transition=null,D=1,Lp(e,t,n,a)}finally{Me.transition=i,D=a}return null}function Lp(e,t,n,a){do or();while(pt!==null);if(B&6)throw Error(N(327));n=e.finishedWork;var i=e.finishedLanes;if(n===null)return null;if(e.finishedWork=null,e.finishedLanes=0,n===e.current)throw Error(N(177));e.callbackNode=null,e.callbackPriority=0;var o=n.lanes|n.childLanes;if(cu(e,o),e===ae&&(Z=ae=null,le=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Nn||(Nn=!0,cc(Wn,function(){return or(),null})),o=(n.flags&15990)!==0,n.subtreeFlags&15990||o){o=Me.transition,Me.transition=null;var s=D;D=1;var l=B;B|=4,To.current=null,kp(e,n),tc(n,e),Ku(Ni),Vn=!!ki,Ni=ki=null,e.current=n,Np(n),tu(),B=l,D=s,Me.transition=o}else e.current=n;if(Nn&&(Nn=!1,pt=e,oa=i),o=e.pendingLanes,o===0&&(vt=null),au(n.stateNode),we(e,X()),t!==null)for(a=e.onRecoverableError,n=0;n<t.length;n++)i=t[n],a(i.value,{componentStack:i.stack,digest:i.digest});if(ia)throw ia=!1,e=Hi,Hi=null,e;return oa&1&&e.tag!==0&&or(),o=e.pendingLanes,o&1?e===qi?Br++:(Br=0,qi=e):Br=0,Nt(),null}function or(){if(pt!==null){var e=Ol(oa),t=Me.transition,n=D;try{if(Me.transition=null,D=16>e?16:e,pt===null)var a=!1;else{if(e=pt,pt=null,oa=0,B&6)throw Error(N(331));var i=B;for(B|=4,M=e.current;M!==null;){var o=M,s=o.child;if(M.flags&16){var l=o.deletions;if(l!==null){for(var d=0;d<l.length;d++){var c=l[d];for(M=c;M!==null;){var g=M;switch(g.tag){case 0:case 11:case 15:Fr(8,g,o)}var h=g.child;if(h!==null)h.return=g,M=h;else for(;M!==null;){g=M;var m=g.sibling,b=g.return;if(Zd(g),g===c){M=null;break}if(m!==null){m.return=b,M=m;break}M=b}}}var _=o.alternate;if(_!==null){var j=_.child;if(j!==null){_.child=null;do{var C=j.sibling;j.sibling=null,j=C}while(j!==null)}}M=o}}if(o.subtreeFlags&2064&&s!==null)s.return=o,M=s;else e:for(;M!==null;){if(o=M,o.flags&2048)switch(o.tag){case 0:case 11:case 15:Fr(9,o,o.return)}var p=o.sibling;if(p!==null){p.return=o.return,M=p;break e}M=o.return}}var u=e.current;for(M=u;M!==null;){s=M;var f=s.child;if(s.subtreeFlags&2064&&f!==null)f.return=s,M=f;else e:for(s=u;M!==null;){if(l=M,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:_a(9,l)}}catch(P){G(l,l.return,P)}if(l===s){M=null;break e}var y=l.sibling;if(y!==null){y.return=l.return,M=y;break e}M=l.return}}if(B=i,Nt(),qe&&typeof qe.onPostCommitFiberRoot=="function")try{qe.onPostCommitFiberRoot(ua,e)}catch{}a=!0}return a}finally{D=n,Me.transition=t}}return!1}function Qs(e,t,n){t=pr(n,t),t=Od(e,t,1),e=xt(e,t,1),t=ge(),e!==null&&(nn(e,1,t),we(e,t))}function G(e,t,n){if(e.tag===3)Qs(e,e,n);else for(;t!==null;){if(t.tag===3){Qs(t,e,n);break}else if(t.tag===1){var a=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(vt===null||!vt.has(a))){e=pr(n,e),e=Wd(t,e,1),t=xt(t,e,1),e=ge(),t!==null&&(nn(t,1,e),we(t,e));break}}t=t.return}}function Ep(e,t,n){var a=e.pingCache;a!==null&&a.delete(t),t=ge(),e.pingedLanes|=e.suspendedLanes&n,ae===e&&(le&n)===n&&(ee===4||ee===3&&(le&130023424)===le&&500>X()-Io?Tt(e,0):Ro|=n),we(e,t)}function lc(e,t){t===0&&(e.mode&1?(t=gn,gn<<=1,!(gn&130023424)&&(gn=4194304)):t=1);var n=ge();e=nt(e,t),e!==null&&(nn(e,t,n),we(e,n))}function Mp(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),lc(e,n)}function Tp(e,t){var n=0;switch(e.tag){case 13:var a=e.stateNode,i=e.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=e.stateNode;break;default:throw Error(N(314))}a!==null&&a.delete(t),lc(e,n)}var dc;dc=function(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps||be.current)_e=!0;else{if(!(e.lanes&n)&&!(t.flags&128))return _e=!1,bp(e,t,n);_e=!!(e.flags&131072)}else _e=!1,V&&t.flags&1048576&&md(t,Xn,t.index);switch(t.lanes=0,t.tag){case 2:var a=t.type;In(e,t),e=t.pendingProps;var i=lr(t,me.current);ir(t,n),i=zo(null,t,a,e,i,n);var o=Po();return t.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,ye(a)?(o=!0,Qn(t)):o=!1,t.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,jo(t),i.updater=va,t.stateNode=i,i._reactInternals=t,Ri(t,a,e,n),t=Ai(null,t,a,!0,o,n)):(t.tag=0,V&&o&&fo(t),he(null,t,i,n),t=t.child),t;case 16:a=t.elementType;e:{switch(In(e,t),e=t.pendingProps,i=a._init,a=i(a._payload),t.type=a,i=t.tag=Ip(a),e=Fe(a,e),i){case 0:t=Fi(null,t,a,e,n);break e;case 1:t=Ds(null,t,a,e,n);break e;case 11:t=As(null,t,a,e,n);break e;case 14:t=Bs(null,t,a,Fe(a.type,e),n);break e}throw Error(N(306,a,""))}return t;case 0:return a=t.type,i=t.pendingProps,i=t.elementType===a?i:Fe(a,i),Fi(e,t,a,i,n);case 1:return a=t.type,i=t.pendingProps,i=t.elementType===a?i:Fe(a,i),Ds(e,t,a,i,n);case 3:e:{if(qd(t),e===null)throw Error(N(387));a=t.pendingProps,o=t.memoizedState,i=o.element,_d(e,t),ea(t,a,null,n);var s=t.memoizedState;if(a=s.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:s.cache,pendingSuspenseBoundaries:s.pendingSuspenseBoundaries,transitions:s.transitions},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){i=pr(Error(N(423)),t),t=Us(e,t,a,n,i);break e}else if(a!==i){i=pr(Error(N(424)),t),t=Us(e,t,a,n,i);break e}else for(ke=ft(t.stateNode.containerInfo.firstChild),Ne=t,V=!0,Be=null,n=xd(t,null,a,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(dr(),a===i){t=at(e,t,n);break e}he(e,t,a,n)}t=t.child}return t;case 5:return bd(t),e===null&&Ei(t),a=t.type,i=t.pendingProps,o=e!==null?e.memoizedProps:null,s=i.children,Ci(a,i)?s=null:o!==null&&Ci(a,o)&&(t.flags|=32),Hd(e,t),he(e,t,s,n),t.child;case 6:return e===null&&Ei(t),null;case 13:return $d(e,t,n);case 4:return ko(t,t.stateNode.containerInfo),a=t.pendingProps,e===null?t.child=cr(t,null,a,n):he(e,t,a,n),t.child;case 11:return a=t.type,i=t.pendingProps,i=t.elementType===a?i:Fe(a,i),As(e,t,a,i,n);case 7:return he(e,t,t.pendingProps,n),t.child;case 8:return he(e,t,t.pendingProps.children,n),t.child;case 12:return he(e,t,t.pendingProps.children,n),t.child;case 10:e:{if(a=t.type._context,i=t.pendingProps,o=t.memoizedProps,s=i.value,U(Zn,a._currentValue),a._currentValue=s,o!==null)if(We(o.value,s)){if(o.children===i.children&&!be.current){t=at(e,t,n);break e}}else for(o=t.child,o!==null&&(o.return=t);o!==null;){var l=o.dependencies;if(l!==null){s=o.child;for(var d=l.firstContext;d!==null;){if(d.context===a){if(o.tag===1){d=et(-1,n&-n),d.tag=2;var c=o.updateQueue;if(c!==null){c=c.shared;var g=c.pending;g===null?d.next=d:(d.next=g.next,g.next=d),c.pending=d}}o.lanes|=n,d=o.alternate,d!==null&&(d.lanes|=n),Mi(o.return,n,t),l.lanes|=n;break}d=d.next}}else if(o.tag===10)s=o.type===t.type?null:o.child;else if(o.tag===18){if(s=o.return,s===null)throw Error(N(341));s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),Mi(s,n,t),s=o.sibling}else s=o.child;if(s!==null)s.return=o;else for(s=o;s!==null;){if(s===t){s=null;break}if(o=s.sibling,o!==null){o.return=s.return,s=o;break}s=s.return}o=s}he(e,t,i.children,n),t=t.child}return t;case 9:return i=t.type,a=t.pendingProps.children,ir(t,n),i=Te(i),a=a(i),t.flags|=1,he(e,t,a,n),t.child;case 14:return a=t.type,i=Fe(a,t.pendingProps),i=Fe(a.type,i),Bs(e,t,a,i,n);case 15:return Yd(e,t,t.type,t.pendingProps,n);case 17:return a=t.type,i=t.pendingProps,i=t.elementType===a?i:Fe(a,i),In(e,t),t.tag=1,ye(a)?(e=!0,Qn(t)):e=!1,ir(t,n),Ud(t,a,i),Ri(t,a,i,n),Ai(null,t,a,!0,e,n);case 19:return Gd(e,t,n);case 22:return Vd(e,t,n)}throw Error(N(156,t.tag))};function cc(e,t){return Al(e,t)}function Rp(e,t,n,a){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ee(e,t,n,a){return new Rp(e,t,n,a)}function Do(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ip(e){if(typeof e=="function")return Do(e)?1:0;if(e!=null){if(e=e.$$typeof,e===no)return 11;if(e===ao)return 14}return 2}function bt(e,t){var n=e.alternate;return n===null?(n=Ee(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&14680064,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n}function Bn(e,t,n,a,i,o){var s=2;if(a=e,typeof e=="function")Do(e)&&(s=1);else if(typeof e=="string")s=5;else e:switch(e){case Vt:return Rt(n.children,i,o,t);case ro:s=8,i|=8;break;case ai:return e=Ee(12,n,t,i|2),e.elementType=ai,e.lanes=o,e;case ii:return e=Ee(13,n,t,i),e.elementType=ii,e.lanes=o,e;case oi:return e=Ee(19,n,t,i),e.elementType=oi,e.lanes=o,e;case bl:return ya(n,i,o,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case vl:s=10;break e;case _l:s=9;break e;case no:s=11;break e;case ao:s=14;break e;case st:s=16,a=null;break e}throw Error(N(130,e==null?e:typeof e,""))}return t=Ee(s,n,t,i),t.elementType=e,t.type=a,t.lanes=o,t}function Rt(e,t,n,a){return e=Ee(7,e,a,t),e.lanes=n,e}function ya(e,t,n,a){return e=Ee(22,e,a,t),e.elementType=bl,e.lanes=n,e.stateNode={isHidden:!1},e}function Za(e,t,n){return e=Ee(6,e,null,t),e.lanes=n,e}function Ja(e,t,n){return t=Ee(4,e.children!==null?e.children:[],e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Fp(e,t,n,a,i){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ta(0),this.expirationTimes=Ta(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ta(0),this.identifierPrefix=a,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Uo(e,t,n,a,i,o,s,l,d){return e=new Fp(e,t,n,l,d),t===1?(t=1,o===!0&&(t|=8)):t=0,o=Ee(3,null,null,t),e.current=o,o.stateNode=e,o.memoizedState={element:a,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},jo(o),e}function Ap(e,t,n){var a=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Yt,key:a==null?null:""+a,children:e,containerInfo:t,implementation:n}}function uc(e){if(!e)return wt;e=e._reactInternals;e:{if(Ot(e)!==e||e.tag!==1)throw Error(N(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(ye(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(N(171))}if(e.tag===1){var n=e.type;if(ye(n))return ud(e,n,t)}return t}function pc(e,t,n,a,i,o,s,l,d){return e=Uo(n,a,!0,e,i,o,s,l,d),e.context=uc(null),n=e.current,a=ge(),i=_t(n),o=et(a,i),o.callback=t??null,xt(n,o,i),e.current.lanes=i,nn(e,i,a),we(e,a),e}function wa(e,t,n,a){var i=t.current,o=ge(),s=_t(i);return n=uc(n),t.context===null?t.context=n:t.pendingContext=n,t=et(o,s),t.payload={element:e},a=a===void 0?null:a,a!==null&&(t.callback=a),e=xt(i,t,s),e!==null&&(Ue(e,i,s,o),Mn(e,i,s)),s}function la(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ks(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function Oo(e,t){Ks(e,t),(e=e.alternate)&&Ks(e,t)}function Bp(){return null}var mc=typeof reportError=="function"?reportError:function(e){console.error(e)};function Wo(e){this._internalRoot=e}ja.prototype.render=Wo.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(N(409));wa(e,t,null,null)};ja.prototype.unmount=Wo.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Dt(function(){wa(null,e,null,null)}),t[rt]=null}};function ja(e){this._internalRoot=e}ja.prototype.unstable_scheduleHydration=function(e){if(e){var t=Vl();e={blockedOn:null,target:e,priority:t};for(var n=0;n<dt.length&&t!==0&&t<dt[n].priority;n++);dt.splice(n,0,e),n===0&&ql(e)}};function Yo(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ka(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Xs(){}function Dp(e,t,n,a,i){if(i){if(typeof a=="function"){var o=a;a=function(){var c=la(s);o.call(c)}}var s=pc(t,a,e,0,null,!1,!1,"",Xs);return e._reactRootContainer=s,e[rt]=s.current,$r(e.nodeType===8?e.parentNode:e),Dt(),s}for(;i=e.lastChild;)e.removeChild(i);if(typeof a=="function"){var l=a;a=function(){var c=la(d);l.call(c)}}var d=Uo(e,0,!1,null,null,!1,!1,"",Xs);return e._reactRootContainer=d,e[rt]=d.current,$r(e.nodeType===8?e.parentNode:e),Dt(function(){wa(t,d,n,a)}),d}function Na(e,t,n,a,i){var o=n._reactRootContainer;if(o){var s=o;if(typeof i=="function"){var l=i;i=function(){var d=la(s);l.call(d)}}wa(t,s,e,i)}else s=Dp(n,t,e,i,a);return la(s)}Wl=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var n=zr(t.pendingLanes);n!==0&&(so(t,n|1),we(t,X()),!(B&6)&&(mr=X()+500,Nt()))}break;case 13:Dt(function(){var a=nt(e,1);if(a!==null){var i=ge();Ue(a,e,1,i)}}),Oo(e,1)}};lo=function(e){if(e.tag===13){var t=nt(e,134217728);if(t!==null){var n=ge();Ue(t,e,134217728,n)}Oo(e,134217728)}};Yl=function(e){if(e.tag===13){var t=_t(e),n=nt(e,t);if(n!==null){var a=ge();Ue(n,e,t,a)}Oo(e,t)}};Vl=function(){return D};Hl=function(e,t){var n=D;try{return D=e,t()}finally{D=n}};fi=function(e,t,n){switch(t){case"input":if(di(e,n),t=n.name,n.type==="radio"&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<n.length;t++){var a=n[t];if(a!==e&&a.form===e.form){var i=ga(a);if(!i)throw Error(N(90));wl(a),di(a,i)}}}break;case"textarea":kl(e,n);break;case"select":t=n.value,t!=null&&tr(e,!!n.multiple,t,!1)}};El=Fo;Ml=Dt;var Up={usingClientEntryPoint:!1,Events:[on,Gt,ga,Pl,Ll,Fo]},Nr={findFiberByHostInstance:Lt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Op={bundleType:Nr.bundleType,version:Nr.version,rendererPackageName:Nr.rendererPackageName,rendererConfig:Nr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:it.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=Il(e),e===null?null:e.stateNode},findFiberByHostInstance:Nr.findFiberByHostInstance||Bp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cn=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cn.isDisabled&&Cn.supportsFiber)try{ua=Cn.inject(Op),qe=Cn}catch{}}Se.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Up;Se.createPortal=function(e,t){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yo(t))throw Error(N(200));return Ap(e,t,null,n)};Se.createRoot=function(e,t){if(!Yo(e))throw Error(N(299));var n=!1,a="",i=mc;return t!=null&&(t.unstable_strictMode===!0&&(n=!0),t.identifierPrefix!==void 0&&(a=t.identifierPrefix),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Uo(e,1,!1,null,null,n,!1,a,i),e[rt]=t.current,$r(e.nodeType===8?e.parentNode:e),new Wo(t)};Se.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(N(188)):(e=Object.keys(e).join(","),Error(N(268,e)));return e=Il(t),e=e===null?null:e.stateNode,e};Se.flushSync=function(e){return Dt(e)};Se.hydrate=function(e,t,n){if(!ka(t))throw Error(N(200));return Na(null,e,t,!0,n)};Se.hydrateRoot=function(e,t,n){if(!Yo(e))throw Error(N(405));var a=n!=null&&n.hydratedSources||null,i=!1,o="",s=mc;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(o=n.identifierPrefix),n.onRecoverableError!==void 0&&(s=n.onRecoverableError)),t=pc(t,null,e,1,n??null,i,!1,o,s),e[rt]=t.current,$r(e),a)for(e=0;e<a.length;e++)n=a[e],i=n._getVersion,i=i(n._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[n,i]:t.mutableSourceEagerHydrationData.push(n,i);return new ja(t)};Se.render=function(e,t,n){if(!ka(t))throw Error(N(200));return Na(null,e,t,!1,n)};Se.unmountComponentAtNode=function(e){if(!ka(e))throw Error(N(40));return e._reactRootContainer?(Dt(function(){Na(null,null,e,!1,function(){e._reactRootContainer=null,e[rt]=null})}),!0):!1};Se.unstable_batchedUpdates=Fo;Se.unstable_renderSubtreeIntoContainer=function(e,t,n,a){if(!ka(n))throw Error(N(200));if(e==null||e._reactInternals===void 0)throw Error(N(38));return Na(e,t,n,!1,a)};Se.version="18.3.1-next-f1338f8080-20240426";function hc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(hc)}catch(e){console.error(e)}}hc(),hl.exports=Se;var Wp=hl.exports,Zs=Wp;ri.createRoot=Zs.createRoot,ri.hydrateRoot=Zs.hydrateRoot;const Yp=[{email:"user@gmail.com",password:"user123!",role:"user",name:"User"},{email:"petatt@gmail.com",password:"petatt123!",role:"grommer_attendant",name:"Pet Attendant"},{email:"petgroom@gmail.com",password:"petgroom123!",role:"grommer_attendant",name:"Pet Groomer"},{email:"frontdesk@gmail.com",password:"frontdesk123!",role:"frontdesk",name:"Frontdesk"},{email:"manager@gmail.com",password:"manager123!",role:"manager",name:"Manager"},{email:"pawsitivepethotel@gmail.com",password:"SecurePassword123!",role:"bussowner",name:"Business Owner"}];function Vp(e,t){return Yp.find(a=>a.email.toLowerCase()===e.toLowerCase()&&a.password===t)||null}const Hp=({onSwitchToSignUp:e,onSwitchToLanding:t,onLoginSuccess:n})=>{const[a,i]=w.useState(""),[o,s]=w.useState(""),[l,d]=w.useState(""),[c,g]=w.useState(!1),[h,m]=w.useState(!1),[b,_]=w.useState(!1);w.useEffect(()=>{const p=setTimeout(()=>_(!0),50);return()=>clearTimeout(p)},[]);const j=p=>{if(p.preventDefault(),d(""),!a.trim()||!o.trim()){d("Please fill in all required fields.");return}if(n){const u=Vp(a,o);u?n(u):d("Invalid email or password.")}},C=[{icon:"home",text:"Boutique Stays"},{icon:"heart",text:"Professional Care"},{icon:"smile",text:"Happy Tails"}];return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"login-page",children:[r.jsxs("div",{className:"login-page__left",onClick:t,style:{cursor:"pointer"},children:[r.jsxs("div",{className:"login-page__blobs",children:[r.jsx("div",{className:"login-page__blob login-page__blob--1"}),r.jsx("div",{className:"login-page__blob login-page__blob--2"}),r.jsx("div",{className:"login-page__blob login-page__blob--3"})]}),r.jsxs("div",{className:"login-page__logo-wrap",children:[r.jsx("img",{src:"/logo.png",alt:"Pawsitive Logo",className:"login-page__logo"}),r.jsx("p",{className:"login-page__tagline",children:"Where Every Paw is Family"})]}),r.jsx("div",{className:"login-page__features",children:C.map((p,u)=>r.jsxs("div",{className:"login-page__feature",children:[r.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[p.icon==="home"&&r.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),p.icon==="home"&&r.jsx("polyline",{points:"9 22 9 12 15 12 15 22"}),p.icon==="heart"&&r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"}),p.icon==="smile"&&r.jsx("circle",{cx:"12",cy:"12",r:"10"}),p.icon==="smile"&&r.jsx("path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}),p.icon==="smile"&&r.jsx("line",{x1:"9",y1:"9",x2:"9.01",y2:"9"}),p.icon==="smile"&&r.jsx("line",{x1:"15",y1:"9",x2:"15.01",y2:"9"})]}),p.text]},u))})]}),r.jsx("div",{className:"login-page__right",children:r.jsxs("div",{className:`login-page__card ${b?"is-loaded":""}`,children:[r.jsx("button",{className:"login-page__back",onClick:t,"aria-label":"Go back",children:r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),r.jsx("polyline",{points:"12 19 5 12 12 5"})]})}),r.jsxs("div",{className:"login-page__header",children:[r.jsx("h2",{className:"login-page__title",children:"Welcome Back"}),r.jsx("p",{className:"login-page__subtitle",children:"Sign in to continue your pet's journey"})]}),r.jsxs("form",{onSubmit:j,className:"login-page__form",children:[l&&r.jsx("div",{className:"login-page__error",children:l}),r.jsxs("div",{className:"login-page__field",children:[r.jsx("label",{className:"login-page__field-label",children:"Email"}),r.jsxs("div",{className:"login-page__field-inner",children:[r.jsxs("svg",{className:"login-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),r.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),r.jsx("input",{type:"email",placeholder:"Enter your email",className:"login-page__field-input",value:a,onChange:p=>i(p.target.value)})]})]}),r.jsxs("div",{className:"login-page__field",children:[r.jsx("label",{className:"login-page__field-label",children:"Password"}),r.jsxs("div",{className:"login-page__field-inner",children:[r.jsxs("svg",{className:"login-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),r.jsx("input",{type:c?"text":"password",placeholder:"Enter your password",className:"login-page__field-input",value:o,onChange:p=>s(p.target.value)}),r.jsx("svg",{className:"login-page__field-toggle",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>g(!c),children:c?r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24"}),r.jsx("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),r.jsx("path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),r.jsx("line",{x1:"2",x2:"22",y1:"2",y2:"22"})]})})]})]}),r.jsxs("div",{className:"login-page__remember",children:[r.jsxs("label",{className:"login-page__remember-label",children:[r.jsx("input",{type:"checkbox",className:"login-page__checkbox",checked:h,onChange:p=>m(p.target.checked)}),"Remember me"]}),r.jsx("a",{href:"#",className:"login-page__forgot",onClick:p=>p.preventDefault(),children:"Forgot Password?"})]}),r.jsx("button",{type:"submit",className:"login-page__button",children:"Sign In"})]}),r.jsx("div",{className:"login-page__or-divider",children:"or"}),r.jsxs("button",{type:"button",className:"login-page__google-btn",children:[r.jsxs("svg",{className:"login-page__google-icon",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:[r.jsx("path",{d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z",fill:"#4285F4"}),r.jsx("path",{d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",fill:"#34A853"}),r.jsx("path",{d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",fill:"#FBBC05"}),r.jsx("path",{d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",fill:"#EA4335"})]}),"Continue with Google"]}),r.jsx("hr",{className:"login-page__divider-line"}),r.jsxs("p",{className:"login-page__footer",children:["Don't have an account?"," ",r.jsx("a",{href:"#",className:"login-page__signup",onClick:p=>{p.preventDefault(),e()},children:"Sign Up"})]})]})})]})]})},qp=({onSwitchToLogin:e,onSwitchToLanding:t})=>{const[n,a]=w.useState(""),[i,o]=w.useState(""),[s,l]=w.useState(""),[d,c]=w.useState(""),[g,h]=w.useState(""),[m,b]=w.useState(!1),[_,j]=w.useState(!1),[C,p]=w.useState(!1),[u,f]=w.useState(!1);w.useEffect(()=>{const x=setTimeout(()=>f(!0),50);return()=>clearTimeout(x)},[]);const y=x=>{if(x.preventDefault(),h(""),!n.trim()||!i.trim()||!s.trim()||!d.trim()){h("Please fill in all required fields.");return}if(s!==d){h("Passwords do not match.");return}if(!C){h("Please agree to the Terms & Conditions.");return}},P=[{icon:"home",text:"Boutique Stays"},{icon:"heart",text:"Professional Care"},{icon:"smile",text:"Happy Tails"}];return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"signup-page",children:[r.jsxs("div",{className:"signup-page__left",onClick:t,style:{cursor:"pointer"},children:[r.jsxs("div",{className:"signup-page__blobs",children:[r.jsx("div",{className:"signup-page__blob signup-page__blob--1"}),r.jsx("div",{className:"signup-page__blob signup-page__blob--2"}),r.jsx("div",{className:"signup-page__blob signup-page__blob--3"})]}),r.jsxs("div",{className:"signup-page__logo-wrap",children:[r.jsx("img",{src:"/logo.png",alt:"Pawsitive Logo",className:"signup-page__logo"}),r.jsx("p",{className:"signup-page__tagline",children:"Where Every Paw is Family"})]}),r.jsx("div",{className:"signup-page__features",children:P.map((x,v)=>r.jsxs("div",{className:"signup-page__feature",children:[r.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[x.icon==="home"&&r.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),x.icon==="home"&&r.jsx("polyline",{points:"9 22 9 12 15 12 15 22"}),x.icon==="heart"&&r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"}),x.icon==="smile"&&r.jsx("circle",{cx:"12",cy:"12",r:"10"}),x.icon==="smile"&&r.jsx("path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}),x.icon==="smile"&&r.jsx("line",{x1:"9",y1:"9",x2:"9.01",y2:"9"}),x.icon==="smile"&&r.jsx("line",{x1:"15",y1:"9",x2:"15.01",y2:"9"})]}),x.text]},v))})]}),r.jsx("div",{className:"signup-page__right",children:r.jsxs("div",{className:`signup-page__card ${u?"is-loaded":""}`,children:[r.jsx("button",{className:"signup-page__back",onClick:t,"aria-label":"Go back",children:r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),r.jsx("polyline",{points:"12 19 5 12 12 5"})]})}),r.jsxs("div",{className:"signup-page__header",children:[r.jsx("h2",{className:"signup-page__title",children:"Create Account"}),r.jsx("p",{className:"signup-page__subtitle",children:"Join the Pawsitive family today"})]}),r.jsxs("form",{onSubmit:y,className:"signup-page__form",children:[g&&r.jsx("div",{className:"signup-page__error",children:g}),r.jsxs("div",{className:"signup-page__field",children:[r.jsx("label",{className:"signup-page__field-label",children:"Email"}),r.jsxs("div",{className:"signup-page__field-inner",children:[r.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),r.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),r.jsx("input",{type:"email",placeholder:"Enter your email",className:"signup-page__field-input",value:n,onChange:x=>a(x.target.value)})]})]}),r.jsxs("div",{className:"signup-page__field",children:[r.jsx("label",{className:"signup-page__field-label",children:"Full Name"}),r.jsxs("div",{className:"signup-page__field-inner",children:[r.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),r.jsx("input",{type:"text",placeholder:"Enter your full name",className:"signup-page__field-input",value:i,onChange:x=>o(x.target.value)})]})]}),r.jsxs("div",{className:"signup-page__field",children:[r.jsx("label",{className:"signup-page__field-label",children:"Password"}),r.jsxs("div",{className:"signup-page__field-inner",children:[r.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),r.jsx("input",{type:m?"text":"password",placeholder:"Create a password",className:"signup-page__field-input",value:s,onChange:x=>l(x.target.value)}),r.jsx("svg",{className:"signup-page__field-toggle",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>b(!m),children:m?r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24"}),r.jsx("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),r.jsx("path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),r.jsx("line",{x1:"2",x2:"22",y1:"2",y2:"22"})]})})]})]}),r.jsxs("div",{className:"signup-page__field",children:[r.jsx("label",{className:"signup-page__field-label",children:"Confirm Password"}),r.jsxs("div",{className:"signup-page__field-inner",children:[r.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),r.jsx("input",{type:_?"text":"password",placeholder:"Re-enter your password",className:"signup-page__field-input",value:d,onChange:x=>c(x.target.value)}),r.jsx("svg",{className:"signup-page__field-toggle",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>j(!_),children:_?r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}),r.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):r.jsxs(r.Fragment,{children:[r.jsx("path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24"}),r.jsx("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),r.jsx("path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),r.jsx("line",{x1:"2",x2:"22",y1:"2",y2:"22"})]})})]})]}),r.jsxs("div",{className:"signup-page__terms",children:[r.jsx("input",{type:"checkbox",className:"signup-page__terms-checkbox",checked:C,onChange:x=>p(x.target.checked)}),r.jsxs("span",{className:"signup-page__terms-text",children:["I agree to the ",r.jsx("a",{href:"#",onClick:x=>x.preventDefault(),children:"Terms & Conditions"})," and ",r.jsx("a",{href:"#",onClick:x=>x.preventDefault(),children:"Privacy Policy"})]})]}),r.jsx("button",{type:"submit",className:"signup-page__button",children:"Create Account"})]}),r.jsx("div",{className:"signup-page__or-divider",children:"or"}),r.jsxs("button",{type:"button",className:"signup-page__google-btn",children:[r.jsxs("svg",{className:"signup-page__google-icon",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:[r.jsx("path",{d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z",fill:"#4285F4"}),r.jsx("path",{d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",fill:"#34A853"}),r.jsx("path",{d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",fill:"#FBBC05"}),r.jsx("path",{d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",fill:"#EA4335"})]}),"Continue with Google"]}),r.jsx("hr",{className:"signup-page__divider-line"}),r.jsxs("p",{className:"signup-page__footer",children:["Already have an account?"," ",r.jsx("a",{href:"#",className:"signup-page__login",onClick:x=>{x.preventDefault(),e()},children:"Log In"})]})]})})]})]})},$p=({onRequireAuth:e,onRequireSignUp:t,onGoToServices:n})=>{const a=[{name:"Vic Aquino",stars:5,text:"Diet Restrictions were followed, will definitely come back!"},{name:"Sally Tsui",stars:5,text:"Poppy can now do tricks!!! Thank you Pawsitive!"},{name:"Philip Gonzales",stars:5,text:"Always love the vets for taking care of my cats :)"},{name:"Patrick Guzman",stars:4,text:"My pet's essentials are bought here, can vouch!"},{name:"Romeo Jacobo",stars:5,text:"Booking services for my pets were quick and easy"},{name:"Troy Dela Cruz",stars:5,text:"Found my go-to groomers for my doggies !!!"}],i=[{title:"Pet Hotel",image:"/pethotel.png",desc:"A cozy home away from home with premium boarding and 24/7 staff monitoring.",icon:"hotel"},{title:"Pet Daycare",image:"/petdaycare.png",desc:"A fun, safe, and supervised daytime environment for your pet to play and socialize.",icon:"daycare"},{title:"Pet Grooming",image:"/petgrooming.png",desc:"Professional grooming to keep your pets looking and feeling their best.",icon:"groom"},{title:"Pet Training",image:"/pettraining.png",desc:"Expert trainers using positive reinforcement for lasting good behavior.",icon:"train"},{title:"Vet Consultation",image:"/vetconsultation.png",desc:"Licensed veterinarians providing compassionate, expert medical care.",icon:"vet"},{title:"Pet Essentials",image:"/essentials.png",desc:"High-quality food, toys, and supplies curated for your pet's needs.",icon:"shop"}],o=[{src:"/gallery1.png",alt:"Happy dogs playing"},{src:"/gallery2.png",alt:"Cat grooming session"},{src:"/gallery3.png",alt:"Vet checking a puppy"},{src:"/gallery4.png",alt:"Pet training class"}],s=[{num:"01",title:"Book a Visit",desc:"Schedule online or walk in — we're ready when you are.",icon:"calendar"},{num:"02",title:"Drop Off Your Pet",desc:"Our team greets your furry friend with warmth and care.",icon:"heart"},{num:"03",title:"Enjoy Peace of Mind",desc:"Receive updates and pick up a happy, healthy companion.",icon:"check"}],l=x=>{const v=["#0b3c3f","#c9a96e","#164f52","#d4a843","#2a6b6e","#b08d55"];let z=0;for(let S=0;S<x.length;S++)z=x.charCodeAt(S)+((z<<5)-z);return v[Math.abs(z)%v.length]},d=x=>x.split(" ").map(v=>v[0]).join("").slice(0,2).toUpperCase(),c=[{image:"/promo.png",alt:"Grand Opening",heading:"Head's Up, Pawrents!",text:r.jsxs(r.Fragment,{children:["Paw's Up! The Wait is Over! Celebrate our Grand Opening with ",r.jsx("strong",{children:"exclusive deals, paw casting, and new learnings"})," — an unforgettable day your furry family can't miss!"]}),btnText:"Learn More"},{image:"/promo2.png",alt:"Summer Grooming Sale",heading:"Summer Glow-Up!",text:r.jsxs(r.Fragment,{children:["Beat the heat with our ",r.jsx("strong",{children:"Summer Grooming Package"})," — 20% off full spa treatments for dogs and cats all season long!"]}),btnText:"Book Now"},{image:"/promo3.png",alt:"Referral Rewards",heading:"Refer & Reward",text:r.jsxs(r.Fragment,{children:["Invite a fellow pawrent and you both get ",r.jsx("strong",{children:"₱500 off"})," your next visit. The more friends, the more savings!"]}),btnText:"Invite Friends"},{image:"/promo4.png",alt:"Pawtel Weekend Stay",heading:"Weekend Paw-cation",text:r.jsxs(r.Fragment,{children:["Leave your worries behind! Enjoy a ",r.jsx("strong",{children:"free wellness check"})," with every 2-night stay at Pawtel this month."]}),btnText:"Reserve a Room"}],[g,h]=w.useState(0),[m,b]=w.useState(!0),[_,j]=w.useState(0),C=[{icon:"heart",title:"A Space that Feels Safe and Familiar",content:"We maintain our facility as a calm and welcoming space for pets to relax, play, and socialize on a steady routine."},{icon:"star",title:"A Lifestyle Destination for Pet Owners",content:"Our vision is to build a holistic and experience-driven place where pawbabies can spend meaningful time with our team and other pets. In the future, Pawsitive plans to expand with new experiences including transport service, wellness upgrades, and a companion lounge for pet owners."},{icon:"user",title:"A Capable Team They Can Rely On",content:"Our entire Pawsitive team cares for each furbaby with patience, attention, and genuine warmth. Whether it's routine care or more specific needs, the staff puts their best foot forward with joy and confidence."},{icon:"leaf",title:'A "Wellbeing First" Philosophy',content:"Everything we do begins with your pet's wellbeing. We follow consistent care and prioritize safety protocols, as well as keep pet owners updated should any concern arise."}],p=[...c,c[0]],u=()=>{h(x=>x>=c.length?x:x+1)};w.useEffect(()=>{const x=setInterval(u,5e3);return()=>clearInterval(x)},[]),w.useEffect(()=>{if(g===c.length){const x=setTimeout(()=>{b(!1),h(0)},500);return()=>clearTimeout(x)}},[g]),w.useEffect(()=>{if(!m){const x=setTimeout(()=>{b(!0)},50);return()=>clearTimeout(x)}},[m]);const f=w.useRef([]);w.useEffect(()=>{const x=new IntersectionObserver(v=>{v.forEach(z=>{z.isIntersecting&&z.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return f.current.forEach(v=>v&&x.observe(v)),()=>x.disconnect()},[]);const y=x=>{x&&!f.current.includes(x)&&f.current.push(x)},P=g%c.length;return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
          max-height: 300px;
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
          grid-template-rows: 280px 200px;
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
            grid-template-columns: 1fr 1fr;
            gap: 1.25rem;
          }

          .trust-bar__number {
            font-size: 1.6rem;
          }
        }
      `}),r.jsxs("div",{className:"landing-page",children:[r.jsxs("section",{className:"landing-hero",children:[r.jsxs("div",{className:"landing-hero__bg-decorations",children:[r.jsx("div",{className:"hero-blob hero-blob--1"}),r.jsx("div",{className:"hero-blob hero-blob--2"}),r.jsx("span",{className:"hero-paw hero-paw--1",children:"🐾"}),r.jsx("span",{className:"hero-paw hero-paw--2",children:"🐾"}),r.jsx("span",{className:"hero-paw hero-paw--3",children:"🐾"}),r.jsx("span",{className:"hero-paw hero-paw--4",children:"🐾"})]}),r.jsxs("div",{className:"landing-hero__container",children:[r.jsxs("div",{className:"landing-hero__content",children:[r.jsxs("div",{className:"landing-hero__badge",children:[r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"currentColor",children:r.jsx("path",{d:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"})}),"Trusted by 500+ Pawrents in Makati"]}),r.jsxs("h1",{className:"landing-hero__title",children:["Where Pets are ",r.jsx("span",{children:"Treasured"})," Like Family"]}),r.jsx("p",{className:"landing-hero__tagline",children:"All-in-one pet care in Makati City"}),r.jsx("p",{className:"landing-hero__subheading",children:"Grooming, daycare, hotel stays, training, vet consultations, and premium essentials — everything your furry family deserves under one roof."}),r.jsxs("div",{className:"landing-hero__btn-group",children:[r.jsxs("button",{className:"landing-hero__btn",onClick:n,children:["Explore Services",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]}),r.jsx("button",{className:"landing-hero__btn landing-hero__btn--outline","data-require-auth":"true",children:"Book a Visit"})]})]}),r.jsxs("div",{className:"landing-hero__visual",children:[r.jsx("div",{className:"hero-image-ring",children:r.jsx("img",{src:"/logo.png",alt:"Happy pet",onError:x=>{x.target.style.display="none"}})}),r.jsxs("div",{className:"hero-float-card hero-float-card--1",children:[r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"#c9a96e"},children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),"4.9 Rating"]}),r.jsxs("div",{className:"hero-float-card hero-float-card--2",children:[r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"#c9a96e"},children:r.jsx("polyline",{points:"20 6 9 17 4 12"})}),"Verified Care"]})]})]}),r.jsxs("div",{className:"hero-scroll",children:[r.jsx("div",{className:"hero-scroll__dot"}),r.jsx("span",{children:"Scroll to explore"})]})]}),r.jsx("div",{className:"trust-bar",children:r.jsxs("div",{className:"trust-bar__container",children:[r.jsxs("div",{className:"trust-bar__item",children:[r.jsxs("div",{className:"trust-bar__number",children:["500",r.jsx("span",{children:"+"})]}),r.jsx("div",{className:"trust-bar__label",children:"Happy Pets"})]}),r.jsxs("div",{className:"trust-bar__item",children:[r.jsx("div",{className:"trust-bar__number",children:"5"}),r.jsx("div",{className:"trust-bar__label",children:"Expert Services"})]}),r.jsxs("div",{className:"trust-bar__item",children:[r.jsx("div",{className:"trust-bar__number",children:"4.9"}),r.jsx("div",{className:"trust-bar__label",children:"Average Rating"})]}),r.jsxs("div",{className:"trust-bar__item",children:[r.jsxs("div",{className:"trust-bar__number",children:["24",r.jsx("span",{children:"/7"})]}),r.jsx("div",{className:"trust-bar__label",children:"Care Available"})]})]})}),r.jsxs("section",{className:"landing-promo",children:[r.jsxs("div",{className:"section-header",children:[r.jsx("div",{className:"section-label",children:"Special Offers"}),r.jsx("h2",{className:"section-header__title",children:"Latest Promotions"}),r.jsx("p",{className:"section-header__subtitle",children:"Exclusive deals and events for our beloved pawrents."})]}),r.jsxs("div",{className:"landing-promo__slider",children:[r.jsx("div",{className:"landing-promo__track",style:{transform:`translateX(-${g*100}%)`,transition:m?"transform 0.5s ease":"none"},children:p.map((x,v)=>r.jsxs("div",{className:"landing-promo__slide",children:[r.jsx("div",{className:"landing-promo__image-wrap",children:r.jsx("img",{src:x.image,alt:x.alt,className:"landing-promo__image",onError:z=>{z.target.style.display="none"}})}),r.jsxs("div",{className:"landing-promo__content",children:[r.jsx("h3",{className:"landing-promo__heading",children:x.heading}),r.jsx("p",{className:"landing-promo__text",children:x.text}),r.jsxs("button",{className:"landing-promo__btn",onClick:n,children:[x.btnText,r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]},v))}),r.jsx("button",{className:"landing-promo__arrow",onClick:u,"aria-label":"Next promotion",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})}),r.jsx("div",{className:"landing-promo__dots",children:c.map((x,v)=>r.jsx("button",{className:`landing-promo__dot ${v===P?"landing-promo__dot--active":""}`,onClick:()=>h(v),"aria-label":`Go to promotion ${v+1}`},v))})]})]}),r.jsxs("section",{className:"landing-about",ref:y,children:[r.jsx("div",{className:"landing-about__image-wrap",children:r.jsx("img",{src:"/comfort-cat.png",alt:"Cat in Pawsitive condo",className:"landing-about__image",onError:x=>{x.target.style.display="none"}})}),r.jsxs("div",{className:"landing-about__content",children:[r.jsx("div",{className:"section-label",children:"About Us"}),r.jsxs("h2",{className:"landing-about__title",children:["At Pawsitive, ",r.jsx("span",{children:"comfort"})," comes first."]}),r.jsxs("p",{className:"landing-about__text",children:["It's a ",r.jsx("strong",{children:"safe and welcoming place"})," where pawbabies can stay, play, and receive professional care. From our boutique Pet Hotel (Pawtel) and active Daycare (Pawtect) to expert Grooming, Hands-on Training, and essential Pet Supplies."]}),r.jsxs("p",{className:"landing-about__text",children:["They're looked after in a way that ",r.jsx("strong",{children:"feels like home"}),", even when you're away."]}),r.jsxs("div",{className:"landing-about__features",children:[r.jsxs("div",{className:"about-feature",children:[r.jsx("span",{className:"about-feature__icon",children:r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})})}),"Licensed & insured facility"]}),r.jsxs("div",{className:"about-feature",children:[r.jsx("span",{className:"about-feature__icon",children:r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})})}),"Experienced veterinary staff"]}),r.jsxs("div",{className:"about-feature",children:[r.jsx("span",{className:"about-feature__icon",children:r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})})}),"Daily photo & video updates"]})]}),r.jsxs("button",{className:"landing-about__btn",onClick:n,children:["View All Services",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]}),r.jsxs("section",{className:"landing-about",ref:y,children:[r.jsxs("div",{className:"landing-about__content",children:[r.jsx("div",{className:"section-label",children:"Our Promise"}),r.jsxs("h2",{className:"landing-about__title",children:["Our ",r.jsx("span",{children:"Esteemed"})," Guests"]}),r.jsxs("p",{className:"landing-about__text",children:["Every pet who walks through our doors is a ",r.jsx("strong",{children:"beloved companion"})," that deserves the same ",r.jsx("strong",{children:"comfort, attention, and care"})," as a family member would."]}),r.jsxs("p",{className:"landing-about__text",children:["Have your furbaby stay, play, learn, and relax in a space that feels just right — ",r.jsx("strong",{children:"so you can have peace of mind, too."})]}),r.jsxs("button",{className:"landing-about__btn",onClick:n,children:["Meet the Team",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]}),r.jsx("div",{className:"landing-about__image-wrap",children:r.jsx("img",{src:"/esteemed-guest.png",alt:"Happy pet at Pawsitive",className:"landing-about__image",onError:x=>{x.target.style.display="none"}})})]}),r.jsx("section",{className:"landing-services",children:r.jsxs("div",{className:"landing-services__container",children:[r.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[r.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"What We Offer"}),r.jsx("h2",{className:"section-header__title",children:"Our Services"}),r.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Everything your furry friend needs under one roof — from grooming to vet care."})]}),r.jsx("div",{className:"services-grid",children:i.map((x,v)=>r.jsxs("div",{className:"service-card reveal",ref:y,onClick:n,style:{cursor:"pointer"},children:[r.jsx("div",{className:"service-card__badge",children:r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"var(--gold)"},children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})}),r.jsx("div",{className:"service-card__image-wrap",children:r.jsx("img",{src:x.image,alt:x.title,className:"service-card__image",onError:z=>{z.target.style.display="none"}})}),r.jsxs("div",{className:"service-card__body",children:[r.jsx("h4",{className:"service-card__title",children:x.title}),r.jsx("p",{className:"service-card__text",children:x.desc}),r.jsxs("div",{className:"service-card__footer",children:[r.jsx("span",{children:"Learn more"}),r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]},v))})]})}),r.jsx("section",{className:"landing-choose",children:r.jsxs("div",{className:"landing-choose__container",children:[r.jsx("h2",{className:"landing-choose__title",children:"Why Pet Owners Choose Us"}),r.jsx("div",{className:"landing-choose__list",children:C.map((x,v)=>r.jsxs("div",{className:`landing-choose__item ${_===v?"landing-choose__item--open":""}`,onClick:()=>j(_===v?-1:v),children:[r.jsxs("div",{className:"landing-choose__header",children:[r.jsxs("span",{className:"landing-choose__icon",children:[x.icon==="heart"&&r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),x.icon==="star"&&r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})}),x.icon==="user"&&r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),x.icon==="leaf"&&r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M12 22c4.97 0 9-3.58 9-8 0-2.55-1.23-4.82-3.15-6.33A6.73 6.73 0 0 0 15 2a6.6 6.6 0 0 0-3 3.24A6.6 6.6 0 0 0 9 2a6.73 6.73 0 0 0-2.85 5.67C4.23 9.18 3 11.45 3 14c0 4.42 4.03 8 9 8z"})})]}),r.jsx("span",{className:"landing-choose__heading",children:x.title}),r.jsx("svg",{className:"landing-choose__arrow",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"6 9 12 15 18 9"})})]}),r.jsx("div",{className:"landing-choose__body",children:r.jsx("p",{className:"landing-choose__text",children:x.content})})]},v))})]})}),r.jsxs("section",{className:"landing-steps",children:[r.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[r.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"Simple Process"}),r.jsx("h2",{className:"section-header__title",children:"How It Works"}),r.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Three easy steps to give your pet the care they deserve."})]}),r.jsx("div",{className:"steps-grid",children:s.map((x,v)=>r.jsxs("div",{className:"step-card reveal",ref:y,children:[r.jsx("div",{className:"step-card__num",children:x.num}),r.jsxs("div",{className:"step-card__icon",children:[x.icon==="calendar"&&r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),r.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),r.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),r.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),x.icon==="heart"&&r.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),x.icon==="check"&&r.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})})]}),r.jsx("h4",{className:"step-card__title",children:x.title}),r.jsx("p",{className:"step-card__desc",children:x.desc})]},v))})]}),r.jsx("section",{className:"landing-gallery",children:r.jsxs("div",{className:"landing-gallery__container",children:[r.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[r.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"Moments"}),r.jsx("h2",{className:"section-header__title",children:"Pawsitive's Gallery"}),r.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Snapshots of joy, care, and tail-wagging moments at our facility."})]}),r.jsxs("div",{className:"gallery-masonry",children:[r.jsxs("div",{className:"gallery-item gallery-item--large",children:[r.jsx("img",{src:o[0].src,alt:o[0].alt,onError:x=>{x.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),r.jsx("span",{className:"gallery-item__label",children:o[0].alt})]}),r.jsxs("div",{className:"gallery-item",children:[r.jsx("img",{src:o[1].src,alt:o[1].alt,onError:x=>{x.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),r.jsx("span",{className:"gallery-item__label",children:o[1].alt})]}),r.jsxs("div",{className:"gallery-item",children:[r.jsx("img",{src:o[2].src,alt:o[2].alt,onError:x=>{x.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),r.jsx("span",{className:"gallery-item__label",children:o[2].alt})]}),r.jsxs("div",{className:"gallery-item",children:[r.jsx("img",{src:o[3].src,alt:o[3].alt,onError:x=>{x.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),r.jsx("span",{className:"gallery-item__label",children:o[3].alt})]})]})]})}),r.jsxs("section",{className:"landing-feedback",children:[r.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[r.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"Testimonials"}),r.jsx("h2",{className:"section-header__title",children:"What Pawrents Say"}),r.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Real stories from real pet owners who trust Pawsitive."})]}),r.jsx("div",{className:"feedback-grid",children:a.map((x,v)=>r.jsxs("div",{className:"feedback-card reveal",ref:y,children:[r.jsx("span",{className:"feedback-card__quote",children:'"'}),r.jsxs("div",{className:"feedback-card__header",children:[r.jsx("div",{className:"feedback-card__avatar",style:{backgroundColor:l(x.name)},children:d(x.name)}),r.jsxs("div",{className:"feedback-card__info",children:[r.jsx("span",{className:"feedback-card__name",children:x.name}),r.jsx("div",{className:"feedback-card__stars",children:Array.from({length:5}).map((z,S)=>r.jsx("svg",{className:"feedback-card__star",viewBox:"0 0 24 24",fill:S<x.stars?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",children:r.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})},S))})]})]}),r.jsx("p",{className:"feedback-card__text",children:x.text})]},v))})]}),r.jsxs("section",{className:"landing-maps",children:[r.jsx("h2",{className:"landing-maps__title",children:"Check us in Google Maps"}),r.jsx("iframe",{className:"landing-maps__frame",src:"https://maps.google.com/maps?q=Pawsitive+Makati+City&t=k&z=17&ie=UTF8&iwloc=&output=embed",title:"Pawsitive Makati City Location",allowFullScreen:!0,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),r.jsxs("a",{className:"landing-maps__link",href:"https://maps.app.goo.gl/v4FNhWtxSbP2wMyy5",target:"_blank",rel:"noopener noreferrer",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),r.jsx("polyline",{points:"15 3 21 3 21 9"}),r.jsx("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),"Open in Google Maps"]})]}),r.jsx("section",{className:"landing-cta",children:r.jsxs("div",{className:"landing-cta__content",children:[r.jsx("h2",{className:"landing-cta__title",children:"Ready to get started?"}),r.jsx("p",{className:"landing-cta__text",children:"Join hundreds of happy pawrents who trust Pawsitive with their beloved companions. Your pet's happiness is just a click away."}),r.jsxs("button",{className:"landing-cta__btn",onClick:t,children:["Create an Account",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})})]})]})},Gp=({onSwitchToLanding:e,onGoToService:t})=>{const n=[{key:"pawlor",title:"Pawlor",desc:"Pet Grooming",longDesc:"Professional grooming services including baths, haircuts, nail trimming, and ear cleaning to keep your pets looking and feeling their best.",icon:"groom",img:"/petgrooming.png",features:["Full Spa Treatment","Breed-Specific Styling","Nail & Ear Care"]},{key:"pawtel",title:"Pawtel",desc:"Pet Hotel",longDesc:"A cozy home away from home with premium boarding suites, supervised play areas, and 24/7 staff monitoring for your peace of mind.",icon:"hotel",img:"/pethotel.png",features:["Private Suites","Supervised Playtime","24/7 Monitoring"]},{key:"daycare",title:"Pawtect",desc:"Pet Daycare",longDesc:"A fun, safe, and supervised daytime environment where your pet can socialize, play, and relax while you are away.",icon:"daycare",img:"/petdaycare.png",features:["Group Play Sessions","Supervised Socialization","Rest Areas"]},{key:"pawvide",title:"Pawvide",desc:"Pet Essentials",longDesc:"High-quality food, toys, accessories, and supplies carefully curated to meet every pet's unique needs and preferences.",icon:"shop",img:"/essentials.png",features:["Premium Food","Toys & Accessories","Health Supplements"]},{key:"pawcademy",title:"Pawcademy",desc:"Pet Training",longDesc:"Expert trainers using positive reinforcement techniques to teach obedience, socialization, and fun tricks for lasting good behavior.",icon:"train",img:"/pettraining.png",features:["Obedience Training","Socialization","Trick Classes"]},{key:"vet",title:"Vet Consultations",desc:"Consultations & Vaccinations",longDesc:"Licensed veterinarians providing compassionate medical care, routine check-ups, vaccinations, and health consultations.",icon:"vet",img:"/vetconsultation.png",features:["Routine Check-ups","Vaccinations","Health Certificates"]}],a=w.useRef([]);w.useEffect(()=>{const l=new IntersectionObserver(d=>{d.forEach(c=>{c.isIntersecting&&c.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return a.current.forEach(d=>d&&l.observe(d)),()=>l.disconnect()},[]);const i=l=>{l&&!a.current.includes(l)&&a.current.push(l)},o=l=>{l==="pawvide"?t&&t("shop"):l==="daycare"?t&&t("pawtel"):t&&t(l)},s=l=>{switch(l){case"groom":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"6",cy:"6",r:"3"}),r.jsx("circle",{cx:"6",cy:"18",r:"3"}),r.jsx("line",{x1:"20",y1:"4",x2:"8.12",y2:"15.88"}),r.jsx("line",{x1:"14.47",y1:"14.48",x2:"20",y2:"20"}),r.jsx("line",{x1:"8.12",y1:"8.12",x2:"12",y2:"12"})]});case"hotel":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),r.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]});case"daycare":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"5"}),r.jsx("path",{d:"M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72 1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42m12.72-12.72 1.42-1.42"})]});case"shop":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"}),r.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),r.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]});case"train":return r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"10"}),r.jsx("path",{d:"M8 12h8"}),r.jsx("path",{d:"M12 8v8"})]});case"vet":return r.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M22 12h-4l-3 9L9 3l-3 9H2"})});default:return null}};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"services-page",children:[r.jsxs("section",{className:"services-hero",children:[r.jsxs("div",{className:"services-hero__bg",children:[r.jsx("div",{className:"services-hero__blob services-hero__blob--1"}),r.jsx("div",{className:"services-hero__blob services-hero__blob--2"})]}),r.jsxs("div",{className:"services-hero__content",children:[r.jsxs("div",{className:"services-hero__label",children:[r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"currentColor",children:r.jsx("path",{d:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"})}),"Premium Pet Care"]}),r.jsxs("h1",{className:"services-hero__title",children:["Our ",r.jsx("span",{children:"Services"})]}),r.jsx("p",{className:"services-hero__subtitle",children:"Everything your furry friend needs under one roof — delivered with expertise, compassion, and genuine love."})]})]}),r.jsx("main",{className:"services-content",children:r.jsx("div",{className:"services-grid",children:n.map((l,d)=>r.jsxs("div",{className:`service-card reveal reveal-delay-${d%3+1}`,ref:i,children:[r.jsxs("div",{className:"service-card__image-wrap",children:[r.jsx("img",{src:l.img,alt:l.title,className:"service-card__image",onError:c=>{c.target.style.display="none"}}),r.jsx("div",{className:"service-card__icon-float",children:s(l.icon)})]}),r.jsxs("div",{className:"service-card__body",children:[r.jsx("h3",{className:"service-card__title",children:l.title}),r.jsx("p",{className:"service-card__desc",children:l.desc}),r.jsx("p",{className:"service-card__text",children:l.longDesc}),r.jsx("div",{className:"service-card__features",children:l.features.map((c,g)=>r.jsxs("div",{className:"service-feature",children:[r.jsx("span",{className:"service-feature__dot"}),c]},g))}),r.jsxs("button",{className:"service-card__btn",onClick:()=>o(l.key),children:["Learn More",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]},l.key))})}),r.jsx("section",{className:"services-cta",children:r.jsxs("div",{className:"services-cta__content",children:[r.jsx("h2",{className:"services-cta__title",children:"Not sure which service?"}),r.jsx("p",{className:"services-cta__text",children:"Our team is happy to help you find the perfect care plan for your beloved companion."}),r.jsxs("button",{className:"services-cta__btn","data-require-auth":"true",children:["Book a Consultation",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})})]})]})},Qp=({onSwitchToServices:e,isAuthenticated:t})=>{const n=w.useRef([]);w.useEffect(()=>{const i=new IntersectionObserver(o=>{o.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(o=>o&&i.observe(o)),()=>i.disconnect()},[]);const a=i=>{i&&!n.current.includes(i)&&n.current.push(i)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
          overflow: hidden;
          box-shadow: var(--shadow-md);
          margin-top: 2rem;
        }

        .pricing-table table {
          width: 100%;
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
      `}),r.jsxs("div",{className:"pawlor-page",children:[r.jsxs("section",{className:"pawlor-hero",children:[r.jsx("div",{className:"pawlor-hero__blob pawlor-hero__blob--1"}),r.jsx("div",{className:"pawlor-hero__blob pawlor-hero__blob--2"}),r.jsxs("div",{className:"pawlor-hero__content",children:[r.jsx("h1",{className:"pawlor-hero__title",children:"Pawlor"}),r.jsx("p",{className:"pawlor-hero__subtitle",children:"Professional Pet Grooming Excellence"})]})]}),r.jsxs("main",{className:"pawlor-content",children:[r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"About Pawlor"}),r.jsx("p",{className:"section__text",children:"At Pawlor, we believe that grooming is more than just a spa treatment—it's an essential part of your pet's overall health and happiness. Our team of certified professional groomers uses only premium, pet-safe products and the latest grooming techniques to ensure your furry friend leaves our salon looking and feeling their absolute best."}),r.jsx("p",{className:"section__text",children:"With years of experience handling pets of all breeds, sizes, and temperaments, we create a calm, stress-free environment where your pets feel safe and cared for. From routine maintenance to breed-specific styling, we're dedicated to maintaining your pet's hygiene and enhancing their natural beauty."})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Our Grooming Services"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🛁"}),r.jsx("h3",{className:"feature-card__title",children:"Full Spa Treatment"}),r.jsx("p",{className:"feature-card__desc",children:"Luxurious bath with premium shampoos, deep conditioning, and therapeutic massage"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"✂️"}),r.jsx("h3",{className:"feature-card__title",children:"Breed-Specific Styling"}),r.jsx("p",{className:"feature-card__desc",children:"Expert haircuts tailored to your pet's breed standards and your preferences"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"💅"}),r.jsx("h3",{className:"feature-card__title",children:"Nail Care"}),r.jsx("p",{className:"feature-card__desc",children:"Professional nail trimming and filing to maintain healthy paw health"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"👂"}),r.jsx("h3",{className:"feature-card__title",children:"Ear Cleaning"}),r.jsx("p",{className:"feature-card__desc",children:"Gentle ear cleaning and maintenance to prevent infections and issues"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"😁"}),r.jsx("h3",{className:"feature-card__title",children:"Dental Care"}),r.jsx("p",{className:"feature-card__desc",children:"Teeth cleaning and oral hygiene treatments for fresh breath and healthy gums"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"✨"}),r.jsx("h3",{className:"feature-card__title",children:"De-shedding Treatment"}),r.jsx("p",{className:"feature-card__desc",children:"Specialized treatment to reduce shedding and keep coats healthy and vibrant"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Service Pricing"}),r.jsx("div",{className:"pricing-table",children:r.jsxs("table",{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Service"}),r.jsx("th",{children:"Small Pets (Under 10 kg)"}),r.jsx("th",{children:"Medium Pets (10-25 kg)"}),r.jsx("th",{children:"Large Pets (25+ kg)"})]})}),r.jsxs("tbody",{children:[r.jsxs("tr",{children:[r.jsx("td",{children:"Full Spa Treatment"}),r.jsx("td",{children:"₱800"}),r.jsx("td",{children:"₱1,200"}),r.jsx("td",{children:"₱1,500"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Haircut & Styling"}),r.jsx("td",{children:"₱600"}),r.jsx("td",{children:"₱900"}),r.jsx("td",{children:"₱1,200"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Nail Trimming"}),r.jsx("td",{children:"₱200"}),r.jsx("td",{children:"₱250"}),r.jsx("td",{children:"₱300"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Ear Cleaning"}),r.jsx("td",{children:"₱250"}),r.jsx("td",{children:"₱300"}),r.jsx("td",{children:"₱350"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"De-shedding Treatment"}),r.jsx("td",{children:"₱400"}),r.jsx("td",{children:"₱600"}),r.jsx("td",{children:"₱800"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Complete Package (All Services)"}),r.jsx("td",{children:"₱1,400"}),r.jsx("td",{children:"₱2,100"}),r.jsx("td",{children:"₱2,800"})]})]})]})})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Why Choose Pawlor?"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"👨‍💼"}),r.jsx("h3",{className:"feature-card__title",children:"Certified Groomers"}),r.jsx("p",{className:"feature-card__desc",children:"Our team consists of certified professional groomers with extensive training"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🧴"}),r.jsx("h3",{className:"feature-card__title",children:"Premium Products"}),r.jsx("p",{className:"feature-card__desc",children:"We only use hypoallergenic, pet-safe grooming products"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"😌"}),r.jsx("h3",{className:"feature-card__title",children:"Stress-Free Experience"}),r.jsx("p",{className:"feature-card__desc",children:"Calm environment with gentle handling techniques"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🏥"}),r.jsx("h3",{className:"feature-card__title",children:"Health Conscious"}),r.jsx("p",{className:"feature-card__desc",children:"We monitor your pet's skin and coat health during every session"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"⏰"}),r.jsx("h3",{className:"feature-card__title",children:"Quick Turnaround"}),r.jsx("p",{className:"feature-card__desc",children:"Efficient service without compromising on quality"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"❤️"}),r.jsx("h3",{className:"feature-card__title",children:"Pet Lovers"}),r.jsx("p",{className:"feature-card__desc",children:"We genuinely care about your pet's wellbeing"})]})]})]}),r.jsxs("div",{className:"pawlor-cta reveal",ref:a,children:[r.jsx("h2",{className:"pawlor-cta__title",children:"Ready to Pamper Your Pet?"}),r.jsx("p",{className:"pawlor-cta__text",children:"Book a grooming session today and let your furry friend experience the Pawlor difference"}),r.jsxs("div",{className:"button-group",children:[r.jsx("button",{className:"btn btn-primary",disabled:!t,children:"Book Grooming Session"}),r.jsx("button",{className:"btn btn-secondary",onClick:e,children:"View All Services"})]})]})]})]})]})},Kp=({onSwitchToServices:e,isAuthenticated:t})=>{const n=w.useRef([]);w.useEffect(()=>{const i=new IntersectionObserver(o=>{o.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(o=>o&&i.observe(o)),()=>i.disconnect()},[]);const a=i=>{i&&!n.current.includes(i)&&n.current.push(i)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
          overflow: hidden;
          box-shadow: var(--shadow-md);
          margin-top: 2rem;
        }

        .pricing-table table {
          width: 100%;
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
      `}),r.jsxs("div",{className:"pawtel-page",children:[r.jsxs("section",{className:"pawtel-hero",children:[r.jsx("div",{className:"pawtel-hero__blob pawtel-hero__blob--1"}),r.jsx("div",{className:"pawtel-hero__blob pawtel-hero__blob--2"}),r.jsxs("div",{className:"pawtel-hero__content",children:[r.jsx("h1",{className:"pawtel-hero__title",children:"Pawtel"}),r.jsx("p",{className:"pawtel-hero__subtitle",children:"Premium Pet Hotel & Daycare"})]})]}),r.jsxs("main",{className:"pawtel-content",children:[r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"About Pawtel"}),r.jsx("p",{className:"section__text",children:"Pawtel is your pet's home away from home. Whether you're traveling, working late, or just need someone to keep your furry friend company, our premium pet hotel and daycare facility provides the perfect solution. With luxurious accommodations, expert staff, and round-the-clock care, your pet will feel like royalty."}),r.jsx("p",{className:"section__text",children:"We understand that leaving your pet can be stressful. That's why we've designed Pawtel to feel like a second home—with comfortable suites, engaging activities, and constant supervision to ensure your pet's safety, happiness, and well-being."})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Our Services"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🛏️"}),r.jsx("h3",{className:"feature-card__title",children:"Private Suites"}),r.jsx("p",{className:"feature-card__desc",children:"Comfortable, climate-controlled rooms with premium bedding and proper ventilation"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🎮"}),r.jsx("h3",{className:"feature-card__title",children:"Supervised Playtime"}),r.jsx("p",{className:"feature-card__desc",children:"Interactive play sessions with trained staff to keep your pet active and happy"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"📹"}),r.jsx("h3",{className:"feature-card__title",children:"24/7 Monitoring"}),r.jsx("p",{className:"feature-card__desc",children:"Live CCTV cameras and constant staff supervision for peace of mind"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🍖"}),r.jsx("h3",{className:"feature-card__title",children:"Meal Services"}),r.jsx("p",{className:"feature-card__desc",children:"Proper nutrition with your pet's own food or our quality pet meals"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"💊"}),r.jsx("h3",{className:"feature-card__title",children:"Medication Administration"}),r.jsx("p",{className:"feature-card__desc",children:"Professional staff trained to administer medications on schedule"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🚗"}),r.jsx("h3",{className:"feature-card__title",children:"Pick-up & Drop-off"}),r.jsx("p",{className:"feature-card__desc",children:"Convenient transportation service available upon request"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Premium Amenities"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"❄️"}),r.jsx("h3",{className:"feature-card__title",children:"Climate Control"}),r.jsx("p",{className:"feature-card__desc",children:"Temperature and humidity controlled environment year-round"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🧘"}),r.jsx("h3",{className:"feature-card__title",children:"Relaxation Area"}),r.jsx("p",{className:"feature-card__desc",children:"Quiet spaces for pets that need rest and a calm environment"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🐕‍🦺"}),r.jsx("h3",{className:"feature-card__title",children:"Group Play Area"}),r.jsx("p",{className:"feature-card__desc",children:"Spacious areas for socialization with other friendly pets"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🚿"}),r.jsx("h3",{className:"feature-card__title",children:"Grooming Available"}),r.jsx("p",{className:"feature-card__desc",children:"Optional grooming services during extended stays"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"📞"}),r.jsx("h3",{className:"feature-card__title",children:"Daily Updates"}),r.jsx("p",{className:"feature-card__desc",children:"Photos and updates sent to you throughout the day"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🏥"}),r.jsx("h3",{className:"feature-card__title",children:"Emergency Care"}),r.jsx("p",{className:"feature-card__desc",children:"Partnership with local veterinary clinics for immediate care"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Pricing"}),r.jsx("div",{className:"pricing-table",children:r.jsxs("table",{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Service"}),r.jsx("th",{children:"Small Pets"}),r.jsx("th",{children:"Medium Pets"}),r.jsx("th",{children:"Large Pets"})]})}),r.jsxs("tbody",{children:[r.jsxs("tr",{children:[r.jsx("td",{children:"Daycare (per day)"}),r.jsx("td",{children:"₱400"}),r.jsx("td",{children:"₱500"}),r.jsx("td",{children:"₱600"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Overnight Stay"}),r.jsx("td",{children:"₱800"}),r.jsx("td",{children:"₱1,000"}),r.jsx("td",{children:"₱1,200"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Weekend Package (2 nights)"}),r.jsx("td",{children:"₱1,500"}),r.jsx("td",{children:"₱1,800"}),r.jsx("td",{children:"₱2,100"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Weekly Stay (7 nights)"}),r.jsx("td",{children:"₱5,200"}),r.jsx("td",{children:"₱6,500"}),r.jsx("td",{children:"₱7,500"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Grooming Add-on"}),r.jsx("td",{children:"₱400"}),r.jsx("td",{children:"₱600"}),r.jsx("td",{children:"₱800"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Pick-up/Drop-off"}),r.jsx("td",{colspan:"3",children:"₱300 (per trip)"})]})]})]})})]}),r.jsxs("div",{className:"pawtel-cta reveal",ref:a,children:[r.jsx("h2",{className:"pawtel-cta__title",children:"Reserve Your Pet's Stay Today"}),r.jsx("p",{className:"pawtel-cta__text",children:"Give your pet the vacation they deserve while you enjoy peace of mind"}),r.jsxs("div",{className:"button-group",children:[r.jsx("button",{className:"btn btn-primary",disabled:!t,children:"Book a Stay"}),r.jsx("button",{className:"btn btn-secondary",onClick:e,children:"View All Services"})]})]})]})]})]})},Xp=({onSwitchToServices:e,isAuthenticated:t})=>{const n=w.useRef([]);w.useEffect(()=>{const i=new IntersectionObserver(o=>{o.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(o=>o&&i.observe(o)),()=>i.disconnect()},[]);const a=i=>{i&&!n.current.includes(i)&&n.current.push(i)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
          overflow: hidden;
          box-shadow: var(--shadow-md);
          margin-top: 2rem;
        }

        .pricing-table table {
          width: 100%;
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
      `}),r.jsxs("div",{className:"pawcademy-page",children:[r.jsxs("section",{className:"pawcademy-hero",children:[r.jsx("div",{className:"pawcademy-hero__blob pawcademy-hero__blob--1"}),r.jsx("div",{className:"pawcademy-hero__blob pawcademy-hero__blob--2"}),r.jsxs("div",{className:"pawcademy-hero__content",children:[r.jsx("h1",{className:"pawcademy-hero__title",children:"Pawcademy"}),r.jsx("p",{className:"pawcademy-hero__subtitle",children:"Expert Pet Training for Well-Behaved Companions"})]})]}),r.jsxs("main",{className:"pawcademy-content",children:[r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"About Pawcademy"}),r.jsx("p",{className:"section__text",children:"Pawcademy is dedicated to building a stronger bond between you and your pet through professional, positive-reinforcement-based training. Our certified trainers use proven methods that focus on understanding canine behavior and rewarding good choices, ensuring that your pet learns faster and retains training better."}),r.jsx("p",{className:"section__text",children:"Whether your pet is a young puppy or an adult dog needing to break bad habits, Pawcademy tailors each training program to your pet's unique personality, age, and learning style. We believe that every pet has the potential to be a well-mannered, confident companion."})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Training Programs"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"👶"}),r.jsx("h3",{className:"feature-card__title",children:"Puppy Kindergarten"}),r.jsx("p",{className:"feature-card__desc",children:"Foundation training for puppies (8 weeks - 6 months) covering basics and socialization"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"📚"}),r.jsx("h3",{className:"feature-card__title",children:"Obedience Training"}),r.jsx("p",{className:"feature-card__desc",children:"Complete obedience program teaching sit, stay, recall, heel, and leash manners"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🤝"}),r.jsx("h3",{className:"feature-card__title",children:"Socialization"}),r.jsx("p",{className:"feature-card__desc",children:"Controlled exposure to different environments, people, and other dogs"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🎪"}),r.jsx("h3",{className:"feature-card__title",children:"Trick Classes"}),r.jsx("p",{className:"feature-card__desc",children:"Fun and entertaining tricks to keep your pet mentally stimulated"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"⚡"}),r.jsx("h3",{className:"feature-card__title",children:"Behavioral Modification"}),r.jsx("p",{className:"feature-card__desc",children:"Address aggression, anxiety, leash reactivity, and other behavior problems"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"👨‍👩‍👧‍👦"}),r.jsx("h3",{className:"feature-card__title",children:"Family Classes"}),r.jsx("p",{className:"feature-card__desc",children:"Train with your family to ensure everyone applies consistent techniques"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Our Training Philosophy"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"💖"}),r.jsx("h3",{className:"feature-card__title",children:"Positive Reinforcement"}),r.jsx("p",{className:"feature-card__desc",children:"Reward-based training that encourages good behavior through praise and treats"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🧠"}),r.jsx("h3",{className:"feature-card__title",children:"Science-Based Methods"}),r.jsx("p",{className:"feature-card__desc",children:"Training techniques backed by behavioral science and research"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🎯"}),r.jsx("h3",{className:"feature-card__title",children:"Goal-Oriented"}),r.jsx("p",{className:"feature-card__desc",children:"Clear objectives and measurable progress to track your pet's development"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"⏳"}),r.jsx("h3",{className:"feature-card__title",children:"Patience & Consistency"}),r.jsx("p",{className:"feature-card__desc",children:"We work at your pet's pace with consistent, repetitive practice"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"👥"}),r.jsx("h3",{className:"feature-card__title",children:"Family Involvement"}),r.jsx("p",{className:"feature-card__desc",children:"We teach YOU to train your pet for long-term success"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🏆"}),r.jsx("h3",{className:"feature-card__title",children:"Certified Trainers"}),r.jsx("p",{className:"feature-card__desc",children:"All trainers are certified and continuously updated with latest techniques"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Training Packages & Pricing"}),r.jsx("div",{className:"pricing-table",children:r.jsxs("table",{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Program"}),r.jsx("th",{children:"Duration"}),r.jsx("th",{children:"Sessions"}),r.jsx("th",{children:"Price"})]})}),r.jsxs("tbody",{children:[r.jsxs("tr",{children:[r.jsx("td",{children:"Puppy Kindergarten"}),r.jsx("td",{children:"4 weeks"}),r.jsx("td",{children:"4 sessions"}),r.jsx("td",{children:"₱2,400"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Basic Obedience"}),r.jsx("td",{children:"8 weeks"}),r.jsx("td",{children:"8 sessions"}),r.jsx("td",{children:"₱4,800"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Advanced Obedience"}),r.jsx("td",{children:"12 weeks"}),r.jsx("td",{children:"12 sessions"}),r.jsx("td",{children:"₱7,200"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Socialization Program"}),r.jsx("td",{children:"6 weeks"}),r.jsx("td",{children:"6 sessions"}),r.jsx("td",{children:"₱3,600"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Trick Classes"}),r.jsx("td",{children:"4 weeks"}),r.jsx("td",{children:"4 sessions"}),r.jsx("td",{children:"₱2,000"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Behavioral Modification"}),r.jsx("td",{children:"Custom"}),r.jsx("td",{children:"Variable"}),r.jsx("td",{children:"₱800/session"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"One-on-One Session"}),r.jsx("td",{children:"1 hour"}),r.jsx("td",{children:"Single"}),r.jsx("td",{children:"₱800"})]})]})]})})]}),r.jsxs("div",{className:"pawcademy-cta reveal",ref:a,children:[r.jsx("h2",{className:"pawcademy-cta__title",children:"Start Your Pet's Training Journey"}),r.jsx("p",{className:"pawcademy-cta__text",children:"Enroll today and unlock your pet's full potential with expert guidance and positive reinforcement"}),r.jsxs("div",{className:"button-group",children:[r.jsx("button",{className:"btn btn-primary",disabled:!t,children:"Enroll Now"}),r.jsx("button",{className:"btn btn-secondary",onClick:e,children:"View All Services"})]})]})]})]})]})},Zp=({onSwitchToServices:e,isAuthenticated:t})=>{const n=w.useRef([]);w.useEffect(()=>{const i=new IntersectionObserver(o=>{o.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(o=>o&&i.observe(o)),()=>i.disconnect()},[]);const a=i=>{i&&!n.current.includes(i)&&n.current.push(i)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
          overflow: hidden;
          box-shadow: var(--shadow-md);
          margin-top: 2rem;
        }

        .pricing-table table {
          width: 100%;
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
      `}),r.jsxs("div",{className:"vet-page",children:[r.jsxs("section",{className:"vet-hero",children:[r.jsx("div",{className:"vet-hero__blob vet-hero__blob--1"}),r.jsx("div",{className:"vet-hero__blob vet-hero__blob--2"}),r.jsxs("div",{className:"vet-hero__content",children:[r.jsx("h1",{className:"vet-hero__title",children:"Vet Consultations"}),r.jsx("p",{className:"vet-hero__subtitle",children:"Professional Veterinary Care & Health Services"})]})]}),r.jsxs("main",{className:"vet-content",children:[r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"About Our Veterinary Services"}),r.jsx("p",{className:"section__text",children:"Your pet's health is our top priority. Our team of licensed veterinarians provides compassionate, comprehensive medical care to ensure your beloved companion lives a long, healthy, and happy life. From routine check-ups to specialized treatments, we're equipped to handle all your pet's healthcare needs."}),r.jsx("p",{className:"section__text",children:"We believe in preventive medicine and educating pet owners about proper nutrition, exercise, and health maintenance. Our state-of-the-art facility is equipped with modern diagnostic tools to quickly and accurately assess your pet's condition."})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Veterinary Services"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🔍"}),r.jsx("h3",{className:"feature-card__title",children:"Routine Check-ups"}),r.jsx("p",{className:"feature-card__desc",children:"Comprehensive physical exams and health assessments for early disease detection"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"💉"}),r.jsx("h3",{className:"feature-card__title",children:"Vaccinations"}),r.jsx("p",{className:"feature-card__desc",children:"Complete vaccination schedules to protect against common diseases"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"📋"}),r.jsx("h3",{className:"feature-card__title",children:"Health Certificates"}),r.jsx("p",{className:"feature-card__desc",children:"Official health documentation for travel and pet registration"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🧬"}),r.jsx("h3",{className:"feature-card__title",children:"Laboratory Tests"}),r.jsx("p",{className:"feature-card__desc",children:"Blood work, urinalysis, and other diagnostic tests for accurate diagnosis"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🏥"}),r.jsx("h3",{className:"feature-card__title",children:"Minor Procedures"}),r.jsx("p",{className:"feature-card__desc",children:"Wound treatment, foreign body removal, and other outpatient procedures"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"💊"}),r.jsx("h3",{className:"feature-card__title",children:"Prescription & Medications"}),r.jsx("p",{className:"feature-card__desc",children:"Prescribed medications with detailed instructions for optimal pet health"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Specialized Services"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🦷"}),r.jsx("h3",{className:"feature-card__title",children:"Dental Care"}),r.jsx("p",{className:"feature-card__desc",children:"Professional cleaning and dental treatment to prevent oral diseases"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🖼️"}),r.jsx("h3",{className:"feature-card__title",children:"X-rays & Imaging"}),r.jsx("p",{className:"feature-card__desc",children:"Digital radiography for detailed internal examination and diagnosis"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🚑"}),r.jsx("h3",{className:"feature-card__title",children:"Emergency Care"}),r.jsx("p",{className:"feature-card__desc",children:"Urgent care services for accidents, injuries, and acute illnesses"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🍎"}),r.jsx("h3",{className:"feature-card__title",children:"Nutritional Counseling"}),r.jsx("p",{className:"feature-card__desc",children:"Expert advice on proper diet and supplements for optimal health"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"⚕️"}),r.jsx("h3",{className:"feature-card__title",children:"Chronic Disease Management"}),r.jsx("p",{className:"feature-card__desc",children:"Ongoing care for conditions like diabetes, arthritis, and kidney disease"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"👶"}),r.jsx("h3",{className:"feature-card__title",children:"Geriatric Care"}),r.jsx("p",{className:"feature-card__desc",children:"Specialized care for senior pets to ensure comfort and quality of life"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Why Choose Our Vet Services?"}),r.jsxs("div",{className:"features-grid",children:[r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"👨‍⚕️"}),r.jsx("h3",{className:"feature-card__title",children:"Licensed Veterinarians"}),r.jsx("p",{className:"feature-card__desc",children:"Experienced, licensed professionals with years of pet care expertise"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🏥"}),r.jsx("h3",{className:"feature-card__title",children:"Modern Facility"}),r.jsx("p",{className:"feature-card__desc",children:"State-of-the-art equipment and sterile environment for best outcomes"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"💙"}),r.jsx("h3",{className:"feature-card__title",children:"Compassionate Care"}),r.jsx("p",{className:"feature-card__desc",children:"We treat your pet like our own with gentle handling and patience"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"🤝"}),r.jsx("h3",{className:"feature-card__title",children:"Communication"}),r.jsx("p",{className:"feature-card__desc",children:"We keep you informed and involved in all treatment decisions"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"⏰"}),r.jsx("h3",{className:"feature-card__title",children:"Convenient Hours"}),r.jsx("p",{className:"feature-card__desc",children:"Extended hours and flexible scheduling for your convenience"})]}),r.jsxs("div",{className:"feature-card",children:[r.jsx("div",{className:"feature-card__icon",children:"💰"}),r.jsx("h3",{className:"feature-card__title",children:"Affordable Care"}),r.jsx("p",{className:"feature-card__desc",children:"Quality veterinary services at competitive prices"})]})]})]}),r.jsxs("section",{className:"section reveal",ref:a,children:[r.jsx("h2",{className:"section__title",children:"Service Pricing"}),r.jsx("div",{className:"pricing-table",children:r.jsxs("table",{children:[r.jsx("thead",{children:r.jsxs("tr",{children:[r.jsx("th",{children:"Service"}),r.jsx("th",{children:"Price"})]})}),r.jsxs("tbody",{children:[r.jsxs("tr",{children:[r.jsx("td",{children:"General Consultation"}),r.jsx("td",{children:"₱500"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Routine Physical Exam"}),r.jsx("td",{children:"₱600"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Vaccination (per shot)"}),r.jsx("td",{children:"₱300"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Health Certificate"}),r.jsx("td",{children:"₱400"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Laboratory Tests (Blood Work)"}),r.jsx("td",{children:"₱1,200"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"X-rays"}),r.jsx("td",{children:"₱800"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Dental Cleaning"}),r.jsx("td",{children:"₱2,000"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Medication (varies by type)"}),r.jsx("td",{children:"₱300-1,500"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Minor Procedures"}),r.jsx("td",{children:"₱1,000-3,000"})]}),r.jsxs("tr",{children:[r.jsx("td",{children:"Emergency Consultation (after hours)"}),r.jsx("td",{children:"₱800"})]})]})]})})]}),r.jsxs("div",{className:"vet-cta reveal",ref:a,children:[r.jsx("h2",{className:"vet-cta__title",children:"Schedule Your Pet's Appointment"}),r.jsx("p",{className:"vet-cta__text",children:"Give your pet the professional veterinary care they deserve. Book a consultation today."}),r.jsxs("div",{className:"button-group",children:[r.jsx("button",{className:"btn btn-primary",disabled:!t,children:"Book Consultation"}),r.jsx("button",{className:"btn btn-secondary",onClick:e,children:"View All Services"})]})]})]})]})]})},Jp=["All","Pawvide Fresh Pet Meals","Pawvide Freeze-Dried Treats","Pawvide Pet Food Boosters"],em=[{value:"default",label:"Featured"},{value:"price-low",label:"Price: Low to High"},{value:"price-high",label:"Price: High to Low"},{value:"name-az",label:"Name: A to Z"},{value:"name-za",label:"Name: Z to A"}],ei=[{id:1,name:"Blue Wilderness Treats",price:18,rating:5,image:"/products/treats1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:2,name:"Pet Feeding Tray",price:18,rating:5,image:"/products/tray1.png",badge:"New",category:"Pawvide Pet Food Boosters"},{id:3,name:"Whimzees Dental Chews",price:18,rating:5,image:"/products/chews1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:4,name:"Grain-Free Wet Food",price:18,rating:5,image:"/products/wetfood1.png",badge:"Sale",category:"Pawvide Fresh Pet Meals"},{id:5,name:"Organic Training Bites",price:18,rating:5,image:"/products/bites1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:6,name:"Love Corn Crunch",price:18,rating:5,image:"/products/crunch1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:7,name:"Premium Wet Food Tub",price:18,rating:5,image:"/products/wetfood2.png",badge:"Sale",category:"Pawvide Fresh Pet Meals"},{id:8,name:"Mini Jerky Strips",price:18,rating:5,image:"/products/jerky1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:9,name:"Salmon Meal Pouch",price:22,rating:5,image:"/products/salmon1.png",badge:"New",category:"Pawvide Fresh Pet Meals"},{id:10,name:"Beef Broth Topper",price:14,rating:5,image:"/products/broth1.png",badge:null,category:"Pawvide Pet Food Boosters"},{id:11,name:"Chicken Freeze-Dried Bites",price:20,rating:5,image:"/products/chicken1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:12,name:"Nutrient Powder",price:16,rating:5,image:"/products/powder1.png",badge:"Sale",category:"Pawvide Pet Food Boosters"}],tm=({rating:e})=>r.jsxs("div",{className:"product-card__stars",children:[[...Array(5)].map((t,n)=>r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:n<e?"#c9a96e":"none",stroke:n<e?"#c9a96e":"#ccc",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})},n)),r.jsxs("span",{className:"product-card__rating-count",children:["(",e,".0)"]})]}),rm=({cartItems:e=[],wishlist:t=new Set,onAddToCart:n,onToggleWishlist:a,onGoToCart:i,onRemoveFromCart:o})=>{const[s,l]=w.useState("All"),[d,c]=w.useState(""),[g,h]=w.useState("default"),[m,b]=w.useState(""),[_,j]=w.useState(""),[C,p]=w.useState(!1),[u,f]=w.useState(!1),[y,P]=w.useState(!1),[x,v]=w.useState("");w.useEffect(()=>{const E=()=>{window.innerWidth>1024&&p(!1)};return window.addEventListener("resize",E),()=>window.removeEventListener("resize",E)},[]);const z=w.useMemo(()=>{let E=[...ei];if(s!=="All"&&(E=E.filter(k=>k.category===s)),d.trim()){const k=d.toLowerCase();E=E.filter(T=>T.name.toLowerCase().includes(k))}const R=parseFloat(m),Y=parseFloat(_);switch(isNaN(R)||(E=E.filter(k=>k.price>=R)),isNaN(Y)||(E=E.filter(k=>k.price<=Y)),g){case"price-low":E.sort((k,T)=>k.price-T.price);break;case"price-high":E.sort((k,T)=>T.price-k.price);break;case"name-az":E.sort((k,T)=>k.name.localeCompare(T.name));break;case"name-za":E.sort((k,T)=>T.name.localeCompare(k.name));break}return E},[s,d,g,m,_]),S=[];s!=="All"&&S.push({type:"category",label:s}),d.trim()&&S.push({type:"search",label:`Search: "${d}"`}),m&&S.push({type:"min",label:`Min: ₱${m}`}),_&&S.push({type:"max",label:`Max: ₱${_}`});const L=()=>{l("All"),c(""),b(""),j("")},F=E=>{n&&n(E),v("Item added to cart!"),P(!0),setTimeout(()=>{P(!1)},1500)},ie=w.useMemo(()=>u?ei.filter(E=>t.has(E.id)):z,[z,u,t,ei]),Q=w.useRef([]);w.useEffect(()=>{const E=new IntersectionObserver(R=>{R.forEach(Y=>{Y.isIntersecting&&Y.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return Q.current.forEach(R=>R&&E.observe(R)),()=>E.disconnect()},[z]);const Ge=E=>{E&&!Q.current.includes(E)&&Q.current.push(E)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
            flex-wrap: nowrap;
            gap: 0.75rem;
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
      `}),r.jsxs("div",{className:"shop-page",children:[r.jsxs("section",{className:"shop-hero",children:[r.jsxs("div",{className:"shop-hero__bg",children:[r.jsx("div",{className:"shop-hero__blob shop-hero__blob--1"}),r.jsx("div",{className:"shop-hero__blob shop-hero__blob--2"})]}),r.jsxs("div",{className:"shop-hero__content",children:[r.jsx("div",{className:"shop-hero__label",children:"Premium Essentials"}),r.jsxs("h1",{className:"shop-hero__title",children:["Pet ",r.jsx("span",{children:"Shop"})]}),r.jsx("p",{className:"shop-hero__subtitle",children:"High-quality food, treats, and supplies curated for your furry family."})]})]}),r.jsxs("main",{className:"shop-content",children:[r.jsxs("div",{className:"shop-topbar",children:[r.jsxs("div",{className:"shop-search-bar",children:[r.jsxs("div",{className:"shop-search",children:[r.jsx("span",{className:"shop-search__icon",children:r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"11",cy:"11",r:"8"}),r.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]})}),r.jsx("input",{className:"shop-search__input",type:"text",placeholder:"Search products...",value:d,onChange:E=>c(E.target.value)})]}),r.jsx("span",{className:"shop-search__divider"}),r.jsxs("div",{className:"shop-sort",children:[r.jsx("select",{className:"shop-sort__select",value:g,onChange:E=>h(E.target.value),children:em.map(E=>r.jsx("option",{value:E.value,children:E.label},E.value))}),r.jsx("span",{className:"shop-sort__arrow",children:r.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"6 9 12 15 18 9"})})})]})]}),r.jsxs("button",{className:"shop-mobile-filter-btn",onClick:()=>p(E=>!E),"aria-label":"Toggle filters",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"4",y1:"21",x2:"4",y2:"14"}),r.jsx("line",{x1:"4",y1:"10",x2:"4",y2:"3"}),r.jsx("line",{x1:"12",y1:"21",x2:"12",y2:"12"}),r.jsx("line",{x1:"12",y1:"8",x2:"12",y2:"3"}),r.jsx("line",{x1:"20",y1:"21",x2:"20",y2:"16"}),r.jsx("line",{x1:"20",y1:"12",x2:"20",y2:"3"}),r.jsx("line",{x1:"1",y1:"14",x2:"7",y2:"14"}),r.jsx("line",{x1:"9",y1:"8",x2:"15",y2:"8"}),r.jsx("line",{x1:"17",y1:"16",x2:"23",y2:"16"})]}),"Filters"]})]}),r.jsxs("div",{className:"shop-layout",children:[r.jsx("aside",{className:`shop-sidebar ${C?"shop-sidebar--open":""}`,children:r.jsxs("div",{className:"shop-sidebar__panel",children:[r.jsxs("div",{className:"shop-sidebar__section",children:[r.jsx("h2",{className:"shop-sidebar__title",children:"Categories"}),r.jsx("ul",{className:"shop-sidebar__list",children:Jp.map(E=>r.jsxs("li",{className:`shop-sidebar__item ${s===E?"shop-sidebar__item--active":""}`,onClick:()=>l(E),children:[r.jsx("span",{className:"shop-sidebar__radio",children:r.jsx("span",{className:"shop-sidebar__radio-inner"})}),E]},E))})]}),r.jsxs("div",{className:"shop-sidebar__section",children:[r.jsx("h2",{className:"shop-sidebar__title",children:"Price Range"}),r.jsx("div",{className:"shop-sidebar__price-wrap",children:r.jsxs("div",{className:"shop-sidebar__price-row",children:[r.jsx("input",{className:"shop-sidebar__price-input",type:"number",placeholder:"Min",min:"0",value:m,onChange:E=>b(E.target.value)}),r.jsx("span",{className:"shop-sidebar__price-dash",children:"–"}),r.jsx("input",{className:"shop-sidebar__price-input",type:"number",placeholder:"Max",min:"0",value:_,onChange:E=>j(E.target.value)})]})})]})]})}),r.jsxs("div",{className:"products-area",children:[r.jsxs("div",{className:"products-meta",children:[r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1rem"},children:[r.jsxs("p",{className:"products-count",children:[r.jsx("span",{children:u?t.size:ie.length}),u?"item":"product",(u?t.size:ie.length)!==1?"s":""," ",u?"in wishlist":"found"]}),r.jsxs("button",{onClick:()=>f(!u),style:{background:u?"var(--teal)":"var(--white)",color:u?"var(--white)":"var(--teal)",border:"1.5px solid var(--teal)",padding:"0.5rem 1rem",borderRadius:"999px",cursor:"pointer",fontSize:"0.9rem",fontWeight:"600",transition:"all 0.3s",display:"flex",alignItems:"center",gap:"0.5rem"},children:[r.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:u?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),u?"Wishlist":"View Wishlist"]})]}),S.length>0&&r.jsxs("div",{className:"active-filters",children:[S.map((E,R)=>r.jsxs("button",{className:"filter-chip",onClick:()=>{E.type==="category"&&l("All"),E.type==="search"&&c(""),E.type==="min"&&b(""),E.type==="max"&&j("")},children:[E.label,r.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),r.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})]},R)),r.jsx("button",{className:"filter-chip filter-chip--clear",onClick:L,children:"Clear all"})]})]}),ie.length===0?r.jsxs("div",{className:"products-empty",children:[r.jsx("p",{className:"products-empty__title",children:"No products found"}),r.jsx("p",{children:"Try adjusting your search or filters."})]}):r.jsx("div",{className:"products-grid",children:ie.map((E,R)=>r.jsxs("div",{className:`product-card reveal reveal-delay-${R%3+1}`,ref:Ge,children:[r.jsxs("div",{className:"product-card__image-wrap",children:[r.jsx("img",{src:E.image,alt:E.name,onError:Y=>{Y.target.style.display="none";const k=Y.target.parentElement.querySelector(".product-card__placeholder");k&&(k.style.display="flex")}}),r.jsx("div",{className:"product-card__placeholder",style:{display:"none"},children:r.jsxs("svg",{width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]})}),E.badge&&r.jsx("span",{className:"product-card__badge",children:E.badge})]}),r.jsxs("div",{className:"product-card__body",children:[r.jsx("span",{className:"product-card__name",children:E.name}),r.jsx(tm,{rating:E.rating}),r.jsxs("span",{className:"product-card__price",children:["₱",E.price.toFixed(2)]}),r.jsxs("div",{className:"product-card__actions",children:[r.jsx("button",{className:"product-card__btn",onClick:()=>F(E.id),children:"Add to Cart"}),r.jsx("button",{className:`product-card__wishlist ${t.has(E.id)?"product-card__wishlist--active":""}`,onClick:()=>a(E.id),"aria-label":"Add to wishlist",children:r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:t.has(E.id)?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})})})]})]})]},E.id))})]})]})]}),y&&r.jsxs("div",{style:{position:"fixed",bottom:"2rem",left:"50%",transform:"translateX(-50%)",background:"linear-gradient(135deg, var(--teal) 0%, var(--teal-light) 100%)",color:"var(--white)",padding:"1rem 1.5rem",borderRadius:"999px",boxShadow:"var(--shadow-lg)",display:"flex",alignItems:"center",gap:"0.75rem",fontSize:"0.95rem",fontWeight:"600",zIndex:1e3,animation:"slideInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)"},children:[r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"20 6 9 17 4 12"})}),x]})]})]})},nm=({onSwitchToLanding:e,onSwitchToServices:t,cartItems:n=[],onRemoveFromCart:a})=>{const[i,o]=w.useState("delivery"),s=n,l=s.reduce((d,c)=>d+c.price*c.quantity,0).toFixed(2);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"cart-page",children:[r.jsxs("section",{className:"cart-hero",children:[r.jsxs("div",{className:"cart-hero__bg",children:[r.jsx("div",{className:"cart-hero__blob cart-hero__blob--1"}),r.jsx("div",{className:"cart-hero__blob cart-hero__blob--2"})]}),r.jsxs("div",{className:"cart-hero__content",children:[r.jsx("div",{className:"cart-hero__label",children:"Shopping"}),r.jsxs("h1",{className:"cart-hero__title",children:["Your ",r.jsx("span",{children:"Cart"})]}),r.jsx("p",{className:"cart-hero__subtitle",children:"Review your items and proceed to checkout when ready."})]})]}),r.jsxs("main",{className:"cart-content",children:[r.jsx("div",{className:"cart-card",children:s.length>0?s.map((d,c)=>r.jsxs("div",{className:"cart-item",children:[r.jsxs("div",{className:"cart-item__info",children:[r.jsx("div",{className:"cart-item__icon",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}),r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]})}),r.jsxs("div",{children:[r.jsx("p",{className:"cart-item__name",children:d.name}),r.jsxs("p",{className:"cart-item__qty",children:["Qty: ",d.quantity," × ₱",d.price.toFixed(2)]})]})]}),r.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"1.5rem"},children:[r.jsxs("span",{className:"cart-item__price",children:["₱",(d.price*d.quantity).toFixed(2)]}),r.jsx("button",{onClick:()=>a(d.id),style:{background:"none",border:"none",color:"#c9a96e",cursor:"pointer",fontSize:"1.1rem",padding:"0.5rem",display:"flex",alignItems:"center",justifyContent:"center",transition:"color 0.3s"},onMouseEnter:g=>g.target.style.color="#e74c3c",onMouseLeave:g=>g.target.style.color="#c9a96e",title:"Remove item",children:"✕"})]})]},c)):r.jsxs("div",{className:"cart-empty",children:[r.jsxs("svg",{className:"cart-empty__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}),r.jsx("path",{d:"M3 6h18"}),r.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]}),r.jsx("p",{className:"cart-empty__text",children:"Your cart is empty."}),r.jsx("p",{className:"cart-empty__hint",children:"Add items from our shop to get started."})]})}),r.jsxs("div",{className:"cart-summary",children:[r.jsxs("div",{className:"cart-summary__row",children:[r.jsxs("div",{className:"cart-options",children:[r.jsxs("label",{className:"cart-option",children:[r.jsx("input",{type:"radio",name:"delivery",value:"delivery",checked:i==="delivery",onChange:()=>o("delivery")}),"Delivery"]}),r.jsxs("label",{className:"cart-option",children:[r.jsx("input",{type:"radio",name:"delivery",value:"pickup",checked:i==="pickup",onChange:()=>o("pickup")}),"Pickup"]})]}),r.jsxs("div",{className:"cart-total",children:[r.jsx("span",{className:"cart-total__label",children:"Total"}),r.jsxs("span",{className:"cart-total__value",children:["₱",l.toLocaleString()]})]})]}),r.jsx("hr",{className:"cart-divider"}),r.jsxs("div",{className:"cart-actions",children:[r.jsxs("button",{className:"cart-btn cart-btn--secondary",onClick:t,children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),r.jsx("polyline",{points:"12 19 5 12 12 5"})]}),"Add More Items"]}),r.jsxs("button",{className:"cart-btn cart-btn--primary","data-require-auth":"true",children:["Checkout",r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),r.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]})]})]})]})},am=({scrollToFaq:e,scrollToMap:t})=>{const n=w.useRef([]),a=w.useRef(null),i=w.useRef(null),[o,s]=w.useState(-1);w.useEffect(()=>{const c=new IntersectionObserver(g=>{g.forEach(h=>{h.isIntersecting&&h.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(g=>g&&c.observe(g)),()=>c.disconnect()},[]),w.useEffect(()=>{e&&a.current&&a.current.scrollIntoView({behavior:"smooth",block:"start"})},[e]),w.useEffect(()=>{t&&i.current&&i.current.scrollIntoView({behavior:"smooth",block:"start"})},[t]);const l=c=>{c&&!n.current.includes(c)&&n.current.push(c)},d=[{question:"What services do you offer?",answer:r.jsx(r.Fragment,{children:"We offer a comprehensive range of pet care services including boutique pet hotel & daycare, luxury grooming & spa, veterinary care (vaccinations), professional dog training, and in-store pet essentials."})},{question:"What are your service hours?",answer:r.jsx(r.Fragment,{children:r.jsxs("ul",{style:{paddingLeft:"1.25rem",margin:0,display:"flex",flexDirection:"column",gap:"0.75rem"},children:[r.jsxs("li",{children:[r.jsx("strong",{children:"Pawtel"})," (pet hotel and daycare) is open ",r.jsx("strong",{children:"24 hours"})," a day, even during the holidays. Walk-ins are encouraged between ",r.jsx("strong",{children:"9:00 A.M. to 6:00 P.M."})," Early check-in and late check-out fees apply earlier and beyond those times, respectively."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Pawlor"})," (luxury grooming & spa) is open daily, including holidays, from ",r.jsx("strong",{children:"10:00 A.M. to 7:00 P.M."})," While walk-ins are welcome, we encourage scheduling online through our ",r.jsx("strong",{children:"Book Now"})," page to ensure your space is reserved. A ",r.jsx("strong",{children:"₱100 non-refundable deposit"})," is required to secure your slot and will be deducted from your final bill."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Pawtect"})," (veterinary care) is open for vaccinations only and is scheduled by appointment."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Pawcademy"})," (dog training) hours are scheduled by appointment only."]}),r.jsxs("li",{children:[r.jsx("strong",{children:"Pawvide"})," (in-store pet essentials) is open from ",r.jsx("strong",{children:"9:00 A.M. to 6:00 P.M."})]})]})})},{question:"Do you also accept hourly stays?",answer:r.jsxs(r.Fragment,{children:["Yes, we do. Our daycare service offers hourly rates for both walk-ins and online bookings via our ",r.jsx("strong",{children:"Book Now"})," page."]})},{question:"Do you have any restrictions for accommodating pets?",answer:r.jsxs(r.Fragment,{children:[r.jsx("p",{style:{marginBottom:"0.75rem"},children:"Yes — this is to ensure all accommodated pets remain risk-free."}),r.jsx("p",{style:{marginBottom:"0.5rem",fontWeight:700,color:"var(--teal)"},children:"Key Restrictions:"}),r.jsxs("ul",{style:{paddingLeft:"1.25rem",margin:0,display:"flex",flexDirection:"column",gap:"0.4rem"},children:[r.jsxs("li",{children:["Pets with incomplete ",r.jsx("strong",{children:"vaccinations"})]}),r.jsxs("li",{children:["Pets with ticks, fleas, and other internal and external ",r.jsx("strong",{children:"parasites"})]}),r.jsxs("li",{children:["Pets with ",r.jsx("strong",{children:"illnesses"}),", ",r.jsx("strong",{children:"injuries"}),", and ",r.jsx("strong",{children:"ongoing medications"})]}),r.jsxs("li",{children:["Pets with extreme ",r.jsx("strong",{children:"aggression"})]}),r.jsxs("li",{children:["Pets who are ",r.jsx("strong",{children:"in heat"}),", ",r.jsx("strong",{children:"lactating"}),", or ",r.jsx("strong",{children:"pregnant"})]}),r.jsxs("li",{children:["Pets ",r.jsx("strong",{children:"younger than 6 months"})," old"]})]}),r.jsx("p",{style:{marginTop:"0.75rem"},children:"Pets over 10 years old require a quick safety assessment before their stay."})]})},{question:"Where are you located?",answer:r.jsxs(r.Fragment,{children:["Pawsitive is located on the ",r.jsx("strong",{children:"3rd Floor of Allianceland Tower, Paseo de Roxas cor. Dela Rosa St., Legazpi Village, Makati City"}),", an area surrounded by many nearby establishments including restaurants, wellness clinics, and other lifestyle destinations."]})},{question:"How can I book a service?",answer:r.jsxs(r.Fragment,{children:["You may book through our website's ",r.jsx("strong",{children:"Book Now"})," page or contact us directly through our ",r.jsx("strong",{children:"Facebook Messenger"})," for assistance."]})},{question:"Do you provide updates on our pets during their stay or visit?",answer:r.jsx(r.Fragment,{children:"Yes. We can provide scheduled updates, photos, or video calls upon the request of pet owners."})}];return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
          max-height: 900px;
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
      `}),r.jsxs("div",{className:"about-page",children:[r.jsxs("section",{className:"about-hero",children:[r.jsxs("div",{className:"about-hero__bg",children:[r.jsx("div",{className:"about-hero__blob about-hero__blob--1"}),r.jsx("div",{className:"about-hero__blob about-hero__blob--2"})]}),r.jsxs("div",{className:"about-hero__content",children:[r.jsx("div",{className:"about-hero__label",children:"Get to Know Us"}),r.jsxs("h1",{className:"about-hero__title",children:["About ",r.jsx("span",{children:"Pawsitive"})]}),r.jsx("p",{className:"about-hero__subtitle",children:"Refined stays, professional care, and happy tails in the heart of Makati City."})]})]}),r.jsxs("main",{className:"about-content",children:[r.jsxs("div",{className:"about-tagline-card reveal",ref:l,children:[r.jsxs("p",{className:"about-tagline",children:["Where Every Paw is ",r.jsx("span",{children:"Family"}),"."]}),r.jsx("p",{className:"about-intro",children:"Located in the heart of Makati, Pawsitive is a boutique pet hotel and wellness hub designed for the modern pet parent. We believe that pet care should be more than just a service — it should be a refined experience. From boutique-style stays to professional clinical care, we provide a sanctuary where safety, comfort, and style meet."})]}),r.jsxs("div",{className:"about-sections",children:[r.jsxs("div",{className:"about-card reveal reveal-delay-1",ref:l,children:[r.jsx("div",{className:"about-card__icon",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"}),r.jsx("path",{d:"M12 7v5l3 3"})]})}),r.jsx("h2",{className:"about-card__title",children:"Our Philosophy"}),r.jsx("p",{className:"about-card__text",children:`At Pawsitive, we understand that your pets are your "pawbabies." That's why we've moved away from the traditional kennel model, opting instead for a structured, calm, and sophisticated environment. Whether your pet is here for a weekend getaway in our hotel or a foundational session at our Academy, they receive personalized attention from handlers who truly care.`})]}),r.jsxs("div",{className:"about-card reveal reveal-delay-2",ref:l,children:[r.jsx("div",{className:"about-card__icon",children:r.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})})}),r.jsx("h2",{className:"about-card__title",children:"Connect With Us"}),r.jsx("p",{className:"about-card__text",children:"Experience the Pawsitive difference. Whether you need a ride to the clinic or a luxury stay for your furry friend, we are here to help."}),r.jsxs("div",{className:"about-contact__list",children:[r.jsxs("div",{className:"about-contact__item",children:[r.jsxs("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),r.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),r.jsxs("span",{children:[r.jsx("span",{className:"about-contact__label",children:"Location:"})," 3/F, Allianceland Tower, Paseo de Roxas cor. Dela Rosa St, Legazpi Village, Makati, Philippines, 1200"]})]}),r.jsxs("div",{className:"about-contact__item",children:[r.jsx("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),r.jsxs("span",{children:[r.jsx("span",{className:"about-contact__label",children:"Phone:"})," 0956 274 8619"]})]}),r.jsxs("div",{className:"about-contact__item",children:[r.jsxs("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),r.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),r.jsxs("span",{children:[r.jsx("span",{className:"about-contact__label",children:"Email:"})," pawsitivemakati@gmail.com"]})]}),r.jsxs("div",{className:"about-contact__item",children:[r.jsxs("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"10"}),r.jsx("path",{d:"M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"})]}),r.jsxs("span",{children:[r.jsx("span",{className:"about-contact__label",children:"Socials:"})," @pawsitivemakati"]})]})]})]})]}),r.jsxs("section",{className:"about-faq reveal",ref:c=>{l(c),a.current=c},children:[r.jsx("h2",{className:"about-faq__title",children:"FAQ — General Questions"}),r.jsx("div",{className:"about-faq__list",children:d.map((c,g)=>r.jsxs("div",{className:`about-faq__item ${o===g?"about-faq__item--open":""}`,onClick:()=>s(o===g?-1:g),children:[r.jsxs("div",{className:"about-faq__header",children:[r.jsx("span",{className:"about-faq__question",children:c.question}),r.jsx("svg",{className:"about-faq__arrow",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("polyline",{points:"6 9 12 15 18 9"})})]}),r.jsx("div",{className:"about-faq__body",children:r.jsx("div",{className:"about-faq__answer",children:c.answer})})]},g))})]}),r.jsxs("section",{className:"about-map reveal",ref:c=>{l(c),i.current=c},children:[r.jsxs("div",{className:"about-map__header",children:[r.jsx("h2",{className:"about-map__title",children:"Check us in Google Maps"}),r.jsx("p",{className:"about-map__subtitle",children:"3/F, Allianceland Tower, Paseo de Roxas cor. Dela Rosa St, Legazpi Village, Makati"})]}),r.jsx("iframe",{className:"about-map__frame",src:"https://maps.google.com/maps?q=Pawsitive+Makati+City&t=k&z=17&ie=UTF8&iwloc=&output=embed",title:"Pawsitive Makati City Location",allowFullScreen:!0,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),r.jsx("div",{className:"about-map__footer",children:r.jsxs("a",{className:"about-map__link",href:"https://maps.app.goo.gl/v4FNhWtxSbP2wMyy5",target:"_blank",rel:"noopener noreferrer",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),r.jsx("polyline",{points:"15 3 21 3 21 9"}),r.jsx("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),"Open in Google Maps"]})})]}),r.jsx("div",{className:"about-footer",children:r.jsx("p",{className:"about-footer__text",children:"Refined Stays. Professional Care. Happy Tails."})})]})]})]})},im=["Akita","American Shorthair","Australian Shepherd","Abyssinian","Beagle","Bichon Frise","Birman","Bombay","Border Collie","Boxer","Brittany Spaniel","Bulldog","Burmese","Chihuahua","Chow Chow","Cocker Spaniel","Cornish Rex","Corgi","Dachshund","Dalmatian","Devon Rex","Doberman Pinscher","Egyptian Mau","Exotic Shorthair","German Shepherd","Golden Retriever","Great Dane","Greyhound","Husky","Jack Russell Terrier","Korat","Lhasa Apso","LaPerm","Labrador Retriever","Maltese","Mastiff","Maine Coon","Miniature Pinscher","Newfoundland","Ocicat","Papillon","Peterbald","Pitbull","Pomeranian","Poodle","Pug","Ragdoll","Ragamuffin","Rottweiler","Russian Blue","Saint Bernard","Samoyed","Savannah","Schnauzer","Scottish Fold","Selkirk Rex","Shar Pei","Shiba Inu","Shih Tzu","Siberian","Siamese","Singapura","Sphynx","Tonkinese","Turkish Angora","Turkish Van","Yorkshire Terrier"].sort(),om=["Abyssinian","American Shorthair","Ocicat","Balinese","Bengal","Birman","Bombay","British Shorthair","Burmese","Cornish Rex","Cymric","Devon Rex","Egyptian Mau","Exotic Shorthair","Javanese","Korat","LaPerm","Lhasa Apso","Maine Coon","Manx","Norwegian Forest Cat","Persian","Peterbald","Ragamuffin","Ragdoll","Russian Blue","Savannah","Scottish Fold","Selkirk Rex","Shar Pei","Shiba Inu","Shih Tzu","Siberian","Siamese","Singapura","Sphynx","Tonkinese","Turkish Angora","Turkish Van","Ragdoll"].sort(),sm=({pets:e=[],onAddPet:t,onViewPet:n,onBack:a})=>{const[i,o]=w.useState(null),[s,l]=w.useState(!1),[d,c]=w.useState(null),[g,h]=w.useState(!1),[m,b]=w.useState({name:"",breed:"",birthdate:"",age:"",sex:"",weight:"",vaccinationRecords:"",dietaryRestrictions:"",allergies:"",medications:"",disability:"",image:"",qrCode:"",temperament:"",triggers:"",socialPreference:"",compatibility:"",room:"",kennelNo:"",ownerName:"",contactNo:""}),_=()=>{l(!0)},j=S=>{c(S),l(!1),h(!0),b({...m,type:S})},C=S=>{const{name:L,value:F}=S.target;b({...m,[L]:F})},p=S=>{const{name:L,files:F}=S.target;if(F&&F[0]){const ie=new FileReader;ie.onload=Q=>{b(Ge=>({...Ge,[L]:Q.target.result}))},ie.readAsDataURL(F[0])}},u=()=>{if(["name","breed","birthdate","age","sex","weight","vaccinationRecords","dietaryRestrictions","allergies","medications","disability","temperament","triggers","socialPreference","compatibility","ownerName","contactNo"].filter(Q=>!m[Q]).length>0){alert("Please fill in all required fields");return}const F=`PET-${Math.random().toString(36).substr(2,9).toUpperCase()}`,ie=`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`Pet ID: ${F} | Name: ${m.name}`)}`;t&&t({...m,id:F,qrCode:ie,type:d}),h(!1),c(null),b({name:"",breed:"",birthdate:"",age:"",sex:"",weight:"",vaccinationRecords:"",dietaryRestrictions:"",allergies:"",medications:"",disability:"",image:"",qrCode:"",temperament:"",triggers:"",socialPreference:"",compatibility:"",room:"",kennelNo:"",ownerName:"",contactNo:""})},f=()=>{h(!1),c(null)},y=S=>{const L=(S||"").toLowerCase();return L.includes("cat")?"🐱":L.includes("bird")?"🐦":L.includes("rabbit")||L.includes("bunny")?"🐰":L.includes("hamster")||L.includes("rodent")?"🐹":L.includes("fish")?"🐠":"🐶"},P=e,x=e.length===0,v=w.useRef([]);w.useEffect(()=>{const S=new IntersectionObserver(L=>{L.forEach(F=>{F.isIntersecting&&F.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return v.current.forEach(L=>L&&S.observe(L)),()=>S.disconnect()},[]);const z=S=>{S&&!v.current.includes(S)&&v.current.push(S)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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

        .mypet-hero__back {
          position: absolute;
          top: 1.25rem;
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
          z-index: 2;
        }

        .mypet-hero__back:hover {
          background: rgba(255,255,255,0.25);
          transform: translateX(-3px);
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
          min-height: 260px;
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
          opacity: 0;
          cursor: pointer;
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

        .form-section__content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .form-section__content--full {
          grid-template-columns: 1fr;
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
      `}),r.jsxs("div",{className:"mypet-page",children:[r.jsxs("div",{className:"mypet-hero",children:[r.jsxs("div",{className:"mypet-hero__bg",children:[r.jsx("div",{className:"mypet-hero__blob mypet-hero__blob--1"}),r.jsx("div",{className:"mypet-hero__blob mypet-hero__blob--2"})]}),a&&r.jsx("button",{className:"mypet-hero__back",onClick:a,children:"← Back"}),r.jsxs("div",{className:"mypet-hero__content",children:[r.jsx("div",{className:"mypet-hero__label",children:"Your Companions"}),r.jsxs("h1",{className:"mypet-hero__title",children:["My Pets ",r.jsx("span",{children:"🐾"})]}),r.jsx("p",{className:"mypet-hero__subtitle",children:x?"Your furry family starts here. Add your first pet!":"Keep track of your companions, appointments, and health."})]})]}),r.jsx("div",{className:"mypet-wave",children:r.jsx("svg",{viewBox:"0 0 1440 50",preserveAspectRatio:"none",children:r.jsx("path",{fill:"#faf8f5",d:"M0,30 C360,60 720,10 1080,35 C1260,48 1380,45 1440,35 L1440,50 L0,50 Z"})})}),r.jsx("div",{className:"mypet-content",children:x?r.jsxs("div",{className:"mypet-empty reveal",ref:z,children:[r.jsx("div",{className:"mypet-empty__art",children:"🐕🐈"}),r.jsx("h2",{className:"mypet-empty__title",children:"No pets yet"}),r.jsx("p",{className:"mypet-empty__text",children:"Add your pet to keep track of their health, appointments, and services all in one place."}),r.jsx("button",{className:"mypet-empty__btn",onClick:_,"data-require-auth":"true",children:"Add Your First Pet"})]}):r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"mypet-section__header",children:[r.jsx("h2",{className:"mypet-section__title",children:"Your Companions"}),r.jsxs("button",{className:"mypet-add-btn",onClick:_,"data-require-auth":"true",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",children:[r.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]}),"Add Pet"]})]}),r.jsxs("div",{className:"mypet-grid",children:[P.map(S=>r.jsxs("div",{className:"pet-card reveal",ref:z,onClick:()=>n(S),children:[r.jsx("div",{className:"pet-card__image",children:S.image?r.jsx("img",{src:S.image,alt:S.name}):r.jsx("span",{children:y(S.type)})}),r.jsxs("div",{className:"pet-card__info",children:[r.jsx("div",{className:"pet-card__name",children:S.name}),r.jsxs("div",{className:"pet-card__breed",children:["Breed: ",S.breed]})]}),r.jsxs("div",{className:"pet-card__id",children:[r.jsx("span",{className:"pet-card__id-label",children:"ID:"}),r.jsx("span",{children:S.id})]}),r.jsx("div",{className:"pet-card__qr",children:S.qrCode?r.jsx("img",{src:S.qrCode,alt:"QR Code"}):r.jsx("div",{className:"pet-card__qr-placeholder",children:r.jsxs("svg",{width:"32",height:"32",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"})]})})})]},S.id)),r.jsxs("div",{className:"add-pet-card",onClick:_,"data-require-auth":"true",children:[r.jsx("div",{className:"add-pet-card__icon",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",children:[r.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),r.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]})}),r.jsx("span",{className:"add-pet-card__text",children:"Add Pet"}),r.jsx("span",{className:"add-pet-card__sub",children:"Register a new companion"})]})]})]})})]}),s&&r.jsx("div",{className:"modal-overlay",onClick:()=>l(!1),children:r.jsxs("div",{className:"pet-type-modal",onClick:S=>S.stopPropagation(),children:[r.jsx("h2",{className:"pet-type-modal__title",children:"What type of pet are you adding?"}),r.jsxs("div",{className:"pet-type-modal__options",children:[r.jsxs("div",{className:"pet-type-option",onClick:()=>j("Dog"),children:[r.jsx("span",{className:"pet-type-option__emoji",children:"🐕"}),r.jsx("span",{className:"pet-type-option__label",children:"Dog"})]}),r.jsxs("div",{className:"pet-type-option",onClick:()=>j("Cat"),children:[r.jsx("span",{className:"pet-type-option__emoji",children:"🐱"}),r.jsx("span",{className:"pet-type-option__label",children:"Cat"})]})]}),r.jsx("div",{className:"pet-type-modal__actions",children:r.jsx("button",{className:"modal-btn modal-btn--secondary",onClick:()=>l(!1),children:"Cancel"})})]})}),g&&r.jsx("div",{className:"modal-overlay",onClick:f,children:r.jsxs("div",{className:"pet-form-modal",onClick:S=>S.stopPropagation(),children:[r.jsxs("div",{className:"pet-form-modal__header",children:[r.jsxs("h2",{className:"pet-form-modal__title",children:["Add ",d]}),r.jsx("button",{className:"pet-form-modal__close",onClick:f,children:"✕"})]}),r.jsxs("div",{className:"pet-form-avatar",children:[r.jsxs("div",{className:"pet-form-avatar__preview",children:[m.image?r.jsx("img",{src:m.image,alt:"Pet preview"}):r.jsx("span",{children:d?d==="Cat"?"🐱":"🐕":"🐾"}),r.jsx("input",{type:"file",className:"pet-form-avatar__input",name:"image",accept:"image/*",onChange:p})]}),r.jsx("label",{className:"pet-form-avatar__label",children:"Upload Profile Picture"})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("label",{className:"form-section__title",children:"Physical & Health Records"}),r.jsxs("div",{className:"form-section__content",children:[r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Pet Name ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"name",value:m.name,onChange:C,placeholder:"e.g., Bella",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Breed ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsxs("select",{className:"form-group__select",name:"breed",value:m.breed,onChange:C,required:!0,children:[r.jsx("option",{value:"",children:"-- Select a Breed --"}),(d==="Dog"?im:om).map(S=>r.jsx("option",{value:S,children:S},S))]})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Birthdate ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"date",className:"form-group__input",name:"birthdate",value:m.birthdate,onChange:C,required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Age ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"age",value:m.age,onChange:C,placeholder:"e.g., 4 months",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Sex ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsxs("select",{className:"form-group__select",name:"sex",value:m.sex,onChange:C,required:!0,children:[r.jsx("option",{value:"",children:"Select"}),r.jsx("option",{value:"Male",children:"Male"}),r.jsx("option",{value:"Female",children:"Female"})]})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Weight ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"weight",value:m.weight,onChange:C,placeholder:"e.g., 8 lbs",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Vaccination Records ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"vaccinationRecords",value:m.vaccinationRecords,onChange:C,placeholder:"e.g., None",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Dietary Restrictions ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"dietaryRestrictions",value:m.dietaryRestrictions,onChange:C,placeholder:"e.g., None",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Allergies ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"allergies",value:m.allergies,onChange:C,placeholder:"e.g., None",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Disability ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"disability",value:m.disability,onChange:C,placeholder:"e.g., None",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Medications ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"medications",value:m.medications,onChange:C,placeholder:"e.g., Vitamins",required:!0})]})]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("label",{className:"form-section__title",children:"Behavioral & Conflict-Aware"}),r.jsxs("div",{className:"form-section__content",children:[r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Temperament ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"temperament",value:m.temperament,onChange:C,placeholder:"e.g., Amicous",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Triggers ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"triggers",value:m.triggers,onChange:C,placeholder:"e.g., Loud Noise",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Social Preference ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"socialPreference",value:m.socialPreference,onChange:C,placeholder:"e.g., Solo",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Compatibility ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"compatibility",value:m.compatibility,onChange:C,placeholder:"e.g., Dogs",required:!0})]})]})]}),r.jsxs("div",{className:"form-section",children:[r.jsx("label",{className:"form-section__title",children:"Contact Details"}),r.jsxs("div",{className:"form-section__content",children:[r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Owner's Name ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"text",className:"form-group__input",name:"ownerName",value:m.ownerName,onChange:C,placeholder:"e.g., Paolo De Jesus",required:!0})]}),r.jsxs("div",{className:"form-group",children:[r.jsxs("label",{className:"form-group__label",children:["Contact No. ",r.jsx("span",{style:{color:"red"},children:"*"})]}),r.jsx("input",{type:"tel",className:"form-group__input",name:"contactNo",value:m.contactNo,onChange:C,placeholder:"e.g., 09123456789",required:!0})]})]})]}),r.jsxs("div",{className:"pet-form-modal__actions",children:[r.jsx("button",{className:"pet-form-modal__action-btn pet-form-modal__action-btn--save",onClick:u,children:"Save"}),r.jsx("button",{className:"pet-form-modal__action-btn pet-form-modal__action-btn--cancel",onClick:f,children:"Cancel"})]})]})})]})},lm=({pet:e,onBack:t,onDelete:n,isAuthenticated:a,userMenuItems:i})=>{const[o,s]=w.useState(!1);if(!e)return null;const l=h=>{const m=(h||"").toLowerCase();return m.includes("cat")?"🐱":m.includes("dog")?"🐕":m.includes("bird")?"🐦":m.includes("rabbit")||m.includes("bunny")?"🐰":m.includes("hamster")||m.includes("rodent")?"🐹":m.includes("fish")?"🐠":"🐶"},d=()=>{s(!0)},c=()=>{s(!1),n&&n(e),t&&t()},g=()=>{s(!1)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"petprofile-page",children:[r.jsxs("div",{className:"petprofile-hero",children:[r.jsx("button",{className:"petprofile-hero__back",onClick:t,children:"← Back"}),r.jsxs("button",{className:"petprofile-hero__delete",onClick:d,children:[r.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("polyline",{points:"3 6 5 6 21 6"}),r.jsx("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),r.jsx("path",{d:"M10 11v6"}),r.jsx("path",{d:"M14 11v6"}),r.jsx("path",{d:"M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"})]}),r.jsx("span",{children:"Delete"})]}),r.jsxs("div",{className:"petprofile-hero__content",children:[r.jsx("div",{className:"petprofile-hero__image",children:e.image?r.jsx("img",{src:e.image,alt:e.name}):r.jsx("span",{children:l(e.type)})}),r.jsxs("div",{className:"petprofile-hero__info",children:[r.jsx("h1",{className:"petprofile-hero__title",children:e.name}),r.jsxs("p",{className:"petprofile-hero__breed",children:["Breed: ",e.breed]}),r.jsxs("p",{className:"petprofile-hero__id",children:["ID: ",e.id]})]}),r.jsx("div",{className:"petprofile-hero__qr",children:e.qrCode?r.jsx("img",{src:e.qrCode,alt:"QR Code"}):r.jsx("div",{className:"petprofile-hero__qr-placeholder",children:r.jsxs("svg",{width:"40",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"3",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"14",y:"14",width:"7",height:"7",rx:"1"}),r.jsx("rect",{x:"3",y:"14",width:"7",height:"7",rx:"1"})]})})})]})]}),r.jsx("div",{className:"petprofile-container",children:r.jsxs("div",{className:"petprofile-content",children:[r.jsxs("div",{className:"petprofile-section",children:[r.jsx("h2",{className:"petprofile-section__title",children:"Basic Information"}),r.jsxs("div",{className:"petprofile-grid",children:[r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Pet ID"}),r.jsx("span",{className:"petprofile-item__value",children:e.id})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Breed"}),r.jsx("span",{className:"petprofile-item__value",children:e.breed})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Birthdate"}),r.jsx("span",{className:"petprofile-item__value",children:e.birthdate})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Age"}),r.jsx("span",{className:"petprofile-item__value",children:e.age})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Sex"}),r.jsx("span",{className:"petprofile-item__value",children:e.sex})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Weight"}),r.jsx("span",{className:"petprofile-item__value",children:e.weight})]})]})]}),r.jsxs("div",{className:"petprofile-section",children:[r.jsx("h2",{className:"petprofile-section__title",children:"Health Information"}),r.jsxs("div",{className:"petprofile-grid",children:[r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Vaccination Records"}),r.jsx("span",{className:"petprofile-item__value",children:e.vaccinationRecords})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Dietary Restrictions"}),r.jsx("span",{className:"petprofile-item__value",children:e.dietaryRestrictions})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Allergies"}),r.jsx("span",{className:"petprofile-item__value",children:e.allergies})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Medications"}),r.jsx("span",{className:"petprofile-item__value",children:e.medications})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Disability"}),r.jsx("span",{className:"petprofile-item__value",children:e.disability||"None"})]})]})]}),r.jsxs("div",{className:"petprofile-section",children:[r.jsx("h2",{className:"petprofile-section__title",children:"Behavioral Information"}),r.jsxs("div",{className:"petprofile-grid",children:[r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Temperament"}),r.jsx("span",{className:"petprofile-item__value",children:e.temperament})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Triggers"}),r.jsx("span",{className:"petprofile-item__value",children:e.triggers})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Social Preference"}),r.jsx("span",{className:"petprofile-item__value",children:e.socialPreference})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Compatibility"}),r.jsx("span",{className:"petprofile-item__value",children:e.compatibility})]})]})]}),r.jsxs("div",{className:"petprofile-section",children:[r.jsx("h2",{className:"petprofile-section__title",children:"Owner Contact"}),r.jsxs("div",{className:"petprofile-grid",children:[r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Owner Name"}),r.jsx("span",{className:"petprofile-item__value",children:e.ownerName})]}),r.jsxs("div",{className:"petprofile-item",children:[r.jsx("span",{className:"petprofile-item__label",children:"Contact Number"}),r.jsx("span",{className:"petprofile-item__value",children:e.contactNo})]})]})]})]})})]}),o&&r.jsx("div",{className:"modal-overlay",onClick:g,children:r.jsxs("div",{className:"delete-confirm-modal",onClick:h=>h.stopPropagation(),children:[r.jsx("div",{className:"delete-confirm-modal__icon",children:r.jsxs("svg",{width:"28",height:"28",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("polyline",{points:"3 6 5 6 21 6"}),r.jsx("path",{d:"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"}),r.jsx("path",{d:"M10 11v6"}),r.jsx("path",{d:"M14 11v6"})]})}),r.jsx("h3",{className:"delete-confirm-modal__title",children:"Delete this profile?"}),r.jsxs("p",{className:"delete-confirm-modal__text",children:["Are you sure you want to delete ",r.jsx("strong",{children:e.name}),"'s profile? This action cannot be undone."]}),r.jsxs("div",{className:"delete-confirm-modal__actions",children:[r.jsx("button",{className:"modal-btn modal-btn--secondary",onClick:g,children:"Cancel"}),r.jsx("button",{className:"modal-btn modal-btn--danger",onClick:c,children:"Delete"})]})]})})]})},Js=[],dm={Upcoming:{bg:"rgba(42,158,143,0.1)",color:"#2a9d8f",label:"Upcoming"},Completed:{bg:"rgba(102,102,102,0.1)",color:"#666",label:"Completed"},Cancelled:{bg:"rgba(231,111,81,0.1)",color:"#e76f51",label:"Cancelled"}},cm=()=>{const[e,t]=w.useState("All"),n=e==="All"?Js:Js.filter(o=>o.status===e),a=w.useRef([]);w.useEffect(()=>{const o=new IntersectionObserver(s=>{s.forEach(l=>{l.isIntersecting&&l.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return a.current.forEach(s=>s&&o.observe(s)),()=>o.disconnect()},[]);const i=o=>{o&&!a.current.includes(o)&&a.current.push(o)};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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

        @media (max-width: 768px) {
          .booked-content { padding: 2rem 1.5rem 3rem; }
          .booked-grid { grid-template-columns: 1fr; }
          .booked-card__image { flex: 0 0 120px; }
          .booked-hero__title { font-size: 2.4rem; }
        }
      `}),r.jsxs("div",{className:"booked-page",children:[r.jsxs("section",{className:"booked-hero",children:[r.jsxs("div",{className:"booked-hero__bg",children:[r.jsx("div",{className:"booked-hero__blob booked-hero__blob--1"}),r.jsx("div",{className:"booked-hero__blob booked-hero__blob--2"})]}),r.jsxs("div",{className:"booked-hero__content",children:[r.jsx("div",{className:"booked-hero__label",children:"Appointments"}),r.jsxs("h1",{className:"booked-hero__title",children:["My ",r.jsx("span",{children:"Bookings"})]}),r.jsx("p",{className:"booked-hero__subtitle",children:"Manage your appointments and service history with ease."})]})]}),r.jsxs("main",{className:"booked-content",children:[r.jsx("div",{className:"booked-filters",children:["All","Upcoming","Completed","Cancelled"].map(o=>r.jsx("button",{className:`booked-filter-btn ${e===o?"booked-filter-btn--active":""}`,onClick:()=>t(o),children:o},o))}),r.jsx("div",{className:"booked-grid",children:n.length===0?r.jsxs("div",{className:"booked-empty reveal",ref:i,children:[r.jsxs("svg",{className:"booked-empty__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),r.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),r.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),r.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),r.jsx("p",{className:"booked-empty__title",children:"No bookings found"}),r.jsxs("p",{children:["You don't have any ",e.toLowerCase()," appointments."]})]}):n.map(o=>{const s=dm[o.status];return r.jsxs("div",{className:"booked-card reveal",ref:i,children:[r.jsxs("div",{className:"booked-card__image",children:[r.jsx("img",{src:o.image,alt:o.service,onError:l=>{l.target.style.display="none";const d=l.target.parentElement.querySelector(".booked-card__placeholder");d&&(d.style.display="flex")}}),r.jsx("div",{className:"booked-card__placeholder",style:{display:"none"},children:r.jsxs("svg",{width:"40",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]})})]}),r.jsxs("div",{className:"booked-card__body",children:[r.jsxs("div",{className:"booked-card__top",children:[r.jsx("span",{className:"booked-card__service",children:o.service}),r.jsx("span",{className:"booked-card__status",style:{background:s.bg,color:s.color},children:s.label})]}),r.jsx("span",{className:"booked-card__location",children:o.location}),r.jsxs("div",{className:"booked-card__row",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),r.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),r.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),r.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),o.date]}),r.jsxs("div",{className:"booked-card__row",children:[r.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"10"}),r.jsx("polyline",{points:"12 6 12 12 16 14"})]}),o.time]}),r.jsxs("div",{className:"booked-card__pet",children:[r.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),o.pet]}),r.jsxs("div",{className:"booked-card__actions",children:[r.jsx("button",{className:"booked-card__btn booked-card__btn--primary",children:"View Details"}),o.status==="Upcoming"&&r.jsx("button",{className:"booked-card__btn",children:"Cancel"})]})]})]},o.id)})})]})]})]})};function um(){const[e,t]=w.useState(!0),[n,a]=w.useState(!1);return w.useEffect(()=>{const i=setTimeout(()=>{a(!0),setTimeout(()=>t(!1),500)},2e3);return()=>clearTimeout(i)},[]),e?r.jsx("div",{style:{position:"fixed",top:0,left:0,width:"100vw",height:"100vh",display:"flex",justifyContent:"center",alignItems:"center",backgroundColor:"rgba(255, 255, 255, 0.5)",zIndex:9999,opacity:n?0:1,transition:"opacity 0.5s ease-out",pointerEvents:n?"none":"auto"},children:r.jsx("img",{src:"/loading.gif",alt:"Loading...",style:{maxWidth:"200px",maxHeight:"200px"}})}):null}const pm=({brandText:e,onBrandClick:t,links:n,rightLinks:a,rightAction:i,pets:o=[],userName:s=""})=>{const[l,d]=w.useState(!1);return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
        }

        .navbar__links {
          display: flex;
          align-items: center;
          gap: 2.5rem;
          list-style: none;
          margin: 0;
          padding: 0;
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
          min-width: 420px;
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
      `}),r.jsxs("nav",{className:"navbar",children:[r.jsxs("div",{className:"navbar__brand",onClick:t,children:[r.jsx("img",{src:"/logo.png",alt:"Pawsitive Logo",className:"navbar__logo"}),r.jsx("span",{className:"navbar__brand-text",children:e})]}),r.jsxs("ul",{className:`navbar__right ${l?"open":""}`,children:[n&&n.map(c=>r.jsxs("li",{className:"navbar__item",children:[r.jsx("button",{className:`navbar__link ${c.active?"navbar__link--active":""}`,onClick:()=>{d(!1),c.onClick()},children:c.label}),c.dropdown&&c.dropdown.length>0&&r.jsx("div",{className:`navbar__dropdown ${c.dropdown.length>4?"navbar__dropdown--wide":""}`,children:c.dropdown.map(g=>r.jsx("button",{className:"navbar__dropdown-item",onClick:()=>{d(!1),g.onClick()},children:g.label},g.label))}),c.label==="My Pet"&&r.jsxs("div",{className:"navbar__dropdown",children:[r.jsx("div",{className:"navbar__dropdown-title",children:"My Pets"}),o&&o.length>0?o.map((g,h)=>r.jsx("span",{className:"navbar__dropdown-item navbar__dropdown-item--muted",children:g.name||g},h)):r.jsx("span",{className:"navbar__dropdown-item navbar__dropdown-item--muted",children:"No pets added yet"})]})]},c.label)),a&&a.map(c=>r.jsx("li",{className:"navbar__item",children:c.label==="Cart"?r.jsx("button",{className:`navbar__link ${c.active?"navbar__link--active":""}`,onClick:()=>{d(!1),c.onClick()},"aria-label":"Cart",children:r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"9",cy:"21",r:"1"}),r.jsx("circle",{cx:"20",cy:"21",r:"1"}),r.jsx("path",{d:"M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"})]})}):r.jsx("button",{className:`navbar__link ${c.active?"navbar__link--active":""}`,onClick:()=>{d(!1),c.onClick()},children:c.label})},c.label)),i&&(Array.isArray(i)?r.jsx("li",{className:"navbar__actions",children:i.map((c,g)=>r.jsxs(r.Fragment,{children:[g>0&&r.jsx("span",{className:"navbar__actions-divider",children:"/"}),r.jsx("button",{className:"navbar__link navbar__link--cta",onClick:()=>{d(!1),c.onClick()},children:c.label},g)]}))}):r.jsx("li",{children:r.jsxs("button",{className:"navbar__user",onClick:()=>{d(!1),i.onClick()},"aria-label":i.label||"Profile",children:[i.icon==="user"&&r.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),s&&r.jsxs("span",{className:"navbar__user-name",children:["Hello, ",s]})]})}))]}),r.jsx("button",{className:"navbar__menu-btn",onClick:()=>d(!l),"aria-label":"Toggle menu",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:[r.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),r.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12"}),r.jsx("line",{x1:"3",y1:"18",x2:"21",y2:"18"})]})})]}),r.jsx("div",{className:"navbar__spacer"})]})},mm=({isOpen:e,onClose:t,onSignIn:n,onSignUp:a})=>e?r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsx("div",{className:"auth-modal-overlay",onClick:t,children:r.jsxs("div",{className:"auth-modal",onClick:i=>i.stopPropagation(),children:[r.jsxs("svg",{className:"auth-modal__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),r.jsx("h3",{className:"auth-modal__title",children:"Welcome to Pawsitive!"}),r.jsx("p",{className:"auth-modal__text",children:"Sign in to your account or create one to access services, book appointments, and more."}),r.jsxs("div",{className:"auth-modal__actions",children:[r.jsx("button",{className:"auth-modal__btn auth-modal__btn--primary",onClick:n,children:"Sign In"}),r.jsx("button",{className:"auth-modal__btn auth-modal__btn--secondary",onClick:a,children:"Sign Up"}),r.jsx("button",{className:"auth-modal__btn auth-modal__btn--ghost",onClick:t,children:"Maybe Later"})]})]})})]}):null,oe=({children:e,isAuthenticated:t,onRequireAuth:n,onRequireSignUp:a})=>{const[i,o]=w.useState(!1),s=l=>{t||!l.target.closest("[data-require-auth]")||(l.stopPropagation(),o(!0))};return r.jsxs(r.Fragment,{children:[r.jsx("div",{onClickCapture:s,children:e}),r.jsx(mm,{isOpen:i,onClose:()=>o(!1),onSignIn:()=>{o(!1),n()},onSignUp:()=>{o(!1),a()}})]})},hm=({onLogout:e,onBack:t})=>{const[n,a]=w.useState("userInfo"),[i,o]=w.useState({currentPassword:"",newPassword:"",confirmPassword:""}),[s,l]=w.useState({marketingEmails:!0,shareData:!1,profileVisible:!0}),[d,c]=w.useState({cardName:"",cardNumber:"",expiry:"",cvv:""}),[g,h]=w.useState({bookingReminders:!0,promotions:!1,smsUpdates:!0}),[m,b]=w.useState(!1),[_,j]=w.useState(!1),[C,p]=w.useState({role:"Customer",email:"user@gmail.com",memberSince:"21 June 2026",status:"Active",address:"Makati City, Philippines"}),u=v=>{const{name:z,value:S}=v.target;p(L=>({...L,[z]:S}))},f=v=>{v.preventDefault(),alert("User information updated."),b(!1)},y=v=>{const{name:z,value:S}=v.target;o(L=>({...L,[z]:S}))},P=v=>{if(v.preventDefault(),i.newPassword!==i.confirmPassword){alert("New passwords do not match.");return}alert("Password updated successfully."),o({currentPassword:"",newPassword:"",confirmPassword:""})},x=[{key:"userInfo",label:"User information"},{key:"account",label:"Account settings"},{key:"privacy",label:"Privacy"},{key:"billing",label:"Billing"},{key:"notifications",label:"Notifications"},{key:"password",label:"Change password"}];return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
        .settings-page {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text);
        }
        .settings-topbar {
          background: var(--teal);
          color: var(--white);
          padding: 1rem 2rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          box-shadow: var(--shadow-md);
        }
        .settings-topbar__back {
          background: rgba(255,255,255,0.1);
          border: 1px solid rgba(255,255,255,0.2);
          color: var(--white);
          border-radius: 999px;
          padding: 0.4rem 1rem;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
        }
        .settings-topbar__back:hover {
          background: rgba(255,255,255,0.2);
        }
        .settings-topbar__title {
          font-size: 1.25rem;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .settings-topbar__title svg {
          color: var(--gold);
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
        .settings-main {
          background: var(--white);
          border-radius: var(--radius-md);
          box-shadow: var(--shadow-sm);
          border: 1px solid var(--border);
          padding: 2rem;
          min-height: 520px;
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
        .settings-logout {
          background: transparent;
          color: #c62828;
          border: 1.5px solid #c62828;
          border-radius: var(--radius-sm);
          padding: 0.65rem 1.5rem;
          font-size: 0.9rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s;
          font-family: inherit;
          margin-top: 2rem;
        }
        .settings-logout:hover {
          background: #c62828;
          color: var(--white);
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
          .settings-row {
            grid-template-columns: 1fr;
          }
          .settings-field--inline {
            grid-template-columns: 1fr;
            gap: 0.35rem;
          }
        }
      `}),r.jsxs("div",{className:"settings-page",children:[r.jsx("header",{className:"settings-topbar",children:r.jsxs("div",{className:"settings-topbar__title",children:[r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z"})]}),"Settings"]})}),r.jsxs("div",{className:"settings-container",children:[r.jsx("aside",{className:"settings-sidebar",children:x.map(v=>r.jsx("button",{className:`settings-sidebar__item ${n===v.key?"settings-sidebar__item--active":""}`,onClick:()=>a(v.key),children:v.label},v.key))}),r.jsxs("main",{className:"settings-main",children:[n==="userInfo"&&r.jsxs("form",{id:"userInfoForm",onSubmit:f,children:[r.jsxs("div",{className:"settings-section-header",children:[r.jsxs("h2",{className:"settings-section-header__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),r.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),"User information"]}),m?r.jsx("button",{type:"submit",className:"settings-btn settings-btn--gold",children:"Save changes"}):r.jsx("button",{type:"button",className:"settings-btn",onClick:()=>b(!0),children:"Edit"})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Role"}),m?r.jsx("input",{className:"settings-field__input",type:"text",name:"role",value:C.role,onChange:u}):r.jsx("span",{className:"settings-field__value",children:C.role})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Email"}),m?r.jsx("input",{className:"settings-field__input",type:"email",name:"email",value:C.email,onChange:u}):r.jsx("span",{className:"settings-field__value",children:C.email})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Member since"}),m?r.jsx("input",{className:"settings-field__input",type:"text",name:"memberSince",value:C.memberSince,onChange:u}):r.jsx("span",{className:"settings-field__value",children:C.memberSince})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Account status"}),m?r.jsx("input",{className:"settings-field__input",type:"text",name:"status",value:C.status,onChange:u}):r.jsx("span",{className:"settings-field__value",children:C.status})]}),r.jsxs("div",{className:"settings-field--inline",children:[r.jsx("span",{className:"settings-field__label",children:"Address"}),m?r.jsx("input",{className:"settings-field__input",type:"text",name:"address",value:C.address,onChange:u}):r.jsx("span",{className:"settings-field__value",children:C.address})]})]}),n==="account"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"3",width:"20",height:"14",rx:"2",ry:"2"}),r.jsx("line",{x1:"2",y1:"10",x2:"22",y2:"10"})]}),"Account settings"]}),r.jsxs("form",{className:"settings-form",onSubmit:v=>{v.preventDefault(),alert("Account updated.")},children:[r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Display name"}),r.jsx("input",{className:"settings-field__input",type:"text",placeholder:"Your name"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Phone number"}),r.jsx("input",{className:"settings-field__input",type:"tel",placeholder:"09123456789"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Country"}),r.jsxs("select",{className:"settings-field__select",children:[r.jsx("option",{children:"Philippines"}),r.jsx("option",{children:"United States"}),r.jsx("option",{children:"United Kingdom"})]})]}),r.jsx("button",{type:"submit",className:"settings-btn",children:"Save changes"})]})]}),n==="password"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),"Change password"]}),r.jsxs("form",{className:"settings-form",onSubmit:P,children:[r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Current password"}),r.jsx("input",{className:"settings-field__input",type:"password",name:"currentPassword",value:i.currentPassword,onChange:y,placeholder:"Enter current password"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"New password"}),r.jsx("input",{className:"settings-field__input",type:"password",name:"newPassword",value:i.newPassword,onChange:y,placeholder:"Enter new password"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Confirm new password"}),r.jsx("input",{className:"settings-field__input",type:"password",name:"confirmPassword",value:i.confirmPassword,onChange:y,placeholder:"Re-enter new password"})]}),r.jsx("button",{type:"submit",className:"settings-btn",children:"Update password"})]})]}),n==="privacy"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"})}),"Privacy"]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Marketing emails"}),r.jsx("div",{className:"settings-toggle__desc",children:"Receive offers and newsletters."})]}),r.jsx("div",{className:`settings-switch ${s.marketingEmails?"settings-switch--on":""}`,onClick:()=>l(v=>({...v,marketingEmails:!v.marketingEmails})),children:r.jsx("div",{className:"settings-switch__thumb"})})]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Share usage data"}),r.jsx("div",{className:"settings-toggle__desc",children:"Help us improve with anonymous data."})]}),r.jsx("div",{className:`settings-switch ${s.shareData?"settings-switch--on":""}`,onClick:()=>l(v=>({...v,shareData:!v.shareData})),children:r.jsx("div",{className:"settings-switch__thumb"})})]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Public profile"}),r.jsx("div",{className:"settings-toggle__desc",children:"Allow others to see your profile."})]}),r.jsx("div",{className:`settings-switch ${s.profileVisible?"settings-switch--on":""}`,onClick:()=>l(v=>({...v,profileVisible:!v.profileVisible})),children:r.jsx("div",{className:"settings-switch__thumb"})})]})]}),n==="billing"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"2",y:"5",width:"20",height:"14",rx:"2"}),r.jsx("line",{x1:"2",y1:"10",x2:"22",y2:"10"})]}),"Billing"]}),r.jsxs("form",{className:"settings-form",onSubmit:v=>{v.preventDefault(),alert("Payment method saved.")},children:[r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Cardholder name"}),r.jsx("input",{className:"settings-field__input",type:"text",value:d.cardName,onChange:v=>c(z=>({...z,cardName:v.target.value})),placeholder:"e.g. Maria Santos"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Card number"}),r.jsx("input",{className:"settings-field__input",type:"text",value:d.cardNumber,onChange:v=>c(z=>({...z,cardNumber:v.target.value})),placeholder:"0000 0000 0000 0000"})]}),r.jsxs("div",{className:"settings-row",children:[r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"Expiry"}),r.jsx("input",{className:"settings-field__input",type:"text",value:d.expiry,onChange:v=>c(z=>({...z,expiry:v.target.value})),placeholder:"MM/YY"})]}),r.jsxs("div",{className:"settings-field",children:[r.jsx("label",{className:"settings-field__label",children:"CVV"}),r.jsx("input",{className:"settings-field__input",type:"text",value:d.cvv,onChange:v=>c(z=>({...z,cvv:v.target.value})),placeholder:"123"})]})]}),r.jsx("button",{type:"submit",className:"settings-btn settings-btn--gold",children:"Save payment method"})]})]}),n==="notifications"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"settings-main__title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),"Notifications"]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Booking reminders"}),r.jsx("div",{className:"settings-toggle__desc",children:"Get notified before appointments."})]}),r.jsx("div",{className:`settings-switch ${g.bookingReminders?"settings-switch--on":""}`,onClick:()=>h(v=>({...v,bookingReminders:!v.bookingReminders})),children:r.jsx("div",{className:"settings-switch__thumb"})})]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Promotions & offers"}),r.jsx("div",{className:"settings-toggle__desc",children:"Receive deals and pawrent perks."})]}),r.jsx("div",{className:`settings-switch ${g.promotions?"settings-switch--on":""}`,onClick:()=>h(v=>({...v,promotions:!v.promotions})),children:r.jsx("div",{className:"settings-switch__thumb"})})]}),r.jsxs("div",{className:"settings-toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"settings-toggle__label",children:"Email updates"}),r.jsx("div",{className:"settings-toggle__desc",children:"Get email updates when your pet is ready."})]}),r.jsx("div",{className:`settings-switch ${g.smsUpdates?"settings-switch--on":""}`,onClick:()=>h(v=>({...v,smsUpdates:!v.smsUpdates})),children:r.jsx("div",{className:"settings-switch__thumb"})})]})]}),r.jsx("button",{className:"settings-logout",onClick:()=>j(!0),children:"Logout"}),_&&r.jsx("div",{className:"logout-modal",onClick:()=>j(!1),children:r.jsxs("div",{className:"logout-modal__card",onClick:v=>v.stopPropagation(),children:[r.jsx("h3",{className:"logout-modal__title",children:"Are you sure?"}),r.jsx("p",{className:"logout-modal__text",children:"Do you really want to log out of your account?"}),r.jsxs("div",{className:"logout-modal__actions",children:[r.jsx("button",{className:"logout-modal__btn logout-modal__btn--cancel",onClick:()=>j(!1),children:"Cancel"}),r.jsx("button",{className:"logout-modal__btn logout-modal__btn--confirm",onClick:e,children:"Logout"})]})]})})]})]})]})]})},Ca=({title:e,userName:t="User",role:n,navItems:a=[],activeNav:i,onLogout:o,onSettings:s,children:l})=>{const[d,c]=w.useState(!1),g=w.useMemo(()=>new Date().toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"}),[]),h=t||"User",b=n?`(${(_=>_?_.replace(/_/g," ").replace(/\b\w/g,j=>j.toUpperCase()):"")(n)})`:"";return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
          min-height: 100vh;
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
      `}),r.jsxs("div",{className:"sidebar-layout",children:[d&&r.jsx("div",{className:"sidebar-overlay",onClick:()=>c(!1)}),r.jsxs("aside",{className:`sidebar ${d?"sidebar--open":""}`,children:[r.jsxs("div",{className:"sidebar-welcome",children:[r.jsx("button",{className:"sidebar-close",onClick:()=>c(!1),"aria-label":"Close menu",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),r.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})}),r.jsxs("div",{className:"sidebar-logo",children:[r.jsx("img",{className:"sidebar-logo__img",src:"/logo.png",alt:"Pawsitive"}),r.jsx("span",{children:"PAWSITIVE"})]}),r.jsxs("button",{type:"button",className:"sidebar-logout",onClick:()=>{c(!1),o&&o()},children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"}),r.jsx("polyline",{points:"16 17 21 12 16 7"}),r.jsx("line",{x1:"21",y1:"12",x2:"9",y2:"12"})]}),r.jsx("span",{children:"Logout"})]})]}),r.jsx("nav",{className:"sidebar-nav",children:a.map((_,j)=>r.jsxs("button",{className:`sidebar-nav__item ${i===_.label?"sidebar-nav__item--active":""}`,onClick:()=>{c(!1),_.onClick&&_.onClick()},children:[_.icon&&r.jsx("span",{className:"sidebar-nav__icon",children:_.icon}),r.jsx("span",{children:_.label})]},j))}),r.jsx("div",{className:"sidebar-footer"})]}),r.jsxs("main",{className:"sidebar-main",children:[r.jsxs("header",{className:"sidebar-topbar",children:[r.jsx("button",{className:"sidebar-topbar__menu",onClick:()=>c(!d),"aria-label":"Toggle menu",children:r.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),r.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12"}),r.jsx("line",{x1:"3",y1:"18",x2:"21",y2:"18"})]})}),r.jsx("div",{}),r.jsxs("div",{className:"sidebar-profile",onClick:s,children:[r.jsx("div",{className:"sidebar-profile__avatar",children:h.charAt(0).toUpperCase()}),r.jsxs("div",{className:"sidebar-profile__info",children:[r.jsx("span",{className:"sidebar-profile__name",children:h}),n&&r.jsx("span",{className:"sidebar-profile__role",children:b})]})]})]}),r.jsxs("div",{className:"sidebar-content",children:[r.jsxs("div",{className:"sidebar-content__header",children:[r.jsx("h1",{className:"sidebar-content__title",children:e}),r.jsx("div",{className:"sidebar-content__date",children:g})]}),l]})]})]})]})},Oe=({title:e,children:t,className:n=""})=>r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:`dashboard-card ${n}`,children:[e&&r.jsx("div",{className:"dashboard-card__header",children:r.jsx("h3",{className:"dashboard-card__title",children:e})}),r.jsx("div",{className:"dashboard-card__body",children:t})]})]}),ne=({label:e,value:t,icon:n})=>r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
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
      `}),r.jsxs("div",{className:"metric-card",children:[r.jsx("div",{className:"metric-card__icon",children:r.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:n})}),r.jsxs("div",{children:[r.jsx("div",{className:"metric-card__value",children:t}),r.jsx("div",{className:"metric-card__label",children:e})]})]})]}),hr=({columns:e,data:t,renderRow:n})=>r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .dashboard-table-wrapper {
          width: 100%;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }

        .dashboard-table {
          width: 100%;
          min-width: 600px;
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
      `}),r.jsx("div",{className:"dashboard-table-wrapper",children:r.jsxs("table",{className:"dashboard-table",children:[r.jsx("thead",{className:"dashboard-table__head",children:r.jsx("tr",{children:e.map((a,i)=>r.jsx("th",{children:a},i))})}),r.jsx("tbody",{className:"dashboard-table__body",children:t.length===0?r.jsx("tr",{children:r.jsx("td",{colSpan:e.length,className:"dashboard-table__empty",children:"No data available"})}):t.map((a,i)=>r.jsx("tr",{className:"dashboard-table__row",children:n(a,i)},i))})]})})]}),Je=[{id:1,service:"Pet Grooming",pet:"Bella",customer:"Maria Santos",time:"09:00 AM",status:"In Progress",staff:"Anna",type:"grooming"},{id:2,service:"Daycare",pet:"Max",customer:"Juan Cruz",time:"10:30 AM",status:"Checked In",staff:"Carlo",type:"daycare"},{id:3,service:"Vet Consultation",pet:"Luna",customer:"Sarah Lee",time:"11:00 AM",status:"Upcoming",staff:"Dr. Reyes",type:"vet"},{id:4,service:"Pet Grooming",pet:"Coco",customer:"Emma Garcia",time:"01:00 PM",status:"Upcoming",staff:"Anna",type:"grooming"},{id:5,service:"Hotel Stay",pet:"Rocky",customer:"Mike Tan",time:"02:00 PM",status:"Checked In",staff:"Carlo",type:"hotel"},{id:6,service:"Pet Training",pet:"Daisy",customer:"Lisa Park",time:"03:30 PM",status:"Upcoming",staff:"Mark",type:"training"}],el=[{id:1,name:"Anna",role:"Groomer",status:"Active"},{id:2,name:"Carlo",role:"Attendant",status:"Active"},{id:3,name:"Dr. Reyes",role:"Veterinarian",status:"Active"},{id:4,name:"Mark",role:"Trainer",status:"Off"},{id:5,name:"Jen",role:"Frontdesk",status:"Active"}],ti=[{month:"Jan",amount:125e3},{month:"Feb",amount:132e3},{month:"Mar",amount:145e3},{month:"Apr",amount:138e3},{month:"May",amount:155e3},{month:"Jun",amount:162e3}],gm=[{category:"Grooming",value:35,color:"#0b3c3f"},{category:"Hotel",value:30,color:"#164f52"},{category:"Vet",value:20,color:"#c9a96e"},{category:"Shop",value:15,color:"#d4b87e"}],fm=[{id:1,name:"Blue Wilderness Treats",sold:42,revenue:756},{id:2,name:"Whimzees Dental Chews",sold:38,revenue:684},{id:3,name:"Premium Wet Food Tub",sold:29,revenue:580}],xm=[{id:1,type:"warning",message:"Low stock: Blue Wilderness Treats (3 left)"},{id:2,type:"critical",message:"Overdue checkout: Max (Juan Cruz)"},{id:3,type:"info",message:"New booking from Sarah Lee for Luna"}],vm=[{id:1,label:"Prep grooming station",completed:!0},{id:2,label:"Bath Bella",completed:!0},{id:3,label:"Trim Coco",completed:!1},{id:4,label:"Clean kennels",completed:!1}],_m=({onSettings:e,userName:t,role:n,onLogout:a})=>{const i=ti.reduce((d,c)=>d+c.amount,0),o=Je.length+124,s=18,l=Math.round(i/(o||1));return r.jsxs(Ca,{title:"Dashboard",userName:t,role:n,onLogout:a,onSettings:e,activeNav:"Dashboard",navItems:[{label:"Dashboard"}],children:[r.jsx("style",{children:`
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
        @media (max-width: 768px) {
          .owner-metrics { grid-template-columns: repeat(2, 1fr); }
          .owner-grid { grid-template-columns: 1fr; }
          .owner-chart { height: 160px; }
        }
      `}),r.jsxs("div",{className:"owner-metrics",children:[r.jsx(ne,{label:"Monthly Revenue",value:`₱${i.toLocaleString()}`,icon:r.jsx("path",{d:"M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.171-.879 1.171-2.303 0-3.182C13.536 12.219 12 11 12 11s-1.536 1.219-2.121 1.607c-1.171.879-1.171 2.303 0 3.182.586.439 1.35.439 2.121 0z"})}),r.jsx(ne,{label:"Total Bookings",value:o,icon:r.jsx("path",{d:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"})}),r.jsx(ne,{label:"New Customers",value:s,icon:r.jsx("path",{d:"M15 19.128a9.38 9.38 0 0 0 2.496.463c.5.027.876-.126.97-.32a.91.91 0 0 0 .053-.224M15.19 16.89c-1.03-1.03-2.69-1.03-3.72 0m3.72-7.69c-1.03-1.03-2.69-1.03-3.72 0m3.72 3.69a2.25 2.25 0 1 1-3.72 0M6 12.75l6 6m0-6l-6-6"})}),r.jsx(ne,{label:"Avg. Order Value",value:`₱${l.toLocaleString()}`,icon:r.jsx("path",{d:"M2.25 3h1.5c.621 0 1.125.504 1.125 1.125v17.25c0 .621-.504 1.125-1.125 1.125h-1.5a.75.75 0 0 1-.75-.75V3.75a.75.75 0 0 1 .75-.75zM7.5 9.75h13.5a1.5 1.5 0 0 1 1.5 1.5v1.5a1.5 1.5 0 0 1-1.5 1.5H7.5a1.5 1.5 0 0 1-1.5-1.5v-1.5a1.5 1.5 0 0 1 1.5-1.5z"})})]}),r.jsxs("div",{className:"owner-grid",children:[r.jsx(Oe,{title:"Revenue Trend",children:r.jsx("div",{className:"owner-chart",children:ti.map((d,c)=>{const g=Math.max(...ti.map(h=>h.amount));return r.jsx("div",{className:"owner-bar",style:{height:`${d.amount/g*100}%`},title:`${d.month}: ₱${d.amount.toLocaleString()}`},c)})})}),r.jsxs("div",{children:[r.jsx(Oe,{title:"Revenue Breakdown",children:gm.map(d=>r.jsxs("div",{className:"owner-breakdown-item",children:[r.jsx("div",{className:"owner-breakdown-color",style:{background:d.color}}),r.jsx("span",{className:"owner-breakdown-label",children:d.category}),r.jsxs("span",{className:"owner-breakdown-value",children:[d.value,"%"]})]},d.category))}),r.jsx("div",{className:"owner-breakdown",children:r.jsx(Oe,{title:"Top Products",children:r.jsx(hr,{columns:["Product","Sold","Revenue"],data:fm,renderRow:d=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:d.name}),r.jsx("td",{children:d.sold}),r.jsxs("td",{children:["₱",d.revenue]})]})})})})]})]})]})},bm={upcoming:{bg:"#e6f4f1",color:"#0b3c3f"},"in progress":{bg:"#fff6e5",color:"#b36d00"},completed:{bg:"#e6f6e8",color:"#2e7d32"},cancelled:{bg:"#ffebee",color:"#c62828"},"checked in":{bg:"#e3f2fd",color:"#1565c0"},"checked out":{bg:"#f3e5f5",color:"#6a1b9a"},pending:{bg:"#fff8e1",color:"#f57f17"},warning:{bg:"#fff3e0",color:"#ef6c00"},critical:{bg:"#ffebee",color:"#c62828"}},da=({status:e})=>{const t=String(e).toLowerCase(),n=bm[t]||{bg:"#f5f5f5",color:"#333333"};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .status-badge {
          display: inline-block;
          padding: 0.35rem 0.75rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: capitalize;
          letter-spacing: 0.3px;
        }
      `}),r.jsx("span",{className:"status-badge",style:{backgroundColor:n.bg,color:n.color},children:e})]})},ym=({onSettings:e,userName:t,role:n,onLogout:a})=>{const[i,o]=w.useState(""),[s,l]=w.useState(Je),d=s.filter(_=>_.status==="Checked In").length,c=s.filter(_=>_.status==="Checked Out").length,g=s.filter(_=>_.status==="Upcoming").length,h=_=>{l(j=>j.map(C=>C.id===_?{...C,status:"Checked In"}:C))},m=_=>{l(j=>j.map(C=>C.id===_?{...C,status:"Checked Out"}:C))},b=s.filter(_=>_.customer.toLowerCase().includes(i.toLowerCase())||_.pet.toLowerCase().includes(i.toLowerCase()));return r.jsxs(Ca,{title:"Dashboard",userName:t,role:n,onLogout:a,onSettings:e,activeNav:"Dashboard",navItems:[{label:"Dashboard"}],children:[r.jsx("style",{children:`
        .frontdesk-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .frontdesk-search { width: 100%; padding: 0.75rem 1rem; border-radius: var(--radius-sm); border: 1px solid var(--border); margin-bottom: 1rem; font-size: 0.95rem; }
        .frontdesk-btn { background: var(--teal); color: var(--white); border: none; border-radius: var(--radius-sm); padding: 0.35rem 0.75rem; font-size: 0.8rem; cursor: pointer; margin-right: 0.35rem; }
        .frontdesk-btn--out { background: var(--gold); color: var(--teal-dark); }
        @media (max-width: 768px) {
          .frontdesk-metrics { grid-template-columns: 1fr; }
        }
      `}),r.jsxs("div",{className:"frontdesk-metrics",children:[r.jsx(ne,{label:"Checked In",value:d,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})}),r.jsx(ne,{label:"Checked Out",value:c,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})}),r.jsx(ne,{label:"Upcoming",value:g,icon:r.jsx("path",{d:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"})})]}),r.jsxs(Oe,{title:"Appointments",children:[r.jsx("input",{className:"frontdesk-search",type:"text",placeholder:"Search customer or pet...",value:i,onChange:_=>o(_.target.value)}),r.jsx(hr,{columns:["Time","Service","Pet","Customer","Status","Actions"],data:b,renderRow:_=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:_.time}),r.jsx("td",{children:_.service}),r.jsx("td",{children:_.pet}),r.jsx("td",{children:_.customer}),r.jsx("td",{children:r.jsx(da,{status:_.status})}),r.jsxs("td",{children:[_.status!=="Checked In"&&r.jsx("button",{className:"frontdesk-btn",onClick:()=>h(_.id),children:"Check In"}),_.status==="Checked In"&&r.jsx("button",{className:"frontdesk-btn frontdesk-btn--out",onClick:()=>m(_.id),children:"Check Out"})]})]})})]})]})},wm=({onSettings:e,userName:t,role:n,onLogout:a})=>{const[i,o]=w.useState(vm),s=Je.filter(h=>h.staff==="Anna"||h.staff==="Carlo"),l=s.filter(h=>h.status==="In Progress").length,d=s.filter(h=>h.status==="Upcoming").length,c=s.filter(h=>h.status==="Completed"||h.status==="Checked Out").length,g=h=>{o(m=>m.map(b=>b.id===h?{...b,completed:!b.completed}:b))};return r.jsxs(Ca,{title:"Dashboard",userName:t,role:n,onLogout:a,onSettings:e,activeNav:"Dashboard",navItems:[{label:"Dashboard"}],children:[r.jsx("style",{children:`
        .grommer-metrics { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .grommer-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .grommer-task { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-bottom: 1px solid var(--border); }
        .grommer-task:last-child { border-bottom: none; }
        .grommer-task input { width: 18px; height: 18px; accent-color: var(--teal); cursor: pointer; }
        .grommer-task label { font-size: 0.9rem; color: var(--text); cursor: pointer; }
        .grommer-task.completed label { text-decoration: line-through; color: var(--text-muted); }
        @media (max-width: 768px) {
          .grommer-metrics { grid-template-columns: 1fr; }
          .grommer-grid { grid-template-columns: 1fr; }
        }
      `}),r.jsxs("div",{className:"grommer-metrics",children:[r.jsx(ne,{label:"In Progress",value:l,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})}),r.jsx(ne,{label:"Pending",value:d,icon:r.jsx("path",{d:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"})}),r.jsx(ne,{label:"Completed",value:c,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})})]}),r.jsxs("div",{className:"grommer-grid",children:[r.jsx(Oe,{title:"My Schedule",children:r.jsx(hr,{columns:["Time","Service","Pet","Customer","Status"],data:s,renderRow:h=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:h.time}),r.jsx("td",{children:h.service}),r.jsx("td",{children:h.pet}),r.jsx("td",{children:h.customer}),r.jsx("td",{children:r.jsx(da,{status:h.status})})]})})}),r.jsx(Oe,{title:"My Tasks",children:i.map(h=>r.jsxs("div",{className:`grommer-task ${h.completed?"completed":""}`,children:[r.jsx("input",{id:`task-${h.id}`,type:"checkbox",checked:h.completed,onChange:()=>g(h.id)}),r.jsx("label",{htmlFor:`task-${h.id}`,children:h.label})]},h.id))})]})]})},jm=({onSettings:e,userName:t,role:n,onLogout:a})=>{const[i]=w.useState(xm),o=Je.length,s=Je.filter(c=>c.status==="Checked In").length,l=el.filter(c=>c.status==="Active").length,d=Je.length*1250;return r.jsxs(Ca,{title:"Dashboard",userName:t,role:n,onLogout:a,onSettings:e,activeNav:"Dashboard",navItems:[{label:"Dashboard"}],children:[r.jsx("style",{children:`
        .manager-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .manager-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .manager-staff { margin-top: 1.5rem; }
        .manager-alert { display: flex; align-items: center; gap: 0.75rem; padding: 0.75rem; border-radius: var(--radius-sm); margin-bottom: 0.5rem; background: #fff; border: 1px solid var(--border); }
        .manager-alert__icon { width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .manager-alert__text { font-size: 0.9rem; color: var(--text); }
        @media (max-width: 768px) {
          .manager-metrics { grid-template-columns: repeat(2, 1fr); }
          .manager-grid { grid-template-columns: 1fr; }
        }
      `}),r.jsxs("div",{className:"manager-metrics",children:[r.jsx(ne,{label:"Today's Bookings",value:o,icon:r.jsx("path",{d:"M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2z"})}),r.jsx(ne,{label:"Active Pets",value:s,icon:r.jsx("path",{d:"M4.5 12.75l6 6 9-13.5"})}),r.jsx(ne,{label:"Staff on Duty",value:l,icon:r.jsx("path",{d:"M15 19.128a9.38 9.38 0 0 0 2.496.463c.5.027.876-.126.97-.32a.91.91 0 0 0 .053-.224M15.19 16.89c-1.03-1.03-2.69-1.03-3.72 0m3.72-7.69c-1.03-1.03-2.69-1.03-3.72 0m3.72 3.69a2.25 2.25 0 1 1-3.72 0M6 12.75l6 6m0-6l-6-6"})}),r.jsx(ne,{label:"Today's Revenue",value:`₱${d.toLocaleString()}`,icon:r.jsx("path",{d:"M12 6v12m-3-2.818l.879.659c1.171.879 3.07.879 4.242 0 1.171-.879 1.171-2.303 0-3.182C13.536 12.219 12 11 12 11s-1.536 1.219-2.121 1.607c-1.171.879-1.171 2.303 0 3.182.586.439 1.35.439 2.121 0z"})})]}),r.jsxs("div",{className:"manager-grid",children:[r.jsx(Oe,{title:"Today's Schedule",children:r.jsx(hr,{columns:["Time","Service","Pet","Customer","Staff","Status"],data:Je,renderRow:c=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:c.time}),r.jsx("td",{children:c.service}),r.jsx("td",{children:c.pet}),r.jsx("td",{children:c.customer}),r.jsx("td",{children:c.staff}),r.jsx("td",{children:r.jsx(da,{status:c.status})})]})})}),r.jsxs("div",{children:[r.jsx(Oe,{title:"Alerts",children:i.map(c=>r.jsxs("div",{className:"manager-alert",children:[r.jsx("div",{className:"manager-alert__icon",style:{background:c.type==="critical"?"#ffebee":c.type==="warning"?"#fff3e0":"#e3f2fd",color:c.type==="critical"?"#c62828":c.type==="warning"?"#ef6c00":"#1565c0"},children:r.jsx("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:r.jsx("path",{d:"M12 9v3.75m9-6.75v6.75m0 0L12 18l-9-6.75m18 0L12 18l-9-6.75"})})}),r.jsx("span",{className:"manager-alert__text",children:c.message})]},c.id))}),r.jsx("div",{className:"manager-staff",children:r.jsx(Oe,{title:"Staff on Duty",children:r.jsx(hr,{columns:["Name","Role","Status"],data:el,renderRow:c=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:c.name}),r.jsx("td",{children:c.role}),r.jsx("td",{children:r.jsx(da,{status:c.status})})]})})})})]})]})]})},km=({title:e,subtitle:t,onSettings:n,children:a})=>r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .dashboard-layout {
          min-height: 100vh;
          background: var(--cream);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
        }
        .dashboard-header {
          background: var(--teal);
          color: var(--white);
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          box-shadow: var(--shadow-md);
          gap: 1rem;
        }
        .dashboard-header__title {
          font-size: 1.5rem;
          font-weight: 800;
          margin: 0;
        }
        .dashboard-header__subtitle {
          font-size: 0.85rem;
          color: rgba(255, 255, 255, 0.7);
          margin-top: 0.25rem;
        }
        .dashboard-header__actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .dashboard-header__role {
          background: var(--gold);
          color: var(--teal-dark);
          padding: 0.35rem 0.75rem;
          border-radius: 999px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .dashboard-header__settings {
          background: rgba(255, 255, 255, 0.1);
          color: var(--white);
          border: 1px solid rgba(255, 255, 255, 0.25);
          border-radius: 999px;
          padding: 0.5rem 1rem;
          font-size: 0.85rem;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        }
        .dashboard-header__settings:hover {
          background: rgba(255, 255, 255, 0.2);
        }
        .dashboard-main {
          padding: 2rem;
          max-width: 1200px;
          margin: 0 auto;
        }
        @media (max-width: 768px) {
          .dashboard-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.75rem;
          }
          .dashboard-main {
            padding: 1rem;
          }
        }
      `}),r.jsxs("div",{className:"dashboard-layout",children:[r.jsxs("header",{className:"dashboard-header",children:[r.jsxs("div",{children:[r.jsx("h1",{className:"dashboard-header__title",children:e}),t&&r.jsx("div",{className:"dashboard-header__subtitle",children:t})]}),r.jsxs("div",{className:"dashboard-header__actions",children:[r.jsx("span",{className:"dashboard-header__role",children:"Dashboard"}),n&&r.jsx("button",{className:"dashboard-header__settings",onClick:n,children:"Settings"})]})]}),r.jsx("main",{className:"dashboard-main",children:a})]})]}),Nm=({onSettings:e})=>{const t=Je.filter(i=>i.status==="Upcoming"),n=Je.filter(i=>i.status==="In Progress"),a=[...t,...n].slice(0,4);return r.jsxs(km,{title:"Welcome back, Pet Parent",subtitle:"Manage your pets, bookings, and more",onSettings:e,children:[r.jsx("style",{children:`
        .user-metrics { display: grid; grid-template-columns: repeat(4, 1fr); gap: 1rem; margin-bottom: 1.5rem; }
        .user-grid { display: grid; grid-template-columns: 2fr 1fr; gap: 1.5rem; }
        .user-actions { display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; }
        .user-action-btn {
          padding: 1rem;
          border-radius: var(--radius-md);
          border: 1px solid var(--teal);
          background: var(--white);
          color: var(--teal);
          font-weight: 700;
          cursor: pointer;
          transition: background 0.2s, color 0.2s;
        }
        .user-action-btn:hover { background: var(--teal); color: var(--white); }
        @media (max-width: 768px) {
          .user-metrics { grid-template-columns: repeat(2, 1fr); }
          .user-grid { grid-template-columns: 1fr; }
        }
      `}),r.jsxs("div",{className:"user-metrics",children:[r.jsx(ne,{label:"My Pets",value:2,icon:r.jsx("path",{d:"M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"})}),r.jsx(ne,{label:"Upcoming Bookings",value:t.length,icon:r.jsx("path",{d:"M6.75 3v2.25M17.25 3v2.25M3 9.75h18M4.5 6.75h15a2.25 2.25 0 0 1 2.25 2.25v9a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25v-9a2.25 2.25 0 0 1 2.25-2.25Z"})}),r.jsx(ne,{label:"Active Bookings",value:n.length,icon:r.jsx("path",{d:"M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"})}),r.jsx(ne,{label:"Reward Points",value:1250,icon:r.jsx("path",{d:"M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.312-2.733C5.099 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"})})]}),r.jsxs("div",{className:"user-grid",children:[r.jsx(Oe,{title:"Recent Bookings",children:r.jsx(hr,{columns:["Service","Pet","Time","Status"],data:a,renderRow:i=>r.jsxs(r.Fragment,{children:[r.jsx("td",{children:i.service}),r.jsx("td",{children:i.pet}),r.jsx("td",{children:i.time}),r.jsx("td",{children:i.status})]})})}),r.jsx("div",{children:r.jsx(Oe,{title:"Quick Actions",children:r.jsxs("div",{className:"user-actions",children:[r.jsx("button",{className:"user-action-btn",onClick:()=>{},children:"Book Service"}),r.jsx("button",{className:"user-action-btn",onClick:()=>{},children:"Shop Now"}),r.jsx("button",{className:"user-action-btn",onClick:()=>{},children:"My Pets"}),r.jsx("button",{className:"user-action-btn",onClick:()=>{},children:"View Cart"})]})})})]})]})},Cm={manager:"Manager Settings",frontdesk:"Frontdesk Settings",grommer_attendant:"Groomer & Attendant Settings",bussowner:"Business Owner Settings"},tl={manager:[{key:"account",label:"Account"},{key:"staff",label:"Staff Management"},{key:"notifications",label:"Notifications"}],frontdesk:[{key:"account",label:"Account"},{key:"appointments",label:"Appointments"},{key:"notifications",label:"Notifications"}],grommer_attendant:[{key:"account",label:"Account"},{key:"schedule",label:"My Schedule"},{key:"notifications",label:"Notifications"}],bussowner:[{key:"account",label:"Account"},{key:"business",label:"Business"},{key:"notifications",label:"Notifications"}]},Sm=({role:e,onLogout:t,onBack:n})=>{var b,_,j;const[a,i]=w.useState("account"),[o,s]=w.useState({currentPassword:"",newPassword:"",confirmPassword:""}),[l,d]=w.useState({bookingReminders:!0,promotions:!1,smsUpdates:!0}),c=Cm[e]||"Settings",g=tl[e]||tl.manager,h=C=>{const{name:p,value:u}=C.target;s(f=>({...f,[p]:u}))},m=C=>{if(C.preventDefault(),o.newPassword!==o.confirmPassword){alert("New passwords do not match.");return}alert("Password updated successfully."),s({currentPassword:"",newPassword:"",confirmPassword:""})};return r.jsxs(r.Fragment,{children:[r.jsx("style",{children:`
        .role-settings {
          min-height: 100vh;
          background: var(--cream, #faf8f5);
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          color: var(--text, #333333);
        }
        .role-settings__header {
          background: var(--teal, #0b3c3f);
          color: var(--white, #ffffff);
          padding: 1.5rem 2rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
          box-shadow: var(--shadow-md, 0 8px 24px rgba(11,60,63,0.12));
        }
        .role-settings__title {
          font-size: 1.25rem;
          font-weight: 700;
          margin: 0;
          display: flex;
          align-items: center;
          gap: 0.5rem;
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
      `}),r.jsxs("div",{className:"role-settings",children:[r.jsxs("header",{className:"role-settings__header",children:[r.jsxs("h1",{className:"role-settings__title",children:[r.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("circle",{cx:"12",cy:"12",r:"3"}),r.jsx("path",{d:"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.18a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.18a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.09a1.65 1.65 0 0 0 1-1.82V3a2 2 0 0 1 4 0v.18a1.65 1.65 0 0 0 1 1.82 1.65 1.65 0 0 0 1.82-.33l.06.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.09a1.65 1.65 0 0 0 1.82 1H21a2 2 0 0 1 0 4h-.18a1.65 1.65 0 0 0-1.82 1.82z"})]}),c]}),r.jsx("button",{className:"role-settings__back",onClick:n,children:"Back to Dashboard"})]}),r.jsxs("div",{className:"role-settings__container",children:[r.jsx("aside",{className:"role-settings__sidebar",children:g.map(C=>r.jsx("button",{className:`role-settings__tab ${a===C.key?"role-settings__tab--active":""}`,onClick:()=>i(C.key),children:C.label},C.key))}),r.jsxs("main",{className:"role-settings__main",children:[a==="account"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"role-settings__section-title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),r.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),"Change Password"]}),r.jsxs("form",{className:"role-settings__form",onSubmit:m,children:[r.jsxs("div",{className:"role-settings__field",children:[r.jsx("label",{className:"role-settings__label",children:"Current password"}),r.jsx("input",{className:"role-settings__input",type:"password",name:"currentPassword",value:o.currentPassword,onChange:h,placeholder:"Enter current password"})]}),r.jsxs("div",{className:"role-settings__field",children:[r.jsx("label",{className:"role-settings__label",children:"New password"}),r.jsx("input",{className:"role-settings__input",type:"password",name:"newPassword",value:o.newPassword,onChange:h,placeholder:"Enter new password"})]}),r.jsxs("div",{className:"role-settings__field",children:[r.jsx("label",{className:"role-settings__label",children:"Confirm new password"}),r.jsx("input",{className:"role-settings__input",type:"password",name:"confirmPassword",value:o.confirmPassword,onChange:h,placeholder:"Re-enter new password"})]}),r.jsx("button",{type:"submit",className:"role-settings__btn",children:"Update password"})]})]}),(a==="staff"||a==="appointments"||a==="schedule"||a==="business")&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"role-settings__section-title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M12 20h9"}),r.jsx("path",{d:"M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"})]}),(b=g.find(C=>C.key===a))==null?void 0:b.label]}),r.jsxs("p",{style:{color:"var(--text-light, #666666)",lineHeight:1.6},children:["This section can be expanded with role-specific options for ",c,". For now it serves as a placeholder for the ",(j=(_=g.find(C=>C.key===a))==null?void 0:_.label)==null?void 0:j.toLowerCase()," controls."]})]}),a==="notifications"&&r.jsxs(r.Fragment,{children:[r.jsxs("h2",{className:"role-settings__section-title",children:[r.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[r.jsx("path",{d:"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"}),r.jsx("path",{d:"M13.73 21a2 2 0 0 1-3.46 0"})]}),"Notifications"]}),Object.entries({bookingReminders:{label:"Booking reminders",desc:"Get notified before appointments."},promotions:{label:"Promotions & offers",desc:"Receive deals and pawrent perks."},smsUpdates:{label:"SMS updates",desc:"Get text updates when your pet is ready."}}).map(([C,{label:p,desc:u}])=>r.jsxs("div",{className:"role-settings__toggle",children:[r.jsxs("div",{children:[r.jsx("div",{className:"role-settings__toggle-label",children:p}),r.jsx("div",{className:"role-settings__toggle-desc",children:u})]}),r.jsx("div",{className:`role-settings__switch ${l[C]?"role-settings__switch--on":""}`,onClick:()=>d(f=>({...f,[C]:!f[C]})),children:r.jsx("div",{className:"role-settings__switch-thumb"})})]},C))]}),r.jsx("button",{className:"role-settings__logout",onClick:t,children:"Logout"})]})]})]})]})};function zm(){const[e,t]=w.useState(()=>localStorage.getItem("currentView")||"landing"),[n,a]=w.useState(()=>localStorage.getItem("isAuthenticated")==="true"),[i,o]=w.useState(()=>localStorage.getItem("role")||null),[s,l]=w.useState(()=>localStorage.getItem("userName")||""),[d,c]=w.useState("landing"),[g,h]=w.useState([]),[m,b]=w.useState(null),[_,j]=w.useState(!1),[C,p]=w.useState(!1),[u,f]=w.useState([]),[y,P]=w.useState(new Set);w.useEffect(()=>{localStorage.setItem("currentView",e)},[e]),w.useEffect(()=>{i?localStorage.setItem("role",i):localStorage.removeItem("role")},[i]),w.useEffect(()=>{localStorage.setItem("isAuthenticated",n?"true":"false")},[n]),w.useEffect(()=>{s?localStorage.setItem("userName",s):localStorage.removeItem("userName")},[s]);const x=R=>{const k=[{id:1,name:"Blue Wilderness Treats",price:18,rating:5,image:"/products/treats1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:2,name:"Pet Feeding Tray",price:18,rating:5,image:"/products/tray1.png",badge:"New",category:"Pawvide Pet Food Boosters"},{id:3,name:"Whimzees Dental Chews",price:18,rating:5,image:"/products/chews1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:4,name:"Grain-Free Wet Food",price:18,rating:5,image:"/products/wetfood1.png",badge:"Sale",category:"Pawvide Fresh Pet Meals"},{id:5,name:"Organic Training Bites",price:18,rating:5,image:"/products/bites1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:6,name:"Love Corn Crunch",price:18,rating:5,image:"/products/crunch1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:7,name:"Premium Wet Food Tub",price:18,rating:5,image:"/products/wetfood2.png",badge:"Sale",category:"Pawvide Fresh Pet Meals"},{id:8,name:"Mini Jerky Strips",price:18,rating:5,image:"/products/jerky1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:9,name:"Salmon Meal Pouch",price:22,rating:5,image:"/products/salmon1.png",badge:"New",category:"Pawvide Fresh Pet Meals"},{id:10,name:"Beef Broth Topper",price:14,rating:5,image:"/products/broth1.png",badge:null,category:"Pawvide Pet Food Boosters"},{id:11,name:"Chicken Freeze-Dried Bites",price:20,rating:5,image:"/products/chicken1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:12,name:"Nutrient Powder",price:16,rating:5,image:"/products/powder1.png",badge:"Sale",category:"Pawvide Pet Food Boosters"}].find(T=>T.id===R);if(k){const T=u.find(I=>I.id===R);f(T?u.map(I=>I.id===R?{...I,quantity:I.quantity+1}:I):[...u,{...k,quantity:1}])}},v=R=>{f(u.filter(Y=>Y.id!==R))},z=R=>{P(Y=>{const k=new Set(Y);return k.has(R)?k.delete(R):k.add(R),k})},S=[{label:"Pet Grooming",onClick:()=>t("pawlor")},{label:"Pet Hotel",onClick:()=>t("pawtel")},{label:"Pet Daycare",onClick:()=>t("pawtel")},{label:"Pet Training",onClick:()=>t("pawcademy")},{label:"Vet Consultation",onClick:()=>t("vet")},{label:"Pet Essentials",onClick:()=>t("shop")}],L=[{label:"FAQs",onClick:()=>{j(!0),t("about")}},{label:"Location Map",onClick:()=>{p(!0),t("about")}}],F=()=>{c(e),t("login")},ie=R=>{a(!0),o(R.role),l(R.name||"");const Y={manager:"manager",bussowner:"bussowner",frontdesk:"frontdesk",grommer_attendant:"grommer_attendant",user:"landing"};Y[R.role]?t(Y[R.role]):t(d==="login"||d==="signup"?"landing":d)},Q=()=>{a(!1),o(null),l(""),t("landing")};w.useEffect(()=>{if(e==="about"){const R=setTimeout(()=>{j(!1),p(!1)},600);return()=>clearTimeout(R)}},[e]);const Ge=w.useMemo(()=>{const R=()=>{c(e),t("login")};return e==="landing"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>window.scrollTo({top:0,behavior:"smooth"}),links:[{label:"Home",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),active:!0},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="services"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>{},active:!0,dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="cart"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>{},active:!0}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="about"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>{},active:!0,dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="mypet"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>{},active:!0},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="shop"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>{},active:!0}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="bookings"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>{},active:!0},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="pawlor"||e==="pawtel"||e==="pawcademy"||e==="vet"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="petprofile"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="user"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:e==="settings"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:S},{label:"About Us",onClick:()=>t("about"),dropdown:L},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:n?{icon:"user",onClick:()=>t("settings")}:[{label:"Sign in",onClick:R},{label:"Sign up",onClick:()=>t("signup")}],pets:g}:null},[e,n,g]),E=e==="landing"||e==="services"||e==="cart"||e==="about"||e==="mypet"||e==="shop"||e==="bookings"||e==="pawlor"||e==="pawtel"||e==="pawcademy"||e==="vet"||e==="petprofile"||e==="user";return r.jsxs(r.Fragment,{children:[r.jsx(um,{}),E&&Ge&&r.jsx(pm,{...Ge,userName:s}),e==="landing"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx($p,{onGoToServices:()=>t("services"),onRequireSignUp:()=>t("signup")})}),e==="login"&&r.jsx(Hp,{onSwitchToSignUp:()=>t("signup"),onSwitchToLanding:()=>t("landing"),onLoginSuccess:ie}),e==="signup"&&r.jsx(qp,{onSwitchToLogin:()=>t("login"),onSwitchToLanding:()=>t("landing")}),e==="services"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(Gp,{onSwitchToLanding:()=>t("landing"),onGoToService:R=>t(R),isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),onLogout:Q})}),e==="shop"&&r.jsx(rm,{cartItems:u,wishlist:y,onAddToCart:x,onRemoveFromCart:v,onToggleWishlist:z,onGoToCart:()=>t("cart")}),e==="cart"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(nm,{onSwitchToLanding:()=>t("landing"),onSwitchToServices:()=>t("services"),cartItems:u,onRemoveFromCart:v})}),e==="about"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(am,{scrollToFaq:_,scrollToMap:C})}),e==="mypet"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(sm,{pets:g,onAddPet:R=>{const Y={...R,id:Date.now().toString(),color:"#0b3c3f"};h([...g,Y])},onViewPet:R=>{b(R),t("petprofile")},onBack:()=>t("landing")})}),e==="petprofile"&&m&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(lm,{pet:m,onBack:()=>{b(null),t("mypet")},onDelete:R=>{h(Y=>Y.filter(k=>k.id!==R.id)),b(null)},isAuthenticated:n})}),e==="bookings"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(cm,{})}),e==="pawlor"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(Qp,{onSwitchToServices:()=>t("services"),isAuthenticated:n})}),e==="pawtel"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(Kp,{onSwitchToServices:()=>t("services"),isAuthenticated:n})}),e==="pawcademy"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(Xp,{onSwitchToServices:()=>t("services"),isAuthenticated:n})}),e==="vet"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(Zp,{onSwitchToServices:()=>t("services"),isAuthenticated:n})}),e==="bussowner"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(_m,{userName:s,role:i,onLogout:Q,onSettings:()=>t("settings")})}),e==="frontdesk"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(ym,{userName:s,role:i,onLogout:Q,onSettings:()=>t("settings")})}),e==="grommer_attendant"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(wm,{userName:s,role:i,onLogout:Q,onSettings:()=>t("settings")})}),e==="manager"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(jm,{userName:s,role:i,onLogout:Q,onSettings:()=>t("settings")})}),e==="user"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:r.jsx(Nm,{onSettings:()=>t("settings")})}),e==="settings"&&r.jsx(oe,{isAuthenticated:n,onRequireAuth:F,onRequireSignUp:()=>t("signup"),children:["manager","frontdesk","grommer_attendant","bussowner"].includes(i)?r.jsx(Sm,{role:i,onLogout:Q,onBack:()=>t(i==="manager"?"manager":i==="frontdesk"?"frontdesk":i==="grommer_attendant"?"grommer_attendant":"bussowner")}):r.jsx(hm,{onLogout:Q,onBack:()=>t("landing")})})]})}const Pm="modulepreload",Lm=function(e){return"/"+e},rl={},Em=function(t,n,a){let i=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const s=document.querySelector("meta[property=csp-nonce]"),l=(s==null?void 0:s.nonce)||(s==null?void 0:s.getAttribute("nonce"));i=Promise.allSettled(n.map(d=>{if(d=Lm(d),d in rl)return;rl[d]=!0;const c=d.endsWith(".css"),g=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${g}`))return;const h=document.createElement("link");if(h.rel=c?"stylesheet":Pm,c||(h.as="script"),h.crossOrigin="",h.href=d,l&&h.setAttribute("nonce",l),document.head.appendChild(h),c)return new Promise((m,b)=>{h.addEventListener("load",m),h.addEventListener("error",()=>b(new Error(`Unable to preload CSS for ${d}`)))})}))}function o(s){const l=new Event("vite:preloadError",{cancelable:!0});if(l.payload=s,window.dispatchEvent(l),!l.defaultPrevented)throw s}return i.then(s=>{for(const l of s||[])l.status==="rejected"&&o(l.reason);return t().catch(o)})};function Mm(e={}){const{immediate:t=!1,onNeedReload:n,onNeedRefresh:a,onOfflineReady:i,onRegistered:o,onRegisteredSW:s,onRegisterError:l}=e;let d,c;const g=async(m=!0)=>{await c};async function h(){if("serviceWorker"in navigator){if(d=await Em(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/sw.js",{scope:"/",type:"classic"})).catch(m=>{l==null||l(m)}),!d)return;d.addEventListener("activated",m=>{(m.isUpdate||m.isExternal)&&(n?n():window.location.reload())}),d.addEventListener("installed",m=>{m.isUpdate||i==null||i()}),d.register({immediate:t}).then(m=>{s?s("/sw.js",m):o==null||o(m)}).catch(m=>{l==null||l(m)})}}return c=h(),g}Mm({immediate:!0});ri.createRoot(document.getElementById("root")).render(r.jsx(Ec.StrictMode,{children:r.jsx(zm,{})}));
