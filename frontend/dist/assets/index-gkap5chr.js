(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const l of a.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function r(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(o){if(o.ep)return;o.ep=!0;const a=r(o);fetch(o.href,a)}})();function od(e){return e&&e.__esModule&&Object.prototype.hasOwnProperty.call(e,"default")?e.default:e}var Vl={exports:{}},ti={},ql={exports:{}},T={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qr=Symbol.for("react.element"),ad=Symbol.for("react.portal"),ld=Symbol.for("react.fragment"),sd=Symbol.for("react.strict_mode"),cd=Symbol.for("react.profiler"),dd=Symbol.for("react.provider"),ud=Symbol.for("react.context"),pd=Symbol.for("react.forward_ref"),fd=Symbol.for("react.suspense"),gd=Symbol.for("react.memo"),md=Symbol.for("react.lazy"),Ia=Symbol.iterator;function hd(e){return e===null||typeof e!="object"?null:(e=Ia&&e[Ia]||e["@@iterator"],typeof e=="function"?e:null)}var Ql={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Kl=Object.assign,Gl={};function or(e,t,r){this.props=e,this.context=t,this.refs=Gl,this.updater=r||Ql}or.prototype.isReactComponent={};or.prototype.setState=function(e,t){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,t,"setState")};or.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function Xl(){}Xl.prototype=or.prototype;function Do(e,t,r){this.props=e,this.context=t,this.refs=Gl,this.updater=r||Ql}var Uo=Do.prototype=new Xl;Uo.constructor=Do;Kl(Uo,or.prototype);Uo.isPureReactComponent=!0;var Fa=Array.isArray,Zl=Object.prototype.hasOwnProperty,Wo={current:null},Jl={key:!0,ref:!0,__self:!0,__source:!0};function es(e,t,r){var n,o={},a=null,l=null;if(t!=null)for(n in t.ref!==void 0&&(l=t.ref),t.key!==void 0&&(a=""+t.key),t)Zl.call(t,n)&&!Jl.hasOwnProperty(n)&&(o[n]=t[n]);var s=arguments.length-2;if(s===1)o.children=r;else if(1<s){for(var c=Array(s),d=0;d<s;d++)c[d]=arguments[d+2];o.children=c}if(e&&e.defaultProps)for(n in s=e.defaultProps,s)o[n]===void 0&&(o[n]=s[n]);return{$$typeof:Qr,type:e,key:a,ref:l,props:o,_owner:Wo.current}}function xd(e,t){return{$$typeof:Qr,type:e.type,key:t,ref:e.ref,props:e.props,_owner:e._owner}}function Yo(e){return typeof e=="object"&&e!==null&&e.$$typeof===Qr}function vd(e){var t={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(r){return t[r]})}var Oa=/\/+/g;function yi(e,t){return typeof e=="object"&&e!==null&&e.key!=null?vd(""+e.key):t.toString(36)}function _n(e,t,r,n,o){var a=typeof e;(a==="undefined"||a==="boolean")&&(e=null);var l=!1;if(e===null)l=!0;else switch(a){case"string":case"number":l=!0;break;case"object":switch(e.$$typeof){case Qr:case ad:l=!0}}if(l)return l=e,o=o(l),e=n===""?"."+yi(l,0):n,Fa(o)?(r="",e!=null&&(r=e.replace(Oa,"$&/")+"/"),_n(o,t,r,"",function(d){return d})):o!=null&&(Yo(o)&&(o=xd(o,r+(!o.key||l&&l.key===o.key?"":(""+o.key).replace(Oa,"$&/")+"/")+e)),t.push(o)),1;if(l=0,n=n===""?".":n+":",Fa(e))for(var s=0;s<e.length;s++){a=e[s];var c=n+yi(a,s);l+=_n(a,t,r,c,o)}else if(c=hd(e),typeof c=="function")for(e=c.call(e),s=0;!(a=e.next()).done;)a=a.value,c=n+yi(a,s++),l+=_n(a,t,r,c,o);else if(a==="object")throw t=String(e),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.");return l}function tn(e,t,r){if(e==null)return e;var n=[],o=0;return _n(e,n,"","",function(a){return t.call(r,a,o++)}),n}function _d(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(r){(e._status===0||e._status===-1)&&(e._status=1,e._result=r)},function(r){(e._status===0||e._status===-1)&&(e._status=2,e._result=r)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var se={current:null},yn={transition:null},yd={ReactCurrentDispatcher:se,ReactCurrentBatchConfig:yn,ReactCurrentOwner:Wo};function ts(){throw Error("act(...) is not supported in production builds of React.")}T.Children={map:tn,forEach:function(e,t,r){tn(e,function(){t.apply(this,arguments)},r)},count:function(e){var t=0;return tn(e,function(){t++}),t},toArray:function(e){return tn(e,function(t){return t})||[]},only:function(e){if(!Yo(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};T.Component=or;T.Fragment=ld;T.Profiler=cd;T.PureComponent=Do;T.StrictMode=sd;T.Suspense=fd;T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yd;T.act=ts;T.cloneElement=function(e,t,r){if(e==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+e+".");var n=Kl({},e.props),o=e.key,a=e.ref,l=e._owner;if(t!=null){if(t.ref!==void 0&&(a=t.ref,l=Wo.current),t.key!==void 0&&(o=""+t.key),e.type&&e.type.defaultProps)var s=e.type.defaultProps;for(c in t)Zl.call(t,c)&&!Jl.hasOwnProperty(c)&&(n[c]=t[c]===void 0&&s!==void 0?s[c]:t[c])}var c=arguments.length-2;if(c===1)n.children=r;else if(1<c){s=Array(c);for(var d=0;d<c;d++)s[d]=arguments[d+2];n.children=s}return{$$typeof:Qr,type:e.type,key:o,ref:a,props:n,_owner:l}};T.createContext=function(e){return e={$$typeof:ud,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},e.Provider={$$typeof:dd,_context:e},e.Consumer=e};T.createElement=es;T.createFactory=function(e){var t=es.bind(null,e);return t.type=e,t};T.createRef=function(){return{current:null}};T.forwardRef=function(e){return{$$typeof:pd,render:e}};T.isValidElement=Yo;T.lazy=function(e){return{$$typeof:md,_payload:{_status:-1,_result:e},_init:_d}};T.memo=function(e,t){return{$$typeof:gd,type:e,compare:t===void 0?null:t}};T.startTransition=function(e){var t=yn.transition;yn.transition={};try{e()}finally{yn.transition=t}};T.unstable_act=ts;T.useCallback=function(e,t){return se.current.useCallback(e,t)};T.useContext=function(e){return se.current.useContext(e)};T.useDebugValue=function(){};T.useDeferredValue=function(e){return se.current.useDeferredValue(e)};T.useEffect=function(e,t){return se.current.useEffect(e,t)};T.useId=function(){return se.current.useId()};T.useImperativeHandle=function(e,t,r){return se.current.useImperativeHandle(e,t,r)};T.useInsertionEffect=function(e,t){return se.current.useInsertionEffect(e,t)};T.useLayoutEffect=function(e,t){return se.current.useLayoutEffect(e,t)};T.useMemo=function(e,t){return se.current.useMemo(e,t)};T.useReducer=function(e,t,r){return se.current.useReducer(e,t,r)};T.useRef=function(e){return se.current.useRef(e)};T.useState=function(e){return se.current.useState(e)};T.useSyncExternalStore=function(e,t,r){return se.current.useSyncExternalStore(e,t,r)};T.useTransition=function(){return se.current.useTransition()};T.version="18.3.1";ql.exports=T;var S=ql.exports;const bd=od(S);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wd=S,kd=Symbol.for("react.element"),jd=Symbol.for("react.fragment"),Nd=Object.prototype.hasOwnProperty,Sd=wd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Cd={key:!0,ref:!0,__self:!0,__source:!0};function rs(e,t,r){var n,o={},a=null,l=null;r!==void 0&&(a=""+r),t.key!==void 0&&(a=""+t.key),t.ref!==void 0&&(l=t.ref);for(n in t)Nd.call(t,n)&&!Cd.hasOwnProperty(n)&&(o[n]=t[n]);if(e&&e.defaultProps)for(n in t=e.defaultProps,t)o[n]===void 0&&(o[n]=t[n]);return{$$typeof:kd,type:e,key:a,ref:l,props:o,_owner:Sd.current}}ti.Fragment=jd;ti.jsx=rs;ti.jsxs=rs;Vl.exports=ti;var i=Vl.exports,Vi={},ns={exports:{}},_e={},is={exports:{}},os={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(e){function t(z,L){var P=z.length;z.push(L);e:for(;0<P;){var $=P-1>>>1,G=z[$];if(0<o(G,L))z[$]=L,z[P]=G,P=$;else break e}}function r(z){return z.length===0?null:z[0]}function n(z){if(z.length===0)return null;var L=z[0],P=z.pop();if(P!==L){z[0]=P;e:for(var $=0,G=z.length,Jr=G>>>1;$<Jr;){var ht=2*($+1)-1,_i=z[ht],xt=ht+1,en=z[xt];if(0>o(_i,P))xt<G&&0>o(en,_i)?(z[$]=en,z[xt]=P,$=xt):(z[$]=_i,z[ht]=P,$=ht);else if(xt<G&&0>o(en,P))z[$]=en,z[xt]=P,$=xt;else break e}}return L}function o(z,L){var P=z.sortIndex-L.sortIndex;return P!==0?P:z.id-L.id}if(typeof performance=="object"&&typeof performance.now=="function"){var a=performance;e.unstable_now=function(){return a.now()}}else{var l=Date,s=l.now();e.unstable_now=function(){return l.now()-s}}var c=[],d=[],v=1,x=null,f=3,_=!1,b=!1,k=!1,E=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,u=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(z){for(var L=r(d);L!==null;){if(L.callback===null)n(d);else if(L.startTime<=z)n(d),L.sortIndex=L.expirationTime,t(c,L);else break;L=r(d)}}function h(z){if(k=!1,g(z),!b)if(r(c)!==null)b=!0,xi(j);else{var L=r(d);L!==null&&vi(h,L.startTime-z)}}function j(z,L){b=!1,k&&(k=!1,p(N),N=-1),_=!0;var P=f;try{for(g(L),x=r(c);x!==null&&(!(x.expirationTime>L)||z&&!Ce());){var $=x.callback;if(typeof $=="function"){x.callback=null,f=x.priorityLevel;var G=$(x.expirationTime<=L);L=e.unstable_now(),typeof G=="function"?x.callback=G:x===r(c)&&n(c),g(L)}else n(c);x=r(c)}if(x!==null)var Jr=!0;else{var ht=r(d);ht!==null&&vi(h,ht.startTime-L),Jr=!1}return Jr}finally{x=null,f=P,_=!1}}var m=!1,y=null,N=-1,F=5,M=-1;function Ce(){return!(e.unstable_now()-M<F)}function sr(){if(y!==null){var z=e.unstable_now();M=z;var L=!0;try{L=y(!0,z)}finally{L?cr():(m=!1,y=null)}}else m=!1}var cr;if(typeof u=="function")cr=function(){u(sr)};else if(typeof MessageChannel<"u"){var Ra=new MessageChannel,id=Ra.port2;Ra.port1.onmessage=sr,cr=function(){id.postMessage(null)}}else cr=function(){E(sr,0)};function xi(z){y=z,m||(m=!0,cr())}function vi(z,L){N=E(function(){z(e.unstable_now())},L)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(z){z.callback=null},e.unstable_continueExecution=function(){b||_||(b=!0,xi(j))},e.unstable_forceFrameRate=function(z){0>z||125<z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):F=0<z?Math.floor(1e3/z):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_getFirstCallbackNode=function(){return r(c)},e.unstable_next=function(z){switch(f){case 1:case 2:case 3:var L=3;break;default:L=f}var P=f;f=L;try{return z()}finally{f=P}},e.unstable_pauseExecution=function(){},e.unstable_requestPaint=function(){},e.unstable_runWithPriority=function(z,L){switch(z){case 1:case 2:case 3:case 4:case 5:break;default:z=3}var P=f;f=z;try{return L()}finally{f=P}},e.unstable_scheduleCallback=function(z,L,P){var $=e.unstable_now();switch(typeof P=="object"&&P!==null?(P=P.delay,P=typeof P=="number"&&0<P?$+P:$):P=$,z){case 1:var G=-1;break;case 2:G=250;break;case 5:G=1073741823;break;case 4:G=1e4;break;default:G=5e3}return G=P+G,z={id:v++,callback:L,priorityLevel:z,startTime:P,expirationTime:G,sortIndex:-1},P>$?(z.sortIndex=P,t(d,z),r(c)===null&&z===r(d)&&(k?(p(N),N=-1):k=!0,vi(h,P-$))):(z.sortIndex=G,t(c,z),b||_||(b=!0,xi(j))),z},e.unstable_shouldYield=Ce,e.unstable_wrapCallback=function(z){var L=f;return function(){var P=f;f=L;try{return z.apply(this,arguments)}finally{f=P}}}})(os);is.exports=os;var zd=is.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ed=S,ve=zd;function w(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,r=1;r<arguments.length;r++)t+="&args[]="+encodeURIComponent(arguments[r]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var as=new Set,Pr={};function Pt(e,t){Zt(e,t),Zt(e+"Capture",t)}function Zt(e,t){for(Pr[e]=t,e=0;e<t.length;e++)as.add(t[e])}var $e=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),qi=Object.prototype.hasOwnProperty,Ld=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Aa={},Ba={};function Pd(e){return qi.call(Ba,e)?!0:qi.call(Aa,e)?!1:Ld.test(e)?Ba[e]=!0:(Aa[e]=!0,!1)}function Td(e,t,r,n){if(r!==null&&r.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:r!==null?!r.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function Md(e,t,r,n){if(t===null||typeof t>"u"||Td(e,t,r,n))return!0;if(n)return!1;if(r!==null)switch(r.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function ce(e,t,r,n,o,a,l){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=o,this.mustUseProperty=r,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=l}var te={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){te[e]=new ce(e,0,!1,e,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];te[t]=new ce(t,1,!1,e[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(e){te[e]=new ce(e,2,!1,e.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){te[e]=new ce(e,2,!1,e,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){te[e]=new ce(e,3,!1,e.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(e){te[e]=new ce(e,3,!0,e,null,!1,!1)});["capture","download"].forEach(function(e){te[e]=new ce(e,4,!1,e,null,!1,!1)});["cols","rows","size","span"].forEach(function(e){te[e]=new ce(e,6,!1,e,null,!1,!1)});["rowSpan","start"].forEach(function(e){te[e]=new ce(e,5,!1,e.toLowerCase(),null,!1,!1)});var Ho=/[\-:]([a-z])/g;function $o(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(Ho,$o);te[t]=new ce(t,1,!1,e,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(Ho,$o);te[t]=new ce(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(Ho,$o);te[t]=new ce(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(e){te[e]=new ce(e,1,!1,e.toLowerCase(),null,!1,!1)});te.xlinkHref=new ce("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(e){te[e]=new ce(e,1,!1,e.toLowerCase(),null,!0,!0)});function Vo(e,t,r,n){var o=te.hasOwnProperty(t)?te[t]:null;(o!==null?o.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(Md(t,r,o,n)&&(r=null),n||o===null?Pd(t)&&(r===null?e.removeAttribute(t):e.setAttribute(t,""+r)):o.mustUseProperty?e[o.propertyName]=r===null?o.type===3?!1:"":r:(t=o.attributeName,n=o.attributeNamespace,r===null?e.removeAttribute(t):(o=o.type,r=o===3||o===4&&r===!0?"":""+r,n?e.setAttributeNS(n,t,r):e.setAttribute(t,r))))}var Ke=Ed.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,rn=Symbol.for("react.element"),Rt=Symbol.for("react.portal"),It=Symbol.for("react.fragment"),qo=Symbol.for("react.strict_mode"),Qi=Symbol.for("react.profiler"),ls=Symbol.for("react.provider"),ss=Symbol.for("react.context"),Qo=Symbol.for("react.forward_ref"),Ki=Symbol.for("react.suspense"),Gi=Symbol.for("react.suspense_list"),Ko=Symbol.for("react.memo"),Xe=Symbol.for("react.lazy"),cs=Symbol.for("react.offscreen"),Da=Symbol.iterator;function dr(e){return e===null||typeof e!="object"?null:(e=Da&&e[Da]||e["@@iterator"],typeof e=="function"?e:null)}var Y=Object.assign,bi;function vr(e){if(bi===void 0)try{throw Error()}catch(r){var t=r.stack.trim().match(/\n( *(at )?)/);bi=t&&t[1]||""}return`
`+bi+e}var wi=!1;function ki(e,t){if(!e||wi)return"";wi=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(d){var n=d}Reflect.construct(e,[],t)}else{try{t.call()}catch(d){n=d}e.call(t.prototype)}else{try{throw Error()}catch(d){n=d}e()}}catch(d){if(d&&n&&typeof d.stack=="string"){for(var o=d.stack.split(`
`),a=n.stack.split(`
`),l=o.length-1,s=a.length-1;1<=l&&0<=s&&o[l]!==a[s];)s--;for(;1<=l&&0<=s;l--,s--)if(o[l]!==a[s]){if(l!==1||s!==1)do if(l--,s--,0>s||o[l]!==a[s]){var c=`
`+o[l].replace(" at new "," at ");return e.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",e.displayName)),c}while(1<=l&&0<=s);break}}}finally{wi=!1,Error.prepareStackTrace=r}return(e=e?e.displayName||e.name:"")?vr(e):""}function Rd(e){switch(e.tag){case 5:return vr(e.type);case 16:return vr("Lazy");case 13:return vr("Suspense");case 19:return vr("SuspenseList");case 0:case 2:case 15:return e=ki(e.type,!1),e;case 11:return e=ki(e.type.render,!1),e;case 1:return e=ki(e.type,!0),e;default:return""}}function Xi(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case It:return"Fragment";case Rt:return"Portal";case Qi:return"Profiler";case qo:return"StrictMode";case Ki:return"Suspense";case Gi:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case ss:return(e.displayName||"Context")+".Consumer";case ls:return(e._context.displayName||"Context")+".Provider";case Qo:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ko:return t=e.displayName||null,t!==null?t:Xi(e.type)||"Memo";case Xe:t=e._payload,e=e._init;try{return Xi(e(t))}catch{}}return null}function Id(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Xi(t);case 8:return t===qo?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function ut(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ds(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Fd(e){var t=ds(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var o=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return o.call(this)},set:function(l){n=""+l,a.call(this,l)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(l){n=""+l},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function nn(e){e._valueTracker||(e._valueTracker=Fd(e))}function us(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var r=t.getValue(),n="";return e&&(n=ds(e)?e.checked?"true":"false":e.value),e=n,e!==r?(t.setValue(e),!0):!1}function Pn(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Zi(e,t){var r=t.checked;return Y({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:r??e._wrapperState.initialChecked})}function Ua(e,t){var r=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;r=ut(t.value!=null?t.value:r),e._wrapperState={initialChecked:n,initialValue:r,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function ps(e,t){t=t.checked,t!=null&&Vo(e,"checked",t,!1)}function Ji(e,t){ps(e,t);var r=ut(t.value),n=t.type;if(r!=null)n==="number"?(r===0&&e.value===""||e.value!=r)&&(e.value=""+r):e.value!==""+r&&(e.value=""+r);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?eo(e,t.type,r):t.hasOwnProperty("defaultValue")&&eo(e,t.type,ut(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function Wa(e,t,r){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,r||t===e.value||(e.value=t),e.defaultValue=t}r=e.name,r!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,r!==""&&(e.name=r)}function eo(e,t,r){(t!=="number"||Pn(e.ownerDocument)!==e)&&(r==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+r&&(e.defaultValue=""+r))}var _r=Array.isArray;function Vt(e,t,r,n){if(e=e.options,t){t={};for(var o=0;o<r.length;o++)t["$"+r[o]]=!0;for(r=0;r<e.length;r++)o=t.hasOwnProperty("$"+e[r].value),e[r].selected!==o&&(e[r].selected=o),o&&n&&(e[r].defaultSelected=!0)}else{for(r=""+ut(r),t=null,o=0;o<e.length;o++){if(e[o].value===r){e[o].selected=!0,n&&(e[o].defaultSelected=!0);return}t!==null||e[o].disabled||(t=e[o])}t!==null&&(t.selected=!0)}}function to(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(w(91));return Y({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function Ya(e,t){var r=t.value;if(r==null){if(r=t.children,t=t.defaultValue,r!=null){if(t!=null)throw Error(w(92));if(_r(r)){if(1<r.length)throw Error(w(93));r=r[0]}t=r}t==null&&(t=""),r=t}e._wrapperState={initialValue:ut(r)}}function fs(e,t){var r=ut(t.value),n=ut(t.defaultValue);r!=null&&(r=""+r,r!==e.value&&(e.value=r),t.defaultValue==null&&e.defaultValue!==r&&(e.defaultValue=r)),n!=null&&(e.defaultValue=""+n)}function Ha(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function gs(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ro(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?gs(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var on,ms=function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,r,n,o){MSApp.execUnsafeLocalFunction(function(){return e(t,r,n,o)})}:e}(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(on=on||document.createElement("div"),on.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=on.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function Tr(e,t){if(t){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=t;return}}e.textContent=t}var wr={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Od=["Webkit","ms","Moz","O"];Object.keys(wr).forEach(function(e){Od.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),wr[t]=wr[e]})});function hs(e,t,r){return t==null||typeof t=="boolean"||t===""?"":r||typeof t!="number"||t===0||wr.hasOwnProperty(e)&&wr[e]?(""+t).trim():t+"px"}function xs(e,t){e=e.style;for(var r in t)if(t.hasOwnProperty(r)){var n=r.indexOf("--")===0,o=hs(r,t[r],n);r==="float"&&(r="cssFloat"),n?e.setProperty(r,o):e[r]=o}}var Ad=Y({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function no(e,t){if(t){if(Ad[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(w(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(w(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(w(61))}if(t.style!=null&&typeof t.style!="object")throw Error(w(62))}}function io(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var oo=null;function Go(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var ao=null,qt=null,Qt=null;function $a(e){if(e=Xr(e)){if(typeof ao!="function")throw Error(w(280));var t=e.stateNode;t&&(t=ai(t),ao(e.stateNode,e.type,t))}}function vs(e){qt?Qt?Qt.push(e):Qt=[e]:qt=e}function _s(){if(qt){var e=qt,t=Qt;if(Qt=qt=null,$a(e),t)for(e=0;e<t.length;e++)$a(t[e])}}function ys(e,t){return e(t)}function bs(){}var ji=!1;function ws(e,t,r){if(ji)return e(t,r);ji=!0;try{return ys(e,t,r)}finally{ji=!1,(qt!==null||Qt!==null)&&(bs(),_s())}}function Mr(e,t){var r=e.stateNode;if(r===null)return null;var n=ai(r);if(n===null)return null;r=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(w(231,t,typeof r));return r}var lo=!1;if($e)try{var ur={};Object.defineProperty(ur,"passive",{get:function(){lo=!0}}),window.addEventListener("test",ur,ur),window.removeEventListener("test",ur,ur)}catch{lo=!1}function Bd(e,t,r,n,o,a,l,s,c){var d=Array.prototype.slice.call(arguments,3);try{t.apply(r,d)}catch(v){this.onError(v)}}var kr=!1,Tn=null,Mn=!1,so=null,Dd={onError:function(e){kr=!0,Tn=e}};function Ud(e,t,r,n,o,a,l,s,c){kr=!1,Tn=null,Bd.apply(Dd,arguments)}function Wd(e,t,r,n,o,a,l,s,c){if(Ud.apply(this,arguments),kr){if(kr){var d=Tn;kr=!1,Tn=null}else throw Error(w(198));Mn||(Mn=!0,so=d)}}function Tt(e){var t=e,r=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(r=t.return),e=t.return;while(e)}return t.tag===3?r:null}function ks(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function Va(e){if(Tt(e)!==e)throw Error(w(188))}function Yd(e){var t=e.alternate;if(!t){if(t=Tt(e),t===null)throw Error(w(188));return t!==e?null:e}for(var r=e,n=t;;){var o=r.return;if(o===null)break;var a=o.alternate;if(a===null){if(n=o.return,n!==null){r=n;continue}break}if(o.child===a.child){for(a=o.child;a;){if(a===r)return Va(o),e;if(a===n)return Va(o),t;a=a.sibling}throw Error(w(188))}if(r.return!==n.return)r=o,n=a;else{for(var l=!1,s=o.child;s;){if(s===r){l=!0,r=o,n=a;break}if(s===n){l=!0,n=o,r=a;break}s=s.sibling}if(!l){for(s=a.child;s;){if(s===r){l=!0,r=a,n=o;break}if(s===n){l=!0,n=a,r=o;break}s=s.sibling}if(!l)throw Error(w(189))}}if(r.alternate!==n)throw Error(w(190))}if(r.tag!==3)throw Error(w(188));return r.stateNode.current===r?e:t}function js(e){return e=Yd(e),e!==null?Ns(e):null}function Ns(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=Ns(e);if(t!==null)return t;e=e.sibling}return null}var Ss=ve.unstable_scheduleCallback,qa=ve.unstable_cancelCallback,Hd=ve.unstable_shouldYield,$d=ve.unstable_requestPaint,V=ve.unstable_now,Vd=ve.unstable_getCurrentPriorityLevel,Xo=ve.unstable_ImmediatePriority,Cs=ve.unstable_UserBlockingPriority,Rn=ve.unstable_NormalPriority,qd=ve.unstable_LowPriority,zs=ve.unstable_IdlePriority,ri=null,Ae=null;function Qd(e){if(Ae&&typeof Ae.onCommitFiberRoot=="function")try{Ae.onCommitFiberRoot(ri,e,void 0,(e.current.flags&128)===128)}catch{}}var Te=Math.clz32?Math.clz32:Xd,Kd=Math.log,Gd=Math.LN2;function Xd(e){return e>>>=0,e===0?32:31-(Kd(e)/Gd|0)|0}var an=64,ln=4194304;function yr(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function In(e,t){var r=e.pendingLanes;if(r===0)return 0;var n=0,o=e.suspendedLanes,a=e.pingedLanes,l=r&268435455;if(l!==0){var s=l&~o;s!==0?n=yr(s):(a&=l,a!==0&&(n=yr(a)))}else l=r&~o,l!==0?n=yr(l):a!==0&&(n=yr(a));if(n===0)return 0;if(t!==0&&t!==n&&!(t&o)&&(o=n&-n,a=t&-t,o>=a||o===16&&(a&4194240)!==0))return t;if(n&4&&(n|=r&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)r=31-Te(t),o=1<<r,n|=e[r],t&=~o;return n}function Zd(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Jd(e,t){for(var r=e.suspendedLanes,n=e.pingedLanes,o=e.expirationTimes,a=e.pendingLanes;0<a;){var l=31-Te(a),s=1<<l,c=o[l];c===-1?(!(s&r)||s&n)&&(o[l]=Zd(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}}function co(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function Es(){var e=an;return an<<=1,!(an&4194240)&&(an=64),e}function Ni(e){for(var t=[],r=0;31>r;r++)t.push(e);return t}function Kr(e,t,r){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-Te(t),e[t]=r}function eu(e,t){var r=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<r;){var o=31-Te(r),a=1<<o;t[o]=0,n[o]=-1,e[o]=-1,r&=~a}}function Zo(e,t){var r=e.entangledLanes|=t;for(e=e.entanglements;r;){var n=31-Te(r),o=1<<n;o&t|e[n]&t&&(e[n]|=t),r&=~o}}var I=0;function Ls(e){return e&=-e,1<e?4<e?e&268435455?16:536870912:4:1}var Ps,Jo,Ts,Ms,Rs,uo=!1,sn=[],nt=null,it=null,ot=null,Rr=new Map,Ir=new Map,Je=[],tu="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Qa(e,t){switch(e){case"focusin":case"focusout":nt=null;break;case"dragenter":case"dragleave":it=null;break;case"mouseover":case"mouseout":ot=null;break;case"pointerover":case"pointerout":Rr.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ir.delete(t.pointerId)}}function pr(e,t,r,n,o,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:r,eventSystemFlags:n,nativeEvent:a,targetContainers:[o]},t!==null&&(t=Xr(t),t!==null&&Jo(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,o!==null&&t.indexOf(o)===-1&&t.push(o),e)}function ru(e,t,r,n,o){switch(t){case"focusin":return nt=pr(nt,e,t,r,n,o),!0;case"dragenter":return it=pr(it,e,t,r,n,o),!0;case"mouseover":return ot=pr(ot,e,t,r,n,o),!0;case"pointerover":var a=o.pointerId;return Rr.set(a,pr(Rr.get(a)||null,e,t,r,n,o)),!0;case"gotpointercapture":return a=o.pointerId,Ir.set(a,pr(Ir.get(a)||null,e,t,r,n,o)),!0}return!1}function Is(e){var t=bt(e.target);if(t!==null){var r=Tt(t);if(r!==null){if(t=r.tag,t===13){if(t=ks(r),t!==null){e.blockedOn=t,Rs(e.priority,function(){Ts(r)});return}}else if(t===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function bn(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var r=po(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(r===null){r=e.nativeEvent;var n=new r.constructor(r.type,r);oo=n,r.target.dispatchEvent(n),oo=null}else return t=Xr(r),t!==null&&Jo(t),e.blockedOn=r,!1;t.shift()}return!0}function Ka(e,t,r){bn(e)&&r.delete(t)}function nu(){uo=!1,nt!==null&&bn(nt)&&(nt=null),it!==null&&bn(it)&&(it=null),ot!==null&&bn(ot)&&(ot=null),Rr.forEach(Ka),Ir.forEach(Ka)}function fr(e,t){e.blockedOn===t&&(e.blockedOn=null,uo||(uo=!0,ve.unstable_scheduleCallback(ve.unstable_NormalPriority,nu)))}function Fr(e){function t(o){return fr(o,e)}if(0<sn.length){fr(sn[0],e);for(var r=1;r<sn.length;r++){var n=sn[r];n.blockedOn===e&&(n.blockedOn=null)}}for(nt!==null&&fr(nt,e),it!==null&&fr(it,e),ot!==null&&fr(ot,e),Rr.forEach(t),Ir.forEach(t),r=0;r<Je.length;r++)n=Je[r],n.blockedOn===e&&(n.blockedOn=null);for(;0<Je.length&&(r=Je[0],r.blockedOn===null);)Is(r),r.blockedOn===null&&Je.shift()}var Kt=Ke.ReactCurrentBatchConfig,Fn=!0;function iu(e,t,r,n){var o=I,a=Kt.transition;Kt.transition=null;try{I=1,ea(e,t,r,n)}finally{I=o,Kt.transition=a}}function ou(e,t,r,n){var o=I,a=Kt.transition;Kt.transition=null;try{I=4,ea(e,t,r,n)}finally{I=o,Kt.transition=a}}function ea(e,t,r,n){if(Fn){var o=po(e,t,r,n);if(o===null)Ii(e,t,n,On,r),Qa(e,n);else if(ru(o,e,t,r,n))n.stopPropagation();else if(Qa(e,n),t&4&&-1<tu.indexOf(e)){for(;o!==null;){var a=Xr(o);if(a!==null&&Ps(a),a=po(e,t,r,n),a===null&&Ii(e,t,n,On,r),a===o)break;o=a}o!==null&&n.stopPropagation()}else Ii(e,t,n,null,r)}}var On=null;function po(e,t,r,n){if(On=null,e=Go(n),e=bt(e),e!==null)if(t=Tt(e),t===null)e=null;else if(r=t.tag,r===13){if(e=ks(t),e!==null)return e;e=null}else if(r===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return On=e,null}function Fs(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Vd()){case Xo:return 1;case Cs:return 4;case Rn:case qd:return 16;case zs:return 536870912;default:return 16}default:return 16}}var tt=null,ta=null,wn=null;function Os(){if(wn)return wn;var e,t=ta,r=t.length,n,o="value"in tt?tt.value:tt.textContent,a=o.length;for(e=0;e<r&&t[e]===o[e];e++);var l=r-e;for(n=1;n<=l&&t[r-n]===o[a-n];n++);return wn=o.slice(e,1<n?1-n:void 0)}function kn(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function cn(){return!0}function Ga(){return!1}function ye(e){function t(r,n,o,a,l){this._reactName=r,this._targetInst=o,this.type=n,this.nativeEvent=a,this.target=l,this.currentTarget=null;for(var s in e)e.hasOwnProperty(s)&&(r=e[s],this[s]=r?r(a):a[s]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?cn:Ga,this.isPropagationStopped=Ga,this}return Y(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=cn)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=cn)},persist:function(){},isPersistent:cn}),t}var ar={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ra=ye(ar),Gr=Y({},ar,{view:0,detail:0}),au=ye(Gr),Si,Ci,gr,ni=Y({},Gr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:na,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==gr&&(gr&&e.type==="mousemove"?(Si=e.screenX-gr.screenX,Ci=e.screenY-gr.screenY):Ci=Si=0,gr=e),Si)},movementY:function(e){return"movementY"in e?e.movementY:Ci}}),Xa=ye(ni),lu=Y({},ni,{dataTransfer:0}),su=ye(lu),cu=Y({},Gr,{relatedTarget:0}),zi=ye(cu),du=Y({},ar,{animationName:0,elapsedTime:0,pseudoElement:0}),uu=ye(du),pu=Y({},ar,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),fu=ye(pu),gu=Y({},ar,{data:0}),Za=ye(gu),mu={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hu={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},xu={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vu(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=xu[e])?!!t[e]:!1}function na(){return vu}var _u=Y({},Gr,{key:function(e){if(e.key){var t=mu[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=kn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?hu[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:na,charCode:function(e){return e.type==="keypress"?kn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?kn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),yu=ye(_u),bu=Y({},ni,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ja=ye(bu),wu=Y({},Gr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:na}),ku=ye(wu),ju=Y({},ar,{propertyName:0,elapsedTime:0,pseudoElement:0}),Nu=ye(ju),Su=Y({},ni,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Cu=ye(Su),zu=[9,13,27,32],ia=$e&&"CompositionEvent"in window,jr=null;$e&&"documentMode"in document&&(jr=document.documentMode);var Eu=$e&&"TextEvent"in window&&!jr,As=$e&&(!ia||jr&&8<jr&&11>=jr),el=" ",tl=!1;function Bs(e,t){switch(e){case"keyup":return zu.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Ds(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Ft=!1;function Lu(e,t){switch(e){case"compositionend":return Ds(t);case"keypress":return t.which!==32?null:(tl=!0,el);case"textInput":return e=t.data,e===el&&tl?null:e;default:return null}}function Pu(e,t){if(Ft)return e==="compositionend"||!ia&&Bs(e,t)?(e=Os(),wn=ta=tt=null,Ft=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return As&&t.locale!=="ko"?null:t.data;default:return null}}var Tu={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rl(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Tu[e.type]:t==="textarea"}function Us(e,t,r,n){vs(n),t=An(t,"onChange"),0<t.length&&(r=new ra("onChange","change",null,r,n),e.push({event:r,listeners:t}))}var Nr=null,Or=null;function Mu(e){Zs(e,0)}function ii(e){var t=Bt(e);if(us(t))return e}function Ru(e,t){if(e==="change")return t}var Ws=!1;if($e){var Ei;if($e){var Li="oninput"in document;if(!Li){var nl=document.createElement("div");nl.setAttribute("oninput","return;"),Li=typeof nl.oninput=="function"}Ei=Li}else Ei=!1;Ws=Ei&&(!document.documentMode||9<document.documentMode)}function il(){Nr&&(Nr.detachEvent("onpropertychange",Ys),Or=Nr=null)}function Ys(e){if(e.propertyName==="value"&&ii(Or)){var t=[];Us(t,Or,e,Go(e)),ws(Mu,t)}}function Iu(e,t,r){e==="focusin"?(il(),Nr=t,Or=r,Nr.attachEvent("onpropertychange",Ys)):e==="focusout"&&il()}function Fu(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return ii(Or)}function Ou(e,t){if(e==="click")return ii(t)}function Au(e,t){if(e==="input"||e==="change")return ii(t)}function Bu(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var Re=typeof Object.is=="function"?Object.is:Bu;function Ar(e,t){if(Re(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var r=Object.keys(e),n=Object.keys(t);if(r.length!==n.length)return!1;for(n=0;n<r.length;n++){var o=r[n];if(!qi.call(t,o)||!Re(e[o],t[o]))return!1}return!0}function ol(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function al(e,t){var r=ol(e);e=0;for(var n;r;){if(r.nodeType===3){if(n=e+r.textContent.length,e<=t&&n>=t)return{node:r,offset:t-e};e=n}e:{for(;r;){if(r.nextSibling){r=r.nextSibling;break e}r=r.parentNode}r=void 0}r=ol(r)}}function Hs(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Hs(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function $s(){for(var e=window,t=Pn();t instanceof e.HTMLIFrameElement;){try{var r=typeof t.contentWindow.location.href=="string"}catch{r=!1}if(r)e=t.contentWindow;else break;t=Pn(e.document)}return t}function oa(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function Du(e){var t=$s(),r=e.focusedElem,n=e.selectionRange;if(t!==r&&r&&r.ownerDocument&&Hs(r.ownerDocument.documentElement,r)){if(n!==null&&oa(r)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in r)r.selectionStart=t,r.selectionEnd=Math.min(e,r.value.length);else if(e=(t=r.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var o=r.textContent.length,a=Math.min(n.start,o);n=n.end===void 0?a:Math.min(n.end,o),!e.extend&&a>n&&(o=n,n=a,a=o),o=al(r,a);var l=al(r,n);o&&l&&(e.rangeCount!==1||e.anchorNode!==o.node||e.anchorOffset!==o.offset||e.focusNode!==l.node||e.focusOffset!==l.offset)&&(t=t.createRange(),t.setStart(o.node,o.offset),e.removeAllRanges(),a>n?(e.addRange(t),e.extend(l.node,l.offset)):(t.setEnd(l.node,l.offset),e.addRange(t)))}}for(t=[],e=r;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof r.focus=="function"&&r.focus(),r=0;r<t.length;r++)e=t[r],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Uu=$e&&"documentMode"in document&&11>=document.documentMode,Ot=null,fo=null,Sr=null,go=!1;function ll(e,t,r){var n=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;go||Ot==null||Ot!==Pn(n)||(n=Ot,"selectionStart"in n&&oa(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),Sr&&Ar(Sr,n)||(Sr=n,n=An(fo,"onSelect"),0<n.length&&(t=new ra("onSelect","select",null,t,r),e.push({event:t,listeners:n}),t.target=Ot)))}function dn(e,t){var r={};return r[e.toLowerCase()]=t.toLowerCase(),r["Webkit"+e]="webkit"+t,r["Moz"+e]="moz"+t,r}var At={animationend:dn("Animation","AnimationEnd"),animationiteration:dn("Animation","AnimationIteration"),animationstart:dn("Animation","AnimationStart"),transitionend:dn("Transition","TransitionEnd")},Pi={},Vs={};$e&&(Vs=document.createElement("div").style,"AnimationEvent"in window||(delete At.animationend.animation,delete At.animationiteration.animation,delete At.animationstart.animation),"TransitionEvent"in window||delete At.transitionend.transition);function oi(e){if(Pi[e])return Pi[e];if(!At[e])return e;var t=At[e],r;for(r in t)if(t.hasOwnProperty(r)&&r in Vs)return Pi[e]=t[r];return e}var qs=oi("animationend"),Qs=oi("animationiteration"),Ks=oi("animationstart"),Gs=oi("transitionend"),Xs=new Map,sl="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ft(e,t){Xs.set(e,t),Pt(t,[e])}for(var Ti=0;Ti<sl.length;Ti++){var Mi=sl[Ti],Wu=Mi.toLowerCase(),Yu=Mi[0].toUpperCase()+Mi.slice(1);ft(Wu,"on"+Yu)}ft(qs,"onAnimationEnd");ft(Qs,"onAnimationIteration");ft(Ks,"onAnimationStart");ft("dblclick","onDoubleClick");ft("focusin","onFocus");ft("focusout","onBlur");ft(Gs,"onTransitionEnd");Zt("onMouseEnter",["mouseout","mouseover"]);Zt("onMouseLeave",["mouseout","mouseover"]);Zt("onPointerEnter",["pointerout","pointerover"]);Zt("onPointerLeave",["pointerout","pointerover"]);Pt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Pt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Pt("onBeforeInput",["compositionend","keypress","textInput","paste"]);Pt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Pt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Pt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var br="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Hu=new Set("cancel close invalid load scroll toggle".split(" ").concat(br));function cl(e,t,r){var n=e.type||"unknown-event";e.currentTarget=r,Wd(n,t,void 0,e),e.currentTarget=null}function Zs(e,t){t=(t&4)!==0;for(var r=0;r<e.length;r++){var n=e[r],o=n.event;n=n.listeners;e:{var a=void 0;if(t)for(var l=n.length-1;0<=l;l--){var s=n[l],c=s.instance,d=s.currentTarget;if(s=s.listener,c!==a&&o.isPropagationStopped())break e;cl(o,s,d),a=c}else for(l=0;l<n.length;l++){if(s=n[l],c=s.instance,d=s.currentTarget,s=s.listener,c!==a&&o.isPropagationStopped())break e;cl(o,s,d),a=c}}}if(Mn)throw e=so,Mn=!1,so=null,e}function A(e,t){var r=t[_o];r===void 0&&(r=t[_o]=new Set);var n=e+"__bubble";r.has(n)||(Js(t,e,2,!1),r.add(n))}function Ri(e,t,r){var n=0;t&&(n|=4),Js(r,e,n,t)}var un="_reactListening"+Math.random().toString(36).slice(2);function Br(e){if(!e[un]){e[un]=!0,as.forEach(function(r){r!=="selectionchange"&&(Hu.has(r)||Ri(r,!1,e),Ri(r,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[un]||(t[un]=!0,Ri("selectionchange",!1,t))}}function Js(e,t,r,n){switch(Fs(t)){case 1:var o=iu;break;case 4:o=ou;break;default:o=ea}r=o.bind(null,t,r,e),o=void 0,!lo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(o=!0),n?o!==void 0?e.addEventListener(t,r,{capture:!0,passive:o}):e.addEventListener(t,r,!0):o!==void 0?e.addEventListener(t,r,{passive:o}):e.addEventListener(t,r,!1)}function Ii(e,t,r,n,o){var a=n;if(!(t&1)&&!(t&2)&&n!==null)e:for(;;){if(n===null)return;var l=n.tag;if(l===3||l===4){var s=n.stateNode.containerInfo;if(s===o||s.nodeType===8&&s.parentNode===o)break;if(l===4)for(l=n.return;l!==null;){var c=l.tag;if((c===3||c===4)&&(c=l.stateNode.containerInfo,c===o||c.nodeType===8&&c.parentNode===o))return;l=l.return}for(;s!==null;){if(l=bt(s),l===null)return;if(c=l.tag,c===5||c===6){n=a=l;continue e}s=s.parentNode}}n=n.return}ws(function(){var d=a,v=Go(r),x=[];e:{var f=Xs.get(e);if(f!==void 0){var _=ra,b=e;switch(e){case"keypress":if(kn(r)===0)break e;case"keydown":case"keyup":_=yu;break;case"focusin":b="focus",_=zi;break;case"focusout":b="blur",_=zi;break;case"beforeblur":case"afterblur":_=zi;break;case"click":if(r.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":_=Xa;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":_=su;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":_=ku;break;case qs:case Qs:case Ks:_=uu;break;case Gs:_=Nu;break;case"scroll":_=au;break;case"wheel":_=Cu;break;case"copy":case"cut":case"paste":_=fu;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":_=Ja}var k=(t&4)!==0,E=!k&&e==="scroll",p=k?f!==null?f+"Capture":null:f;k=[];for(var u=d,g;u!==null;){g=u;var h=g.stateNode;if(g.tag===5&&h!==null&&(g=h,p!==null&&(h=Mr(u,p),h!=null&&k.push(Dr(u,h,g)))),E)break;u=u.return}0<k.length&&(f=new _(f,b,null,r,v),x.push({event:f,listeners:k}))}}if(!(t&7)){e:{if(f=e==="mouseover"||e==="pointerover",_=e==="mouseout"||e==="pointerout",f&&r!==oo&&(b=r.relatedTarget||r.fromElement)&&(bt(b)||b[Ve]))break e;if((_||f)&&(f=v.window===v?v:(f=v.ownerDocument)?f.defaultView||f.parentWindow:window,_?(b=r.relatedTarget||r.toElement,_=d,b=b?bt(b):null,b!==null&&(E=Tt(b),b!==E||b.tag!==5&&b.tag!==6)&&(b=null)):(_=null,b=d),_!==b)){if(k=Xa,h="onMouseLeave",p="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(k=Ja,h="onPointerLeave",p="onPointerEnter",u="pointer"),E=_==null?f:Bt(_),g=b==null?f:Bt(b),f=new k(h,u+"leave",_,r,v),f.target=E,f.relatedTarget=g,h=null,bt(v)===d&&(k=new k(p,u+"enter",b,r,v),k.target=g,k.relatedTarget=E,h=k),E=h,_&&b)t:{for(k=_,p=b,u=0,g=k;g;g=Mt(g))u++;for(g=0,h=p;h;h=Mt(h))g++;for(;0<u-g;)k=Mt(k),u--;for(;0<g-u;)p=Mt(p),g--;for(;u--;){if(k===p||p!==null&&k===p.alternate)break t;k=Mt(k),p=Mt(p)}k=null}else k=null;_!==null&&dl(x,f,_,k,!1),b!==null&&E!==null&&dl(x,E,b,k,!0)}}e:{if(f=d?Bt(d):window,_=f.nodeName&&f.nodeName.toLowerCase(),_==="select"||_==="input"&&f.type==="file")var j=Ru;else if(rl(f))if(Ws)j=Au;else{j=Fu;var m=Iu}else(_=f.nodeName)&&_.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(j=Ou);if(j&&(j=j(e,d))){Us(x,j,r,v);break e}m&&m(e,f,d),e==="focusout"&&(m=f._wrapperState)&&m.controlled&&f.type==="number"&&eo(f,"number",f.value)}switch(m=d?Bt(d):window,e){case"focusin":(rl(m)||m.contentEditable==="true")&&(Ot=m,fo=d,Sr=null);break;case"focusout":Sr=fo=Ot=null;break;case"mousedown":go=!0;break;case"contextmenu":case"mouseup":case"dragend":go=!1,ll(x,r,v);break;case"selectionchange":if(Uu)break;case"keydown":case"keyup":ll(x,r,v)}var y;if(ia)e:{switch(e){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else Ft?Bs(e,r)&&(N="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(N="onCompositionStart");N&&(As&&r.locale!=="ko"&&(Ft||N!=="onCompositionStart"?N==="onCompositionEnd"&&Ft&&(y=Os()):(tt=v,ta="value"in tt?tt.value:tt.textContent,Ft=!0)),m=An(d,N),0<m.length&&(N=new Za(N,e,null,r,v),x.push({event:N,listeners:m}),y?N.data=y:(y=Ds(r),y!==null&&(N.data=y)))),(y=Eu?Lu(e,r):Pu(e,r))&&(d=An(d,"onBeforeInput"),0<d.length&&(v=new Za("onBeforeInput","beforeinput",null,r,v),x.push({event:v,listeners:d}),v.data=y))}Zs(x,t)})}function Dr(e,t,r){return{instance:e,listener:t,currentTarget:r}}function An(e,t){for(var r=t+"Capture",n=[];e!==null;){var o=e,a=o.stateNode;o.tag===5&&a!==null&&(o=a,a=Mr(e,r),a!=null&&n.unshift(Dr(e,a,o)),a=Mr(e,t),a!=null&&n.push(Dr(e,a,o))),e=e.return}return n}function Mt(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function dl(e,t,r,n,o){for(var a=t._reactName,l=[];r!==null&&r!==n;){var s=r,c=s.alternate,d=s.stateNode;if(c!==null&&c===n)break;s.tag===5&&d!==null&&(s=d,o?(c=Mr(r,a),c!=null&&l.unshift(Dr(r,c,s))):o||(c=Mr(r,a),c!=null&&l.push(Dr(r,c,s)))),r=r.return}l.length!==0&&e.push({event:t,listeners:l})}var $u=/\r\n?/g,Vu=/\u0000|\uFFFD/g;function ul(e){return(typeof e=="string"?e:""+e).replace($u,`
`).replace(Vu,"")}function pn(e,t,r){if(t=ul(t),ul(e)!==t&&r)throw Error(w(425))}function Bn(){}var mo=null,ho=null;function xo(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var vo=typeof setTimeout=="function"?setTimeout:void 0,qu=typeof clearTimeout=="function"?clearTimeout:void 0,pl=typeof Promise=="function"?Promise:void 0,Qu=typeof queueMicrotask=="function"?queueMicrotask:typeof pl<"u"?function(e){return pl.resolve(null).then(e).catch(Ku)}:vo;function Ku(e){setTimeout(function(){throw e})}function Fi(e,t){var r=t,n=0;do{var o=r.nextSibling;if(e.removeChild(r),o&&o.nodeType===8)if(r=o.data,r==="/$"){if(n===0){e.removeChild(o),Fr(t);return}n--}else r!=="$"&&r!=="$?"&&r!=="$!"||n++;r=o}while(r);Fr(t)}function at(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function fl(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(t===0)return e;t--}else r==="/$"&&t++}e=e.previousSibling}return null}var lr=Math.random().toString(36).slice(2),Oe="__reactFiber$"+lr,Ur="__reactProps$"+lr,Ve="__reactContainer$"+lr,_o="__reactEvents$"+lr,Gu="__reactListeners$"+lr,Xu="__reactHandles$"+lr;function bt(e){var t=e[Oe];if(t)return t;for(var r=e.parentNode;r;){if(t=r[Ve]||r[Oe]){if(r=t.alternate,t.child!==null||r!==null&&r.child!==null)for(e=fl(e);e!==null;){if(r=e[Oe])return r;e=fl(e)}return t}e=r,r=e.parentNode}return null}function Xr(e){return e=e[Oe]||e[Ve],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function Bt(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(w(33))}function ai(e){return e[Ur]||null}var yo=[],Dt=-1;function gt(e){return{current:e}}function B(e){0>Dt||(e.current=yo[Dt],yo[Dt]=null,Dt--)}function O(e,t){Dt++,yo[Dt]=e.current,e.current=t}var pt={},oe=gt(pt),pe=gt(!1),St=pt;function Jt(e,t){var r=e.type.contextTypes;if(!r)return pt;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var o={},a;for(a in r)o[a]=t[a];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=o),o}function fe(e){return e=e.childContextTypes,e!=null}function Dn(){B(pe),B(oe)}function gl(e,t,r){if(oe.current!==pt)throw Error(w(168));O(oe,t),O(pe,r)}function ec(e,t,r){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return r;n=n.getChildContext();for(var o in n)if(!(o in t))throw Error(w(108,Id(e)||"Unknown",o));return Y({},r,n)}function Un(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||pt,St=oe.current,O(oe,e),O(pe,pe.current),!0}function ml(e,t,r){var n=e.stateNode;if(!n)throw Error(w(169));r?(e=ec(e,t,St),n.__reactInternalMemoizedMergedChildContext=e,B(pe),B(oe),O(oe,e)):B(pe),O(pe,r)}var Ue=null,li=!1,Oi=!1;function tc(e){Ue===null?Ue=[e]:Ue.push(e)}function Zu(e){li=!0,tc(e)}function mt(){if(!Oi&&Ue!==null){Oi=!0;var e=0,t=I;try{var r=Ue;for(I=1;e<r.length;e++){var n=r[e];do n=n(!0);while(n!==null)}Ue=null,li=!1}catch(o){throw Ue!==null&&(Ue=Ue.slice(e+1)),Ss(Xo,mt),o}finally{I=t,Oi=!1}}return null}var Ut=[],Wt=0,Wn=null,Yn=0,be=[],we=0,Ct=null,We=1,Ye="";function _t(e,t){Ut[Wt++]=Yn,Ut[Wt++]=Wn,Wn=e,Yn=t}function rc(e,t,r){be[we++]=We,be[we++]=Ye,be[we++]=Ct,Ct=e;var n=We;e=Ye;var o=32-Te(n)-1;n&=~(1<<o),r+=1;var a=32-Te(t)+o;if(30<a){var l=o-o%5;a=(n&(1<<l)-1).toString(32),n>>=l,o-=l,We=1<<32-Te(t)+o|r<<o|n,Ye=a+e}else We=1<<a|r<<o|n,Ye=e}function aa(e){e.return!==null&&(_t(e,1),rc(e,1,0))}function la(e){for(;e===Wn;)Wn=Ut[--Wt],Ut[Wt]=null,Yn=Ut[--Wt],Ut[Wt]=null;for(;e===Ct;)Ct=be[--we],be[we]=null,Ye=be[--we],be[we]=null,We=be[--we],be[we]=null}var xe=null,he=null,D=!1,Pe=null;function nc(e,t){var r=ke(5,null,null,0);r.elementType="DELETED",r.stateNode=t,r.return=e,t=e.deletions,t===null?(e.deletions=[r],e.flags|=16):t.push(r)}function hl(e,t){switch(e.tag){case 5:var r=e.type;return t=t.nodeType!==1||r.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,xe=e,he=at(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,xe=e,he=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(r=Ct!==null?{id:We,overflow:Ye}:null,e.memoizedState={dehydrated:t,treeContext:r,retryLane:1073741824},r=ke(18,null,null,0),r.stateNode=t,r.return=e,e.child=r,xe=e,he=null,!0):!1;default:return!1}}function bo(e){return(e.mode&1)!==0&&(e.flags&128)===0}function wo(e){if(D){var t=he;if(t){var r=t;if(!hl(e,t)){if(bo(e))throw Error(w(418));t=at(r.nextSibling);var n=xe;t&&hl(e,t)?nc(n,r):(e.flags=e.flags&-4097|2,D=!1,xe=e)}}else{if(bo(e))throw Error(w(418));e.flags=e.flags&-4097|2,D=!1,xe=e}}}function xl(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;xe=e}function fn(e){if(e!==xe)return!1;if(!D)return xl(e),D=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!xo(e.type,e.memoizedProps)),t&&(t=he)){if(bo(e))throw ic(),Error(w(418));for(;t;)nc(e,t),t=at(t.nextSibling)}if(xl(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(w(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var r=e.data;if(r==="/$"){if(t===0){he=at(e.nextSibling);break e}t--}else r!=="$"&&r!=="$!"&&r!=="$?"||t++}e=e.nextSibling}he=null}}else he=xe?at(e.stateNode.nextSibling):null;return!0}function ic(){for(var e=he;e;)e=at(e.nextSibling)}function er(){he=xe=null,D=!1}function sa(e){Pe===null?Pe=[e]:Pe.push(e)}var Ju=Ke.ReactCurrentBatchConfig;function mr(e,t,r){if(e=r.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(r._owner){if(r=r._owner,r){if(r.tag!==1)throw Error(w(309));var n=r.stateNode}if(!n)throw Error(w(147,e));var o=n,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(l){var s=o.refs;l===null?delete s[a]:s[a]=l},t._stringRef=a,t)}if(typeof e!="string")throw Error(w(284));if(!r._owner)throw Error(w(290,e))}return e}function gn(e,t){throw e=Object.prototype.toString.call(t),Error(w(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function vl(e){var t=e._init;return t(e._payload)}function oc(e){function t(p,u){if(e){var g=p.deletions;g===null?(p.deletions=[u],p.flags|=16):g.push(u)}}function r(p,u){if(!e)return null;for(;u!==null;)t(p,u),u=u.sibling;return null}function n(p,u){for(p=new Map;u!==null;)u.key!==null?p.set(u.key,u):p.set(u.index,u),u=u.sibling;return p}function o(p,u){return p=dt(p,u),p.index=0,p.sibling=null,p}function a(p,u,g){return p.index=g,e?(g=p.alternate,g!==null?(g=g.index,g<u?(p.flags|=2,u):g):(p.flags|=2,u)):(p.flags|=1048576,u)}function l(p){return e&&p.alternate===null&&(p.flags|=2),p}function s(p,u,g,h){return u===null||u.tag!==6?(u=Hi(g,p.mode,h),u.return=p,u):(u=o(u,g),u.return=p,u)}function c(p,u,g,h){var j=g.type;return j===It?v(p,u,g.props.children,h,g.key):u!==null&&(u.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Xe&&vl(j)===u.type)?(h=o(u,g.props),h.ref=mr(p,u,g),h.return=p,h):(h=Ln(g.type,g.key,g.props,null,p.mode,h),h.ref=mr(p,u,g),h.return=p,h)}function d(p,u,g,h){return u===null||u.tag!==4||u.stateNode.containerInfo!==g.containerInfo||u.stateNode.implementation!==g.implementation?(u=$i(g,p.mode,h),u.return=p,u):(u=o(u,g.children||[]),u.return=p,u)}function v(p,u,g,h,j){return u===null||u.tag!==7?(u=Nt(g,p.mode,h,j),u.return=p,u):(u=o(u,g),u.return=p,u)}function x(p,u,g){if(typeof u=="string"&&u!==""||typeof u=="number")return u=Hi(""+u,p.mode,g),u.return=p,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case rn:return g=Ln(u.type,u.key,u.props,null,p.mode,g),g.ref=mr(p,null,u),g.return=p,g;case Rt:return u=$i(u,p.mode,g),u.return=p,u;case Xe:var h=u._init;return x(p,h(u._payload),g)}if(_r(u)||dr(u))return u=Nt(u,p.mode,g,null),u.return=p,u;gn(p,u)}return null}function f(p,u,g,h){var j=u!==null?u.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return j!==null?null:s(p,u,""+g,h);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case rn:return g.key===j?c(p,u,g,h):null;case Rt:return g.key===j?d(p,u,g,h):null;case Xe:return j=g._init,f(p,u,j(g._payload),h)}if(_r(g)||dr(g))return j!==null?null:v(p,u,g,h,null);gn(p,g)}return null}function _(p,u,g,h,j){if(typeof h=="string"&&h!==""||typeof h=="number")return p=p.get(g)||null,s(u,p,""+h,j);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case rn:return p=p.get(h.key===null?g:h.key)||null,c(u,p,h,j);case Rt:return p=p.get(h.key===null?g:h.key)||null,d(u,p,h,j);case Xe:var m=h._init;return _(p,u,g,m(h._payload),j)}if(_r(h)||dr(h))return p=p.get(g)||null,v(u,p,h,j,null);gn(u,h)}return null}function b(p,u,g,h){for(var j=null,m=null,y=u,N=u=0,F=null;y!==null&&N<g.length;N++){y.index>N?(F=y,y=null):F=y.sibling;var M=f(p,y,g[N],h);if(M===null){y===null&&(y=F);break}e&&y&&M.alternate===null&&t(p,y),u=a(M,u,N),m===null?j=M:m.sibling=M,m=M,y=F}if(N===g.length)return r(p,y),D&&_t(p,N),j;if(y===null){for(;N<g.length;N++)y=x(p,g[N],h),y!==null&&(u=a(y,u,N),m===null?j=y:m.sibling=y,m=y);return D&&_t(p,N),j}for(y=n(p,y);N<g.length;N++)F=_(y,p,N,g[N],h),F!==null&&(e&&F.alternate!==null&&y.delete(F.key===null?N:F.key),u=a(F,u,N),m===null?j=F:m.sibling=F,m=F);return e&&y.forEach(function(Ce){return t(p,Ce)}),D&&_t(p,N),j}function k(p,u,g,h){var j=dr(g);if(typeof j!="function")throw Error(w(150));if(g=j.call(g),g==null)throw Error(w(151));for(var m=j=null,y=u,N=u=0,F=null,M=g.next();y!==null&&!M.done;N++,M=g.next()){y.index>N?(F=y,y=null):F=y.sibling;var Ce=f(p,y,M.value,h);if(Ce===null){y===null&&(y=F);break}e&&y&&Ce.alternate===null&&t(p,y),u=a(Ce,u,N),m===null?j=Ce:m.sibling=Ce,m=Ce,y=F}if(M.done)return r(p,y),D&&_t(p,N),j;if(y===null){for(;!M.done;N++,M=g.next())M=x(p,M.value,h),M!==null&&(u=a(M,u,N),m===null?j=M:m.sibling=M,m=M);return D&&_t(p,N),j}for(y=n(p,y);!M.done;N++,M=g.next())M=_(y,p,N,M.value,h),M!==null&&(e&&M.alternate!==null&&y.delete(M.key===null?N:M.key),u=a(M,u,N),m===null?j=M:m.sibling=M,m=M);return e&&y.forEach(function(sr){return t(p,sr)}),D&&_t(p,N),j}function E(p,u,g,h){if(typeof g=="object"&&g!==null&&g.type===It&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case rn:e:{for(var j=g.key,m=u;m!==null;){if(m.key===j){if(j=g.type,j===It){if(m.tag===7){r(p,m.sibling),u=o(m,g.props.children),u.return=p,p=u;break e}}else if(m.elementType===j||typeof j=="object"&&j!==null&&j.$$typeof===Xe&&vl(j)===m.type){r(p,m.sibling),u=o(m,g.props),u.ref=mr(p,m,g),u.return=p,p=u;break e}r(p,m);break}else t(p,m);m=m.sibling}g.type===It?(u=Nt(g.props.children,p.mode,h,g.key),u.return=p,p=u):(h=Ln(g.type,g.key,g.props,null,p.mode,h),h.ref=mr(p,u,g),h.return=p,p=h)}return l(p);case Rt:e:{for(m=g.key;u!==null;){if(u.key===m)if(u.tag===4&&u.stateNode.containerInfo===g.containerInfo&&u.stateNode.implementation===g.implementation){r(p,u.sibling),u=o(u,g.children||[]),u.return=p,p=u;break e}else{r(p,u);break}else t(p,u);u=u.sibling}u=$i(g,p.mode,h),u.return=p,p=u}return l(p);case Xe:return m=g._init,E(p,u,m(g._payload),h)}if(_r(g))return b(p,u,g,h);if(dr(g))return k(p,u,g,h);gn(p,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,u!==null&&u.tag===6?(r(p,u.sibling),u=o(u,g),u.return=p,p=u):(r(p,u),u=Hi(g,p.mode,h),u.return=p,p=u),l(p)):r(p,u)}return E}var tr=oc(!0),ac=oc(!1),Hn=gt(null),$n=null,Yt=null,ca=null;function da(){ca=Yt=$n=null}function ua(e){var t=Hn.current;B(Hn),e._currentValue=t}function ko(e,t,r){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===r)break;e=e.return}}function Gt(e,t){$n=e,ca=Yt=null,e=e.dependencies,e!==null&&e.firstContext!==null&&(e.lanes&t&&(ue=!0),e.firstContext=null)}function Ne(e){var t=e._currentValue;if(ca!==e)if(e={context:e,memoizedValue:t,next:null},Yt===null){if($n===null)throw Error(w(308));Yt=e,$n.dependencies={lanes:0,firstContext:e}}else Yt=Yt.next=e;return t}var wt=null;function pa(e){wt===null?wt=[e]:wt.push(e)}function lc(e,t,r,n){var o=t.interleaved;return o===null?(r.next=r,pa(t)):(r.next=o.next,o.next=r),t.interleaved=r,qe(e,n)}function qe(e,t){e.lanes|=t;var r=e.alternate;for(r!==null&&(r.lanes|=t),r=e,e=e.return;e!==null;)e.childLanes|=t,r=e.alternate,r!==null&&(r.childLanes|=t),r=e,e=e.return;return r.tag===3?r.stateNode:null}var Ze=!1;function fa(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function sc(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function He(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function lt(e,t,r){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,R&2){var o=n.pending;return o===null?t.next=t:(t.next=o.next,o.next=t),n.pending=t,qe(e,r)}return o=n.interleaved,o===null?(t.next=t,pa(n)):(t.next=o.next,o.next=t),n.interleaved=t,qe(e,r)}function jn(e,t,r){if(t=t.updateQueue,t!==null&&(t=t.shared,(r&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,Zo(e,r)}}function _l(e,t){var r=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,r===n)){var o=null,a=null;if(r=r.firstBaseUpdate,r!==null){do{var l={eventTime:r.eventTime,lane:r.lane,tag:r.tag,payload:r.payload,callback:r.callback,next:null};a===null?o=a=l:a=a.next=l,r=r.next}while(r!==null);a===null?o=a=t:a=a.next=t}else o=a=t;r={baseState:n.baseState,firstBaseUpdate:o,lastBaseUpdate:a,shared:n.shared,effects:n.effects},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=t:e.next=t,r.lastBaseUpdate=t}function Vn(e,t,r,n){var o=e.updateQueue;Ze=!1;var a=o.firstBaseUpdate,l=o.lastBaseUpdate,s=o.shared.pending;if(s!==null){o.shared.pending=null;var c=s,d=c.next;c.next=null,l===null?a=d:l.next=d,l=c;var v=e.alternate;v!==null&&(v=v.updateQueue,s=v.lastBaseUpdate,s!==l&&(s===null?v.firstBaseUpdate=d:s.next=d,v.lastBaseUpdate=c))}if(a!==null){var x=o.baseState;l=0,v=d=c=null,s=a;do{var f=s.lane,_=s.eventTime;if((n&f)===f){v!==null&&(v=v.next={eventTime:_,lane:0,tag:s.tag,payload:s.payload,callback:s.callback,next:null});e:{var b=e,k=s;switch(f=t,_=r,k.tag){case 1:if(b=k.payload,typeof b=="function"){x=b.call(_,x,f);break e}x=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=k.payload,f=typeof b=="function"?b.call(_,x,f):b,f==null)break e;x=Y({},x,f);break e;case 2:Ze=!0}}s.callback!==null&&s.lane!==0&&(e.flags|=64,f=o.effects,f===null?o.effects=[s]:f.push(s))}else _={eventTime:_,lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},v===null?(d=v=_,c=x):v=v.next=_,l|=f;if(s=s.next,s===null){if(s=o.shared.pending,s===null)break;f=s,s=f.next,f.next=null,o.lastBaseUpdate=f,o.shared.pending=null}}while(!0);if(v===null&&(c=x),o.baseState=c,o.firstBaseUpdate=d,o.lastBaseUpdate=v,t=o.shared.interleaved,t!==null){o=t;do l|=o.lane,o=o.next;while(o!==t)}else a===null&&(o.shared.lanes=0);Et|=l,e.lanes=l,e.memoizedState=x}}function yl(e,t,r){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],o=n.callback;if(o!==null){if(n.callback=null,n=r,typeof o!="function")throw Error(w(191,o));o.call(n)}}}var Zr={},Be=gt(Zr),Wr=gt(Zr),Yr=gt(Zr);function kt(e){if(e===Zr)throw Error(w(174));return e}function ga(e,t){switch(O(Yr,t),O(Wr,e),O(Be,Zr),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:ro(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=ro(t,e)}B(Be),O(Be,t)}function rr(){B(Be),B(Wr),B(Yr)}function cc(e){kt(Yr.current);var t=kt(Be.current),r=ro(t,e.type);t!==r&&(O(Wr,e),O(Be,r))}function ma(e){Wr.current===e&&(B(Be),B(Wr))}var U=gt(0);function qn(e){for(var t=e;t!==null;){if(t.tag===13){var r=t.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||r.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Ai=[];function ha(){for(var e=0;e<Ai.length;e++)Ai[e]._workInProgressVersionPrimary=null;Ai.length=0}var Nn=Ke.ReactCurrentDispatcher,Bi=Ke.ReactCurrentBatchConfig,zt=0,W=null,Q=null,X=null,Qn=!1,Cr=!1,Hr=0,ep=0;function re(){throw Error(w(321))}function xa(e,t){if(t===null)return!1;for(var r=0;r<t.length&&r<e.length;r++)if(!Re(e[r],t[r]))return!1;return!0}function va(e,t,r,n,o,a){if(zt=a,W=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,Nn.current=e===null||e.memoizedState===null?ip:op,e=r(n,o),Cr){a=0;do{if(Cr=!1,Hr=0,25<=a)throw Error(w(301));a+=1,X=Q=null,t.updateQueue=null,Nn.current=ap,e=r(n,o)}while(Cr)}if(Nn.current=Kn,t=Q!==null&&Q.next!==null,zt=0,X=Q=W=null,Qn=!1,t)throw Error(w(300));return e}function _a(){var e=Hr!==0;return Hr=0,e}function Fe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return X===null?W.memoizedState=X=e:X=X.next=e,X}function Se(){if(Q===null){var e=W.alternate;e=e!==null?e.memoizedState:null}else e=Q.next;var t=X===null?W.memoizedState:X.next;if(t!==null)X=t,Q=e;else{if(e===null)throw Error(w(310));Q=e,e={memoizedState:Q.memoizedState,baseState:Q.baseState,baseQueue:Q.baseQueue,queue:Q.queue,next:null},X===null?W.memoizedState=X=e:X=X.next=e}return X}function $r(e,t){return typeof t=="function"?t(e):t}function Di(e){var t=Se(),r=t.queue;if(r===null)throw Error(w(311));r.lastRenderedReducer=e;var n=Q,o=n.baseQueue,a=r.pending;if(a!==null){if(o!==null){var l=o.next;o.next=a.next,a.next=l}n.baseQueue=o=a,r.pending=null}if(o!==null){a=o.next,n=n.baseState;var s=l=null,c=null,d=a;do{var v=d.lane;if((zt&v)===v)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),n=d.hasEagerState?d.eagerState:e(n,d.action);else{var x={lane:v,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(s=c=x,l=n):c=c.next=x,W.lanes|=v,Et|=v}d=d.next}while(d!==null&&d!==a);c===null?l=n:c.next=s,Re(n,t.memoizedState)||(ue=!0),t.memoizedState=n,t.baseState=l,t.baseQueue=c,r.lastRenderedState=n}if(e=r.interleaved,e!==null){o=e;do a=o.lane,W.lanes|=a,Et|=a,o=o.next;while(o!==e)}else o===null&&(r.lanes=0);return[t.memoizedState,r.dispatch]}function Ui(e){var t=Se(),r=t.queue;if(r===null)throw Error(w(311));r.lastRenderedReducer=e;var n=r.dispatch,o=r.pending,a=t.memoizedState;if(o!==null){r.pending=null;var l=o=o.next;do a=e(a,l.action),l=l.next;while(l!==o);Re(a,t.memoizedState)||(ue=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),r.lastRenderedState=a}return[a,n]}function dc(){}function uc(e,t){var r=W,n=Se(),o=t(),a=!Re(n.memoizedState,o);if(a&&(n.memoizedState=o,ue=!0),n=n.queue,ya(gc.bind(null,r,n,e),[e]),n.getSnapshot!==t||a||X!==null&&X.memoizedState.tag&1){if(r.flags|=2048,Vr(9,fc.bind(null,r,n,o,t),void 0,null),Z===null)throw Error(w(349));zt&30||pc(r,t,o)}return o}function pc(e,t,r){e.flags|=16384,e={getSnapshot:t,value:r},t=W.updateQueue,t===null?(t={lastEffect:null,stores:null},W.updateQueue=t,t.stores=[e]):(r=t.stores,r===null?t.stores=[e]:r.push(e))}function fc(e,t,r,n){t.value=r,t.getSnapshot=n,mc(t)&&hc(e)}function gc(e,t,r){return r(function(){mc(t)&&hc(e)})}function mc(e){var t=e.getSnapshot;e=e.value;try{var r=t();return!Re(e,r)}catch{return!0}}function hc(e){var t=qe(e,1);t!==null&&Me(t,e,1,-1)}function bl(e){var t=Fe();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:$r,lastRenderedState:e},t.queue=e,e=e.dispatch=np.bind(null,W,e),[t.memoizedState,e]}function Vr(e,t,r,n){return e={tag:e,create:t,destroy:r,deps:n,next:null},t=W.updateQueue,t===null?(t={lastEffect:null,stores:null},W.updateQueue=t,t.lastEffect=e.next=e):(r=t.lastEffect,r===null?t.lastEffect=e.next=e:(n=r.next,r.next=e,e.next=n,t.lastEffect=e)),e}function xc(){return Se().memoizedState}function Sn(e,t,r,n){var o=Fe();W.flags|=e,o.memoizedState=Vr(1|t,r,void 0,n===void 0?null:n)}function si(e,t,r,n){var o=Se();n=n===void 0?null:n;var a=void 0;if(Q!==null){var l=Q.memoizedState;if(a=l.destroy,n!==null&&xa(n,l.deps)){o.memoizedState=Vr(t,r,a,n);return}}W.flags|=e,o.memoizedState=Vr(1|t,r,a,n)}function wl(e,t){return Sn(8390656,8,e,t)}function ya(e,t){return si(2048,8,e,t)}function vc(e,t){return si(4,2,e,t)}function _c(e,t){return si(4,4,e,t)}function yc(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function bc(e,t,r){return r=r!=null?r.concat([e]):null,si(4,4,yc.bind(null,t,e),r)}function ba(){}function wc(e,t){var r=Se();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&xa(t,n[1])?n[0]:(r.memoizedState=[e,t],e)}function kc(e,t){var r=Se();t=t===void 0?null:t;var n=r.memoizedState;return n!==null&&t!==null&&xa(t,n[1])?n[0]:(e=e(),r.memoizedState=[e,t],e)}function jc(e,t,r){return zt&21?(Re(r,t)||(r=Es(),W.lanes|=r,Et|=r,e.baseState=!0),t):(e.baseState&&(e.baseState=!1,ue=!0),e.memoizedState=r)}function tp(e,t){var r=I;I=r!==0&&4>r?r:4,e(!0);var n=Bi.transition;Bi.transition={};try{e(!1),t()}finally{I=r,Bi.transition=n}}function Nc(){return Se().memoizedState}function rp(e,t,r){var n=ct(e);if(r={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null},Sc(e))Cc(t,r);else if(r=lc(e,t,r,n),r!==null){var o=le();Me(r,e,n,o),zc(r,t,n)}}function np(e,t,r){var n=ct(e),o={lane:n,action:r,hasEagerState:!1,eagerState:null,next:null};if(Sc(e))Cc(t,o);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var l=t.lastRenderedState,s=a(l,r);if(o.hasEagerState=!0,o.eagerState=s,Re(s,l)){var c=t.interleaved;c===null?(o.next=o,pa(t)):(o.next=c.next,c.next=o),t.interleaved=o;return}}catch{}finally{}r=lc(e,t,o,n),r!==null&&(o=le(),Me(r,e,n,o),zc(r,t,n))}}function Sc(e){var t=e.alternate;return e===W||t!==null&&t===W}function Cc(e,t){Cr=Qn=!0;var r=e.pending;r===null?t.next=t:(t.next=r.next,r.next=t),e.pending=t}function zc(e,t,r){if(r&4194240){var n=t.lanes;n&=e.pendingLanes,r|=n,t.lanes=r,Zo(e,r)}}var Kn={readContext:Ne,useCallback:re,useContext:re,useEffect:re,useImperativeHandle:re,useInsertionEffect:re,useLayoutEffect:re,useMemo:re,useReducer:re,useRef:re,useState:re,useDebugValue:re,useDeferredValue:re,useTransition:re,useMutableSource:re,useSyncExternalStore:re,useId:re,unstable_isNewReconciler:!1},ip={readContext:Ne,useCallback:function(e,t){return Fe().memoizedState=[e,t===void 0?null:t],e},useContext:Ne,useEffect:wl,useImperativeHandle:function(e,t,r){return r=r!=null?r.concat([e]):null,Sn(4194308,4,yc.bind(null,t,e),r)},useLayoutEffect:function(e,t){return Sn(4194308,4,e,t)},useInsertionEffect:function(e,t){return Sn(4,2,e,t)},useMemo:function(e,t){var r=Fe();return t=t===void 0?null:t,e=e(),r.memoizedState=[e,t],e},useReducer:function(e,t,r){var n=Fe();return t=r!==void 0?r(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=rp.bind(null,W,e),[n.memoizedState,e]},useRef:function(e){var t=Fe();return e={current:e},t.memoizedState=e},useState:bl,useDebugValue:ba,useDeferredValue:function(e){return Fe().memoizedState=e},useTransition:function(){var e=bl(!1),t=e[0];return e=tp.bind(null,e[1]),Fe().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,r){var n=W,o=Fe();if(D){if(r===void 0)throw Error(w(407));r=r()}else{if(r=t(),Z===null)throw Error(w(349));zt&30||pc(n,t,r)}o.memoizedState=r;var a={value:r,getSnapshot:t};return o.queue=a,wl(gc.bind(null,n,a,e),[e]),n.flags|=2048,Vr(9,fc.bind(null,n,a,r,t),void 0,null),r},useId:function(){var e=Fe(),t=Z.identifierPrefix;if(D){var r=Ye,n=We;r=(n&~(1<<32-Te(n)-1)).toString(32)+r,t=":"+t+"R"+r,r=Hr++,0<r&&(t+="H"+r.toString(32)),t+=":"}else r=ep++,t=":"+t+"r"+r.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},op={readContext:Ne,useCallback:wc,useContext:Ne,useEffect:ya,useImperativeHandle:bc,useInsertionEffect:vc,useLayoutEffect:_c,useMemo:kc,useReducer:Di,useRef:xc,useState:function(){return Di($r)},useDebugValue:ba,useDeferredValue:function(e){var t=Se();return jc(t,Q.memoizedState,e)},useTransition:function(){var e=Di($r)[0],t=Se().memoizedState;return[e,t]},useMutableSource:dc,useSyncExternalStore:uc,useId:Nc,unstable_isNewReconciler:!1},ap={readContext:Ne,useCallback:wc,useContext:Ne,useEffect:ya,useImperativeHandle:bc,useInsertionEffect:vc,useLayoutEffect:_c,useMemo:kc,useReducer:Ui,useRef:xc,useState:function(){return Ui($r)},useDebugValue:ba,useDeferredValue:function(e){var t=Se();return Q===null?t.memoizedState=e:jc(t,Q.memoizedState,e)},useTransition:function(){var e=Ui($r)[0],t=Se().memoizedState;return[e,t]},useMutableSource:dc,useSyncExternalStore:uc,useId:Nc,unstable_isNewReconciler:!1};function Ee(e,t){if(e&&e.defaultProps){t=Y({},t),e=e.defaultProps;for(var r in e)t[r]===void 0&&(t[r]=e[r]);return t}return t}function jo(e,t,r,n){t=e.memoizedState,r=r(n,t),r=r==null?t:Y({},t,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var ci={isMounted:function(e){return(e=e._reactInternals)?Tt(e)===e:!1},enqueueSetState:function(e,t,r){e=e._reactInternals;var n=le(),o=ct(e),a=He(n,o);a.payload=t,r!=null&&(a.callback=r),t=lt(e,a,o),t!==null&&(Me(t,e,o,n),jn(t,e,o))},enqueueReplaceState:function(e,t,r){e=e._reactInternals;var n=le(),o=ct(e),a=He(n,o);a.tag=1,a.payload=t,r!=null&&(a.callback=r),t=lt(e,a,o),t!==null&&(Me(t,e,o,n),jn(t,e,o))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var r=le(),n=ct(e),o=He(r,n);o.tag=2,t!=null&&(o.callback=t),t=lt(e,o,n),t!==null&&(Me(t,e,n,r),jn(t,e,n))}};function kl(e,t,r,n,o,a,l){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,a,l):t.prototype&&t.prototype.isPureReactComponent?!Ar(r,n)||!Ar(o,a):!0}function Ec(e,t,r){var n=!1,o=pt,a=t.contextType;return typeof a=="object"&&a!==null?a=Ne(a):(o=fe(t)?St:oe.current,n=t.contextTypes,a=(n=n!=null)?Jt(e,o):pt),t=new t(r,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=ci,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=o,e.__reactInternalMemoizedMaskedChildContext=a),t}function jl(e,t,r,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(r,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(r,n),t.state!==e&&ci.enqueueReplaceState(t,t.state,null)}function No(e,t,r,n){var o=e.stateNode;o.props=r,o.state=e.memoizedState,o.refs={},fa(e);var a=t.contextType;typeof a=="object"&&a!==null?o.context=Ne(a):(a=fe(t)?St:oe.current,o.context=Jt(e,a)),o.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(jo(e,t,a,r),o.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(t=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),t!==o.state&&ci.enqueueReplaceState(o,o.state,null),Vn(e,r,o,n),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308)}function nr(e,t){try{var r="",n=t;do r+=Rd(n),n=n.return;while(n);var o=r}catch(a){o=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:o,digest:null}}function Wi(e,t,r){return{value:e,source:null,stack:r??null,digest:t??null}}function So(e,t){try{console.error(t.value)}catch(r){setTimeout(function(){throw r})}}var lp=typeof WeakMap=="function"?WeakMap:Map;function Lc(e,t,r){r=He(-1,r),r.tag=3,r.payload={element:null};var n=t.value;return r.callback=function(){Xn||(Xn=!0,Fo=n),So(e,t)},r}function Pc(e,t,r){r=He(-1,r),r.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var o=t.value;r.payload=function(){return n(o)},r.callback=function(){So(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(r.callback=function(){So(e,t),typeof n!="function"&&(st===null?st=new Set([this]):st.add(this));var l=t.stack;this.componentDidCatch(t.value,{componentStack:l!==null?l:""})}),r}function Nl(e,t,r){var n=e.pingCache;if(n===null){n=e.pingCache=new lp;var o=new Set;n.set(t,o)}else o=n.get(t),o===void 0&&(o=new Set,n.set(t,o));o.has(r)||(o.add(r),e=bp.bind(null,e,t,r),t.then(e,e))}function Sl(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function Cl(e,t,r,n,o){return e.mode&1?(e.flags|=65536,e.lanes=o,e):(e===t?e.flags|=65536:(e.flags|=128,r.flags|=131072,r.flags&=-52805,r.tag===1&&(r.alternate===null?r.tag=17:(t=He(-1,1),t.tag=2,lt(r,t,1))),r.lanes|=1),e)}var sp=Ke.ReactCurrentOwner,ue=!1;function ae(e,t,r,n){t.child=e===null?ac(t,null,r,n):tr(t,e.child,r,n)}function zl(e,t,r,n,o){r=r.render;var a=t.ref;return Gt(t,o),n=va(e,t,r,n,a,o),r=_a(),e!==null&&!ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Qe(e,t,o)):(D&&r&&aa(t),t.flags|=1,ae(e,t,n,o),t.child)}function El(e,t,r,n,o){if(e===null){var a=r.type;return typeof a=="function"&&!Ea(a)&&a.defaultProps===void 0&&r.compare===null&&r.defaultProps===void 0?(t.tag=15,t.type=a,Tc(e,t,a,n,o)):(e=Ln(r.type,null,n,t,t.mode,o),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!(e.lanes&o)){var l=a.memoizedProps;if(r=r.compare,r=r!==null?r:Ar,r(l,n)&&e.ref===t.ref)return Qe(e,t,o)}return t.flags|=1,e=dt(a,n),e.ref=t.ref,e.return=t,t.child=e}function Tc(e,t,r,n,o){if(e!==null){var a=e.memoizedProps;if(Ar(a,n)&&e.ref===t.ref)if(ue=!1,t.pendingProps=n=a,(e.lanes&o)!==0)e.flags&131072&&(ue=!0);else return t.lanes=e.lanes,Qe(e,t,o)}return Co(e,t,r,n,o)}function Mc(e,t,r){var n=t.pendingProps,o=n.children,a=e!==null?e.memoizedState:null;if(n.mode==="hidden")if(!(t.mode&1))t.memoizedState={baseLanes:0,cachePool:null,transitions:null},O($t,me),me|=r;else{if(!(r&1073741824))return e=a!==null?a.baseLanes|r:r,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,O($t,me),me|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:r,O($t,me),me|=n}else a!==null?(n=a.baseLanes|r,t.memoizedState=null):n=r,O($t,me),me|=n;return ae(e,t,o,r),t.child}function Rc(e,t){var r=t.ref;(e===null&&r!==null||e!==null&&e.ref!==r)&&(t.flags|=512,t.flags|=2097152)}function Co(e,t,r,n,o){var a=fe(r)?St:oe.current;return a=Jt(t,a),Gt(t,o),r=va(e,t,r,n,a,o),n=_a(),e!==null&&!ue?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~o,Qe(e,t,o)):(D&&n&&aa(t),t.flags|=1,ae(e,t,r,o),t.child)}function Ll(e,t,r,n,o){if(fe(r)){var a=!0;Un(t)}else a=!1;if(Gt(t,o),t.stateNode===null)Cn(e,t),Ec(t,r,n),No(t,r,n,o),n=!0;else if(e===null){var l=t.stateNode,s=t.memoizedProps;l.props=s;var c=l.context,d=r.contextType;typeof d=="object"&&d!==null?d=Ne(d):(d=fe(r)?St:oe.current,d=Jt(t,d));var v=r.getDerivedStateFromProps,x=typeof v=="function"||typeof l.getSnapshotBeforeUpdate=="function";x||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==n||c!==d)&&jl(t,l,n,d),Ze=!1;var f=t.memoizedState;l.state=f,Vn(t,n,l,o),c=t.memoizedState,s!==n||f!==c||pe.current||Ze?(typeof v=="function"&&(jo(t,r,v,n),c=t.memoizedState),(s=Ze||kl(t,r,s,n,f,c,d))?(x||typeof l.UNSAFE_componentWillMount!="function"&&typeof l.componentWillMount!="function"||(typeof l.componentWillMount=="function"&&l.componentWillMount(),typeof l.UNSAFE_componentWillMount=="function"&&l.UNSAFE_componentWillMount()),typeof l.componentDidMount=="function"&&(t.flags|=4194308)):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=c),l.props=n,l.state=c,l.context=d,n=s):(typeof l.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{l=t.stateNode,sc(e,t),s=t.memoizedProps,d=t.type===t.elementType?s:Ee(t.type,s),l.props=d,x=t.pendingProps,f=l.context,c=r.contextType,typeof c=="object"&&c!==null?c=Ne(c):(c=fe(r)?St:oe.current,c=Jt(t,c));var _=r.getDerivedStateFromProps;(v=typeof _=="function"||typeof l.getSnapshotBeforeUpdate=="function")||typeof l.UNSAFE_componentWillReceiveProps!="function"&&typeof l.componentWillReceiveProps!="function"||(s!==x||f!==c)&&jl(t,l,n,c),Ze=!1,f=t.memoizedState,l.state=f,Vn(t,n,l,o);var b=t.memoizedState;s!==x||f!==b||pe.current||Ze?(typeof _=="function"&&(jo(t,r,_,n),b=t.memoizedState),(d=Ze||kl(t,r,d,n,f,b,c)||!1)?(v||typeof l.UNSAFE_componentWillUpdate!="function"&&typeof l.componentWillUpdate!="function"||(typeof l.componentWillUpdate=="function"&&l.componentWillUpdate(n,b,c),typeof l.UNSAFE_componentWillUpdate=="function"&&l.UNSAFE_componentWillUpdate(n,b,c)),typeof l.componentDidUpdate=="function"&&(t.flags|=4),typeof l.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=b),l.props=n,l.state=b,l.context=c,n=d):(typeof l.componentDidUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof l.getSnapshotBeforeUpdate!="function"||s===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),n=!1)}return zo(e,t,r,n,a,o)}function zo(e,t,r,n,o,a){Rc(e,t);var l=(t.flags&128)!==0;if(!n&&!l)return o&&ml(t,r,!1),Qe(e,t,a);n=t.stateNode,sp.current=t;var s=l&&typeof r.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&l?(t.child=tr(t,e.child,null,a),t.child=tr(t,null,s,a)):ae(e,t,s,a),t.memoizedState=n.state,o&&ml(t,r,!0),t.child}function Ic(e){var t=e.stateNode;t.pendingContext?gl(e,t.pendingContext,t.pendingContext!==t.context):t.context&&gl(e,t.context,!1),ga(e,t.containerInfo)}function Pl(e,t,r,n,o){return er(),sa(o),t.flags|=256,ae(e,t,r,n),t.child}var Eo={dehydrated:null,treeContext:null,retryLane:0};function Lo(e){return{baseLanes:e,cachePool:null,transitions:null}}function Fc(e,t,r){var n=t.pendingProps,o=U.current,a=!1,l=(t.flags&128)!==0,s;if((s=l)||(s=e!==null&&e.memoizedState===null?!1:(o&2)!==0),s?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(o|=1),O(U,o&1),e===null)return wo(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?(t.mode&1?e.data==="$!"?t.lanes=8:t.lanes=1073741824:t.lanes=1,null):(l=n.children,e=n.fallback,a?(n=t.mode,a=t.child,l={mode:"hidden",children:l},!(n&1)&&a!==null?(a.childLanes=0,a.pendingProps=l):a=pi(l,n,0,null),e=Nt(e,n,r,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=Lo(r),t.memoizedState=Eo,e):wa(t,l));if(o=e.memoizedState,o!==null&&(s=o.dehydrated,s!==null))return cp(e,t,l,n,s,o,r);if(a){a=n.fallback,l=t.mode,o=e.child,s=o.sibling;var c={mode:"hidden",children:n.children};return!(l&1)&&t.child!==o?(n=t.child,n.childLanes=0,n.pendingProps=c,t.deletions=null):(n=dt(o,c),n.subtreeFlags=o.subtreeFlags&14680064),s!==null?a=dt(s,a):(a=Nt(a,l,r,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,n=a,a=t.child,l=e.child.memoizedState,l=l===null?Lo(r):{baseLanes:l.baseLanes|r,cachePool:null,transitions:l.transitions},a.memoizedState=l,a.childLanes=e.childLanes&~r,t.memoizedState=Eo,n}return a=e.child,e=a.sibling,n=dt(a,{mode:"visible",children:n.children}),!(t.mode&1)&&(n.lanes=r),n.return=t,n.sibling=null,e!==null&&(r=t.deletions,r===null?(t.deletions=[e],t.flags|=16):r.push(e)),t.child=n,t.memoizedState=null,n}function wa(e,t){return t=pi({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function mn(e,t,r,n){return n!==null&&sa(n),tr(t,e.child,null,r),e=wa(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function cp(e,t,r,n,o,a,l){if(r)return t.flags&256?(t.flags&=-257,n=Wi(Error(w(422))),mn(e,t,l,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=n.fallback,o=t.mode,n=pi({mode:"visible",children:n.children},o,0,null),a=Nt(a,o,l,null),a.flags|=2,n.return=t,a.return=t,n.sibling=a,t.child=n,t.mode&1&&tr(t,e.child,null,l),t.child.memoizedState=Lo(l),t.memoizedState=Eo,a);if(!(t.mode&1))return mn(e,t,l,null);if(o.data==="$!"){if(n=o.nextSibling&&o.nextSibling.dataset,n)var s=n.dgst;return n=s,a=Error(w(419)),n=Wi(a,n,void 0),mn(e,t,l,n)}if(s=(l&e.childLanes)!==0,ue||s){if(n=Z,n!==null){switch(l&-l){case 4:o=2;break;case 16:o=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:o=32;break;case 536870912:o=268435456;break;default:o=0}o=o&(n.suspendedLanes|l)?0:o,o!==0&&o!==a.retryLane&&(a.retryLane=o,qe(e,o),Me(n,e,o,-1))}return za(),n=Wi(Error(w(421))),mn(e,t,l,n)}return o.data==="$?"?(t.flags|=128,t.child=e.child,t=wp.bind(null,e),o._reactRetry=t,null):(e=a.treeContext,he=at(o.nextSibling),xe=t,D=!0,Pe=null,e!==null&&(be[we++]=We,be[we++]=Ye,be[we++]=Ct,We=e.id,Ye=e.overflow,Ct=t),t=wa(t,n.children),t.flags|=4096,t)}function Tl(e,t,r){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),ko(e.return,t,r)}function Yi(e,t,r,n,o){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:r,tailMode:o}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=r,a.tailMode=o)}function Oc(e,t,r){var n=t.pendingProps,o=n.revealOrder,a=n.tail;if(ae(e,t,n.children,r),n=U.current,n&2)n=n&1|2,t.flags|=128;else{if(e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tl(e,r,t);else if(e.tag===19)Tl(e,r,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(O(U,n),!(t.mode&1))t.memoizedState=null;else switch(o){case"forwards":for(r=t.child,o=null;r!==null;)e=r.alternate,e!==null&&qn(e)===null&&(o=r),r=r.sibling;r=o,r===null?(o=t.child,t.child=null):(o=r.sibling,r.sibling=null),Yi(t,!1,o,r,a);break;case"backwards":for(r=null,o=t.child,t.child=null;o!==null;){if(e=o.alternate,e!==null&&qn(e)===null){t.child=o;break}e=o.sibling,o.sibling=r,r=o,o=e}Yi(t,!0,r,null,a);break;case"together":Yi(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function Cn(e,t){!(t.mode&1)&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function Qe(e,t,r){if(e!==null&&(t.dependencies=e.dependencies),Et|=t.lanes,!(r&t.childLanes))return null;if(e!==null&&t.child!==e.child)throw Error(w(153));if(t.child!==null){for(e=t.child,r=dt(e,e.pendingProps),t.child=r,r.return=t;e.sibling!==null;)e=e.sibling,r=r.sibling=dt(e,e.pendingProps),r.return=t;r.sibling=null}return t.child}function dp(e,t,r){switch(t.tag){case 3:Ic(t),er();break;case 5:cc(t);break;case 1:fe(t.type)&&Un(t);break;case 4:ga(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,o=t.memoizedProps.value;O(Hn,n._currentValue),n._currentValue=o;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(O(U,U.current&1),t.flags|=128,null):r&t.child.childLanes?Fc(e,t,r):(O(U,U.current&1),e=Qe(e,t,r),e!==null?e.sibling:null);O(U,U.current&1);break;case 19:if(n=(r&t.childLanes)!==0,e.flags&128){if(n)return Oc(e,t,r);t.flags|=128}if(o=t.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),O(U,U.current),n)break;return null;case 22:case 23:return t.lanes=0,Mc(e,t,r)}return Qe(e,t,r)}var Ac,Po,Bc,Dc;Ac=function(e,t){for(var r=t.child;r!==null;){if(r.tag===5||r.tag===6)e.appendChild(r.stateNode);else if(r.tag!==4&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===t)break;for(;r.sibling===null;){if(r.return===null||r.return===t)return;r=r.return}r.sibling.return=r.return,r=r.sibling}};Po=function(){};Bc=function(e,t,r,n){var o=e.memoizedProps;if(o!==n){e=t.stateNode,kt(Be.current);var a=null;switch(r){case"input":o=Zi(e,o),n=Zi(e,n),a=[];break;case"select":o=Y({},o,{value:void 0}),n=Y({},n,{value:void 0}),a=[];break;case"textarea":o=to(e,o),n=to(e,n),a=[];break;default:typeof o.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=Bn)}no(r,n);var l;r=null;for(d in o)if(!n.hasOwnProperty(d)&&o.hasOwnProperty(d)&&o[d]!=null)if(d==="style"){var s=o[d];for(l in s)s.hasOwnProperty(l)&&(r||(r={}),r[l]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Pr.hasOwnProperty(d)?a||(a=[]):(a=a||[]).push(d,null));for(d in n){var c=n[d];if(s=o!=null?o[d]:void 0,n.hasOwnProperty(d)&&c!==s&&(c!=null||s!=null))if(d==="style")if(s){for(l in s)!s.hasOwnProperty(l)||c&&c.hasOwnProperty(l)||(r||(r={}),r[l]="");for(l in c)c.hasOwnProperty(l)&&s[l]!==c[l]&&(r||(r={}),r[l]=c[l])}else r||(a||(a=[]),a.push(d,r)),r=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,s=s?s.__html:void 0,c!=null&&s!==c&&(a=a||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(a=a||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Pr.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&A("scroll",e),a||s===c||(a=[])):(a=a||[]).push(d,c))}r&&(a=a||[]).push("style",r);var d=a;(t.updateQueue=d)&&(t.flags|=4)}};Dc=function(e,t,r,n){r!==n&&(t.flags|=4)};function hr(e,t){if(!D)switch(e.tailMode){case"hidden":t=e.tail;for(var r=null;t!==null;)t.alternate!==null&&(r=t),t=t.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var n=null;r!==null;)r.alternate!==null&&(n=r),r=r.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function ne(e){var t=e.alternate!==null&&e.alternate.child===e.child,r=0,n=0;if(t)for(var o=e.child;o!==null;)r|=o.lanes|o.childLanes,n|=o.subtreeFlags&14680064,n|=o.flags&14680064,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)r|=o.lanes|o.childLanes,n|=o.subtreeFlags,n|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=n,e.childLanes=r,t}function up(e,t,r){var n=t.pendingProps;switch(la(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ne(t),null;case 1:return fe(t.type)&&Dn(),ne(t),null;case 3:return n=t.stateNode,rr(),B(pe),B(oe),ha(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fn(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Pe!==null&&(Bo(Pe),Pe=null))),Po(e,t),ne(t),null;case 5:ma(t);var o=kt(Yr.current);if(r=t.type,e!==null&&t.stateNode!=null)Bc(e,t,r,n,o),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(w(166));return ne(t),null}if(e=kt(Be.current),fn(t)){n=t.stateNode,r=t.type;var a=t.memoizedProps;switch(n[Oe]=t,n[Ur]=a,e=(t.mode&1)!==0,r){case"dialog":A("cancel",n),A("close",n);break;case"iframe":case"object":case"embed":A("load",n);break;case"video":case"audio":for(o=0;o<br.length;o++)A(br[o],n);break;case"source":A("error",n);break;case"img":case"image":case"link":A("error",n),A("load",n);break;case"details":A("toggle",n);break;case"input":Ua(n,a),A("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},A("invalid",n);break;case"textarea":Ya(n,a),A("invalid",n)}no(r,a),o=null;for(var l in a)if(a.hasOwnProperty(l)){var s=a[l];l==="children"?typeof s=="string"?n.textContent!==s&&(a.suppressHydrationWarning!==!0&&pn(n.textContent,s,e),o=["children",s]):typeof s=="number"&&n.textContent!==""+s&&(a.suppressHydrationWarning!==!0&&pn(n.textContent,s,e),o=["children",""+s]):Pr.hasOwnProperty(l)&&s!=null&&l==="onScroll"&&A("scroll",n)}switch(r){case"input":nn(n),Wa(n,a,!0);break;case"textarea":nn(n),Ha(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=Bn)}n=o,t.updateQueue=n,n!==null&&(t.flags|=4)}else{l=o.nodeType===9?o:o.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=gs(r)),e==="http://www.w3.org/1999/xhtml"?r==="script"?(e=l.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=l.createElement(r,{is:n.is}):(e=l.createElement(r),r==="select"&&(l=e,n.multiple?l.multiple=!0:n.size&&(l.size=n.size))):e=l.createElementNS(e,r),e[Oe]=t,e[Ur]=n,Ac(e,t,!1,!1),t.stateNode=e;e:{switch(l=io(r,n),r){case"dialog":A("cancel",e),A("close",e),o=n;break;case"iframe":case"object":case"embed":A("load",e),o=n;break;case"video":case"audio":for(o=0;o<br.length;o++)A(br[o],e);o=n;break;case"source":A("error",e),o=n;break;case"img":case"image":case"link":A("error",e),A("load",e),o=n;break;case"details":A("toggle",e),o=n;break;case"input":Ua(e,n),o=Zi(e,n),A("invalid",e);break;case"option":o=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},o=Y({},n,{value:void 0}),A("invalid",e);break;case"textarea":Ya(e,n),o=to(e,n),A("invalid",e);break;default:o=n}no(r,o),s=o;for(a in s)if(s.hasOwnProperty(a)){var c=s[a];a==="style"?xs(e,c):a==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&ms(e,c)):a==="children"?typeof c=="string"?(r!=="textarea"||c!=="")&&Tr(e,c):typeof c=="number"&&Tr(e,""+c):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(Pr.hasOwnProperty(a)?c!=null&&a==="onScroll"&&A("scroll",e):c!=null&&Vo(e,a,c,l))}switch(r){case"input":nn(e),Wa(e,n,!1);break;case"textarea":nn(e),Ha(e);break;case"option":n.value!=null&&e.setAttribute("value",""+ut(n.value));break;case"select":e.multiple=!!n.multiple,a=n.value,a!=null?Vt(e,!!n.multiple,a,!1):n.defaultValue!=null&&Vt(e,!!n.multiple,n.defaultValue,!0);break;default:typeof o.onClick=="function"&&(e.onclick=Bn)}switch(r){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return ne(t),null;case 6:if(e&&t.stateNode!=null)Dc(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(w(166));if(r=kt(Yr.current),kt(Be.current),fn(t)){if(n=t.stateNode,r=t.memoizedProps,n[Oe]=t,(a=n.nodeValue!==r)&&(e=xe,e!==null))switch(e.tag){case 3:pn(n.nodeValue,r,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&pn(n.nodeValue,r,(e.mode&1)!==0)}a&&(t.flags|=4)}else n=(r.nodeType===9?r:r.ownerDocument).createTextNode(n),n[Oe]=t,t.stateNode=n}return ne(t),null;case 13:if(B(U),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(D&&he!==null&&t.mode&1&&!(t.flags&128))ic(),er(),t.flags|=98560,a=!1;else if(a=fn(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(w(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(w(317));a[Oe]=t}else er(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;ne(t),a=!1}else Pe!==null&&(Bo(Pe),Pe=null),a=!0;if(!a)return t.flags&65536?t:null}return t.flags&128?(t.lanes=r,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,t.mode&1&&(e===null||U.current&1?K===0&&(K=3):za())),t.updateQueue!==null&&(t.flags|=4),ne(t),null);case 4:return rr(),Po(e,t),e===null&&Br(t.stateNode.containerInfo),ne(t),null;case 10:return ua(t.type._context),ne(t),null;case 17:return fe(t.type)&&Dn(),ne(t),null;case 19:if(B(U),a=t.memoizedState,a===null)return ne(t),null;if(n=(t.flags&128)!==0,l=a.rendering,l===null)if(n)hr(a,!1);else{if(K!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(l=qn(e),l!==null){for(t.flags|=128,hr(a,!1),n=l.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=r,r=t.child;r!==null;)a=r,e=n,a.flags&=14680066,l=a.alternate,l===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=l.childLanes,a.lanes=l.lanes,a.child=l.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=l.memoizedProps,a.memoizedState=l.memoizedState,a.updateQueue=l.updateQueue,a.type=l.type,e=l.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),r=r.sibling;return O(U,U.current&1|2),t.child}e=e.sibling}a.tail!==null&&V()>ir&&(t.flags|=128,n=!0,hr(a,!1),t.lanes=4194304)}else{if(!n)if(e=qn(l),e!==null){if(t.flags|=128,n=!0,r=e.updateQueue,r!==null&&(t.updateQueue=r,t.flags|=4),hr(a,!0),a.tail===null&&a.tailMode==="hidden"&&!l.alternate&&!D)return ne(t),null}else 2*V()-a.renderingStartTime>ir&&r!==1073741824&&(t.flags|=128,n=!0,hr(a,!1),t.lanes=4194304);a.isBackwards?(l.sibling=t.child,t.child=l):(r=a.last,r!==null?r.sibling=l:t.child=l,a.last=l)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=V(),t.sibling=null,r=U.current,O(U,n?r&1|2:r&1),t):(ne(t),null);case 22:case 23:return Ca(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&t.mode&1?me&1073741824&&(ne(t),t.subtreeFlags&6&&(t.flags|=8192)):ne(t),null;case 24:return null;case 25:return null}throw Error(w(156,t.tag))}function pp(e,t){switch(la(t),t.tag){case 1:return fe(t.type)&&Dn(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return rr(),B(pe),B(oe),ha(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 5:return ma(t),null;case 13:if(B(U),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(w(340));er()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return B(U),null;case 4:return rr(),null;case 10:return ua(t.type._context),null;case 22:case 23:return Ca(),null;case 24:return null;default:return null}}var hn=!1,ie=!1,fp=typeof WeakSet=="function"?WeakSet:Set,C=null;function Ht(e,t){var r=e.ref;if(r!==null)if(typeof r=="function")try{r(null)}catch(n){H(e,t,n)}else r.current=null}function To(e,t,r){try{r()}catch(n){H(e,t,n)}}var Ml=!1;function gp(e,t){if(mo=Fn,e=$s(),oa(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var n=r.getSelection&&r.getSelection();if(n&&n.rangeCount!==0){r=n.anchorNode;var o=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{r.nodeType,a.nodeType}catch{r=null;break e}var l=0,s=-1,c=-1,d=0,v=0,x=e,f=null;t:for(;;){for(var _;x!==r||o!==0&&x.nodeType!==3||(s=l+o),x!==a||n!==0&&x.nodeType!==3||(c=l+n),x.nodeType===3&&(l+=x.nodeValue.length),(_=x.firstChild)!==null;)f=x,x=_;for(;;){if(x===e)break t;if(f===r&&++d===o&&(s=l),f===a&&++v===n&&(c=l),(_=x.nextSibling)!==null)break;x=f,f=x.parentNode}x=_}r=s===-1||c===-1?null:{start:s,end:c}}else r=null}r=r||{start:0,end:0}}else r=null;for(ho={focusedElem:e,selectionRange:r},Fn=!1,C=t;C!==null;)if(t=C,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,C=e;else for(;C!==null;){t=C;try{var b=t.alternate;if(t.flags&1024)switch(t.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var k=b.memoizedProps,E=b.memoizedState,p=t.stateNode,u=p.getSnapshotBeforeUpdate(t.elementType===t.type?k:Ee(t.type,k),E);p.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var g=t.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(w(163))}}catch(h){H(t,t.return,h)}if(e=t.sibling,e!==null){e.return=t.return,C=e;break}C=t.return}return b=Ml,Ml=!1,b}function zr(e,t,r){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var o=n=n.next;do{if((o.tag&e)===e){var a=o.destroy;o.destroy=void 0,a!==void 0&&To(t,r,a)}o=o.next}while(o!==n)}}function di(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var r=t=t.next;do{if((r.tag&e)===e){var n=r.create;r.destroy=n()}r=r.next}while(r!==t)}}function Mo(e){var t=e.ref;if(t!==null){var r=e.stateNode;switch(e.tag){case 5:e=r;break;default:e=r}typeof t=="function"?t(e):t.current=e}}function Uc(e){var t=e.alternate;t!==null&&(e.alternate=null,Uc(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Oe],delete t[Ur],delete t[_o],delete t[Gu],delete t[Xu])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Wc(e){return e.tag===5||e.tag===3||e.tag===4}function Rl(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Wc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Ro(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.nodeType===8?r.parentNode.insertBefore(e,t):r.insertBefore(e,t):(r.nodeType===8?(t=r.parentNode,t.insertBefore(e,r)):(t=r,t.appendChild(e)),r=r._reactRootContainer,r!=null||t.onclick!==null||(t.onclick=Bn));else if(n!==4&&(e=e.child,e!==null))for(Ro(e,t,r),e=e.sibling;e!==null;)Ro(e,t,r),e=e.sibling}function Io(e,t,r){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?r.insertBefore(e,t):r.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(Io(e,t,r),e=e.sibling;e!==null;)Io(e,t,r),e=e.sibling}var J=null,Le=!1;function Ge(e,t,r){for(r=r.child;r!==null;)Yc(e,t,r),r=r.sibling}function Yc(e,t,r){if(Ae&&typeof Ae.onCommitFiberUnmount=="function")try{Ae.onCommitFiberUnmount(ri,r)}catch{}switch(r.tag){case 5:ie||Ht(r,t);case 6:var n=J,o=Le;J=null,Ge(e,t,r),J=n,Le=o,J!==null&&(Le?(e=J,r=r.stateNode,e.nodeType===8?e.parentNode.removeChild(r):e.removeChild(r)):J.removeChild(r.stateNode));break;case 18:J!==null&&(Le?(e=J,r=r.stateNode,e.nodeType===8?Fi(e.parentNode,r):e.nodeType===1&&Fi(e,r),Fr(e)):Fi(J,r.stateNode));break;case 4:n=J,o=Le,J=r.stateNode.containerInfo,Le=!0,Ge(e,t,r),J=n,Le=o;break;case 0:case 11:case 14:case 15:if(!ie&&(n=r.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){o=n=n.next;do{var a=o,l=a.destroy;a=a.tag,l!==void 0&&(a&2||a&4)&&To(r,t,l),o=o.next}while(o!==n)}Ge(e,t,r);break;case 1:if(!ie&&(Ht(r,t),n=r.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=r.memoizedProps,n.state=r.memoizedState,n.componentWillUnmount()}catch(s){H(r,t,s)}Ge(e,t,r);break;case 21:Ge(e,t,r);break;case 22:r.mode&1?(ie=(n=ie)||r.memoizedState!==null,Ge(e,t,r),ie=n):Ge(e,t,r);break;default:Ge(e,t,r)}}function Il(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var r=e.stateNode;r===null&&(r=e.stateNode=new fp),t.forEach(function(n){var o=kp.bind(null,e,n);r.has(n)||(r.add(n),n.then(o,o))})}}function ze(e,t){var r=t.deletions;if(r!==null)for(var n=0;n<r.length;n++){var o=r[n];try{var a=e,l=t,s=l;e:for(;s!==null;){switch(s.tag){case 5:J=s.stateNode,Le=!1;break e;case 3:J=s.stateNode.containerInfo,Le=!0;break e;case 4:J=s.stateNode.containerInfo,Le=!0;break e}s=s.return}if(J===null)throw Error(w(160));Yc(a,l,o),J=null,Le=!1;var c=o.alternate;c!==null&&(c.return=null),o.return=null}catch(d){H(o,t,d)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)Hc(t,e),t=t.sibling}function Hc(e,t){var r=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(ze(t,e),Ie(e),n&4){try{zr(3,e,e.return),di(3,e)}catch(k){H(e,e.return,k)}try{zr(5,e,e.return)}catch(k){H(e,e.return,k)}}break;case 1:ze(t,e),Ie(e),n&512&&r!==null&&Ht(r,r.return);break;case 5:if(ze(t,e),Ie(e),n&512&&r!==null&&Ht(r,r.return),e.flags&32){var o=e.stateNode;try{Tr(o,"")}catch(k){H(e,e.return,k)}}if(n&4&&(o=e.stateNode,o!=null)){var a=e.memoizedProps,l=r!==null?r.memoizedProps:a,s=e.type,c=e.updateQueue;if(e.updateQueue=null,c!==null)try{s==="input"&&a.type==="radio"&&a.name!=null&&ps(o,a),io(s,l);var d=io(s,a);for(l=0;l<c.length;l+=2){var v=c[l],x=c[l+1];v==="style"?xs(o,x):v==="dangerouslySetInnerHTML"?ms(o,x):v==="children"?Tr(o,x):Vo(o,v,x,d)}switch(s){case"input":Ji(o,a);break;case"textarea":fs(o,a);break;case"select":var f=o._wrapperState.wasMultiple;o._wrapperState.wasMultiple=!!a.multiple;var _=a.value;_!=null?Vt(o,!!a.multiple,_,!1):f!==!!a.multiple&&(a.defaultValue!=null?Vt(o,!!a.multiple,a.defaultValue,!0):Vt(o,!!a.multiple,a.multiple?[]:"",!1))}o[Ur]=a}catch(k){H(e,e.return,k)}}break;case 6:if(ze(t,e),Ie(e),n&4){if(e.stateNode===null)throw Error(w(162));o=e.stateNode,a=e.memoizedProps;try{o.nodeValue=a}catch(k){H(e,e.return,k)}}break;case 3:if(ze(t,e),Ie(e),n&4&&r!==null&&r.memoizedState.isDehydrated)try{Fr(t.containerInfo)}catch(k){H(e,e.return,k)}break;case 4:ze(t,e),Ie(e);break;case 13:ze(t,e),Ie(e),o=e.child,o.flags&8192&&(a=o.memoizedState!==null,o.stateNode.isHidden=a,!a||o.alternate!==null&&o.alternate.memoizedState!==null||(Na=V())),n&4&&Il(e);break;case 22:if(v=r!==null&&r.memoizedState!==null,e.mode&1?(ie=(d=ie)||v,ze(t,e),ie=d):ze(t,e),Ie(e),n&8192){if(d=e.memoizedState!==null,(e.stateNode.isHidden=d)&&!v&&e.mode&1)for(C=e,v=e.child;v!==null;){for(x=C=v;C!==null;){switch(f=C,_=f.child,f.tag){case 0:case 11:case 14:case 15:zr(4,f,f.return);break;case 1:Ht(f,f.return);var b=f.stateNode;if(typeof b.componentWillUnmount=="function"){n=f,r=f.return;try{t=n,b.props=t.memoizedProps,b.state=t.memoizedState,b.componentWillUnmount()}catch(k){H(n,r,k)}}break;case 5:Ht(f,f.return);break;case 22:if(f.memoizedState!==null){Ol(x);continue}}_!==null?(_.return=f,C=_):Ol(x)}v=v.sibling}e:for(v=null,x=e;;){if(x.tag===5){if(v===null){v=x;try{o=x.stateNode,d?(a=o.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(s=x.stateNode,c=x.memoizedProps.style,l=c!=null&&c.hasOwnProperty("display")?c.display:null,s.style.display=hs("display",l))}catch(k){H(e,e.return,k)}}}else if(x.tag===6){if(v===null)try{x.stateNode.nodeValue=d?"":x.memoizedProps}catch(k){H(e,e.return,k)}}else if((x.tag!==22&&x.tag!==23||x.memoizedState===null||x===e)&&x.child!==null){x.child.return=x,x=x.child;continue}if(x===e)break e;for(;x.sibling===null;){if(x.return===null||x.return===e)break e;v===x&&(v=null),x=x.return}v===x&&(v=null),x.sibling.return=x.return,x=x.sibling}}break;case 19:ze(t,e),Ie(e),n&4&&Il(e);break;case 21:break;default:ze(t,e),Ie(e)}}function Ie(e){var t=e.flags;if(t&2){try{e:{for(var r=e.return;r!==null;){if(Wc(r)){var n=r;break e}r=r.return}throw Error(w(160))}switch(n.tag){case 5:var o=n.stateNode;n.flags&32&&(Tr(o,""),n.flags&=-33);var a=Rl(e);Io(e,a,o);break;case 3:case 4:var l=n.stateNode.containerInfo,s=Rl(e);Ro(e,s,l);break;default:throw Error(w(161))}}catch(c){H(e,e.return,c)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function mp(e,t,r){C=e,$c(e)}function $c(e,t,r){for(var n=(e.mode&1)!==0;C!==null;){var o=C,a=o.child;if(o.tag===22&&n){var l=o.memoizedState!==null||hn;if(!l){var s=o.alternate,c=s!==null&&s.memoizedState!==null||ie;s=hn;var d=ie;if(hn=l,(ie=c)&&!d)for(C=o;C!==null;)l=C,c=l.child,l.tag===22&&l.memoizedState!==null?Al(o):c!==null?(c.return=l,C=c):Al(o);for(;a!==null;)C=a,$c(a),a=a.sibling;C=o,hn=s,ie=d}Fl(e)}else o.subtreeFlags&8772&&a!==null?(a.return=o,C=a):Fl(e)}}function Fl(e){for(;C!==null;){var t=C;if(t.flags&8772){var r=t.alternate;try{if(t.flags&8772)switch(t.tag){case 0:case 11:case 15:ie||di(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!ie)if(r===null)n.componentDidMount();else{var o=t.elementType===t.type?r.memoizedProps:Ee(t.type,r.memoizedProps);n.componentDidUpdate(o,r.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&yl(t,a,n);break;case 3:var l=t.updateQueue;if(l!==null){if(r=null,t.child!==null)switch(t.child.tag){case 5:r=t.child.stateNode;break;case 1:r=t.child.stateNode}yl(t,l,r)}break;case 5:var s=t.stateNode;if(r===null&&t.flags&4){r=s;var c=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&r.focus();break;case"img":c.src&&(r.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var d=t.alternate;if(d!==null){var v=d.memoizedState;if(v!==null){var x=v.dehydrated;x!==null&&Fr(x)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(w(163))}ie||t.flags&512&&Mo(t)}catch(f){H(t,t.return,f)}}if(t===e){C=null;break}if(r=t.sibling,r!==null){r.return=t.return,C=r;break}C=t.return}}function Ol(e){for(;C!==null;){var t=C;if(t===e){C=null;break}var r=t.sibling;if(r!==null){r.return=t.return,C=r;break}C=t.return}}function Al(e){for(;C!==null;){var t=C;try{switch(t.tag){case 0:case 11:case 15:var r=t.return;try{di(4,t)}catch(c){H(t,r,c)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var o=t.return;try{n.componentDidMount()}catch(c){H(t,o,c)}}var a=t.return;try{Mo(t)}catch(c){H(t,a,c)}break;case 5:var l=t.return;try{Mo(t)}catch(c){H(t,l,c)}}}catch(c){H(t,t.return,c)}if(t===e){C=null;break}var s=t.sibling;if(s!==null){s.return=t.return,C=s;break}C=t.return}}var hp=Math.ceil,Gn=Ke.ReactCurrentDispatcher,ka=Ke.ReactCurrentOwner,je=Ke.ReactCurrentBatchConfig,R=0,Z=null,q=null,ee=0,me=0,$t=gt(0),K=0,qr=null,Et=0,ui=0,ja=0,Er=null,de=null,Na=0,ir=1/0,De=null,Xn=!1,Fo=null,st=null,xn=!1,rt=null,Zn=0,Lr=0,Oo=null,zn=-1,En=0;function le(){return R&6?V():zn!==-1?zn:zn=V()}function ct(e){return e.mode&1?R&2&&ee!==0?ee&-ee:Ju.transition!==null?(En===0&&(En=Es()),En):(e=I,e!==0||(e=window.event,e=e===void 0?16:Fs(e.type)),e):1}function Me(e,t,r,n){if(50<Lr)throw Lr=0,Oo=null,Error(w(185));Kr(e,r,n),(!(R&2)||e!==Z)&&(e===Z&&(!(R&2)&&(ui|=r),K===4&&et(e,ee)),ge(e,n),r===1&&R===0&&!(t.mode&1)&&(ir=V()+500,li&&mt()))}function ge(e,t){var r=e.callbackNode;Jd(e,t);var n=In(e,e===Z?ee:0);if(n===0)r!==null&&qa(r),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(r!=null&&qa(r),t===1)e.tag===0?Zu(Bl.bind(null,e)):tc(Bl.bind(null,e)),Qu(function(){!(R&6)&&mt()}),r=null;else{switch(Ls(n)){case 1:r=Xo;break;case 4:r=Cs;break;case 16:r=Rn;break;case 536870912:r=zs;break;default:r=Rn}r=Jc(r,Vc.bind(null,e))}e.callbackPriority=t,e.callbackNode=r}}function Vc(e,t){if(zn=-1,En=0,R&6)throw Error(w(327));var r=e.callbackNode;if(Xt()&&e.callbackNode!==r)return null;var n=In(e,e===Z?ee:0);if(n===0)return null;if(n&30||n&e.expiredLanes||t)t=Jn(e,n);else{t=n;var o=R;R|=2;var a=Qc();(Z!==e||ee!==t)&&(De=null,ir=V()+500,jt(e,t));do try{_p();break}catch(s){qc(e,s)}while(!0);da(),Gn.current=a,R=o,q!==null?t=0:(Z=null,ee=0,t=K)}if(t!==0){if(t===2&&(o=co(e),o!==0&&(n=o,t=Ao(e,o))),t===1)throw r=qr,jt(e,0),et(e,n),ge(e,V()),r;if(t===6)et(e,n);else{if(o=e.current.alternate,!(n&30)&&!xp(o)&&(t=Jn(e,n),t===2&&(a=co(e),a!==0&&(n=a,t=Ao(e,a))),t===1))throw r=qr,jt(e,0),et(e,n),ge(e,V()),r;switch(e.finishedWork=o,e.finishedLanes=n,t){case 0:case 1:throw Error(w(345));case 2:yt(e,de,De);break;case 3:if(et(e,n),(n&130023424)===n&&(t=Na+500-V(),10<t)){if(In(e,0)!==0)break;if(o=e.suspendedLanes,(o&n)!==n){le(),e.pingedLanes|=e.suspendedLanes&o;break}e.timeoutHandle=vo(yt.bind(null,e,de,De),t);break}yt(e,de,De);break;case 4:if(et(e,n),(n&4194240)===n)break;for(t=e.eventTimes,o=-1;0<n;){var l=31-Te(n);a=1<<l,l=t[l],l>o&&(o=l),n&=~a}if(n=o,n=V()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*hp(n/1960))-n,10<n){e.timeoutHandle=vo(yt.bind(null,e,de,De),n);break}yt(e,de,De);break;case 5:yt(e,de,De);break;default:throw Error(w(329))}}}return ge(e,V()),e.callbackNode===r?Vc.bind(null,e):null}function Ao(e,t){var r=Er;return e.current.memoizedState.isDehydrated&&(jt(e,t).flags|=256),e=Jn(e,t),e!==2&&(t=de,de=r,t!==null&&Bo(t)),e}function Bo(e){de===null?de=e:de.push.apply(de,e)}function xp(e){for(var t=e;;){if(t.flags&16384){var r=t.updateQueue;if(r!==null&&(r=r.stores,r!==null))for(var n=0;n<r.length;n++){var o=r[n],a=o.getSnapshot;o=o.value;try{if(!Re(a(),o))return!1}catch{return!1}}}if(r=t.child,t.subtreeFlags&16384&&r!==null)r.return=t,t=r;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function et(e,t){for(t&=~ja,t&=~ui,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var r=31-Te(t),n=1<<r;e[r]=-1,t&=~n}}function Bl(e){if(R&6)throw Error(w(327));Xt();var t=In(e,0);if(!(t&1))return ge(e,V()),null;var r=Jn(e,t);if(e.tag!==0&&r===2){var n=co(e);n!==0&&(t=n,r=Ao(e,n))}if(r===1)throw r=qr,jt(e,0),et(e,t),ge(e,V()),r;if(r===6)throw Error(w(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,yt(e,de,De),ge(e,V()),null}function Sa(e,t){var r=R;R|=1;try{return e(t)}finally{R=r,R===0&&(ir=V()+500,li&&mt())}}function Lt(e){rt!==null&&rt.tag===0&&!(R&6)&&Xt();var t=R;R|=1;var r=je.transition,n=I;try{if(je.transition=null,I=1,e)return e()}finally{I=n,je.transition=r,R=t,!(R&6)&&mt()}}function Ca(){me=$t.current,B($t)}function jt(e,t){e.finishedWork=null,e.finishedLanes=0;var r=e.timeoutHandle;if(r!==-1&&(e.timeoutHandle=-1,qu(r)),q!==null)for(r=q.return;r!==null;){var n=r;switch(la(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&Dn();break;case 3:rr(),B(pe),B(oe),ha();break;case 5:ma(n);break;case 4:rr();break;case 13:B(U);break;case 19:B(U);break;case 10:ua(n.type._context);break;case 22:case 23:Ca()}r=r.return}if(Z=e,q=e=dt(e.current,null),ee=me=t,K=0,qr=null,ja=ui=Et=0,de=Er=null,wt!==null){for(t=0;t<wt.length;t++)if(r=wt[t],n=r.interleaved,n!==null){r.interleaved=null;var o=n.next,a=r.pending;if(a!==null){var l=a.next;a.next=o,n.next=l}r.pending=n}wt=null}return e}function qc(e,t){do{var r=q;try{if(da(),Nn.current=Kn,Qn){for(var n=W.memoizedState;n!==null;){var o=n.queue;o!==null&&(o.pending=null),n=n.next}Qn=!1}if(zt=0,X=Q=W=null,Cr=!1,Hr=0,ka.current=null,r===null||r.return===null){K=1,qr=t,q=null;break}e:{var a=e,l=r.return,s=r,c=t;if(t=ee,s.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,v=s,x=v.tag;if(!(v.mode&1)&&(x===0||x===11||x===15)){var f=v.alternate;f?(v.updateQueue=f.updateQueue,v.memoizedState=f.memoizedState,v.lanes=f.lanes):(v.updateQueue=null,v.memoizedState=null)}var _=Sl(l);if(_!==null){_.flags&=-257,Cl(_,l,s,a,t),_.mode&1&&Nl(a,d,t),t=_,c=d;var b=t.updateQueue;if(b===null){var k=new Set;k.add(c),t.updateQueue=k}else b.add(c);break e}else{if(!(t&1)){Nl(a,d,t),za();break e}c=Error(w(426))}}else if(D&&s.mode&1){var E=Sl(l);if(E!==null){!(E.flags&65536)&&(E.flags|=256),Cl(E,l,s,a,t),sa(nr(c,s));break e}}a=c=nr(c,s),K!==4&&(K=2),Er===null?Er=[a]:Er.push(a),a=l;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var p=Lc(a,c,t);_l(a,p);break e;case 1:s=c;var u=a.type,g=a.stateNode;if(!(a.flags&128)&&(typeof u.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(st===null||!st.has(g)))){a.flags|=65536,t&=-t,a.lanes|=t;var h=Pc(a,s,t);_l(a,h);break e}}a=a.return}while(a!==null)}Gc(r)}catch(j){t=j,q===r&&r!==null&&(q=r=r.return);continue}break}while(!0)}function Qc(){var e=Gn.current;return Gn.current=Kn,e===null?Kn:e}function za(){(K===0||K===3||K===2)&&(K=4),Z===null||!(Et&268435455)&&!(ui&268435455)||et(Z,ee)}function Jn(e,t){var r=R;R|=2;var n=Qc();(Z!==e||ee!==t)&&(De=null,jt(e,t));do try{vp();break}catch(o){qc(e,o)}while(!0);if(da(),R=r,Gn.current=n,q!==null)throw Error(w(261));return Z=null,ee=0,K}function vp(){for(;q!==null;)Kc(q)}function _p(){for(;q!==null&&!Hd();)Kc(q)}function Kc(e){var t=Zc(e.alternate,e,me);e.memoizedProps=e.pendingProps,t===null?Gc(e):q=t,ka.current=null}function Gc(e){var t=e;do{var r=t.alternate;if(e=t.return,t.flags&32768){if(r=pp(r,t),r!==null){r.flags&=32767,q=r;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{K=6,q=null;return}}else if(r=up(r,t,me),r!==null){q=r;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);K===0&&(K=5)}function yt(e,t,r){var n=I,o=je.transition;try{je.transition=null,I=1,yp(e,t,r,n)}finally{je.transition=o,I=n}return null}function yp(e,t,r,n){do Xt();while(rt!==null);if(R&6)throw Error(w(327));r=e.finishedWork;var o=e.finishedLanes;if(r===null)return null;if(e.finishedWork=null,e.finishedLanes=0,r===e.current)throw Error(w(177));e.callbackNode=null,e.callbackPriority=0;var a=r.lanes|r.childLanes;if(eu(e,a),e===Z&&(q=Z=null,ee=0),!(r.subtreeFlags&2064)&&!(r.flags&2064)||xn||(xn=!0,Jc(Rn,function(){return Xt(),null})),a=(r.flags&15990)!==0,r.subtreeFlags&15990||a){a=je.transition,je.transition=null;var l=I;I=1;var s=R;R|=4,ka.current=null,gp(e,r),Hc(r,e),Du(ho),Fn=!!mo,ho=mo=null,e.current=r,mp(r),$d(),R=s,I=l,je.transition=a}else e.current=r;if(xn&&(xn=!1,rt=e,Zn=o),a=e.pendingLanes,a===0&&(st=null),Qd(r.stateNode),ge(e,V()),t!==null)for(n=e.onRecoverableError,r=0;r<t.length;r++)o=t[r],n(o.value,{componentStack:o.stack,digest:o.digest});if(Xn)throw Xn=!1,e=Fo,Fo=null,e;return Zn&1&&e.tag!==0&&Xt(),a=e.pendingLanes,a&1?e===Oo?Lr++:(Lr=0,Oo=e):Lr=0,mt(),null}function Xt(){if(rt!==null){var e=Ls(Zn),t=je.transition,r=I;try{if(je.transition=null,I=16>e?16:e,rt===null)var n=!1;else{if(e=rt,rt=null,Zn=0,R&6)throw Error(w(331));var o=R;for(R|=4,C=e.current;C!==null;){var a=C,l=a.child;if(C.flags&16){var s=a.deletions;if(s!==null){for(var c=0;c<s.length;c++){var d=s[c];for(C=d;C!==null;){var v=C;switch(v.tag){case 0:case 11:case 15:zr(8,v,a)}var x=v.child;if(x!==null)x.return=v,C=x;else for(;C!==null;){v=C;var f=v.sibling,_=v.return;if(Uc(v),v===d){C=null;break}if(f!==null){f.return=_,C=f;break}C=_}}}var b=a.alternate;if(b!==null){var k=b.child;if(k!==null){b.child=null;do{var E=k.sibling;k.sibling=null,k=E}while(k!==null)}}C=a}}if(a.subtreeFlags&2064&&l!==null)l.return=a,C=l;else e:for(;C!==null;){if(a=C,a.flags&2048)switch(a.tag){case 0:case 11:case 15:zr(9,a,a.return)}var p=a.sibling;if(p!==null){p.return=a.return,C=p;break e}C=a.return}}var u=e.current;for(C=u;C!==null;){l=C;var g=l.child;if(l.subtreeFlags&2064&&g!==null)g.return=l,C=g;else e:for(l=u;C!==null;){if(s=C,s.flags&2048)try{switch(s.tag){case 0:case 11:case 15:di(9,s)}}catch(j){H(s,s.return,j)}if(s===l){C=null;break e}var h=s.sibling;if(h!==null){h.return=s.return,C=h;break e}C=s.return}}if(R=o,mt(),Ae&&typeof Ae.onPostCommitFiberRoot=="function")try{Ae.onPostCommitFiberRoot(ri,e)}catch{}n=!0}return n}finally{I=r,je.transition=t}}return!1}function Dl(e,t,r){t=nr(r,t),t=Lc(e,t,1),e=lt(e,t,1),t=le(),e!==null&&(Kr(e,1,t),ge(e,t))}function H(e,t,r){if(e.tag===3)Dl(e,e,r);else for(;t!==null;){if(t.tag===3){Dl(t,e,r);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(st===null||!st.has(n))){e=nr(r,e),e=Pc(t,e,1),t=lt(t,e,1),e=le(),t!==null&&(Kr(t,1,e),ge(t,e));break}}t=t.return}}function bp(e,t,r){var n=e.pingCache;n!==null&&n.delete(t),t=le(),e.pingedLanes|=e.suspendedLanes&r,Z===e&&(ee&r)===r&&(K===4||K===3&&(ee&130023424)===ee&&500>V()-Na?jt(e,0):ja|=r),ge(e,t)}function Xc(e,t){t===0&&(e.mode&1?(t=ln,ln<<=1,!(ln&130023424)&&(ln=4194304)):t=1);var r=le();e=qe(e,t),e!==null&&(Kr(e,t,r),ge(e,r))}function wp(e){var t=e.memoizedState,r=0;t!==null&&(r=t.retryLane),Xc(e,r)}function kp(e,t){var r=0;switch(e.tag){case 13:var n=e.stateNode,o=e.memoizedState;o!==null&&(r=o.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(w(314))}n!==null&&n.delete(t),Xc(e,r)}var Zc;Zc=function(e,t,r){if(e!==null)if(e.memoizedProps!==t.pendingProps||pe.current)ue=!0;else{if(!(e.lanes&r)&&!(t.flags&128))return ue=!1,dp(e,t,r);ue=!!(e.flags&131072)}else ue=!1,D&&t.flags&1048576&&rc(t,Yn,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;Cn(e,t),e=t.pendingProps;var o=Jt(t,oe.current);Gt(t,r),o=va(null,t,n,e,o,r);var a=_a();return t.flags|=1,typeof o=="object"&&o!==null&&typeof o.render=="function"&&o.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,fe(n)?(a=!0,Un(t)):a=!1,t.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,fa(t),o.updater=ci,t.stateNode=o,o._reactInternals=t,No(t,n,e,r),t=zo(null,t,n,!0,a,r)):(t.tag=0,D&&a&&aa(t),ae(null,t,o,r),t=t.child),t;case 16:n=t.elementType;e:{switch(Cn(e,t),e=t.pendingProps,o=n._init,n=o(n._payload),t.type=n,o=t.tag=Np(n),e=Ee(n,e),o){case 0:t=Co(null,t,n,e,r);break e;case 1:t=Ll(null,t,n,e,r);break e;case 11:t=zl(null,t,n,e,r);break e;case 14:t=El(null,t,n,Ee(n.type,e),r);break e}throw Error(w(306,n,""))}return t;case 0:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:Ee(n,o),Co(e,t,n,o,r);case 1:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:Ee(n,o),Ll(e,t,n,o,r);case 3:e:{if(Ic(t),e===null)throw Error(w(387));n=t.pendingProps,a=t.memoizedState,o=a.element,sc(e,t),Vn(t,n,null,r);var l=t.memoizedState;if(n=l.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:l.cache,pendingSuspenseBoundaries:l.pendingSuspenseBoundaries,transitions:l.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){o=nr(Error(w(423)),t),t=Pl(e,t,n,r,o);break e}else if(n!==o){o=nr(Error(w(424)),t),t=Pl(e,t,n,r,o);break e}else for(he=at(t.stateNode.containerInfo.firstChild),xe=t,D=!0,Pe=null,r=ac(t,null,n,r),t.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling;else{if(er(),n===o){t=Qe(e,t,r);break e}ae(e,t,n,r)}t=t.child}return t;case 5:return cc(t),e===null&&wo(t),n=t.type,o=t.pendingProps,a=e!==null?e.memoizedProps:null,l=o.children,xo(n,o)?l=null:a!==null&&xo(n,a)&&(t.flags|=32),Rc(e,t),ae(e,t,l,r),t.child;case 6:return e===null&&wo(t),null;case 13:return Fc(e,t,r);case 4:return ga(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=tr(t,null,n,r):ae(e,t,n,r),t.child;case 11:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:Ee(n,o),zl(e,t,n,o,r);case 7:return ae(e,t,t.pendingProps,r),t.child;case 8:return ae(e,t,t.pendingProps.children,r),t.child;case 12:return ae(e,t,t.pendingProps.children,r),t.child;case 10:e:{if(n=t.type._context,o=t.pendingProps,a=t.memoizedProps,l=o.value,O(Hn,n._currentValue),n._currentValue=l,a!==null)if(Re(a.value,l)){if(a.children===o.children&&!pe.current){t=Qe(e,t,r);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var s=a.dependencies;if(s!==null){l=a.child;for(var c=s.firstContext;c!==null;){if(c.context===n){if(a.tag===1){c=He(-1,r&-r),c.tag=2;var d=a.updateQueue;if(d!==null){d=d.shared;var v=d.pending;v===null?c.next=c:(c.next=v.next,v.next=c),d.pending=c}}a.lanes|=r,c=a.alternate,c!==null&&(c.lanes|=r),ko(a.return,r,t),s.lanes|=r;break}c=c.next}}else if(a.tag===10)l=a.type===t.type?null:a.child;else if(a.tag===18){if(l=a.return,l===null)throw Error(w(341));l.lanes|=r,s=l.alternate,s!==null&&(s.lanes|=r),ko(l,r,t),l=a.sibling}else l=a.child;if(l!==null)l.return=a;else for(l=a;l!==null;){if(l===t){l=null;break}if(a=l.sibling,a!==null){a.return=l.return,l=a;break}l=l.return}a=l}ae(e,t,o.children,r),t=t.child}return t;case 9:return o=t.type,n=t.pendingProps.children,Gt(t,r),o=Ne(o),n=n(o),t.flags|=1,ae(e,t,n,r),t.child;case 14:return n=t.type,o=Ee(n,t.pendingProps),o=Ee(n.type,o),El(e,t,n,o,r);case 15:return Tc(e,t,t.type,t.pendingProps,r);case 17:return n=t.type,o=t.pendingProps,o=t.elementType===n?o:Ee(n,o),Cn(e,t),t.tag=1,fe(n)?(e=!0,Un(t)):e=!1,Gt(t,r),Ec(t,n,o),No(t,n,o,r),zo(null,t,n,!0,e,r);case 19:return Oc(e,t,r);case 22:return Mc(e,t,r)}throw Error(w(156,t.tag))};function Jc(e,t){return Ss(e,t)}function jp(e,t,r,n){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ke(e,t,r,n){return new jp(e,t,r,n)}function Ea(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Np(e){if(typeof e=="function")return Ea(e)?1:0;if(e!=null){if(e=e.$$typeof,e===Qo)return 11;if(e===Ko)return 14}return 2}function dt(e,t){var r=e.alternate;return r===null?(r=ke(e.tag,t,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=t,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&14680064,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,t=e.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r}function Ln(e,t,r,n,o,a){var l=2;if(n=e,typeof e=="function")Ea(e)&&(l=1);else if(typeof e=="string")l=5;else e:switch(e){case It:return Nt(r.children,o,a,t);case qo:l=8,o|=8;break;case Qi:return e=ke(12,r,t,o|2),e.elementType=Qi,e.lanes=a,e;case Ki:return e=ke(13,r,t,o),e.elementType=Ki,e.lanes=a,e;case Gi:return e=ke(19,r,t,o),e.elementType=Gi,e.lanes=a,e;case cs:return pi(r,o,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case ls:l=10;break e;case ss:l=9;break e;case Qo:l=11;break e;case Ko:l=14;break e;case Xe:l=16,n=null;break e}throw Error(w(130,e==null?e:typeof e,""))}return t=ke(l,r,t,o),t.elementType=e,t.type=n,t.lanes=a,t}function Nt(e,t,r,n){return e=ke(7,e,n,t),e.lanes=r,e}function pi(e,t,r,n){return e=ke(22,e,n,t),e.elementType=cs,e.lanes=r,e.stateNode={isHidden:!1},e}function Hi(e,t,r){return e=ke(6,e,null,t),e.lanes=r,e}function $i(e,t,r){return t=ke(4,e.children!==null?e.children:[],e.key,t),t.lanes=r,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Sp(e,t,r,n,o){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ni(0),this.expirationTimes=Ni(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ni(0),this.identifierPrefix=n,this.onRecoverableError=o,this.mutableSourceEagerHydrationData=null}function La(e,t,r,n,o,a,l,s,c){return e=new Sp(e,t,r,s,c),t===1?(t=1,a===!0&&(t|=8)):t=0,a=ke(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:n,isDehydrated:r,cache:null,transitions:null,pendingSuspenseBoundaries:null},fa(a),e}function Cp(e,t,r){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Rt,key:n==null?null:""+n,children:e,containerInfo:t,implementation:r}}function ed(e){if(!e)return pt;e=e._reactInternals;e:{if(Tt(e)!==e||e.tag!==1)throw Error(w(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(fe(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(w(171))}if(e.tag===1){var r=e.type;if(fe(r))return ec(e,r,t)}return t}function td(e,t,r,n,o,a,l,s,c){return e=La(r,n,!0,e,o,a,l,s,c),e.context=ed(null),r=e.current,n=le(),o=ct(r),a=He(n,o),a.callback=t??null,lt(r,a,o),e.current.lanes=o,Kr(e,o,n),ge(e,n),e}function fi(e,t,r,n){var o=t.current,a=le(),l=ct(o);return r=ed(r),t.context===null?t.context=r:t.pendingContext=r,t=He(a,l),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=lt(o,t,l),e!==null&&(Me(e,o,l,a),jn(e,o,l)),l}function ei(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Ul(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<t?r:t}}function Pa(e,t){Ul(e,t),(e=e.alternate)&&Ul(e,t)}function zp(){return null}var rd=typeof reportError=="function"?reportError:function(e){console.error(e)};function Ta(e){this._internalRoot=e}gi.prototype.render=Ta.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(w(409));fi(e,t,null,null)};gi.prototype.unmount=Ta.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;Lt(function(){fi(null,e,null,null)}),t[Ve]=null}};function gi(e){this._internalRoot=e}gi.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ms();e={blockedOn:null,target:e,priority:t};for(var r=0;r<Je.length&&t!==0&&t<Je[r].priority;r++);Je.splice(r,0,e),r===0&&Is(e)}};function Ma(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function mi(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function Wl(){}function Ep(e,t,r,n,o){if(o){if(typeof n=="function"){var a=n;n=function(){var d=ei(l);a.call(d)}}var l=td(t,n,e,0,null,!1,!1,"",Wl);return e._reactRootContainer=l,e[Ve]=l.current,Br(e.nodeType===8?e.parentNode:e),Lt(),l}for(;o=e.lastChild;)e.removeChild(o);if(typeof n=="function"){var s=n;n=function(){var d=ei(c);s.call(d)}}var c=La(e,0,!1,null,null,!1,!1,"",Wl);return e._reactRootContainer=c,e[Ve]=c.current,Br(e.nodeType===8?e.parentNode:e),Lt(function(){fi(t,c,r,n)}),c}function hi(e,t,r,n,o){var a=r._reactRootContainer;if(a){var l=a;if(typeof o=="function"){var s=o;o=function(){var c=ei(l);s.call(c)}}fi(t,l,e,o)}else l=Ep(r,t,e,o,n);return ei(l)}Ps=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var r=yr(t.pendingLanes);r!==0&&(Zo(t,r|1),ge(t,V()),!(R&6)&&(ir=V()+500,mt()))}break;case 13:Lt(function(){var n=qe(e,1);if(n!==null){var o=le();Me(n,e,1,o)}}),Pa(e,1)}};Jo=function(e){if(e.tag===13){var t=qe(e,134217728);if(t!==null){var r=le();Me(t,e,134217728,r)}Pa(e,134217728)}};Ts=function(e){if(e.tag===13){var t=ct(e),r=qe(e,t);if(r!==null){var n=le();Me(r,e,t,n)}Pa(e,t)}};Ms=function(){return I};Rs=function(e,t){var r=I;try{return I=e,t()}finally{I=r}};ao=function(e,t,r){switch(t){case"input":if(Ji(e,r),t=r.name,r.type==="radio"&&t!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<r.length;t++){var n=r[t];if(n!==e&&n.form===e.form){var o=ai(n);if(!o)throw Error(w(90));us(n),Ji(n,o)}}}break;case"textarea":fs(e,r);break;case"select":t=r.value,t!=null&&Vt(e,!!r.multiple,t,!1)}};ys=Sa;bs=Lt;var Lp={usingClientEntryPoint:!1,Events:[Xr,Bt,ai,vs,_s,Sa]},xr={findFiberByHostInstance:bt,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Pp={bundleType:xr.bundleType,version:xr.version,rendererPackageName:xr.rendererPackageName,rendererConfig:xr.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ke.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=js(e),e===null?null:e.stateNode},findFiberByHostInstance:xr.findFiberByHostInstance||zp,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vn=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vn.isDisabled&&vn.supportsFiber)try{ri=vn.inject(Pp),Ae=vn}catch{}}_e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Lp;_e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Ma(t))throw Error(w(200));return Cp(e,t,null,r)};_e.createRoot=function(e,t){if(!Ma(e))throw Error(w(299));var r=!1,n="",o=rd;return t!=null&&(t.unstable_strictMode===!0&&(r=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(o=t.onRecoverableError)),t=La(e,1,!1,null,null,r,!1,n,o),e[Ve]=t.current,Br(e.nodeType===8?e.parentNode:e),new Ta(t)};_e.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(w(188)):(e=Object.keys(e).join(","),Error(w(268,e)));return e=js(t),e=e===null?null:e.stateNode,e};_e.flushSync=function(e){return Lt(e)};_e.hydrate=function(e,t,r){if(!mi(t))throw Error(w(200));return hi(null,e,t,!0,r)};_e.hydrateRoot=function(e,t,r){if(!Ma(e))throw Error(w(405));var n=r!=null&&r.hydratedSources||null,o=!1,a="",l=rd;if(r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(a=r.identifierPrefix),r.onRecoverableError!==void 0&&(l=r.onRecoverableError)),t=td(t,null,e,1,r??null,o,!1,a,l),e[Ve]=t.current,Br(e),n)for(e=0;e<n.length;e++)r=n[e],o=r._getVersion,o=o(r._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[r,o]:t.mutableSourceEagerHydrationData.push(r,o);return new gi(t)};_e.render=function(e,t,r){if(!mi(t))throw Error(w(200));return hi(null,e,t,!1,r)};_e.unmountComponentAtNode=function(e){if(!mi(e))throw Error(w(40));return e._reactRootContainer?(Lt(function(){hi(null,null,e,!1,function(){e._reactRootContainer=null,e[Ve]=null})}),!0):!1};_e.unstable_batchedUpdates=Sa;_e.unstable_renderSubtreeIntoContainer=function(e,t,r,n){if(!mi(r))throw Error(w(200));if(e==null||e._reactInternals===void 0)throw Error(w(38));return hi(e,t,r,!1,n)};_e.version="18.3.1-next-f1338f8080-20240426";function nd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(nd)}catch(e){console.error(e)}}nd(),ns.exports=_e;var Tp=ns.exports,Yl=Tp;Vi.createRoot=Yl.createRoot,Vi.hydrateRoot=Yl.hydrateRoot;const Mp=({onSwitchToSignUp:e,onSwitchToLanding:t,onLoginSuccess:r})=>{const[n,o]=S.useState(""),[a,l]=S.useState(""),[s,c]=S.useState(""),[d,v]=S.useState(!1),[x,f]=S.useState(!1),[_,b]=S.useState(!1);S.useEffect(()=>{const p=setTimeout(()=>b(!0),50);return()=>clearTimeout(p)},[]);const k=p=>{if(p.preventDefault(),c(""),!n.trim()||!a.trim()){c("Please fill in all required fields.");return}r&&r()},E=[{icon:"home",text:"Boutique Stays"},{icon:"heart",text:"Professional Care"},{icon:"smile",text:"Happy Tails"}];return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
      `}),i.jsxs("div",{className:"login-page",children:[i.jsxs("div",{className:"login-page__left",onClick:t,style:{cursor:"pointer"},children:[i.jsxs("div",{className:"login-page__blobs",children:[i.jsx("div",{className:"login-page__blob login-page__blob--1"}),i.jsx("div",{className:"login-page__blob login-page__blob--2"}),i.jsx("div",{className:"login-page__blob login-page__blob--3"})]}),i.jsxs("div",{className:"login-page__logo-wrap",children:[i.jsx("img",{src:"/logo.png",alt:"Pawsitive Logo",className:"login-page__logo"}),i.jsx("p",{className:"login-page__tagline",children:"Where Every Paw is Family"})]}),i.jsx("div",{className:"login-page__features",children:E.map((p,u)=>i.jsxs("div",{className:"login-page__feature",children:[i.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[p.icon==="home"&&i.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),p.icon==="home"&&i.jsx("polyline",{points:"9 22 9 12 15 12 15 22"}),p.icon==="heart"&&i.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"}),p.icon==="smile"&&i.jsx("circle",{cx:"12",cy:"12",r:"10"}),p.icon==="smile"&&i.jsx("path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}),p.icon==="smile"&&i.jsx("line",{x1:"9",y1:"9",x2:"9.01",y2:"9"}),p.icon==="smile"&&i.jsx("line",{x1:"15",y1:"9",x2:"15.01",y2:"9"})]}),p.text]},u))})]}),i.jsx("div",{className:"login-page__right",children:i.jsxs("div",{className:`login-page__card ${_?"is-loaded":""}`,children:[i.jsx("button",{className:"login-page__back",onClick:t,"aria-label":"Go back",children:i.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),i.jsx("polyline",{points:"12 19 5 12 12 5"})]})}),i.jsxs("div",{className:"login-page__header",children:[i.jsx("h2",{className:"login-page__title",children:"Welcome Back"}),i.jsx("p",{className:"login-page__subtitle",children:"Sign in to continue your pet's journey"})]}),i.jsxs("form",{onSubmit:k,className:"login-page__form",children:[s&&i.jsx("div",{className:"login-page__error",children:s}),i.jsxs("div",{className:"login-page__field",children:[i.jsx("label",{className:"login-page__field-label",children:"Email"}),i.jsxs("div",{className:"login-page__field-inner",children:[i.jsxs("svg",{className:"login-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),i.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),i.jsx("input",{type:"email",placeholder:"Enter your email",className:"login-page__field-input",value:n,onChange:p=>o(p.target.value)})]})]}),i.jsxs("div",{className:"login-page__field",children:[i.jsx("label",{className:"login-page__field-label",children:"Password"}),i.jsxs("div",{className:"login-page__field-inner",children:[i.jsxs("svg",{className:"login-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),i.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),i.jsx("input",{type:d?"text":"password",placeholder:"Enter your password",className:"login-page__field-input",value:a,onChange:p=>l(p.target.value)}),i.jsx("svg",{className:"login-page__field-toggle",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>v(!d),children:d?i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}),i.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24"}),i.jsx("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),i.jsx("path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),i.jsx("line",{x1:"2",x2:"22",y1:"2",y2:"22"})]})})]})]}),i.jsxs("div",{className:"login-page__remember",children:[i.jsxs("label",{className:"login-page__remember-label",children:[i.jsx("input",{type:"checkbox",className:"login-page__checkbox",checked:x,onChange:p=>f(p.target.checked)}),"Remember me"]}),i.jsx("a",{href:"#",className:"login-page__forgot",onClick:p=>p.preventDefault(),children:"Forgot Password?"})]}),i.jsx("button",{type:"submit",className:"login-page__button",children:"Sign In"})]}),i.jsx("div",{className:"login-page__or-divider",children:"or"}),i.jsxs("button",{type:"button",className:"login-page__google-btn",children:[i.jsxs("svg",{className:"login-page__google-icon",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:[i.jsx("path",{d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z",fill:"#4285F4"}),i.jsx("path",{d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",fill:"#34A853"}),i.jsx("path",{d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",fill:"#FBBC05"}),i.jsx("path",{d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",fill:"#EA4335"})]}),"Continue with Google"]}),i.jsx("hr",{className:"login-page__divider-line"}),i.jsxs("p",{className:"login-page__footer",children:["Don't have an account?"," ",i.jsx("a",{href:"#",className:"login-page__signup",onClick:p=>{p.preventDefault(),e()},children:"Sign Up"})]})]})})]})]})},Rp=({onSwitchToLogin:e,onSwitchToLanding:t})=>{const[r,n]=S.useState(""),[o,a]=S.useState(""),[l,s]=S.useState(""),[c,d]=S.useState(""),[v,x]=S.useState(""),[f,_]=S.useState(!1),[b,k]=S.useState(!1),[E,p]=S.useState(!1),[u,g]=S.useState(!1);S.useEffect(()=>{const m=setTimeout(()=>g(!0),50);return()=>clearTimeout(m)},[]);const h=m=>{if(m.preventDefault(),x(""),!r.trim()||!o.trim()||!l.trim()||!c.trim()){x("Please fill in all required fields.");return}if(l!==c){x("Passwords do not match.");return}if(!E){x("Please agree to the Terms & Conditions.");return}},j=[{icon:"home",text:"Boutique Stays"},{icon:"heart",text:"Professional Care"},{icon:"smile",text:"Happy Tails"}];return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
      `}),i.jsxs("div",{className:"signup-page",children:[i.jsxs("div",{className:"signup-page__left",onClick:t,style:{cursor:"pointer"},children:[i.jsxs("div",{className:"signup-page__blobs",children:[i.jsx("div",{className:"signup-page__blob signup-page__blob--1"}),i.jsx("div",{className:"signup-page__blob signup-page__blob--2"}),i.jsx("div",{className:"signup-page__blob signup-page__blob--3"})]}),i.jsxs("div",{className:"signup-page__logo-wrap",children:[i.jsx("img",{src:"/logo.png",alt:"Pawsitive Logo",className:"signup-page__logo"}),i.jsx("p",{className:"signup-page__tagline",children:"Where Every Paw is Family"})]}),i.jsx("div",{className:"signup-page__features",children:j.map((m,y)=>i.jsxs("div",{className:"signup-page__feature",children:[i.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[m.icon==="home"&&i.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),m.icon==="home"&&i.jsx("polyline",{points:"9 22 9 12 15 12 15 22"}),m.icon==="heart"&&i.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"}),m.icon==="smile"&&i.jsx("circle",{cx:"12",cy:"12",r:"10"}),m.icon==="smile"&&i.jsx("path",{d:"M8 14s1.5 2 4 2 4-2 4-2"}),m.icon==="smile"&&i.jsx("line",{x1:"9",y1:"9",x2:"9.01",y2:"9"}),m.icon==="smile"&&i.jsx("line",{x1:"15",y1:"9",x2:"15.01",y2:"9"})]}),m.text]},y))})]}),i.jsx("div",{className:"signup-page__right",children:i.jsxs("div",{className:`signup-page__card ${u?"is-loaded":""}`,children:[i.jsx("button",{className:"signup-page__back",onClick:t,"aria-label":"Go back",children:i.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),i.jsx("polyline",{points:"12 19 5 12 12 5"})]})}),i.jsxs("div",{className:"signup-page__header",children:[i.jsx("h2",{className:"signup-page__title",children:"Create Account"}),i.jsx("p",{className:"signup-page__subtitle",children:"Join the Pawsitive family today"})]}),i.jsxs("form",{onSubmit:h,className:"signup-page__form",children:[v&&i.jsx("div",{className:"signup-page__error",children:v}),i.jsxs("div",{className:"signup-page__field",children:[i.jsx("label",{className:"signup-page__field-label",children:"Email"}),i.jsxs("div",{className:"signup-page__field-inner",children:[i.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),i.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),i.jsx("input",{type:"email",placeholder:"Enter your email",className:"signup-page__field-input",value:r,onChange:m=>n(m.target.value)})]})]}),i.jsxs("div",{className:"signup-page__field",children:[i.jsx("label",{className:"signup-page__field-label",children:"Full Name"}),i.jsxs("div",{className:"signup-page__field-inner",children:[i.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),i.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),i.jsx("input",{type:"text",placeholder:"Enter your full name",className:"signup-page__field-input",value:o,onChange:m=>a(m.target.value)})]})]}),i.jsxs("div",{className:"signup-page__field",children:[i.jsx("label",{className:"signup-page__field-label",children:"Password"}),i.jsxs("div",{className:"signup-page__field-inner",children:[i.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),i.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),i.jsx("input",{type:f?"text":"password",placeholder:"Create a password",className:"signup-page__field-input",value:l,onChange:m=>s(m.target.value)}),i.jsx("svg",{className:"signup-page__field-toggle",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>_(!f),children:f?i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}),i.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24"}),i.jsx("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),i.jsx("path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),i.jsx("line",{x1:"2",x2:"22",y1:"2",y2:"22"})]})})]})]}),i.jsxs("div",{className:"signup-page__field",children:[i.jsx("label",{className:"signup-page__field-label",children:"Confirm Password"}),i.jsxs("div",{className:"signup-page__field-inner",children:[i.jsxs("svg",{className:"signup-page__field-icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"3",y:"11",width:"18",height:"11",rx:"2",ry:"2"}),i.jsx("path",{d:"M7 11V7a5 5 0 0 1 10 0v4"})]}),i.jsx("input",{type:b?"text":"password",placeholder:"Re-enter your password",className:"signup-page__field-input",value:c,onChange:m=>d(m.target.value)}),i.jsx("svg",{className:"signup-page__field-toggle",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",onClick:()=>k(!b),children:b?i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"}),i.jsx("circle",{cx:"12",cy:"12",r:"3"})]}):i.jsxs(i.Fragment,{children:[i.jsx("path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24"}),i.jsx("path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"}),i.jsx("path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"}),i.jsx("line",{x1:"2",x2:"22",y1:"2",y2:"22"})]})})]})]}),i.jsxs("div",{className:"signup-page__terms",children:[i.jsx("input",{type:"checkbox",className:"signup-page__terms-checkbox",checked:E,onChange:m=>p(m.target.checked)}),i.jsxs("span",{className:"signup-page__terms-text",children:["I agree to the ",i.jsx("a",{href:"#",onClick:m=>m.preventDefault(),children:"Terms & Conditions"})," and ",i.jsx("a",{href:"#",onClick:m=>m.preventDefault(),children:"Privacy Policy"})]})]}),i.jsx("button",{type:"submit",className:"signup-page__button",children:"Create Account"})]}),i.jsx("div",{className:"signup-page__or-divider",children:"or"}),i.jsxs("button",{type:"button",className:"signup-page__google-btn",children:[i.jsxs("svg",{className:"signup-page__google-icon",viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",children:[i.jsx("path",{d:"M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z",fill:"#4285F4"}),i.jsx("path",{d:"M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z",fill:"#34A853"}),i.jsx("path",{d:"M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z",fill:"#FBBC05"}),i.jsx("path",{d:"M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z",fill:"#EA4335"})]}),"Continue with Google"]}),i.jsx("hr",{className:"signup-page__divider-line"}),i.jsxs("p",{className:"signup-page__footer",children:["Already have an account?"," ",i.jsx("a",{href:"#",className:"signup-page__login",onClick:m=>{m.preventDefault(),e()},children:"Log In"})]})]})})]})]})},Ip=({onRequireAuth:e,onRequireSignUp:t,onGoToServices:r})=>{const n=[{name:"Vic Aquino",stars:5,text:"Diet Restrictions were followed, will definitely come back!"},{name:"Sally Tsui",stars:5,text:"Poppy can now do tricks!!! Thank you Pawsitive!"},{name:"Philip Gonzales",stars:5,text:"Always love the vets for taking care of my cats :)"},{name:"Patrick Guzman",stars:4,text:"My pet's essentials are bought here, can vouch!"},{name:"Romeo Jacobo",stars:5,text:"Booking services for my pets were quick and easy"},{name:"Troy Dela Cruz",stars:5,text:"Found my go-to groomers for my doggies !!!"}],o=[{title:"Pet Hotel & Daycare",image:"/pethotel.png",desc:"A cozy home away from home with premium boarding and supervised daily care.",icon:"hotel"},{title:"Pet Grooming",image:"/petgrooming.png",desc:"Professional grooming to keep your pets looking and feeling their best.",icon:"groom"},{title:"Pet Training",image:"/pettraining.png",desc:"Expert trainers using positive reinforcement for lasting good behavior.",icon:"train"},{title:"Vet Consultation",image:"/vetconsultation.png",desc:"Licensed veterinarians providing compassionate, expert medical care.",icon:"vet"},{title:"Pet Essentials",image:"/essentials.png",desc:"High-quality food, toys, and supplies curated for your pet's needs.",icon:"shop"}],a=[{src:"/gallery1.png",alt:"Happy dogs playing"},{src:"/gallery2.png",alt:"Cat grooming session"},{src:"/gallery3.png",alt:"Vet checking a puppy"},{src:"/gallery4.png",alt:"Pet training class"}],l=[{num:"01",title:"Book a Visit",desc:"Schedule online or walk in — we're ready when you are.",icon:"calendar"},{num:"02",title:"Drop Off Your Pet",desc:"Our team greets your furry friend with warmth and care.",icon:"heart"},{num:"03",title:"Enjoy Peace of Mind",desc:"Receive updates and pick up a happy, healthy companion.",icon:"check"}],s=m=>{const y=["#0b3c3f","#c9a96e","#164f52","#d4a843","#2a6b6e","#b08d55"];let N=0;for(let F=0;F<m.length;F++)N=m.charCodeAt(F)+((N<<5)-N);return y[Math.abs(N)%y.length]},c=m=>m.split(" ").map(y=>y[0]).join("").slice(0,2).toUpperCase(),d=[{image:"/promo.png",alt:"Grand Opening",heading:"Head's Up, Pawrents!",text:i.jsxs(i.Fragment,{children:["Paw's Up! The Wait is Over! Celebrate our Grand Opening with ",i.jsx("strong",{children:"exclusive deals, paw casting, and new learnings"})," — an unforgettable day your furry family can't miss!"]}),btnText:"Learn More"},{image:"/promo2.png",alt:"Summer Grooming Sale",heading:"Summer Glow-Up!",text:i.jsxs(i.Fragment,{children:["Beat the heat with our ",i.jsx("strong",{children:"Summer Grooming Package"})," — 20% off full spa treatments for dogs and cats all season long!"]}),btnText:"Book Now"},{image:"/promo3.png",alt:"Referral Rewards",heading:"Refer & Reward",text:i.jsxs(i.Fragment,{children:["Invite a fellow pawrent and you both get ",i.jsx("strong",{children:"₱500 off"})," your next visit. The more friends, the more savings!"]}),btnText:"Invite Friends"},{image:"/promo4.png",alt:"Pawtel Weekend Stay",heading:"Weekend Paw-cation",text:i.jsxs(i.Fragment,{children:["Leave your worries behind! Enjoy a ",i.jsx("strong",{children:"free wellness check"})," with every 2-night stay at Pawtel this month."]}),btnText:"Reserve a Room"}],[v,x]=S.useState(0),[f,_]=S.useState(!0),[b,k]=S.useState(0),E=[{icon:"heart",title:"A Space that Feels Safe and Familiar",content:"We maintain our facility as a calm and welcoming space for pets to relax, play, and socialize on a steady routine."},{icon:"star",title:"A Lifestyle Destination for Pet Owners",content:"Our vision is to build a holistic and experience-driven place where pawbabies can spend meaningful time with our team and other pets. In the future, Pawsitive plans to expand with new experiences including transport service, wellness upgrades, and a companion lounge for pet owners."},{icon:"user",title:"A Capable Team They Can Rely On",content:"Our entire Pawsitive team cares for each furbaby with patience, attention, and genuine warmth. Whether it's routine care or more specific needs, the staff puts their best foot forward with joy and confidence."},{icon:"leaf",title:'A "Wellbeing First" Philosophy',content:"Everything we do begins with your pet's wellbeing. We follow consistent care and prioritize safety protocols, as well as keep pet owners updated should any concern arise."}],p=[...d,d[0]],u=()=>{x(m=>m>=d.length?m:m+1)};S.useEffect(()=>{const m=setInterval(u,5e3);return()=>clearInterval(m)},[]),S.useEffect(()=>{if(v===d.length){const m=setTimeout(()=>{_(!1),x(0)},500);return()=>clearTimeout(m)}},[v]),S.useEffect(()=>{if(!f){const m=setTimeout(()=>{_(!0)},50);return()=>clearTimeout(m)}},[f]);const g=S.useRef([]);S.useEffect(()=>{const m=new IntersectionObserver(y=>{y.forEach(N=>{N.isIntersecting&&N.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return g.current.forEach(y=>y&&m.observe(y)),()=>m.disconnect()},[]);const h=m=>{m&&!g.current.includes(m)&&g.current.push(m)},j=v%d.length;return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
          background: linear-gradient(135deg, var(--teal), var(--teal-light));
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
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.08);
          border-radius: var(--radius-md);
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s;
        }

        .landing-choose__item:hover {
          background: rgba(255,255,255,0.07);
          border-color: rgba(255,255,255,0.12);
        }

        .landing-choose__item--open {
          background: rgba(255,255,255,0.08);
          border-color: rgba(201,169,110,0.25);
        }

        .landing-choose__header {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
        }

        .landing-choose__icon {
          width: 40px;
          height: 40px;
          border-radius: 12px;
          background: rgba(201,169,110,0.15);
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
          color: rgba(255,255,255,0.4);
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
          font-family: Georgia, serif;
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
      `}),i.jsxs("div",{className:"landing-page",children:[i.jsxs("section",{className:"landing-hero",children:[i.jsxs("div",{className:"landing-hero__bg-decorations",children:[i.jsx("div",{className:"hero-blob hero-blob--1"}),i.jsx("div",{className:"hero-blob hero-blob--2"}),i.jsx("span",{className:"hero-paw hero-paw--1",children:"🐾"}),i.jsx("span",{className:"hero-paw hero-paw--2",children:"🐾"}),i.jsx("span",{className:"hero-paw hero-paw--3",children:"🐾"}),i.jsx("span",{className:"hero-paw hero-paw--4",children:"🐾"})]}),i.jsxs("div",{className:"landing-hero__container",children:[i.jsxs("div",{className:"landing-hero__content",children:[i.jsxs("div",{className:"landing-hero__badge",children:[i.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"currentColor",children:i.jsx("path",{d:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"})}),"Trusted by 500+ Pawrents in Makati"]}),i.jsxs("h1",{className:"landing-hero__title",children:["Where Pets are ",i.jsx("span",{children:"Treasured"})," Like Family"]}),i.jsx("p",{className:"landing-hero__tagline",children:"All-in-one pet care in Makati City"}),i.jsx("p",{className:"landing-hero__subheading",children:"Grooming, daycare, hotel stays, training, vet consultations, and premium essentials — everything your furry family deserves under one roof."}),i.jsxs("div",{className:"landing-hero__btn-group",children:[i.jsxs("button",{className:"landing-hero__btn",onClick:r,children:["Explore Services",i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})]}),i.jsx("button",{className:"landing-hero__btn landing-hero__btn--outline","data-require-auth":"true",children:"Book a Visit"})]})]}),i.jsxs("div",{className:"landing-hero__visual",children:[i.jsx("div",{className:"hero-image-ring",children:i.jsx("img",{src:"/logo.png",alt:"Happy pet",onError:m=>{m.target.style.display="none"}})}),i.jsxs("div",{className:"hero-float-card hero-float-card--1",children:[i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"#c9a96e"},children:i.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),"4.9 Rating"]}),i.jsxs("div",{className:"hero-float-card hero-float-card--2",children:[i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"#c9a96e"},children:i.jsx("polyline",{points:"20 6 9 17 4 12"})}),"Verified Care"]})]})]}),i.jsxs("div",{className:"hero-scroll",children:[i.jsx("div",{className:"hero-scroll__dot"}),i.jsx("span",{children:"Scroll to explore"})]})]}),i.jsx("div",{className:"trust-bar",children:i.jsxs("div",{className:"trust-bar__container",children:[i.jsxs("div",{className:"trust-bar__item",children:[i.jsxs("div",{className:"trust-bar__number",children:["500",i.jsx("span",{children:"+"})]}),i.jsx("div",{className:"trust-bar__label",children:"Happy Pets"})]}),i.jsxs("div",{className:"trust-bar__item",children:[i.jsx("div",{className:"trust-bar__number",children:"5"}),i.jsx("div",{className:"trust-bar__label",children:"Expert Services"})]}),i.jsxs("div",{className:"trust-bar__item",children:[i.jsx("div",{className:"trust-bar__number",children:"4.9"}),i.jsx("div",{className:"trust-bar__label",children:"Average Rating"})]}),i.jsxs("div",{className:"trust-bar__item",children:[i.jsxs("div",{className:"trust-bar__number",children:["24",i.jsx("span",{children:"/7"})]}),i.jsx("div",{className:"trust-bar__label",children:"Care Available"})]})]})}),i.jsxs("section",{className:"landing-promo",children:[i.jsxs("div",{className:"section-header",children:[i.jsx("div",{className:"section-label",children:"Special Offers"}),i.jsx("h2",{className:"section-header__title",children:"Latest Promotions"}),i.jsx("p",{className:"section-header__subtitle",children:"Exclusive deals and events for our beloved pawrents."})]}),i.jsxs("div",{className:"landing-promo__slider",children:[i.jsx("div",{className:"landing-promo__track",style:{transform:`translateX(-${v*100}%)`,transition:f?"transform 0.5s ease":"none"},children:p.map((m,y)=>i.jsxs("div",{className:"landing-promo__slide",children:[i.jsx("div",{className:"landing-promo__image-wrap",children:i.jsx("img",{src:m.image,alt:m.alt,className:"landing-promo__image",onError:N=>{N.target.style.display="none"}})}),i.jsxs("div",{className:"landing-promo__content",children:[i.jsx("h3",{className:"landing-promo__heading",children:m.heading}),i.jsx("p",{className:"landing-promo__text",children:m.text}),i.jsxs("button",{className:"landing-promo__btn",onClick:r,children:[m.btnText,i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]},y))}),i.jsx("button",{className:"landing-promo__arrow",onClick:u,"aria-label":"Next promotion",children:i.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})}),i.jsx("div",{className:"landing-promo__dots",children:d.map((m,y)=>i.jsx("button",{className:`landing-promo__dot ${y===j?"landing-promo__dot--active":""}`,onClick:()=>x(y),"aria-label":`Go to promotion ${y+1}`},y))})]})]}),i.jsxs("section",{className:"landing-about",ref:h,children:[i.jsx("div",{className:"landing-about__image-wrap",children:i.jsx("img",{src:"/comfort-cat.png",alt:"Cat in Pawsitive condo",className:"landing-about__image",onError:m=>{m.target.style.display="none"}})}),i.jsxs("div",{className:"landing-about__content",children:[i.jsx("div",{className:"section-label",children:"About Us"}),i.jsxs("h2",{className:"landing-about__title",children:["At Pawsitive, ",i.jsx("span",{children:"comfort"})," comes first."]}),i.jsxs("p",{className:"landing-about__text",children:["It's a ",i.jsx("strong",{children:"safe and welcoming place"})," where pawbabies can stay, play, and receive professional care. From our boutique Pet Hotel and active Daycare to expert Grooming, Hands-on Training, and essential Pet Supplies."]}),i.jsxs("p",{className:"landing-about__text",children:["They're looked after in a way that ",i.jsx("strong",{children:"feels like home"}),", even when you're away."]}),i.jsxs("div",{className:"landing-about__features",children:[i.jsxs("div",{className:"about-feature",children:[i.jsx("span",{className:"about-feature__icon",children:i.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("polyline",{points:"20 6 9 17 4 12"})})}),"Licensed & insured facility"]}),i.jsxs("div",{className:"about-feature",children:[i.jsx("span",{className:"about-feature__icon",children:i.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("polyline",{points:"20 6 9 17 4 12"})})}),"Experienced veterinary staff"]}),i.jsxs("div",{className:"about-feature",children:[i.jsx("span",{className:"about-feature__icon",children:i.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("polyline",{points:"20 6 9 17 4 12"})})}),"Daily photo & video updates"]})]}),i.jsxs("button",{className:"landing-about__btn",onClick:r,children:["View All Services",i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]}),i.jsxs("section",{className:"landing-about",style:{background:"var(--white)"},ref:h,children:[i.jsxs("div",{className:"landing-about__content",children:[i.jsx("div",{className:"section-label",children:"Our Promise"}),i.jsxs("h2",{className:"landing-about__title",children:["Our ",i.jsx("span",{children:"Esteemed"})," Guests"]}),i.jsxs("p",{className:"landing-about__text",children:["Every pet who walks through our doors is a ",i.jsx("strong",{children:"beloved companion"})," that deserves the same ",i.jsx("strong",{children:"comfort, attention, and care"})," as a family member would."]}),i.jsxs("p",{className:"landing-about__text",children:["Have your furbaby stay, play, learn, and relax in a space that feels just right — ",i.jsx("strong",{children:"so you can have peace of mind, too."})]}),i.jsxs("button",{className:"landing-about__btn",onClick:r,children:["Meet the Team",i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]}),i.jsx("div",{className:"landing-about__image-wrap",children:i.jsx("img",{src:"/esteemed-guest.png",alt:"Happy pet at Pawsitive",className:"landing-about__image",onError:m=>{m.target.style.display="none"}})})]}),i.jsx("section",{className:"landing-services",children:i.jsxs("div",{className:"landing-services__container",children:[i.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[i.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"What We Offer"}),i.jsx("h2",{className:"section-header__title",children:"Our Services"}),i.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Everything your furry friend needs under one roof — from grooming to vet care."})]}),i.jsx("div",{className:"services-grid",children:o.map((m,y)=>i.jsxs("div",{className:"service-card reveal",ref:h,onClick:r,style:{cursor:"pointer"},children:[i.jsx("div",{className:"service-card__badge",children:i.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",style:{color:"var(--gold)"},children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})}),i.jsx("div",{className:"service-card__image-wrap",children:i.jsx("img",{src:m.image,alt:m.title,className:"service-card__image",onError:N=>{N.target.style.display="none"}})}),i.jsxs("div",{className:"service-card__body",children:[i.jsx("h4",{className:"service-card__title",children:m.title}),i.jsx("p",{className:"service-card__text",children:m.desc}),i.jsxs("div",{className:"service-card__footer",children:[i.jsx("span",{children:"Learn more"}),i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]},y))})]})}),i.jsx("section",{className:"landing-choose",children:i.jsxs("div",{className:"landing-choose__container",children:[i.jsx("h2",{className:"landing-choose__title",children:"Why Pet Owners Choose Us"}),i.jsx("div",{className:"landing-choose__list",children:E.map((m,y)=>i.jsxs("div",{className:`landing-choose__item ${b===y?"landing-choose__item--open":""}`,onClick:()=>k(b===y?-1:y),children:[i.jsxs("div",{className:"landing-choose__header",children:[i.jsxs("span",{className:"landing-choose__icon",children:[m.icon==="heart"&&i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),m.icon==="star"&&i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})}),m.icon==="user"&&i.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"}),i.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),m.icon==="leaf"&&i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("path",{d:"M12 22c4.97 0 9-3.58 9-8 0-2.55-1.23-4.82-3.15-6.33A6.73 6.73 0 0 0 15 2a6.6 6.6 0 0 0-3 3.24A6.6 6.6 0 0 0 9 2a6.73 6.73 0 0 0-2.85 5.67C4.23 9.18 3 11.45 3 14c0 4.42 4.03 8 9 8z"})})]}),i.jsx("span",{className:"landing-choose__heading",children:m.title}),i.jsx("svg",{className:"landing-choose__arrow",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("polyline",{points:"6 9 12 15 18 9"})})]}),i.jsx("div",{className:"landing-choose__body",children:i.jsx("p",{className:"landing-choose__text",children:m.content})})]},y))})]})}),i.jsxs("section",{className:"landing-steps",children:[i.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[i.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"Simple Process"}),i.jsx("h2",{className:"section-header__title",children:"How It Works"}),i.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Three easy steps to give your pet the care they deserve."})]}),i.jsx("div",{className:"steps-grid",children:l.map((m,y)=>i.jsxs("div",{className:"step-card reveal",ref:h,children:[i.jsx("div",{className:"step-card__num",children:m.num}),i.jsxs("div",{className:"step-card__icon",children:[m.icon==="calendar"&&i.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),i.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),i.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),i.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),m.icon==="heart"&&i.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})}),m.icon==="check"&&i.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("polyline",{points:"20 6 9 17 4 12"})})]}),i.jsx("h4",{className:"step-card__title",children:m.title}),i.jsx("p",{className:"step-card__desc",children:m.desc})]},y))})]}),i.jsx("section",{className:"landing-gallery",children:i.jsxs("div",{className:"landing-gallery__container",children:[i.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[i.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"Moments"}),i.jsx("h2",{className:"section-header__title",children:"Pawsitive's Gallery"}),i.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Snapshots of joy, care, and tail-wagging moments at our facility."})]}),i.jsxs("div",{className:"gallery-masonry",children:[i.jsxs("div",{className:"gallery-item gallery-item--large",children:[i.jsx("img",{src:a[0].src,alt:a[0].alt,onError:m=>{m.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),i.jsx("span",{className:"gallery-item__label",children:a[0].alt})]}),i.jsxs("div",{className:"gallery-item",children:[i.jsx("img",{src:a[1].src,alt:a[1].alt,onError:m=>{m.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),i.jsx("span",{className:"gallery-item__label",children:a[1].alt})]}),i.jsxs("div",{className:"gallery-item",children:[i.jsx("img",{src:a[2].src,alt:a[2].alt,onError:m=>{m.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),i.jsx("span",{className:"gallery-item__label",children:a[2].alt})]}),i.jsxs("div",{className:"gallery-item",children:[i.jsx("img",{src:a[3].src,alt:a[3].alt,onError:m=>{m.target.parentNode.style.background="linear-gradient(135deg, #ddd, #ccc)"}}),i.jsx("span",{className:"gallery-item__label",children:a[3].alt})]})]})]})}),i.jsxs("section",{className:"landing-feedback",children:[i.jsxs("div",{className:"section-header",style:{textAlign:"center"},children:[i.jsx("div",{className:"section-label",style:{justifyContent:"center"},children:"Testimonials"}),i.jsx("h2",{className:"section-header__title",children:"What Pawrents Say"}),i.jsx("p",{className:"section-header__subtitle",style:{margin:"0 auto"},children:"Real stories from real pet owners who trust Pawsitive."})]}),i.jsx("div",{className:"feedback-grid",children:n.map((m,y)=>i.jsxs("div",{className:"feedback-card reveal",ref:h,children:[i.jsx("span",{className:"feedback-card__quote",children:'"'}),i.jsxs("div",{className:"feedback-card__header",children:[i.jsx("div",{className:"feedback-card__avatar",style:{backgroundColor:s(m.name)},children:c(m.name)}),i.jsxs("div",{className:"feedback-card__info",children:[i.jsx("span",{className:"feedback-card__name",children:m.name}),i.jsx("div",{className:"feedback-card__stars",children:Array.from({length:5}).map((N,F)=>i.jsx("svg",{className:"feedback-card__star",viewBox:"0 0 24 24",fill:F<m.stars?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",children:i.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})},F))})]})]}),i.jsx("p",{className:"feedback-card__text",children:m.text})]},y))})]}),i.jsxs("section",{className:"landing-maps",children:[i.jsx("h2",{className:"landing-maps__title",children:"Check us in Google Maps"}),i.jsx("iframe",{className:"landing-maps__frame",src:"https://maps.google.com/maps?q=Pawsitive+Makati+City&t=k&z=17&ie=UTF8&iwloc=&output=embed",title:"Pawsitive Makati City Location",allowFullScreen:!0,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),i.jsxs("a",{className:"landing-maps__link",href:"https://maps.app.goo.gl/v4FNhWtxSbP2wMyy5",target:"_blank",rel:"noopener noreferrer",children:[i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),i.jsx("polyline",{points:"15 3 21 3 21 9"}),i.jsx("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),"Open in Google Maps"]})]}),i.jsx("section",{className:"landing-cta",children:i.jsxs("div",{className:"landing-cta__content",children:[i.jsx("h2",{className:"landing-cta__title",children:"Ready to get started?"}),i.jsx("p",{className:"landing-cta__text",children:"Join hundreds of happy pawrents who trust Pawsitive with their beloved companions. Your pet's happiness is just a click away."}),i.jsxs("button",{className:"landing-cta__btn",onClick:t,children:["Create an Account",i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})})]})]})},Fp=({onSwitchToLanding:e})=>{const t=[{key:"pawlor",title:"Pawlor",desc:"Pet Grooming",longDesc:"Professional grooming services including baths, haircuts, nail trimming, and ear cleaning to keep your pets looking and feeling their best.",icon:"groom",img:"/petgrooming.png",features:["Full Spa Treatment","Breed-Specific Styling","Nail & Ear Care"]},{key:"pawtel",title:"Pawtel",desc:"Pet Hotel & Daycare",longDesc:"A cozy home away from home with premium boarding suites, supervised play areas, and 24/7 staff monitoring for your peace of mind.",icon:"hotel",img:"/pethotel.png",features:["Private Suites","Supervised Playtime","24/7 Monitoring"]},{key:"pawvide",title:"Pawvide",desc:"Pet Essentials",longDesc:"High-quality food, toys, accessories, and supplies carefully curated to meet every pet's unique needs and preferences.",icon:"shop",img:"/essentials.png",features:["Premium Food","Toys & Accessories","Health Supplements"]},{key:"pawprint",title:"Pawcademy",desc:"Pet Training",longDesc:"Expert trainers using positive reinforcement techniques to teach obedience, socialization, and fun tricks for lasting good behavior.",icon:"train",img:"/pettraining.png",features:["Obedience Training","Socialization","Trick Classes"]},{key:"vet",title:"Vet Consultations",desc:"Consultations & Vaccinations",longDesc:"Licensed veterinarians providing compassionate medical care, routine check-ups, vaccinations, and health consultations.",icon:"vet",img:"/vetconsultation.png",features:["Routine Check-ups","Vaccinations","Health Certificates"]}],r=S.useRef([]);S.useEffect(()=>{const a=new IntersectionObserver(l=>{l.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return r.current.forEach(l=>l&&a.observe(l)),()=>a.disconnect()},[]);const n=a=>{a&&!r.current.includes(a)&&r.current.push(a)},o=a=>{switch(a){case"groom":return i.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("circle",{cx:"6",cy:"6",r:"3"}),i.jsx("circle",{cx:"6",cy:"18",r:"3"}),i.jsx("line",{x1:"20",y1:"4",x2:"8.12",y2:"15.88"}),i.jsx("line",{x1:"14.47",y1:"14.48",x2:"20",y2:"20"}),i.jsx("line",{x1:"8.12",y1:"8.12",x2:"12",y2:"12"})]});case"hotel":return i.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}),i.jsx("polyline",{points:"9 22 9 12 15 12 15 22"})]});case"shop":return i.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"}),i.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),i.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]});case"train":return i.jsxs("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("circle",{cx:"12",cy:"12",r:"10"}),i.jsx("path",{d:"M8 12h8"}),i.jsx("path",{d:"M12 8v8"})]});case"vet":return i.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("path",{d:"M22 12h-4l-3 9L9 3l-3 9H2"})});default:return null}};return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
      `}),i.jsxs("div",{className:"services-page",children:[i.jsxs("section",{className:"services-hero",children:[i.jsxs("div",{className:"services-hero__bg",children:[i.jsx("div",{className:"services-hero__blob services-hero__blob--1"}),i.jsx("div",{className:"services-hero__blob services-hero__blob--2"})]}),i.jsxs("div",{className:"services-hero__content",children:[i.jsxs("div",{className:"services-hero__label",children:[i.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"currentColor",children:i.jsx("path",{d:"M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"})}),"Premium Pet Care"]}),i.jsxs("h1",{className:"services-hero__title",children:["Our ",i.jsx("span",{children:"Services"})]}),i.jsx("p",{className:"services-hero__subtitle",children:"Everything your furry friend needs under one roof — delivered with expertise, compassion, and genuine love."})]})]}),i.jsx("main",{className:"services-content",children:i.jsx("div",{className:"services-grid",children:t.map((a,l)=>i.jsxs("div",{className:`service-card reveal reveal-delay-${l%3+1}`,ref:n,children:[i.jsxs("div",{className:"service-card__image-wrap",children:[i.jsx("img",{src:a.img,alt:a.title,className:"service-card__image",onError:s=>{s.target.style.display="none"}}),i.jsx("div",{className:"service-card__icon-float",children:o(a.icon)})]}),i.jsxs("div",{className:"service-card__body",children:[i.jsx("h3",{className:"service-card__title",children:a.title}),i.jsx("p",{className:"service-card__desc",children:a.desc}),i.jsx("p",{className:"service-card__text",children:a.longDesc}),i.jsx("div",{className:"service-card__features",children:a.features.map((s,c)=>i.jsxs("div",{className:"service-feature",children:[i.jsx("span",{className:"service-feature__dot"}),s]},c))}),i.jsxs("button",{className:"service-card__btn","data-require-auth":"true",children:["Book a Visit",i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]},a.key))})}),i.jsx("section",{className:"services-cta",children:i.jsxs("div",{className:"services-cta__content",children:[i.jsx("h2",{className:"services-cta__title",children:"Not sure which service?"}),i.jsx("p",{className:"services-cta__text",children:"Our team is happy to help you find the perfect care plan for your beloved companion."}),i.jsxs("button",{className:"services-cta__btn","data-require-auth":"true",children:["Book a Consultation",i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})})]})]})},Op=["All","Pawvide Fresh Pet Meals","Pawvide Freeze-Dried Treats","Pawvide Pet Food Boosters"],Ap=[{value:"default",label:"Featured"},{value:"price-low",label:"Price: Low to High"},{value:"price-high",label:"Price: High to Low"},{value:"name-az",label:"Name: A to Z"},{value:"name-za",label:"Name: Z to A"}],Bp=[{id:1,name:"Blue Wilderness Treats",price:18,rating:5,image:"/products/treats1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:2,name:"Pet Feeding Tray",price:18,rating:5,image:"/products/tray1.png",badge:"New",category:"Pawvide Pet Food Boosters"},{id:3,name:"Whimzees Dental Chews",price:18,rating:5,image:"/products/chews1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:4,name:"Grain-Free Wet Food",price:18,rating:5,image:"/products/wetfood1.png",badge:"Sale",category:"Pawvide Fresh Pet Meals"},{id:5,name:"Organic Training Bites",price:18,rating:5,image:"/products/bites1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:6,name:"Love Corn Crunch",price:18,rating:5,image:"/products/crunch1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:7,name:"Premium Wet Food Tub",price:18,rating:5,image:"/products/wetfood2.png",badge:"Sale",category:"Pawvide Fresh Pet Meals"},{id:8,name:"Mini Jerky Strips",price:18,rating:5,image:"/products/jerky1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:9,name:"Salmon Meal Pouch",price:22,rating:5,image:"/products/salmon1.png",badge:"New",category:"Pawvide Fresh Pet Meals"},{id:10,name:"Beef Broth Topper",price:14,rating:5,image:"/products/broth1.png",badge:null,category:"Pawvide Pet Food Boosters"},{id:11,name:"Chicken Freeze-Dried Bites",price:20,rating:5,image:"/products/chicken1.png",badge:null,category:"Pawvide Freeze-Dried Treats"},{id:12,name:"Nutrient Powder",price:16,rating:5,image:"/products/powder1.png",badge:"Sale",category:"Pawvide Pet Food Boosters"}],Dp=({rating:e})=>i.jsxs("div",{className:"product-card__stars",children:[[...Array(5)].map((t,r)=>i.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:r<e?"#c9a96e":"none",stroke:r<e?"#c9a96e":"#ccc",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"})},r)),i.jsxs("span",{className:"product-card__rating-count",children:["(",e,".0)"]})]}),Up=({onAddToCart:e})=>{const[t,r]=S.useState("All"),[n,o]=S.useState(""),[a,l]=S.useState("default"),[s,c]=S.useState(""),[d,v]=S.useState(""),[x,f]=S.useState(new Set),[_,b]=S.useState(!1);S.useEffect(()=>{const h=()=>{window.innerWidth>1024&&b(!1)};return window.addEventListener("resize",h),()=>window.removeEventListener("resize",h)},[]);const k=S.useMemo(()=>{let h=[...Bp];if(t!=="All"&&(h=h.filter(y=>y.category===t)),n.trim()){const y=n.toLowerCase();h=h.filter(N=>N.name.toLowerCase().includes(y))}const j=parseFloat(s),m=parseFloat(d);switch(isNaN(j)||(h=h.filter(y=>y.price>=j)),isNaN(m)||(h=h.filter(y=>y.price<=m)),a){case"price-low":h.sort((y,N)=>y.price-N.price);break;case"price-high":h.sort((y,N)=>N.price-y.price);break;case"name-az":h.sort((y,N)=>y.name.localeCompare(N.name));break;case"name-za":h.sort((y,N)=>N.name.localeCompare(y.name));break}return h},[t,n,a,s,d]),E=[];t!=="All"&&E.push({type:"category",label:t}),n.trim()&&E.push({type:"search",label:`Search: "${n}"`}),s&&E.push({type:"min",label:`Min: $${s}`}),d&&E.push({type:"max",label:`Max: $${d}`});const p=()=>{r("All"),o(""),c(""),v("")},u=S.useRef([]);S.useEffect(()=>{const h=new IntersectionObserver(j=>{j.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return u.current.forEach(j=>j&&h.observe(j)),()=>h.disconnect()},[k]);const g=h=>{h&&!u.current.includes(h)&&u.current.push(h)};return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
      `}),i.jsxs("div",{className:"shop-page",children:[i.jsxs("section",{className:"shop-hero",children:[i.jsxs("div",{className:"shop-hero__bg",children:[i.jsx("div",{className:"shop-hero__blob shop-hero__blob--1"}),i.jsx("div",{className:"shop-hero__blob shop-hero__blob--2"})]}),i.jsxs("div",{className:"shop-hero__content",children:[i.jsx("div",{className:"shop-hero__label",children:"Premium Essentials"}),i.jsxs("h1",{className:"shop-hero__title",children:["Pet ",i.jsx("span",{children:"Shop"})]}),i.jsx("p",{className:"shop-hero__subtitle",children:"High-quality food, treats, and supplies curated for your furry family."})]})]}),i.jsxs("main",{className:"shop-content",children:[i.jsxs("div",{className:"shop-topbar",children:[i.jsxs("div",{className:"shop-search-bar",children:[i.jsxs("div",{className:"shop-search",children:[i.jsx("span",{className:"shop-search__icon",children:i.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("circle",{cx:"11",cy:"11",r:"8"}),i.jsx("line",{x1:"21",y1:"21",x2:"16.65",y2:"16.65"})]})}),i.jsx("input",{className:"shop-search__input",type:"text",placeholder:"Search products...",value:n,onChange:h=>o(h.target.value)})]}),i.jsx("span",{className:"shop-search__divider"}),i.jsxs("div",{className:"shop-sort",children:[i.jsx("select",{className:"shop-sort__select",value:a,onChange:h=>l(h.target.value),children:Ap.map(h=>i.jsx("option",{value:h.value,children:h.label},h.value))}),i.jsx("span",{className:"shop-sort__arrow",children:i.jsx("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("polyline",{points:"6 9 12 15 18 9"})})})]})]}),i.jsxs("button",{className:"shop-mobile-filter-btn",onClick:()=>b(h=>!h),"aria-label":"Toggle filters",children:[i.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"4",y1:"21",x2:"4",y2:"14"}),i.jsx("line",{x1:"4",y1:"10",x2:"4",y2:"3"}),i.jsx("line",{x1:"12",y1:"21",x2:"12",y2:"12"}),i.jsx("line",{x1:"12",y1:"8",x2:"12",y2:"3"}),i.jsx("line",{x1:"20",y1:"21",x2:"20",y2:"16"}),i.jsx("line",{x1:"20",y1:"12",x2:"20",y2:"3"}),i.jsx("line",{x1:"1",y1:"14",x2:"7",y2:"14"}),i.jsx("line",{x1:"9",y1:"8",x2:"15",y2:"8"}),i.jsx("line",{x1:"17",y1:"16",x2:"23",y2:"16"})]}),"Filters"]})]}),i.jsxs("div",{className:"shop-layout",children:[i.jsx("aside",{className:`shop-sidebar ${_?"shop-sidebar--open":""}`,children:i.jsxs("div",{className:"shop-sidebar__panel",children:[i.jsxs("div",{className:"shop-sidebar__section",children:[i.jsx("h2",{className:"shop-sidebar__title",children:"Categories"}),i.jsx("ul",{className:"shop-sidebar__list",children:Op.map(h=>i.jsxs("li",{className:`shop-sidebar__item ${t===h?"shop-sidebar__item--active":""}`,onClick:()=>r(h),children:[i.jsx("span",{className:"shop-sidebar__radio",children:i.jsx("span",{className:"shop-sidebar__radio-inner"})}),h]},h))})]}),i.jsxs("div",{className:"shop-sidebar__section",children:[i.jsx("h2",{className:"shop-sidebar__title",children:"Price Range"}),i.jsx("div",{className:"shop-sidebar__price-wrap",children:i.jsxs("div",{className:"shop-sidebar__price-row",children:[i.jsx("input",{className:"shop-sidebar__price-input",type:"number",placeholder:"Min",min:"0",value:s,onChange:h=>c(h.target.value)}),i.jsx("span",{className:"shop-sidebar__price-dash",children:"–"}),i.jsx("input",{className:"shop-sidebar__price-input",type:"number",placeholder:"Max",min:"0",value:d,onChange:h=>v(h.target.value)})]})})]})]})}),i.jsxs("div",{className:"products-area",children:[i.jsxs("div",{className:"products-meta",children:[i.jsxs("p",{className:"products-count",children:[i.jsx("span",{children:k.length})," product",k.length!==1?"s":""," found"]}),E.length>0&&i.jsxs("div",{className:"active-filters",children:[E.map((h,j)=>i.jsxs("button",{className:"filter-chip",onClick:()=>{h.type==="category"&&r("All"),h.type==="search"&&o(""),h.type==="min"&&c(""),h.type==="max"&&v("")},children:[h.label,i.jsxs("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"18",y1:"6",x2:"6",y2:"18"}),i.jsx("line",{x1:"6",y1:"6",x2:"18",y2:"18"})]})]},j)),i.jsx("button",{className:"filter-chip filter-chip--clear",onClick:p,children:"Clear all"})]})]}),k.length===0?i.jsxs("div",{className:"products-empty",children:[i.jsx("p",{className:"products-empty__title",children:"No products found"}),i.jsx("p",{children:"Try adjusting your search or filters."})]}):i.jsx("div",{className:"products-grid",children:k.map((h,j)=>i.jsxs("div",{className:`product-card reveal reveal-delay-${j%3+1}`,ref:g,children:[i.jsxs("div",{className:"product-card__image-wrap",children:[i.jsx("img",{src:h.image,alt:h.name,onError:m=>{m.target.style.display="none";const y=m.target.parentElement.querySelector(".product-card__placeholder");y&&(y.style.display="flex")}}),i.jsx("div",{className:"product-card__placeholder",style:{display:"none"},children:i.jsxs("svg",{width:"48",height:"48",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),i.jsx("circle",{cx:"12",cy:"7",r:"4"})]})}),h.badge&&i.jsx("span",{className:"product-card__badge",children:h.badge})]}),i.jsxs("div",{className:"product-card__body",children:[i.jsx("span",{className:"product-card__name",children:h.name}),i.jsx(Dp,{rating:h.rating}),i.jsxs("span",{className:"product-card__price",children:["$",h.price.toFixed(2)]}),i.jsxs("div",{className:"product-card__actions",children:[i.jsx("button",{className:"product-card__btn","data-require-auth":"true",children:"Add to Cart"}),i.jsx("button",{className:`product-card__wishlist ${x.has(h.id)?"product-card__wishlist--active":""}`,"data-require-auth":"true","aria-label":"Add to wishlist",children:i.jsx("svg",{width:"18",height:"18",viewBox:"0 0 24 24",fill:x.has(h.id)?"currentColor":"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("path",{d:"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"})})})]})]})]},h.id))})]})]})]})]})]})},Wp=({onSwitchToLanding:e,onSwitchToServices:t})=>{const[r,n]=S.useState("delivery"),o=[];return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
      `}),i.jsxs("div",{className:"cart-page",children:[i.jsxs("section",{className:"cart-hero",children:[i.jsxs("div",{className:"cart-hero__bg",children:[i.jsx("div",{className:"cart-hero__blob cart-hero__blob--1"}),i.jsx("div",{className:"cart-hero__blob cart-hero__blob--2"})]}),i.jsxs("div",{className:"cart-hero__content",children:[i.jsx("div",{className:"cart-hero__label",children:"Shopping"}),i.jsxs("h1",{className:"cart-hero__title",children:["Your ",i.jsx("span",{children:"Cart"})]}),i.jsx("p",{className:"cart-hero__subtitle",children:"Review your items and proceed to checkout when ready."})]})]}),i.jsxs("main",{className:"cart-content",children:[i.jsx("div",{className:"cart-card",children:o.length>0?o.map((l,s)=>i.jsxs("div",{className:"cart-item",children:[i.jsxs("div",{className:"cart-item__info",children:[i.jsx("div",{className:"cart-item__icon",children:i.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}),i.jsx("path",{d:"M3 6h18"}),i.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]})}),i.jsxs("div",{children:[i.jsx("p",{className:"cart-item__name",children:l.name}),i.jsxs("p",{className:"cart-item__qty",children:["Qty: ",l.qty]})]})]}),i.jsxs("span",{className:"cart-item__price",children:["₱",l.price.toLocaleString()]})]},s)):i.jsxs("div",{className:"cart-empty",children:[i.jsxs("svg",{className:"cart-empty__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"}),i.jsx("path",{d:"M3 6h18"}),i.jsx("path",{d:"M16 10a4 4 0 0 1-8 0"})]}),i.jsx("p",{className:"cart-empty__text",children:"Your cart is empty."}),i.jsx("p",{className:"cart-empty__hint",children:"Add items from our shop to get started."})]})}),i.jsxs("div",{className:"cart-summary",children:[i.jsxs("div",{className:"cart-summary__row",children:[i.jsxs("div",{className:"cart-options",children:[i.jsxs("label",{className:"cart-option",children:[i.jsx("input",{type:"radio",name:"delivery",value:"delivery",checked:r==="delivery",onChange:()=>n("delivery")}),"Delivery"]}),i.jsxs("label",{className:"cart-option",children:[i.jsx("input",{type:"radio",name:"delivery",value:"pickup",checked:r==="pickup",onChange:()=>n("pickup")}),"Pickup"]})]}),i.jsxs("div",{className:"cart-total",children:[i.jsx("span",{className:"cart-total__label",children:"Total"}),i.jsxs("span",{className:"cart-total__value",children:["₱",0 .toLocaleString()]})]})]}),i.jsx("hr",{className:"cart-divider"}),i.jsxs("div",{className:"cart-actions",children:[i.jsxs("button",{className:"cart-btn cart-btn--secondary",onClick:t,children:[i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"19",y1:"12",x2:"5",y2:"12"}),i.jsx("polyline",{points:"12 19 5 12 12 5"})]}),"Add More Items"]}),i.jsxs("button",{className:"cart-btn cart-btn--primary","data-require-auth":"true",children:["Checkout",i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"}),i.jsx("polyline",{points:"12 5 19 12 12 19"})]})]})]})]})]})]})]})},Yp=({scrollToFaq:e,scrollToMap:t})=>{const r=S.useRef([]),n=S.useRef(null),o=S.useRef(null),[a,l]=S.useState(-1);S.useEffect(()=>{const d=new IntersectionObserver(v=>{v.forEach(x=>{x.isIntersecting&&x.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return r.current.forEach(v=>v&&d.observe(v)),()=>d.disconnect()},[]),S.useEffect(()=>{e&&n.current&&n.current.scrollIntoView({behavior:"smooth",block:"start"})},[e]),S.useEffect(()=>{t&&o.current&&o.current.scrollIntoView({behavior:"smooth",block:"start"})},[t]);const s=d=>{d&&!r.current.includes(d)&&r.current.push(d)},c=[{question:"What services do you offer?",answer:i.jsx(i.Fragment,{children:"We offer a comprehensive range of pet care services including boutique pet hotel & daycare, luxury grooming & spa, veterinary care (vaccinations), professional dog training, and in-store pet essentials."})},{question:"What are your service hours?",answer:i.jsx(i.Fragment,{children:i.jsxs("ul",{style:{paddingLeft:"1.25rem",margin:0,display:"flex",flexDirection:"column",gap:"0.75rem"},children:[i.jsxs("li",{children:[i.jsx("strong",{children:"Pawtel"})," (pet hotel and daycare) is open ",i.jsx("strong",{children:"24 hours"})," a day, even during the holidays. Walk-ins are encouraged between ",i.jsx("strong",{children:"9:00 A.M. to 6:00 P.M."})," Early check-in and late check-out fees apply earlier and beyond those times, respectively."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Pawlor"})," (luxury grooming & spa) is open daily, including holidays, from ",i.jsx("strong",{children:"10:00 A.M. to 7:00 P.M."})," While walk-ins are welcome, we encourage scheduling online through our ",i.jsx("strong",{children:"Book Now"})," page to ensure your space is reserved. A ",i.jsx("strong",{children:"₱100 non-refundable deposit"})," is required to secure your slot and will be deducted from your final bill."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Pawtect"})," (veterinary care) is open for vaccinations only and is scheduled by appointment."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Pawcademy"})," (dog training) hours are scheduled by appointment only."]}),i.jsxs("li",{children:[i.jsx("strong",{children:"Pawvide"})," (in-store pet essentials) is open from ",i.jsx("strong",{children:"9:00 A.M. to 6:00 P.M."})]})]})})},{question:"Do you also accept hourly stays?",answer:i.jsxs(i.Fragment,{children:["Yes, we do. Our daycare service offers hourly rates for both walk-ins and online bookings via our ",i.jsx("strong",{children:"Book Now"})," page."]})},{question:"Do you have any restrictions for accommodating pets?",answer:i.jsxs(i.Fragment,{children:[i.jsx("p",{style:{marginBottom:"0.75rem"},children:"Yes — this is to ensure all accommodated pets remain risk-free."}),i.jsx("p",{style:{marginBottom:"0.5rem",fontWeight:700,color:"var(--teal)"},children:"Key Restrictions:"}),i.jsxs("ul",{style:{paddingLeft:"1.25rem",margin:0,display:"flex",flexDirection:"column",gap:"0.4rem"},children:[i.jsxs("li",{children:["Pets with incomplete ",i.jsx("strong",{children:"vaccinations"})]}),i.jsxs("li",{children:["Pets with ticks, fleas, and other internal and external ",i.jsx("strong",{children:"parasites"})]}),i.jsxs("li",{children:["Pets with ",i.jsx("strong",{children:"illnesses"}),", ",i.jsx("strong",{children:"injuries"}),", and ",i.jsx("strong",{children:"ongoing medications"})]}),i.jsxs("li",{children:["Pets with extreme ",i.jsx("strong",{children:"aggression"})]}),i.jsxs("li",{children:["Pets who are ",i.jsx("strong",{children:"in heat"}),", ",i.jsx("strong",{children:"lactating"}),", or ",i.jsx("strong",{children:"pregnant"})]}),i.jsxs("li",{children:["Pets ",i.jsx("strong",{children:"younger than 6 months"})," old"]})]}),i.jsx("p",{style:{marginTop:"0.75rem"},children:"Pets over 10 years old require a quick safety assessment before their stay."})]})},{question:"Where are you located?",answer:i.jsxs(i.Fragment,{children:["Pawsitive is located on the ",i.jsx("strong",{children:"3rd Floor of Allianceland Tower, Paseo de Roxas cor. Dela Rosa St., Legazpi Village, Makati City"}),", an area surrounded by many nearby establishments including restaurants, wellness clinics, and other lifestyle destinations."]})},{question:"How can I book a service?",answer:i.jsxs(i.Fragment,{children:["You may book through our website's ",i.jsx("strong",{children:"Book Now"})," page or contact us directly through our ",i.jsx("strong",{children:"Facebook Messenger"})," for assistance."]})},{question:"Do you provide updates on our pets during their stay or visit?",answer:i.jsx(i.Fragment,{children:"Yes. We can provide scheduled updates, photos, or video calls upon the request of pet owners."})}];return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
      `}),i.jsxs("div",{className:"about-page",children:[i.jsxs("section",{className:"about-hero",children:[i.jsxs("div",{className:"about-hero__bg",children:[i.jsx("div",{className:"about-hero__blob about-hero__blob--1"}),i.jsx("div",{className:"about-hero__blob about-hero__blob--2"})]}),i.jsxs("div",{className:"about-hero__content",children:[i.jsx("div",{className:"about-hero__label",children:"Get to Know Us"}),i.jsxs("h1",{className:"about-hero__title",children:["About ",i.jsx("span",{children:"Pawsitive"})]}),i.jsx("p",{className:"about-hero__subtitle",children:"Refined stays, professional care, and happy tails in the heart of Makati City."})]})]}),i.jsxs("main",{className:"about-content",children:[i.jsxs("div",{className:"about-tagline-card reveal",ref:s,children:[i.jsxs("p",{className:"about-tagline",children:["Where Every Paw is ",i.jsx("span",{children:"Family"}),"."]}),i.jsx("p",{className:"about-intro",children:"Located in the heart of Makati, Pawsitive is a boutique pet hotel and wellness hub designed for the modern pet parent. We believe that pet care should be more than just a service — it should be a refined experience. From boutique-style stays to professional clinical care, we provide a sanctuary where safety, comfort, and style meet."})]}),i.jsxs("div",{className:"about-sections",children:[i.jsxs("div",{className:"about-card reveal reveal-delay-1",ref:s,children:[i.jsx("div",{className:"about-card__icon",children:i.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"}),i.jsx("path",{d:"M12 7v5l3 3"})]})}),i.jsx("h2",{className:"about-card__title",children:"Our Philosophy"}),i.jsx("p",{className:"about-card__text",children:`At Pawsitive, we understand that your pets are your "pawbabies." That's why we've moved away from the traditional kennel model, opting instead for a structured, calm, and sophisticated environment. Whether your pet is here for a weekend getaway in our hotel or a foundational session at our Academy, they receive personalized attention from handlers who truly care.`})]}),i.jsxs("div",{className:"about-card reveal reveal-delay-2",ref:s,children:[i.jsx("div",{className:"about-card__icon",children:i.jsx("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})})}),i.jsx("h2",{className:"about-card__title",children:"Connect With Us"}),i.jsx("p",{className:"about-card__text",children:"Experience the Pawsitive difference. Whether you need a ride to the clinic or a luxury stay for your furry friend, we are here to help."}),i.jsxs("div",{className:"about-contact__list",children:[i.jsxs("div",{className:"about-contact__item",children:[i.jsxs("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"}),i.jsx("circle",{cx:"12",cy:"10",r:"3"})]}),i.jsxs("span",{children:[i.jsx("span",{className:"about-contact__label",children:"Location:"})," 3/F, Allianceland Tower, Paseo de Roxas cor. Dela Rosa St, Legazpi Village, Makati, Philippines, 1200"]})]}),i.jsxs("div",{className:"about-contact__item",children:[i.jsx("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"})}),i.jsxs("span",{children:[i.jsx("span",{className:"about-contact__label",children:"Phone:"})," 0956 274 8619"]})]}),i.jsxs("div",{className:"about-contact__item",children:[i.jsxs("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}),i.jsx("path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"})]}),i.jsxs("span",{children:[i.jsx("span",{className:"about-contact__label",children:"Email:"})," pawsitivemakati@gmail.com"]})]}),i.jsxs("div",{className:"about-contact__item",children:[i.jsxs("svg",{className:"about-contact__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("circle",{cx:"12",cy:"12",r:"10"}),i.jsx("path",{d:"M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"})]}),i.jsxs("span",{children:[i.jsx("span",{className:"about-contact__label",children:"Socials:"})," @pawsitivemakati"]})]})]})]})]}),i.jsxs("section",{className:"about-faq reveal",ref:d=>{s(d),n.current=d},children:[i.jsx("h2",{className:"about-faq__title",children:"FAQ — General Questions"}),i.jsx("div",{className:"about-faq__list",children:c.map((d,v)=>i.jsxs("div",{className:`about-faq__item ${a===v?"about-faq__item--open":""}`,onClick:()=>l(a===v?-1:v),children:[i.jsxs("div",{className:"about-faq__header",children:[i.jsx("span",{className:"about-faq__question",children:d.question}),i.jsx("svg",{className:"about-faq__arrow",width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:i.jsx("polyline",{points:"6 9 12 15 18 9"})})]}),i.jsx("div",{className:"about-faq__body",children:i.jsx("div",{className:"about-faq__answer",children:d.answer})})]},v))})]}),i.jsxs("section",{className:"about-map reveal",ref:d=>{s(d),o.current=d},children:[i.jsxs("div",{className:"about-map__header",children:[i.jsx("h2",{className:"about-map__title",children:"Check us in Google Maps"}),i.jsx("p",{className:"about-map__subtitle",children:"3/F, Allianceland Tower, Paseo de Roxas cor. Dela Rosa St, Legazpi Village, Makati"})]}),i.jsx("iframe",{className:"about-map__frame",src:"https://maps.google.com/maps?q=Pawsitive+Makati+City&t=k&z=17&ie=UTF8&iwloc=&output=embed",title:"Pawsitive Makati City Location",allowFullScreen:!0,loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),i.jsx("div",{className:"about-map__footer",children:i.jsxs("a",{className:"about-map__link",href:"https://maps.app.goo.gl/v4FNhWtxSbP2wMyy5",target:"_blank",rel:"noopener noreferrer",children:[i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"}),i.jsx("polyline",{points:"15 3 21 3 21 9"}),i.jsx("line",{x1:"10",y1:"14",x2:"21",y2:"3"})]}),"Open in Google Maps"]})})]}),i.jsx("div",{className:"about-footer",children:i.jsx("p",{className:"about-footer__text",children:"Refined Stays. Professional Care. Happy Tails."})})]})]})]})},Hp=({pets:e=[],onAddPet:t,onViewPet:r,onBack:n})=>{const[o,a]=S.useState(null),l=f=>f>=80?"#2a9d8f":f>=50?"#e9c46a":"#e76f51",s=f=>{const _=(f||"").toLowerCase();return _.includes("cat")?"🐱":_.includes("bird")?"🐦":_.includes("rabbit")||_.includes("bunny")?"🐰":_.includes("hamster")||_.includes("rodent")?"🐹":_.includes("fish")?"🐠":"🐶"},c=e,d=e.length===0,v=S.useRef([]);S.useEffect(()=>{const f=new IntersectionObserver(_=>{_.forEach(b=>{b.isIntersecting&&b.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return v.current.forEach(_=>_&&f.observe(_)),()=>f.disconnect()},[]);const x=f=>{f&&!v.current.includes(f)&&v.current.push(f)};return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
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
        }

        .pet-card:hover {
          transform: translateY(-6px);
          box-shadow: var(--shadow-lg);
          border-color: rgba(201,169,110,0.15);
        }

        .pet-card__banner {
          height: 90px;
          position: relative;
        }

        .pet-card__banner-bg {
          position: absolute;
          inset: 0;
          opacity: 0.9;
        }

        .pet-card__avatar {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background: var(--white);
          border: 4px solid var(--white);
          position: absolute;
          bottom: -36px;
          left: 1.25rem;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
          box-shadow: var(--shadow-sm);
        }

        .pet-card__body {
          padding: 2.75rem 1.25rem 1.25rem;
        }

        .pet-card__name {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text);
          margin-bottom: 0.15rem;
        }

        .pet-card__meta {
          font-size: 0.85rem;
          color: var(--text-light);
          margin-bottom: 0.75rem;
        }

        .pet-card__tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.4rem;
          margin-bottom: 1rem;
        }

        .pet-card__tag {
          font-size: 0.72rem;
          font-weight: 600;
          padding: 0.25rem 0.6rem;
          border-radius: 999px;
          background: rgba(11,60,63,0.06);
          color: var(--teal);
        }

        .pet-card__footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          border-top: 1px solid rgba(0,0,0,0.06);
          padding-top: 0.75rem;
        }

        .pet-card__appt {
          font-size: 0.8rem;
          color: var(--text-light);
        }

        .pet-card__appt strong {
          color: var(--teal);
        }

        .pet-card__health {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.85rem;
          font-weight: 700;
        }

        .pet-card__health-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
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

        @media (max-width: 900px) {
          .mypet-grid { grid-template-columns: repeat(2, 1fr); }
        }

        @media (max-width: 600px) {
          .mypet-grid { grid-template-columns: 1fr; }
          .mypet-hero { padding: 3rem 1.25rem 4rem; }
          .mypet-hero__title { font-size: 2rem; }
          .mypet-content { padding: 1.5rem 1.25rem 3rem; }
        }
      `}),i.jsxs("div",{className:"mypet-page",children:[i.jsxs("div",{className:"mypet-hero",children:[i.jsxs("div",{className:"mypet-hero__bg",children:[i.jsx("div",{className:"mypet-hero__blob mypet-hero__blob--1"}),i.jsx("div",{className:"mypet-hero__blob mypet-hero__blob--2"})]}),n&&i.jsx("button",{className:"mypet-hero__back",onClick:n,children:"← Back"}),i.jsxs("div",{className:"mypet-hero__content",children:[i.jsx("div",{className:"mypet-hero__label",children:"Your Companions"}),i.jsxs("h1",{className:"mypet-hero__title",children:["My Pets ",i.jsx("span",{children:"🐾"})]}),i.jsx("p",{className:"mypet-hero__subtitle",children:d?"Your furry family starts here. Add your first pet!":"Keep track of your companions, appointments, and health."})]})]}),i.jsx("div",{className:"mypet-wave",children:i.jsx("svg",{viewBox:"0 0 1440 50",preserveAspectRatio:"none",children:i.jsx("path",{fill:"#faf8f5",d:"M0,30 C360,60 720,10 1080,35 C1260,48 1380,45 1440,35 L1440,50 L0,50 Z"})})}),i.jsx("div",{className:"mypet-content",children:d?i.jsxs("div",{className:"mypet-empty reveal",ref:x,children:[i.jsx("div",{className:"mypet-empty__art",children:"🐕🐈"}),i.jsx("h2",{className:"mypet-empty__title",children:"No pets yet"}),i.jsx("p",{className:"mypet-empty__text",children:"Add your pet to keep track of their health, appointments, and services all in one place."}),i.jsx("button",{className:"mypet-empty__btn","data-require-auth":"true",children:"Add Your First Pet"})]}):i.jsxs(i.Fragment,{children:[i.jsxs("div",{className:"mypet-section__header",children:[i.jsx("h2",{className:"mypet-section__title",children:"Your Companions"}),i.jsxs("button",{className:"mypet-add-btn",onClick:t,children:[i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",children:[i.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]}),"Add Pet"]})]}),i.jsxs("div",{className:"mypet-grid",children:[c.map(f=>i.jsxs("div",{className:"pet-card reveal",ref:x,onClick:()=>r==null?void 0:r(f),children:[i.jsxs("div",{className:"pet-card__banner",children:[i.jsx("div",{className:"pet-card__banner-bg",style:{background:`linear-gradient(135deg, ${f.color||"#0b3c3f"}, ${f.color?$p(f.color,-20):"#164f52"})`}}),i.jsx("div",{className:"pet-card__avatar",children:s(f.type)})]}),i.jsxs("div",{className:"pet-card__body",children:[i.jsx("div",{className:"pet-card__name",children:f.name}),i.jsxs("div",{className:"pet-card__meta",children:[f.breed," • ",f.age," • ",f.weight]}),i.jsx("div",{className:"pet-card__tags",children:(f.tags||[]).map(_=>i.jsx("span",{className:"pet-card__tag",children:_},_))}),i.jsxs("div",{className:"pet-card__footer",children:[i.jsxs("div",{className:"pet-card__appt",children:["Next: ",i.jsx("strong",{children:f.nextAppt||"—"})]}),i.jsxs("div",{className:"pet-card__health",children:[i.jsx("div",{className:"pet-card__health-dot",style:{background:l(f.health||0)}}),f.health||0,"%"]})]})]})]},f.id)),i.jsxs("div",{className:"add-pet-card",onClick:t,children:[i.jsx("div",{className:"add-pet-card__icon",children:i.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",children:[i.jsx("line",{x1:"12",y1:"5",x2:"12",y2:"19"}),i.jsx("line",{x1:"5",y1:"12",x2:"19",y2:"12"})]})}),i.jsx("span",{className:"add-pet-card__text",children:"Add Pet"}),i.jsx("span",{className:"add-pet-card__sub",children:"Register a new companion"})]})]})]})})]})]})};function $p(e,t){const r=parseInt(e.replace("#",""),16),n=Math.max(0,Math.min(255,(r>>16)+t)),o=Math.max(0,Math.min(255,(r>>8&255)+t)),a=Math.max(0,Math.min(255,(r&255)+t));return`#${(n<<16|o<<8|a).toString(16).padStart(6,"0")}`}const Hl=[],Vp={Upcoming:{bg:"rgba(42,158,143,0.1)",color:"#2a9d8f",label:"Upcoming"},Completed:{bg:"rgba(102,102,102,0.1)",color:"#666",label:"Completed"},Cancelled:{bg:"rgba(231,111,81,0.1)",color:"#e76f51",label:"Cancelled"}},qp=()=>{const[e,t]=S.useState("All"),r=e==="All"?Hl:Hl.filter(a=>a.status===e),n=S.useRef([]);S.useEffect(()=>{const a=new IntersectionObserver(l=>{l.forEach(s=>{s.isIntersecting&&s.target.classList.add("is-visible")})},{threshold:.1,rootMargin:"0px 0px -50px 0px"});return n.current.forEach(l=>l&&a.observe(l)),()=>a.disconnect()},[]);const o=a=>{a&&!n.current.includes(a)&&n.current.push(a)};return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
      `}),i.jsxs("div",{className:"booked-page",children:[i.jsxs("section",{className:"booked-hero",children:[i.jsxs("div",{className:"booked-hero__bg",children:[i.jsx("div",{className:"booked-hero__blob booked-hero__blob--1"}),i.jsx("div",{className:"booked-hero__blob booked-hero__blob--2"})]}),i.jsxs("div",{className:"booked-hero__content",children:[i.jsx("div",{className:"booked-hero__label",children:"Appointments"}),i.jsxs("h1",{className:"booked-hero__title",children:["My ",i.jsx("span",{children:"Bookings"})]}),i.jsx("p",{className:"booked-hero__subtitle",children:"Manage your appointments and service history with ease."})]})]}),i.jsxs("main",{className:"booked-content",children:[i.jsx("div",{className:"booked-filters",children:["All","Upcoming","Completed","Cancelled"].map(a=>i.jsx("button",{className:`booked-filter-btn ${e===a?"booked-filter-btn--active":""}`,onClick:()=>t(a),children:a},a))}),i.jsx("div",{className:"booked-grid",children:r.length===0?i.jsxs("div",{className:"booked-empty reveal",ref:o,children:[i.jsxs("svg",{className:"booked-empty__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),i.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),i.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),i.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),i.jsx("p",{className:"booked-empty__title",children:"No bookings found"}),i.jsxs("p",{children:["You don't have any ",e.toLowerCase()," appointments."]})]}):r.map(a=>{const l=Vp[a.status];return i.jsxs("div",{className:"booked-card reveal",ref:o,children:[i.jsxs("div",{className:"booked-card__image",children:[i.jsx("img",{src:a.image,alt:a.service,onError:s=>{s.target.style.display="none";const c=s.target.parentElement.querySelector(".booked-card__placeholder");c&&(c.style.display="flex")}}),i.jsx("div",{className:"booked-card__placeholder",style:{display:"none"},children:i.jsxs("svg",{width:"40",height:"40",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),i.jsx("circle",{cx:"12",cy:"7",r:"4"})]})})]}),i.jsxs("div",{className:"booked-card__body",children:[i.jsxs("div",{className:"booked-card__top",children:[i.jsx("span",{className:"booked-card__service",children:a.service}),i.jsx("span",{className:"booked-card__status",style:{background:l.bg,color:l.color},children:l.label})]}),i.jsx("span",{className:"booked-card__location",children:a.location}),i.jsxs("div",{className:"booked-card__row",children:[i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("rect",{x:"3",y:"4",width:"18",height:"18",rx:"2",ry:"2"}),i.jsx("line",{x1:"16",y1:"2",x2:"16",y2:"6"}),i.jsx("line",{x1:"8",y1:"2",x2:"8",y2:"6"}),i.jsx("line",{x1:"3",y1:"10",x2:"21",y2:"10"})]}),a.date]}),i.jsxs("div",{className:"booked-card__row",children:[i.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("circle",{cx:"12",cy:"12",r:"10"}),i.jsx("polyline",{points:"12 6 12 12 16 14"})]}),a.time]}),i.jsxs("div",{className:"booked-card__pet",children:[i.jsxs("svg",{width:"14",height:"14",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),i.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),a.pet]}),i.jsxs("div",{className:"booked-card__actions",children:[i.jsx("button",{className:"booked-card__btn booked-card__btn--primary",children:"View Details"}),a.status==="Upcoming"&&i.jsx("button",{className:"booked-card__btn",children:"Cancel"})]})]})]},a.id)})})]})]})]})};function Qp(){const[e,t]=S.useState(!0),[r,n]=S.useState(!1);return S.useEffect(()=>{const o=setTimeout(()=>{n(!0),setTimeout(()=>t(!1),500)},2e3);return()=>clearTimeout(o)},[]),e?i.jsx("div",{style:{position:"fixed",top:0,left:0,width:"100vw",height:"100vh",display:"flex",justifyContent:"center",alignItems:"center",backgroundColor:"rgba(255, 255, 255, 0.5)",zIndex:9999,opacity:r?0:1,transition:"opacity 0.5s ease-out",pointerEvents:r?"none":"auto"},children:i.jsx("img",{src:"/loading.gif",alt:"Loading...",style:{maxWidth:"200px",maxHeight:"200px"}})}):null}const Kp=({brandText:e,onBrandClick:t,links:r,rightLinks:n,rightAction:o,pets:a=[]})=>{const[l,s]=S.useState(!1);return i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
      `}),i.jsxs("nav",{className:"navbar",children:[i.jsxs("div",{className:"navbar__brand",onClick:t,children:[i.jsx("img",{src:"/logo.png",alt:"Pawsitive Logo",className:"navbar__logo"}),i.jsx("span",{className:"navbar__brand-text",children:e})]}),i.jsxs("ul",{className:`navbar__right ${l?"open":""}`,children:[r&&r.map(c=>i.jsxs("li",{className:"navbar__item",children:[i.jsx("button",{className:`navbar__link ${c.active?"navbar__link--active":""}`,onClick:()=>{s(!1),c.onClick()},children:c.label}),c.dropdown&&c.dropdown.length>0&&i.jsx("div",{className:`navbar__dropdown ${c.dropdown.length>4?"navbar__dropdown--wide":""}`,children:c.dropdown.map(d=>i.jsx("button",{className:"navbar__dropdown-item",onClick:()=>{s(!1),d.onClick()},children:d.label},d.label))}),c.label==="My Pet"&&i.jsxs("div",{className:"navbar__dropdown",children:[i.jsx("div",{className:"navbar__dropdown-title",children:"My Pets"}),a&&a.length>0?a.map((d,v)=>i.jsx("span",{className:"navbar__dropdown-item navbar__dropdown-item--muted",children:d.name||d},v)):i.jsx("span",{className:"navbar__dropdown-item navbar__dropdown-item--muted",children:"No pets added yet"})]})]},c.label)),n&&n.map(c=>i.jsx("li",{className:"navbar__item",children:c.label==="Cart"?i.jsx("button",{className:`navbar__link ${c.active?"navbar__link--active":""}`,onClick:()=>{s(!1),c.onClick()},"aria-label":"Cart",children:i.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("circle",{cx:"9",cy:"21",r:"1"}),i.jsx("circle",{cx:"20",cy:"21",r:"1"}),i.jsx("path",{d:"M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"})]})}):i.jsx("button",{className:`navbar__link ${c.active?"navbar__link--active":""}`,onClick:()=>{s(!1),c.onClick()},children:c.label})},c.label)),o&&(Array.isArray(o)?i.jsx("li",{className:"navbar__actions",children:o.map((c,d)=>i.jsxs(i.Fragment,{children:[d>0&&i.jsx("span",{className:"navbar__actions-divider",children:"/"}),i.jsx("button",{className:"navbar__link navbar__link--cta",onClick:()=>{s(!1),c.onClick()},children:c.label},d)]}))}):i.jsx("li",{children:i.jsx("button",{className:"navbar__link navbar__link--cta",onClick:()=>{s(!1),o.onClick()},children:o.label})}))]}),i.jsx("button",{className:"navbar__menu-btn",onClick:()=>s(!l),"aria-label":"Toggle menu",children:i.jsxs("svg",{width:"24",height:"24",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",children:[i.jsx("line",{x1:"3",y1:"6",x2:"21",y2:"6"}),i.jsx("line",{x1:"3",y1:"12",x2:"21",y2:"12"}),i.jsx("line",{x1:"3",y1:"18",x2:"21",y2:"18"})]})})]}),i.jsx("div",{className:"navbar__spacer"})]})},Gp=({isOpen:e,onClose:t,onSignIn:r,onSignUp:n})=>e?i.jsxs(i.Fragment,{children:[i.jsx("style",{children:`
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
      `}),i.jsx("div",{className:"auth-modal-overlay",onClick:t,children:i.jsxs("div",{className:"auth-modal",onClick:o=>o.stopPropagation(),children:[i.jsxs("svg",{className:"auth-modal__icon",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.5",strokeLinecap:"round",strokeLinejoin:"round",children:[i.jsx("path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"}),i.jsx("circle",{cx:"12",cy:"7",r:"4"})]}),i.jsx("h3",{className:"auth-modal__title",children:"Welcome to Pawsitive!"}),i.jsx("p",{className:"auth-modal__text",children:"Sign in to your account or create one to access services, book appointments, and more."}),i.jsxs("div",{className:"auth-modal__actions",children:[i.jsx("button",{className:"auth-modal__btn auth-modal__btn--primary",onClick:r,children:"Sign In"}),i.jsx("button",{className:"auth-modal__btn auth-modal__btn--secondary",onClick:n,children:"Sign Up"}),i.jsx("button",{className:"auth-modal__btn auth-modal__btn--ghost",onClick:t,children:"Maybe Later"})]})]})})]}):null,vt=({children:e,isAuthenticated:t,onRequireAuth:r,onRequireSignUp:n})=>{const[o,a]=S.useState(!1),l=s=>{t||!s.target.closest("[data-require-auth]")||(s.stopPropagation(),a(!0))};return i.jsxs(i.Fragment,{children:[i.jsx("div",{onClickCapture:l,children:e}),i.jsx(Gp,{isOpen:o,onClose:()=>a(!1),onSignIn:()=>{a(!1),r()},onSignUp:()=>{a(!1),n()}})]})};function Xp(){const[e,t]=S.useState("landing"),[r,n]=S.useState(!1),[o,a]=S.useState("landing"),[l,s]=S.useState([]),[c,d]=S.useState(!1),[v,x]=S.useState(!1),f=[{label:"Pet Grooming",onClick:()=>t("services")},{label:"Pet Hotel & Daycare",onClick:()=>t("services")},{label:"Pet Training",onClick:()=>t("services")},{label:"Vet Consultation",onClick:()=>t("services")},{label:"Pet Essentials",onClick:()=>t("services")}],_=[{label:"FAQs",onClick:()=>{d(!0),t("about")}},{label:"Location Map",onClick:()=>{x(!0),t("about")}}],b=()=>{a(e),t("login")},k=()=>{n(!0),t(o)},E=()=>{n(!1),t("landing")};S.useEffect(()=>{if(e==="about"){const g=setTimeout(()=>{d(!1),x(!1)},600);return()=>clearTimeout(g)}},[e]);const p=S.useMemo(()=>{const g=()=>{a(e),t("login")};return e==="landing"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>window.scrollTo({top:0,behavior:"smooth"}),links:[{label:"Home",onClick:()=>window.scrollTo({top:0,behavior:"smooth"}),active:!0},{label:"Services",onClick:()=>t("services"),dropdown:f},{label:"About Us",onClick:()=>t("about"),dropdown:_},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:[{label:"Sign in",onClick:g},{label:"Sign up",onClick:()=>t("signup")}],pets:l}:e==="services"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>{},active:!0,dropdown:f},{label:"About Us",onClick:()=>t("about"),dropdown:_},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:r?{label:"Logout",onClick:E}:[{label:"Sign in",onClick:g},{label:"Sign up",onClick:()=>t("signup")}],pets:l}:e==="cart"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:f},{label:"About Us",onClick:()=>t("about"),dropdown:_},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>{},active:!0}],rightAction:r?{label:"Logout",onClick:E}:[{label:"Sign in",onClick:g},{label:"Sign up",onClick:()=>t("signup")}],pets:l}:e==="about"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:f},{label:"About Us",onClick:()=>{},active:!0,dropdown:_},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:r?{label:"Logout",onClick:E}:[{label:"Sign in",onClick:g},{label:"Sign up",onClick:()=>t("signup")}],pets:l}:e==="mypet"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:f},{label:"About Us",onClick:()=>t("about"),dropdown:_},{label:"My Pet",onClick:()=>{},active:!0},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:r?{label:"Logout",onClick:E}:[{label:"Sign in",onClick:g},{label:"Sign up",onClick:()=>t("signup")}],pets:l}:e==="shop"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:f},{label:"About Us",onClick:()=>t("about"),dropdown:_},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>t("bookings")},{label:"Shop",onClick:()=>{},active:!0}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:r?{label:"Logout",onClick:E}:[{label:"Sign in",onClick:g},{label:"Sign up",onClick:()=>t("signup")}],pets:l}:e==="bookings"?{brandText:"PAWSITIVE MAKATI CITY",onBrandClick:()=>t("landing"),links:[{label:"Home",onClick:()=>t("landing")},{label:"Services",onClick:()=>t("services"),dropdown:f},{label:"About Us",onClick:()=>t("about"),dropdown:_},{label:"My Pet",onClick:()=>t("mypet")},{label:"Bookings",onClick:()=>{},active:!0},{label:"Shop",onClick:()=>t("shop")}],rightLinks:[{label:"Cart",onClick:()=>t("cart")}],rightAction:r?{label:"Logout",onClick:E}:[{label:"Sign in",onClick:g},{label:"Sign up",onClick:()=>t("signup")}],pets:l}:null},[e,r,l]),u=e==="landing"||e==="services"||e==="cart"||e==="about"||e==="mypet"||e==="shop"||e==="bookings";return i.jsxs(i.Fragment,{children:[i.jsx(Qp,{}),u&&p&&i.jsx(Kp,{...p}),e==="landing"&&i.jsx(vt,{isAuthenticated:r,onRequireAuth:b,onRequireSignUp:()=>t("signup"),children:i.jsx(Ip,{onGoToServices:()=>t("services"),onRequireSignUp:()=>t("signup")})}),e==="login"&&i.jsx(Mp,{onSwitchToSignUp:()=>t("signup"),onSwitchToLanding:()=>t("landing"),onLoginSuccess:k}),e==="signup"&&i.jsx(Rp,{onSwitchToLogin:()=>t("login"),onSwitchToLanding:()=>t("landing")}),e==="services"&&i.jsx(vt,{isAuthenticated:r,onRequireAuth:b,onRequireSignUp:()=>t("signup"),children:i.jsx(Fp,{onSwitchToLanding:()=>t("landing"),isAuthenticated:r,onRequireAuth:b,onRequireSignUp:()=>t("signup"),onLogout:E})}),e==="shop"&&i.jsx(vt,{isAuthenticated:r,onRequireAuth:b,onRequireSignUp:()=>t("signup"),children:i.jsx(Up,{})}),e==="cart"&&i.jsx(vt,{isAuthenticated:r,onRequireAuth:b,onRequireSignUp:()=>t("signup"),children:i.jsx(Wp,{onSwitchToLanding:()=>t("landing"),onSwitchToServices:()=>t("services")})}),e==="about"&&i.jsx(vt,{isAuthenticated:r,onRequireAuth:b,onRequireSignUp:()=>t("signup"),children:i.jsx(Yp,{scrollToFaq:c,scrollToMap:v})}),e==="mypet"&&i.jsx(vt,{isAuthenticated:r,onRequireAuth:b,onRequireSignUp:()=>t("signup"),children:i.jsx(Hp,{onAddPet:()=>{},onBack:()=>t("landing")})}),e==="bookings"&&i.jsx(vt,{isAuthenticated:r,onRequireAuth:b,onRequireSignUp:()=>t("signup"),children:i.jsx(qp,{})})]})}const Zp="modulepreload",Jp=function(e){return"/"+e},$l={},ef=function(t,r,n){let o=Promise.resolve();if(r&&r.length>0){document.getElementsByTagName("link");const l=document.querySelector("meta[property=csp-nonce]"),s=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));o=Promise.allSettled(r.map(c=>{if(c=Jp(c),c in $l)return;$l[c]=!0;const d=c.endsWith(".css"),v=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${v}`))return;const x=document.createElement("link");if(x.rel=d?"stylesheet":Zp,d||(x.as="script"),x.crossOrigin="",x.href=c,s&&x.setAttribute("nonce",s),document.head.appendChild(x),d)return new Promise((f,_)=>{x.addEventListener("load",f),x.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function a(l){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=l,window.dispatchEvent(s),!s.defaultPrevented)throw l}return o.then(l=>{for(const s of l||[])s.status==="rejected"&&a(s.reason);return t().catch(a)})};function tf(e={}){const{immediate:t=!1,onNeedReload:r,onNeedRefresh:n,onOfflineReady:o,onRegistered:a,onRegisteredSW:l,onRegisterError:s}=e;let c,d;const v=async(f=!0)=>{await d};async function x(){if("serviceWorker"in navigator){if(c=await ef(async()=>{const{Workbox:f}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:f}},[]).then(({Workbox:f})=>new f("/sw.js",{scope:"/",type:"classic"})).catch(f=>{s==null||s(f)}),!c)return;c.addEventListener("activated",f=>{(f.isUpdate||f.isExternal)&&(r?r():window.location.reload())}),c.addEventListener("installed",f=>{f.isUpdate||o==null||o()}),c.register({immediate:t}).then(f=>{l?l("/sw.js",f):a==null||a(f)}).catch(f=>{s==null||s(f)})}}return d=x(),v}tf({immediate:!0});Vi.createRoot(document.getElementById("root")).render(i.jsx(bd.StrictMode,{children:i.jsx(Xp,{})}));
