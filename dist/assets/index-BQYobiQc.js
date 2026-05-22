(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const c of o.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&i(c)}).observe(document,{childList:!0,subtree:!0});function t(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(s){if(s.ep)return;s.ep=!0;const o=t(s);fetch(s.href,o)}})();function mv(a){return a&&a.__esModule&&Object.prototype.hasOwnProperty.call(a,"default")?a.default:a}var Md={exports:{}},sl={},Ed={exports:{}},vt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var I_;function LS(){if(I_)return vt;I_=1;var a=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),i=Symbol.for("react.strict_mode"),s=Symbol.for("react.profiler"),o=Symbol.for("react.provider"),c=Symbol.for("react.context"),u=Symbol.for("react.forward_ref"),d=Symbol.for("react.suspense"),h=Symbol.for("react.memo"),p=Symbol.for("react.lazy"),_=Symbol.iterator;function g(O){return O===null||typeof O!="object"?null:(O=_&&O[_]||O["@@iterator"],typeof O=="function"?O:null)}var y={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,M={};function x(O,ne,Le){this.props=O,this.context=ne,this.refs=M,this.updater=Le||y}x.prototype.isReactComponent={},x.prototype.setState=function(O,ne){if(typeof O!="object"&&typeof O!="function"&&O!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,O,ne,"setState")},x.prototype.forceUpdate=function(O){this.updater.enqueueForceUpdate(this,O,"forceUpdate")};function S(){}S.prototype=x.prototype;function w(O,ne,Le){this.props=O,this.context=ne,this.refs=M,this.updater=Le||y}var R=w.prototype=new S;R.constructor=w,E(R,x.prototype),R.isPureReactComponent=!0;var C=Array.isArray,L=Object.prototype.hasOwnProperty,D={current:null},I={key:!0,ref:!0,__self:!0,__source:!0};function T(O,ne,Le){var Ie,Ne={},ue=null,ye=null;if(ne!=null)for(Ie in ne.ref!==void 0&&(ye=ne.ref),ne.key!==void 0&&(ue=""+ne.key),ne)L.call(ne,Ie)&&!I.hasOwnProperty(Ie)&&(Ne[Ie]=ne[Ie]);var me=arguments.length-2;if(me===1)Ne.children=Le;else if(1<me){for(var Fe=Array(me),Ze=0;Ze<me;Ze++)Fe[Ze]=arguments[Ze+2];Ne.children=Fe}if(O&&O.defaultProps)for(Ie in me=O.defaultProps,me)Ne[Ie]===void 0&&(Ne[Ie]=me[Ie]);return{$$typeof:a,type:O,key:ue,ref:ye,props:Ne,_owner:D.current}}function P(O,ne){return{$$typeof:a,type:O.type,key:ne,ref:O.ref,props:O.props,_owner:O._owner}}function k(O){return typeof O=="object"&&O!==null&&O.$$typeof===a}function F(O){var ne={"=":"=0",":":"=2"};return"$"+O.replace(/[=:]/g,function(Le){return ne[Le]})}var z=/\/+/g;function $(O,ne){return typeof O=="object"&&O!==null&&O.key!=null?F(""+O.key):ne.toString(36)}function Q(O,ne,Le,Ie,Ne){var ue=typeof O;(ue==="undefined"||ue==="boolean")&&(O=null);var ye=!1;if(O===null)ye=!0;else switch(ue){case"string":case"number":ye=!0;break;case"object":switch(O.$$typeof){case a:case e:ye=!0}}if(ye)return ye=O,Ne=Ne(ye),O=Ie===""?"."+$(ye,0):Ie,C(Ne)?(Le="",O!=null&&(Le=O.replace(z,"$&/")+"/"),Q(Ne,ne,Le,"",function(Ze){return Ze})):Ne!=null&&(k(Ne)&&(Ne=P(Ne,Le+(!Ne.key||ye&&ye.key===Ne.key?"":(""+Ne.key).replace(z,"$&/")+"/")+O)),ne.push(Ne)),1;if(ye=0,Ie=Ie===""?".":Ie+":",C(O))for(var me=0;me<O.length;me++){ue=O[me];var Fe=Ie+$(ue,me);ye+=Q(ue,ne,Le,Fe,Ne)}else if(Fe=g(O),typeof Fe=="function")for(O=Fe.call(O),me=0;!(ue=O.next()).done;)ue=ue.value,Fe=Ie+$(ue,me++),ye+=Q(ue,ne,Le,Fe,Ne);else if(ue==="object")throw ne=String(O),Error("Objects are not valid as a React child (found: "+(ne==="[object Object]"?"object with keys {"+Object.keys(O).join(", ")+"}":ne)+"). If you meant to render a collection of children, use an array instead.");return ye}function V(O,ne,Le){if(O==null)return O;var Ie=[],Ne=0;return Q(O,Ie,"","",function(ue){return ne.call(Le,ue,Ne++)}),Ie}function J(O){if(O._status===-1){var ne=O._result;ne=ne(),ne.then(function(Le){(O._status===0||O._status===-1)&&(O._status=1,O._result=Le)},function(Le){(O._status===0||O._status===-1)&&(O._status=2,O._result=Le)}),O._status===-1&&(O._status=0,O._result=ne)}if(O._status===1)return O._result.default;throw O._result}var j={current:null},K={transition:null},X={ReactCurrentDispatcher:j,ReactCurrentBatchConfig:K,ReactCurrentOwner:D};function ee(){throw Error("act(...) is not supported in production builds of React.")}return vt.Children={map:V,forEach:function(O,ne,Le){V(O,function(){ne.apply(this,arguments)},Le)},count:function(O){var ne=0;return V(O,function(){ne++}),ne},toArray:function(O){return V(O,function(ne){return ne})||[]},only:function(O){if(!k(O))throw Error("React.Children.only expected to receive a single React element child.");return O}},vt.Component=x,vt.Fragment=t,vt.Profiler=s,vt.PureComponent=w,vt.StrictMode=i,vt.Suspense=d,vt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=X,vt.act=ee,vt.cloneElement=function(O,ne,Le){if(O==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+O+".");var Ie=E({},O.props),Ne=O.key,ue=O.ref,ye=O._owner;if(ne!=null){if(ne.ref!==void 0&&(ue=ne.ref,ye=D.current),ne.key!==void 0&&(Ne=""+ne.key),O.type&&O.type.defaultProps)var me=O.type.defaultProps;for(Fe in ne)L.call(ne,Fe)&&!I.hasOwnProperty(Fe)&&(Ie[Fe]=ne[Fe]===void 0&&me!==void 0?me[Fe]:ne[Fe])}var Fe=arguments.length-2;if(Fe===1)Ie.children=Le;else if(1<Fe){me=Array(Fe);for(var Ze=0;Ze<Fe;Ze++)me[Ze]=arguments[Ze+2];Ie.children=me}return{$$typeof:a,type:O.type,key:Ne,ref:ue,props:Ie,_owner:ye}},vt.createContext=function(O){return O={$$typeof:c,_currentValue:O,_currentValue2:O,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},O.Provider={$$typeof:o,_context:O},O.Consumer=O},vt.createElement=T,vt.createFactory=function(O){var ne=T.bind(null,O);return ne.type=O,ne},vt.createRef=function(){return{current:null}},vt.forwardRef=function(O){return{$$typeof:u,render:O}},vt.isValidElement=k,vt.lazy=function(O){return{$$typeof:p,_payload:{_status:-1,_result:O},_init:J}},vt.memo=function(O,ne){return{$$typeof:h,type:O,compare:ne===void 0?null:ne}},vt.startTransition=function(O){var ne=K.transition;K.transition={};try{O()}finally{K.transition=ne}},vt.unstable_act=ee,vt.useCallback=function(O,ne){return j.current.useCallback(O,ne)},vt.useContext=function(O){return j.current.useContext(O)},vt.useDebugValue=function(){},vt.useDeferredValue=function(O){return j.current.useDeferredValue(O)},vt.useEffect=function(O,ne){return j.current.useEffect(O,ne)},vt.useId=function(){return j.current.useId()},vt.useImperativeHandle=function(O,ne,Le){return j.current.useImperativeHandle(O,ne,Le)},vt.useInsertionEffect=function(O,ne){return j.current.useInsertionEffect(O,ne)},vt.useLayoutEffect=function(O,ne){return j.current.useLayoutEffect(O,ne)},vt.useMemo=function(O,ne){return j.current.useMemo(O,ne)},vt.useReducer=function(O,ne,Le){return j.current.useReducer(O,ne,Le)},vt.useRef=function(O){return j.current.useRef(O)},vt.useState=function(O){return j.current.useState(O)},vt.useSyncExternalStore=function(O,ne,Le){return j.current.useSyncExternalStore(O,ne,Le)},vt.useTransition=function(){return j.current.useTransition()},vt.version="18.3.1",vt}var U_;function bp(){return U_||(U_=1,Ed.exports=LS()),Ed.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var F_;function IS(){if(F_)return sl;F_=1;var a=bp(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),i=Object.prototype.hasOwnProperty,s=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,o={key:!0,ref:!0,__self:!0,__source:!0};function c(u,d,h){var p,_={},g=null,y=null;h!==void 0&&(g=""+h),d.key!==void 0&&(g=""+d.key),d.ref!==void 0&&(y=d.ref);for(p in d)i.call(d,p)&&!o.hasOwnProperty(p)&&(_[p]=d[p]);if(u&&u.defaultProps)for(p in d=u.defaultProps,d)_[p]===void 0&&(_[p]=d[p]);return{$$typeof:e,type:u,key:g,ref:y,props:_,_owner:s.current}}return sl.Fragment=t,sl.jsx=c,sl.jsxs=c,sl}var O_;function US(){return O_||(O_=1,Md.exports=IS()),Md.exports}var G=US(),Wt=bp();const gl=mv(Wt);var Wc={},Td={exports:{}},ti={},wd={exports:{}},bd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var k_;function FS(){return k_||(k_=1,(function(a){function e(K,X){var ee=K.length;K.push(X);e:for(;0<ee;){var O=ee-1>>>1,ne=K[O];if(0<s(ne,X))K[O]=X,K[ee]=ne,ee=O;else break e}}function t(K){return K.length===0?null:K[0]}function i(K){if(K.length===0)return null;var X=K[0],ee=K.pop();if(ee!==X){K[0]=ee;e:for(var O=0,ne=K.length,Le=ne>>>1;O<Le;){var Ie=2*(O+1)-1,Ne=K[Ie],ue=Ie+1,ye=K[ue];if(0>s(Ne,ee))ue<ne&&0>s(ye,Ne)?(K[O]=ye,K[ue]=ee,O=ue):(K[O]=Ne,K[Ie]=ee,O=Ie);else if(ue<ne&&0>s(ye,ee))K[O]=ye,K[ue]=ee,O=ue;else break e}}return X}function s(K,X){var ee=K.sortIndex-X.sortIndex;return ee!==0?ee:K.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var o=performance;a.unstable_now=function(){return o.now()}}else{var c=Date,u=c.now();a.unstable_now=function(){return c.now()-u}}var d=[],h=[],p=1,_=null,g=3,y=!1,E=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(K){for(var X=t(h);X!==null;){if(X.callback===null)i(h);else if(X.startTime<=K)i(h),X.sortIndex=X.expirationTime,e(d,X);else break;X=t(h)}}function C(K){if(M=!1,R(K),!E)if(t(d)!==null)E=!0,J(L);else{var X=t(h);X!==null&&j(C,X.startTime-K)}}function L(K,X){E=!1,M&&(M=!1,S(T),T=-1),y=!0;var ee=g;try{for(R(X),_=t(d);_!==null&&(!(_.expirationTime>X)||K&&!F());){var O=_.callback;if(typeof O=="function"){_.callback=null,g=_.priorityLevel;var ne=O(_.expirationTime<=X);X=a.unstable_now(),typeof ne=="function"?_.callback=ne:_===t(d)&&i(d),R(X)}else i(d);_=t(d)}if(_!==null)var Le=!0;else{var Ie=t(h);Ie!==null&&j(C,Ie.startTime-X),Le=!1}return Le}finally{_=null,g=ee,y=!1}}var D=!1,I=null,T=-1,P=5,k=-1;function F(){return!(a.unstable_now()-k<P)}function z(){if(I!==null){var K=a.unstable_now();k=K;var X=!0;try{X=I(!0,K)}finally{X?$():(D=!1,I=null)}}else D=!1}var $;if(typeof w=="function")$=function(){w(z)};else if(typeof MessageChannel<"u"){var Q=new MessageChannel,V=Q.port2;Q.port1.onmessage=z,$=function(){V.postMessage(null)}}else $=function(){x(z,0)};function J(K){I=K,D||(D=!0,$())}function j(K,X){T=x(function(){K(a.unstable_now())},X)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(K){K.callback=null},a.unstable_continueExecution=function(){E||y||(E=!0,J(L))},a.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):P=0<K?Math.floor(1e3/K):5},a.unstable_getCurrentPriorityLevel=function(){return g},a.unstable_getFirstCallbackNode=function(){return t(d)},a.unstable_next=function(K){switch(g){case 1:case 2:case 3:var X=3;break;default:X=g}var ee=g;g=X;try{return K()}finally{g=ee}},a.unstable_pauseExecution=function(){},a.unstable_requestPaint=function(){},a.unstable_runWithPriority=function(K,X){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var ee=g;g=K;try{return X()}finally{g=ee}},a.unstable_scheduleCallback=function(K,X,ee){var O=a.unstable_now();switch(typeof ee=="object"&&ee!==null?(ee=ee.delay,ee=typeof ee=="number"&&0<ee?O+ee:O):ee=O,K){case 1:var ne=-1;break;case 2:ne=250;break;case 5:ne=1073741823;break;case 4:ne=1e4;break;default:ne=5e3}return ne=ee+ne,K={id:p++,callback:X,priorityLevel:K,startTime:ee,expirationTime:ne,sortIndex:-1},ee>O?(K.sortIndex=ee,e(h,K),t(d)===null&&K===t(h)&&(M?(S(T),T=-1):M=!0,j(C,ee-O))):(K.sortIndex=ne,e(d,K),E||y||(E=!0,J(L))),K},a.unstable_shouldYield=F,a.unstable_wrapCallback=function(K){var X=g;return function(){var ee=g;g=X;try{return K.apply(this,arguments)}finally{g=ee}}}})(bd)),bd}var B_;function OS(){return B_||(B_=1,wd.exports=FS()),wd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var z_;function kS(){if(z_)return ti;z_=1;var a=bp(),e=OS();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,l=1;l<arguments.length;l++)r+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var i=new Set,s={};function o(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(s[n]=r,n=0;n<r.length;n++)i.add(r[n])}var u=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),d=Object.prototype.hasOwnProperty,h=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p={},_={};function g(n){return d.call(_,n)?!0:d.call(p,n)?!1:h.test(n)?_[n]=!0:(p[n]=!0,!1)}function y(n,r,l,f){if(l!==null&&l.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return f?!1:l!==null?!l.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,r,l,f){if(r===null||typeof r>"u"||y(n,r,l,f))return!0;if(f)return!1;if(l!==null)switch(l.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function M(n,r,l,f,m,v,A){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=f,this.attributeNamespace=m,this.mustUseProperty=l,this.propertyName=n,this.type=r,this.sanitizeURL=v,this.removeEmptyString=A}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new M(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];x[r]=new M(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new M(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new M(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new M(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new M(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new M(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new M(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new M(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function w(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(S,w);x[r]=new M(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(S,w);x[r]=new M(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(S,w);x[r]=new M(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new M(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new M("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new M(n,1,!1,n.toLowerCase(),null,!0,!0)});function R(n,r,l,f){var m=x.hasOwnProperty(r)?x[r]:null;(m!==null?m.type!==0:f||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(E(r,l,m,f)&&(l=null),f||m===null?g(r)&&(l===null?n.removeAttribute(r):n.setAttribute(r,""+l)):m.mustUseProperty?n[m.propertyName]=l===null?m.type===3?!1:"":l:(r=m.attributeName,f=m.attributeNamespace,l===null?n.removeAttribute(r):(m=m.type,l=m===3||m===4&&l===!0?"":""+l,f?n.setAttributeNS(f,r,l):n.setAttribute(r,l))))}var C=a.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,L=Symbol.for("react.element"),D=Symbol.for("react.portal"),I=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),k=Symbol.for("react.provider"),F=Symbol.for("react.context"),z=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),V=Symbol.for("react.memo"),J=Symbol.for("react.lazy"),j=Symbol.for("react.offscreen"),K=Symbol.iterator;function X(n){return n===null||typeof n!="object"?null:(n=K&&n[K]||n["@@iterator"],typeof n=="function"?n:null)}var ee=Object.assign,O;function ne(n){if(O===void 0)try{throw Error()}catch(l){var r=l.stack.trim().match(/\n( *(at )?)/);O=r&&r[1]||""}return`
`+O+n}var Le=!1;function Ie(n,r){if(!n||Le)return"";Le=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(ce){var f=ce}Reflect.construct(n,[],r)}else{try{r.call()}catch(ce){f=ce}n.call(r.prototype)}else{try{throw Error()}catch(ce){f=ce}n()}}catch(ce){if(ce&&f&&typeof ce.stack=="string"){for(var m=ce.stack.split(`
`),v=f.stack.split(`
`),A=m.length-1,B=v.length-1;1<=A&&0<=B&&m[A]!==v[B];)B--;for(;1<=A&&0<=B;A--,B--)if(m[A]!==v[B]){if(A!==1||B!==1)do if(A--,B--,0>B||m[A]!==v[B]){var H=`
`+m[A].replace(" at new "," at ");return n.displayName&&H.includes("<anonymous>")&&(H=H.replace("<anonymous>",n.displayName)),H}while(1<=A&&0<=B);break}}}finally{Le=!1,Error.prepareStackTrace=l}return(n=n?n.displayName||n.name:"")?ne(n):""}function Ne(n){switch(n.tag){case 5:return ne(n.type);case 16:return ne("Lazy");case 13:return ne("Suspense");case 19:return ne("SuspenseList");case 0:case 2:case 15:return n=Ie(n.type,!1),n;case 11:return n=Ie(n.type.render,!1),n;case 1:return n=Ie(n.type,!0),n;default:return""}}function ue(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case I:return"Fragment";case D:return"Portal";case P:return"Profiler";case T:return"StrictMode";case $:return"Suspense";case Q:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case F:return(n.displayName||"Context")+".Consumer";case k:return(n._context.displayName||"Context")+".Provider";case z:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case V:return r=n.displayName||null,r!==null?r:ue(n.type)||"Memo";case J:r=n._payload,n=n._init;try{return ue(n(r))}catch{}}return null}function ye(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ue(r);case 8:return r===T?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function me(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Fe(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function Ze(n){var r=Fe(n)?"checked":"value",l=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),f=""+n[r];if(!n.hasOwnProperty(r)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var m=l.get,v=l.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return m.call(this)},set:function(A){f=""+A,v.call(this,A)}}),Object.defineProperty(n,r,{enumerable:l.enumerable}),{getValue:function(){return f},setValue:function(A){f=""+A},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function Je(n){n._valueTracker||(n._valueTracker=Ze(n))}function Bt(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var l=r.getValue(),f="";return n&&(f=Fe(n)?n.checked?"true":"false":n.value),n=f,n!==l?(r.setValue(n),!0):!1}function ut(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function bt(n,r){var l=r.checked;return ee({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??n._wrapperState.initialChecked})}function It(n,r){var l=r.defaultValue==null?"":r.defaultValue,f=r.checked!=null?r.checked:r.defaultChecked;l=me(r.value!=null?r.value:l),n._wrapperState={initialChecked:f,initialValue:l,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function ft(n,r){r=r.checked,r!=null&&R(n,"checked",r,!1)}function Jt(n,r){ft(n,r);var l=me(r.value),f=r.type;if(l!=null)f==="number"?(l===0&&n.value===""||n.value!=l)&&(n.value=""+l):n.value!==""+l&&(n.value=""+l);else if(f==="submit"||f==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?bn(n,r.type,l):r.hasOwnProperty("defaultValue")&&bn(n,r.type,me(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function zt(n,r,l){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var f=r.type;if(!(f!=="submit"&&f!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,l||r===n.value||(n.value=r),n.defaultValue=r}l=n.name,l!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,l!==""&&(n.name=l)}function bn(n,r,l){(r!=="number"||ut(n.ownerDocument)!==n)&&(l==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+l&&(n.defaultValue=""+l))}var q=Array.isArray;function Vt(n,r,l,f){if(n=n.options,r){r={};for(var m=0;m<l.length;m++)r["$"+l[m]]=!0;for(l=0;l<n.length;l++)m=r.hasOwnProperty("$"+n[l].value),n[l].selected!==m&&(n[l].selected=m),m&&f&&(n[l].defaultSelected=!0)}else{for(l=""+me(l),r=null,m=0;m<n.length;m++){if(n[m].value===l){n[m].selected=!0,f&&(n[m].defaultSelected=!0);return}r!==null||n[m].disabled||(r=n[m])}r!==null&&(r.selected=!0)}}function dt(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return ee({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Pt(n,r){var l=r.value;if(l==null){if(l=r.children,r=r.defaultValue,l!=null){if(r!=null)throw Error(t(92));if(q(l)){if(1<l.length)throw Error(t(93));l=l[0]}r=l}r==null&&(r=""),l=r}n._wrapperState={initialValue:me(l)}}function De(n,r){var l=me(r.value),f=me(r.defaultValue);l!=null&&(l=""+l,l!==n.value&&(n.value=l),r.defaultValue==null&&n.defaultValue!==l&&(n.defaultValue=l)),f!=null&&(n.defaultValue=""+f)}function Xt(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function U(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function b(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?U(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var te,he=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,l,f,m){MSApp.execUnsafeLocalFunction(function(){return n(r,l,f,m)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(te=te||document.createElement("div"),te.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=te.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function ge(n,r){if(r){var l=n.firstChild;if(l&&l===n.lastChild&&l.nodeType===3){l.nodeValue=r;return}}n.textContent=r}var Me={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Pe=["Webkit","ms","Moz","O"];Object.keys(Me).forEach(function(n){Pe.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Me[r]=Me[n]})});function fe(n,r,l){return r==null||typeof r=="boolean"||r===""?"":l||typeof r!="number"||r===0||Me.hasOwnProperty(n)&&Me[n]?(""+r).trim():r+"px"}function pe(n,r){n=n.style;for(var l in r)if(r.hasOwnProperty(l)){var f=l.indexOf("--")===0,m=fe(l,r[l],f);l==="float"&&(l="cssFloat"),f?n.setProperty(l,m):n[l]=m}}var Oe=ee({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Be(n,r){if(r){if(Oe[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function be(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ee=null;function nt(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var st=null,mt=null,W=null;function we(n){if(n=Wo(n)){if(typeof st!="function")throw Error(t(280));var r=n.stateNode;r&&(r=sc(r),st(n.stateNode,n.type,r))}}function de(n){mt?W?W.push(n):W=[n]:mt=n}function ke(){if(mt){var n=mt,r=W;if(W=mt=null,we(n),r)for(n=0;n<r.length;n++)we(r[n])}}function Ce(n,r){return n(r)}function _e(){}var Xe=!1;function at(n,r,l){if(Xe)return n(r,l);Xe=!0;try{return Ce(n,r,l)}finally{Xe=!1,(mt!==null||W!==null)&&(_e(),ke())}}function Ut(n,r){var l=n.stateNode;if(l===null)return null;var f=sc(l);if(f===null)return null;l=f[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(f=!f.disabled)||(n=n.type,f=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!f;break e;default:n=!1}if(n)return null;if(l&&typeof l!="function")throw Error(t(231,r,typeof l));return l}var At=!1;if(u)try{var Wn={};Object.defineProperty(Wn,"passive",{get:function(){At=!0}}),window.addEventListener("test",Wn,Wn),window.removeEventListener("test",Wn,Wn)}catch{At=!1}function bi(n,r,l,f,m,v,A,B,H){var ce=Array.prototype.slice.call(arguments,3);try{r.apply(l,ce)}catch(xe){this.onError(xe)}}var yr=!1,ga=null,Ps=!1,_a=null,Sr={onError:function(n){yr=!0,ga=n}};function Eo(n,r,l,f,m,v,A,B,H){yr=!1,ga=null,bi.apply(Sr,arguments)}function Gl(n,r,l,f,m,v,A,B,H){if(Eo.apply(this,arguments),yr){if(yr){var ce=ga;yr=!1,ga=null}else throw Error(t(198));Ps||(Ps=!0,_a=ce)}}function Qi(n){var r=n,l=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(l=r.return),n=r.return;while(n)}return r.tag===3?l:null}function Ns(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function To(n){if(Qi(n)!==n)throw Error(t(188))}function va(n){var r=n.alternate;if(!r){if(r=Qi(n),r===null)throw Error(t(188));return r!==n?null:n}for(var l=n,f=r;;){var m=l.return;if(m===null)break;var v=m.alternate;if(v===null){if(f=m.return,f!==null){l=f;continue}break}if(m.child===v.child){for(v=m.child;v;){if(v===l)return To(m),n;if(v===f)return To(m),r;v=v.sibling}throw Error(t(188))}if(l.return!==f.return)l=m,f=v;else{for(var A=!1,B=m.child;B;){if(B===l){A=!0,l=m,f=v;break}if(B===f){A=!0,f=m,l=v;break}B=B.sibling}if(!A){for(B=v.child;B;){if(B===l){A=!0,l=v,f=m;break}if(B===f){A=!0,f=v,l=m;break}B=B.sibling}if(!A)throw Error(t(189))}}if(l.alternate!==f)throw Error(t(190))}if(l.tag!==3)throw Error(t(188));return l.stateNode.current===l?n:r}function wo(n){return n=va(n),n!==null?bo(n):null}function bo(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=bo(n);if(r!==null)return r;n=n.sibling}return null}var Hl=e.unstable_scheduleCallback,Wl=e.unstable_cancelCallback,Wu=e.unstable_shouldYield,Xu=e.unstable_requestPaint,Qt=e.unstable_now,ju=e.unstable_getCurrentPriorityLevel,Ao=e.unstable_ImmediatePriority,N=e.unstable_UserBlockingPriority,Z=e.unstable_NormalPriority,le=e.unstable_LowPriority,ae=e.unstable_IdlePriority,re=null,Re=null;function Ge(n){if(Re&&typeof Re.onCommitFiberRoot=="function")try{Re.onCommitFiberRoot(re,n,void 0,(n.current.flags&128)===128)}catch{}}var Ae=Math.clz32?Math.clz32:ot,je=Math.log,Ke=Math.LN2;function ot(n){return n>>>=0,n===0?32:31-(je(n)/Ke|0)|0}var lt=64,Ye=4194304;function Mt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Gt(n,r){var l=n.pendingLanes;if(l===0)return 0;var f=0,m=n.suspendedLanes,v=n.pingedLanes,A=l&268435455;if(A!==0){var B=A&~m;B!==0?f=Mt(B):(v&=A,v!==0&&(f=Mt(v)))}else A=l&~m,A!==0?f=Mt(A):v!==0&&(f=Mt(v));if(f===0)return 0;if(r!==0&&r!==f&&(r&m)===0&&(m=f&-f,v=r&-r,m>=v||m===16&&(v&4194240)!==0))return r;if((f&4)!==0&&(f|=l&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=f;0<r;)l=31-Ae(r),m=1<<l,f|=n[l],r&=~m;return f}function $t(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Nt(n,r){for(var l=n.suspendedLanes,f=n.pingedLanes,m=n.expirationTimes,v=n.pendingLanes;0<v;){var A=31-Ae(v),B=1<<A,H=m[A];H===-1?((B&l)===0||(B&f)!==0)&&(m[A]=$t(B,r)):H<=r&&(n.expiredLanes|=B),v&=~B}}function hn(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function ze(){var n=lt;return lt<<=1,(lt&4194240)===0&&(lt=64),n}function An(n){for(var r=[],l=0;31>l;l++)r.push(n);return r}function gt(n,r,l){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-Ae(r),n[r]=l}function Yn(n,r){var l=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var f=n.eventTimes;for(n=n.expirationTimes;0<l;){var m=31-Ae(l),v=1<<m;r[m]=0,f[m]=-1,n[m]=-1,l&=~v}}function $n(n,r){var l=n.entangledLanes|=r;for(n=n.entanglements;l;){var f=31-Ae(l),m=1<<f;m&r|n[f]&r&&(n[f]|=r),l&=~m}}var _t=0;function Mr(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Rt,jt,zi,Dt,Vi,er=!1,Ds=[],jr=null,qr=null,Yr=null,Co=new Map,Ro=new Map,$r=[],ty="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _m(n,r){switch(n){case"focusin":case"focusout":jr=null;break;case"dragenter":case"dragleave":qr=null;break;case"mouseover":case"mouseout":Yr=null;break;case"pointerover":case"pointerout":Co.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ro.delete(r.pointerId)}}function Po(n,r,l,f,m,v){return n===null||n.nativeEvent!==v?(n={blockedOn:r,domEventName:l,eventSystemFlags:f,nativeEvent:v,targetContainers:[m]},r!==null&&(r=Wo(r),r!==null&&jt(r)),n):(n.eventSystemFlags|=f,r=n.targetContainers,m!==null&&r.indexOf(m)===-1&&r.push(m),n)}function ny(n,r,l,f,m){switch(r){case"focusin":return jr=Po(jr,n,r,l,f,m),!0;case"dragenter":return qr=Po(qr,n,r,l,f,m),!0;case"mouseover":return Yr=Po(Yr,n,r,l,f,m),!0;case"pointerover":var v=m.pointerId;return Co.set(v,Po(Co.get(v)||null,n,r,l,f,m)),!0;case"gotpointercapture":return v=m.pointerId,Ro.set(v,Po(Ro.get(v)||null,n,r,l,f,m)),!0}return!1}function vm(n){var r=Ls(n.target);if(r!==null){var l=Qi(r);if(l!==null){if(r=l.tag,r===13){if(r=Ns(l),r!==null){n.blockedOn=r,Vi(n.priority,function(){zi(l)});return}}else if(r===3&&l.stateNode.current.memoizedState.isDehydrated){n.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Xl(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var l=Yu(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(l===null){l=n.nativeEvent;var f=new l.constructor(l.type,l);Ee=f,l.target.dispatchEvent(f),Ee=null}else return r=Wo(l),r!==null&&jt(r),n.blockedOn=l,!1;r.shift()}return!0}function xm(n,r,l){Xl(n)&&l.delete(r)}function iy(){er=!1,jr!==null&&Xl(jr)&&(jr=null),qr!==null&&Xl(qr)&&(qr=null),Yr!==null&&Xl(Yr)&&(Yr=null),Co.forEach(xm),Ro.forEach(xm)}function No(n,r){n.blockedOn===r&&(n.blockedOn=null,er||(er=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,iy)))}function Do(n){function r(m){return No(m,n)}if(0<Ds.length){No(Ds[0],n);for(var l=1;l<Ds.length;l++){var f=Ds[l];f.blockedOn===n&&(f.blockedOn=null)}}for(jr!==null&&No(jr,n),qr!==null&&No(qr,n),Yr!==null&&No(Yr,n),Co.forEach(r),Ro.forEach(r),l=0;l<$r.length;l++)f=$r[l],f.blockedOn===n&&(f.blockedOn=null);for(;0<$r.length&&(l=$r[0],l.blockedOn===null);)vm(l),l.blockedOn===null&&$r.shift()}var xa=C.ReactCurrentBatchConfig,jl=!0;function ry(n,r,l,f){var m=_t,v=xa.transition;xa.transition=null;try{_t=1,qu(n,r,l,f)}finally{_t=m,xa.transition=v}}function sy(n,r,l,f){var m=_t,v=xa.transition;xa.transition=null;try{_t=4,qu(n,r,l,f)}finally{_t=m,xa.transition=v}}function qu(n,r,l,f){if(jl){var m=Yu(n,r,l,f);if(m===null)df(n,r,f,ql,l),_m(n,f);else if(ny(m,n,r,l,f))f.stopPropagation();else if(_m(n,f),r&4&&-1<ty.indexOf(n)){for(;m!==null;){var v=Wo(m);if(v!==null&&Rt(v),v=Yu(n,r,l,f),v===null&&df(n,r,f,ql,l),v===m)break;m=v}m!==null&&f.stopPropagation()}else df(n,r,f,null,l)}}var ql=null;function Yu(n,r,l,f){if(ql=null,n=nt(f),n=Ls(n),n!==null)if(r=Qi(n),r===null)n=null;else if(l=r.tag,l===13){if(n=Ns(r),n!==null)return n;n=null}else if(l===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return ql=n,null}function ym(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(ju()){case Ao:return 1;case N:return 4;case Z:case le:return 16;case ae:return 536870912;default:return 16}default:return 16}}var Kr=null,$u=null,Yl=null;function Sm(){if(Yl)return Yl;var n,r=$u,l=r.length,f,m="value"in Kr?Kr.value:Kr.textContent,v=m.length;for(n=0;n<l&&r[n]===m[n];n++);var A=l-n;for(f=1;f<=A&&r[l-f]===m[v-f];f++);return Yl=m.slice(n,1<f?1-f:void 0)}function $l(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function Kl(){return!0}function Mm(){return!1}function ui(n){function r(l,f,m,v,A){this._reactName=l,this._targetInst=m,this.type=f,this.nativeEvent=v,this.target=A,this.currentTarget=null;for(var B in n)n.hasOwnProperty(B)&&(l=n[B],this[B]=l?l(v):v[B]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?Kl:Mm,this.isPropagationStopped=Mm,this}return ee(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=Kl)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=Kl)},persist:function(){},isPersistent:Kl}),r}var ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ku=ui(ya),Lo=ee({},ya,{view:0,detail:0}),ay=ui(Lo),Zu,Ju,Io,Zl=ee({},Lo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ef,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Io&&(Io&&n.type==="mousemove"?(Zu=n.screenX-Io.screenX,Ju=n.screenY-Io.screenY):Ju=Zu=0,Io=n),Zu)},movementY:function(n){return"movementY"in n?n.movementY:Ju}}),Em=ui(Zl),oy=ee({},Zl,{dataTransfer:0}),ly=ui(oy),cy=ee({},Lo,{relatedTarget:0}),Qu=ui(cy),uy=ee({},ya,{animationName:0,elapsedTime:0,pseudoElement:0}),fy=ui(uy),dy=ee({},ya,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),hy=ui(dy),py=ee({},ya,{data:0}),Tm=ui(py),my={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},gy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_y={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function vy(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=_y[n])?!!r[n]:!1}function ef(){return vy}var xy=ee({},Lo,{key:function(n){if(n.key){var r=my[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=$l(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?gy[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ef,charCode:function(n){return n.type==="keypress"?$l(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?$l(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),yy=ui(xy),Sy=ee({},Zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),wm=ui(Sy),My=ee({},Lo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ef}),Ey=ui(My),Ty=ee({},ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),wy=ui(Ty),by=ee({},Zl,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Ay=ui(by),Cy=[9,13,27,32],tf=u&&"CompositionEvent"in window,Uo=null;u&&"documentMode"in document&&(Uo=document.documentMode);var Ry=u&&"TextEvent"in window&&!Uo,bm=u&&(!tf||Uo&&8<Uo&&11>=Uo),Am=" ",Cm=!1;function Rm(n,r){switch(n){case"keyup":return Cy.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Pm(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Sa=!1;function Py(n,r){switch(n){case"compositionend":return Pm(r);case"keypress":return r.which!==32?null:(Cm=!0,Am);case"textInput":return n=r.data,n===Am&&Cm?null:n;default:return null}}function Ny(n,r){if(Sa)return n==="compositionend"||!tf&&Rm(n,r)?(n=Sm(),Yl=$u=Kr=null,Sa=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return bm&&r.locale!=="ko"?null:r.data;default:return null}}var Dy={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Nm(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!Dy[n.type]:r==="textarea"}function Dm(n,r,l,f){de(f),r=nc(r,"onChange"),0<r.length&&(l=new Ku("onChange","change",null,l,f),n.push({event:l,listeners:r}))}var Fo=null,Oo=null;function Ly(n){Km(n,0)}function Jl(n){var r=ba(n);if(Bt(r))return n}function Iy(n,r){if(n==="change")return r}var Lm=!1;if(u){var nf;if(u){var rf="oninput"in document;if(!rf){var Im=document.createElement("div");Im.setAttribute("oninput","return;"),rf=typeof Im.oninput=="function"}nf=rf}else nf=!1;Lm=nf&&(!document.documentMode||9<document.documentMode)}function Um(){Fo&&(Fo.detachEvent("onpropertychange",Fm),Oo=Fo=null)}function Fm(n){if(n.propertyName==="value"&&Jl(Oo)){var r=[];Dm(r,Oo,n,nt(n)),at(Ly,r)}}function Uy(n,r,l){n==="focusin"?(Um(),Fo=r,Oo=l,Fo.attachEvent("onpropertychange",Fm)):n==="focusout"&&Um()}function Fy(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Jl(Oo)}function Oy(n,r){if(n==="click")return Jl(r)}function ky(n,r){if(n==="input"||n==="change")return Jl(r)}function By(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Gi=typeof Object.is=="function"?Object.is:By;function ko(n,r){if(Gi(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var l=Object.keys(n),f=Object.keys(r);if(l.length!==f.length)return!1;for(f=0;f<l.length;f++){var m=l[f];if(!d.call(r,m)||!Gi(n[m],r[m]))return!1}return!0}function Om(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function km(n,r){var l=Om(n);n=0;for(var f;l;){if(l.nodeType===3){if(f=n+l.textContent.length,n<=r&&f>=r)return{node:l,offset:r-n};n=f}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=Om(l)}}function Bm(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?Bm(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function zm(){for(var n=window,r=ut();r instanceof n.HTMLIFrameElement;){try{var l=typeof r.contentWindow.location.href=="string"}catch{l=!1}if(l)n=r.contentWindow;else break;r=ut(n.document)}return r}function sf(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function zy(n){var r=zm(),l=n.focusedElem,f=n.selectionRange;if(r!==l&&l&&l.ownerDocument&&Bm(l.ownerDocument.documentElement,l)){if(f!==null&&sf(l)){if(r=f.start,n=f.end,n===void 0&&(n=r),"selectionStart"in l)l.selectionStart=r,l.selectionEnd=Math.min(n,l.value.length);else if(n=(r=l.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var m=l.textContent.length,v=Math.min(f.start,m);f=f.end===void 0?v:Math.min(f.end,m),!n.extend&&v>f&&(m=f,f=v,v=m),m=km(l,v);var A=km(l,f);m&&A&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==A.node||n.focusOffset!==A.offset)&&(r=r.createRange(),r.setStart(m.node,m.offset),n.removeAllRanges(),v>f?(n.addRange(r),n.extend(A.node,A.offset)):(r.setEnd(A.node,A.offset),n.addRange(r)))}}for(r=[],n=l;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<r.length;l++)n=r[l],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Vy=u&&"documentMode"in document&&11>=document.documentMode,Ma=null,af=null,Bo=null,of=!1;function Vm(n,r,l){var f=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;of||Ma==null||Ma!==ut(f)||(f=Ma,"selectionStart"in f&&sf(f)?f={start:f.selectionStart,end:f.selectionEnd}:(f=(f.ownerDocument&&f.ownerDocument.defaultView||window).getSelection(),f={anchorNode:f.anchorNode,anchorOffset:f.anchorOffset,focusNode:f.focusNode,focusOffset:f.focusOffset}),Bo&&ko(Bo,f)||(Bo=f,f=nc(af,"onSelect"),0<f.length&&(r=new Ku("onSelect","select",null,r,l),n.push({event:r,listeners:f}),r.target=Ma)))}function Ql(n,r){var l={};return l[n.toLowerCase()]=r.toLowerCase(),l["Webkit"+n]="webkit"+r,l["Moz"+n]="moz"+r,l}var Ea={animationend:Ql("Animation","AnimationEnd"),animationiteration:Ql("Animation","AnimationIteration"),animationstart:Ql("Animation","AnimationStart"),transitionend:Ql("Transition","TransitionEnd")},lf={},Gm={};u&&(Gm=document.createElement("div").style,"AnimationEvent"in window||(delete Ea.animationend.animation,delete Ea.animationiteration.animation,delete Ea.animationstart.animation),"TransitionEvent"in window||delete Ea.transitionend.transition);function ec(n){if(lf[n])return lf[n];if(!Ea[n])return n;var r=Ea[n],l;for(l in r)if(r.hasOwnProperty(l)&&l in Gm)return lf[n]=r[l];return n}var Hm=ec("animationend"),Wm=ec("animationiteration"),Xm=ec("animationstart"),jm=ec("transitionend"),qm=new Map,Ym="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(n,r){qm.set(n,r),o(r,[n])}for(var cf=0;cf<Ym.length;cf++){var uf=Ym[cf],Gy=uf.toLowerCase(),Hy=uf[0].toUpperCase()+uf.slice(1);Zr(Gy,"on"+Hy)}Zr(Hm,"onAnimationEnd"),Zr(Wm,"onAnimationIteration"),Zr(Xm,"onAnimationStart"),Zr("dblclick","onDoubleClick"),Zr("focusin","onFocus"),Zr("focusout","onBlur"),Zr(jm,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),o("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),o("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),o("onBeforeInput",["compositionend","keypress","textInput","paste"]),o("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),o("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var zo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Wy=new Set("cancel close invalid load scroll toggle".split(" ").concat(zo));function $m(n,r,l){var f=n.type||"unknown-event";n.currentTarget=l,Gl(f,r,void 0,n),n.currentTarget=null}function Km(n,r){r=(r&4)!==0;for(var l=0;l<n.length;l++){var f=n[l],m=f.event;f=f.listeners;e:{var v=void 0;if(r)for(var A=f.length-1;0<=A;A--){var B=f[A],H=B.instance,ce=B.currentTarget;if(B=B.listener,H!==v&&m.isPropagationStopped())break e;$m(m,B,ce),v=H}else for(A=0;A<f.length;A++){if(B=f[A],H=B.instance,ce=B.currentTarget,B=B.listener,H!==v&&m.isPropagationStopped())break e;$m(m,B,ce),v=H}}}if(Ps)throw n=_a,Ps=!1,_a=null,n}function qt(n,r){var l=r[vf];l===void 0&&(l=r[vf]=new Set);var f=n+"__bubble";l.has(f)||(Zm(r,n,2,!1),l.add(f))}function ff(n,r,l){var f=0;r&&(f|=4),Zm(l,n,f,r)}var tc="_reactListening"+Math.random().toString(36).slice(2);function Vo(n){if(!n[tc]){n[tc]=!0,i.forEach(function(l){l!=="selectionchange"&&(Wy.has(l)||ff(l,!1,n),ff(l,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[tc]||(r[tc]=!0,ff("selectionchange",!1,r))}}function Zm(n,r,l,f){switch(ym(r)){case 1:var m=ry;break;case 4:m=sy;break;default:m=qu}l=m.bind(null,r,l,n),m=void 0,!At||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(m=!0),f?m!==void 0?n.addEventListener(r,l,{capture:!0,passive:m}):n.addEventListener(r,l,!0):m!==void 0?n.addEventListener(r,l,{passive:m}):n.addEventListener(r,l,!1)}function df(n,r,l,f,m){var v=f;if((r&1)===0&&(r&2)===0&&f!==null)e:for(;;){if(f===null)return;var A=f.tag;if(A===3||A===4){var B=f.stateNode.containerInfo;if(B===m||B.nodeType===8&&B.parentNode===m)break;if(A===4)for(A=f.return;A!==null;){var H=A.tag;if((H===3||H===4)&&(H=A.stateNode.containerInfo,H===m||H.nodeType===8&&H.parentNode===m))return;A=A.return}for(;B!==null;){if(A=Ls(B),A===null)return;if(H=A.tag,H===5||H===6){f=v=A;continue e}B=B.parentNode}}f=f.return}at(function(){var ce=v,xe=nt(l),Se=[];e:{var ve=qm.get(n);if(ve!==void 0){var Ve=Ku,We=n;switch(n){case"keypress":if($l(l)===0)break e;case"keydown":case"keyup":Ve=yy;break;case"focusin":We="focus",Ve=Qu;break;case"focusout":We="blur",Ve=Qu;break;case"beforeblur":case"afterblur":Ve=Qu;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ve=Em;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ve=ly;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ve=Ey;break;case Hm:case Wm:case Xm:Ve=fy;break;case jm:Ve=wy;break;case"scroll":Ve=ay;break;case"wheel":Ve=Ay;break;case"copy":case"cut":case"paste":Ve=hy;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ve=wm}var qe=(r&4)!==0,cn=!qe&&n==="scroll",ie=qe?ve!==null?ve+"Capture":null:ve;qe=[];for(var Y=ce,oe;Y!==null;){oe=Y;var Te=oe.stateNode;if(oe.tag===5&&Te!==null&&(oe=Te,ie!==null&&(Te=Ut(Y,ie),Te!=null&&qe.push(Go(Y,Te,oe)))),cn)break;Y=Y.return}0<qe.length&&(ve=new Ve(ve,We,null,l,xe),Se.push({event:ve,listeners:qe}))}}if((r&7)===0){e:{if(ve=n==="mouseover"||n==="pointerover",Ve=n==="mouseout"||n==="pointerout",ve&&l!==Ee&&(We=l.relatedTarget||l.fromElement)&&(Ls(We)||We[Er]))break e;if((Ve||ve)&&(ve=xe.window===xe?xe:(ve=xe.ownerDocument)?ve.defaultView||ve.parentWindow:window,Ve?(We=l.relatedTarget||l.toElement,Ve=ce,We=We?Ls(We):null,We!==null&&(cn=Qi(We),We!==cn||We.tag!==5&&We.tag!==6)&&(We=null)):(Ve=null,We=ce),Ve!==We)){if(qe=Em,Te="onMouseLeave",ie="onMouseEnter",Y="mouse",(n==="pointerout"||n==="pointerover")&&(qe=wm,Te="onPointerLeave",ie="onPointerEnter",Y="pointer"),cn=Ve==null?ve:ba(Ve),oe=We==null?ve:ba(We),ve=new qe(Te,Y+"leave",Ve,l,xe),ve.target=cn,ve.relatedTarget=oe,Te=null,Ls(xe)===ce&&(qe=new qe(ie,Y+"enter",We,l,xe),qe.target=oe,qe.relatedTarget=cn,Te=qe),cn=Te,Ve&&We)t:{for(qe=Ve,ie=We,Y=0,oe=qe;oe;oe=Ta(oe))Y++;for(oe=0,Te=ie;Te;Te=Ta(Te))oe++;for(;0<Y-oe;)qe=Ta(qe),Y--;for(;0<oe-Y;)ie=Ta(ie),oe--;for(;Y--;){if(qe===ie||ie!==null&&qe===ie.alternate)break t;qe=Ta(qe),ie=Ta(ie)}qe=null}else qe=null;Ve!==null&&Jm(Se,ve,Ve,qe,!1),We!==null&&cn!==null&&Jm(Se,cn,We,qe,!0)}}e:{if(ve=ce?ba(ce):window,Ve=ve.nodeName&&ve.nodeName.toLowerCase(),Ve==="select"||Ve==="input"&&ve.type==="file")var $e=Iy;else if(Nm(ve))if(Lm)$e=ky;else{$e=Fy;var et=Uy}else(Ve=ve.nodeName)&&Ve.toLowerCase()==="input"&&(ve.type==="checkbox"||ve.type==="radio")&&($e=Oy);if($e&&($e=$e(n,ce))){Dm(Se,$e,l,xe);break e}et&&et(n,ve,ce),n==="focusout"&&(et=ve._wrapperState)&&et.controlled&&ve.type==="number"&&bn(ve,"number",ve.value)}switch(et=ce?ba(ce):window,n){case"focusin":(Nm(et)||et.contentEditable==="true")&&(Ma=et,af=ce,Bo=null);break;case"focusout":Bo=af=Ma=null;break;case"mousedown":of=!0;break;case"contextmenu":case"mouseup":case"dragend":of=!1,Vm(Se,l,xe);break;case"selectionchange":if(Vy)break;case"keydown":case"keyup":Vm(Se,l,xe)}var tt;if(tf)e:{switch(n){case"compositionstart":var it="onCompositionStart";break e;case"compositionend":it="onCompositionEnd";break e;case"compositionupdate":it="onCompositionUpdate";break e}it=void 0}else Sa?Rm(n,l)&&(it="onCompositionEnd"):n==="keydown"&&l.keyCode===229&&(it="onCompositionStart");it&&(bm&&l.locale!=="ko"&&(Sa||it!=="onCompositionStart"?it==="onCompositionEnd"&&Sa&&(tt=Sm()):(Kr=xe,$u="value"in Kr?Kr.value:Kr.textContent,Sa=!0)),et=nc(ce,it),0<et.length&&(it=new Tm(it,n,null,l,xe),Se.push({event:it,listeners:et}),tt?it.data=tt:(tt=Pm(l),tt!==null&&(it.data=tt)))),(tt=Ry?Py(n,l):Ny(n,l))&&(ce=nc(ce,"onBeforeInput"),0<ce.length&&(xe=new Tm("onBeforeInput","beforeinput",null,l,xe),Se.push({event:xe,listeners:ce}),xe.data=tt))}Km(Se,r)})}function Go(n,r,l){return{instance:n,listener:r,currentTarget:l}}function nc(n,r){for(var l=r+"Capture",f=[];n!==null;){var m=n,v=m.stateNode;m.tag===5&&v!==null&&(m=v,v=Ut(n,l),v!=null&&f.unshift(Go(n,v,m)),v=Ut(n,r),v!=null&&f.push(Go(n,v,m))),n=n.return}return f}function Ta(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Jm(n,r,l,f,m){for(var v=r._reactName,A=[];l!==null&&l!==f;){var B=l,H=B.alternate,ce=B.stateNode;if(H!==null&&H===f)break;B.tag===5&&ce!==null&&(B=ce,m?(H=Ut(l,v),H!=null&&A.unshift(Go(l,H,B))):m||(H=Ut(l,v),H!=null&&A.push(Go(l,H,B)))),l=l.return}A.length!==0&&n.push({event:r,listeners:A})}var Xy=/\r\n?/g,jy=/\u0000|\uFFFD/g;function Qm(n){return(typeof n=="string"?n:""+n).replace(Xy,`
`).replace(jy,"")}function ic(n,r,l){if(r=Qm(r),Qm(n)!==r&&l)throw Error(t(425))}function rc(){}var hf=null,pf=null;function mf(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var gf=typeof setTimeout=="function"?setTimeout:void 0,qy=typeof clearTimeout=="function"?clearTimeout:void 0,eg=typeof Promise=="function"?Promise:void 0,Yy=typeof queueMicrotask=="function"?queueMicrotask:typeof eg<"u"?function(n){return eg.resolve(null).then(n).catch($y)}:gf;function $y(n){setTimeout(function(){throw n})}function _f(n,r){var l=r,f=0;do{var m=l.nextSibling;if(n.removeChild(l),m&&m.nodeType===8)if(l=m.data,l==="/$"){if(f===0){n.removeChild(m),Do(r);return}f--}else l!=="$"&&l!=="$?"&&l!=="$!"||f++;l=m}while(l);Do(r)}function Jr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function tg(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="$"||l==="$!"||l==="$?"){if(r===0)return n;r--}else l==="/$"&&r++}n=n.previousSibling}return null}var wa=Math.random().toString(36).slice(2),tr="__reactFiber$"+wa,Ho="__reactProps$"+wa,Er="__reactContainer$"+wa,vf="__reactEvents$"+wa,Ky="__reactListeners$"+wa,Zy="__reactHandles$"+wa;function Ls(n){var r=n[tr];if(r)return r;for(var l=n.parentNode;l;){if(r=l[Er]||l[tr]){if(l=r.alternate,r.child!==null||l!==null&&l.child!==null)for(n=tg(n);n!==null;){if(l=n[tr])return l;n=tg(n)}return r}n=l,l=n.parentNode}return null}function Wo(n){return n=n[tr]||n[Er],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function ba(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function sc(n){return n[Ho]||null}var xf=[],Aa=-1;function Qr(n){return{current:n}}function Yt(n){0>Aa||(n.current=xf[Aa],xf[Aa]=null,Aa--)}function Ht(n,r){Aa++,xf[Aa]=n.current,n.current=r}var es={},In=Qr(es),Kn=Qr(!1),Is=es;function Ca(n,r){var l=n.type.contextTypes;if(!l)return es;var f=n.stateNode;if(f&&f.__reactInternalMemoizedUnmaskedChildContext===r)return f.__reactInternalMemoizedMaskedChildContext;var m={},v;for(v in l)m[v]=r[v];return f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=m),m}function Zn(n){return n=n.childContextTypes,n!=null}function ac(){Yt(Kn),Yt(In)}function ng(n,r,l){if(In.current!==es)throw Error(t(168));Ht(In,r),Ht(Kn,l)}function ig(n,r,l){var f=n.stateNode;if(r=r.childContextTypes,typeof f.getChildContext!="function")return l;f=f.getChildContext();for(var m in f)if(!(m in r))throw Error(t(108,ye(n)||"Unknown",m));return ee({},l,f)}function oc(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||es,Is=In.current,Ht(In,n),Ht(Kn,Kn.current),!0}function rg(n,r,l){var f=n.stateNode;if(!f)throw Error(t(169));l?(n=ig(n,r,Is),f.__reactInternalMemoizedMergedChildContext=n,Yt(Kn),Yt(In),Ht(In,n)):Yt(Kn),Ht(Kn,l)}var Tr=null,lc=!1,yf=!1;function sg(n){Tr===null?Tr=[n]:Tr.push(n)}function Jy(n){lc=!0,sg(n)}function ts(){if(!yf&&Tr!==null){yf=!0;var n=0,r=_t;try{var l=Tr;for(_t=1;n<l.length;n++){var f=l[n];do f=f(!0);while(f!==null)}Tr=null,lc=!1}catch(m){throw Tr!==null&&(Tr=Tr.slice(n+1)),Hl(Ao,ts),m}finally{_t=r,yf=!1}}return null}var Ra=[],Pa=0,cc=null,uc=0,Ai=[],Ci=0,Us=null,wr=1,br="";function Fs(n,r){Ra[Pa++]=uc,Ra[Pa++]=cc,cc=n,uc=r}function ag(n,r,l){Ai[Ci++]=wr,Ai[Ci++]=br,Ai[Ci++]=Us,Us=n;var f=wr;n=br;var m=32-Ae(f)-1;f&=~(1<<m),l+=1;var v=32-Ae(r)+m;if(30<v){var A=m-m%5;v=(f&(1<<A)-1).toString(32),f>>=A,m-=A,wr=1<<32-Ae(r)+m|l<<m|f,br=v+n}else wr=1<<v|l<<m|f,br=n}function Sf(n){n.return!==null&&(Fs(n,1),ag(n,1,0))}function Mf(n){for(;n===cc;)cc=Ra[--Pa],Ra[Pa]=null,uc=Ra[--Pa],Ra[Pa]=null;for(;n===Us;)Us=Ai[--Ci],Ai[Ci]=null,br=Ai[--Ci],Ai[Ci]=null,wr=Ai[--Ci],Ai[Ci]=null}var fi=null,di=null,Kt=!1,Hi=null;function og(n,r){var l=Di(5,null,null,0);l.elementType="DELETED",l.stateNode=r,l.return=n,r=n.deletions,r===null?(n.deletions=[l],n.flags|=16):r.push(l)}function lg(n,r){switch(n.tag){case 5:var l=n.type;return r=r.nodeType!==1||l.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,fi=n,di=Jr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,fi=n,di=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(l=Us!==null?{id:wr,overflow:br}:null,n.memoizedState={dehydrated:r,treeContext:l,retryLane:1073741824},l=Di(18,null,null,0),l.stateNode=r,l.return=n,n.child=l,fi=n,di=null,!0):!1;default:return!1}}function Ef(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Tf(n){if(Kt){var r=di;if(r){var l=r;if(!lg(n,r)){if(Ef(n))throw Error(t(418));r=Jr(l.nextSibling);var f=fi;r&&lg(n,r)?og(f,l):(n.flags=n.flags&-4097|2,Kt=!1,fi=n)}}else{if(Ef(n))throw Error(t(418));n.flags=n.flags&-4097|2,Kt=!1,fi=n}}}function cg(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;fi=n}function fc(n){if(n!==fi)return!1;if(!Kt)return cg(n),Kt=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!mf(n.type,n.memoizedProps)),r&&(r=di)){if(Ef(n))throw ug(),Error(t(418));for(;r;)og(n,r),r=Jr(r.nextSibling)}if(cg(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var l=n.data;if(l==="/$"){if(r===0){di=Jr(n.nextSibling);break e}r--}else l!=="$"&&l!=="$!"&&l!=="$?"||r++}n=n.nextSibling}di=null}}else di=fi?Jr(n.stateNode.nextSibling):null;return!0}function ug(){for(var n=di;n;)n=Jr(n.nextSibling)}function Na(){di=fi=null,Kt=!1}function wf(n){Hi===null?Hi=[n]:Hi.push(n)}var Qy=C.ReactCurrentBatchConfig;function Xo(n,r,l){if(n=l.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(t(309));var f=l.stateNode}if(!f)throw Error(t(147,n));var m=f,v=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===v?r.ref:(r=function(A){var B=m.refs;A===null?delete B[v]:B[v]=A},r._stringRef=v,r)}if(typeof n!="string")throw Error(t(284));if(!l._owner)throw Error(t(290,n))}return n}function dc(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function fg(n){var r=n._init;return r(n._payload)}function dg(n){function r(ie,Y){if(n){var oe=ie.deletions;oe===null?(ie.deletions=[Y],ie.flags|=16):oe.push(Y)}}function l(ie,Y){if(!n)return null;for(;Y!==null;)r(ie,Y),Y=Y.sibling;return null}function f(ie,Y){for(ie=new Map;Y!==null;)Y.key!==null?ie.set(Y.key,Y):ie.set(Y.index,Y),Y=Y.sibling;return ie}function m(ie,Y){return ie=cs(ie,Y),ie.index=0,ie.sibling=null,ie}function v(ie,Y,oe){return ie.index=oe,n?(oe=ie.alternate,oe!==null?(oe=oe.index,oe<Y?(ie.flags|=2,Y):oe):(ie.flags|=2,Y)):(ie.flags|=1048576,Y)}function A(ie){return n&&ie.alternate===null&&(ie.flags|=2),ie}function B(ie,Y,oe,Te){return Y===null||Y.tag!==6?(Y=gd(oe,ie.mode,Te),Y.return=ie,Y):(Y=m(Y,oe),Y.return=ie,Y)}function H(ie,Y,oe,Te){var $e=oe.type;return $e===I?xe(ie,Y,oe.props.children,Te,oe.key):Y!==null&&(Y.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===J&&fg($e)===Y.type)?(Te=m(Y,oe.props),Te.ref=Xo(ie,Y,oe),Te.return=ie,Te):(Te=Fc(oe.type,oe.key,oe.props,null,ie.mode,Te),Te.ref=Xo(ie,Y,oe),Te.return=ie,Te)}function ce(ie,Y,oe,Te){return Y===null||Y.tag!==4||Y.stateNode.containerInfo!==oe.containerInfo||Y.stateNode.implementation!==oe.implementation?(Y=_d(oe,ie.mode,Te),Y.return=ie,Y):(Y=m(Y,oe.children||[]),Y.return=ie,Y)}function xe(ie,Y,oe,Te,$e){return Y===null||Y.tag!==7?(Y=Ws(oe,ie.mode,Te,$e),Y.return=ie,Y):(Y=m(Y,oe),Y.return=ie,Y)}function Se(ie,Y,oe){if(typeof Y=="string"&&Y!==""||typeof Y=="number")return Y=gd(""+Y,ie.mode,oe),Y.return=ie,Y;if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case L:return oe=Fc(Y.type,Y.key,Y.props,null,ie.mode,oe),oe.ref=Xo(ie,null,Y),oe.return=ie,oe;case D:return Y=_d(Y,ie.mode,oe),Y.return=ie,Y;case J:var Te=Y._init;return Se(ie,Te(Y._payload),oe)}if(q(Y)||X(Y))return Y=Ws(Y,ie.mode,oe,null),Y.return=ie,Y;dc(ie,Y)}return null}function ve(ie,Y,oe,Te){var $e=Y!==null?Y.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return $e!==null?null:B(ie,Y,""+oe,Te);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case L:return oe.key===$e?H(ie,Y,oe,Te):null;case D:return oe.key===$e?ce(ie,Y,oe,Te):null;case J:return $e=oe._init,ve(ie,Y,$e(oe._payload),Te)}if(q(oe)||X(oe))return $e!==null?null:xe(ie,Y,oe,Te,null);dc(ie,oe)}return null}function Ve(ie,Y,oe,Te,$e){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return ie=ie.get(oe)||null,B(Y,ie,""+Te,$e);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case L:return ie=ie.get(Te.key===null?oe:Te.key)||null,H(Y,ie,Te,$e);case D:return ie=ie.get(Te.key===null?oe:Te.key)||null,ce(Y,ie,Te,$e);case J:var et=Te._init;return Ve(ie,Y,oe,et(Te._payload),$e)}if(q(Te)||X(Te))return ie=ie.get(oe)||null,xe(Y,ie,Te,$e,null);dc(Y,Te)}return null}function We(ie,Y,oe,Te){for(var $e=null,et=null,tt=Y,it=Y=0,En=null;tt!==null&&it<oe.length;it++){tt.index>it?(En=tt,tt=null):En=tt.sibling;var Ct=ve(ie,tt,oe[it],Te);if(Ct===null){tt===null&&(tt=En);break}n&&tt&&Ct.alternate===null&&r(ie,tt),Y=v(Ct,Y,it),et===null?$e=Ct:et.sibling=Ct,et=Ct,tt=En}if(it===oe.length)return l(ie,tt),Kt&&Fs(ie,it),$e;if(tt===null){for(;it<oe.length;it++)tt=Se(ie,oe[it],Te),tt!==null&&(Y=v(tt,Y,it),et===null?$e=tt:et.sibling=tt,et=tt);return Kt&&Fs(ie,it),$e}for(tt=f(ie,tt);it<oe.length;it++)En=Ve(tt,ie,it,oe[it],Te),En!==null&&(n&&En.alternate!==null&&tt.delete(En.key===null?it:En.key),Y=v(En,Y,it),et===null?$e=En:et.sibling=En,et=En);return n&&tt.forEach(function(us){return r(ie,us)}),Kt&&Fs(ie,it),$e}function qe(ie,Y,oe,Te){var $e=X(oe);if(typeof $e!="function")throw Error(t(150));if(oe=$e.call(oe),oe==null)throw Error(t(151));for(var et=$e=null,tt=Y,it=Y=0,En=null,Ct=oe.next();tt!==null&&!Ct.done;it++,Ct=oe.next()){tt.index>it?(En=tt,tt=null):En=tt.sibling;var us=ve(ie,tt,Ct.value,Te);if(us===null){tt===null&&(tt=En);break}n&&tt&&us.alternate===null&&r(ie,tt),Y=v(us,Y,it),et===null?$e=us:et.sibling=us,et=us,tt=En}if(Ct.done)return l(ie,tt),Kt&&Fs(ie,it),$e;if(tt===null){for(;!Ct.done;it++,Ct=oe.next())Ct=Se(ie,Ct.value,Te),Ct!==null&&(Y=v(Ct,Y,it),et===null?$e=Ct:et.sibling=Ct,et=Ct);return Kt&&Fs(ie,it),$e}for(tt=f(ie,tt);!Ct.done;it++,Ct=oe.next())Ct=Ve(tt,ie,it,Ct.value,Te),Ct!==null&&(n&&Ct.alternate!==null&&tt.delete(Ct.key===null?it:Ct.key),Y=v(Ct,Y,it),et===null?$e=Ct:et.sibling=Ct,et=Ct);return n&&tt.forEach(function(DS){return r(ie,DS)}),Kt&&Fs(ie,it),$e}function cn(ie,Y,oe,Te){if(typeof oe=="object"&&oe!==null&&oe.type===I&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case L:e:{for(var $e=oe.key,et=Y;et!==null;){if(et.key===$e){if($e=oe.type,$e===I){if(et.tag===7){l(ie,et.sibling),Y=m(et,oe.props.children),Y.return=ie,ie=Y;break e}}else if(et.elementType===$e||typeof $e=="object"&&$e!==null&&$e.$$typeof===J&&fg($e)===et.type){l(ie,et.sibling),Y=m(et,oe.props),Y.ref=Xo(ie,et,oe),Y.return=ie,ie=Y;break e}l(ie,et);break}else r(ie,et);et=et.sibling}oe.type===I?(Y=Ws(oe.props.children,ie.mode,Te,oe.key),Y.return=ie,ie=Y):(Te=Fc(oe.type,oe.key,oe.props,null,ie.mode,Te),Te.ref=Xo(ie,Y,oe),Te.return=ie,ie=Te)}return A(ie);case D:e:{for(et=oe.key;Y!==null;){if(Y.key===et)if(Y.tag===4&&Y.stateNode.containerInfo===oe.containerInfo&&Y.stateNode.implementation===oe.implementation){l(ie,Y.sibling),Y=m(Y,oe.children||[]),Y.return=ie,ie=Y;break e}else{l(ie,Y);break}else r(ie,Y);Y=Y.sibling}Y=_d(oe,ie.mode,Te),Y.return=ie,ie=Y}return A(ie);case J:return et=oe._init,cn(ie,Y,et(oe._payload),Te)}if(q(oe))return We(ie,Y,oe,Te);if(X(oe))return qe(ie,Y,oe,Te);dc(ie,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,Y!==null&&Y.tag===6?(l(ie,Y.sibling),Y=m(Y,oe),Y.return=ie,ie=Y):(l(ie,Y),Y=gd(oe,ie.mode,Te),Y.return=ie,ie=Y),A(ie)):l(ie,Y)}return cn}var Da=dg(!0),hg=dg(!1),hc=Qr(null),pc=null,La=null,bf=null;function Af(){bf=La=pc=null}function Cf(n){var r=hc.current;Yt(hc),n._currentValue=r}function Rf(n,r,l){for(;n!==null;){var f=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,f!==null&&(f.childLanes|=r)):f!==null&&(f.childLanes&r)!==r&&(f.childLanes|=r),n===l)break;n=n.return}}function Ia(n,r){pc=n,bf=La=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(Jn=!0),n.firstContext=null)}function Ri(n){var r=n._currentValue;if(bf!==n)if(n={context:n,memoizedValue:r,next:null},La===null){if(pc===null)throw Error(t(308));La=n,pc.dependencies={lanes:0,firstContext:n}}else La=La.next=n;return r}var Os=null;function Pf(n){Os===null?Os=[n]:Os.push(n)}function pg(n,r,l,f){var m=r.interleaved;return m===null?(l.next=l,Pf(r)):(l.next=m.next,m.next=l),r.interleaved=l,Ar(n,f)}function Ar(n,r){n.lanes|=r;var l=n.alternate;for(l!==null&&(l.lanes|=r),l=n,n=n.return;n!==null;)n.childLanes|=r,l=n.alternate,l!==null&&(l.childLanes|=r),l=n,n=n.return;return l.tag===3?l.stateNode:null}var ns=!1;function Nf(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function mg(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Cr(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function is(n,r,l){var f=n.updateQueue;if(f===null)return null;if(f=f.shared,(Tt&2)!==0){var m=f.pending;return m===null?r.next=r:(r.next=m.next,m.next=r),f.pending=r,Ar(n,l)}return m=f.interleaved,m===null?(r.next=r,Pf(f)):(r.next=m.next,m.next=r),f.interleaved=r,Ar(n,l)}function mc(n,r,l){if(r=r.updateQueue,r!==null&&(r=r.shared,(l&4194240)!==0)){var f=r.lanes;f&=n.pendingLanes,l|=f,r.lanes=l,$n(n,l)}}function gg(n,r){var l=n.updateQueue,f=n.alternate;if(f!==null&&(f=f.updateQueue,l===f)){var m=null,v=null;if(l=l.firstBaseUpdate,l!==null){do{var A={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};v===null?m=v=A:v=v.next=A,l=l.next}while(l!==null);v===null?m=v=r:v=v.next=r}else m=v=r;l={baseState:f.baseState,firstBaseUpdate:m,lastBaseUpdate:v,shared:f.shared,effects:f.effects},n.updateQueue=l;return}n=l.lastBaseUpdate,n===null?l.firstBaseUpdate=r:n.next=r,l.lastBaseUpdate=r}function gc(n,r,l,f){var m=n.updateQueue;ns=!1;var v=m.firstBaseUpdate,A=m.lastBaseUpdate,B=m.shared.pending;if(B!==null){m.shared.pending=null;var H=B,ce=H.next;H.next=null,A===null?v=ce:A.next=ce,A=H;var xe=n.alternate;xe!==null&&(xe=xe.updateQueue,B=xe.lastBaseUpdate,B!==A&&(B===null?xe.firstBaseUpdate=ce:B.next=ce,xe.lastBaseUpdate=H))}if(v!==null){var Se=m.baseState;A=0,xe=ce=H=null,B=v;do{var ve=B.lane,Ve=B.eventTime;if((f&ve)===ve){xe!==null&&(xe=xe.next={eventTime:Ve,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var We=n,qe=B;switch(ve=r,Ve=l,qe.tag){case 1:if(We=qe.payload,typeof We=="function"){Se=We.call(Ve,Se,ve);break e}Se=We;break e;case 3:We.flags=We.flags&-65537|128;case 0:if(We=qe.payload,ve=typeof We=="function"?We.call(Ve,Se,ve):We,ve==null)break e;Se=ee({},Se,ve);break e;case 2:ns=!0}}B.callback!==null&&B.lane!==0&&(n.flags|=64,ve=m.effects,ve===null?m.effects=[B]:ve.push(B))}else Ve={eventTime:Ve,lane:ve,tag:B.tag,payload:B.payload,callback:B.callback,next:null},xe===null?(ce=xe=Ve,H=Se):xe=xe.next=Ve,A|=ve;if(B=B.next,B===null){if(B=m.shared.pending,B===null)break;ve=B,B=ve.next,ve.next=null,m.lastBaseUpdate=ve,m.shared.pending=null}}while(!0);if(xe===null&&(H=Se),m.baseState=H,m.firstBaseUpdate=ce,m.lastBaseUpdate=xe,r=m.shared.interleaved,r!==null){m=r;do A|=m.lane,m=m.next;while(m!==r)}else v===null&&(m.shared.lanes=0);zs|=A,n.lanes=A,n.memoizedState=Se}}function _g(n,r,l){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var f=n[r],m=f.callback;if(m!==null){if(f.callback=null,f=l,typeof m!="function")throw Error(t(191,m));m.call(f)}}}var jo={},nr=Qr(jo),qo=Qr(jo),Yo=Qr(jo);function ks(n){if(n===jo)throw Error(t(174));return n}function Df(n,r){switch(Ht(Yo,r),Ht(qo,n),Ht(nr,jo),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:b(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=b(r,n)}Yt(nr),Ht(nr,r)}function Ua(){Yt(nr),Yt(qo),Yt(Yo)}function vg(n){ks(Yo.current);var r=ks(nr.current),l=b(r,n.type);r!==l&&(Ht(qo,n),Ht(nr,l))}function Lf(n){qo.current===n&&(Yt(nr),Yt(qo))}var en=Qr(0);function _c(n){for(var r=n;r!==null;){if(r.tag===13){var l=r.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var If=[];function Uf(){for(var n=0;n<If.length;n++)If[n]._workInProgressVersionPrimary=null;If.length=0}var vc=C.ReactCurrentDispatcher,Ff=C.ReactCurrentBatchConfig,Bs=0,tn=null,_n=null,Sn=null,xc=!1,$o=!1,Ko=0,eS=0;function Un(){throw Error(t(321))}function Of(n,r){if(r===null)return!1;for(var l=0;l<r.length&&l<n.length;l++)if(!Gi(n[l],r[l]))return!1;return!0}function kf(n,r,l,f,m,v){if(Bs=v,tn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,vc.current=n===null||n.memoizedState===null?rS:sS,n=l(f,m),$o){v=0;do{if($o=!1,Ko=0,25<=v)throw Error(t(301));v+=1,Sn=_n=null,r.updateQueue=null,vc.current=aS,n=l(f,m)}while($o)}if(vc.current=Mc,r=_n!==null&&_n.next!==null,Bs=0,Sn=_n=tn=null,xc=!1,r)throw Error(t(300));return n}function Bf(){var n=Ko!==0;return Ko=0,n}function ir(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?tn.memoizedState=Sn=n:Sn=Sn.next=n,Sn}function Pi(){if(_n===null){var n=tn.alternate;n=n!==null?n.memoizedState:null}else n=_n.next;var r=Sn===null?tn.memoizedState:Sn.next;if(r!==null)Sn=r,_n=n;else{if(n===null)throw Error(t(310));_n=n,n={memoizedState:_n.memoizedState,baseState:_n.baseState,baseQueue:_n.baseQueue,queue:_n.queue,next:null},Sn===null?tn.memoizedState=Sn=n:Sn=Sn.next=n}return Sn}function Zo(n,r){return typeof r=="function"?r(n):r}function zf(n){var r=Pi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=_n,m=f.baseQueue,v=l.pending;if(v!==null){if(m!==null){var A=m.next;m.next=v.next,v.next=A}f.baseQueue=m=v,l.pending=null}if(m!==null){v=m.next,f=f.baseState;var B=A=null,H=null,ce=v;do{var xe=ce.lane;if((Bs&xe)===xe)H!==null&&(H=H.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),f=ce.hasEagerState?ce.eagerState:n(f,ce.action);else{var Se={lane:xe,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};H===null?(B=H=Se,A=f):H=H.next=Se,tn.lanes|=xe,zs|=xe}ce=ce.next}while(ce!==null&&ce!==v);H===null?A=f:H.next=B,Gi(f,r.memoizedState)||(Jn=!0),r.memoizedState=f,r.baseState=A,r.baseQueue=H,l.lastRenderedState=f}if(n=l.interleaved,n!==null){m=n;do v=m.lane,tn.lanes|=v,zs|=v,m=m.next;while(m!==n)}else m===null&&(l.lanes=0);return[r.memoizedState,l.dispatch]}function Vf(n){var r=Pi(),l=r.queue;if(l===null)throw Error(t(311));l.lastRenderedReducer=n;var f=l.dispatch,m=l.pending,v=r.memoizedState;if(m!==null){l.pending=null;var A=m=m.next;do v=n(v,A.action),A=A.next;while(A!==m);Gi(v,r.memoizedState)||(Jn=!0),r.memoizedState=v,r.baseQueue===null&&(r.baseState=v),l.lastRenderedState=v}return[v,f]}function xg(){}function yg(n,r){var l=tn,f=Pi(),m=r(),v=!Gi(f.memoizedState,m);if(v&&(f.memoizedState=m,Jn=!0),f=f.queue,Gf(Eg.bind(null,l,f,n),[n]),f.getSnapshot!==r||v||Sn!==null&&Sn.memoizedState.tag&1){if(l.flags|=2048,Jo(9,Mg.bind(null,l,f,m,r),void 0,null),Mn===null)throw Error(t(349));(Bs&30)!==0||Sg(l,r,m)}return m}function Sg(n,r,l){n.flags|=16384,n={getSnapshot:r,value:l},r=tn.updateQueue,r===null?(r={lastEffect:null,stores:null},tn.updateQueue=r,r.stores=[n]):(l=r.stores,l===null?r.stores=[n]:l.push(n))}function Mg(n,r,l,f){r.value=l,r.getSnapshot=f,Tg(r)&&wg(n)}function Eg(n,r,l){return l(function(){Tg(r)&&wg(n)})}function Tg(n){var r=n.getSnapshot;n=n.value;try{var l=r();return!Gi(n,l)}catch{return!0}}function wg(n){var r=Ar(n,1);r!==null&&qi(r,n,1,-1)}function bg(n){var r=ir();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Zo,lastRenderedState:n},r.queue=n,n=n.dispatch=iS.bind(null,tn,n),[r.memoizedState,n]}function Jo(n,r,l,f){return n={tag:n,create:r,destroy:l,deps:f,next:null},r=tn.updateQueue,r===null?(r={lastEffect:null,stores:null},tn.updateQueue=r,r.lastEffect=n.next=n):(l=r.lastEffect,l===null?r.lastEffect=n.next=n:(f=l.next,l.next=n,n.next=f,r.lastEffect=n)),n}function Ag(){return Pi().memoizedState}function yc(n,r,l,f){var m=ir();tn.flags|=n,m.memoizedState=Jo(1|r,l,void 0,f===void 0?null:f)}function Sc(n,r,l,f){var m=Pi();f=f===void 0?null:f;var v=void 0;if(_n!==null){var A=_n.memoizedState;if(v=A.destroy,f!==null&&Of(f,A.deps)){m.memoizedState=Jo(r,l,v,f);return}}tn.flags|=n,m.memoizedState=Jo(1|r,l,v,f)}function Cg(n,r){return yc(8390656,8,n,r)}function Gf(n,r){return Sc(2048,8,n,r)}function Rg(n,r){return Sc(4,2,n,r)}function Pg(n,r){return Sc(4,4,n,r)}function Ng(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function Dg(n,r,l){return l=l!=null?l.concat([n]):null,Sc(4,4,Ng.bind(null,r,n),l)}function Hf(){}function Lg(n,r){var l=Pi();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&Of(r,f[1])?f[0]:(l.memoizedState=[n,r],n)}function Ig(n,r){var l=Pi();r=r===void 0?null:r;var f=l.memoizedState;return f!==null&&r!==null&&Of(r,f[1])?f[0]:(n=n(),l.memoizedState=[n,r],n)}function Ug(n,r,l){return(Bs&21)===0?(n.baseState&&(n.baseState=!1,Jn=!0),n.memoizedState=l):(Gi(l,r)||(l=ze(),tn.lanes|=l,zs|=l,n.baseState=!0),r)}function tS(n,r){var l=_t;_t=l!==0&&4>l?l:4,n(!0);var f=Ff.transition;Ff.transition={};try{n(!1),r()}finally{_t=l,Ff.transition=f}}function Fg(){return Pi().memoizedState}function nS(n,r,l){var f=os(n);if(l={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null},Og(n))kg(r,l);else if(l=pg(n,r,l,f),l!==null){var m=jn();qi(l,n,f,m),Bg(l,r,f)}}function iS(n,r,l){var f=os(n),m={lane:f,action:l,hasEagerState:!1,eagerState:null,next:null};if(Og(n))kg(r,m);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=r.lastRenderedReducer,v!==null))try{var A=r.lastRenderedState,B=v(A,l);if(m.hasEagerState=!0,m.eagerState=B,Gi(B,A)){var H=r.interleaved;H===null?(m.next=m,Pf(r)):(m.next=H.next,H.next=m),r.interleaved=m;return}}catch{}finally{}l=pg(n,r,m,f),l!==null&&(m=jn(),qi(l,n,f,m),Bg(l,r,f))}}function Og(n){var r=n.alternate;return n===tn||r!==null&&r===tn}function kg(n,r){$o=xc=!0;var l=n.pending;l===null?r.next=r:(r.next=l.next,l.next=r),n.pending=r}function Bg(n,r,l){if((l&4194240)!==0){var f=r.lanes;f&=n.pendingLanes,l|=f,r.lanes=l,$n(n,l)}}var Mc={readContext:Ri,useCallback:Un,useContext:Un,useEffect:Un,useImperativeHandle:Un,useInsertionEffect:Un,useLayoutEffect:Un,useMemo:Un,useReducer:Un,useRef:Un,useState:Un,useDebugValue:Un,useDeferredValue:Un,useTransition:Un,useMutableSource:Un,useSyncExternalStore:Un,useId:Un,unstable_isNewReconciler:!1},rS={readContext:Ri,useCallback:function(n,r){return ir().memoizedState=[n,r===void 0?null:r],n},useContext:Ri,useEffect:Cg,useImperativeHandle:function(n,r,l){return l=l!=null?l.concat([n]):null,yc(4194308,4,Ng.bind(null,r,n),l)},useLayoutEffect:function(n,r){return yc(4194308,4,n,r)},useInsertionEffect:function(n,r){return yc(4,2,n,r)},useMemo:function(n,r){var l=ir();return r=r===void 0?null:r,n=n(),l.memoizedState=[n,r],n},useReducer:function(n,r,l){var f=ir();return r=l!==void 0?l(r):r,f.memoizedState=f.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},f.queue=n,n=n.dispatch=nS.bind(null,tn,n),[f.memoizedState,n]},useRef:function(n){var r=ir();return n={current:n},r.memoizedState=n},useState:bg,useDebugValue:Hf,useDeferredValue:function(n){return ir().memoizedState=n},useTransition:function(){var n=bg(!1),r=n[0];return n=tS.bind(null,n[1]),ir().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,l){var f=tn,m=ir();if(Kt){if(l===void 0)throw Error(t(407));l=l()}else{if(l=r(),Mn===null)throw Error(t(349));(Bs&30)!==0||Sg(f,r,l)}m.memoizedState=l;var v={value:l,getSnapshot:r};return m.queue=v,Cg(Eg.bind(null,f,v,n),[n]),f.flags|=2048,Jo(9,Mg.bind(null,f,v,l,r),void 0,null),l},useId:function(){var n=ir(),r=Mn.identifierPrefix;if(Kt){var l=br,f=wr;l=(f&~(1<<32-Ae(f)-1)).toString(32)+l,r=":"+r+"R"+l,l=Ko++,0<l&&(r+="H"+l.toString(32)),r+=":"}else l=eS++,r=":"+r+"r"+l.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},sS={readContext:Ri,useCallback:Lg,useContext:Ri,useEffect:Gf,useImperativeHandle:Dg,useInsertionEffect:Rg,useLayoutEffect:Pg,useMemo:Ig,useReducer:zf,useRef:Ag,useState:function(){return zf(Zo)},useDebugValue:Hf,useDeferredValue:function(n){var r=Pi();return Ug(r,_n.memoizedState,n)},useTransition:function(){var n=zf(Zo)[0],r=Pi().memoizedState;return[n,r]},useMutableSource:xg,useSyncExternalStore:yg,useId:Fg,unstable_isNewReconciler:!1},aS={readContext:Ri,useCallback:Lg,useContext:Ri,useEffect:Gf,useImperativeHandle:Dg,useInsertionEffect:Rg,useLayoutEffect:Pg,useMemo:Ig,useReducer:Vf,useRef:Ag,useState:function(){return Vf(Zo)},useDebugValue:Hf,useDeferredValue:function(n){var r=Pi();return _n===null?r.memoizedState=n:Ug(r,_n.memoizedState,n)},useTransition:function(){var n=Vf(Zo)[0],r=Pi().memoizedState;return[n,r]},useMutableSource:xg,useSyncExternalStore:yg,useId:Fg,unstable_isNewReconciler:!1};function Wi(n,r){if(n&&n.defaultProps){r=ee({},r),n=n.defaultProps;for(var l in n)r[l]===void 0&&(r[l]=n[l]);return r}return r}function Wf(n,r,l,f){r=n.memoizedState,l=l(f,r),l=l==null?r:ee({},r,l),n.memoizedState=l,n.lanes===0&&(n.updateQueue.baseState=l)}var Ec={isMounted:function(n){return(n=n._reactInternals)?Qi(n)===n:!1},enqueueSetState:function(n,r,l){n=n._reactInternals;var f=jn(),m=os(n),v=Cr(f,m);v.payload=r,l!=null&&(v.callback=l),r=is(n,v,m),r!==null&&(qi(r,n,m,f),mc(r,n,m))},enqueueReplaceState:function(n,r,l){n=n._reactInternals;var f=jn(),m=os(n),v=Cr(f,m);v.tag=1,v.payload=r,l!=null&&(v.callback=l),r=is(n,v,m),r!==null&&(qi(r,n,m,f),mc(r,n,m))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var l=jn(),f=os(n),m=Cr(l,f);m.tag=2,r!=null&&(m.callback=r),r=is(n,m,f),r!==null&&(qi(r,n,f,l),mc(r,n,f))}};function zg(n,r,l,f,m,v,A){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(f,v,A):r.prototype&&r.prototype.isPureReactComponent?!ko(l,f)||!ko(m,v):!0}function Vg(n,r,l){var f=!1,m=es,v=r.contextType;return typeof v=="object"&&v!==null?v=Ri(v):(m=Zn(r)?Is:In.current,f=r.contextTypes,v=(f=f!=null)?Ca(n,m):es),r=new r(l,v),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=Ec,n.stateNode=r,r._reactInternals=n,f&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=v),r}function Gg(n,r,l,f){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(l,f),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(l,f),r.state!==n&&Ec.enqueueReplaceState(r,r.state,null)}function Xf(n,r,l,f){var m=n.stateNode;m.props=l,m.state=n.memoizedState,m.refs={},Nf(n);var v=r.contextType;typeof v=="object"&&v!==null?m.context=Ri(v):(v=Zn(r)?Is:In.current,m.context=Ca(n,v)),m.state=n.memoizedState,v=r.getDerivedStateFromProps,typeof v=="function"&&(Wf(n,r,v,l),m.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(r=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),r!==m.state&&Ec.enqueueReplaceState(m,m.state,null),gc(n,l,m,f),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Fa(n,r){try{var l="",f=r;do l+=Ne(f),f=f.return;while(f);var m=l}catch(v){m=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:r,stack:m,digest:null}}function jf(n,r,l){return{value:n,source:null,stack:l??null,digest:r??null}}function qf(n,r){try{console.error(r.value)}catch(l){setTimeout(function(){throw l})}}var oS=typeof WeakMap=="function"?WeakMap:Map;function Hg(n,r,l){l=Cr(-1,l),l.tag=3,l.payload={element:null};var f=r.value;return l.callback=function(){Pc||(Pc=!0,ld=f),qf(n,r)},l}function Wg(n,r,l){l=Cr(-1,l),l.tag=3;var f=n.type.getDerivedStateFromError;if(typeof f=="function"){var m=r.value;l.payload=function(){return f(m)},l.callback=function(){qf(n,r)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(l.callback=function(){qf(n,r),typeof f!="function"&&(ss===null?ss=new Set([this]):ss.add(this));var A=r.stack;this.componentDidCatch(r.value,{componentStack:A!==null?A:""})}),l}function Xg(n,r,l){var f=n.pingCache;if(f===null){f=n.pingCache=new oS;var m=new Set;f.set(r,m)}else m=f.get(r),m===void 0&&(m=new Set,f.set(r,m));m.has(l)||(m.add(l),n=SS.bind(null,n,r,l),r.then(n,n))}function jg(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function qg(n,r,l,f,m){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(r=Cr(-1,1),r.tag=2,is(l,r,1))),l.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var lS=C.ReactCurrentOwner,Jn=!1;function Xn(n,r,l,f){r.child=n===null?hg(r,null,l,f):Da(r,n.child,l,f)}function Yg(n,r,l,f,m){l=l.render;var v=r.ref;return Ia(r,m),f=kf(n,r,l,f,v,m),l=Bf(),n!==null&&!Jn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,Rr(n,r,m)):(Kt&&l&&Sf(r),r.flags|=1,Xn(n,r,f,m),r.child)}function $g(n,r,l,f,m){if(n===null){var v=l.type;return typeof v=="function"&&!md(v)&&v.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(r.tag=15,r.type=v,Kg(n,r,v,f,m)):(n=Fc(l.type,null,f,r,r.mode,m),n.ref=r.ref,n.return=r,r.child=n)}if(v=n.child,(n.lanes&m)===0){var A=v.memoizedProps;if(l=l.compare,l=l!==null?l:ko,l(A,f)&&n.ref===r.ref)return Rr(n,r,m)}return r.flags|=1,n=cs(v,f),n.ref=r.ref,n.return=r,r.child=n}function Kg(n,r,l,f,m){if(n!==null){var v=n.memoizedProps;if(ko(v,f)&&n.ref===r.ref)if(Jn=!1,r.pendingProps=f=v,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Jn=!0);else return r.lanes=n.lanes,Rr(n,r,m)}return Yf(n,r,l,f,m)}function Zg(n,r,l){var f=r.pendingProps,m=f.children,v=n!==null?n.memoizedState:null;if(f.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ht(ka,hi),hi|=l;else{if((l&1073741824)===0)return n=v!==null?v.baseLanes|l:l,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Ht(ka,hi),hi|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},f=v!==null?v.baseLanes:l,Ht(ka,hi),hi|=f}else v!==null?(f=v.baseLanes|l,r.memoizedState=null):f=l,Ht(ka,hi),hi|=f;return Xn(n,r,m,l),r.child}function Jg(n,r){var l=r.ref;(n===null&&l!==null||n!==null&&n.ref!==l)&&(r.flags|=512,r.flags|=2097152)}function Yf(n,r,l,f,m){var v=Zn(l)?Is:In.current;return v=Ca(r,v),Ia(r,m),l=kf(n,r,l,f,v,m),f=Bf(),n!==null&&!Jn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,Rr(n,r,m)):(Kt&&f&&Sf(r),r.flags|=1,Xn(n,r,l,m),r.child)}function Qg(n,r,l,f,m){if(Zn(l)){var v=!0;oc(r)}else v=!1;if(Ia(r,m),r.stateNode===null)wc(n,r),Vg(r,l,f),Xf(r,l,f,m),f=!0;else if(n===null){var A=r.stateNode,B=r.memoizedProps;A.props=B;var H=A.context,ce=l.contextType;typeof ce=="object"&&ce!==null?ce=Ri(ce):(ce=Zn(l)?Is:In.current,ce=Ca(r,ce));var xe=l.getDerivedStateFromProps,Se=typeof xe=="function"||typeof A.getSnapshotBeforeUpdate=="function";Se||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(B!==f||H!==ce)&&Gg(r,A,f,ce),ns=!1;var ve=r.memoizedState;A.state=ve,gc(r,f,A,m),H=r.memoizedState,B!==f||ve!==H||Kn.current||ns?(typeof xe=="function"&&(Wf(r,l,xe,f),H=r.memoizedState),(B=ns||zg(r,l,B,f,ve,H,ce))?(Se||typeof A.UNSAFE_componentWillMount!="function"&&typeof A.componentWillMount!="function"||(typeof A.componentWillMount=="function"&&A.componentWillMount(),typeof A.UNSAFE_componentWillMount=="function"&&A.UNSAFE_componentWillMount()),typeof A.componentDidMount=="function"&&(r.flags|=4194308)):(typeof A.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=f,r.memoizedState=H),A.props=f,A.state=H,A.context=ce,f=B):(typeof A.componentDidMount=="function"&&(r.flags|=4194308),f=!1)}else{A=r.stateNode,mg(n,r),B=r.memoizedProps,ce=r.type===r.elementType?B:Wi(r.type,B),A.props=ce,Se=r.pendingProps,ve=A.context,H=l.contextType,typeof H=="object"&&H!==null?H=Ri(H):(H=Zn(l)?Is:In.current,H=Ca(r,H));var Ve=l.getDerivedStateFromProps;(xe=typeof Ve=="function"||typeof A.getSnapshotBeforeUpdate=="function")||typeof A.UNSAFE_componentWillReceiveProps!="function"&&typeof A.componentWillReceiveProps!="function"||(B!==Se||ve!==H)&&Gg(r,A,f,H),ns=!1,ve=r.memoizedState,A.state=ve,gc(r,f,A,m);var We=r.memoizedState;B!==Se||ve!==We||Kn.current||ns?(typeof Ve=="function"&&(Wf(r,l,Ve,f),We=r.memoizedState),(ce=ns||zg(r,l,ce,f,ve,We,H)||!1)?(xe||typeof A.UNSAFE_componentWillUpdate!="function"&&typeof A.componentWillUpdate!="function"||(typeof A.componentWillUpdate=="function"&&A.componentWillUpdate(f,We,H),typeof A.UNSAFE_componentWillUpdate=="function"&&A.UNSAFE_componentWillUpdate(f,We,H)),typeof A.componentDidUpdate=="function"&&(r.flags|=4),typeof A.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof A.componentDidUpdate!="function"||B===n.memoizedProps&&ve===n.memoizedState||(r.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&ve===n.memoizedState||(r.flags|=1024),r.memoizedProps=f,r.memoizedState=We),A.props=f,A.state=We,A.context=H,f=ce):(typeof A.componentDidUpdate!="function"||B===n.memoizedProps&&ve===n.memoizedState||(r.flags|=4),typeof A.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&ve===n.memoizedState||(r.flags|=1024),f=!1)}return $f(n,r,l,f,v,m)}function $f(n,r,l,f,m,v){Jg(n,r);var A=(r.flags&128)!==0;if(!f&&!A)return m&&rg(r,l,!1),Rr(n,r,v);f=r.stateNode,lS.current=r;var B=A&&typeof l.getDerivedStateFromError!="function"?null:f.render();return r.flags|=1,n!==null&&A?(r.child=Da(r,n.child,null,v),r.child=Da(r,null,B,v)):Xn(n,r,B,v),r.memoizedState=f.state,m&&rg(r,l,!0),r.child}function e_(n){var r=n.stateNode;r.pendingContext?ng(n,r.pendingContext,r.pendingContext!==r.context):r.context&&ng(n,r.context,!1),Df(n,r.containerInfo)}function t_(n,r,l,f,m){return Na(),wf(m),r.flags|=256,Xn(n,r,l,f),r.child}var Kf={dehydrated:null,treeContext:null,retryLane:0};function Zf(n){return{baseLanes:n,cachePool:null,transitions:null}}function n_(n,r,l){var f=r.pendingProps,m=en.current,v=!1,A=(r.flags&128)!==0,B;if((B=A)||(B=n!==null&&n.memoizedState===null?!1:(m&2)!==0),B?(v=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Ht(en,m&1),n===null)return Tf(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(A=f.children,n=f.fallback,v?(f=r.mode,v=r.child,A={mode:"hidden",children:A},(f&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=A):v=Oc(A,f,0,null),n=Ws(n,f,l,null),v.return=r,n.return=r,v.sibling=n,r.child=v,r.child.memoizedState=Zf(l),r.memoizedState=Kf,n):Jf(r,A));if(m=n.memoizedState,m!==null&&(B=m.dehydrated,B!==null))return cS(n,r,A,f,B,m,l);if(v){v=f.fallback,A=r.mode,m=n.child,B=m.sibling;var H={mode:"hidden",children:f.children};return(A&1)===0&&r.child!==m?(f=r.child,f.childLanes=0,f.pendingProps=H,r.deletions=null):(f=cs(m,H),f.subtreeFlags=m.subtreeFlags&14680064),B!==null?v=cs(B,v):(v=Ws(v,A,l,null),v.flags|=2),v.return=r,f.return=r,f.sibling=v,r.child=f,f=v,v=r.child,A=n.child.memoizedState,A=A===null?Zf(l):{baseLanes:A.baseLanes|l,cachePool:null,transitions:A.transitions},v.memoizedState=A,v.childLanes=n.childLanes&~l,r.memoizedState=Kf,f}return v=n.child,n=v.sibling,f=cs(v,{mode:"visible",children:f.children}),(r.mode&1)===0&&(f.lanes=l),f.return=r,f.sibling=null,n!==null&&(l=r.deletions,l===null?(r.deletions=[n],r.flags|=16):l.push(n)),r.child=f,r.memoizedState=null,f}function Jf(n,r){return r=Oc({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function Tc(n,r,l,f){return f!==null&&wf(f),Da(r,n.child,null,l),n=Jf(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function cS(n,r,l,f,m,v,A){if(l)return r.flags&256?(r.flags&=-257,f=jf(Error(t(422))),Tc(n,r,A,f)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(v=f.fallback,m=r.mode,f=Oc({mode:"visible",children:f.children},m,0,null),v=Ws(v,m,A,null),v.flags|=2,f.return=r,v.return=r,f.sibling=v,r.child=f,(r.mode&1)!==0&&Da(r,n.child,null,A),r.child.memoizedState=Zf(A),r.memoizedState=Kf,v);if((r.mode&1)===0)return Tc(n,r,A,null);if(m.data==="$!"){if(f=m.nextSibling&&m.nextSibling.dataset,f)var B=f.dgst;return f=B,v=Error(t(419)),f=jf(v,f,void 0),Tc(n,r,A,f)}if(B=(A&n.childLanes)!==0,Jn||B){if(f=Mn,f!==null){switch(A&-A){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(f.suspendedLanes|A))!==0?0:m,m!==0&&m!==v.retryLane&&(v.retryLane=m,Ar(n,m),qi(f,n,m,-1))}return pd(),f=jf(Error(t(421))),Tc(n,r,A,f)}return m.data==="$?"?(r.flags|=128,r.child=n.child,r=MS.bind(null,n),m._reactRetry=r,null):(n=v.treeContext,di=Jr(m.nextSibling),fi=r,Kt=!0,Hi=null,n!==null&&(Ai[Ci++]=wr,Ai[Ci++]=br,Ai[Ci++]=Us,wr=n.id,br=n.overflow,Us=r),r=Jf(r,f.children),r.flags|=4096,r)}function i_(n,r,l){n.lanes|=r;var f=n.alternate;f!==null&&(f.lanes|=r),Rf(n.return,r,l)}function Qf(n,r,l,f,m){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:f,tail:l,tailMode:m}:(v.isBackwards=r,v.rendering=null,v.renderingStartTime=0,v.last=f,v.tail=l,v.tailMode=m)}function r_(n,r,l){var f=r.pendingProps,m=f.revealOrder,v=f.tail;if(Xn(n,r,f.children,l),f=en.current,(f&2)!==0)f=f&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&i_(n,l,r);else if(n.tag===19)i_(n,l,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}f&=1}if(Ht(en,f),(r.mode&1)===0)r.memoizedState=null;else switch(m){case"forwards":for(l=r.child,m=null;l!==null;)n=l.alternate,n!==null&&_c(n)===null&&(m=l),l=l.sibling;l=m,l===null?(m=r.child,r.child=null):(m=l.sibling,l.sibling=null),Qf(r,!1,m,l,v);break;case"backwards":for(l=null,m=r.child,r.child=null;m!==null;){if(n=m.alternate,n!==null&&_c(n)===null){r.child=m;break}n=m.sibling,m.sibling=l,l=m,m=n}Qf(r,!0,l,null,v);break;case"together":Qf(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function wc(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function Rr(n,r,l){if(n!==null&&(r.dependencies=n.dependencies),zs|=r.lanes,(l&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,l=cs(n,n.pendingProps),r.child=l,l.return=r;n.sibling!==null;)n=n.sibling,l=l.sibling=cs(n,n.pendingProps),l.return=r;l.sibling=null}return r.child}function uS(n,r,l){switch(r.tag){case 3:e_(r),Na();break;case 5:vg(r);break;case 1:Zn(r.type)&&oc(r);break;case 4:Df(r,r.stateNode.containerInfo);break;case 10:var f=r.type._context,m=r.memoizedProps.value;Ht(hc,f._currentValue),f._currentValue=m;break;case 13:if(f=r.memoizedState,f!==null)return f.dehydrated!==null?(Ht(en,en.current&1),r.flags|=128,null):(l&r.child.childLanes)!==0?n_(n,r,l):(Ht(en,en.current&1),n=Rr(n,r,l),n!==null?n.sibling:null);Ht(en,en.current&1);break;case 19:if(f=(l&r.childLanes)!==0,(n.flags&128)!==0){if(f)return r_(n,r,l);r.flags|=128}if(m=r.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Ht(en,en.current),f)break;return null;case 22:case 23:return r.lanes=0,Zg(n,r,l)}return Rr(n,r,l)}var s_,ed,a_,o_;s_=function(n,r){for(var l=r.child;l!==null;){if(l.tag===5||l.tag===6)n.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===r)break;for(;l.sibling===null;){if(l.return===null||l.return===r)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},ed=function(){},a_=function(n,r,l,f){var m=n.memoizedProps;if(m!==f){n=r.stateNode,ks(nr.current);var v=null;switch(l){case"input":m=bt(n,m),f=bt(n,f),v=[];break;case"select":m=ee({},m,{value:void 0}),f=ee({},f,{value:void 0}),v=[];break;case"textarea":m=dt(n,m),f=dt(n,f),v=[];break;default:typeof m.onClick!="function"&&typeof f.onClick=="function"&&(n.onclick=rc)}Be(l,f);var A;l=null;for(ce in m)if(!f.hasOwnProperty(ce)&&m.hasOwnProperty(ce)&&m[ce]!=null)if(ce==="style"){var B=m[ce];for(A in B)B.hasOwnProperty(A)&&(l||(l={}),l[A]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(s.hasOwnProperty(ce)?v||(v=[]):(v=v||[]).push(ce,null));for(ce in f){var H=f[ce];if(B=m!=null?m[ce]:void 0,f.hasOwnProperty(ce)&&H!==B&&(H!=null||B!=null))if(ce==="style")if(B){for(A in B)!B.hasOwnProperty(A)||H&&H.hasOwnProperty(A)||(l||(l={}),l[A]="");for(A in H)H.hasOwnProperty(A)&&B[A]!==H[A]&&(l||(l={}),l[A]=H[A])}else l||(v||(v=[]),v.push(ce,l)),l=H;else ce==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,B=B?B.__html:void 0,H!=null&&B!==H&&(v=v||[]).push(ce,H)):ce==="children"?typeof H!="string"&&typeof H!="number"||(v=v||[]).push(ce,""+H):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(s.hasOwnProperty(ce)?(H!=null&&ce==="onScroll"&&qt("scroll",n),v||B===H||(v=[])):(v=v||[]).push(ce,H))}l&&(v=v||[]).push("style",l);var ce=v;(r.updateQueue=ce)&&(r.flags|=4)}},o_=function(n,r,l,f){l!==f&&(r.flags|=4)};function Qo(n,r){if(!Kt)switch(n.tailMode){case"hidden":r=n.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?n.tail=null:l.sibling=null;break;case"collapsed":l=n.tail;for(var f=null;l!==null;)l.alternate!==null&&(f=l),l=l.sibling;f===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:f.sibling=null}}function Fn(n){var r=n.alternate!==null&&n.alternate.child===n.child,l=0,f=0;if(r)for(var m=n.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags&14680064,f|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)l|=m.lanes|m.childLanes,f|=m.subtreeFlags,f|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=f,n.childLanes=l,r}function fS(n,r,l){var f=r.pendingProps;switch(Mf(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Fn(r),null;case 1:return Zn(r.type)&&ac(),Fn(r),null;case 3:return f=r.stateNode,Ua(),Yt(Kn),Yt(In),Uf(),f.pendingContext&&(f.context=f.pendingContext,f.pendingContext=null),(n===null||n.child===null)&&(fc(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Hi!==null&&(fd(Hi),Hi=null))),ed(n,r),Fn(r),null;case 5:Lf(r);var m=ks(Yo.current);if(l=r.type,n!==null&&r.stateNode!=null)a_(n,r,l,f,m),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!f){if(r.stateNode===null)throw Error(t(166));return Fn(r),null}if(n=ks(nr.current),fc(r)){f=r.stateNode,l=r.type;var v=r.memoizedProps;switch(f[tr]=r,f[Ho]=v,n=(r.mode&1)!==0,l){case"dialog":qt("cancel",f),qt("close",f);break;case"iframe":case"object":case"embed":qt("load",f);break;case"video":case"audio":for(m=0;m<zo.length;m++)qt(zo[m],f);break;case"source":qt("error",f);break;case"img":case"image":case"link":qt("error",f),qt("load",f);break;case"details":qt("toggle",f);break;case"input":It(f,v),qt("invalid",f);break;case"select":f._wrapperState={wasMultiple:!!v.multiple},qt("invalid",f);break;case"textarea":Pt(f,v),qt("invalid",f)}Be(l,v),m=null;for(var A in v)if(v.hasOwnProperty(A)){var B=v[A];A==="children"?typeof B=="string"?f.textContent!==B&&(v.suppressHydrationWarning!==!0&&ic(f.textContent,B,n),m=["children",B]):typeof B=="number"&&f.textContent!==""+B&&(v.suppressHydrationWarning!==!0&&ic(f.textContent,B,n),m=["children",""+B]):s.hasOwnProperty(A)&&B!=null&&A==="onScroll"&&qt("scroll",f)}switch(l){case"input":Je(f),zt(f,v,!0);break;case"textarea":Je(f),Xt(f);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(f.onclick=rc)}f=m,r.updateQueue=f,f!==null&&(r.flags|=4)}else{A=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=U(l)),n==="http://www.w3.org/1999/xhtml"?l==="script"?(n=A.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof f.is=="string"?n=A.createElement(l,{is:f.is}):(n=A.createElement(l),l==="select"&&(A=n,f.multiple?A.multiple=!0:f.size&&(A.size=f.size))):n=A.createElementNS(n,l),n[tr]=r,n[Ho]=f,s_(n,r,!1,!1),r.stateNode=n;e:{switch(A=be(l,f),l){case"dialog":qt("cancel",n),qt("close",n),m=f;break;case"iframe":case"object":case"embed":qt("load",n),m=f;break;case"video":case"audio":for(m=0;m<zo.length;m++)qt(zo[m],n);m=f;break;case"source":qt("error",n),m=f;break;case"img":case"image":case"link":qt("error",n),qt("load",n),m=f;break;case"details":qt("toggle",n),m=f;break;case"input":It(n,f),m=bt(n,f),qt("invalid",n);break;case"option":m=f;break;case"select":n._wrapperState={wasMultiple:!!f.multiple},m=ee({},f,{value:void 0}),qt("invalid",n);break;case"textarea":Pt(n,f),m=dt(n,f),qt("invalid",n);break;default:m=f}Be(l,m),B=m;for(v in B)if(B.hasOwnProperty(v)){var H=B[v];v==="style"?pe(n,H):v==="dangerouslySetInnerHTML"?(H=H?H.__html:void 0,H!=null&&he(n,H)):v==="children"?typeof H=="string"?(l!=="textarea"||H!=="")&&ge(n,H):typeof H=="number"&&ge(n,""+H):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(s.hasOwnProperty(v)?H!=null&&v==="onScroll"&&qt("scroll",n):H!=null&&R(n,v,H,A))}switch(l){case"input":Je(n),zt(n,f,!1);break;case"textarea":Je(n),Xt(n);break;case"option":f.value!=null&&n.setAttribute("value",""+me(f.value));break;case"select":n.multiple=!!f.multiple,v=f.value,v!=null?Vt(n,!!f.multiple,v,!1):f.defaultValue!=null&&Vt(n,!!f.multiple,f.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=rc)}switch(l){case"button":case"input":case"select":case"textarea":f=!!f.autoFocus;break e;case"img":f=!0;break e;default:f=!1}}f&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Fn(r),null;case 6:if(n&&r.stateNode!=null)o_(n,r,n.memoizedProps,f);else{if(typeof f!="string"&&r.stateNode===null)throw Error(t(166));if(l=ks(Yo.current),ks(nr.current),fc(r)){if(f=r.stateNode,l=r.memoizedProps,f[tr]=r,(v=f.nodeValue!==l)&&(n=fi,n!==null))switch(n.tag){case 3:ic(f.nodeValue,l,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&ic(f.nodeValue,l,(n.mode&1)!==0)}v&&(r.flags|=4)}else f=(l.nodeType===9?l:l.ownerDocument).createTextNode(f),f[tr]=r,r.stateNode=f}return Fn(r),null;case 13:if(Yt(en),f=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Kt&&di!==null&&(r.mode&1)!==0&&(r.flags&128)===0)ug(),Na(),r.flags|=98560,v=!1;else if(v=fc(r),f!==null&&f.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=r.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[tr]=r}else Na(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Fn(r),v=!1}else Hi!==null&&(fd(Hi),Hi=null),v=!0;if(!v)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=l,r):(f=f!==null,f!==(n!==null&&n.memoizedState!==null)&&f&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(en.current&1)!==0?vn===0&&(vn=3):pd())),r.updateQueue!==null&&(r.flags|=4),Fn(r),null);case 4:return Ua(),ed(n,r),n===null&&Vo(r.stateNode.containerInfo),Fn(r),null;case 10:return Cf(r.type._context),Fn(r),null;case 17:return Zn(r.type)&&ac(),Fn(r),null;case 19:if(Yt(en),v=r.memoizedState,v===null)return Fn(r),null;if(f=(r.flags&128)!==0,A=v.rendering,A===null)if(f)Qo(v,!1);else{if(vn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(A=_c(n),A!==null){for(r.flags|=128,Qo(v,!1),f=A.updateQueue,f!==null&&(r.updateQueue=f,r.flags|=4),r.subtreeFlags=0,f=l,l=r.child;l!==null;)v=l,n=f,v.flags&=14680066,A=v.alternate,A===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=A.childLanes,v.lanes=A.lanes,v.child=A.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=A.memoizedProps,v.memoizedState=A.memoizedState,v.updateQueue=A.updateQueue,v.type=A.type,n=A.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),l=l.sibling;return Ht(en,en.current&1|2),r.child}n=n.sibling}v.tail!==null&&Qt()>Ba&&(r.flags|=128,f=!0,Qo(v,!1),r.lanes=4194304)}else{if(!f)if(n=_c(A),n!==null){if(r.flags|=128,f=!0,l=n.updateQueue,l!==null&&(r.updateQueue=l,r.flags|=4),Qo(v,!0),v.tail===null&&v.tailMode==="hidden"&&!A.alternate&&!Kt)return Fn(r),null}else 2*Qt()-v.renderingStartTime>Ba&&l!==1073741824&&(r.flags|=128,f=!0,Qo(v,!1),r.lanes=4194304);v.isBackwards?(A.sibling=r.child,r.child=A):(l=v.last,l!==null?l.sibling=A:r.child=A,v.last=A)}return v.tail!==null?(r=v.tail,v.rendering=r,v.tail=r.sibling,v.renderingStartTime=Qt(),r.sibling=null,l=en.current,Ht(en,f?l&1|2:l&1),r):(Fn(r),null);case 22:case 23:return hd(),f=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==f&&(r.flags|=8192),f&&(r.mode&1)!==0?(hi&1073741824)!==0&&(Fn(r),r.subtreeFlags&6&&(r.flags|=8192)):Fn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function dS(n,r){switch(Mf(r),r.tag){case 1:return Zn(r.type)&&ac(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return Ua(),Yt(Kn),Yt(In),Uf(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Lf(r),null;case 13:if(Yt(en),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));Na()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Yt(en),null;case 4:return Ua(),null;case 10:return Cf(r.type._context),null;case 22:case 23:return hd(),null;case 24:return null;default:return null}}var bc=!1,On=!1,hS=typeof WeakSet=="function"?WeakSet:Set,He=null;function Oa(n,r){var l=n.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(f){an(n,r,f)}else l.current=null}function td(n,r,l){try{l()}catch(f){an(n,r,f)}}var l_=!1;function pS(n,r){if(hf=jl,n=zm(),sf(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else e:{l=(l=n.ownerDocument)&&l.defaultView||window;var f=l.getSelection&&l.getSelection();if(f&&f.rangeCount!==0){l=f.anchorNode;var m=f.anchorOffset,v=f.focusNode;f=f.focusOffset;try{l.nodeType,v.nodeType}catch{l=null;break e}var A=0,B=-1,H=-1,ce=0,xe=0,Se=n,ve=null;t:for(;;){for(var Ve;Se!==l||m!==0&&Se.nodeType!==3||(B=A+m),Se!==v||f!==0&&Se.nodeType!==3||(H=A+f),Se.nodeType===3&&(A+=Se.nodeValue.length),(Ve=Se.firstChild)!==null;)ve=Se,Se=Ve;for(;;){if(Se===n)break t;if(ve===l&&++ce===m&&(B=A),ve===v&&++xe===f&&(H=A),(Ve=Se.nextSibling)!==null)break;Se=ve,ve=Se.parentNode}Se=Ve}l=B===-1||H===-1?null:{start:B,end:H}}else l=null}l=l||{start:0,end:0}}else l=null;for(pf={focusedElem:n,selectionRange:l},jl=!1,He=r;He!==null;)if(r=He,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,He=n;else for(;He!==null;){r=He;try{var We=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(We!==null){var qe=We.memoizedProps,cn=We.memoizedState,ie=r.stateNode,Y=ie.getSnapshotBeforeUpdate(r.elementType===r.type?qe:Wi(r.type,qe),cn);ie.__reactInternalSnapshotBeforeUpdate=Y}break;case 3:var oe=r.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Te){an(r,r.return,Te)}if(n=r.sibling,n!==null){n.return=r.return,He=n;break}He=r.return}return We=l_,l_=!1,We}function el(n,r,l){var f=r.updateQueue;if(f=f!==null?f.lastEffect:null,f!==null){var m=f=f.next;do{if((m.tag&n)===n){var v=m.destroy;m.destroy=void 0,v!==void 0&&td(r,l,v)}m=m.next}while(m!==f)}}function Ac(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var l=r=r.next;do{if((l.tag&n)===n){var f=l.create;l.destroy=f()}l=l.next}while(l!==r)}}function nd(n){var r=n.ref;if(r!==null){var l=n.stateNode;switch(n.tag){case 5:n=l;break;default:n=l}typeof r=="function"?r(n):r.current=n}}function c_(n){var r=n.alternate;r!==null&&(n.alternate=null,c_(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[tr],delete r[Ho],delete r[vf],delete r[Ky],delete r[Zy])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function u_(n){return n.tag===5||n.tag===3||n.tag===4}function f_(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||u_(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function id(n,r,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?l.nodeType===8?l.parentNode.insertBefore(n,r):l.insertBefore(n,r):(l.nodeType===8?(r=l.parentNode,r.insertBefore(n,l)):(r=l,r.appendChild(n)),l=l._reactRootContainer,l!=null||r.onclick!==null||(r.onclick=rc));else if(f!==4&&(n=n.child,n!==null))for(id(n,r,l),n=n.sibling;n!==null;)id(n,r,l),n=n.sibling}function rd(n,r,l){var f=n.tag;if(f===5||f===6)n=n.stateNode,r?l.insertBefore(n,r):l.appendChild(n);else if(f!==4&&(n=n.child,n!==null))for(rd(n,r,l),n=n.sibling;n!==null;)rd(n,r,l),n=n.sibling}var Cn=null,Xi=!1;function rs(n,r,l){for(l=l.child;l!==null;)d_(n,r,l),l=l.sibling}function d_(n,r,l){if(Re&&typeof Re.onCommitFiberUnmount=="function")try{Re.onCommitFiberUnmount(re,l)}catch{}switch(l.tag){case 5:On||Oa(l,r);case 6:var f=Cn,m=Xi;Cn=null,rs(n,r,l),Cn=f,Xi=m,Cn!==null&&(Xi?(n=Cn,l=l.stateNode,n.nodeType===8?n.parentNode.removeChild(l):n.removeChild(l)):Cn.removeChild(l.stateNode));break;case 18:Cn!==null&&(Xi?(n=Cn,l=l.stateNode,n.nodeType===8?_f(n.parentNode,l):n.nodeType===1&&_f(n,l),Do(n)):_f(Cn,l.stateNode));break;case 4:f=Cn,m=Xi,Cn=l.stateNode.containerInfo,Xi=!0,rs(n,r,l),Cn=f,Xi=m;break;case 0:case 11:case 14:case 15:if(!On&&(f=l.updateQueue,f!==null&&(f=f.lastEffect,f!==null))){m=f=f.next;do{var v=m,A=v.destroy;v=v.tag,A!==void 0&&((v&2)!==0||(v&4)!==0)&&td(l,r,A),m=m.next}while(m!==f)}rs(n,r,l);break;case 1:if(!On&&(Oa(l,r),f=l.stateNode,typeof f.componentWillUnmount=="function"))try{f.props=l.memoizedProps,f.state=l.memoizedState,f.componentWillUnmount()}catch(B){an(l,r,B)}rs(n,r,l);break;case 21:rs(n,r,l);break;case 22:l.mode&1?(On=(f=On)||l.memoizedState!==null,rs(n,r,l),On=f):rs(n,r,l);break;default:rs(n,r,l)}}function h_(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var l=n.stateNode;l===null&&(l=n.stateNode=new hS),r.forEach(function(f){var m=ES.bind(null,n,f);l.has(f)||(l.add(f),f.then(m,m))})}}function ji(n,r){var l=r.deletions;if(l!==null)for(var f=0;f<l.length;f++){var m=l[f];try{var v=n,A=r,B=A;e:for(;B!==null;){switch(B.tag){case 5:Cn=B.stateNode,Xi=!1;break e;case 3:Cn=B.stateNode.containerInfo,Xi=!0;break e;case 4:Cn=B.stateNode.containerInfo,Xi=!0;break e}B=B.return}if(Cn===null)throw Error(t(160));d_(v,A,m),Cn=null,Xi=!1;var H=m.alternate;H!==null&&(H.return=null),m.return=null}catch(ce){an(m,r,ce)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)p_(r,n),r=r.sibling}function p_(n,r){var l=n.alternate,f=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(ji(r,n),rr(n),f&4){try{el(3,n,n.return),Ac(3,n)}catch(qe){an(n,n.return,qe)}try{el(5,n,n.return)}catch(qe){an(n,n.return,qe)}}break;case 1:ji(r,n),rr(n),f&512&&l!==null&&Oa(l,l.return);break;case 5:if(ji(r,n),rr(n),f&512&&l!==null&&Oa(l,l.return),n.flags&32){var m=n.stateNode;try{ge(m,"")}catch(qe){an(n,n.return,qe)}}if(f&4&&(m=n.stateNode,m!=null)){var v=n.memoizedProps,A=l!==null?l.memoizedProps:v,B=n.type,H=n.updateQueue;if(n.updateQueue=null,H!==null)try{B==="input"&&v.type==="radio"&&v.name!=null&&ft(m,v),be(B,A);var ce=be(B,v);for(A=0;A<H.length;A+=2){var xe=H[A],Se=H[A+1];xe==="style"?pe(m,Se):xe==="dangerouslySetInnerHTML"?he(m,Se):xe==="children"?ge(m,Se):R(m,xe,Se,ce)}switch(B){case"input":Jt(m,v);break;case"textarea":De(m,v);break;case"select":var ve=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!v.multiple;var Ve=v.value;Ve!=null?Vt(m,!!v.multiple,Ve,!1):ve!==!!v.multiple&&(v.defaultValue!=null?Vt(m,!!v.multiple,v.defaultValue,!0):Vt(m,!!v.multiple,v.multiple?[]:"",!1))}m[Ho]=v}catch(qe){an(n,n.return,qe)}}break;case 6:if(ji(r,n),rr(n),f&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,v=n.memoizedProps;try{m.nodeValue=v}catch(qe){an(n,n.return,qe)}}break;case 3:if(ji(r,n),rr(n),f&4&&l!==null&&l.memoizedState.isDehydrated)try{Do(r.containerInfo)}catch(qe){an(n,n.return,qe)}break;case 4:ji(r,n),rr(n);break;case 13:ji(r,n),rr(n),m=n.child,m.flags&8192&&(v=m.memoizedState!==null,m.stateNode.isHidden=v,!v||m.alternate!==null&&m.alternate.memoizedState!==null||(od=Qt())),f&4&&h_(n);break;case 22:if(xe=l!==null&&l.memoizedState!==null,n.mode&1?(On=(ce=On)||xe,ji(r,n),On=ce):ji(r,n),rr(n),f&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!xe&&(n.mode&1)!==0)for(He=n,xe=n.child;xe!==null;){for(Se=He=xe;He!==null;){switch(ve=He,Ve=ve.child,ve.tag){case 0:case 11:case 14:case 15:el(4,ve,ve.return);break;case 1:Oa(ve,ve.return);var We=ve.stateNode;if(typeof We.componentWillUnmount=="function"){f=ve,l=ve.return;try{r=f,We.props=r.memoizedProps,We.state=r.memoizedState,We.componentWillUnmount()}catch(qe){an(f,l,qe)}}break;case 5:Oa(ve,ve.return);break;case 22:if(ve.memoizedState!==null){__(Se);continue}}Ve!==null?(Ve.return=ve,He=Ve):__(Se)}xe=xe.sibling}e:for(xe=null,Se=n;;){if(Se.tag===5){if(xe===null){xe=Se;try{m=Se.stateNode,ce?(v=m.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(B=Se.stateNode,H=Se.memoizedProps.style,A=H!=null&&H.hasOwnProperty("display")?H.display:null,B.style.display=fe("display",A))}catch(qe){an(n,n.return,qe)}}}else if(Se.tag===6){if(xe===null)try{Se.stateNode.nodeValue=ce?"":Se.memoizedProps}catch(qe){an(n,n.return,qe)}}else if((Se.tag!==22&&Se.tag!==23||Se.memoizedState===null||Se===n)&&Se.child!==null){Se.child.return=Se,Se=Se.child;continue}if(Se===n)break e;for(;Se.sibling===null;){if(Se.return===null||Se.return===n)break e;xe===Se&&(xe=null),Se=Se.return}xe===Se&&(xe=null),Se.sibling.return=Se.return,Se=Se.sibling}}break;case 19:ji(r,n),rr(n),f&4&&h_(n);break;case 21:break;default:ji(r,n),rr(n)}}function rr(n){var r=n.flags;if(r&2){try{e:{for(var l=n.return;l!==null;){if(u_(l)){var f=l;break e}l=l.return}throw Error(t(160))}switch(f.tag){case 5:var m=f.stateNode;f.flags&32&&(ge(m,""),f.flags&=-33);var v=f_(n);rd(n,v,m);break;case 3:case 4:var A=f.stateNode.containerInfo,B=f_(n);id(n,B,A);break;default:throw Error(t(161))}}catch(H){an(n,n.return,H)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function mS(n,r,l){He=n,m_(n)}function m_(n,r,l){for(var f=(n.mode&1)!==0;He!==null;){var m=He,v=m.child;if(m.tag===22&&f){var A=m.memoizedState!==null||bc;if(!A){var B=m.alternate,H=B!==null&&B.memoizedState!==null||On;B=bc;var ce=On;if(bc=A,(On=H)&&!ce)for(He=m;He!==null;)A=He,H=A.child,A.tag===22&&A.memoizedState!==null?v_(m):H!==null?(H.return=A,He=H):v_(m);for(;v!==null;)He=v,m_(v),v=v.sibling;He=m,bc=B,On=ce}g_(n)}else(m.subtreeFlags&8772)!==0&&v!==null?(v.return=m,He=v):g_(n)}}function g_(n){for(;He!==null;){var r=He;if((r.flags&8772)!==0){var l=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:On||Ac(5,r);break;case 1:var f=r.stateNode;if(r.flags&4&&!On)if(l===null)f.componentDidMount();else{var m=r.elementType===r.type?l.memoizedProps:Wi(r.type,l.memoizedProps);f.componentDidUpdate(m,l.memoizedState,f.__reactInternalSnapshotBeforeUpdate)}var v=r.updateQueue;v!==null&&_g(r,v,f);break;case 3:var A=r.updateQueue;if(A!==null){if(l=null,r.child!==null)switch(r.child.tag){case 5:l=r.child.stateNode;break;case 1:l=r.child.stateNode}_g(r,A,l)}break;case 5:var B=r.stateNode;if(l===null&&r.flags&4){l=B;var H=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":H.autoFocus&&l.focus();break;case"img":H.src&&(l.src=H.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var ce=r.alternate;if(ce!==null){var xe=ce.memoizedState;if(xe!==null){var Se=xe.dehydrated;Se!==null&&Do(Se)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}On||r.flags&512&&nd(r)}catch(ve){an(r,r.return,ve)}}if(r===n){He=null;break}if(l=r.sibling,l!==null){l.return=r.return,He=l;break}He=r.return}}function __(n){for(;He!==null;){var r=He;if(r===n){He=null;break}var l=r.sibling;if(l!==null){l.return=r.return,He=l;break}He=r.return}}function v_(n){for(;He!==null;){var r=He;try{switch(r.tag){case 0:case 11:case 15:var l=r.return;try{Ac(4,r)}catch(H){an(r,l,H)}break;case 1:var f=r.stateNode;if(typeof f.componentDidMount=="function"){var m=r.return;try{f.componentDidMount()}catch(H){an(r,m,H)}}var v=r.return;try{nd(r)}catch(H){an(r,v,H)}break;case 5:var A=r.return;try{nd(r)}catch(H){an(r,A,H)}}}catch(H){an(r,r.return,H)}if(r===n){He=null;break}var B=r.sibling;if(B!==null){B.return=r.return,He=B;break}He=r.return}}var gS=Math.ceil,Cc=C.ReactCurrentDispatcher,sd=C.ReactCurrentOwner,Ni=C.ReactCurrentBatchConfig,Tt=0,Mn=null,pn=null,Rn=0,hi=0,ka=Qr(0),vn=0,tl=null,zs=0,Rc=0,ad=0,nl=null,Qn=null,od=0,Ba=1/0,Pr=null,Pc=!1,ld=null,ss=null,Nc=!1,as=null,Dc=0,il=0,cd=null,Lc=-1,Ic=0;function jn(){return(Tt&6)!==0?Qt():Lc!==-1?Lc:Lc=Qt()}function os(n){return(n.mode&1)===0?1:(Tt&2)!==0&&Rn!==0?Rn&-Rn:Qy.transition!==null?(Ic===0&&(Ic=ze()),Ic):(n=_t,n!==0||(n=window.event,n=n===void 0?16:ym(n.type)),n)}function qi(n,r,l,f){if(50<il)throw il=0,cd=null,Error(t(185));gt(n,l,f),((Tt&2)===0||n!==Mn)&&(n===Mn&&((Tt&2)===0&&(Rc|=l),vn===4&&ls(n,Rn)),ei(n,f),l===1&&Tt===0&&(r.mode&1)===0&&(Ba=Qt()+500,lc&&ts()))}function ei(n,r){var l=n.callbackNode;Nt(n,r);var f=Gt(n,n===Mn?Rn:0);if(f===0)l!==null&&Wl(l),n.callbackNode=null,n.callbackPriority=0;else if(r=f&-f,n.callbackPriority!==r){if(l!=null&&Wl(l),r===1)n.tag===0?Jy(y_.bind(null,n)):sg(y_.bind(null,n)),Yy(function(){(Tt&6)===0&&ts()}),l=null;else{switch(Mr(f)){case 1:l=Ao;break;case 4:l=N;break;case 16:l=Z;break;case 536870912:l=ae;break;default:l=Z}l=C_(l,x_.bind(null,n))}n.callbackPriority=r,n.callbackNode=l}}function x_(n,r){if(Lc=-1,Ic=0,(Tt&6)!==0)throw Error(t(327));var l=n.callbackNode;if(za()&&n.callbackNode!==l)return null;var f=Gt(n,n===Mn?Rn:0);if(f===0)return null;if((f&30)!==0||(f&n.expiredLanes)!==0||r)r=Uc(n,f);else{r=f;var m=Tt;Tt|=2;var v=M_();(Mn!==n||Rn!==r)&&(Pr=null,Ba=Qt()+500,Gs(n,r));do try{xS();break}catch(B){S_(n,B)}while(!0);Af(),Cc.current=v,Tt=m,pn!==null?r=0:(Mn=null,Rn=0,r=vn)}if(r!==0){if(r===2&&(m=hn(n),m!==0&&(f=m,r=ud(n,m))),r===1)throw l=tl,Gs(n,0),ls(n,f),ei(n,Qt()),l;if(r===6)ls(n,f);else{if(m=n.current.alternate,(f&30)===0&&!_S(m)&&(r=Uc(n,f),r===2&&(v=hn(n),v!==0&&(f=v,r=ud(n,v))),r===1))throw l=tl,Gs(n,0),ls(n,f),ei(n,Qt()),l;switch(n.finishedWork=m,n.finishedLanes=f,r){case 0:case 1:throw Error(t(345));case 2:Hs(n,Qn,Pr);break;case 3:if(ls(n,f),(f&130023424)===f&&(r=od+500-Qt(),10<r)){if(Gt(n,0)!==0)break;if(m=n.suspendedLanes,(m&f)!==f){jn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=gf(Hs.bind(null,n,Qn,Pr),r);break}Hs(n,Qn,Pr);break;case 4:if(ls(n,f),(f&4194240)===f)break;for(r=n.eventTimes,m=-1;0<f;){var A=31-Ae(f);v=1<<A,A=r[A],A>m&&(m=A),f&=~v}if(f=m,f=Qt()-f,f=(120>f?120:480>f?480:1080>f?1080:1920>f?1920:3e3>f?3e3:4320>f?4320:1960*gS(f/1960))-f,10<f){n.timeoutHandle=gf(Hs.bind(null,n,Qn,Pr),f);break}Hs(n,Qn,Pr);break;case 5:Hs(n,Qn,Pr);break;default:throw Error(t(329))}}}return ei(n,Qt()),n.callbackNode===l?x_.bind(null,n):null}function ud(n,r){var l=nl;return n.current.memoizedState.isDehydrated&&(Gs(n,r).flags|=256),n=Uc(n,r),n!==2&&(r=Qn,Qn=l,r!==null&&fd(r)),n}function fd(n){Qn===null?Qn=n:Qn.push.apply(Qn,n)}function _S(n){for(var r=n;;){if(r.flags&16384){var l=r.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var f=0;f<l.length;f++){var m=l[f],v=m.getSnapshot;m=m.value;try{if(!Gi(v(),m))return!1}catch{return!1}}}if(l=r.child,r.subtreeFlags&16384&&l!==null)l.return=r,r=l;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function ls(n,r){for(r&=~ad,r&=~Rc,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var l=31-Ae(r),f=1<<l;n[l]=-1,r&=~f}}function y_(n){if((Tt&6)!==0)throw Error(t(327));za();var r=Gt(n,0);if((r&1)===0)return ei(n,Qt()),null;var l=Uc(n,r);if(n.tag!==0&&l===2){var f=hn(n);f!==0&&(r=f,l=ud(n,f))}if(l===1)throw l=tl,Gs(n,0),ls(n,r),ei(n,Qt()),l;if(l===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,Hs(n,Qn,Pr),ei(n,Qt()),null}function dd(n,r){var l=Tt;Tt|=1;try{return n(r)}finally{Tt=l,Tt===0&&(Ba=Qt()+500,lc&&ts())}}function Vs(n){as!==null&&as.tag===0&&(Tt&6)===0&&za();var r=Tt;Tt|=1;var l=Ni.transition,f=_t;try{if(Ni.transition=null,_t=1,n)return n()}finally{_t=f,Ni.transition=l,Tt=r,(Tt&6)===0&&ts()}}function hd(){hi=ka.current,Yt(ka)}function Gs(n,r){n.finishedWork=null,n.finishedLanes=0;var l=n.timeoutHandle;if(l!==-1&&(n.timeoutHandle=-1,qy(l)),pn!==null)for(l=pn.return;l!==null;){var f=l;switch(Mf(f),f.tag){case 1:f=f.type.childContextTypes,f!=null&&ac();break;case 3:Ua(),Yt(Kn),Yt(In),Uf();break;case 5:Lf(f);break;case 4:Ua();break;case 13:Yt(en);break;case 19:Yt(en);break;case 10:Cf(f.type._context);break;case 22:case 23:hd()}l=l.return}if(Mn=n,pn=n=cs(n.current,null),Rn=hi=r,vn=0,tl=null,ad=Rc=zs=0,Qn=nl=null,Os!==null){for(r=0;r<Os.length;r++)if(l=Os[r],f=l.interleaved,f!==null){l.interleaved=null;var m=f.next,v=l.pending;if(v!==null){var A=v.next;v.next=m,f.next=A}l.pending=f}Os=null}return n}function S_(n,r){do{var l=pn;try{if(Af(),vc.current=Mc,xc){for(var f=tn.memoizedState;f!==null;){var m=f.queue;m!==null&&(m.pending=null),f=f.next}xc=!1}if(Bs=0,Sn=_n=tn=null,$o=!1,Ko=0,sd.current=null,l===null||l.return===null){vn=1,tl=r,pn=null;break}e:{var v=n,A=l.return,B=l,H=r;if(r=Rn,B.flags|=32768,H!==null&&typeof H=="object"&&typeof H.then=="function"){var ce=H,xe=B,Se=xe.tag;if((xe.mode&1)===0&&(Se===0||Se===11||Se===15)){var ve=xe.alternate;ve?(xe.updateQueue=ve.updateQueue,xe.memoizedState=ve.memoizedState,xe.lanes=ve.lanes):(xe.updateQueue=null,xe.memoizedState=null)}var Ve=jg(A);if(Ve!==null){Ve.flags&=-257,qg(Ve,A,B,v,r),Ve.mode&1&&Xg(v,ce,r),r=Ve,H=ce;var We=r.updateQueue;if(We===null){var qe=new Set;qe.add(H),r.updateQueue=qe}else We.add(H);break e}else{if((r&1)===0){Xg(v,ce,r),pd();break e}H=Error(t(426))}}else if(Kt&&B.mode&1){var cn=jg(A);if(cn!==null){(cn.flags&65536)===0&&(cn.flags|=256),qg(cn,A,B,v,r),wf(Fa(H,B));break e}}v=H=Fa(H,B),vn!==4&&(vn=2),nl===null?nl=[v]:nl.push(v),v=A;do{switch(v.tag){case 3:v.flags|=65536,r&=-r,v.lanes|=r;var ie=Hg(v,H,r);gg(v,ie);break e;case 1:B=H;var Y=v.type,oe=v.stateNode;if((v.flags&128)===0&&(typeof Y.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(ss===null||!ss.has(oe)))){v.flags|=65536,r&=-r,v.lanes|=r;var Te=Wg(v,B,r);gg(v,Te);break e}}v=v.return}while(v!==null)}T_(l)}catch($e){r=$e,pn===l&&l!==null&&(pn=l=l.return);continue}break}while(!0)}function M_(){var n=Cc.current;return Cc.current=Mc,n===null?Mc:n}function pd(){(vn===0||vn===3||vn===2)&&(vn=4),Mn===null||(zs&268435455)===0&&(Rc&268435455)===0||ls(Mn,Rn)}function Uc(n,r){var l=Tt;Tt|=2;var f=M_();(Mn!==n||Rn!==r)&&(Pr=null,Gs(n,r));do try{vS();break}catch(m){S_(n,m)}while(!0);if(Af(),Tt=l,Cc.current=f,pn!==null)throw Error(t(261));return Mn=null,Rn=0,vn}function vS(){for(;pn!==null;)E_(pn)}function xS(){for(;pn!==null&&!Wu();)E_(pn)}function E_(n){var r=A_(n.alternate,n,hi);n.memoizedProps=n.pendingProps,r===null?T_(n):pn=r,sd.current=null}function T_(n){var r=n;do{var l=r.alternate;if(n=r.return,(r.flags&32768)===0){if(l=fS(l,r,hi),l!==null){pn=l;return}}else{if(l=dS(l,r),l!==null){l.flags&=32767,pn=l;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{vn=6,pn=null;return}}if(r=r.sibling,r!==null){pn=r;return}pn=r=n}while(r!==null);vn===0&&(vn=5)}function Hs(n,r,l){var f=_t,m=Ni.transition;try{Ni.transition=null,_t=1,yS(n,r,l,f)}finally{Ni.transition=m,_t=f}return null}function yS(n,r,l,f){do za();while(as!==null);if((Tt&6)!==0)throw Error(t(327));l=n.finishedWork;var m=n.finishedLanes;if(l===null)return null;if(n.finishedWork=null,n.finishedLanes=0,l===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=l.lanes|l.childLanes;if(Yn(n,v),n===Mn&&(pn=Mn=null,Rn=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||Nc||(Nc=!0,C_(Z,function(){return za(),null})),v=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||v){v=Ni.transition,Ni.transition=null;var A=_t;_t=1;var B=Tt;Tt|=4,sd.current=null,pS(n,l),p_(l,n),zy(pf),jl=!!hf,pf=hf=null,n.current=l,mS(l),Xu(),Tt=B,_t=A,Ni.transition=v}else n.current=l;if(Nc&&(Nc=!1,as=n,Dc=m),v=n.pendingLanes,v===0&&(ss=null),Ge(l.stateNode),ei(n,Qt()),r!==null)for(f=n.onRecoverableError,l=0;l<r.length;l++)m=r[l],f(m.value,{componentStack:m.stack,digest:m.digest});if(Pc)throw Pc=!1,n=ld,ld=null,n;return(Dc&1)!==0&&n.tag!==0&&za(),v=n.pendingLanes,(v&1)!==0?n===cd?il++:(il=0,cd=n):il=0,ts(),null}function za(){if(as!==null){var n=Mr(Dc),r=Ni.transition,l=_t;try{if(Ni.transition=null,_t=16>n?16:n,as===null)var f=!1;else{if(n=as,as=null,Dc=0,(Tt&6)!==0)throw Error(t(331));var m=Tt;for(Tt|=4,He=n.current;He!==null;){var v=He,A=v.child;if((He.flags&16)!==0){var B=v.deletions;if(B!==null){for(var H=0;H<B.length;H++){var ce=B[H];for(He=ce;He!==null;){var xe=He;switch(xe.tag){case 0:case 11:case 15:el(8,xe,v)}var Se=xe.child;if(Se!==null)Se.return=xe,He=Se;else for(;He!==null;){xe=He;var ve=xe.sibling,Ve=xe.return;if(c_(xe),xe===ce){He=null;break}if(ve!==null){ve.return=Ve,He=ve;break}He=Ve}}}var We=v.alternate;if(We!==null){var qe=We.child;if(qe!==null){We.child=null;do{var cn=qe.sibling;qe.sibling=null,qe=cn}while(qe!==null)}}He=v}}if((v.subtreeFlags&2064)!==0&&A!==null)A.return=v,He=A;else e:for(;He!==null;){if(v=He,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:el(9,v,v.return)}var ie=v.sibling;if(ie!==null){ie.return=v.return,He=ie;break e}He=v.return}}var Y=n.current;for(He=Y;He!==null;){A=He;var oe=A.child;if((A.subtreeFlags&2064)!==0&&oe!==null)oe.return=A,He=oe;else e:for(A=Y;He!==null;){if(B=He,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:Ac(9,B)}}catch($e){an(B,B.return,$e)}if(B===A){He=null;break e}var Te=B.sibling;if(Te!==null){Te.return=B.return,He=Te;break e}He=B.return}}if(Tt=m,ts(),Re&&typeof Re.onPostCommitFiberRoot=="function")try{Re.onPostCommitFiberRoot(re,n)}catch{}f=!0}return f}finally{_t=l,Ni.transition=r}}return!1}function w_(n,r,l){r=Fa(l,r),r=Hg(n,r,1),n=is(n,r,1),r=jn(),n!==null&&(gt(n,1,r),ei(n,r))}function an(n,r,l){if(n.tag===3)w_(n,n,l);else for(;r!==null;){if(r.tag===3){w_(r,n,l);break}else if(r.tag===1){var f=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof f.componentDidCatch=="function"&&(ss===null||!ss.has(f))){n=Fa(l,n),n=Wg(r,n,1),r=is(r,n,1),n=jn(),r!==null&&(gt(r,1,n),ei(r,n));break}}r=r.return}}function SS(n,r,l){var f=n.pingCache;f!==null&&f.delete(r),r=jn(),n.pingedLanes|=n.suspendedLanes&l,Mn===n&&(Rn&l)===l&&(vn===4||vn===3&&(Rn&130023424)===Rn&&500>Qt()-od?Gs(n,0):ad|=l),ei(n,r)}function b_(n,r){r===0&&((n.mode&1)===0?r=1:(r=Ye,Ye<<=1,(Ye&130023424)===0&&(Ye=4194304)));var l=jn();n=Ar(n,r),n!==null&&(gt(n,r,l),ei(n,l))}function MS(n){var r=n.memoizedState,l=0;r!==null&&(l=r.retryLane),b_(n,l)}function ES(n,r){var l=0;switch(n.tag){case 13:var f=n.stateNode,m=n.memoizedState;m!==null&&(l=m.retryLane);break;case 19:f=n.stateNode;break;default:throw Error(t(314))}f!==null&&f.delete(r),b_(n,l)}var A_;A_=function(n,r,l){if(n!==null)if(n.memoizedProps!==r.pendingProps||Kn.current)Jn=!0;else{if((n.lanes&l)===0&&(r.flags&128)===0)return Jn=!1,uS(n,r,l);Jn=(n.flags&131072)!==0}else Jn=!1,Kt&&(r.flags&1048576)!==0&&ag(r,uc,r.index);switch(r.lanes=0,r.tag){case 2:var f=r.type;wc(n,r),n=r.pendingProps;var m=Ca(r,In.current);Ia(r,l),m=kf(null,r,f,n,m,l);var v=Bf();return r.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,Zn(f)?(v=!0,oc(r)):v=!1,r.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,Nf(r),m.updater=Ec,r.stateNode=m,m._reactInternals=r,Xf(r,f,n,l),r=$f(null,r,f,!0,v,l)):(r.tag=0,Kt&&v&&Sf(r),Xn(null,r,m,l),r=r.child),r;case 16:f=r.elementType;e:{switch(wc(n,r),n=r.pendingProps,m=f._init,f=m(f._payload),r.type=f,m=r.tag=wS(f),n=Wi(f,n),m){case 0:r=Yf(null,r,f,n,l);break e;case 1:r=Qg(null,r,f,n,l);break e;case 11:r=Yg(null,r,f,n,l);break e;case 14:r=$g(null,r,f,Wi(f.type,n),l);break e}throw Error(t(306,f,""))}return r;case 0:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:Wi(f,m),Yf(n,r,f,m,l);case 1:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:Wi(f,m),Qg(n,r,f,m,l);case 3:e:{if(e_(r),n===null)throw Error(t(387));f=r.pendingProps,v=r.memoizedState,m=v.element,mg(n,r),gc(r,f,null,l);var A=r.memoizedState;if(f=A.element,v.isDehydrated)if(v={element:f,isDehydrated:!1,cache:A.cache,pendingSuspenseBoundaries:A.pendingSuspenseBoundaries,transitions:A.transitions},r.updateQueue.baseState=v,r.memoizedState=v,r.flags&256){m=Fa(Error(t(423)),r),r=t_(n,r,f,l,m);break e}else if(f!==m){m=Fa(Error(t(424)),r),r=t_(n,r,f,l,m);break e}else for(di=Jr(r.stateNode.containerInfo.firstChild),fi=r,Kt=!0,Hi=null,l=hg(r,null,f,l),r.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(Na(),f===m){r=Rr(n,r,l);break e}Xn(n,r,f,l)}r=r.child}return r;case 5:return vg(r),n===null&&Tf(r),f=r.type,m=r.pendingProps,v=n!==null?n.memoizedProps:null,A=m.children,mf(f,m)?A=null:v!==null&&mf(f,v)&&(r.flags|=32),Jg(n,r),Xn(n,r,A,l),r.child;case 6:return n===null&&Tf(r),null;case 13:return n_(n,r,l);case 4:return Df(r,r.stateNode.containerInfo),f=r.pendingProps,n===null?r.child=Da(r,null,f,l):Xn(n,r,f,l),r.child;case 11:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:Wi(f,m),Yg(n,r,f,m,l);case 7:return Xn(n,r,r.pendingProps,l),r.child;case 8:return Xn(n,r,r.pendingProps.children,l),r.child;case 12:return Xn(n,r,r.pendingProps.children,l),r.child;case 10:e:{if(f=r.type._context,m=r.pendingProps,v=r.memoizedProps,A=m.value,Ht(hc,f._currentValue),f._currentValue=A,v!==null)if(Gi(v.value,A)){if(v.children===m.children&&!Kn.current){r=Rr(n,r,l);break e}}else for(v=r.child,v!==null&&(v.return=r);v!==null;){var B=v.dependencies;if(B!==null){A=v.child;for(var H=B.firstContext;H!==null;){if(H.context===f){if(v.tag===1){H=Cr(-1,l&-l),H.tag=2;var ce=v.updateQueue;if(ce!==null){ce=ce.shared;var xe=ce.pending;xe===null?H.next=H:(H.next=xe.next,xe.next=H),ce.pending=H}}v.lanes|=l,H=v.alternate,H!==null&&(H.lanes|=l),Rf(v.return,l,r),B.lanes|=l;break}H=H.next}}else if(v.tag===10)A=v.type===r.type?null:v.child;else if(v.tag===18){if(A=v.return,A===null)throw Error(t(341));A.lanes|=l,B=A.alternate,B!==null&&(B.lanes|=l),Rf(A,l,r),A=v.sibling}else A=v.child;if(A!==null)A.return=v;else for(A=v;A!==null;){if(A===r){A=null;break}if(v=A.sibling,v!==null){v.return=A.return,A=v;break}A=A.return}v=A}Xn(n,r,m.children,l),r=r.child}return r;case 9:return m=r.type,f=r.pendingProps.children,Ia(r,l),m=Ri(m),f=f(m),r.flags|=1,Xn(n,r,f,l),r.child;case 14:return f=r.type,m=Wi(f,r.pendingProps),m=Wi(f.type,m),$g(n,r,f,m,l);case 15:return Kg(n,r,r.type,r.pendingProps,l);case 17:return f=r.type,m=r.pendingProps,m=r.elementType===f?m:Wi(f,m),wc(n,r),r.tag=1,Zn(f)?(n=!0,oc(r)):n=!1,Ia(r,l),Vg(r,f,m),Xf(r,f,m,l),$f(null,r,f,!0,n,l);case 19:return r_(n,r,l);case 22:return Zg(n,r,l)}throw Error(t(156,r.tag))};function C_(n,r){return Hl(n,r)}function TS(n,r,l,f){this.tag=n,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=f,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Di(n,r,l,f){return new TS(n,r,l,f)}function md(n){return n=n.prototype,!(!n||!n.isReactComponent)}function wS(n){if(typeof n=="function")return md(n)?1:0;if(n!=null){if(n=n.$$typeof,n===z)return 11;if(n===V)return 14}return 2}function cs(n,r){var l=n.alternate;return l===null?(l=Di(n.tag,r,n.key,n.mode),l.elementType=n.elementType,l.type=n.type,l.stateNode=n.stateNode,l.alternate=n,n.alternate=l):(l.pendingProps=r,l.type=n.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=n.flags&14680064,l.childLanes=n.childLanes,l.lanes=n.lanes,l.child=n.child,l.memoizedProps=n.memoizedProps,l.memoizedState=n.memoizedState,l.updateQueue=n.updateQueue,r=n.dependencies,l.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},l.sibling=n.sibling,l.index=n.index,l.ref=n.ref,l}function Fc(n,r,l,f,m,v){var A=2;if(f=n,typeof n=="function")md(n)&&(A=1);else if(typeof n=="string")A=5;else e:switch(n){case I:return Ws(l.children,m,v,r);case T:A=8,m|=8;break;case P:return n=Di(12,l,r,m|2),n.elementType=P,n.lanes=v,n;case $:return n=Di(13,l,r,m),n.elementType=$,n.lanes=v,n;case Q:return n=Di(19,l,r,m),n.elementType=Q,n.lanes=v,n;case j:return Oc(l,m,v,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case k:A=10;break e;case F:A=9;break e;case z:A=11;break e;case V:A=14;break e;case J:A=16,f=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=Di(A,l,r,m),r.elementType=n,r.type=f,r.lanes=v,r}function Ws(n,r,l,f){return n=Di(7,n,f,r),n.lanes=l,n}function Oc(n,r,l,f){return n=Di(22,n,f,r),n.elementType=j,n.lanes=l,n.stateNode={isHidden:!1},n}function gd(n,r,l){return n=Di(6,n,null,r),n.lanes=l,n}function _d(n,r,l){return r=Di(4,n.children!==null?n.children:[],n.key,r),r.lanes=l,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function bS(n,r,l,f,m){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=An(0),this.expirationTimes=An(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=An(0),this.identifierPrefix=f,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function vd(n,r,l,f,m,v,A,B,H){return n=new bS(n,r,l,B,H),r===1?(r=1,v===!0&&(r|=8)):r=0,v=Di(3,null,null,r),n.current=v,v.stateNode=n,v.memoizedState={element:f,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},Nf(v),n}function AS(n,r,l){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:D,key:f==null?null:""+f,children:n,containerInfo:r,implementation:l}}function R_(n){if(!n)return es;n=n._reactInternals;e:{if(Qi(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if(Zn(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var l=n.type;if(Zn(l))return ig(n,l,r)}return r}function P_(n,r,l,f,m,v,A,B,H){return n=vd(l,f,!0,n,m,v,A,B,H),n.context=R_(null),l=n.current,f=jn(),m=os(l),v=Cr(f,m),v.callback=r??null,is(l,v,m),n.current.lanes=m,gt(n,m,f),ei(n,f),n}function kc(n,r,l,f){var m=r.current,v=jn(),A=os(m);return l=R_(l),r.context===null?r.context=l:r.pendingContext=l,r=Cr(v,A),r.payload={element:n},f=f===void 0?null:f,f!==null&&(r.callback=f),n=is(m,r,A),n!==null&&(qi(n,m,A,v),mc(n,m,A)),A}function Bc(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function N_(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var l=n.retryLane;n.retryLane=l!==0&&l<r?l:r}}function xd(n,r){N_(n,r),(n=n.alternate)&&N_(n,r)}function CS(){return null}var D_=typeof reportError=="function"?reportError:function(n){console.error(n)};function yd(n){this._internalRoot=n}zc.prototype.render=yd.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));kc(n,r,null,null)},zc.prototype.unmount=yd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;Vs(function(){kc(null,n,null,null)}),r[Er]=null}};function zc(n){this._internalRoot=n}zc.prototype.unstable_scheduleHydration=function(n){if(n){var r=Dt();n={blockedOn:null,target:n,priority:r};for(var l=0;l<$r.length&&r!==0&&r<$r[l].priority;l++);$r.splice(l,0,n),l===0&&vm(n)}};function Sd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Vc(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function L_(){}function RS(n,r,l,f,m){if(m){if(typeof f=="function"){var v=f;f=function(){var ce=Bc(A);v.call(ce)}}var A=P_(r,f,n,0,null,!1,!1,"",L_);return n._reactRootContainer=A,n[Er]=A.current,Vo(n.nodeType===8?n.parentNode:n),Vs(),A}for(;m=n.lastChild;)n.removeChild(m);if(typeof f=="function"){var B=f;f=function(){var ce=Bc(H);B.call(ce)}}var H=vd(n,0,!1,null,null,!1,!1,"",L_);return n._reactRootContainer=H,n[Er]=H.current,Vo(n.nodeType===8?n.parentNode:n),Vs(function(){kc(r,H,l,f)}),H}function Gc(n,r,l,f,m){var v=l._reactRootContainer;if(v){var A=v;if(typeof m=="function"){var B=m;m=function(){var H=Bc(A);B.call(H)}}kc(r,A,n,m)}else A=RS(l,r,n,m,f);return Bc(A)}Rt=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var l=Mt(r.pendingLanes);l!==0&&($n(r,l|1),ei(r,Qt()),(Tt&6)===0&&(Ba=Qt()+500,ts()))}break;case 13:Vs(function(){var f=Ar(n,1);if(f!==null){var m=jn();qi(f,n,1,m)}}),xd(n,1)}},jt=function(n){if(n.tag===13){var r=Ar(n,134217728);if(r!==null){var l=jn();qi(r,n,134217728,l)}xd(n,134217728)}},zi=function(n){if(n.tag===13){var r=os(n),l=Ar(n,r);if(l!==null){var f=jn();qi(l,n,r,f)}xd(n,r)}},Dt=function(){return _t},Vi=function(n,r){var l=_t;try{return _t=n,r()}finally{_t=l}},st=function(n,r,l){switch(r){case"input":if(Jt(n,l),r=l.name,l.type==="radio"&&r!=null){for(l=n;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<l.length;r++){var f=l[r];if(f!==n&&f.form===n.form){var m=sc(f);if(!m)throw Error(t(90));Bt(f),Jt(f,m)}}}break;case"textarea":De(n,l);break;case"select":r=l.value,r!=null&&Vt(n,!!l.multiple,r,!1)}},Ce=dd,_e=Vs;var PS={usingClientEntryPoint:!1,Events:[Wo,ba,sc,de,ke,dd]},rl={findFiberByHostInstance:Ls,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},NS={bundleType:rl.bundleType,version:rl.version,rendererPackageName:rl.rendererPackageName,rendererConfig:rl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:C.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=wo(n),n===null?null:n.stateNode},findFiberByHostInstance:rl.findFiberByHostInstance||CS,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Hc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Hc.isDisabled&&Hc.supportsFiber)try{re=Hc.inject(NS),Re=Hc}catch{}}return ti.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=PS,ti.createPortal=function(n,r){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Sd(r))throw Error(t(200));return AS(n,r,null,l)},ti.createRoot=function(n,r){if(!Sd(n))throw Error(t(299));var l=!1,f="",m=D_;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onRecoverableError!==void 0&&(m=r.onRecoverableError)),r=vd(n,1,!1,null,null,l,!1,f,m),n[Er]=r.current,Vo(n.nodeType===8?n.parentNode:n),new yd(r)},ti.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=wo(r),n=n===null?null:n.stateNode,n},ti.flushSync=function(n){return Vs(n)},ti.hydrate=function(n,r,l){if(!Vc(r))throw Error(t(200));return Gc(null,n,r,!0,l)},ti.hydrateRoot=function(n,r,l){if(!Sd(n))throw Error(t(405));var f=l!=null&&l.hydratedSources||null,m=!1,v="",A=D_;if(l!=null&&(l.unstable_strictMode===!0&&(m=!0),l.identifierPrefix!==void 0&&(v=l.identifierPrefix),l.onRecoverableError!==void 0&&(A=l.onRecoverableError)),r=P_(r,null,n,1,l??null,m,!1,v,A),n[Er]=r.current,Vo(n),f)for(n=0;n<f.length;n++)l=f[n],m=l._getVersion,m=m(l._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[l,m]:r.mutableSourceEagerHydrationData.push(l,m);return new zc(r)},ti.render=function(n,r,l){if(!Vc(r))throw Error(t(200));return Gc(null,n,r,!1,l)},ti.unmountComponentAtNode=function(n){if(!Vc(n))throw Error(t(40));return n._reactRootContainer?(Vs(function(){Gc(null,null,n,!1,function(){n._reactRootContainer=null,n[Er]=null})}),!0):!1},ti.unstable_batchedUpdates=dd,ti.unstable_renderSubtreeIntoContainer=function(n,r,l,f){if(!Vc(l))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Gc(n,r,l,!1,f)},ti.version="18.3.1-next-f1338f8080-20240426",ti}var V_;function BS(){if(V_)return Td.exports;V_=1;function a(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)}catch(e){console.error(e)}}return a(),Td.exports=kS(),Td.exports}var G_;function zS(){if(G_)return Wc;G_=1;var a=BS();return Wc.createRoot=a.createRoot,Wc.hydrateRoot=a.hydrateRoot,Wc}var VS=zS();const GS=mv(VS);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HS=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),gv=(...a)=>a.filter((e,t,i)=>!!e&&e.trim()!==""&&i.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var WS={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XS=Wt.forwardRef(({color:a="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:i,className:s="",children:o,iconNode:c,...u},d)=>Wt.createElement("svg",{ref:d,...WS,width:e,height:e,stroke:a,strokeWidth:i?Number(t)*24/Number(e):t,className:gv("lucide",s),...u},[...c.map(([h,p])=>Wt.createElement(h,p)),...Array.isArray(o)?o:[o]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bi=(a,e)=>{const t=Wt.forwardRef(({className:i,...s},o)=>Wt.createElement(XS,{ref:o,iconNode:e,className:gv(`lucide-${HS(a)}`,i),...s}));return t.displayName=`${a}`,t};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jS=Bi("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const H_=Bi("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qS=Bi("CakeSlice",[["circle",{cx:"9",cy:"7",r:"2",key:"1305pl"}],["path",{d:"M7.2 7.9 3 11v9c0 .6.4 1 1 1h16c.6 0 1-.4 1-1v-9c0-2-3-6-7-8l-3.6 2.6",key:"xle13f"}],["path",{d:"M16 13H3",key:"1wpj08"}],["path",{d:"M16 17H3",key:"3lvfcd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YS=Bi("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $S=Bi("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KS=Bi("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZS=Bi("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JS=Bi("Instagram",[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QS=Bi("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eM=Bi("Navigation",[["polygon",{points:"3 11 22 2 13 21 11 13 3 11",key:"1ltx0t"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tM=Bi("ShoppingCart",[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nM=Bi("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);function Fr(a){if(a===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return a}function _v(a,e){a.prototype=Object.create(e.prototype),a.prototype.constructor=a,a.__proto__=e}/*!
 * GSAP 3.15.0
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Mi={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Tl={duration:.5,overwrite:!1,delay:0},Ap,Nn,Zt,Oi=1e8,Ot=1/Oi,vh=Math.PI*2,iM=vh/4,rM=0,vv=Math.sqrt,sM=Math.cos,aM=Math.sin,wn=function(e){return typeof e=="string"},ln=function(e){return typeof e=="function"},Gr=function(e){return typeof e=="number"},Cp=function(e){return typeof e>"u"},gr=function(e){return typeof e=="object"},ri=function(e){return e!==!1},Rp=function(){return typeof window<"u"},Xc=function(e){return ln(e)||wn(e)},xv=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Hn=Array.isArray,oM=/random\([^)]+\)/g,lM=/,\s*/g,W_=/(?:-?\.?\d|\.)+/gi,yv=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,io=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Ad=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Sv=/[+-]=-?[.\d]+/,cM=/[^,'"\[\]\s]+/gi,uM=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,rn,or,xh,Pp,Ei={},Tu={},Mv,Ev=function(e){return(Tu=uo(e,Ei))&&ci},Np=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},wl=function(e,t){return!t&&console.warn(e)},Tv=function(e,t){return e&&(Ei[e]=t)&&Tu&&(Tu[e]=t)||Ei},bl=function(){return 0},fM={suppressEvents:!0,isStart:!0,kill:!1},mu={suppressEvents:!0,kill:!1},dM={suppressEvents:!0},Dp={},Ms=[],yh={},wv,gi={},Cd={},X_=30,gu=[],Lp="",Ip=function(e){var t=e[0],i,s;if(gr(t)||ln(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(s=gu.length;s--&&!gu[s].targetTest(t););i=gu[s]}for(s=e.length;s--;)e[s]&&(e[s]._gsap||(e[s]._gsap=new qv(e[s],i)))||e.splice(s,1);return e},oa=function(e){return e._gsap||Ip(ki(e))[0]._gsap},bv=function(e,t,i){return(i=e[t])&&ln(i)?e[t]():Cp(i)&&e.getAttribute&&e.getAttribute(t)||i},si=function(e,t){return(e=e.split(",")).forEach(t)||e},un=function(e){return Math.round(e*1e5)/1e5||0},nn=function(e){return Math.round(e*1e7)/1e7||0},so=function(e,t){var i=t.charAt(0),s=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+s:i==="-"?e-s:i==="*"?e*s:e/s},hM=function(e,t){for(var i=t.length,s=0;e.indexOf(t[s])<0&&++s<i;);return s<i},wu=function(){var e=Ms.length,t=Ms.slice(0),i,s;for(yh={},Ms.length=0,i=0;i<e;i++)s=t[i],s&&s._lazy&&(s.render(s._lazy[0],s._lazy[1],!0)._lazy=0)},Up=function(e){return!!(e._initted||e._startAt||e.add)},Av=function(e,t,i,s){Ms.length&&!Nn&&wu(),e.render(t,i,!!(Nn&&t<0&&Up(e))),Ms.length&&!Nn&&wu()},Cv=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(cM).length<2?t:wn(e)?e.trim():e},Rv=function(e){return e},Ti=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},pM=function(e){return function(t,i){for(var s in i)s in t||s==="duration"&&e||s==="ease"||(t[s]=i[s])}},uo=function(e,t){for(var i in t)e[i]=t[i];return e},j_=function a(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=gr(t[i])?a(e[i]||(e[i]={}),t[i]):t[i]);return e},bu=function(e,t){var i={},s;for(s in e)s in t||(i[s]=e[s]);return i},Sl=function(e){var t=e.parent||rn,i=e.keyframes?pM(Hn(e.keyframes)):Ti;if(ri(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},mM=function(e,t){for(var i=e.length,s=i===t.length;s&&i--&&e[i]===t[i];);return i<0},Pv=function(e,t,i,s,o){var c=e[s],u;if(o)for(u=t[o];c&&c[o]>u;)c=c._prev;return c?(t._next=c._next,c._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[s]=t,t._prev=c,t.parent=t._dp=e,t},Ou=function(e,t,i,s){i===void 0&&(i="_first"),s===void 0&&(s="_last");var o=t._prev,c=t._next;o?o._next=c:e[i]===t&&(e[i]=c),c?c._prev=o:e[s]===t&&(e[s]=o),t._next=t._prev=t.parent=null},Ts=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},la=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},gM=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Sh=function(e,t,i,s){return e._startAt&&(Nn?e._startAt.revert(mu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,s))},_M=function a(e){return!e||e._ts&&a(e.parent)},q_=function(e){return e._repeat?fo(e._tTime,e=e.duration()+e._rDelay)*e:0},fo=function(e,t){var i=Math.floor(e=nn(e/t));return e&&i===e?i-1:i},Au=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ku=function(e){return e._end=nn(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ot)||0))},Bu=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=nn(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ku(e),i._dirty||la(i,e)),e},Nv=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Au(e.rawTime(),t),(!t._dur||Ol(0,t.totalDuration(),i)-t._tTime>Ot)&&t.render(i,!0)),la(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Ot}},cr=function(e,t,i,s){return t.parent&&Ts(t),t._start=nn((Gr(i)?i:i||e!==rn?Ii(e,i,t):e._time)+t._delay),t._end=nn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Pv(e,t,"_first","_last",e._sort?"_start":0),Mh(t)||(e._recent=t),s||Nv(e,t),e._ts<0&&Bu(e,e._tTime),e},Dv=function(e,t){return(Ei.ScrollTrigger||Np("scrollTrigger",t))&&Ei.ScrollTrigger.create(t,e)},Lv=function(e,t,i,s,o){if(Op(e,t,o),!e._initted)return 1;if(!i&&e._pt&&!Nn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&wv!==_i.frame)return Ms.push(e),e._lazy=[o,s],1},vM=function a(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||a(t))},Mh=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},xM=function(e,t,i,s){var o=e.ratio,c=t<0||!t&&(!e._start&&vM(e)&&!(!e._initted&&Mh(e))||(e._ts<0||e._dp._ts<0)&&!Mh(e))?0:1,u=e._rDelay,d=0,h,p,_;if(u&&e._repeat&&(d=Ol(0,e._tDur,t),p=fo(d,u),e._yoyo&&p&1&&(c=1-c),p!==fo(e._tTime,u)&&(o=1-c,e.vars.repeatRefresh&&e._initted&&e.invalidate())),c!==o||Nn||s||e._zTime===Ot||!t&&e._zTime){if(!e._initted&&Lv(e,t,s,i,d))return;for(_=e._zTime,e._zTime=t||(i?Ot:0),i||(i=t&&!_),e.ratio=c,e._from&&(c=1-c),e._time=0,e._tTime=d,h=e._pt;h;)h.r(c,h.d),h=h._next;t<0&&Sh(e,t,i,!0),e._onUpdate&&!i&&xi(e,"onUpdate"),d&&e._repeat&&!i&&e.parent&&xi(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===c&&(c&&Ts(e,1),!i&&!Nn&&(xi(e,c?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},yM=function(e,t,i){var s;if(i>t)for(s=e._first;s&&s._start<=i;){if(s.data==="isPause"&&s._start>t)return s;s=s._next}else for(s=e._last;s&&s._start>=i;){if(s.data==="isPause"&&s._start<t)return s;s=s._prev}},ho=function(e,t,i,s){var o=e._repeat,c=nn(t)||0,u=e._tTime/e._tDur;return u&&!s&&(e._time*=c/e._dur),e._dur=c,e._tDur=o?o<0?1e10:nn(c*(o+1)+e._rDelay*o):c,u>0&&!s&&Bu(e,e._tTime=e._tDur*u),e.parent&&ku(e),i||la(e.parent,e),e},Y_=function(e){return e instanceof ii?la(e):ho(e,e._dur)},SM={_start:0,endTime:bl,totalDuration:bl},Ii=function a(e,t,i){var s=e.labels,o=e._recent||SM,c=e.duration()>=Oi?o.endTime(!1):e._dur,u,d,h;return wn(t)&&(isNaN(t)||t in s)?(d=t.charAt(0),h=t.substr(-1)==="%",u=t.indexOf("="),d==="<"||d===">"?(u>=0&&(t=t.replace(/=/,"")),(d==="<"?o._start:o.endTime(o._repeat>=0))+(parseFloat(t.substr(1))||0)*(h?(u<0?o:i).totalDuration()/100:1)):u<0?(t in s||(s[t]=c),s[t]):(d=parseFloat(t.charAt(u-1)+t.substr(u+1)),h&&i&&(d=d/100*(Hn(i)?i[0]:i).totalDuration()),u>1?a(e,t.substr(0,u-1),i)+d:c+d)):t==null?c:+t},Ml=function(e,t,i){var s=Gr(t[1]),o=(s?2:1)+(e<2?0:1),c=t[o],u,d;if(s&&(c.duration=t[1]),c.parent=i,e){for(u=c,d=i;d&&!("immediateRender"in u);)u=d.vars.defaults||{},d=ri(d.vars.inherit)&&d.parent;c.immediateRender=ri(u.immediateRender),e<2?c.runBackwards=1:c.startAt=t[o-1]}return new gn(t[0],c,t[o+1])},Rs=function(e,t){return e||e===0?t(e):t},Ol=function(e,t,i){return i<e?e:i>t?t:i},Vn=function(e,t){return!wn(e)||!(t=uM.exec(e))?"":t[1]},MM=function(e,t,i){return Rs(i,function(s){return Ol(e,t,s)})},Eh=[].slice,Iv=function(e,t){return e&&gr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&gr(e[0]))&&!e.nodeType&&e!==or},EM=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(s){var o;return wn(s)&&!t||Iv(s,1)?(o=i).push.apply(o,ki(s)):i.push(s)})||i},ki=function(e,t,i){return Zt&&!t&&Zt.selector?Zt.selector(e):wn(e)&&!i&&(xh||!po())?Eh.call((t||Pp).querySelectorAll(e),0):Hn(e)?EM(e,i):Iv(e)?Eh.call(e,0):e?[e]:[]},Th=function(e){return e=ki(e)[0]||wl("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return ki(t,i.querySelectorAll?i:i===e?wl("Invalid scope")||Pp.createElement("div"):e)}},Uv=function(e){return e.sort(function(){return .5-Math.random()})},Fv=function(e){if(ln(e))return e;var t=gr(e)?e:{each:e},i=ca(t.ease),s=t.from||0,o=parseFloat(t.base)||0,c={},u=s>0&&s<1,d=isNaN(s)||u,h=t.axis,p=s,_=s;return wn(s)?p=_={center:.5,edges:.5,end:1}[s]||0:!u&&d&&(p=s[0],_=s[1]),function(g,y,E){var M=(E||t).length,x=c[M],S,w,R,C,L,D,I,T,P;if(!x){if(P=t.grid==="auto"?0:(t.grid||[1,Oi])[1],!P){for(I=-Oi;I<(I=E[P++].getBoundingClientRect().left)&&P<M;);P<M&&P--}for(x=c[M]=[],S=d?Math.min(P,M)*p-.5:s%P,w=P===Oi?0:d?M*_/P-.5:s/P|0,I=0,T=Oi,D=0;D<M;D++)R=D%P-S,C=w-(D/P|0),x[D]=L=h?Math.abs(h==="y"?C:R):vv(R*R+C*C),L>I&&(I=L),L<T&&(T=L);s==="random"&&Uv(x),x.max=I-T,x.min=T,x.v=M=(parseFloat(t.amount)||parseFloat(t.each)*(P>M?M-1:h?h==="y"?M/P:P:Math.max(P,M/P))||0)*(s==="edges"?-1:1),x.b=M<0?o-M:o,x.u=Vn(t.amount||t.each)||0,i=i&&M<0?FM(i):i}return M=(x[g]-x.min)/x.max||0,nn(x.b+(i?i(M):M)*x.v)+x.u}},wh=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var s=nn(Math.round(parseFloat(i)/e)*e*t);return(s-s%1)/t+(Gr(i)?0:Vn(i))}},Ov=function(e,t){var i=Hn(e),s,o;return!i&&gr(e)&&(s=i=e.radius||Oi,e.values?(e=ki(e.values),(o=!Gr(e[0]))&&(s*=s)):e=wh(e.increment)),Rs(t,i?ln(e)?function(c){return o=e(c),Math.abs(o-c)<=s?o:c}:function(c){for(var u=parseFloat(o?c.x:c),d=parseFloat(o?c.y:0),h=Oi,p=0,_=e.length,g,y;_--;)o?(g=e[_].x-u,y=e[_].y-d,g=g*g+y*y):g=Math.abs(e[_]-u),g<h&&(h=g,p=_);return p=!s||h<=s?e[p]:c,o||p===c||Gr(c)?p:p+Vn(c)}:wh(e))},kv=function(e,t,i,s){return Rs(Hn(e)?!t:i===!0?!!(i=0):!s,function(){return Hn(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(s=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*s)/s})},TM=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(s){return t.reduce(function(o,c){return c(o)},s)}},wM=function(e,t){return function(i){return e(parseFloat(i))+(t||Vn(i))}},bM=function(e,t,i){return zv(e,t,0,1,i)},Bv=function(e,t,i){return Rs(i,function(s){return e[~~t(s)]})},AM=function a(e,t,i){var s=t-e;return Hn(e)?Bv(e,a(0,e.length),t):Rs(i,function(o){return(s+(o-e)%s)%s+e})},CM=function a(e,t,i){var s=t-e,o=s*2;return Hn(e)?Bv(e,a(0,e.length-1),t):Rs(i,function(c){return c=(o+(c-e)%o)%o||0,e+(c>s?o-c:c)})},Al=function(e){return e.replace(oM,function(t){var i=t.indexOf("[")+1,s=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(lM);return kv(i?s:+s[0],i?0:+s[1],+s[2]||1e-5)})},zv=function(e,t,i,s,o){var c=t-e,u=s-i;return Rs(o,function(d){return i+((d-e)/c*u||0)})},RM=function a(e,t,i,s){var o=isNaN(e+t)?0:function(y){return(1-y)*e+y*t};if(!o){var c=wn(e),u={},d,h,p,_,g;if(i===!0&&(s=1)&&(i=null),c)e={p:e},t={p:t};else if(Hn(e)&&!Hn(t)){for(p=[],_=e.length,g=_-2,h=1;h<_;h++)p.push(a(e[h-1],e[h]));_--,o=function(E){E*=_;var M=Math.min(g,~~E);return p[M](E-M)},i=t}else s||(e=uo(Hn(e)?[]:{},e));if(!p){for(d in t)Fp.call(u,e,d,"get",t[d]);o=function(E){return zp(E,u)||(c?e.p:e)}}}return Rs(i,o)},$_=function(e,t,i){var s=e.labels,o=Oi,c,u,d;for(c in s)u=s[c]-t,u<0==!!i&&u&&o>(u=Math.abs(u))&&(d=c,o=u);return d},xi=function(e,t,i){var s=e.vars,o=s[t],c=Zt,u=e._ctx,d,h,p;if(o)return d=s[t+"Params"],h=s.callbackScope||e,i&&Ms.length&&wu(),u&&(Zt=u),p=d?o.apply(h,d):o.call(h),Zt=c,p},_l=function(e){return Ts(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Nn),e.progress()<1&&xi(e,"onInterrupt"),e},ro,Vv=[],Gv=function(e){if(e)if(e=!e.name&&e.default||e,Rp()||e.headless){var t=e.name,i=ln(e),s=t&&!i&&e.init?function(){this._props=[]}:e,o={init:bl,render:zp,add:Fp,kill:jM,modifier:XM,rawVars:0},c={targetTest:0,get:0,getSetter:Bp,aliases:{},register:0};if(po(),e!==s){if(gi[t])return;Ti(s,Ti(bu(e,o),c)),uo(s.prototype,uo(o,bu(e,c))),gi[s.prop=t]=s,e.targetTest&&(gu.push(s),Dp[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Tv(t,s),e.register&&e.register(ci,s,ai)}else Vv.push(e)},Ft=255,vl={aqua:[0,Ft,Ft],lime:[0,Ft,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ft],navy:[0,0,128],white:[Ft,Ft,Ft],olive:[128,128,0],yellow:[Ft,Ft,0],orange:[Ft,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ft,0,0],pink:[Ft,192,203],cyan:[0,Ft,Ft],transparent:[Ft,Ft,Ft,0]},Rd=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ft+.5|0},Hv=function(e,t,i){var s=e?Gr(e)?[e>>16,e>>8&Ft,e&Ft]:0:vl.black,o,c,u,d,h,p,_,g,y,E;if(!s){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),vl[e])s=vl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(o=e.charAt(1),c=e.charAt(2),u=e.charAt(3),e="#"+o+o+c+c+u+u+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return s=parseInt(e.substr(1,6),16),[s>>16,s>>8&Ft,s&Ft,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),s=[e>>16,e>>8&Ft,e&Ft]}else if(e.substr(0,3)==="hsl"){if(s=E=e.match(W_),!t)d=+s[0]%360/360,h=+s[1]/100,p=+s[2]/100,c=p<=.5?p*(h+1):p+h-p*h,o=p*2-c,s.length>3&&(s[3]*=1),s[0]=Rd(d+1/3,o,c),s[1]=Rd(d,o,c),s[2]=Rd(d-1/3,o,c);else if(~e.indexOf("="))return s=e.match(yv),i&&s.length<4&&(s[3]=1),s}else s=e.match(W_)||vl.transparent;s=s.map(Number)}return t&&!E&&(o=s[0]/Ft,c=s[1]/Ft,u=s[2]/Ft,_=Math.max(o,c,u),g=Math.min(o,c,u),p=(_+g)/2,_===g?d=h=0:(y=_-g,h=p>.5?y/(2-_-g):y/(_+g),d=_===o?(c-u)/y+(c<u?6:0):_===c?(u-o)/y+2:(o-c)/y+4,d*=60),s[0]=~~(d+.5),s[1]=~~(h*100+.5),s[2]=~~(p*100+.5)),i&&s.length<4&&(s[3]=1),s},Wv=function(e){var t=[],i=[],s=-1;return e.split(Es).forEach(function(o){var c=o.match(io)||[];t.push.apply(t,c),i.push(s+=c.length+1)}),t.c=i,t},K_=function(e,t,i){var s="",o=(e+s).match(Es),c=t?"hsla(":"rgba(",u=0,d,h,p,_;if(!o)return e;if(o=o.map(function(g){return(g=Hv(g,t,1))&&c+(t?g[0]+","+g[1]+"%,"+g[2]+"%,"+g[3]:g.join(","))+")"}),i&&(p=Wv(e),d=i.c,d.join(s)!==p.c.join(s)))for(h=e.replace(Es,"1").split(io),_=h.length-1;u<_;u++)s+=h[u]+(~d.indexOf(u)?o.shift()||c+"0,0,0,0)":(p.length?p:o.length?o:i).shift());if(!h)for(h=e.split(Es),_=h.length-1;u<_;u++)s+=h[u]+o[u];return s+h[_]},Es=(function(){var a="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in vl)a+="|"+e+"\\b";return new RegExp(a+")","gi")})(),PM=/hsl[a]?\(/,Xv=function(e){var t=e.join(" "),i;if(Es.lastIndex=0,Es.test(t))return i=PM.test(t),e[1]=K_(e[1],i),e[0]=K_(e[0],i,Wv(e[1])),!0},Cl,_i=(function(){var a=Date.now,e=500,t=33,i=a(),s=i,o=1e3/240,c=o,u=[],d,h,p,_,g,y,E=function M(x){var S=a()-s,w=x===!0,R,C,L,D;if((S>e||S<0)&&(i+=S-t),s+=S,L=s-i,R=L-c,(R>0||w)&&(D=++_.frame,g=L-_.time*1e3,_.time=L=L/1e3,c+=R+(R>=o?4:o-R),C=1),w||(d=h(M)),C)for(y=0;y<u.length;y++)u[y](L,g,D,x)};return _={time:0,frame:0,tick:function(){E(!0)},deltaRatio:function(x){return g/(1e3/(x||60))},wake:function(){Mv&&(!xh&&Rp()&&(or=xh=window,Pp=or.document||{},Ei.gsap=ci,(or.gsapVersions||(or.gsapVersions=[])).push(ci.version),Ev(Tu||or.GreenSockGlobals||!or.gsap&&or||{}),Vv.forEach(Gv)),p=typeof requestAnimationFrame<"u"&&requestAnimationFrame,d&&_.sleep(),h=p||function(x){return setTimeout(x,c-_.time*1e3+1|0)},Cl=1,E(2))},sleep:function(){(p?cancelAnimationFrame:clearTimeout)(d),Cl=0,h=bl},lagSmoothing:function(x,S){e=x||1/0,t=Math.min(S||33,e)},fps:function(x){o=1e3/(x||240),c=_.time*1e3+o},add:function(x,S,w){var R=S?function(C,L,D,I){x(C,L,D,I),_.remove(R)}:x;return _.remove(x),u[w?"unshift":"push"](R),po(),R},remove:function(x,S){~(S=u.indexOf(x))&&u.splice(S,1)&&y>=S&&y--},_listeners:u},_})(),po=function(){return!Cl&&_i.wake()},St={},NM=/^[\d.\-M][\d.\-,\s]/,DM=/["']/g,LM=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),s=i[0],o=1,c=i.length,u,d,h;o<c;o++)d=i[o],u=o!==c-1?d.lastIndexOf(","):d.length,h=d.substr(0,u),t[s]=isNaN(h)?h.replace(DM,"").trim():+h,s=d.substr(u+1).trim();return t},IM=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),s=e.indexOf("(",t);return e.substring(t,~s&&s<i?e.indexOf(")",i+1):i)},UM=function(e){var t=(e+"").split("("),i=St[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[LM(t[1])]:IM(e).split(",").map(Cv)):St._CE&&NM.test(e)?St._CE("",e):i},FM=function(e){return function(t){return 1-e(1-t)}},ca=function(e,t){return e&&(ln(e)?e:St[e]||UM(e))||t},pa=function(e,t,i,s){i===void 0&&(i=function(d){return 1-t(1-d)}),s===void 0&&(s=function(d){return d<.5?t(d*2)/2:1-t((1-d)*2)/2});var o={easeIn:t,easeOut:i,easeInOut:s},c;return si(e,function(u){St[u]=Ei[u]=o,St[c=u.toLowerCase()]=i;for(var d in o)St[c+(d==="easeIn"?".in":d==="easeOut"?".out":".inOut")]=St[u+"."+d]=o[d]}),o},jv=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Pd=function a(e,t,i){var s=t>=1?t:1,o=(i||(e?.3:.45))/(t<1?t:1),c=o/vh*(Math.asin(1/s)||0),u=function(p){return p===1?1:s*Math.pow(2,-10*p)*aM((p-c)*o)+1},d=e==="out"?u:e==="in"?function(h){return 1-u(1-h)}:jv(u);return o=vh/o,d.config=function(h,p){return a(e,h,p)},d},Nd=function a(e,t){t===void 0&&(t=1.70158);var i=function(c){return c?--c*c*((t+1)*c+t)+1:0},s=e==="out"?i:e==="in"?function(o){return 1-i(1-o)}:jv(i);return s.config=function(o){return a(e,o)},s};si("Linear,Quad,Cubic,Quart,Quint,Strong",function(a,e){var t=e<5?e+1:e;pa(a+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});St.Linear.easeNone=St.none=St.Linear.easeIn;pa("Elastic",Pd("in"),Pd("out"),Pd());(function(a,e){var t=1/e,i=2*t,s=2.5*t,o=function(u){return u<t?a*u*u:u<i?a*Math.pow(u-1.5/e,2)+.75:u<s?a*(u-=2.25/e)*u+.9375:a*Math.pow(u-2.625/e,2)+.984375};pa("Bounce",function(c){return 1-o(1-c)},o)})(7.5625,2.75);pa("Expo",function(a){return Math.pow(2,10*(a-1))*a+a*a*a*a*a*a*(1-a)});pa("Circ",function(a){return-(vv(1-a*a)-1)});pa("Sine",function(a){return a===1?1:-sM(a*iM)+1});pa("Back",Nd("in"),Nd("out"),Nd());St.SteppedEase=St.steps=Ei.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,s=e+(t?0:1),o=t?1:0,c=1-Ot;return function(u){return((s*Ol(0,c,u)|0)+o)*i}}};Tl.ease=St["quad.out"];si("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(a){return Lp+=a+","+a+"Params,"});var qv=function(e,t){this.id=rM++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:bv,this.set=t?t.getSetter:Bp},Rl=(function(){function a(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,ho(this,+t.duration,1,1),this.data=t.data,Zt&&(this._ctx=Zt,Zt.data.push(this)),Cl||_i.wake()}var e=a.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,ho(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,s){if(po(),!arguments.length)return this._tTime;var o=this._dp;if(o&&o.smoothChildTiming&&this._ts){for(Bu(this,i),!o._dp||o.parent||Nv(o,this);o&&o.parent;)o.parent._time!==o._start+(o._ts>=0?o._tTime/o._ts:(o.totalDuration()-o._tTime)/-o._ts)&&o.totalTime(o._tTime,!0),o=o.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&cr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!s||this._initted&&Math.abs(this._zTime)===Ot||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Av(this,i,s)),this},e.time=function(i,s){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+q_(this))%(this._dur+this._rDelay)||(i?this._dur:0),s):this._time},e.totalProgress=function(i,s){return arguments.length?this.totalTime(this.totalDuration()*i,s):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,s){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+q_(this),s):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,s){var o=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*o,s):this._repeat?fo(this._tTime,o)+1:1},e.timeScale=function(i,s){if(!arguments.length)return this._rts===-Ot?0:this._rts;if(this._rts===i)return this;var o=this.parent&&this._ts?Au(this.parent._time,this):this._tTime;return this._rts=+i||0,this._ts=this._ps||i===-Ot?0:this._rts,this.totalTime(Ol(-Math.abs(this._delay),this.totalDuration(),o),s!==!1),ku(this),gM(this)},e.paused=function(i){return arguments.length?(this._ps!==i&&(this._ps=i,i?(this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0):(po(),this._ts=this._rts,this.totalTime(this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,this.progress()===1&&Math.abs(this._zTime)!==Ot&&(this._tTime-=Ot)))),this):this._ps},e.startTime=function(i){if(arguments.length){this._start=nn(i);var s=this.parent||this._dp;return s&&(s._sort||!this.parent)&&cr(s,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(ri(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var s=this.parent||this._dp;return s?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Au(s.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=dM);var s=Nn;return Nn=i,Up(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Nn=s,this},e.globalTime=function(i){for(var s=this,o=arguments.length?i:s.rawTime();s;)o=s._start+o/(Math.abs(s._ts)||1),s=s._dp;return!this.parent&&this._sat?this._sat.globalTime(i):o},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Y_(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var s=this._time;return this._rDelay=i,Y_(this),s?this.time(s):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,s){return this.totalTime(Ii(this,i),ri(s))},e.restart=function(i,s){return this.play().totalTime(i?-this._delay:0,ri(s)),this._dur||(this._zTime=-Ot),this},e.play=function(i,s){return i!=null&&this.seek(i,s),this.reversed(!1).paused(!1)},e.reverse=function(i,s){return i!=null&&this.seek(i||this.totalDuration(),s),this.reversed(!0).paused(!1)},e.pause=function(i,s){return i!=null&&this.seek(i,s),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Ot:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ot,this},e.isActive=function(){var i=this.parent||this._dp,s=this._start,o;return!!(!i||this._ts&&this._initted&&i.isActive()&&(o=i.rawTime(!0))>=s&&o<this.endTime(!0)-Ot)},e.eventCallback=function(i,s,o){var c=this.vars;return arguments.length>1?(s?(c[i]=s,o&&(c[i+"Params"]=o),i==="onUpdate"&&(this._onUpdate=s)):delete c[i],this):c[i]},e.then=function(i){var s=this,o=s._prom;return new Promise(function(c){var u=ln(i)?i:Rv,d=function(){var p=s.then;s.then=null,o&&o(),ln(u)&&(u=u(s))&&(u.then||u===s)&&(s.then=p),c(u),s.then=p};s._initted&&s.totalProgress()===1&&s._ts>=0||!s._tTime&&s._ts<0?d():s._prom=d})},e.kill=function(){_l(this)},a})();Ti(Rl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ot,_prom:0,_ps:!1,_rts:1});var ii=(function(a){_v(e,a);function e(i,s){var o;return i===void 0&&(i={}),o=a.call(this,i)||this,o.labels={},o.smoothChildTiming=!!i.smoothChildTiming,o.autoRemoveChildren=!!i.autoRemoveChildren,o._sort=ri(i.sortChildren),rn&&cr(i.parent||rn,Fr(o),s),i.reversed&&o.reverse(),i.paused&&o.paused(!0),i.scrollTrigger&&Dv(Fr(o),i.scrollTrigger),o}var t=e.prototype;return t.to=function(s,o,c){return Ml(0,arguments,this),this},t.from=function(s,o,c){return Ml(1,arguments,this),this},t.fromTo=function(s,o,c,u){return Ml(2,arguments,this),this},t.set=function(s,o,c){return o.duration=0,o.parent=this,Sl(o).repeatDelay||(o.repeat=0),o.immediateRender=!!o.immediateRender,new gn(s,o,Ii(this,c),1),this},t.call=function(s,o,c){return cr(this,gn.delayedCall(0,s,o),c)},t.staggerTo=function(s,o,c,u,d,h,p){return c.duration=o,c.stagger=c.stagger||u,c.onComplete=h,c.onCompleteParams=p,c.parent=this,new gn(s,c,Ii(this,d)),this},t.staggerFrom=function(s,o,c,u,d,h,p){return c.runBackwards=1,Sl(c).immediateRender=ri(c.immediateRender),this.staggerTo(s,o,c,u,d,h,p)},t.staggerFromTo=function(s,o,c,u,d,h,p,_){return u.startAt=c,Sl(u).immediateRender=ri(u.immediateRender),this.staggerTo(s,o,u,d,h,p,_)},t.render=function(s,o,c){var u=this._time,d=this._dirty?this.totalDuration():this._tDur,h=this._dur,p=s<=0?0:nn(s),_=this._zTime<0!=s<0&&(this._initted||!h),g,y,E,M,x,S,w,R,C,L,D,I;if(this!==rn&&p>d&&s>=0&&(p=d),p!==this._tTime||c||_){if(u!==this._time&&h&&(p+=this._time-u,s+=this._time-u),g=p,C=this._start,R=this._ts,S=!R,_&&(h||(u=this._zTime),(s||!o)&&(this._zTime=s)),this._repeat){if(D=this._yoyo,x=h+this._rDelay,this._repeat<-1&&s<0)return this.totalTime(x*100+s,o,c);if(g=nn(p%x),p===d?(M=this._repeat,g=h):(L=nn(p/x),M=~~L,M&&M===L&&(g=h,M--),g>h&&(g=h)),L=fo(this._tTime,x),!u&&this._tTime&&L!==M&&this._tTime-L*x-this._dur<=0&&(L=M),D&&M&1&&(g=h-g,I=1),M!==L&&!this._lock){var T=D&&L&1,P=T===(D&&M&1);if(M<L&&(T=!T),u=T?0:p%h?h:p,this._lock=1,this.render(u||(I?0:nn(M*x)),o,!h)._lock=0,this._tTime=p,!o&&this.parent&&xi(this,"onRepeat"),this.vars.repeatRefresh&&!I&&(this.invalidate()._lock=1,L=M),u&&u!==this._time||S!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(h=this._dur,d=this._tDur,P&&(this._lock=2,u=T?h:-1e-4,this.render(u,!0),this.vars.repeatRefresh&&!I&&this.invalidate()),this._lock=0,!this._ts&&!S)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(w=yM(this,nn(u),nn(g)),w&&(p-=g-(g=w._start))),this._tTime=p,this._time=g,this._act=!!R,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=s,u=0),!u&&p&&h&&!o&&!L&&(xi(this,"onStart"),this._tTime!==p))return this;if(g>=u&&s>=0)for(y=this._first;y;){if(E=y._next,(y._act||g>=y._start)&&y._ts&&w!==y){if(y.parent!==this)return this.render(s,o,c);if(y.render(y._ts>0?(g-y._start)*y._ts:(y._dirty?y.totalDuration():y._tDur)+(g-y._start)*y._ts,o,c),g!==this._time||!this._ts&&!S){w=0,E&&(p+=this._zTime=-Ot);break}}y=E}else{y=this._last;for(var k=s<0?s:g;y;){if(E=y._prev,(y._act||k<=y._end)&&y._ts&&w!==y){if(y.parent!==this)return this.render(s,o,c);if(y.render(y._ts>0?(k-y._start)*y._ts:(y._dirty?y.totalDuration():y._tDur)+(k-y._start)*y._ts,o,c||Nn&&Up(y)),g!==this._time||!this._ts&&!S){w=0,E&&(p+=this._zTime=k?-Ot:Ot);break}}y=E}}if(w&&!o&&(this.pause(),w.render(g>=u?0:-Ot)._zTime=g>=u?1:-1,this._ts))return this._start=C,ku(this),this.render(s,o,c);this._onUpdate&&!o&&xi(this,"onUpdate",!0),(p===d&&this._tTime>=this.totalDuration()||!p&&u)&&(C===this._start||Math.abs(R)!==Math.abs(this._ts))&&(this._lock||((s||!h)&&(p===d&&this._ts>0||!p&&this._ts<0)&&Ts(this,1),!o&&!(s<0&&!u)&&(p||u||!d)&&(xi(this,p===d&&s>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(p<d&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(s,o){var c=this;if(Gr(o)||(o=Ii(this,o,s)),!(s instanceof Rl)){if(Hn(s))return s.forEach(function(u){return c.add(u,o)}),this;if(wn(s))return this.addLabel(s,o);if(ln(s))s=gn.delayedCall(0,s);else return this}return this!==s?cr(this,s,o):this},t.getChildren=function(s,o,c,u){s===void 0&&(s=!0),o===void 0&&(o=!0),c===void 0&&(c=!0),u===void 0&&(u=-Oi);for(var d=[],h=this._first;h;)h._start>=u&&(h instanceof gn?o&&d.push(h):(c&&d.push(h),s&&d.push.apply(d,h.getChildren(!0,o,c)))),h=h._next;return d},t.getById=function(s){for(var o=this.getChildren(1,1,1),c=o.length;c--;)if(o[c].vars.id===s)return o[c]},t.remove=function(s){return wn(s)?this.removeLabel(s):ln(s)?this.killTweensOf(s):(s.parent===this&&Ou(this,s),s===this._recent&&(this._recent=this._last),la(this))},t.totalTime=function(s,o){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=nn(_i.time-(this._ts>0?s/this._ts:(this.totalDuration()-s)/-this._ts))),a.prototype.totalTime.call(this,s,o),this._forcing=0,this):this._tTime},t.addLabel=function(s,o){return this.labels[s]=Ii(this,o),this},t.removeLabel=function(s){return delete this.labels[s],this},t.addPause=function(s,o,c){var u=gn.delayedCall(0,o||bl,c);return u.data="isPause",this._hasPause=1,cr(this,u,Ii(this,s))},t.removePause=function(s){var o=this._first;for(s=Ii(this,s);o;)o._start===s&&o.data==="isPause"&&Ts(o),o=o._next},t.killTweensOf=function(s,o,c){for(var u=this.getTweensOf(s,c),d=u.length;d--;)vs!==u[d]&&u[d].kill(s,o);return this},t.getTweensOf=function(s,o){for(var c=[],u=ki(s),d=this._first,h=Gr(o),p;d;)d instanceof gn?hM(d._targets,u)&&(h?(!vs||d._initted&&d._ts)&&d.globalTime(0)<=o&&d.globalTime(d.totalDuration())>o:!o||d.isActive())&&c.push(d):(p=d.getTweensOf(u,o)).length&&c.push.apply(c,p),d=d._next;return c},t.tweenTo=function(s,o){o=o||{};var c=this,u=Ii(c,s),d=o,h=d.startAt,p=d.onStart,_=d.onStartParams,g=d.immediateRender,y,E=gn.to(c,Ti({ease:o.ease||"none",lazy:!1,immediateRender:!1,time:u,overwrite:"auto",duration:o.duration||Math.abs((u-(h&&"time"in h?h.time:c._time))/c.timeScale())||Ot,onStart:function(){if(c.pause(),!y){var x=o.duration||Math.abs((u-(h&&"time"in h?h.time:c._time))/c.timeScale());E._dur!==x&&ho(E,x,0,1).render(E._time,!0,!0),y=1}p&&p.apply(E,_||[])}},o));return g?E.render(0):E},t.tweenFromTo=function(s,o,c){return this.tweenTo(o,Ti({startAt:{time:Ii(this,s)}},c))},t.recent=function(){return this._recent},t.nextLabel=function(s){return s===void 0&&(s=this._time),$_(this,Ii(this,s))},t.previousLabel=function(s){return s===void 0&&(s=this._time),$_(this,Ii(this,s),1)},t.currentLabel=function(s){return arguments.length?this.seek(s,!0):this.previousLabel(this._time+Ot)},t.shiftChildren=function(s,o,c){c===void 0&&(c=0);var u=this._first,d=this.labels,h;for(s=nn(s);u;)u._start>=c&&(u._start+=s,u._end+=s),u=u._next;if(o)for(h in d)d[h]>=c&&(d[h]+=s);return la(this)},t.invalidate=function(s){var o=this._first;for(this._lock=0;o;)o.invalidate(s),o=o._next;return a.prototype.invalidate.call(this,s)},t.clear=function(s){s===void 0&&(s=!0);for(var o=this._first,c;o;)c=o._next,this.remove(o),o=c;return this._dp&&(this._time=this._tTime=this._pTime=0),s&&(this.labels={}),la(this)},t.totalDuration=function(s){var o=0,c=this,u=c._last,d=Oi,h,p,_;if(arguments.length)return c.timeScale((c._repeat<0?c.duration():c.totalDuration())/(c.reversed()?-s:s));if(c._dirty){for(_=c.parent;u;)h=u._prev,u._dirty&&u.totalDuration(),p=u._start,p>d&&c._sort&&u._ts&&!c._lock?(c._lock=1,cr(c,u,p-u._delay,1)._lock=0):d=p,p<0&&u._ts&&(o-=p,(!_&&!c._dp||_&&_.smoothChildTiming)&&(c._start+=nn(p/c._ts),c._time-=p,c._tTime-=p),c.shiftChildren(-p,!1,-1/0),d=0),u._end>o&&u._ts&&(o=u._end),u=h;ho(c,c===rn&&c._time>o?c._time:o,1,1),c._dirty=0}return c._tDur},e.updateRoot=function(s){if(rn._ts&&(Av(rn,Au(s,rn)),wv=_i.frame),_i.frame>=X_){X_+=Mi.autoSleep||120;var o=rn._first;if((!o||!o._ts)&&Mi.autoSleep&&_i._listeners.length<2){for(;o&&!o._ts;)o=o._next;o||_i.sleep()}}},e})(Rl);Ti(ii.prototype,{_lock:0,_hasPause:0,_forcing:0});var OM=function(e,t,i,s,o,c,u){var d=new ai(this._pt,e,t,0,1,Qv,null,o),h=0,p=0,_,g,y,E,M,x,S,w;for(d.b=i,d.e=s,i+="",s+="",(S=~s.indexOf("random("))&&(s=Al(s)),c&&(w=[i,s],c(w,e,t),i=w[0],s=w[1]),g=i.match(Ad)||[];_=Ad.exec(s);)E=_[0],M=s.substring(h,_.index),y?y=(y+1)%5:M.substr(-5)==="rgba("&&(y=1),E!==g[p++]&&(x=parseFloat(g[p-1])||0,d._pt={_next:d._pt,p:M||p===1?M:",",s:x,c:E.charAt(1)==="="?so(x,E)-x:parseFloat(E)-x,m:y&&y<4?Math.round:0},h=Ad.lastIndex);return d.c=h<s.length?s.substring(h,s.length):"",d.fp=u,(Sv.test(s)||S)&&(d.e=0),this._pt=d,d},Fp=function(e,t,i,s,o,c,u,d,h,p){ln(s)&&(s=s(o||0,e,c));var _=e[t],g=i!=="get"?i:ln(_)?h?e[t.indexOf("set")||!ln(e["get"+t.substr(3)])?t:"get"+t.substr(3)](h):e[t]():_,y=ln(_)?h?GM:Zv:kp,E;if(wn(s)&&(~s.indexOf("random(")&&(s=Al(s)),s.charAt(1)==="="&&(E=so(g,s)+(Vn(g)||0),(E||E===0)&&(s=E))),!p||g!==s||bh)return!isNaN(g*s)&&s!==""?(E=new ai(this._pt,e,t,+g||0,s-(g||0),typeof _=="boolean"?WM:Jv,0,y),h&&(E.fp=h),u&&E.modifier(u,this,e),this._pt=E):(!_&&!(t in e)&&Np(t,s),OM.call(this,e,t,g,s,y,d||Mi.stringFilter,h))},kM=function(e,t,i,s,o){if(ln(e)&&(e=El(e,o,t,i,s)),!gr(e)||e.style&&e.nodeType||Hn(e)||xv(e))return wn(e)?El(e,o,t,i,s):e;var c={},u;for(u in e)c[u]=El(e[u],o,t,i,s);return c},Yv=function(e,t,i,s,o,c){var u,d,h,p;if(gi[e]&&(u=new gi[e]).init(o,u.rawVars?t[e]:kM(t[e],s,o,c,i),i,s,c)!==!1&&(i._pt=d=new ai(i._pt,o,e,0,1,u.render,u,0,u.priority),i!==ro))for(h=i._ptLookup[i._targets.indexOf(o)],p=u._props.length;p--;)h[u._props[p]]=d;return u},vs,bh,Op=function a(e,t,i){var s=e.vars,o=s.ease,c=s.startAt,u=s.immediateRender,d=s.lazy,h=s.onUpdate,p=s.runBackwards,_=s.yoyoEase,g=s.keyframes,y=s.autoRevert,E=e._dur,M=e._startAt,x=e._targets,S=e.parent,w=S&&S.data==="nested"?S.vars.targets:x,R=e._overwrite==="auto"&&!Ap,C=e.timeline,L=s.easeReverse||_,D,I,T,P,k,F,z,$,Q,V,J,j,K;if(C&&(!g||!o)&&(o="none"),e._ease=ca(o,Tl.ease),e._rEase=L&&(ca(L)||e._ease),e._from=!C&&!!s.runBackwards,e._from&&(e.ratio=1),!C||g&&!s.stagger){if($=x[0]?oa(x[0]).harness:0,j=$&&s[$.prop],D=bu(s,Dp),M&&(M._zTime<0&&M.progress(1),t<0&&p&&u&&!y?M.render(-1,!0):M.revert(p&&E?mu:fM),M._lazy=0),c){if(Ts(e._startAt=gn.set(x,Ti({data:"isStart",overwrite:!1,parent:S,immediateRender:!0,lazy:!M&&ri(d),startAt:null,delay:0,onUpdate:h&&function(){return xi(e,"onUpdate")},stagger:0},c))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Nn||!u&&!y)&&e._startAt.revert(mu),u&&E&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(p&&E&&!M){if(t&&(u=!1),T=Ti({overwrite:!1,data:"isFromStart",lazy:u&&!M&&ri(d),immediateRender:u,stagger:0,parent:S},D),j&&(T[$.prop]=j),Ts(e._startAt=gn.set(x,T)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Nn?e._startAt.revert(mu):e._startAt.render(-1,!0)),e._zTime=t,!u)a(e._startAt,Ot,Ot);else if(!t)return}for(e._pt=e._ptCache=0,d=E&&ri(d)||d&&!E,I=0;I<x.length;I++){if(k=x[I],z=k._gsap||Ip(x)[I]._gsap,e._ptLookup[I]=V={},yh[z.id]&&Ms.length&&wu(),J=w===x?I:w.indexOf(k),$&&(Q=new $).init(k,j||D,e,J,w)!==!1&&(e._pt=P=new ai(e._pt,k,Q.name,0,1,Q.render,Q,0,Q.priority),Q._props.forEach(function(X){V[X]=P}),Q.priority&&(F=1)),!$||j)for(T in D)gi[T]&&(Q=Yv(T,D,e,J,k,w))?Q.priority&&(F=1):V[T]=P=Fp.call(e,k,T,"get",D[T],J,w,0,s.stringFilter);e._op&&e._op[I]&&e.kill(k,e._op[I]),R&&e._pt&&(vs=e,rn.killTweensOf(k,V,e.globalTime(t)),K=!e.parent,vs=0),e._pt&&d&&(yh[z.id]=1)}F&&ex(e),e._onInit&&e._onInit(e)}e._onUpdate=h,e._initted=(!e._op||e._pt)&&!K,g&&t<=0&&C.render(Oi,!0,!0)},BM=function(e,t,i,s,o,c,u,d){var h=(e._pt&&e._ptCache||(e._ptCache={}))[t],p,_,g,y;if(!h)for(h=e._ptCache[t]=[],g=e._ptLookup,y=e._targets.length;y--;){if(p=g[y][t],p&&p.d&&p.d._pt)for(p=p.d._pt;p&&p.p!==t&&p.fp!==t;)p=p._next;if(!p)return bh=1,e.vars[t]="+=0",Op(e,u),bh=0,d?wl(t+" not eligible for reset. Try splitting into individual properties"):1;h.push(p)}for(y=h.length;y--;)_=h[y],p=_._pt||_,p.s=(s||s===0)&&!o?s:p.s+(s||0)+c*p.c,p.c=i-p.s,_.e&&(_.e=un(i)+Vn(_.e)),_.b&&(_.b=p.s+Vn(_.b))},zM=function(e,t){var i=e[0]?oa(e[0]).harness:0,s=i&&i.aliases,o,c,u,d;if(!s)return t;o=uo({},t);for(c in s)if(c in o)for(d=s[c].split(","),u=d.length;u--;)o[d[u]]=o[c];return o},VM=function(e,t,i,s){var o=t.ease||s||"power1.inOut",c,u;if(Hn(t))u=i[e]||(i[e]=[]),t.forEach(function(d,h){return u.push({t:h/(t.length-1)*100,v:d,e:o})});else for(c in t)u=i[c]||(i[c]=[]),c==="ease"||u.push({t:parseFloat(e),v:t[c],e:o})},El=function(e,t,i,s,o){return ln(e)?e.call(t,i,s,o):wn(e)&&~e.indexOf("random(")?Al(e):e},$v=Lp+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Kv={};si($v+",id,stagger,delay,duration,paused,scrollTrigger",function(a){return Kv[a]=1});var gn=(function(a){_v(e,a);function e(i,s,o,c){var u;typeof s=="number"&&(o.duration=s,s=o,o=null),u=a.call(this,c?s:Sl(s))||this;var d=u.vars,h=d.duration,p=d.delay,_=d.immediateRender,g=d.stagger,y=d.overwrite,E=d.keyframes,M=d.defaults,x=d.scrollTrigger,S=s.parent||rn,w=(Hn(i)||xv(i)?Gr(i[0]):"length"in s)?[i]:ki(i),R,C,L,D,I,T,P,k;if(u._targets=w.length?Ip(w):wl("GSAP target "+i+" not found. https://gsap.com",!Mi.nullTargetWarn)||[],u._ptLookup=[],u._overwrite=y,E||g||Xc(h)||Xc(p)){s=u.vars;var F=s.easeReverse||s.yoyoEase;if(R=u.timeline=new ii({data:"nested",defaults:M||{},targets:S&&S.data==="nested"?S.vars.targets:w}),R.kill(),R.parent=R._dp=Fr(u),R._start=0,g||Xc(h)||Xc(p)){if(D=w.length,P=g&&Fv(g),gr(g))for(I in g)~$v.indexOf(I)&&(k||(k={}),k[I]=g[I]);for(C=0;C<D;C++)L=bu(s,Kv),L.stagger=0,F&&(L.easeReverse=F),k&&uo(L,k),T=w[C],L.duration=+El(h,Fr(u),C,T,w),L.delay=(+El(p,Fr(u),C,T,w)||0)-u._delay,!g&&D===1&&L.delay&&(u._delay=p=L.delay,u._start+=p,L.delay=0),R.to(T,L,P?P(C,T,w):0),R._ease=St.none;R.duration()?h=p=0:u.timeline=0}else if(E){Sl(Ti(R.vars.defaults,{ease:"none"})),R._ease=ca(E.ease||s.ease||"none");var z=0,$,Q,V;if(Hn(E))E.forEach(function(J){return R.to(w,J,">")}),R.duration();else{L={};for(I in E)I==="ease"||I==="easeEach"||VM(I,E[I],L,E.easeEach);for(I in L)for($=L[I].sort(function(J,j){return J.t-j.t}),z=0,C=0;C<$.length;C++)Q=$[C],V={ease:Q.e,duration:(Q.t-(C?$[C-1].t:0))/100*h},V[I]=Q.v,R.to(w,V,z),z+=V.duration;R.duration()<h&&R.to({},{duration:h-R.duration()})}}h||u.duration(h=R.duration())}else u.timeline=0;return y===!0&&!Ap&&(vs=Fr(u),rn.killTweensOf(w),vs=0),cr(S,Fr(u),o),s.reversed&&u.reverse(),s.paused&&u.paused(!0),(_||!h&&!E&&u._start===nn(S._time)&&ri(_)&&_M(Fr(u))&&S.data!=="nested")&&(u._tTime=-Ot,u.render(Math.max(0,-p)||0)),x&&Dv(Fr(u),x),u}var t=e.prototype;return t.render=function(s,o,c){var u=this._time,d=this._tDur,h=this._dur,p=s<0,_=s>d-Ot&&!p?d:s<Ot?0:s,g,y,E,M,x,S,w,R;if(!h)xM(this,s,o,c);else if(_!==this._tTime||!s||c||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==p||this._lazy){if(g=_,R=this.timeline,this._repeat){if(M=h+this._rDelay,this._repeat<-1&&p)return this.totalTime(M*100+s,o,c);if(g=nn(_%M),_===d?(E=this._repeat,g=h):(x=nn(_/M),E=~~x,E&&E===x?(g=h,E--):g>h&&(g=h)),S=this._yoyo&&E&1,S&&(g=h-g),x=fo(this._tTime,M),g===u&&!c&&this._initted&&E===x)return this._tTime=_,this;E!==x&&this.vars.repeatRefresh&&!S&&!this._lock&&g!==M&&this._initted&&(this._lock=c=1,this.render(nn(M*E),!0).invalidate()._lock=0)}if(!this._initted){if(Lv(this,p?s:g,c,o,_))return this._tTime=0,this;if(u!==this._time&&!(c&&this.vars.repeatRefresh&&E!==x))return this;if(h!==this._dur)return this.render(s,o,c)}if(this._rEase){var C=g<u;if(C!==this._inv){var L=C?u:h-u;this._inv=C,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=u,this._invRecip=L?(C?-1:1)/L:0,this._invScale=C?-this.ratio:1-this.ratio,this._invEase=C?this._rEase:this._ease}this.ratio=w=this._invRatio+this._invScale*this._invEase((g-this._invTime)*this._invRecip)}else this.ratio=w=this._ease(g/h);if(this._from&&(this.ratio=w=1-w),this._tTime=_,this._time=g,!this._act&&this._ts&&(this._act=1,this._lazy=0),!u&&_&&!o&&!x&&(xi(this,"onStart"),this._tTime!==_))return this;for(y=this._pt;y;)y.r(w,y.d),y=y._next;R&&R.render(s<0?s:R._dur*R._ease(g/this._dur),o,c)||this._startAt&&(this._zTime=s),this._onUpdate&&!o&&(p&&Sh(this,s,o,c),xi(this,"onUpdate")),this._repeat&&E!==x&&this.vars.onRepeat&&!o&&this.parent&&xi(this,"onRepeat"),(_===this._tDur||!_)&&this._tTime===_&&(p&&!this._onUpdate&&Sh(this,s,!0,!0),(s||!h)&&(_===this._tDur&&this._ts>0||!_&&this._ts<0)&&Ts(this,1),!o&&!(p&&!u)&&(_||u||S)&&(xi(this,_===d?"onComplete":"onReverseComplete",!0),this._prom&&!(_<d&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(s){return(!s||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(s),a.prototype.invalidate.call(this,s)},t.resetTo=function(s,o,c,u,d){Cl||_i.wake(),this._ts||this.play();var h=Math.min(this._dur,(this._dp._time-this._start)*this._ts),p;return this._initted||Op(this,h),p=this._ease(h/this._dur),BM(this,s,o,c,u,p,h,d)?this.resetTo(s,o,c,u,1):(Bu(this,0),this.parent||Pv(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(s,o){if(o===void 0&&(o="all"),!s&&(!o||o==="all"))return this._lazy=this._pt=0,this.parent?_l(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Nn),this;if(this.timeline){var c=this.timeline.totalDuration();return this.timeline.killTweensOf(s,o,vs&&vs.vars.overwrite!==!0)._first||_l(this),this.parent&&c!==this.timeline.totalDuration()&&ho(this,this._dur*this.timeline._tDur/c,0,1),this}var u=this._targets,d=s?ki(s):u,h=this._ptLookup,p=this._pt,_,g,y,E,M,x,S;if((!o||o==="all")&&mM(u,d))return o==="all"&&(this._pt=0),_l(this);for(_=this._op=this._op||[],o!=="all"&&(wn(o)&&(M={},si(o,function(w){return M[w]=1}),o=M),o=zM(u,o)),S=u.length;S--;)if(~d.indexOf(u[S])){g=h[S],o==="all"?(_[S]=o,E=g,y={}):(y=_[S]=_[S]||{},E=o);for(M in E)x=g&&g[M],x&&((!("kill"in x.d)||x.d.kill(M)===!0)&&Ou(this,x,"_pt"),delete g[M]),y!=="all"&&(y[M]=1)}return this._initted&&!this._pt&&p&&_l(this),this},e.to=function(s,o){return new e(s,o,arguments[2])},e.from=function(s,o){return Ml(1,arguments)},e.delayedCall=function(s,o,c,u){return new e(o,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:s,onComplete:o,onReverseComplete:o,onCompleteParams:c,onReverseCompleteParams:c,callbackScope:u})},e.fromTo=function(s,o,c){return Ml(2,arguments)},e.set=function(s,o){return o.duration=0,o.repeatDelay||(o.repeat=0),new e(s,o)},e.killTweensOf=function(s,o,c){return rn.killTweensOf(s,o,c)},e})(Rl);Ti(gn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});si("staggerTo,staggerFrom,staggerFromTo",function(a){gn[a]=function(){var e=new ii,t=Eh.call(arguments,0);return t.splice(a==="staggerFromTo"?5:4,0,0),e[a].apply(e,t)}});var kp=function(e,t,i){return e[t]=i},Zv=function(e,t,i){return e[t](i)},GM=function(e,t,i,s){return e[t](s.fp,i)},HM=function(e,t,i){return e.setAttribute(t,i)},Bp=function(e,t){return ln(e[t])?Zv:Cp(e[t])&&e.setAttribute?HM:kp},Jv=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},WM=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Qv=function(e,t){var i=t._pt,s="";if(!e&&t.b)s=t.b;else if(e===1&&t.e)s=t.e;else{for(;i;)s=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+s,i=i._next;s+=t.c}t.set(t.t,t.p,s,t)},zp=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},XM=function(e,t,i,s){for(var o=this._pt,c;o;)c=o._next,o.p===s&&o.modifier(e,t,i),o=c},jM=function(e){for(var t=this._pt,i,s;t;)s=t._next,t.p===e&&!t.op||t.op===e?Ou(this,t,"_pt"):t.dep||(i=1),t=s;return!i},qM=function(e,t,i,s){s.mSet(e,t,s.m.call(s.tween,i,s.mt),s)},ex=function(e){for(var t=e._pt,i,s,o,c;t;){for(i=t._next,s=o;s&&s.pr>t.pr;)s=s._next;(t._prev=s?s._prev:c)?t._prev._next=t:o=t,(t._next=s)?s._prev=t:c=t,t=i}e._pt=o},ai=(function(){function a(t,i,s,o,c,u,d,h,p){this.t=i,this.s=o,this.c=c,this.p=s,this.r=u||Jv,this.d=d||this,this.set=h||kp,this.pr=p||0,this._next=t,t&&(t._prev=this)}var e=a.prototype;return e.modifier=function(i,s,o){this.mSet=this.mSet||this.set,this.set=qM,this.m=i,this.mt=o,this.tween=s},a})();si(Lp+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(a){return Dp[a]=1});Ei.TweenMax=Ei.TweenLite=gn;Ei.TimelineLite=Ei.TimelineMax=ii;rn=new ii({sortChildren:!1,defaults:Tl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Mi.stringFilter=Xv;var ua=[],_u={},YM=[],Z_=0,$M=0,Dd=function(e){return(_u[e]||YM).map(function(t){return t()})},Ah=function(){var e=Date.now(),t=[];e-Z_>2&&(Dd("matchMediaInit"),ua.forEach(function(i){var s=i.queries,o=i.conditions,c,u,d,h;for(u in s)c=or.matchMedia(s[u]).matches,c&&(d=1),c!==o[u]&&(o[u]=c,h=1);h&&(i.revert(),d&&t.push(i))}),Dd("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(s){return i.add(null,s)})}),Z_=e,Dd("matchMedia"))},tx=(function(){function a(t,i){this.selector=i&&Th(i),this.data=[],this._r=[],this.isReverted=!1,this.id=$M++,t&&this.add(t)}var e=a.prototype;return e.add=function(i,s,o){ln(i)&&(o=s,s=i,i=ln);var c=this,u=function(){var h=Zt,p=c.selector,_;return h&&h!==c&&h.data.push(c),o&&(c.selector=Th(o)),Zt=c,_=s.apply(c,arguments),ln(_)&&c._r.push(_),Zt=h,c.selector=p,c.isReverted=!1,_};return c.last=u,i===ln?u(c,function(d){return c.add(null,d)}):i?c[i]=u:u},e.ignore=function(i){var s=Zt;Zt=null,i(this),Zt=s},e.getTweens=function(){var i=[];return this.data.forEach(function(s){return s instanceof a?i.push.apply(i,s.getTweens()):s instanceof gn&&!(s.parent&&s.parent.data==="nested")&&i.push(s)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,s){var o=this;if(i?(function(){for(var u=o.getTweens(),d=o.data.length,h;d--;)h=o.data[d],h.data==="isFlip"&&(h.revert(),h.getChildren(!0,!0,!1).forEach(function(p){return u.splice(u.indexOf(p),1)}));for(u.map(function(p){return{g:p._dur||p._delay||p._sat&&!p._sat.vars.immediateRender?p.globalTime(0):-1/0,t:p}}).sort(function(p,_){return _.g-p.g||-1/0}).forEach(function(p){return p.t.revert(i)}),d=o.data.length;d--;)h=o.data[d],h instanceof ii?h.data!=="nested"&&(h.scrollTrigger&&h.scrollTrigger.revert(),h.kill()):!(h instanceof gn)&&h.revert&&h.revert(i);o._r.forEach(function(p){return p(i,o)}),o.isReverted=!0})():this.data.forEach(function(u){return u.kill&&u.kill()}),this.clear(),s)for(var c=ua.length;c--;)ua[c].id===this.id&&ua.splice(c,1)},e.revert=function(i){this.kill(i||{})},a})(),KM=(function(){function a(t){this.contexts=[],this.scope=t,Zt&&Zt.data.push(this)}var e=a.prototype;return e.add=function(i,s,o){gr(i)||(i={matches:i});var c=new tx(0,o||this.scope),u=c.conditions={},d,h,p;Zt&&!c.selector&&(c.selector=Zt.selector),this.contexts.push(c),s=c.add("onMatch",s),c.queries=i;for(h in i)h==="all"?p=1:(d=or.matchMedia(i[h]),d&&(ua.indexOf(c)<0&&ua.push(c),(u[h]=d.matches)&&(p=1),d.addListener?d.addListener(Ah):d.addEventListener("change",Ah)));return p&&s(c,function(_){return c.add(null,_)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(s){return s.kill(i,!0)})},a})(),Cu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(s){return Gv(s)})},timeline:function(e){return new ii(e)},getTweensOf:function(e,t){return rn.getTweensOf(e,t)},getProperty:function(e,t,i,s){wn(e)&&(e=ki(e)[0]);var o=oa(e||{}).get,c=i?Rv:Cv;return i==="native"&&(i=""),e&&(t?c((gi[t]&&gi[t].get||o)(e,t,i,s)):function(u,d,h){return c((gi[u]&&gi[u].get||o)(e,u,d,h))})},quickSetter:function(e,t,i){if(e=ki(e),e.length>1){var s=e.map(function(p){return ci.quickSetter(p,t,i)}),o=s.length;return function(p){for(var _=o;_--;)s[_](p)}}e=e[0]||{};var c=gi[t],u=oa(e),d=u.harness&&(u.harness.aliases||{})[t]||t,h=c?function(p){var _=new c;ro._pt=0,_.init(e,i?p+i:p,ro,0,[e]),_.render(1,_),ro._pt&&zp(1,ro)}:u.set(e,d);return c?h:function(p){return h(e,d,i?p+i:p,u,1)}},quickTo:function(e,t,i){var s,o=ci.to(e,Ti((s={},s[t]="+=0.1",s.paused=!0,s.stagger=0,s),i||{})),c=function(d,h,p){return o.resetTo(t,d,h,p)};return c.tween=o,c},isTweening:function(e){return rn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ca(e.ease,Tl.ease)),j_(Tl,e||{})},config:function(e){return j_(Mi,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,s=e.plugins,o=e.defaults,c=e.extendTimeline;(s||"").split(",").forEach(function(u){return u&&!gi[u]&&!Ei[u]&&wl(t+" effect requires "+u+" plugin.")}),Cd[t]=function(u,d,h){return i(ki(u),Ti(d||{},o),h)},c&&(ii.prototype[t]=function(u,d,h){return this.add(Cd[t](u,gr(d)?d:(h=d)&&{},this),h)})},registerEase:function(e,t){St[e]=ca(t)},parseEase:function(e,t){return arguments.length?ca(e,t):St},getById:function(e){return rn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new ii(e),s,o;for(i.smoothChildTiming=ri(e.smoothChildTiming),rn.remove(i),i._dp=0,i._time=i._tTime=rn._time,s=rn._first;s;)o=s._next,(t||!(!s._dur&&s instanceof gn&&s.vars.onComplete===s._targets[0]))&&cr(i,s,s._start-s._delay),s=o;return cr(rn,i,0),i},context:function(e,t){return e?new tx(e,t):Zt},matchMedia:function(e){return new KM(e)},matchMediaRefresh:function(){return ua.forEach(function(e){var t=e.conditions,i,s;for(s in t)t[s]&&(t[s]=!1,i=1);i&&e.revert()})||Ah()},addEventListener:function(e,t){var i=_u[e]||(_u[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=_u[e],s=i&&i.indexOf(t);s>=0&&i.splice(s,1)},utils:{wrap:AM,wrapYoyo:CM,distribute:Fv,random:kv,snap:Ov,normalize:bM,getUnit:Vn,clamp:MM,splitColor:Hv,toArray:ki,selector:Th,mapRange:zv,pipe:TM,unitize:wM,interpolate:RM,shuffle:Uv},install:Ev,effects:Cd,ticker:_i,updateRoot:ii.updateRoot,plugins:gi,globalTimeline:rn,core:{PropTween:ai,globals:Tv,Tween:gn,Timeline:ii,Animation:Rl,getCache:oa,_removeLinkedListItem:Ou,reverting:function(){return Nn},context:function(e){return e&&Zt&&(Zt.data.push(e),e._ctx=Zt),Zt},suppressOverwrites:function(e){return Ap=e}}};si("to,from,fromTo,delayedCall,set,killTweensOf",function(a){return Cu[a]=gn[a]});_i.add(ii.updateRoot);ro=Cu.to({},{duration:0});var ZM=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},JM=function(e,t){var i=e._targets,s,o,c;for(s in t)for(o=i.length;o--;)c=e._ptLookup[o][s],c&&(c=c.d)&&(c._pt&&(c=ZM(c,s)),c&&c.modifier&&c.modifier(t[s],e,i[o],s))},Ld=function(e,t){return{name:e,headless:1,rawVars:1,init:function(s,o,c){c._onInit=function(u){var d,h;if(wn(o)&&(d={},si(o,function(p){return d[p]=1}),o=d),t){d={};for(h in o)d[h]=t(o[h]);o=d}JM(u,o)}}}},ci=Cu.registerPlugin({name:"attr",init:function(e,t,i,s,o){var c,u,d;this.tween=i;for(c in t)d=e.getAttribute(c)||"",u=this.add(e,"setAttribute",(d||0)+"",t[c],s,o,0,0,c),u.op=c,u.b=d,this._props.push(c)},render:function(e,t){for(var i=t._pt;i;)Nn?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Ld("roundProps",wh),Ld("modifiers"),Ld("snap",Ov))||Cu;gn.version=ii.version=ci.version="3.15.0";Mv=1;Rp()&&po();St.Power0;St.Power1;St.Power2;St.Power3;St.Power4;St.Linear;St.Quad;St.Cubic;St.Quart;St.Quint;St.Strong;St.Elastic;St.Back;St.SteppedEase;St.Bounce;St.Sine;St.Expo;St.Circ;/*!
 * CSSPlugin 3.15.0
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var J_,xs,ao,Vp,ia,Q_,Gp,QM=function(){return typeof window<"u"},Hr={},Qs=180/Math.PI,oo=Math.PI/180,Va=Math.atan2,e0=1e8,Hp=/([A-Z])/g,e1=/(left|right|width|margin|padding|x)/i,t1=/[\s,\(]\S/,ur={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Ch=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},n1=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},i1=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},r1=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},s1=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},nx=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},ix=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},a1=function(e,t,i){return e.style[t]=i},o1=function(e,t,i){return e.style.setProperty(t,i)},l1=function(e,t,i){return e._gsap[t]=i},c1=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},u1=function(e,t,i,s,o){var c=e._gsap;c.scaleX=c.scaleY=i,c.renderTransform(o,c)},f1=function(e,t,i,s,o){var c=e._gsap;c[t]=i,c.renderTransform(o,c)},sn="transform",oi=sn+"Origin",d1=function a(e,t){var i=this,s=this.target,o=s.style,c=s._gsap;if(e in Hr&&o){if(this.tfm=this.tfm||{},e!=="transform")e=ur[e]||e,~e.indexOf(",")?e.split(",").forEach(function(u){return i.tfm[u]=Or(s,u)}):this.tfm[e]=c.x?c[e]:Or(s,e),e===oi&&(this.tfm.zOrigin=c.zOrigin);else return ur.transform.split(",").forEach(function(u){return a.call(i,u,t)});if(this.props.indexOf(sn)>=0)return;c.svg&&(this.svgo=s.getAttribute("data-svg-origin"),this.props.push(oi,t,"")),e=sn}(o||t)&&this.props.push(e,t,o[e])},rx=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},h1=function(){var e=this.props,t=this.target,i=t.style,s=t._gsap,o,c;for(o=0;o<e.length;o+=3)e[o+1]?e[o+1]===2?t[e[o]](e[o+2]):t[e[o]]=e[o+2]:e[o+2]?i[e[o]]=e[o+2]:i.removeProperty(e[o].substr(0,2)==="--"?e[o]:e[o].replace(Hp,"-$1").toLowerCase());if(this.tfm){for(c in this.tfm)s[c]=this.tfm[c];s.svg&&(s.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),o=Gp(),(!o||!o.isStart)&&!i[sn]&&(rx(i),s.zOrigin&&i[oi]&&(i[oi]+=" "+s.zOrigin+"px",s.zOrigin=0,s.renderTransform()),s.uncache=1)}},sx=function(e,t){var i={target:e,props:[],revert:h1,save:d1};return e._gsap||ci.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(s){return i.save(s)}),i},ax,Rh=function(e,t){var i=xs.createElementNS?xs.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):xs.createElement(e);return i&&i.style?i:xs.createElement(e)},yi=function a(e,t,i){var s=getComputedStyle(e);return s[t]||s.getPropertyValue(t.replace(Hp,"-$1").toLowerCase())||s.getPropertyValue(t)||!i&&a(e,mo(t)||t,1)||""},t0="O,Moz,ms,Ms,Webkit".split(","),mo=function(e,t,i){var s=t||ia,o=s.style,c=5;if(e in o&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);c--&&!(t0[c]+e in o););return c<0?null:(c===3?"ms":c>=0?t0[c]:"")+e},Ph=function(){QM()&&window.document&&(J_=window,xs=J_.document,ao=xs.documentElement,ia=Rh("div")||{style:{}},Rh("div"),sn=mo(sn),oi=sn+"Origin",ia.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",ax=!!mo("perspective"),Gp=ci.core.reverting,Vp=1)},n0=function(e){var t=e.ownerSVGElement,i=Rh("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),s=e.cloneNode(!0),o;s.style.display="block",i.appendChild(s),ao.appendChild(i);try{o=s.getBBox()}catch{}return i.removeChild(s),ao.removeChild(i),o},i0=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},ox=function(e){var t,i;try{t=e.getBBox()}catch{t=n0(e),i=1}return t&&(t.width||t.height)||i||(t=n0(e)),t&&!t.width&&!t.x&&!t.y?{x:+i0(e,["x","cx","x1"])||0,y:+i0(e,["y","cy","y1"])||0,width:0,height:0}:t},lx=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&ox(e))},ws=function(e,t){if(t){var i=e.style,s;t in Hr&&t!==oi&&(t=sn),i.removeProperty?(s=t.substr(0,2),(s==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(s==="--"?t:t.replace(Hp,"-$1").toLowerCase())):i.removeAttribute(t)}},ys=function(e,t,i,s,o,c){var u=new ai(e._pt,t,i,0,1,c?ix:nx);return e._pt=u,u.b=s,u.e=o,e._props.push(i),u},r0={deg:1,rad:1,turn:1},p1={grid:1,flex:1},bs=function a(e,t,i,s){var o=parseFloat(i)||0,c=(i+"").trim().substr((o+"").length)||"px",u=ia.style,d=e1.test(t),h=e.tagName.toLowerCase()==="svg",p=(h?"client":"offset")+(d?"Width":"Height"),_=100,g=s==="px",y=s==="%",E,M,x,S;if(s===c||!o||r0[s]||r0[c])return o;if(c!=="px"&&!g&&(o=a(e,t,i,"px")),S=e.getCTM&&lx(e),(y||c==="%")&&(Hr[t]||~t.indexOf("adius")))return E=S?e.getBBox()[d?"width":"height"]:e[p],un(y?o/E*_:o/100*E);if(u[d?"width":"height"]=_+(g?c:s),M=s!=="rem"&&~t.indexOf("adius")||s==="em"&&e.appendChild&&!h?e:e.parentNode,S&&(M=(e.ownerSVGElement||{}).parentNode),(!M||M===xs||!M.appendChild)&&(M=xs.body),x=M._gsap,x&&y&&x.width&&d&&x.time===_i.time&&!x.uncache)return un(o/x.width*_);if(y&&(t==="height"||t==="width")){var w=e.style[t];e.style[t]=_+s,E=e[p],w?e.style[t]=w:ws(e,t)}else(y||c==="%")&&!p1[yi(M,"display")]&&(u.position=yi(e,"position")),M===e&&(u.position="static"),M.appendChild(ia),E=ia[p],M.removeChild(ia),u.position="absolute";return d&&y&&(x=oa(M),x.time=_i.time,x.width=M[p]),un(g?E*o/_:E&&o?_/E*o:0)},Or=function(e,t,i,s){var o;return Vp||Ph(),t in ur&&t!=="transform"&&(t=ur[t],~t.indexOf(",")&&(t=t.split(",")[0])),Hr[t]&&t!=="transform"?(o=Nl(e,s),o=t!=="transformOrigin"?o[t]:o.svg?o.origin:Pu(yi(e,oi))+" "+o.zOrigin+"px"):(o=e.style[t],(!o||o==="auto"||s||~(o+"").indexOf("calc("))&&(o=Ru[t]&&Ru[t](e,t,i)||yi(e,t)||bv(e,t)||(t==="opacity"?1:0))),i&&!~(o+"").trim().indexOf(" ")?bs(e,t,o,i)+i:o},m1=function(e,t,i,s){if(!i||i==="none"){var o=mo(t,e,1),c=o&&yi(e,o,1);c&&c!==i?(t=o,i=c):t==="borderColor"&&(i=yi(e,"borderTopColor"))}var u=new ai(this._pt,e.style,t,0,1,Qv),d=0,h=0,p,_,g,y,E,M,x,S,w,R,C,L;if(u.b=i,u.e=s,i+="",s+="",s.substring(0,6)==="var(--"&&(s=yi(e,s.substring(4,s.indexOf(")")))),s==="auto"&&(M=e.style[t],e.style[t]=s,s=yi(e,t)||s,M?e.style[t]=M:ws(e,t)),p=[i,s],Xv(p),i=p[0],s=p[1],g=i.match(io)||[],L=s.match(io)||[],L.length){for(;_=io.exec(s);)x=_[0],w=s.substring(d,_.index),E?E=(E+1)%5:(w.substr(-5)==="rgba("||w.substr(-5)==="hsla(")&&(E=1),x!==(M=g[h++]||"")&&(y=parseFloat(M)||0,C=M.substr((y+"").length),x.charAt(1)==="="&&(x=so(y,x)+C),S=parseFloat(x),R=x.substr((S+"").length),d=io.lastIndex-R.length,R||(R=R||Mi.units[t]||C,d===s.length&&(s+=R,u.e+=R)),C!==R&&(y=bs(e,t,M,R)||0),u._pt={_next:u._pt,p:w||h===1?w:",",s:y,c:S-y,m:E&&E<4||t==="zIndex"?Math.round:0});u.c=d<s.length?s.substring(d,s.length):""}else u.r=t==="display"&&s==="none"?ix:nx;return Sv.test(s)&&(u.e=0),this._pt=u,u},s0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},g1=function(e){var t=e.split(" "),i=t[0],s=t[1]||"50%";return(i==="top"||i==="bottom"||s==="left"||s==="right")&&(e=i,i=s,s=e),t[0]=s0[i]||i,t[1]=s0[s]||s,t.join(" ")},_1=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,s=i.style,o=t.u,c=i._gsap,u,d,h;if(o==="all"||o===!0)s.cssText="",d=1;else for(o=o.split(","),h=o.length;--h>-1;)u=o[h],Hr[u]&&(d=1,u=u==="transformOrigin"?oi:sn),ws(i,u);d&&(ws(i,sn),c&&(c.svg&&i.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Nl(i,1),c.uncache=1,rx(s)))}},Ru={clearProps:function(e,t,i,s,o){if(o.data!=="isFromStart"){var c=e._pt=new ai(e._pt,t,i,0,0,_1);return c.u=s,c.pr=-10,c.tween=o,e._props.push(i),1}}},Pl=[1,0,0,1,0,0],cx={},ux=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},a0=function(e){var t=yi(e,sn);return ux(t)?Pl:t.substr(7).match(yv).map(un)},Wp=function(e,t){var i=e._gsap||oa(e),s=e.style,o=a0(e),c,u,d,h;return i.svg&&e.getAttribute("transform")?(d=e.transform.baseVal.consolidate().matrix,o=[d.a,d.b,d.c,d.d,d.e,d.f],o.join(",")==="1,0,0,1,0,0"?Pl:o):(o===Pl&&!e.offsetParent&&e!==ao&&!i.svg&&(d=s.display,s.display="block",c=e.parentNode,(!c||!e.offsetParent&&!e.getBoundingClientRect().width)&&(h=1,u=e.nextElementSibling,ao.appendChild(e)),o=a0(e),d?s.display=d:ws(e,"display"),h&&(u?c.insertBefore(e,u):c?c.appendChild(e):ao.removeChild(e))),t&&o.length>6?[o[0],o[1],o[4],o[5],o[12],o[13]]:o)},Nh=function(e,t,i,s,o,c){var u=e._gsap,d=o||Wp(e,!0),h=u.xOrigin||0,p=u.yOrigin||0,_=u.xOffset||0,g=u.yOffset||0,y=d[0],E=d[1],M=d[2],x=d[3],S=d[4],w=d[5],R=t.split(" "),C=parseFloat(R[0])||0,L=parseFloat(R[1])||0,D,I,T,P;i?d!==Pl&&(I=y*x-E*M)&&(T=C*(x/I)+L*(-M/I)+(M*w-x*S)/I,P=C*(-E/I)+L*(y/I)-(y*w-E*S)/I,C=T,L=P):(D=ox(e),C=D.x+(~R[0].indexOf("%")?C/100*D.width:C),L=D.y+(~(R[1]||R[0]).indexOf("%")?L/100*D.height:L)),s||s!==!1&&u.smooth?(S=C-h,w=L-p,u.xOffset=_+(S*y+w*M)-S,u.yOffset=g+(S*E+w*x)-w):u.xOffset=u.yOffset=0,u.xOrigin=C,u.yOrigin=L,u.smooth=!!s,u.origin=t,u.originIsAbsolute=!!i,e.style[oi]="0px 0px",c&&(ys(c,u,"xOrigin",h,C),ys(c,u,"yOrigin",p,L),ys(c,u,"xOffset",_,u.xOffset),ys(c,u,"yOffset",g,u.yOffset)),e.setAttribute("data-svg-origin",C+" "+L)},Nl=function(e,t){var i=e._gsap||new qv(e);if("x"in i&&!t&&!i.uncache)return i;var s=e.style,o=i.scaleX<0,c="px",u="deg",d=getComputedStyle(e),h=yi(e,oi)||"0",p,_,g,y,E,M,x,S,w,R,C,L,D,I,T,P,k,F,z,$,Q,V,J,j,K,X,ee,O,ne,Le,Ie,Ne;return p=_=g=M=x=S=w=R=C=0,y=E=1,i.svg=!!(e.getCTM&&lx(e)),d.translate&&((d.translate!=="none"||d.scale!=="none"||d.rotate!=="none")&&(s[sn]=(d.translate!=="none"?"translate3d("+(d.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(d.rotate!=="none"?"rotate("+d.rotate+") ":"")+(d.scale!=="none"?"scale("+d.scale.split(" ").join(",")+") ":"")+(d[sn]!=="none"?d[sn]:"")),s.scale=s.rotate=s.translate="none"),I=Wp(e,i.svg),i.svg&&(i.uncache?(K=e.getBBox(),h=i.xOrigin-K.x+"px "+(i.yOrigin-K.y)+"px",j=""):j=!t&&e.getAttribute("data-svg-origin"),Nh(e,j||h,!!j||i.originIsAbsolute,i.smooth!==!1,I)),L=i.xOrigin||0,D=i.yOrigin||0,I!==Pl&&(F=I[0],z=I[1],$=I[2],Q=I[3],p=V=I[4],_=J=I[5],I.length===6?(y=Math.sqrt(F*F+z*z),E=Math.sqrt(Q*Q+$*$),M=F||z?Va(z,F)*Qs:0,w=$||Q?Va($,Q)*Qs+M:0,w&&(E*=Math.abs(Math.cos(w*oo))),i.svg&&(p-=L-(L*F+D*$),_-=D-(L*z+D*Q))):(Ne=I[6],Le=I[7],ee=I[8],O=I[9],ne=I[10],Ie=I[11],p=I[12],_=I[13],g=I[14],T=Va(Ne,ne),x=T*Qs,T&&(P=Math.cos(-T),k=Math.sin(-T),j=V*P+ee*k,K=J*P+O*k,X=Ne*P+ne*k,ee=V*-k+ee*P,O=J*-k+O*P,ne=Ne*-k+ne*P,Ie=Le*-k+Ie*P,V=j,J=K,Ne=X),T=Va(-$,ne),S=T*Qs,T&&(P=Math.cos(-T),k=Math.sin(-T),j=F*P-ee*k,K=z*P-O*k,X=$*P-ne*k,Ie=Q*k+Ie*P,F=j,z=K,$=X),T=Va(z,F),M=T*Qs,T&&(P=Math.cos(T),k=Math.sin(T),j=F*P+z*k,K=V*P+J*k,z=z*P-F*k,J=J*P-V*k,F=j,V=K),x&&Math.abs(x)+Math.abs(M)>359.9&&(x=M=0,S=180-S),y=un(Math.sqrt(F*F+z*z+$*$)),E=un(Math.sqrt(J*J+Ne*Ne)),T=Va(V,J),w=Math.abs(T)>2e-4?T*Qs:0,C=Ie?1/(Ie<0?-Ie:Ie):0),i.svg&&(j=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!ux(yi(e,sn)),j&&e.setAttribute("transform",j))),Math.abs(w)>90&&Math.abs(w)<270&&(o?(y*=-1,w+=M<=0?180:-180,M+=M<=0?180:-180):(E*=-1,w+=w<=0?180:-180)),t=t||i.uncache,i.x=p-((i.xPercent=p&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-p)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+c,i.y=_-((i.yPercent=_&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-_)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+c,i.z=g+c,i.scaleX=un(y),i.scaleY=un(E),i.rotation=un(M)+u,i.rotationX=un(x)+u,i.rotationY=un(S)+u,i.skewX=w+u,i.skewY=R+u,i.transformPerspective=C+c,(i.zOrigin=parseFloat(h.split(" ")[2])||!t&&i.zOrigin||0)&&(s[oi]=Pu(h)),i.xOffset=i.yOffset=0,i.force3D=Mi.force3D,i.renderTransform=i.svg?x1:ax?fx:v1,i.uncache=0,i},Pu=function(e){return(e=e.split(" "))[0]+" "+e[1]},Id=function(e,t,i){var s=Vn(t);return un(parseFloat(t)+parseFloat(bs(e,"x",i+"px",s)))+s},v1=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,fx(e,t)},Xs="0deg",al="0px",js=") ",fx=function(e,t){var i=t||this,s=i.xPercent,o=i.yPercent,c=i.x,u=i.y,d=i.z,h=i.rotation,p=i.rotationY,_=i.rotationX,g=i.skewX,y=i.skewY,E=i.scaleX,M=i.scaleY,x=i.transformPerspective,S=i.force3D,w=i.target,R=i.zOrigin,C="",L=S==="auto"&&e&&e!==1||S===!0;if(R&&(_!==Xs||p!==Xs)){var D=parseFloat(p)*oo,I=Math.sin(D),T=Math.cos(D),P;D=parseFloat(_)*oo,P=Math.cos(D),c=Id(w,c,I*P*-R),u=Id(w,u,-Math.sin(D)*-R),d=Id(w,d,T*P*-R+R)}x!==al&&(C+="perspective("+x+js),(s||o)&&(C+="translate("+s+"%, "+o+"%) "),(L||c!==al||u!==al||d!==al)&&(C+=d!==al||L?"translate3d("+c+", "+u+", "+d+") ":"translate("+c+", "+u+js),h!==Xs&&(C+="rotate("+h+js),p!==Xs&&(C+="rotateY("+p+js),_!==Xs&&(C+="rotateX("+_+js),(g!==Xs||y!==Xs)&&(C+="skew("+g+", "+y+js),(E!==1||M!==1)&&(C+="scale("+E+", "+M+js),w.style[sn]=C||"translate(0, 0)"},x1=function(e,t){var i=t||this,s=i.xPercent,o=i.yPercent,c=i.x,u=i.y,d=i.rotation,h=i.skewX,p=i.skewY,_=i.scaleX,g=i.scaleY,y=i.target,E=i.xOrigin,M=i.yOrigin,x=i.xOffset,S=i.yOffset,w=i.forceCSS,R=parseFloat(c),C=parseFloat(u),L,D,I,T,P;d=parseFloat(d),h=parseFloat(h),p=parseFloat(p),p&&(p=parseFloat(p),h+=p,d+=p),d||h?(d*=oo,h*=oo,L=Math.cos(d)*_,D=Math.sin(d)*_,I=Math.sin(d-h)*-g,T=Math.cos(d-h)*g,h&&(p*=oo,P=Math.tan(h-p),P=Math.sqrt(1+P*P),I*=P,T*=P,p&&(P=Math.tan(p),P=Math.sqrt(1+P*P),L*=P,D*=P)),L=un(L),D=un(D),I=un(I),T=un(T)):(L=_,T=g,D=I=0),(R&&!~(c+"").indexOf("px")||C&&!~(u+"").indexOf("px"))&&(R=bs(y,"x",c,"px"),C=bs(y,"y",u,"px")),(E||M||x||S)&&(R=un(R+E-(E*L+M*I)+x),C=un(C+M-(E*D+M*T)+S)),(s||o)&&(P=y.getBBox(),R=un(R+s/100*P.width),C=un(C+o/100*P.height)),P="matrix("+L+","+D+","+I+","+T+","+R+","+C+")",y.setAttribute("transform",P),w&&(y.style[sn]=P)},y1=function(e,t,i,s,o){var c=360,u=wn(o),d=parseFloat(o)*(u&&~o.indexOf("rad")?Qs:1),h=d-s,p=s+h+"deg",_,g;return u&&(_=o.split("_")[1],_==="short"&&(h%=c,h!==h%(c/2)&&(h+=h<0?c:-c)),_==="cw"&&h<0?h=(h+c*e0)%c-~~(h/c)*c:_==="ccw"&&h>0&&(h=(h-c*e0)%c-~~(h/c)*c)),e._pt=g=new ai(e._pt,t,i,s,h,n1),g.e=p,g.u="deg",e._props.push(i),g},o0=function(e,t){for(var i in t)e[i]=t[i];return e},S1=function(e,t,i){var s=o0({},i._gsap),o="perspective,force3D,transformOrigin,svgOrigin",c=i.style,u,d,h,p,_,g,y,E;s.svg?(h=i.getAttribute("transform"),i.setAttribute("transform",""),c[sn]=t,u=Nl(i,1),ws(i,sn),i.setAttribute("transform",h)):(h=getComputedStyle(i)[sn],c[sn]=t,u=Nl(i,1),c[sn]=h);for(d in Hr)h=s[d],p=u[d],h!==p&&o.indexOf(d)<0&&(y=Vn(h),E=Vn(p),_=y!==E?bs(i,d,h,E):parseFloat(h),g=parseFloat(p),e._pt=new ai(e._pt,u,d,_,g-_,Ch),e._pt.u=E||0,e._props.push(d));o0(u,s)};si("padding,margin,Width,Radius",function(a,e){var t="Top",i="Right",s="Bottom",o="Left",c=(e<3?[t,i,s,o]:[t+o,t+i,s+i,s+o]).map(function(u){return e<2?a+u:"border"+u+a});Ru[e>1?"border"+a:a]=function(u,d,h,p,_){var g,y;if(arguments.length<4)return g=c.map(function(E){return Or(u,E,h)}),y=g.join(" "),y.split(g[0]).length===5?g[0]:y;g=(p+"").split(" "),y={},c.forEach(function(E,M){return y[E]=g[M]=g[M]||g[(M-1)/2|0]}),u.init(d,y,_)}});var dx={name:"css",register:Ph,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,s,o){var c=this._props,u=e.style,d=i.vars.startAt,h,p,_,g,y,E,M,x,S,w,R,C,L,D,I,T,P;Vp||Ph(),this.styles=this.styles||sx(e),T=this.styles.props,this.tween=i;for(M in t)if(M!=="autoRound"&&(p=t[M],!(gi[M]&&Yv(M,t,i,s,e,o)))){if(y=typeof p,E=Ru[M],y==="function"&&(p=p.call(i,s,e,o),y=typeof p),y==="string"&&~p.indexOf("random(")&&(p=Al(p)),E)E(this,e,M,p,i)&&(I=1);else if(M.substr(0,2)==="--")h=(getComputedStyle(e).getPropertyValue(M)+"").trim(),p+="",Es.lastIndex=0,Es.test(h)||(x=Vn(h),S=Vn(p),S?x!==S&&(h=bs(e,M,h,S)+S):x&&(p+=x)),this.add(u,"setProperty",h,p,s,o,0,0,M),c.push(M),T.push(M,0,u[M]);else if(y!=="undefined"){if(d&&M in d?(h=typeof d[M]=="function"?d[M].call(i,s,e,o):d[M],wn(h)&&~h.indexOf("random(")&&(h=Al(h)),Vn(h+"")||h==="auto"||(h+=Mi.units[M]||Vn(Or(e,M))||""),(h+"").charAt(1)==="="&&(h=Or(e,M))):h=Or(e,M),g=parseFloat(h),w=y==="string"&&p.charAt(1)==="="&&p.substr(0,2),w&&(p=p.substr(2)),_=parseFloat(p),M in ur&&(M==="autoAlpha"&&(g===1&&Or(e,"visibility")==="hidden"&&_&&(g=0),T.push("visibility",0,u.visibility),ys(this,u,"visibility",g?"inherit":"hidden",_?"inherit":"hidden",!_)),M!=="scale"&&M!=="transform"&&(M=ur[M],~M.indexOf(",")&&(M=M.split(",")[0]))),R=M in Hr,R){if(this.styles.save(M),P=p,y==="string"&&p.substring(0,6)==="var(--"){if(p=yi(e,p.substring(4,p.indexOf(")"))),p.substring(0,5)==="calc("){var k=e.style.perspective;e.style.perspective=p,p=yi(e,"perspective"),k?e.style.perspective=k:ws(e,"perspective")}_=parseFloat(p)}if(C||(L=e._gsap,L.renderTransform&&!t.parseTransform||Nl(e,t.parseTransform),D=t.smoothOrigin!==!1&&L.smooth,C=this._pt=new ai(this._pt,u,sn,0,1,L.renderTransform,L,0,-1),C.dep=1),M==="scale")this._pt=new ai(this._pt,L,"scaleY",L.scaleY,(w?so(L.scaleY,w+_):_)-L.scaleY||0,Ch),this._pt.u=0,c.push("scaleY",M),M+="X";else if(M==="transformOrigin"){T.push(oi,0,u[oi]),p=g1(p),L.svg?Nh(e,p,0,D,0,this):(S=parseFloat(p.split(" ")[2])||0,S!==L.zOrigin&&ys(this,L,"zOrigin",L.zOrigin,S),ys(this,u,M,Pu(h),Pu(p)));continue}else if(M==="svgOrigin"){Nh(e,p,1,D,0,this);continue}else if(M in cx){y1(this,L,M,g,w?so(g,w+p):p);continue}else if(M==="smoothOrigin"){ys(this,L,"smooth",L.smooth,p);continue}else if(M==="force3D"){L[M]=p;continue}else if(M==="transform"){S1(this,p,e);continue}}else M in u||(M=mo(M)||M);if(R||(_||_===0)&&(g||g===0)&&!t1.test(p)&&M in u)x=(h+"").substr((g+"").length),_||(_=0),S=Vn(p)||(M in Mi.units?Mi.units[M]:x),x!==S&&(g=bs(e,M,h,S)),this._pt=new ai(this._pt,R?L:u,M,g,(w?so(g,w+_):_)-g,!R&&(S==="px"||M==="zIndex")&&t.autoRound!==!1?s1:Ch),this._pt.u=S||0,R&&P!==p?(this._pt.b=h,this._pt.e=P,this._pt.r=r1):x!==S&&S!=="%"&&(this._pt.b=h,this._pt.r=i1);else if(M in u)m1.call(this,e,M,h,w?w+p:p);else if(M in e)this.add(e,M,h||e[M],w?w+p:p,s,o);else if(M!=="parseTransform"){Np(M,p);continue}R||(M in u?T.push(M,0,u[M]):typeof e[M]=="function"?T.push(M,2,e[M]()):T.push(M,1,h||e[M])),c.push(M)}}I&&ex(this)},render:function(e,t){if(t.tween._time||!Gp())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Or,aliases:ur,getSetter:function(e,t,i){var s=ur[t];return s&&s.indexOf(",")<0&&(t=s),t in Hr&&t!==oi&&(e._gsap.x||Or(e,"x"))?i&&Q_===i?t==="scale"?c1:l1:(Q_=i||{})&&(t==="scale"?u1:f1):e.style&&!Cp(e.style[t])?a1:~t.indexOf("-")?o1:Bp(e,t)},core:{_removeProperty:ws,_getMatrix:Wp}};ci.utils.checkPrefix=mo;ci.core.getStyleSaver=sx;(function(a,e,t,i){var s=si(a+","+e+","+t,function(o){Hr[o]=1});si(e,function(o){Mi.units[o]="deg",cx[o]=1}),ur[s[13]]=a+","+e,si(i,function(o){var c=o.split(":");ur[c[1]]=s[c[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");si("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(a){Mi.units[a]="px"});ci.registerPlugin(dx);var ra=ci.registerPlugin(dx)||ci;ra.core.Tween;/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Xp="184",M1=0,l0=1,E1=2,vu=1,hx=2,xl=3,As=0,li=1,Fi=2,zr=0,lo=1,c0=2,u0=3,f0=4,T1=5,ta=100,w1=101,b1=102,A1=103,C1=104,R1=200,P1=201,N1=202,D1=203,Dh=204,Lh=205,L1=206,I1=207,U1=208,F1=209,O1=210,k1=211,B1=212,z1=213,V1=214,Ih=0,Uh=1,Fh=2,go=3,Oh=4,kh=5,Bh=6,zh=7,px=0,G1=1,H1=2,hr=0,mx=1,gx=2,_x=3,jp=4,vx=5,xx=6,yx=7,Sx=300,fa=301,_o=302,Ud=303,Fd=304,zu=306,Vh=1e3,kr=1001,Gh=1002,Pn=1003,W1=1004,jc=1005,Gn=1006,Od=1007,sa=1008,vi=1009,Mx=1010,Ex=1011,Dl=1012,qp=1013,_r=1014,fr=1015,Wr=1016,Yp=1017,$p=1018,Ll=1020,Tx=35902,wx=35899,bx=1021,Ax=1022,Ji=1023,Xr=1026,aa=1027,Cx=1028,Kp=1029,da=1030,Zp=1031,Jp=1033,xu=33776,yu=33777,Su=33778,Mu=33779,Hh=35840,Wh=35841,Xh=35842,jh=35843,qh=36196,Yh=37492,$h=37496,Kh=37488,Zh=37489,Nu=37490,Jh=37491,Qh=37808,ep=37809,tp=37810,np=37811,ip=37812,rp=37813,sp=37814,ap=37815,op=37816,lp=37817,cp=37818,up=37819,fp=37820,dp=37821,hp=36492,pp=36494,mp=36495,gp=36283,_p=36284,Du=36285,vp=36286,X1=3200,xp=0,j1=1,_s="",zn="srgb",Lu="srgb-linear",Iu="linear",Lt="srgb",Ga=7680,d0=519,q1=512,Y1=513,$1=514,Qp=515,K1=516,Z1=517,em=518,J1=519,h0=35044,p0="300 es",dr=2e3,Il=2001;function Q1(a){for(let e=a.length-1;e>=0;--e)if(a[e]>=65535)return!0;return!1}function Ul(a){return document.createElementNS("http://www.w3.org/1999/xhtml",a)}function eE(){const a=Ul("canvas");return a.style.display="block",a}const m0={};function g0(...a){const e="THREE."+a.shift();console.log(e,...a)}function Rx(a){const e=a[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=a[1];t&&t.isStackTrace?a[0]+=" "+t.getLocation():a[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return a}function rt(...a){a=Rx(a);const e="THREE."+a.shift();{const t=a[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...a)}}function wt(...a){a=Rx(a);const e="THREE."+a.shift();{const t=a[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...a)}}function yp(...a){const e=a.join(" ");e in m0||(m0[e]=!0,rt(...a))}function tE(a,e,t){return new Promise(function(i,s){function o(){switch(a.clientWaitSync(e,a.SYNC_FLUSH_COMMANDS_BIT,0)){case a.WAIT_FAILED:s();break;case a.TIMEOUT_EXPIRED:setTimeout(o,t);break;default:i()}}setTimeout(o,t)})}const nE={[Ih]:Uh,[Fh]:Bh,[Oh]:zh,[go]:kh,[Uh]:Ih,[Bh]:Fh,[zh]:Oh,[kh]:go};class ma{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const o=s.indexOf(t);o!==-1&&s.splice(o,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let o=0,c=s.length;o<c;o++)s[o].call(this,e);e.target=null}}}const kn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kd=Math.PI/180,Sp=180/Math.PI;function kl(){const a=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kn[a&255]+kn[a>>8&255]+kn[a>>16&255]+kn[a>>24&255]+"-"+kn[e&255]+kn[e>>8&255]+"-"+kn[e>>16&15|64]+kn[e>>24&255]+"-"+kn[t&63|128]+kn[t>>8&255]+"-"+kn[t>>16&255]+kn[t>>24&255]+kn[i&255]+kn[i>>8&255]+kn[i>>16&255]+kn[i>>24&255]).toLowerCase()}function xt(a,e,t){return Math.max(e,Math.min(t,a))}function iE(a,e){return(a%e+e)%e}function Bd(a,e,t){return(1-t)*a+t*e}function ol(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return a/4294967295;case Uint16Array:return a/65535;case Uint8Array:return a/255;case Int32Array:return Math.max(a/2147483647,-1);case Int16Array:return Math.max(a/32767,-1);case Int8Array:return Math.max(a/127,-1);default:throw new Error("Invalid component type.")}}function ni(a,e){switch(e.constructor){case Float32Array:return a;case Uint32Array:return Math.round(a*4294967295);case Uint16Array:return Math.round(a*65535);case Uint8Array:return Math.round(a*255);case Int32Array:return Math.round(a*2147483647);case Int16Array:return Math.round(a*32767);case Int8Array:return Math.round(a*127);default:throw new Error("Invalid component type.")}}const dm=class dm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),o=this.x-e.x,c=this.y-e.y;return this.x=o*i-c*s+e.x,this.y=o*s+c*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};dm.prototype.isVector2=!0;let Et=dm;class So{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,o,c,u){let d=i[s+0],h=i[s+1],p=i[s+2],_=i[s+3],g=o[c+0],y=o[c+1],E=o[c+2],M=o[c+3];if(_!==M||d!==g||h!==y||p!==E){let x=d*g+h*y+p*E+_*M;x<0&&(g=-g,y=-y,E=-E,M=-M,x=-x);let S=1-u;if(x<.9995){const w=Math.acos(x),R=Math.sin(w);S=Math.sin(S*w)/R,u=Math.sin(u*w)/R,d=d*S+g*u,h=h*S+y*u,p=p*S+E*u,_=_*S+M*u}else{d=d*S+g*u,h=h*S+y*u,p=p*S+E*u,_=_*S+M*u;const w=1/Math.sqrt(d*d+h*h+p*p+_*_);d*=w,h*=w,p*=w,_*=w}}e[t]=d,e[t+1]=h,e[t+2]=p,e[t+3]=_}static multiplyQuaternionsFlat(e,t,i,s,o,c){const u=i[s],d=i[s+1],h=i[s+2],p=i[s+3],_=o[c],g=o[c+1],y=o[c+2],E=o[c+3];return e[t]=u*E+p*_+d*y-h*g,e[t+1]=d*E+p*g+h*_-u*y,e[t+2]=h*E+p*y+u*g-d*_,e[t+3]=p*E-u*_-d*g-h*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,o=e._z,c=e._order,u=Math.cos,d=Math.sin,h=u(i/2),p=u(s/2),_=u(o/2),g=d(i/2),y=d(s/2),E=d(o/2);switch(c){case"XYZ":this._x=g*p*_+h*y*E,this._y=h*y*_-g*p*E,this._z=h*p*E+g*y*_,this._w=h*p*_-g*y*E;break;case"YXZ":this._x=g*p*_+h*y*E,this._y=h*y*_-g*p*E,this._z=h*p*E-g*y*_,this._w=h*p*_+g*y*E;break;case"ZXY":this._x=g*p*_-h*y*E,this._y=h*y*_+g*p*E,this._z=h*p*E+g*y*_,this._w=h*p*_-g*y*E;break;case"ZYX":this._x=g*p*_-h*y*E,this._y=h*y*_+g*p*E,this._z=h*p*E-g*y*_,this._w=h*p*_+g*y*E;break;case"YZX":this._x=g*p*_+h*y*E,this._y=h*y*_+g*p*E,this._z=h*p*E-g*y*_,this._w=h*p*_-g*y*E;break;case"XZY":this._x=g*p*_-h*y*E,this._y=h*y*_-g*p*E,this._z=h*p*E+g*y*_,this._w=h*p*_+g*y*E;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],o=t[8],c=t[1],u=t[5],d=t[9],h=t[2],p=t[6],_=t[10],g=i+u+_;if(g>0){const y=.5/Math.sqrt(g+1);this._w=.25/y,this._x=(p-d)*y,this._y=(o-h)*y,this._z=(c-s)*y}else if(i>u&&i>_){const y=2*Math.sqrt(1+i-u-_);this._w=(p-d)/y,this._x=.25*y,this._y=(s+c)/y,this._z=(o+h)/y}else if(u>_){const y=2*Math.sqrt(1+u-i-_);this._w=(o-h)/y,this._x=(s+c)/y,this._y=.25*y,this._z=(d+p)/y}else{const y=2*Math.sqrt(1+_-i-u);this._w=(c-s)/y,this._x=(o+h)/y,this._y=(d+p)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(xt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,o=e._z,c=e._w,u=t._x,d=t._y,h=t._z,p=t._w;return this._x=i*p+c*u+s*h-o*d,this._y=s*p+c*d+o*u-i*h,this._z=o*p+c*h+i*d-s*u,this._w=c*p-i*u-s*d-o*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,o=e._z,c=e._w,u=this.dot(e);u<0&&(i=-i,s=-s,o=-o,c=-c,u=-u);let d=1-t;if(u<.9995){const h=Math.acos(u),p=Math.sin(h);d=Math.sin(d*h)/p,t=Math.sin(t*h)/p,this._x=this._x*d+i*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+c*t,this._onChangeCallback()}else this._x=this._x*d+i*t,this._y=this._y*d+s*t,this._z=this._z*d+o*t,this._w=this._w*d+c*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),o*Math.sin(t),o*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const hm=class hm{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[3]*i+o[6]*s,this.y=o[1]*t+o[4]*i+o[7]*s,this.z=o[2]*t+o[5]*i+o[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=e.elements,c=1/(o[3]*t+o[7]*i+o[11]*s+o[15]);return this.x=(o[0]*t+o[4]*i+o[8]*s+o[12])*c,this.y=(o[1]*t+o[5]*i+o[9]*s+o[13])*c,this.z=(o[2]*t+o[6]*i+o[10]*s+o[14])*c,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,o=e.x,c=e.y,u=e.z,d=e.w,h=2*(c*s-u*i),p=2*(u*t-o*s),_=2*(o*i-c*t);return this.x=t+d*h+c*_-u*p,this.y=i+d*p+u*h-o*_,this.z=s+d*_+o*p-c*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*s,this.y=o[1]*t+o[5]*i+o[9]*s,this.z=o[2]*t+o[6]*i+o[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,o=e.z,c=t.x,u=t.y,d=t.z;return this.x=s*d-o*u,this.y=o*c-i*d,this.z=i*u-s*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zd.copy(this).projectOnVector(e),this.sub(zd)}reflect(e){return this.sub(zd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(xt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};hm.prototype.isVector3=!0;let se=hm;const zd=new se,_0=new So,pm=class pm{constructor(e,t,i,s,o,c,u,d,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,c,u,d,h)}set(e,t,i,s,o,c,u,d,h){const p=this.elements;return p[0]=e,p[1]=s,p[2]=u,p[3]=t,p[4]=o,p[5]=d,p[6]=i,p[7]=c,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,c=i[0],u=i[3],d=i[6],h=i[1],p=i[4],_=i[7],g=i[2],y=i[5],E=i[8],M=s[0],x=s[3],S=s[6],w=s[1],R=s[4],C=s[7],L=s[2],D=s[5],I=s[8];return o[0]=c*M+u*w+d*L,o[3]=c*x+u*R+d*D,o[6]=c*S+u*C+d*I,o[1]=h*M+p*w+_*L,o[4]=h*x+p*R+_*D,o[7]=h*S+p*C+_*I,o[2]=g*M+y*w+E*L,o[5]=g*x+y*R+E*D,o[8]=g*S+y*C+E*I,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8];return t*c*p-t*u*h-i*o*p+i*u*d+s*o*h-s*c*d}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8],_=p*c-u*h,g=u*d-p*o,y=h*o-c*d,E=t*_+i*g+s*y;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const M=1/E;return e[0]=_*M,e[1]=(s*h-p*i)*M,e[2]=(u*i-s*c)*M,e[3]=g*M,e[4]=(p*t-s*d)*M,e[5]=(s*o-u*t)*M,e[6]=y*M,e[7]=(i*d-h*t)*M,e[8]=(c*t-i*o)*M,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,o,c,u){const d=Math.cos(o),h=Math.sin(o);return this.set(i*d,i*h,-i*(d*c+h*u)+c+e,-s*h,s*d,-s*(-h*c+d*u)+u+t,0,0,1),this}scale(e,t){return this.premultiply(Vd.makeScale(e,t)),this}rotate(e){return this.premultiply(Vd.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pm.prototype.isMatrix3=!0;let ct=pm;const Vd=new ct,v0=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),x0=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rE(){const a={enabled:!0,workingColorSpace:Lu,spaces:{},convert:function(s,o,c){return this.enabled===!1||o===c||!o||!c||(this.spaces[o].transfer===Lt&&(s.r=Vr(s.r),s.g=Vr(s.g),s.b=Vr(s.b)),this.spaces[o].primaries!==this.spaces[c].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Lt&&(s.r=co(s.r),s.g=co(s.g),s.b=co(s.b))),s},workingToColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},colorSpaceToWorking:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===_s?Iu:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,c){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,o){return yp("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),a.workingToColorSpace(s,o)},toWorkingColorSpace:function(s,o){return yp("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),a.colorSpaceToWorking(s,o)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return a.define({[Lu]:{primaries:e,whitePoint:i,transfer:Iu,toXYZ:v0,fromXYZ:x0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zn},outputColorSpaceConfig:{drawingBufferColorSpace:zn}},[zn]:{primaries:e,whitePoint:i,transfer:Lt,toXYZ:v0,fromXYZ:x0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zn}}}),a}const yt=rE();function Vr(a){return a<.04045?a*.0773993808:Math.pow(a*.9478672986+.0521327014,2.4)}function co(a){return a<.0031308?a*12.92:1.055*Math.pow(a,.41666)-.055}let Ha;class sE{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ha===void 0&&(Ha=Ul("canvas")),Ha.width=e.width,Ha.height=e.height;const s=Ha.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Ha}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ul("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),o=s.data;for(let c=0;c<o.length;c++)o[c]=Vr(o[c]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Vr(t[i]/255)*255):t[i]=Vr(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let aE=0;class tm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:aE++}),this.uuid=kl(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let c=0,u=s.length;c<u;c++)s[c].isDataTexture?o.push(Gd(s[c].image)):o.push(Gd(s[c]))}else o=Gd(s);i.url=o}return t||(e.images[this.uuid]=i),i}}function Gd(a){return typeof HTMLImageElement<"u"&&a instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&a instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&a instanceof ImageBitmap?sE.getDataURL(a):a.data?{data:Array.from(a.data),width:a.width,height:a.height,type:a.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}let oE=0;const Hd=new se;class Dn extends ma{constructor(e=Dn.DEFAULT_IMAGE,t=Dn.DEFAULT_MAPPING,i=kr,s=kr,o=Gn,c=sa,u=Ji,d=vi,h=Dn.DEFAULT_ANISOTROPY,p=_s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:oE++}),this.uuid=kl(),this.name="",this.source=new tm(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=o,this.minFilter=c,this.anisotropy=h,this.format=u,this.internalFormat=null,this.type=d,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Hd).x}get height(){return this.source.getSize(Hd).y}get depth(){return this.source.getSize(Hd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Sx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Vh:e.x=e.x-Math.floor(e.x);break;case kr:e.x=e.x<0?0:1;break;case Gh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Vh:e.y=e.y-Math.floor(e.y);break;case kr:e.y=e.y<0?0:1;break;case Gh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dn.DEFAULT_IMAGE=null;Dn.DEFAULT_MAPPING=Sx;Dn.DEFAULT_ANISOTROPY=1;const mm=class mm{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,o=this.w,c=e.elements;return this.x=c[0]*t+c[4]*i+c[8]*s+c[12]*o,this.y=c[1]*t+c[5]*i+c[9]*s+c[13]*o,this.z=c[2]*t+c[6]*i+c[10]*s+c[14]*o,this.w=c[3]*t+c[7]*i+c[11]*s+c[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,o;const d=e.elements,h=d[0],p=d[4],_=d[8],g=d[1],y=d[5],E=d[9],M=d[2],x=d[6],S=d[10];if(Math.abs(p-g)<.01&&Math.abs(_-M)<.01&&Math.abs(E-x)<.01){if(Math.abs(p+g)<.1&&Math.abs(_+M)<.1&&Math.abs(E+x)<.1&&Math.abs(h+y+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(h+1)/2,C=(y+1)/2,L=(S+1)/2,D=(p+g)/4,I=(_+M)/4,T=(E+x)/4;return R>C&&R>L?R<.01?(i=0,s=.707106781,o=.707106781):(i=Math.sqrt(R),s=D/i,o=I/i):C>L?C<.01?(i=.707106781,s=0,o=.707106781):(s=Math.sqrt(C),i=D/s,o=T/s):L<.01?(i=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),i=I/o,s=T/o),this.set(i,s,o,t),this}let w=Math.sqrt((x-E)*(x-E)+(_-M)*(_-M)+(g-p)*(g-p));return Math.abs(w)<.001&&(w=1),this.x=(x-E)/w,this.y=(_-M)/w,this.z=(g-p)/w,this.w=Math.acos((h+y+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=xt(this.x,e.x,t.x),this.y=xt(this.y,e.y,t.y),this.z=xt(this.z,e.z,t.z),this.w=xt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=xt(this.x,e,t),this.y=xt(this.y,e,t),this.z=xt(this.z,e,t),this.w=xt(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(xt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mm.prototype.isVector4=!0;let on=mm;class lE extends ma{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new on(0,0,e,t),this.scissorTest=!1,this.viewport=new on(0,0,e,t),this.textures=[];const s={width:e,height:t,depth:i.depth},o=new Dn(s),c=i.count;for(let u=0;u<c;u++)this.textures[u]=o.clone(),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new tm(s)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:"dispose"})}}class pr extends lE{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Px extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class cE extends Dn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pn,this.minFilter=Pn,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Fu=class Fu{constructor(e,t,i,s,o,c,u,d,h,p,_,g,y,E,M,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,o,c,u,d,h,p,_,g,y,E,M,x)}set(e,t,i,s,o,c,u,d,h,p,_,g,y,E,M,x){const S=this.elements;return S[0]=e,S[4]=t,S[8]=i,S[12]=s,S[1]=o,S[5]=c,S[9]=u,S[13]=d,S[2]=h,S[6]=p,S[10]=_,S[14]=g,S[3]=y,S[7]=E,S[11]=M,S[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Fu().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Wa.setFromMatrixColumn(e,0).length(),o=1/Wa.setFromMatrixColumn(e,1).length(),c=1/Wa.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*o,t[5]=i[5]*o,t[6]=i[6]*o,t[7]=0,t[8]=i[8]*c,t[9]=i[9]*c,t[10]=i[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,o=e.z,c=Math.cos(i),u=Math.sin(i),d=Math.cos(s),h=Math.sin(s),p=Math.cos(o),_=Math.sin(o);if(e.order==="XYZ"){const g=c*p,y=c*_,E=u*p,M=u*_;t[0]=d*p,t[4]=-d*_,t[8]=h,t[1]=y+E*h,t[5]=g-M*h,t[9]=-u*d,t[2]=M-g*h,t[6]=E+y*h,t[10]=c*d}else if(e.order==="YXZ"){const g=d*p,y=d*_,E=h*p,M=h*_;t[0]=g+M*u,t[4]=E*u-y,t[8]=c*h,t[1]=c*_,t[5]=c*p,t[9]=-u,t[2]=y*u-E,t[6]=M+g*u,t[10]=c*d}else if(e.order==="ZXY"){const g=d*p,y=d*_,E=h*p,M=h*_;t[0]=g-M*u,t[4]=-c*_,t[8]=E+y*u,t[1]=y+E*u,t[5]=c*p,t[9]=M-g*u,t[2]=-c*h,t[6]=u,t[10]=c*d}else if(e.order==="ZYX"){const g=c*p,y=c*_,E=u*p,M=u*_;t[0]=d*p,t[4]=E*h-y,t[8]=g*h+M,t[1]=d*_,t[5]=M*h+g,t[9]=y*h-E,t[2]=-h,t[6]=u*d,t[10]=c*d}else if(e.order==="YZX"){const g=c*d,y=c*h,E=u*d,M=u*h;t[0]=d*p,t[4]=M-g*_,t[8]=E*_+y,t[1]=_,t[5]=c*p,t[9]=-u*p,t[2]=-h*p,t[6]=y*_+E,t[10]=g-M*_}else if(e.order==="XZY"){const g=c*d,y=c*h,E=u*d,M=u*h;t[0]=d*p,t[4]=-_,t[8]=h*p,t[1]=g*_+M,t[5]=c*p,t[9]=y*_-E,t[2]=E*_-y,t[6]=u*p,t[10]=M*_+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(uE,e,fE)}lookAt(e,t,i){const s=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),fs.crossVectors(i,pi),fs.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),fs.crossVectors(i,pi)),fs.normalize(),qc.crossVectors(pi,fs),s[0]=fs.x,s[4]=qc.x,s[8]=pi.x,s[1]=fs.y,s[5]=qc.y,s[9]=pi.y,s[2]=fs.z,s[6]=qc.z,s[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,o=this.elements,c=i[0],u=i[4],d=i[8],h=i[12],p=i[1],_=i[5],g=i[9],y=i[13],E=i[2],M=i[6],x=i[10],S=i[14],w=i[3],R=i[7],C=i[11],L=i[15],D=s[0],I=s[4],T=s[8],P=s[12],k=s[1],F=s[5],z=s[9],$=s[13],Q=s[2],V=s[6],J=s[10],j=s[14],K=s[3],X=s[7],ee=s[11],O=s[15];return o[0]=c*D+u*k+d*Q+h*K,o[4]=c*I+u*F+d*V+h*X,o[8]=c*T+u*z+d*J+h*ee,o[12]=c*P+u*$+d*j+h*O,o[1]=p*D+_*k+g*Q+y*K,o[5]=p*I+_*F+g*V+y*X,o[9]=p*T+_*z+g*J+y*ee,o[13]=p*P+_*$+g*j+y*O,o[2]=E*D+M*k+x*Q+S*K,o[6]=E*I+M*F+x*V+S*X,o[10]=E*T+M*z+x*J+S*ee,o[14]=E*P+M*$+x*j+S*O,o[3]=w*D+R*k+C*Q+L*K,o[7]=w*I+R*F+C*V+L*X,o[11]=w*T+R*z+C*J+L*ee,o[15]=w*P+R*$+C*j+L*O,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],o=e[12],c=e[1],u=e[5],d=e[9],h=e[13],p=e[2],_=e[6],g=e[10],y=e[14],E=e[3],M=e[7],x=e[11],S=e[15],w=d*y-h*g,R=u*y-h*_,C=u*g-d*_,L=c*y-h*p,D=c*g-d*p,I=c*_-u*p;return t*(M*w-x*R+S*C)-i*(E*w-x*L+S*D)+s*(E*R-M*L+S*I)-o*(E*C-M*D+x*I)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],o=e[3],c=e[4],u=e[5],d=e[6],h=e[7],p=e[8],_=e[9],g=e[10],y=e[11],E=e[12],M=e[13],x=e[14],S=e[15],w=t*u-i*c,R=t*d-s*c,C=t*h-o*c,L=i*d-s*u,D=i*h-o*u,I=s*h-o*d,T=p*M-_*E,P=p*x-g*E,k=p*S-y*E,F=_*x-g*M,z=_*S-y*M,$=g*S-y*x,Q=w*$-R*z+C*F+L*k-D*P+I*T;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/Q;return e[0]=(u*$-d*z+h*F)*V,e[1]=(s*z-i*$-o*F)*V,e[2]=(M*I-x*D+S*L)*V,e[3]=(g*D-_*I-y*L)*V,e[4]=(d*k-c*$-h*P)*V,e[5]=(t*$-s*k+o*P)*V,e[6]=(x*C-E*I-S*R)*V,e[7]=(p*I-g*C+y*R)*V,e[8]=(c*z-u*k+h*T)*V,e[9]=(i*k-t*z-o*T)*V,e[10]=(E*D-M*C+S*w)*V,e[11]=(_*C-p*D-y*w)*V,e[12]=(u*P-c*F-d*T)*V,e[13]=(t*F-i*P+s*T)*V,e[14]=(M*R-E*L-x*w)*V,e[15]=(p*L-_*R+g*w)*V,this}scale(e){const t=this.elements,i=e.x,s=e.y,o=e.z;return t[0]*=i,t[4]*=s,t[8]*=o,t[1]*=i,t[5]*=s,t[9]*=o,t[2]*=i,t[6]*=s,t[10]*=o,t[3]*=i,t[7]*=s,t[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),o=1-i,c=e.x,u=e.y,d=e.z,h=o*c,p=o*u;return this.set(h*c+i,h*u-s*d,h*d+s*u,0,h*u+s*d,p*u+i,p*d-s*c,0,h*d-s*u,p*d+s*c,o*d*d+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,o,c){return this.set(1,i,o,0,e,1,c,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,o=t._x,c=t._y,u=t._z,d=t._w,h=o+o,p=c+c,_=u+u,g=o*h,y=o*p,E=o*_,M=c*p,x=c*_,S=u*_,w=d*h,R=d*p,C=d*_,L=i.x,D=i.y,I=i.z;return s[0]=(1-(M+S))*L,s[1]=(y+C)*L,s[2]=(E-R)*L,s[3]=0,s[4]=(y-C)*D,s[5]=(1-(g+S))*D,s[6]=(x+w)*D,s[7]=0,s[8]=(E+R)*I,s[9]=(x-w)*I,s[10]=(1-(g+M))*I,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const o=this.determinant();if(o===0)return i.set(1,1,1),t.identity(),this;let c=Wa.set(s[0],s[1],s[2]).length();const u=Wa.set(s[4],s[5],s[6]).length(),d=Wa.set(s[8],s[9],s[10]).length();o<0&&(c=-c),Yi.copy(this);const h=1/c,p=1/u,_=1/d;return Yi.elements[0]*=h,Yi.elements[1]*=h,Yi.elements[2]*=h,Yi.elements[4]*=p,Yi.elements[5]*=p,Yi.elements[6]*=p,Yi.elements[8]*=_,Yi.elements[9]*=_,Yi.elements[10]*=_,t.setFromRotationMatrix(Yi),i.x=c,i.y=u,i.z=d,this}makePerspective(e,t,i,s,o,c,u=dr,d=!1){const h=this.elements,p=2*o/(t-e),_=2*o/(i-s),g=(t+e)/(t-e),y=(i+s)/(i-s);let E,M;if(d)E=o/(c-o),M=c*o/(c-o);else if(u===dr)E=-(c+o)/(c-o),M=-2*c*o/(c-o);else if(u===Il)E=-c/(c-o),M=-c*o/(c-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+u);return h[0]=p,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=_,h[9]=y,h[13]=0,h[2]=0,h[6]=0,h[10]=E,h[14]=M,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,s,o,c,u=dr,d=!1){const h=this.elements,p=2/(t-e),_=2/(i-s),g=-(t+e)/(t-e),y=-(i+s)/(i-s);let E,M;if(d)E=1/(c-o),M=c/(c-o);else if(u===dr)E=-2/(c-o),M=-(c+o)/(c-o);else if(u===Il)E=-1/(c-o),M=-o/(c-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+u);return h[0]=p,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=_,h[9]=0,h[13]=y,h[2]=0,h[6]=0,h[10]=E,h[14]=M,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Fu.prototype.isMatrix4=!0;let fn=Fu;const Wa=new se,Yi=new fn,uE=new se(0,0,0),fE=new se(1,1,1),fs=new se,qc=new se,pi=new se,y0=new fn,S0=new So;class Cs{constructor(e=0,t=0,i=0,s=Cs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,o=s[0],c=s[4],u=s[8],d=s[1],h=s[5],p=s[9],_=s[2],g=s[6],y=s[10];switch(t){case"XYZ":this._y=Math.asin(xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,y),this._z=Math.atan2(-c,o)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-xt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(u,y),this._z=Math.atan2(d,h)):(this._y=Math.atan2(-_,o),this._z=0);break;case"ZXY":this._x=Math.asin(xt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-c,h)):(this._y=0,this._z=Math.atan2(d,o));break;case"ZYX":this._y=Math.asin(-xt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(g,y),this._z=Math.atan2(d,o)):(this._x=0,this._z=Math.atan2(-c,h));break;case"YZX":this._z=Math.asin(xt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-_,o)):(this._x=0,this._y=Math.atan2(u,y));break;case"XZY":this._z=Math.asin(-xt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(u,o)):(this._x=Math.atan2(-p,y),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return y0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(y0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return S0.setFromEuler(this),this.setFromQuaternion(S0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Cs.DEFAULT_ORDER="XYZ";class Nx{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dE=0;const M0=new se,Xa=new So,Nr=new fn,Yc=new se,ll=new se,hE=new se,pE=new So,E0=new se(1,0,0),T0=new se(0,1,0),w0=new se(0,0,1),b0={type:"added"},mE={type:"removed"},ja={type:"childadded",child:null},Wd={type:"childremoved",child:null};class Ln extends ma{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dE++}),this.uuid=kl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ln.DEFAULT_UP.clone();const e=new se,t=new Cs,i=new So,s=new se(1,1,1);function o(){i.setFromEuler(t,!1)}function c(){t.setFromQuaternion(i,void 0,!1)}t._onChange(o),i._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fn},normalMatrix:{value:new ct}}),this.matrix=new fn,this.matrixWorld=new fn,this.matrixAutoUpdate=Ln.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nx,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Xa.setFromAxisAngle(e,t),this.quaternion.multiply(Xa),this}rotateOnWorldAxis(e,t){return Xa.setFromAxisAngle(e,t),this.quaternion.premultiply(Xa),this}rotateX(e){return this.rotateOnAxis(E0,e)}rotateY(e){return this.rotateOnAxis(T0,e)}rotateZ(e){return this.rotateOnAxis(w0,e)}translateOnAxis(e,t){return M0.copy(e).applyQuaternion(this.quaternion),this.position.add(M0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(E0,e)}translateY(e){return this.translateOnAxis(T0,e)}translateZ(e){return this.translateOnAxis(w0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yc.copy(e):Yc.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),ll.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nr.lookAt(ll,Yc,this.up):Nr.lookAt(Yc,ll,this.up),this.quaternion.setFromRotationMatrix(Nr),s&&(Nr.extractRotation(s.matrixWorld),Xa.setFromRotationMatrix(Nr),this.quaternion.premultiply(Xa.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(wt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(b0),ja.child=e,this.dispatchEvent(ja),ja.child=null):wt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mE),Wd.child=e,this.dispatchEvent(Wd),Wd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(b0),ja.child=e,this.dispatchEvent(ja),ja.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const c=this.children[i].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,e,hE),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ll,pE,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,o=this.matrix.elements;o[12]+=t-o[0]*t-o[4]*i-o[8]*s,o[13]+=i-o[1]*t-o[5]*i-o[9]*s,o[14]+=s-o[2]*t-o[6]*i-o[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let o=0,c=s.length;o<c;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),this.static!==!1&&(s.static=this.static),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(u=>({...u,boundingBox:u.boundingBox?u.boundingBox.toJSON():void 0,boundingSphere:u.boundingSphere?u.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(u=>({...u})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function o(u,d){return u[d.uuid]===void 0&&(u[d.uuid]=d.toJSON(e)),d.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(e.geometries,this.geometry);const u=this.geometry.parameters;if(u!==void 0&&u.shapes!==void 0){const d=u.shapes;if(Array.isArray(d))for(let h=0,p=d.length;h<p;h++){const _=d[h];o(e.shapes,_)}else o(e.shapes,d)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const u=[];for(let d=0,h=this.material.length;d<h;d++)u.push(o(e.materials,this.material[d]));s.material=u}else s.material=o(e.materials,this.material);if(this.children.length>0){s.children=[];for(let u=0;u<this.children.length;u++)s.children.push(this.children[u].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let u=0;u<this.animations.length;u++){const d=this.animations[u];s.animations.push(o(e.animations,d))}}if(t){const u=c(e.geometries),d=c(e.materials),h=c(e.textures),p=c(e.images),_=c(e.shapes),g=c(e.skeletons),y=c(e.animations),E=c(e.nodes);u.length>0&&(i.geometries=u),d.length>0&&(i.materials=d),h.length>0&&(i.textures=h),p.length>0&&(i.images=p),_.length>0&&(i.shapes=_),g.length>0&&(i.skeletons=g),y.length>0&&(i.animations=y),E.length>0&&(i.nodes=E)}return i.object=s,i;function c(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Ln.DEFAULT_UP=new se(0,1,0);Ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Si extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gE={type:"move"};class Xd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,o=null,c=null;const u=this._targetRay,d=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){c=!0;for(const M of e.hand.values()){const x=t.getJointPose(M,i),S=this._getHandJoint(h,M);x!==null&&(S.matrix.fromArray(x.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=x.radius),S.visible=x!==null}const p=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],g=p.position.distanceTo(_.position),y=.02,E=.005;h.inputState.pinching&&g>y+E?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&g<=y-E&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else d!==null&&e.gripSpace&&(o=t.getPose(e.gripSpace,i),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,d.eventsEnabled&&d.dispatchEvent({type:"gripUpdated",data:e,target:this})));u!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&o!==null&&(s=o),s!==null&&(u.matrix.fromArray(s.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,s.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(s.linearVelocity)):u.hasLinearVelocity=!1,s.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(s.angularVelocity)):u.hasAngularVelocity=!1,this.dispatchEvent(gE)))}return u!==null&&(u.visible=s!==null),d!==null&&(d.visible=o!==null),h!==null&&(h.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Si;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Dx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ds={h:0,s:0,l:0},$c={h:0,s:0,l:0};function jd(a,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?a+(e-a)*6*t:t<1/2?e:t<2/3?a+(e-a)*6*(2/3-t):a}class pt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,yt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=yt.workingColorSpace){return this.r=e,this.g=t,this.b=i,yt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=yt.workingColorSpace){if(e=iE(e,1),t=xt(t,0,1),i=xt(i,0,1),t===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+t):i+t-i*t,c=2*i-o;this.r=jd(c,o,e+1/3),this.g=jd(c,o,e),this.b=jd(c,o,e-1/3)}return yt.colorSpaceToWorking(this,s),this}setStyle(e,t=zn){function i(o){o!==void 0&&parseFloat(o)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const c=s[1],u=s[2];switch(c){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,t);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,t);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(u))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=s[1],c=o.length;if(c===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(o,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zn){const i=Dx[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Vr(e.r),this.g=Vr(e.g),this.b=Vr(e.b),this}copyLinearToSRGB(e){return this.r=co(e.r),this.g=co(e.g),this.b=co(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zn){return yt.workingToColorSpace(Bn.copy(this),e),Math.round(xt(Bn.r*255,0,255))*65536+Math.round(xt(Bn.g*255,0,255))*256+Math.round(xt(Bn.b*255,0,255))}getHexString(e=zn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=yt.workingColorSpace){yt.workingToColorSpace(Bn.copy(this),t);const i=Bn.r,s=Bn.g,o=Bn.b,c=Math.max(i,s,o),u=Math.min(i,s,o);let d,h;const p=(u+c)/2;if(u===c)d=0,h=0;else{const _=c-u;switch(h=p<=.5?_/(c+u):_/(2-c-u),c){case i:d=(s-o)/_+(s<o?6:0);break;case s:d=(o-i)/_+2;break;case o:d=(i-s)/_+4;break}d/=6}return e.h=d,e.s=h,e.l=p,e}getRGB(e,t=yt.workingColorSpace){return yt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=zn){yt.workingToColorSpace(Bn.copy(this),e);const t=Bn.r,i=Bn.g,s=Bn.b;return e!==zn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(ds),this.setHSL(ds.h+e,ds.s+t,ds.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ds),e.getHSL($c);const i=Bd(ds.h,$c.h,t),s=Bd(ds.s,$c.s,t),o=Bd(ds.l,$c.l,t);return this.setHSL(i,s,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,o=e.elements;return this.r=o[0]*t+o[3]*i+o[6]*s,this.g=o[1]*t+o[4]*i+o[7]*s,this.b=o[2]*t+o[5]*i+o[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new pt;pt.NAMES=Dx;class nm{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new pt(e),this.near=t,this.far=i}clone(){return new nm(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _E extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cs,this.environmentIntensity=1,this.environmentRotation=new Cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const $i=new se,Dr=new se,qd=new se,Lr=new se,qa=new se,Ya=new se,A0=new se,Yd=new se,$d=new se,Kd=new se,Zd=new on,Jd=new on,Qd=new on;class Zi{constructor(e=new se,t=new se,i=new se){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),$i.subVectors(e,t),s.cross($i);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(e,t,i,s,o){$i.subVectors(s,t),Dr.subVectors(i,t),qd.subVectors(e,t);const c=$i.dot($i),u=$i.dot(Dr),d=$i.dot(qd),h=Dr.dot(Dr),p=Dr.dot(qd),_=c*h-u*u;if(_===0)return o.set(0,0,0),null;const g=1/_,y=(h*d-u*p)*g,E=(c*p-u*d)*g;return o.set(1-y-E,E,y)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Lr)===null?!1:Lr.x>=0&&Lr.y>=0&&Lr.x+Lr.y<=1}static getInterpolation(e,t,i,s,o,c,u,d){return this.getBarycoord(e,t,i,s,Lr)===null?(d.x=0,d.y=0,"z"in d&&(d.z=0),"w"in d&&(d.w=0),null):(d.setScalar(0),d.addScaledVector(o,Lr.x),d.addScaledVector(c,Lr.y),d.addScaledVector(u,Lr.z),d)}static getInterpolatedAttribute(e,t,i,s,o,c){return Zd.setScalar(0),Jd.setScalar(0),Qd.setScalar(0),Zd.fromBufferAttribute(e,t),Jd.fromBufferAttribute(e,i),Qd.fromBufferAttribute(e,s),c.setScalar(0),c.addScaledVector(Zd,o.x),c.addScaledVector(Jd,o.y),c.addScaledVector(Qd,o.z),c}static isFrontFacing(e,t,i,s){return $i.subVectors(i,t),Dr.subVectors(e,t),$i.cross(Dr).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $i.subVectors(this.c,this.b),Dr.subVectors(this.a,this.b),$i.cross(Dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Zi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Zi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,o){return Zi.getInterpolation(e,this.a,this.b,this.c,t,i,s,o)}containsPoint(e){return Zi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Zi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,o=this.c;let c,u;qa.subVectors(s,i),Ya.subVectors(o,i),Yd.subVectors(e,i);const d=qa.dot(Yd),h=Ya.dot(Yd);if(d<=0&&h<=0)return t.copy(i);$d.subVectors(e,s);const p=qa.dot($d),_=Ya.dot($d);if(p>=0&&_<=p)return t.copy(s);const g=d*_-p*h;if(g<=0&&d>=0&&p<=0)return c=d/(d-p),t.copy(i).addScaledVector(qa,c);Kd.subVectors(e,o);const y=qa.dot(Kd),E=Ya.dot(Kd);if(E>=0&&y<=E)return t.copy(o);const M=y*h-d*E;if(M<=0&&h>=0&&E<=0)return u=h/(h-E),t.copy(i).addScaledVector(Ya,u);const x=p*E-y*_;if(x<=0&&_-p>=0&&y-E>=0)return A0.subVectors(o,s),u=(_-p)/(_-p+(y-E)),t.copy(s).addScaledVector(A0,u);const S=1/(x+M+g);return c=M*S,u=g*S,t.copy(i).addScaledVector(qa,c).addScaledVector(Ya,u)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Bl{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(t===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let c=0,u=o.count;c<u;c++)e.isMesh===!0?e.getVertexPosition(c,Ki):Ki.fromBufferAttribute(o,c),Ki.applyMatrix4(e.matrixWorld),this.expandByPoint(Ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kc.copy(i.boundingBox)),Kc.applyMatrix4(e.matrixWorld),this.union(Kc)}const s=e.children;for(let o=0,c=s.length;o<c;o++)this.expandByObject(s[o],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ki),Ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(cl),Zc.subVectors(this.max,cl),$a.subVectors(e.a,cl),Ka.subVectors(e.b,cl),Za.subVectors(e.c,cl),hs.subVectors(Ka,$a),ps.subVectors(Za,Ka),qs.subVectors($a,Za);let t=[0,-hs.z,hs.y,0,-ps.z,ps.y,0,-qs.z,qs.y,hs.z,0,-hs.x,ps.z,0,-ps.x,qs.z,0,-qs.x,-hs.y,hs.x,0,-ps.y,ps.x,0,-qs.y,qs.x,0];return!eh(t,$a,Ka,Za,Zc)||(t=[1,0,0,0,1,0,0,0,1],!eh(t,$a,Ka,Za,Zc))?!1:(Jc.crossVectors(hs,ps),t=[Jc.x,Jc.y,Jc.z],eh(t,$a,Ka,Za,Zc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ir=[new se,new se,new se,new se,new se,new se,new se,new se],Ki=new se,Kc=new Bl,$a=new se,Ka=new se,Za=new se,hs=new se,ps=new se,qs=new se,cl=new se,Zc=new se,Jc=new se,Ys=new se;function eh(a,e,t,i,s){for(let o=0,c=a.length-3;o<=c;o+=3){Ys.fromArray(a,o);const u=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),d=e.dot(Ys),h=t.dot(Ys),p=i.dot(Ys);if(Math.max(-Math.max(d,h,p),Math.min(d,h,p))>u)return!1}return!0}const mn=new se,Qc=new Et;let vE=0;class mr extends ma{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vE++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=h0,this.updateRanges=[],this.gpuType=fr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Qc.fromBufferAttribute(this,t),Qc.applyMatrix3(e),this.setXY(t,Qc.x,Qc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix3(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyMatrix4(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.applyNormalMatrix(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)mn.fromBufferAttribute(this,t),mn.transformDirection(e),this.setXYZ(t,mn.x,mn.y,mn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ol(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=ni(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ol(t,this.array)),t}setX(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ol(t,this.array)),t}setY(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ol(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ol(t,this.array)),t}setW(e,t){return this.normalized&&(t=ni(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),i=ni(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),i=ni(i,this.array),s=ni(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,o){return e*=this.itemSize,this.normalized&&(t=ni(t,this.array),i=ni(i,this.array),s=ni(s,this.array),o=ni(o,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==h0&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Lx extends mr{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ix extends mr{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class dn extends mr{constructor(e,t,i){super(new Float32Array(e),t,i)}}const xE=new Bl,ul=new se,th=new se;class im{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):xE.setFromPoints(e).getCenter(i);let s=0;for(let o=0,c=e.length;o<c;o++)s=Math.max(s,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ul.subVectors(e,this.center);const t=ul.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ul,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ul.copy(e.center).add(th)),this.expandByPoint(ul.copy(e.center).sub(th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let yE=0;const Li=new fn,nh=new Ln,Ja=new se,mi=new Bl,fl=new Bl,Tn=new se;class wi extends ma{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yE++}),this.uuid=kl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Q1(e)?Ix:Lx)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new ct().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Li.makeRotationFromQuaternion(e),this.applyMatrix4(Li),this}rotateX(e){return Li.makeRotationX(e),this.applyMatrix4(Li),this}rotateY(e){return Li.makeRotationY(e),this.applyMatrix4(Li),this}rotateZ(e){return Li.makeRotationZ(e),this.applyMatrix4(Li),this}translate(e,t,i){return Li.makeTranslation(e,t,i),this.applyMatrix4(Li),this}scale(e,t,i){return Li.makeScale(e,t,i),this.applyMatrix4(Li),this}lookAt(e){return nh.lookAt(e),nh.updateMatrix(),this.applyMatrix4(nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ja).negate(),this.translate(Ja.x,Ja.y,Ja.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,o=e.length;s<o;s++){const c=e[s];i.push(c.x,c.y,c.z||0)}this.setAttribute("position",new dn(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const o=e[s];t.setXYZ(s,o.x,o.y,o.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const o=t[i];mi.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&wt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new im);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){wt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const i=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let o=0,c=t.length;o<c;o++){const u=t[o];fl.setFromBufferAttribute(u),this.morphTargetsRelative?(Tn.addVectors(mi.min,fl.min),mi.expandByPoint(Tn),Tn.addVectors(mi.max,fl.max),mi.expandByPoint(Tn)):(mi.expandByPoint(fl.min),mi.expandByPoint(fl.max))}mi.getCenter(i);let s=0;for(let o=0,c=e.count;o<c;o++)Tn.fromBufferAttribute(e,o),s=Math.max(s,i.distanceToSquared(Tn));if(t)for(let o=0,c=t.length;o<c;o++){const u=t[o],d=this.morphTargetsRelative;for(let h=0,p=u.count;h<p;h++)Tn.fromBufferAttribute(u,h),d&&(Ja.fromBufferAttribute(e,h),Tn.add(Ja)),s=Math.max(s,i.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&wt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){wt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,o=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mr(new Float32Array(4*i.count),4));const c=this.getAttribute("tangent"),u=[],d=[];for(let T=0;T<i.count;T++)u[T]=new se,d[T]=new se;const h=new se,p=new se,_=new se,g=new Et,y=new Et,E=new Et,M=new se,x=new se;function S(T,P,k){h.fromBufferAttribute(i,T),p.fromBufferAttribute(i,P),_.fromBufferAttribute(i,k),g.fromBufferAttribute(o,T),y.fromBufferAttribute(o,P),E.fromBufferAttribute(o,k),p.sub(h),_.sub(h),y.sub(g),E.sub(g);const F=1/(y.x*E.y-E.x*y.y);isFinite(F)&&(M.copy(p).multiplyScalar(E.y).addScaledVector(_,-y.y).multiplyScalar(F),x.copy(_).multiplyScalar(y.x).addScaledVector(p,-E.x).multiplyScalar(F),u[T].add(M),u[P].add(M),u[k].add(M),d[T].add(x),d[P].add(x),d[k].add(x))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let T=0,P=w.length;T<P;++T){const k=w[T],F=k.start,z=k.count;for(let $=F,Q=F+z;$<Q;$+=3)S(e.getX($+0),e.getX($+1),e.getX($+2))}const R=new se,C=new se,L=new se,D=new se;function I(T){L.fromBufferAttribute(s,T),D.copy(L);const P=u[T];R.copy(P),R.sub(L.multiplyScalar(L.dot(P))).normalize(),C.crossVectors(D,P);const F=C.dot(d[T])<0?-1:1;c.setXYZW(T,R.x,R.y,R.z,F)}for(let T=0,P=w.length;T<P;++T){const k=w[T],F=k.start,z=k.count;for(let $=F,Q=F+z;$<Q;$+=3)I(e.getX($+0)),I(e.getX($+1)),I(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mr(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let g=0,y=i.count;g<y;g++)i.setXYZ(g,0,0,0);const s=new se,o=new se,c=new se,u=new se,d=new se,h=new se,p=new se,_=new se;if(e)for(let g=0,y=e.count;g<y;g+=3){const E=e.getX(g+0),M=e.getX(g+1),x=e.getX(g+2);s.fromBufferAttribute(t,E),o.fromBufferAttribute(t,M),c.fromBufferAttribute(t,x),p.subVectors(c,o),_.subVectors(s,o),p.cross(_),u.fromBufferAttribute(i,E),d.fromBufferAttribute(i,M),h.fromBufferAttribute(i,x),u.add(p),d.add(p),h.add(p),i.setXYZ(E,u.x,u.y,u.z),i.setXYZ(M,d.x,d.y,d.z),i.setXYZ(x,h.x,h.y,h.z)}else for(let g=0,y=t.count;g<y;g+=3)s.fromBufferAttribute(t,g+0),o.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),p.subVectors(c,o),_.subVectors(s,o),p.cross(_),i.setXYZ(g+0,p.x,p.y,p.z),i.setXYZ(g+1,p.x,p.y,p.z),i.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tn.fromBufferAttribute(e,t),Tn.normalize(),e.setXYZ(t,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function e(u,d){const h=u.array,p=u.itemSize,_=u.normalized,g=new h.constructor(d.length*p);let y=0,E=0;for(let M=0,x=d.length;M<x;M++){u.isInterleavedBufferAttribute?y=d[M]*u.data.stride+u.offset:y=d[M]*p;for(let S=0;S<p;S++)g[E++]=h[y++]}return new mr(g,p,_)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wi,i=this.index.array,s=this.attributes;for(const u in s){const d=s[u],h=e(d,i);t.setAttribute(u,h)}const o=this.morphAttributes;for(const u in o){const d=[],h=o[u];for(let p=0,_=h.length;p<_;p++){const g=h[p],y=e(g,i);d.push(y)}t.morphAttributes[u]=d}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let u=0,d=c.length;u<d;u++){const h=c[u];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const d=this.parameters;for(const h in d)d[h]!==void 0&&(e[h]=d[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const d in i){const h=i[d];e.data.attributes[d]=h.toJSON(e.data)}const s={};let o=!1;for(const d in this.morphAttributes){const h=this.morphAttributes[d],p=[];for(let _=0,g=h.length;_<g;_++){const y=h[_];p.push(y.toJSON(e.data))}p.length>0&&(s[d]=p,o=!0)}o&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const u=this.boundingSphere;return u!==null&&(e.data.boundingSphere=u.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const h in s){const p=s[h];this.setAttribute(h,p.clone(t))}const o=e.morphAttributes;for(const h in o){const p=[],_=o[h];for(let g=0,y=_.length;g<y;g++)p.push(_[g].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let h=0,p=c.length;h<p;h++){const _=c[h];this.addGroup(_.start,_.count,_.materialIndex)}const u=e.boundingBox;u!==null&&(this.boundingBox=u.clone());const d=e.boundingSphere;return d!==null&&(this.boundingSphere=d.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}let SE=0;class zl extends ma{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:SE++}),this.uuid=kl(),this.name="",this.type="Material",this.blending=lo,this.side=As,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dh,this.blendDst=Lh,this.blendEquation=ta,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=d0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ga,this.stencilZFail=Ga,this.stencilZPass=Ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==lo&&(i.blending=this.blending),this.side!==As&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Dh&&(i.blendSrc=this.blendSrc),this.blendDst!==Lh&&(i.blendDst=this.blendDst),this.blendEquation!==ta&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==d0&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ga&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ga&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ga&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.allowOverride===!1&&(i.allowOverride=!1),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(o){const c=[];for(const u in o){const d=o[u];delete d.metadata,c.push(d)}return c}if(t){const o=s(e.textures),c=s(e.images);o.length>0&&(i.textures=o),c.length>0&&(i.images=c)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let o=0;o!==s;++o)i[o]=t[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ur=new se,ih=new se,eu=new se,ms=new se,rh=new se,tu=new se,sh=new se;class ME{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ur.copy(this.origin).addScaledVector(this.direction,t),Ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){ih.copy(e).add(t).multiplyScalar(.5),eu.copy(t).sub(e).normalize(),ms.copy(this.origin).sub(ih);const o=e.distanceTo(t)*.5,c=-this.direction.dot(eu),u=ms.dot(this.direction),d=-ms.dot(eu),h=ms.lengthSq(),p=Math.abs(1-c*c);let _,g,y,E;if(p>0)if(_=c*d-u,g=c*u-d,E=o*p,_>=0)if(g>=-E)if(g<=E){const M=1/p;_*=M,g*=M,y=_*(_+c*g+2*u)+g*(c*_+g+2*d)+h}else g=o,_=Math.max(0,-(c*g+u)),y=-_*_+g*(g+2*d)+h;else g=-o,_=Math.max(0,-(c*g+u)),y=-_*_+g*(g+2*d)+h;else g<=-E?(_=Math.max(0,-(-c*o+u)),g=_>0?-o:Math.min(Math.max(-o,-d),o),y=-_*_+g*(g+2*d)+h):g<=E?(_=0,g=Math.min(Math.max(-o,-d),o),y=g*(g+2*d)+h):(_=Math.max(0,-(c*o+u)),g=_>0?o:Math.min(Math.max(-o,-d),o),y=-_*_+g*(g+2*d)+h);else g=c>0?-o:o,_=Math.max(0,-(c*g+u)),y=-_*_+g*(g+2*d)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(ih).addScaledVector(eu,g),y}intersectSphere(e,t){Ur.subVectors(e.center,this.origin);const i=Ur.dot(this.direction),s=Ur.dot(Ur)-i*i,o=e.radius*e.radius;if(s>o)return null;const c=Math.sqrt(o-s),u=i-c,d=i+c;return d<0?null:u<0?this.at(d,t):this.at(u,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,o,c,u,d;const h=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,g=this.origin;return h>=0?(i=(e.min.x-g.x)*h,s=(e.max.x-g.x)*h):(i=(e.max.x-g.x)*h,s=(e.min.x-g.x)*h),p>=0?(o=(e.min.y-g.y)*p,c=(e.max.y-g.y)*p):(o=(e.max.y-g.y)*p,c=(e.min.y-g.y)*p),i>c||o>s||((o>i||isNaN(i))&&(i=o),(c<s||isNaN(s))&&(s=c),_>=0?(u=(e.min.z-g.z)*_,d=(e.max.z-g.z)*_):(u=(e.max.z-g.z)*_,d=(e.min.z-g.z)*_),i>d||u>s)||((u>i||i!==i)&&(i=u),(d<s||s!==s)&&(s=d),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ur)!==null}intersectTriangle(e,t,i,s,o){rh.subVectors(t,e),tu.subVectors(i,e),sh.crossVectors(rh,tu);let c=this.direction.dot(sh),u;if(c>0){if(s)return null;u=1}else if(c<0)u=-1,c=-c;else return null;ms.subVectors(this.origin,e);const d=u*this.direction.dot(tu.crossVectors(ms,tu));if(d<0)return null;const h=u*this.direction.dot(rh.cross(ms));if(h<0||d+h>c)return null;const p=-u*ms.dot(sh);return p<0?null:this.at(p/c,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Fl extends zl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.combine=px,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const C0=new fn,$s=new ME,nu=new im,R0=new se,iu=new se,ru=new se,su=new se,ah=new se,au=new se,P0=new se,ou=new se;class kt extends Ln{constructor(e=new wi,t=new Fl){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,c=s.length;o<c;o++){const u=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[u]=o}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,o=i.morphAttributes.position,c=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const u=this.morphTargetInfluences;if(o&&u){au.set(0,0,0);for(let d=0,h=o.length;d<h;d++){const p=u[d],_=o[d];p!==0&&(ah.fromBufferAttribute(_,e),c?au.addScaledVector(ah,p):au.addScaledVector(ah.sub(t),p))}t.add(au)}return t}raycast(e,t){const i=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),nu.copy(i.boundingSphere),nu.applyMatrix4(o),$s.copy(e.ray).recast(e.near),!(nu.containsPoint($s.origin)===!1&&($s.intersectSphere(nu,R0)===null||$s.origin.distanceToSquared(R0)>(e.far-e.near)**2))&&(C0.copy(o).invert(),$s.copy(e.ray).applyMatrix4(C0),!(i.boundingBox!==null&&$s.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$s)))}_computeIntersections(e,t,i){let s;const o=this.geometry,c=this.material,u=o.index,d=o.attributes.position,h=o.attributes.uv,p=o.attributes.uv1,_=o.attributes.normal,g=o.groups,y=o.drawRange;if(u!==null)if(Array.isArray(c))for(let E=0,M=g.length;E<M;E++){const x=g[E],S=c[x.materialIndex],w=Math.max(x.start,y.start),R=Math.min(u.count,Math.min(x.start+x.count,y.start+y.count));for(let C=w,L=R;C<L;C+=3){const D=u.getX(C),I=u.getX(C+1),T=u.getX(C+2);s=lu(this,S,e,i,h,p,_,D,I,T),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const E=Math.max(0,y.start),M=Math.min(u.count,y.start+y.count);for(let x=E,S=M;x<S;x+=3){const w=u.getX(x),R=u.getX(x+1),C=u.getX(x+2);s=lu(this,c,e,i,h,p,_,w,R,C),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}else if(d!==void 0)if(Array.isArray(c))for(let E=0,M=g.length;E<M;E++){const x=g[E],S=c[x.materialIndex],w=Math.max(x.start,y.start),R=Math.min(d.count,Math.min(x.start+x.count,y.start+y.count));for(let C=w,L=R;C<L;C+=3){const D=C,I=C+1,T=C+2;s=lu(this,S,e,i,h,p,_,D,I,T),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=x.materialIndex,t.push(s))}}else{const E=Math.max(0,y.start),M=Math.min(d.count,y.start+y.count);for(let x=E,S=M;x<S;x+=3){const w=x,R=x+1,C=x+2;s=lu(this,c,e,i,h,p,_,w,R,C),s&&(s.faceIndex=Math.floor(x/3),t.push(s))}}}}function EE(a,e,t,i,s,o,c,u){let d;if(e.side===li?d=i.intersectTriangle(c,o,s,!0,u):d=i.intersectTriangle(s,o,c,e.side===As,u),d===null)return null;ou.copy(u),ou.applyMatrix4(a.matrixWorld);const h=t.ray.origin.distanceTo(ou);return h<t.near||h>t.far?null:{distance:h,point:ou.clone(),object:a}}function lu(a,e,t,i,s,o,c,u,d,h){a.getVertexPosition(u,iu),a.getVertexPosition(d,ru),a.getVertexPosition(h,su);const p=EE(a,e,t,i,iu,ru,su,P0);if(p){const _=new se;Zi.getBarycoord(P0,iu,ru,su,_),s&&(p.uv=Zi.getInterpolatedAttribute(s,u,d,h,_,new Et)),o&&(p.uv1=Zi.getInterpolatedAttribute(o,u,d,h,_,new Et)),c&&(p.normal=Zi.getInterpolatedAttribute(c,u,d,h,_,new se),p.normal.dot(i.direction)>0&&p.normal.multiplyScalar(-1));const g={a:u,b:d,c:h,normal:new se,materialIndex:0};Zi.getNormal(iu,ru,su,g.normal),p.face=g,p.barycoord=_}return p}class TE extends Dn{constructor(e=null,t=1,i=1,s,o,c,u,d,h=Pn,p=Pn,_,g){super(null,c,u,d,h,p,s,o,_,g),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const oh=new se,wE=new se,bE=new ct;class ea{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=oh.subVectors(i,t).cross(wE.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(oh),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/o;return i===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(s,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bE.getNormalMatrix(e),s=this.coplanarPoint(oh).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ks=new im,AE=new Et(.5,.5),cu=new se;class rm{constructor(e=new ea,t=new ea,i=new ea,s=new ea,o=new ea,c=new ea){this.planes=[e,t,i,s,o,c]}set(e,t,i,s,o,c){const u=this.planes;return u[0].copy(e),u[1].copy(t),u[2].copy(i),u[3].copy(s),u[4].copy(o),u[5].copy(c),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=dr,i=!1){const s=this.planes,o=e.elements,c=o[0],u=o[1],d=o[2],h=o[3],p=o[4],_=o[5],g=o[6],y=o[7],E=o[8],M=o[9],x=o[10],S=o[11],w=o[12],R=o[13],C=o[14],L=o[15];if(s[0].setComponents(h-c,y-p,S-E,L-w).normalize(),s[1].setComponents(h+c,y+p,S+E,L+w).normalize(),s[2].setComponents(h+u,y+_,S+M,L+R).normalize(),s[3].setComponents(h-u,y-_,S-M,L-R).normalize(),i)s[4].setComponents(d,g,x,C).normalize(),s[5].setComponents(h-d,y-g,S-x,L-C).normalize();else if(s[4].setComponents(h-d,y-g,S-x,L-C).normalize(),t===dr)s[5].setComponents(h+d,y+g,S+x,L+C).normalize();else if(t===Il)s[5].setComponents(d,g,x,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){Ks.center.set(0,0,0);const t=AE.distanceTo(e.center);return Ks.radius=.7071067811865476+t,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let o=0;o<6;o++)if(t[o].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(cu.x=s.normal.x>0?e.max.x:e.min.x,cu.y=s.normal.y>0?e.max.y:e.min.y,cu.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(cu)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ux extends Dn{constructor(e=[],t=fa,i,s,o,c,u,d,h,p){super(e,t,i,s,o,c,u,d,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Fx extends Dn{constructor(e,t,i,s,o,c,u,d,h){super(e,t,i,s,o,c,u,d,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vo extends Dn{constructor(e,t,i=_r,s,o,c,u=Pn,d=Pn,h,p=Xr,_=1){if(p!==Xr&&p!==aa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:_};super(g,s,o,c,u,d,p,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new tm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class CE extends vo{constructor(e,t=_r,i=fa,s,o,c=Pn,u=Pn,d,h=Xr){const p={width:e,height:e,depth:1},_=[p,p,p,p,p,p];super(e,e,t,i,s,o,c,u,d,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ox extends Dn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vl extends wi{constructor(e=1,t=1,i=1,s=1,o=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:o,depthSegments:c};const u=this;s=Math.floor(s),o=Math.floor(o),c=Math.floor(c);const d=[],h=[],p=[],_=[];let g=0,y=0;E("z","y","x",-1,-1,i,t,e,c,o,0),E("z","y","x",1,-1,i,t,-e,c,o,1),E("x","z","y",1,1,e,i,t,s,c,2),E("x","z","y",1,-1,e,i,-t,s,c,3),E("x","y","z",1,-1,e,t,i,s,o,4),E("x","y","z",-1,-1,e,t,-i,s,o,5),this.setIndex(d),this.setAttribute("position",new dn(h,3)),this.setAttribute("normal",new dn(p,3)),this.setAttribute("uv",new dn(_,2));function E(M,x,S,w,R,C,L,D,I,T,P){const k=C/I,F=L/T,z=C/2,$=L/2,Q=D/2,V=I+1,J=T+1;let j=0,K=0;const X=new se;for(let ee=0;ee<J;ee++){const O=ee*F-$;for(let ne=0;ne<V;ne++){const Le=ne*k-z;X[M]=Le*w,X[x]=O*R,X[S]=Q,h.push(X.x,X.y,X.z),X[M]=0,X[x]=0,X[S]=D>0?1:-1,p.push(X.x,X.y,X.z),_.push(ne/I),_.push(1-ee/T),j+=1}}for(let ee=0;ee<T;ee++)for(let O=0;O<I;O++){const ne=g+O+V*ee,Le=g+O+V*(ee+1),Ie=g+(O+1)+V*(ee+1),Ne=g+(O+1)+V*ee;d.push(ne,Le,Ne),d.push(Le,Ie,Ne),K+=6}u.addGroup(y,K,P),y+=K,g+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vl(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class sm extends wi{constructor(e=1,t=1,i=4,s=8,o=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:s,heightSegments:o},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),o=Math.max(1,Math.floor(o));const c=[],u=[],d=[],h=[],p=t/2,_=Math.PI/2*e,g=t,y=2*_+g,E=i*2+o,M=s+1,x=new se,S=new se;for(let w=0;w<=E;w++){let R=0,C=0,L=0,D=0;if(w<=i){const P=w/i,k=P*Math.PI/2;C=-p-e*Math.cos(k),L=e*Math.sin(k),D=-e*Math.cos(k),R=P*_}else if(w<=i+o){const P=(w-i)/o;C=-p+P*t,L=e,D=0,R=_+P*g}else{const P=(w-i-o)/i,k=P*Math.PI/2;C=p+e*Math.sin(k),L=e*Math.cos(k),D=e*Math.sin(k),R=_+g+P*_}const I=Math.max(0,Math.min(1,R/y));let T=0;w===0?T=.5/s:w===E&&(T=-.5/s);for(let P=0;P<=s;P++){const k=P/s,F=k*Math.PI*2,z=Math.sin(F),$=Math.cos(F);S.x=-L*$,S.y=C,S.z=L*z,u.push(S.x,S.y,S.z),x.set(-L*$,D,L*z),x.normalize(),d.push(x.x,x.y,x.z),h.push(k+T,I)}if(w>0){const P=(w-1)*M;for(let k=0;k<s;k++){const F=P+k,z=P+k+1,$=w*M+k,Q=w*M+k+1;c.push(F,z,$),c.push(z,Q,$)}}}this.setIndex(c),this.setAttribute("position",new dn(u,3)),this.setAttribute("normal",new dn(d,3)),this.setAttribute("uv",new dn(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sm(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}}class am extends wi{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const o=[],c=[],u=[],d=[],h=new se,p=new Et;c.push(0,0,0),u.push(0,0,1),d.push(.5,.5);for(let _=0,g=3;_<=t;_++,g+=3){const y=i+_/t*s;h.x=e*Math.cos(y),h.y=e*Math.sin(y),c.push(h.x,h.y,h.z),u.push(0,0,1),p.x=(c[g]/e+1)/2,p.y=(c[g+1]/e+1)/2,d.push(p.x,p.y)}for(let _=1;_<=t;_++)o.push(_,_+1,0);this.setIndex(o),this.setAttribute("position",new dn(c,3)),this.setAttribute("normal",new dn(u,3)),this.setAttribute("uv",new dn(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new am(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Br extends wi{constructor(e=1,t=1,i=1,s=32,o=1,c=!1,u=0,d=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:o,openEnded:c,thetaStart:u,thetaLength:d};const h=this;s=Math.floor(s),o=Math.floor(o);const p=[],_=[],g=[],y=[];let E=0;const M=[],x=i/2;let S=0;w(),c===!1&&(e>0&&R(!0),t>0&&R(!1)),this.setIndex(p),this.setAttribute("position",new dn(_,3)),this.setAttribute("normal",new dn(g,3)),this.setAttribute("uv",new dn(y,2));function w(){const C=new se,L=new se;let D=0;const I=(t-e)/i;for(let T=0;T<=o;T++){const P=[],k=T/o,F=k*(t-e)+e;for(let z=0;z<=s;z++){const $=z/s,Q=$*d+u,V=Math.sin(Q),J=Math.cos(Q);L.x=F*V,L.y=-k*i+x,L.z=F*J,_.push(L.x,L.y,L.z),C.set(V,I,J).normalize(),g.push(C.x,C.y,C.z),y.push($,1-k),P.push(E++)}M.push(P)}for(let T=0;T<s;T++)for(let P=0;P<o;P++){const k=M[P][T],F=M[P+1][T],z=M[P+1][T+1],$=M[P][T+1];(e>0||P!==0)&&(p.push(k,F,$),D+=3),(t>0||P!==o-1)&&(p.push(F,z,$),D+=3)}h.addGroup(S,D,0),S+=D}function R(C){const L=E,D=new Et,I=new se;let T=0;const P=C===!0?e:t,k=C===!0?1:-1;for(let z=1;z<=s;z++)_.push(0,x*k,0),g.push(0,k,0),y.push(.5,.5),E++;const F=E;for(let z=0;z<=s;z++){const Q=z/s*d+u,V=Math.cos(Q),J=Math.sin(Q);I.x=P*J,I.y=x*k,I.z=P*V,_.push(I.x,I.y,I.z),g.push(0,k,0),D.x=V*.5+.5,D.y=J*.5*k+.5,y.push(D.x,D.y),E++}for(let z=0;z<s;z++){const $=L+z,Q=F+z;C===!0?p.push(Q,Q+1,$):p.push(Q+1,Q,$),T+=3}h.addGroup(S,T,C===!0?1:2),S+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Br(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class om extends Br{constructor(e=1,t=1,i=32,s=1,o=!1,c=0,u=Math.PI*2){super(0,e,t,i,s,o,c,u),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:c,thetaLength:u}}static fromJSON(e){return new om(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ha extends wi{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const o=e/2,c=t/2,u=Math.floor(i),d=Math.floor(s),h=u+1,p=d+1,_=e/u,g=t/d,y=[],E=[],M=[],x=[];for(let S=0;S<p;S++){const w=S*g-c;for(let R=0;R<h;R++){const C=R*_-o;E.push(C,-w,0),M.push(0,0,1),x.push(R/u),x.push(1-S/d)}}for(let S=0;S<d;S++)for(let w=0;w<u;w++){const R=w+h*S,C=w+h*(S+1),L=w+1+h*(S+1),D=w+1+h*S;y.push(R,C,D),y.push(C,L,D)}this.setIndex(y),this.setAttribute("position",new dn(E,3)),this.setAttribute("normal",new dn(M,3)),this.setAttribute("uv",new dn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ha(e.width,e.height,e.widthSegments,e.heightSegments)}}class xo extends wi{constructor(e=1,t=32,i=16,s=0,o=Math.PI*2,c=0,u=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:o,thetaStart:c,thetaLength:u},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const d=Math.min(c+u,Math.PI);let h=0;const p=[],_=new se,g=new se,y=[],E=[],M=[],x=[];for(let S=0;S<=i;S++){const w=[],R=S/i;let C=0;S===0&&c===0?C=.5/t:S===i&&d===Math.PI&&(C=-.5/t);for(let L=0;L<=t;L++){const D=L/t;_.x=-e*Math.cos(s+D*o)*Math.sin(c+R*u),_.y=e*Math.cos(c+R*u),_.z=e*Math.sin(s+D*o)*Math.sin(c+R*u),E.push(_.x,_.y,_.z),g.copy(_).normalize(),M.push(g.x,g.y,g.z),x.push(D+C,1-R),w.push(h++)}p.push(w)}for(let S=0;S<i;S++)for(let w=0;w<t;w++){const R=p[S][w+1],C=p[S][w],L=p[S+1][w],D=p[S+1][w+1];(S!==0||c>0)&&y.push(R,C,D),(S!==i-1||d<Math.PI)&&y.push(C,L,D)}this.setIndex(y),this.setAttribute("position",new dn(E,3)),this.setAttribute("normal",new dn(M,3)),this.setAttribute("uv",new dn(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function yo(a){const e={};for(const t in a){e[t]={};for(const i in a[t]){const s=a[t][i];if(N0(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(N0(s[0])){const o=[];for(let c=0,u=s.length;c<u;c++)o[c]=s[c].clone();e[t][i]=o}else e[t][i]=s.slice();else e[t][i]=s}}return e}function qn(a){const e={};for(let t=0;t<a.length;t++){const i=yo(a[t]);for(const s in i)e[s]=i[s]}return e}function N0(a){return a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)}function RE(a){const e=[];for(let t=0;t<a.length;t++)e.push(a[t].clone());return e}function kx(a){const e=a.getRenderTarget();return e===null?a.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:yt.workingColorSpace}const PE={clone:yo,merge:qn};var NE=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,DE=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class vr extends zl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=NE,this.fragmentShader=DE,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=RE(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const c=this.uniforms[s].value;c&&c.isTexture?t.uniforms[s]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[s]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[s]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[s]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[s]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[s]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[s]={type:"m4",value:c.toArray()}:t.uniforms[s]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class LE extends vr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class xr extends zl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xp,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class lm extends xr{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class IE extends zl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class UE extends zl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const lh={enabled:!1,files:{},add:function(a,e){this.enabled!==!1&&(D0(a)||(this.files[a]=e))},get:function(a){if(this.enabled!==!1&&!D0(a))return this.files[a]},remove:function(a){delete this.files[a]},clear:function(){this.files={}}};function D0(a){try{const e=a.slice(a.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class FE{constructor(e,t,i){const s=this;let o=!1,c=0,u=0,d;const h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(p){u++,o===!1&&s.onStart!==void 0&&s.onStart(p,c,u),o=!0},this.itemEnd=function(p){c++,s.onProgress!==void 0&&s.onProgress(p,c,u),c===u&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return d?d(p):p},this.setURLModifier=function(p){return d=p,this},this.addHandler=function(p,_){return h.push(p,_),this},this.removeHandler=function(p){const _=h.indexOf(p);return _!==-1&&h.splice(_,2),this},this.getHandler=function(p){for(let _=0,g=h.length;_<g;_+=2){const y=h[_],E=h[_+1];if(y.global&&(y.lastIndex=0),y.test(p))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const OE=new FE;class cm{constructor(e){this.manager=e!==void 0?e:OE,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const i=this;return new Promise(function(s,o){i.load(e,s,t,o)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}}cm.DEFAULT_MATERIAL_NAME="__DEFAULT";const Qa=new WeakMap;class kE extends cm{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const o=this,c=lh.get(`image:${e}`);if(c!==void 0){if(c.complete===!0)o.manager.itemStart(e),setTimeout(function(){t&&t(c),o.manager.itemEnd(e)},0);else{let _=Qa.get(c);_===void 0&&(_=[],Qa.set(c,_)),_.push({onLoad:t,onError:s})}return c}const u=Ul("img");function d(){p(),t&&t(this);const _=Qa.get(this)||[];for(let g=0;g<_.length;g++){const y=_[g];y.onLoad&&y.onLoad(this)}Qa.delete(this),o.manager.itemEnd(e)}function h(_){p(),s&&s(_),lh.remove(`image:${e}`);const g=Qa.get(this)||[];for(let y=0;y<g.length;y++){const E=g[y];E.onError&&E.onError(_)}Qa.delete(this),o.manager.itemError(e),o.manager.itemEnd(e)}function p(){u.removeEventListener("load",d,!1),u.removeEventListener("error",h,!1)}return u.addEventListener("load",d,!1),u.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(u.crossOrigin=this.crossOrigin),lh.add(`image:${e}`,u),o.manager.itemStart(e),u.src=e,u}}class BE extends cm{constructor(e){super(e)}load(e,t,i,s){const o=new Dn,c=new kE(this.manager);return c.setCrossOrigin(this.crossOrigin),c.setPath(this.path),c.load(e,function(u){o.image=u,o.needsUpdate=!0,t!==void 0&&t(o)},i,s),o}}class Bx extends Ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}dispose(){this.dispatchEvent({type:"dispose"})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class zE extends Bx{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new pt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const ch=new fn,L0=new se,I0=new se;class VE{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new fn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rm,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new on(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;L0.setFromMatrixPosition(e.matrixWorld),t.position.copy(L0),I0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(I0),t.updateMatrixWorld(),ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===Il||t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ch)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const uu=new se,fu=new So,sr=new se;class zx extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fn,this.projectionMatrix=new fn,this.projectionMatrixInverse=new fn,this.coordinateSystem=dr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uu,fu,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,fu,sr.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(uu,fu,sr),sr.x===1&&sr.y===1&&sr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uu,fu,sr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const gs=new se,U0=new Et,F0=new Et;class Ui extends zx{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Sp*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(kd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Sp*2*Math.atan(Math.tan(kd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(gs.x,gs.y).multiplyScalar(-e/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(gs.x,gs.y).multiplyScalar(-e/gs.z)}getViewSize(e,t){return this.getViewBounds(e,U0,F0),t.subVectors(F0,U0)}setViewOffset(e,t,i,s,o,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(kd*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,o=-.5*s;const c=this.view;if(this.view!==null&&this.view.enabled){const d=c.fullWidth,h=c.fullHeight;o+=c.offsetX*s/d,t-=c.offsetY*i/h,s*=c.width/d,i*=c.height/h}const u=this.filmOffset;u!==0&&(o+=e*u/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class um extends zx{constructor(e=-1,t=1,i=1,s=-1,o=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=o,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,o,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=o,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=i-e,c=i+e,u=s+t,d=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=h*this.view.offsetX,c=o+h*this.view.width,u-=p*this.view.offsetY,d=u-p*this.view.height}this.projectionMatrix.makeOrthographic(o,c,u,d,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class GE extends VE{constructor(){super(new um(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class O0 extends Bx{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ln.DEFAULT_UP),this.updateMatrix(),this.target=new Ln,this.shadow=new GE}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const eo=-90,to=1;class HE extends Ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ui(eo,to,e,t);s.layers=this.layers,this.add(s);const o=new Ui(eo,to,e,t);o.layers=this.layers,this.add(o);const c=new Ui(eo,to,e,t);c.layers=this.layers,this.add(c);const u=new Ui(eo,to,e,t);u.layers=this.layers,this.add(u);const d=new Ui(eo,to,e,t);d.layers=this.layers,this.add(d);const h=new Ui(eo,to,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,o,c,u,d]=t;for(const h of t)this.remove(h);if(e===dr)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),u.up.set(0,1,0),u.lookAt(0,0,1),d.up.set(0,1,0),d.lookAt(0,0,-1);else if(e===Il)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),u.up.set(0,-1,0),u.lookAt(0,0,1),d.up.set(0,-1,0),d.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,c,u,d,h,p]=this.children,_=e.getRenderTarget(),g=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const M=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,1,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,2,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(i,3,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(i,4,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=M,e.setRenderTarget(i,5,s),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(_,g,y),e.xr.enabled=E,i.texture.needsPMREMUpdate=!0}}class WE extends Ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const gm=class gm{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){const o=this.elements;return o[0]=e,o[2]=t,o[1]=i,o[3]=s,this}};gm.prototype.isMatrix2=!0;let k0=gm;function B0(a,e,t,i){const s=XE(i);switch(t){case bx:return a*e;case Cx:return a*e/s.components*s.byteLength;case Kp:return a*e/s.components*s.byteLength;case da:return a*e*2/s.components*s.byteLength;case Zp:return a*e*2/s.components*s.byteLength;case Ax:return a*e*3/s.components*s.byteLength;case Ji:return a*e*4/s.components*s.byteLength;case Jp:return a*e*4/s.components*s.byteLength;case xu:case yu:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case Su:case Mu:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Wh:case jh:return Math.max(a,16)*Math.max(e,8)/4;case Hh:case Xh:return Math.max(a,8)*Math.max(e,8)/2;case qh:case Yh:case Kh:case Zh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*8;case $h:case Nu:case Jh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case Qh:return Math.floor((a+3)/4)*Math.floor((e+3)/4)*16;case ep:return Math.floor((a+4)/5)*Math.floor((e+3)/4)*16;case tp:return Math.floor((a+4)/5)*Math.floor((e+4)/5)*16;case np:return Math.floor((a+5)/6)*Math.floor((e+4)/5)*16;case ip:return Math.floor((a+5)/6)*Math.floor((e+5)/6)*16;case rp:return Math.floor((a+7)/8)*Math.floor((e+4)/5)*16;case sp:return Math.floor((a+7)/8)*Math.floor((e+5)/6)*16;case ap:return Math.floor((a+7)/8)*Math.floor((e+7)/8)*16;case op:return Math.floor((a+9)/10)*Math.floor((e+4)/5)*16;case lp:return Math.floor((a+9)/10)*Math.floor((e+5)/6)*16;case cp:return Math.floor((a+9)/10)*Math.floor((e+7)/8)*16;case up:return Math.floor((a+9)/10)*Math.floor((e+9)/10)*16;case fp:return Math.floor((a+11)/12)*Math.floor((e+9)/10)*16;case dp:return Math.floor((a+11)/12)*Math.floor((e+11)/12)*16;case hp:case pp:case mp:return Math.ceil(a/4)*Math.ceil(e/4)*16;case gp:case _p:return Math.ceil(a/4)*Math.ceil(e/4)*8;case Du:case vp:return Math.ceil(a/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function XE(a){switch(a){case vi:case Mx:return{byteLength:1,components:1};case Dl:case Ex:case Wr:return{byteLength:2,components:1};case Yp:case $p:return{byteLength:2,components:4};case _r:case qp:case fr:return{byteLength:4,components:1};case Tx:case wx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${a}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xp}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vx(){let a=null,e=!1,t=null,i=null;function s(o,c){t(o,c),i=a.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&a!==null&&(i=a.requestAnimationFrame(s),e=!0)},stop:function(){a!==null&&a.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){t=o},setContext:function(o){a=o}}}function jE(a){const e=new WeakMap;function t(u,d){const h=u.array,p=u.usage,_=h.byteLength,g=a.createBuffer();a.bindBuffer(d,g),a.bufferData(d,h,p),u.onUploadCallback();let y;if(h instanceof Float32Array)y=a.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=a.HALF_FLOAT;else if(h instanceof Uint16Array)u.isFloat16BufferAttribute?y=a.HALF_FLOAT:y=a.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=a.SHORT;else if(h instanceof Uint32Array)y=a.UNSIGNED_INT;else if(h instanceof Int32Array)y=a.INT;else if(h instanceof Int8Array)y=a.BYTE;else if(h instanceof Uint8Array)y=a.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=a.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:u.version,size:_}}function i(u,d,h){const p=d.array,_=d.updateRanges;if(a.bindBuffer(h,u),_.length===0)a.bufferSubData(h,0,p);else{_.sort((y,E)=>y.start-E.start);let g=0;for(let y=1;y<_.length;y++){const E=_[g],M=_[y];M.start<=E.start+E.count+1?E.count=Math.max(E.count,M.start+M.count-E.start):(++g,_[g]=M)}_.length=g+1;for(let y=0,E=_.length;y<E;y++){const M=_[y];a.bufferSubData(h,M.start*p.BYTES_PER_ELEMENT,p,M.start,M.count)}d.clearUpdateRanges()}d.onUploadCallback()}function s(u){return u.isInterleavedBufferAttribute&&(u=u.data),e.get(u)}function o(u){u.isInterleavedBufferAttribute&&(u=u.data);const d=e.get(u);d&&(a.deleteBuffer(d.buffer),e.delete(u))}function c(u,d){if(u.isInterleavedBufferAttribute&&(u=u.data),u.isGLBufferAttribute){const p=e.get(u);(!p||p.version<u.version)&&e.set(u,{buffer:u.buffer,type:u.type,bytesPerElement:u.elementSize,version:u.version});return}const h=e.get(u);if(h===void 0)e.set(u,t(u,d));else if(h.version<u.version){if(h.size!==u.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,u,d),h.version=u.version}}return{get:s,remove:o,update:c}}var qE=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,YE=`#ifdef USE_ALPHAHASH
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
#endif`,$E=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,KE=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,JE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,QE=`#ifdef USE_AOMAP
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
#endif`,eT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tT=`#ifdef USE_BATCHING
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
#endif`,nT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,iT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,aT=`#ifdef USE_IRIDESCENCE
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
#endif`,oT=`#ifdef USE_BUMPMAP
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
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gT=`#define PI 3.141592653589793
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
} // validated`,_T=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vT=`vec3 transformedNormal = objectNormal;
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
#endif`,xT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ST=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,MT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ET="gl_FragColor = linearToOutputTexel( gl_FragColor );",TT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wT=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,bT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,AT=`#ifdef USE_ENVMAP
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
#endif`,CT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,RT=`#ifdef USE_ENVMAP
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
#endif`,PT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,LT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,IT=`#ifdef USE_GRADIENTMAP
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
}`,UT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,FT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,OT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kT=`uniform bool receiveShadow;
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
#endif
#include <lightprobes_pars_fragment>`,BT=`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
#endif`,zT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,VT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,GT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,HT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,WT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
#endif`,XT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
	vec3 f0 = material.specularColorBlended;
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
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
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
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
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
}`,jT=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,qT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,YT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$T=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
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
#endif`,KT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ZT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,JT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,QT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ew=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,iw=`#if defined( USE_POINTS_UV )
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
#endif`,rw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ow=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cw=`#ifdef USE_MORPHTARGETS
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
#endif`,uw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gw=`#ifdef USE_NORMALMAP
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
#endif`,_w=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ew=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ww=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Aw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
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
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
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
#endif`,Pw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,Dw=`float getShadowMask() {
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
}`,Lw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iw=`#ifdef USE_SKINNING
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
#endif`,Uw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fw=`#ifdef USE_SKINNING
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
#endif`,Ow=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kw=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zw=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vw=`#ifdef USE_TRANSMISSION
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
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Gw=`#ifdef USE_TRANSMISSION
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
#endif`,Hw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yw=`uniform sampler2D t2D;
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
}`,$w=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kw=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qw=`#include <common>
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
}`,eb=`#if DEPTH_PACKING == 3200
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
}`,tb=`#define DISTANCE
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
}`,nb=`#define DISTANCE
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
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sb=`uniform float scale;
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
}`,ab=`uniform vec3 diffuse;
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
}`,ob=`#include <common>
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
}`,lb=`uniform vec3 diffuse;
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
}`,cb=`#define LAMBERT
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
}`,ub=`#define LAMBERT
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
#include <cube_uv_reflection_fragment>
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
}`,fb=`#define MATCAP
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
}`,db=`#define MATCAP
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
}`,hb=`#define NORMAL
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
}`,pb=`#define NORMAL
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
}`,mb=`#define PHONG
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
}`,gb=`#define PHONG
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
#include <cube_uv_reflection_fragment>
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
}`,_b=`#define STANDARD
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
}`,vb=`#define STANDARD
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
}`,xb=`#define TOON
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
}`,yb=`#define TOON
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
}`,Sb=`uniform float size;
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
}`,Mb=`uniform vec3 diffuse;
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
}`,Eb=`#include <common>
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
}`,Tb=`uniform vec3 color;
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
}`,wb=`uniform float rotation;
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
}`,bb=`uniform vec3 diffuse;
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
}`,ht={alphahash_fragment:qE,alphahash_pars_fragment:YE,alphamap_fragment:$E,alphamap_pars_fragment:KE,alphatest_fragment:ZE,alphatest_pars_fragment:JE,aomap_fragment:QE,aomap_pars_fragment:eT,batching_pars_vertex:tT,batching_vertex:nT,begin_vertex:iT,beginnormal_vertex:rT,bsdfs:sT,iridescence_fragment:aT,bumpmap_pars_fragment:oT,clipping_planes_fragment:lT,clipping_planes_pars_fragment:cT,clipping_planes_pars_vertex:uT,clipping_planes_vertex:fT,color_fragment:dT,color_pars_fragment:hT,color_pars_vertex:pT,color_vertex:mT,common:gT,cube_uv_reflection_fragment:_T,defaultnormal_vertex:vT,displacementmap_pars_vertex:xT,displacementmap_vertex:yT,emissivemap_fragment:ST,emissivemap_pars_fragment:MT,colorspace_fragment:ET,colorspace_pars_fragment:TT,envmap_fragment:wT,envmap_common_pars_fragment:bT,envmap_pars_fragment:AT,envmap_pars_vertex:CT,envmap_physical_pars_fragment:BT,envmap_vertex:RT,fog_vertex:PT,fog_pars_vertex:NT,fog_fragment:DT,fog_pars_fragment:LT,gradientmap_pars_fragment:IT,lightmap_pars_fragment:UT,lights_lambert_fragment:FT,lights_lambert_pars_fragment:OT,lights_pars_begin:kT,lights_toon_fragment:zT,lights_toon_pars_fragment:VT,lights_phong_fragment:GT,lights_phong_pars_fragment:HT,lights_physical_fragment:WT,lights_physical_pars_fragment:XT,lights_fragment_begin:jT,lights_fragment_maps:qT,lights_fragment_end:YT,lightprobes_pars_fragment:$T,logdepthbuf_fragment:KT,logdepthbuf_pars_fragment:ZT,logdepthbuf_pars_vertex:JT,logdepthbuf_vertex:QT,map_fragment:ew,map_pars_fragment:tw,map_particle_fragment:nw,map_particle_pars_fragment:iw,metalnessmap_fragment:rw,metalnessmap_pars_fragment:sw,morphinstance_vertex:aw,morphcolor_vertex:ow,morphnormal_vertex:lw,morphtarget_pars_vertex:cw,morphtarget_vertex:uw,normal_fragment_begin:fw,normal_fragment_maps:dw,normal_pars_fragment:hw,normal_pars_vertex:pw,normal_vertex:mw,normalmap_pars_fragment:gw,clearcoat_normal_fragment_begin:_w,clearcoat_normal_fragment_maps:vw,clearcoat_pars_fragment:xw,iridescence_pars_fragment:yw,opaque_fragment:Sw,packing:Mw,premultiplied_alpha_fragment:Ew,project_vertex:Tw,dithering_fragment:ww,dithering_pars_fragment:bw,roughnessmap_fragment:Aw,roughnessmap_pars_fragment:Cw,shadowmap_pars_fragment:Rw,shadowmap_pars_vertex:Pw,shadowmap_vertex:Nw,shadowmask_pars_fragment:Dw,skinbase_vertex:Lw,skinning_pars_vertex:Iw,skinning_vertex:Uw,skinnormal_vertex:Fw,specularmap_fragment:Ow,specularmap_pars_fragment:kw,tonemapping_fragment:Bw,tonemapping_pars_fragment:zw,transmission_fragment:Vw,transmission_pars_fragment:Gw,uv_pars_fragment:Hw,uv_pars_vertex:Ww,uv_vertex:Xw,worldpos_vertex:jw,background_vert:qw,background_frag:Yw,backgroundCube_vert:$w,backgroundCube_frag:Kw,cube_vert:Zw,cube_frag:Jw,depth_vert:Qw,depth_frag:eb,distance_vert:tb,distance_frag:nb,equirect_vert:ib,equirect_frag:rb,linedashed_vert:sb,linedashed_frag:ab,meshbasic_vert:ob,meshbasic_frag:lb,meshlambert_vert:cb,meshlambert_frag:ub,meshmatcap_vert:fb,meshmatcap_frag:db,meshnormal_vert:hb,meshnormal_frag:pb,meshphong_vert:mb,meshphong_frag:gb,meshphysical_vert:_b,meshphysical_frag:vb,meshtoon_vert:xb,meshtoon_frag:yb,points_vert:Sb,points_frag:Mb,shadow_vert:Eb,shadow_frag:Tb,sprite_vert:wb,sprite_frag:bb},Ue={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new se},probesMax:{value:new se},probesResolution:{value:new se}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},lr={basic:{uniforms:qn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.fog]),vertexShader:ht.meshbasic_vert,fragmentShader:ht.meshbasic_frag},lambert:{uniforms:qn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new pt(0)},envMapIntensity:{value:1}}]),vertexShader:ht.meshlambert_vert,fragmentShader:ht.meshlambert_frag},phong:{uniforms:qn([Ue.common,Ue.specularmap,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,Ue.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ht.meshphong_vert,fragmentShader:ht.meshphong_frag},standard:{uniforms:qn([Ue.common,Ue.envmap,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.roughnessmap,Ue.metalnessmap,Ue.fog,Ue.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag},toon:{uniforms:qn([Ue.common,Ue.aomap,Ue.lightmap,Ue.emissivemap,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.gradientmap,Ue.fog,Ue.lights,{emissive:{value:new pt(0)}}]),vertexShader:ht.meshtoon_vert,fragmentShader:ht.meshtoon_frag},matcap:{uniforms:qn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,Ue.fog,{matcap:{value:null}}]),vertexShader:ht.meshmatcap_vert,fragmentShader:ht.meshmatcap_frag},points:{uniforms:qn([Ue.points,Ue.fog]),vertexShader:ht.points_vert,fragmentShader:ht.points_frag},dashed:{uniforms:qn([Ue.common,Ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ht.linedashed_vert,fragmentShader:ht.linedashed_frag},depth:{uniforms:qn([Ue.common,Ue.displacementmap]),vertexShader:ht.depth_vert,fragmentShader:ht.depth_frag},normal:{uniforms:qn([Ue.common,Ue.bumpmap,Ue.normalmap,Ue.displacementmap,{opacity:{value:1}}]),vertexShader:ht.meshnormal_vert,fragmentShader:ht.meshnormal_frag},sprite:{uniforms:qn([Ue.sprite,Ue.fog]),vertexShader:ht.sprite_vert,fragmentShader:ht.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ht.background_vert,fragmentShader:ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:ht.backgroundCube_vert,fragmentShader:ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ht.cube_vert,fragmentShader:ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ht.equirect_vert,fragmentShader:ht.equirect_frag},distance:{uniforms:qn([Ue.common,Ue.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ht.distance_vert,fragmentShader:ht.distance_frag},shadow:{uniforms:qn([Ue.lights,Ue.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:ht.shadow_vert,fragmentShader:ht.shadow_frag}};lr.physical={uniforms:qn([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:ht.meshphysical_vert,fragmentShader:ht.meshphysical_frag};const du={r:0,b:0,g:0},Ab=new fn,Gx=new ct;Gx.set(-1,0,0,0,1,0,0,0,1);function Cb(a,e,t,i,s,o){const c=new pt(0);let u=s===!0?0:1,d,h,p=null,_=0,g=null;function y(w){let R=w.isScene===!0?w.background:null;if(R&&R.isTexture){const C=w.backgroundBlurriness>0;R=e.get(R,C)}return R}function E(w){let R=!1;const C=y(w);C===null?x(c,u):C&&C.isColor&&(x(C,1),R=!0);const L=a.xr.getEnvironmentBlendMode();L==="additive"?t.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,o),(a.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),a.clear(a.autoClearColor,a.autoClearDepth,a.autoClearStencil))}function M(w,R){const C=y(R);C&&(C.isCubeTexture||C.mapping===zu)?(h===void 0&&(h=new kt(new Vl(1,1,1),new vr({name:"BackgroundCubeMaterial",uniforms:yo(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=C,h.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ab.makeRotationFromEuler(R.backgroundRotation)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Gx),h.material.toneMapped=yt.getTransfer(C.colorSpace)!==Lt,(p!==C||_!==C.version||g!==a.toneMapping)&&(h.material.needsUpdate=!0,p=C,_=C.version,g=a.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(d===void 0&&(d=new kt(new ha(2,2),new vr({name:"BackgroundMaterial",uniforms:yo(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:As,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(d)),d.material.uniforms.t2D.value=C,d.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,d.material.toneMapped=yt.getTransfer(C.colorSpace)!==Lt,C.matrixAutoUpdate===!0&&C.updateMatrix(),d.material.uniforms.uvTransform.value.copy(C.matrix),(p!==C||_!==C.version||g!==a.toneMapping)&&(d.material.needsUpdate=!0,p=C,_=C.version,g=a.toneMapping),d.layers.enableAll(),w.unshift(d,d.geometry,d.material,0,0,null))}function x(w,R){w.getRGB(du,kx(a)),t.buffers.color.setClear(du.r,du.g,du.b,R,o)}function S(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return c},setClearColor:function(w,R=1){c.set(w),u=R,x(c,u)},getClearAlpha:function(){return u},setClearAlpha:function(w){u=w,x(c,u)},render:E,addToRenderList:M,dispose:S}}function Rb(a,e){const t=a.getParameter(a.MAX_VERTEX_ATTRIBS),i={},s=g(null);let o=s,c=!1;function u(F,z,$,Q,V){let J=!1;const j=_(F,Q,$,z);o!==j&&(o=j,h(o.object)),J=y(F,Q,$,V),J&&E(F,Q,$,V),V!==null&&e.update(V,a.ELEMENT_ARRAY_BUFFER),(J||c)&&(c=!1,C(F,z,$,Q),V!==null&&a.bindBuffer(a.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function d(){return a.createVertexArray()}function h(F){return a.bindVertexArray(F)}function p(F){return a.deleteVertexArray(F)}function _(F,z,$,Q){const V=Q.wireframe===!0;let J=i[z.id];J===void 0&&(J={},i[z.id]=J);const j=F.isInstancedMesh===!0?F.id:0;let K=J[j];K===void 0&&(K={},J[j]=K);let X=K[$.id];X===void 0&&(X={},K[$.id]=X);let ee=X[V];return ee===void 0&&(ee=g(d()),X[V]=ee),ee}function g(F){const z=[],$=[],Q=[];for(let V=0;V<t;V++)z[V]=0,$[V]=0,Q[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:$,attributeDivisors:Q,object:F,attributes:{},index:null}}function y(F,z,$,Q){const V=o.attributes,J=z.attributes;let j=0;const K=$.getAttributes();for(const X in K)if(K[X].location>=0){const O=V[X];let ne=J[X];if(ne===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(ne=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(ne=F.instanceColor)),O===void 0||O.attribute!==ne||ne&&O.data!==ne.data)return!0;j++}return o.attributesNum!==j||o.index!==Q}function E(F,z,$,Q){const V={},J=z.attributes;let j=0;const K=$.getAttributes();for(const X in K)if(K[X].location>=0){let O=J[X];O===void 0&&(X==="instanceMatrix"&&F.instanceMatrix&&(O=F.instanceMatrix),X==="instanceColor"&&F.instanceColor&&(O=F.instanceColor));const ne={};ne.attribute=O,O&&O.data&&(ne.data=O.data),V[X]=ne,j++}o.attributes=V,o.attributesNum=j,o.index=Q}function M(){const F=o.newAttributes;for(let z=0,$=F.length;z<$;z++)F[z]=0}function x(F){S(F,0)}function S(F,z){const $=o.newAttributes,Q=o.enabledAttributes,V=o.attributeDivisors;$[F]=1,Q[F]===0&&(a.enableVertexAttribArray(F),Q[F]=1),V[F]!==z&&(a.vertexAttribDivisor(F,z),V[F]=z)}function w(){const F=o.newAttributes,z=o.enabledAttributes;for(let $=0,Q=z.length;$<Q;$++)z[$]!==F[$]&&(a.disableVertexAttribArray($),z[$]=0)}function R(F,z,$,Q,V,J,j){j===!0?a.vertexAttribIPointer(F,z,$,V,J):a.vertexAttribPointer(F,z,$,Q,V,J)}function C(F,z,$,Q){M();const V=Q.attributes,J=$.getAttributes(),j=z.defaultAttributeValues;for(const K in J){const X=J[K];if(X.location>=0){let ee=V[K];if(ee===void 0&&(K==="instanceMatrix"&&F.instanceMatrix&&(ee=F.instanceMatrix),K==="instanceColor"&&F.instanceColor&&(ee=F.instanceColor)),ee!==void 0){const O=ee.normalized,ne=ee.itemSize,Le=e.get(ee);if(Le===void 0)continue;const Ie=Le.buffer,Ne=Le.type,ue=Le.bytesPerElement,ye=Ne===a.INT||Ne===a.UNSIGNED_INT||ee.gpuType===qp;if(ee.isInterleavedBufferAttribute){const me=ee.data,Fe=me.stride,Ze=ee.offset;if(me.isInstancedInterleavedBuffer){for(let Je=0;Je<X.locationSize;Je++)S(X.location+Je,me.meshPerAttribute);F.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=me.meshPerAttribute*me.count)}else for(let Je=0;Je<X.locationSize;Je++)x(X.location+Je);a.bindBuffer(a.ARRAY_BUFFER,Ie);for(let Je=0;Je<X.locationSize;Je++)R(X.location+Je,ne/X.locationSize,Ne,O,Fe*ue,(Ze+ne/X.locationSize*Je)*ue,ye)}else{if(ee.isInstancedBufferAttribute){for(let me=0;me<X.locationSize;me++)S(X.location+me,ee.meshPerAttribute);F.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let me=0;me<X.locationSize;me++)x(X.location+me);a.bindBuffer(a.ARRAY_BUFFER,Ie);for(let me=0;me<X.locationSize;me++)R(X.location+me,ne/X.locationSize,Ne,O,ne*ue,ne/X.locationSize*me*ue,ye)}}else if(j!==void 0){const O=j[K];if(O!==void 0)switch(O.length){case 2:a.vertexAttrib2fv(X.location,O);break;case 3:a.vertexAttrib3fv(X.location,O);break;case 4:a.vertexAttrib4fv(X.location,O);break;default:a.vertexAttrib1fv(X.location,O)}}}}w()}function L(){P();for(const F in i){const z=i[F];for(const $ in z){const Q=z[$];for(const V in Q){const J=Q[V];for(const j in J)p(J[j].object),delete J[j];delete Q[V]}}delete i[F]}}function D(F){if(i[F.id]===void 0)return;const z=i[F.id];for(const $ in z){const Q=z[$];for(const V in Q){const J=Q[V];for(const j in J)p(J[j].object),delete J[j];delete Q[V]}}delete i[F.id]}function I(F){for(const z in i){const $=i[z];for(const Q in $){const V=$[Q];if(V[F.id]===void 0)continue;const J=V[F.id];for(const j in J)p(J[j].object),delete J[j];delete V[F.id]}}}function T(F){for(const z in i){const $=i[z],Q=F.isInstancedMesh===!0?F.id:0,V=$[Q];if(V!==void 0){for(const J in V){const j=V[J];for(const K in j)p(j[K].object),delete j[K];delete V[J]}delete $[Q],Object.keys($).length===0&&delete i[z]}}}function P(){k(),c=!0,o!==s&&(o=s,h(o.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:u,reset:P,resetDefaultState:k,dispose:L,releaseStatesOfGeometry:D,releaseStatesOfObject:T,releaseStatesOfProgram:I,initAttributes:M,enableAttribute:x,disableUnusedAttributes:w}}function Pb(a,e,t){let i;function s(d){i=d}function o(d,h){a.drawArrays(i,d,h),t.update(h,i,1)}function c(d,h,p){p!==0&&(a.drawArraysInstanced(i,d,h,p),t.update(h,i,p))}function u(d,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,h,0,p);let g=0;for(let y=0;y<p;y++)g+=h[y];t.update(g,i,1)}this.setMode=s,this.render=o,this.renderInstances=c,this.renderMultiDraw=u}function Nb(a,e,t,i){let s;function o(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const I=e.get("EXT_texture_filter_anisotropic");s=a.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function c(I){return!(I!==Ji&&i.convert(I)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_FORMAT))}function u(I){const T=I===Wr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==vi&&i.convert(I)!==a.getParameter(a.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==fr&&!T)}function d(I){if(I==="highp"){if(a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.HIGH_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&a.getShaderPrecisionFormat(a.VERTEX_SHADER,a.MEDIUM_FLOAT).precision>0&&a.getShaderPrecisionFormat(a.FRAGMENT_SHADER,a.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const p=d(h);p!==h&&(rt("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);const _=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&g===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const y=a.getParameter(a.MAX_TEXTURE_IMAGE_UNITS),E=a.getParameter(a.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=a.getParameter(a.MAX_TEXTURE_SIZE),x=a.getParameter(a.MAX_CUBE_MAP_TEXTURE_SIZE),S=a.getParameter(a.MAX_VERTEX_ATTRIBS),w=a.getParameter(a.MAX_VERTEX_UNIFORM_VECTORS),R=a.getParameter(a.MAX_VARYING_VECTORS),C=a.getParameter(a.MAX_FRAGMENT_UNIFORM_VECTORS),L=a.getParameter(a.MAX_SAMPLES),D=a.getParameter(a.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:d,textureFormatReadable:c,textureTypeReadable:u,precision:h,logarithmicDepthBuffer:_,reversedDepthBuffer:g,maxTextures:y,maxVertexTextures:E,maxTextureSize:M,maxCubemapSize:x,maxAttributes:S,maxVertexUniforms:w,maxVaryings:R,maxFragmentUniforms:C,maxSamples:L,samples:D}}function Db(a){const e=this;let t=null,i=0,s=!1,o=!1;const c=new ea,u=new ct,d={value:null,needsUpdate:!1};this.uniform=d,this.numPlanes=0,this.numIntersection=0,this.init=function(_,g){const y=_.length!==0||g||i!==0||s;return s=g,i=_.length,y},this.beginShadows=function(){o=!0,p(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(_,g){t=p(_,g,0)},this.setState=function(_,g,y){const E=_.clippingPlanes,M=_.clipIntersection,x=_.clipShadows,S=a.get(_);if(!s||E===null||E.length===0||o&&!x)o?p(null):h();else{const w=o?0:i,R=w*4;let C=S.clippingState||null;d.value=C,C=p(E,g,R,y);for(let L=0;L!==R;++L)C[L]=t[L];S.clippingState=C,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=w}};function h(){d.value!==t&&(d.value=t,d.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function p(_,g,y,E){const M=_!==null?_.length:0;let x=null;if(M!==0){if(x=d.value,E!==!0||x===null){const S=y+M*4,w=g.matrixWorldInverse;u.getNormalMatrix(w),(x===null||x.length<S)&&(x=new Float32Array(S));for(let R=0,C=y;R!==M;++R,C+=4)c.copy(_[R]).applyMatrix4(w,u),c.normal.toArray(x,C),x[C+3]=c.constant}d.value=x,d.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,x}}const Ss=4,z0=[.125,.215,.35,.446,.526,.582],na=20,Lb=256,dl=new um,V0=new pt;let uh=null,fh=0,dh=0,hh=!1;const Ib=new se;class G0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,s=100,o={}){const{size:c=256,position:u=Ib}=o;uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const d=this._allocateTargets();return d.depthBuffer=!0,this._sceneToCubeUV(e,i,s,d,u),t>0&&this._blur(d,0,0,t),this._applyPMREM(d),this._cleanup(d),d}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=X0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=W0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(uh,fh,dh),this._renderer.xr.enabled=hh,e.scissorTest=!1,no(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fa||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),uh=this._renderer.getRenderTarget(),fh=this._renderer.getActiveCubeFace(),dh=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Gn,minFilter:Gn,generateMipmaps:!1,type:Wr,format:Ji,colorSpace:Lu,depthBuffer:!1},s=H0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(e,t,i);const{_lodMax:o}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Ub(o)),this._blurMaterial=Ob(o,e,t),this._ggxMaterial=Fb(o,e,t)}return s}_compileMaterial(e){const t=new kt(new wi,e);this._renderer.compile(t,dl)}_sceneToCubeUV(e,t,i,s,o){const d=new Ui(90,1,t,i),h=[1,-1,1,1,1,1],p=[1,1,1,-1,-1,-1],_=this._renderer,g=_.autoClear,y=_.toneMapping;_.getClearColor(V0),_.toneMapping=hr,_.autoClear=!1,_.state.buffers.depth.getReversed()&&(_.setRenderTarget(s),_.clearDepth(),_.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new kt(new Vl,new Fl({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1})));const M=this._backgroundBox,x=M.material;let S=!1;const w=e.background;w?w.isColor&&(x.color.copy(w),e.background=null,S=!0):(x.color.copy(V0),S=!0);for(let R=0;R<6;R++){const C=R%3;C===0?(d.up.set(0,h[R],0),d.position.set(o.x,o.y,o.z),d.lookAt(o.x+p[R],o.y,o.z)):C===1?(d.up.set(0,0,h[R]),d.position.set(o.x,o.y,o.z),d.lookAt(o.x,o.y+p[R],o.z)):(d.up.set(0,h[R],0),d.position.set(o.x,o.y,o.z),d.lookAt(o.x,o.y,o.z+p[R]));const L=this._cubeSize;no(s,C*L,R>2?L:0,L,L),_.setRenderTarget(s),S&&_.render(M,d),_.render(e,d)}_.toneMapping=y,_.autoClear=g,e.background=w}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===fa||e.mapping===_o;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=X0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=W0());const o=s?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=o;const u=o.uniforms;u.envMap.value=e;const d=this._cubeSize;no(t,0,0,3*d,2*d),i.setRenderTarget(t),i.render(c,dl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodMeshes.length;for(let o=1;o<s;o++)this._applyGGXFilter(e,o-1,o);t.autoClear=i}_applyGGXFilter(e,t,i){const s=this._renderer,o=this._pingPongRenderTarget,c=this._ggxMaterial,u=this._lodMeshes[i];u.material=c;const d=c.uniforms,h=i/(this._lodMeshes.length-1),p=t/(this._lodMeshes.length-1),_=Math.sqrt(h*h-p*p),g=0+h*1.25,y=_*g,{_lodMax:E}=this,M=this._sizeLods[i],x=3*M*(i>E-Ss?i-E+Ss:0),S=4*(this._cubeSize-M);d.envMap.value=e.texture,d.roughness.value=y,d.mipInt.value=E-t,no(o,x,S,3*M,2*M),s.setRenderTarget(o),s.render(u,dl),d.envMap.value=o.texture,d.roughness.value=0,d.mipInt.value=E-i,no(e,x,S,3*M,2*M),s.setRenderTarget(e),s.render(u,dl)}_blur(e,t,i,s,o){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,i,s,"latitudinal",o),this._halfBlur(c,e,i,i,s,"longitudinal",o)}_halfBlur(e,t,i,s,o,c,u){const d=this._renderer,h=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&wt("blur direction must be either latitudinal or longitudinal!");const p=3,_=this._lodMeshes[s];_.material=h;const g=h.uniforms,y=this._sizeLods[i]-1,E=isFinite(o)?Math.PI/(2*y):2*Math.PI/(2*na-1),M=o/E,x=isFinite(o)?1+Math.floor(p*M):na;x>na&&rt(`sigmaRadians, ${o}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${na}`);const S=[];let w=0;for(let I=0;I<na;++I){const T=I/M,P=Math.exp(-T*T/2);S.push(P),I===0?w+=P:I<x&&(w+=2*P)}for(let I=0;I<S.length;I++)S[I]=S[I]/w;g.envMap.value=e.texture,g.samples.value=x,g.weights.value=S,g.latitudinal.value=c==="latitudinal",u&&(g.poleAxis.value=u);const{_lodMax:R}=this;g.dTheta.value=E,g.mipInt.value=R-i;const C=this._sizeLods[s],L=3*C*(s>R-Ss?s-R+Ss:0),D=4*(this._cubeSize-C);no(t,L,D,3*C,2*C),d.setRenderTarget(t),d.render(_,dl)}}function Ub(a){const e=[],t=[],i=[];let s=a;const o=a-Ss+1+z0.length;for(let c=0;c<o;c++){const u=Math.pow(2,s);e.push(u);let d=1/u;c>a-Ss?d=z0[c-a+Ss-1]:c===0&&(d=0),t.push(d);const h=1/(u-2),p=-h,_=1+h,g=[p,p,_,p,_,_,p,p,_,_,p,_],y=6,E=6,M=3,x=2,S=1,w=new Float32Array(M*E*y),R=new Float32Array(x*E*y),C=new Float32Array(S*E*y);for(let D=0;D<y;D++){const I=D%3*2/3-1,T=D>2?0:-1,P=[I,T,0,I+2/3,T,0,I+2/3,T+1,0,I,T,0,I+2/3,T+1,0,I,T+1,0];w.set(P,M*E*D),R.set(g,x*E*D);const k=[D,D,D,D,D,D];C.set(k,S*E*D)}const L=new wi;L.setAttribute("position",new mr(w,M)),L.setAttribute("uv",new mr(R,x)),L.setAttribute("faceIndex",new mr(C,S)),i.push(new kt(L,null)),s>Ss&&s--}return{lodMeshes:i,sizeLods:e,sigmas:t}}function H0(a,e,t){const i=new pr(a,e,t);return i.texture.mapping=zu,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(a,e,t,i,s){a.viewport.set(e,t,i,s),a.scissor.set(e,t,i,s)}function Fb(a,e,t){return new vr({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Lb,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Vu(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:zr,depthTest:!1,depthWrite:!1})}function Ob(a,e,t){const i=new Float32Array(na),s=new se(0,1,0);return new vr({name:"SphericalGaussianBlur",defines:{n:na,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${a}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function W0(){return new vr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vu(),fragmentShader:`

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
		`,blending:zr,depthTest:!1,depthWrite:!1})}function X0(){return new vr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:zr,depthTest:!1,depthWrite:!1})}function Vu(){return`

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
	`}class Hx extends pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ux(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Vl(5,5,5),o=new vr({name:"CubemapFromEquirect",uniforms:yo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:li,blending:zr});o.uniforms.tEquirect.value=t;const c=new kt(s,o),u=t.minFilter;return t.minFilter===sa&&(t.minFilter=Gn),new HE(1,10,this).update(e,c),t.minFilter=u,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const o=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,i,s);e.setRenderTarget(o)}}function kb(a){let e=new WeakMap,t=new WeakMap,i=null;function s(g,y=!1){return g==null?null:y?c(g):o(g)}function o(g){if(g&&g.isTexture){const y=g.mapping;if(y===Ud||y===Fd)if(e.has(g)){const E=e.get(g).texture;return u(E,g.mapping)}else{const E=g.image;if(E&&E.height>0){const M=new Hx(E.height);return M.fromEquirectangularTexture(a,g),e.set(g,M),g.addEventListener("dispose",h),u(M.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture){const y=g.mapping,E=y===Ud||y===Fd,M=y===fa||y===_o;if(E||M){let x=t.get(g);const S=x!==void 0?x.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==S)return i===null&&(i=new G0(a)),x=E?i.fromEquirectangular(g,x):i.fromCubemap(g,x),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),x.texture;if(x!==void 0)return x.texture;{const w=g.image;return E&&w&&w.height>0||M&&w&&d(w)?(i===null&&(i=new G0(a)),x=E?i.fromEquirectangular(g):i.fromCubemap(g),x.texture.pmremVersion=g.pmremVersion,t.set(g,x),g.addEventListener("dispose",p),x.texture):null}}}return g}function u(g,y){return y===Ud?g.mapping=fa:y===Fd&&(g.mapping=_o),g}function d(g){let y=0;const E=6;for(let M=0;M<E;M++)g[M]!==void 0&&y++;return y===E}function h(g){const y=g.target;y.removeEventListener("dispose",h);const E=e.get(y);E!==void 0&&(e.delete(y),E.dispose())}function p(g){const y=g.target;y.removeEventListener("dispose",p);const E=t.get(y);E!==void 0&&(t.delete(y),E.dispose())}function _(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:_}}function Bb(a){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=a.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&yp("WebGLRenderer: "+i+" extension not supported."),s}}}function zb(a,e,t,i){const s={},o=new WeakMap;function c(_){const g=_.target;g.index!==null&&e.remove(g.index);for(const E in g.attributes)e.remove(g.attributes[E]);g.removeEventListener("dispose",c),delete s[g.id];const y=o.get(g);y&&(e.remove(y),o.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(_,g){return s[g.id]===!0||(g.addEventListener("dispose",c),s[g.id]=!0,t.memory.geometries++),g}function d(_){const g=_.attributes;for(const y in g)e.update(g[y],a.ARRAY_BUFFER)}function h(_){const g=[],y=_.index,E=_.attributes.position;let M=0;if(E===void 0)return;if(y!==null){const w=y.array;M=y.version;for(let R=0,C=w.length;R<C;R+=3){const L=w[R+0],D=w[R+1],I=w[R+2];g.push(L,D,D,I,I,L)}}else{const w=E.array;M=E.version;for(let R=0,C=w.length/3-1;R<C;R+=3){const L=R+0,D=R+1,I=R+2;g.push(L,D,D,I,I,L)}}const x=new(E.count>=65535?Ix:Lx)(g,1);x.version=M;const S=o.get(_);S&&e.remove(S),o.set(_,x)}function p(_){const g=o.get(_);if(g){const y=_.index;y!==null&&g.version<y.version&&h(_)}else h(_);return o.get(_)}return{get:u,update:d,getWireframeAttribute:p}}function Vb(a,e,t){let i;function s(_){i=_}let o,c;function u(_){o=_.type,c=_.bytesPerElement}function d(_,g){a.drawElements(i,g,o,_*c),t.update(g,i,1)}function h(_,g,y){y!==0&&(a.drawElementsInstanced(i,g,o,_*c,y),t.update(g,i,y))}function p(_,g,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,o,_,0,y);let M=0;for(let x=0;x<y;x++)M+=g[x];t.update(M,i,1)}this.setMode=s,this.setIndex=u,this.render=d,this.renderInstances=h,this.renderMultiDraw=p}function Gb(a){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,c,u){switch(t.calls++,c){case a.TRIANGLES:t.triangles+=u*(o/3);break;case a.LINES:t.lines+=u*(o/2);break;case a.LINE_STRIP:t.lines+=u*(o-1);break;case a.LINE_LOOP:t.lines+=u*o;break;case a.POINTS:t.points+=u*o;break;default:wt("WebGLInfo: Unknown draw mode:",c);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Hb(a,e,t){const i=new WeakMap,s=new on;function o(c,u,d){const h=c.morphTargetInfluences,p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=p!==void 0?p.length:0;let g=i.get(u);if(g===void 0||g.count!==_){let k=function(){T.dispose(),i.delete(u),u.removeEventListener("dispose",k)};var y=k;g!==void 0&&g.texture.dispose();const E=u.morphAttributes.position!==void 0,M=u.morphAttributes.normal!==void 0,x=u.morphAttributes.color!==void 0,S=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],R=u.morphAttributes.color||[];let C=0;E===!0&&(C=1),M===!0&&(C=2),x===!0&&(C=3);let L=u.attributes.position.count*C,D=1;L>e.maxTextureSize&&(D=Math.ceil(L/e.maxTextureSize),L=e.maxTextureSize);const I=new Float32Array(L*D*4*_),T=new Px(I,L,D,_);T.type=fr,T.needsUpdate=!0;const P=C*4;for(let F=0;F<_;F++){const z=S[F],$=w[F],Q=R[F],V=L*D*4*F;for(let J=0;J<z.count;J++){const j=J*P;E===!0&&(s.fromBufferAttribute(z,J),I[V+j+0]=s.x,I[V+j+1]=s.y,I[V+j+2]=s.z,I[V+j+3]=0),M===!0&&(s.fromBufferAttribute($,J),I[V+j+4]=s.x,I[V+j+5]=s.y,I[V+j+6]=s.z,I[V+j+7]=0),x===!0&&(s.fromBufferAttribute(Q,J),I[V+j+8]=s.x,I[V+j+9]=s.y,I[V+j+10]=s.z,I[V+j+11]=Q.itemSize===4?s.w:1)}}g={count:_,texture:T,size:new Et(L,D)},i.set(u,g),u.addEventListener("dispose",k)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(a,"morphTexture",c.morphTexture,t);else{let E=0;for(let x=0;x<h.length;x++)E+=h[x];const M=u.morphTargetsRelative?1:1-E;d.getUniforms().setValue(a,"morphTargetBaseInfluence",M),d.getUniforms().setValue(a,"morphTargetInfluences",h)}d.getUniforms().setValue(a,"morphTargetsTexture",g.texture,t),d.getUniforms().setValue(a,"morphTargetsTextureSize",g.size)}return{update:o}}function Wb(a,e,t,i,s){let o=new WeakMap;function c(h){const p=s.render.frame,_=h.geometry,g=e.get(h,_);if(o.get(g)!==p&&(e.update(g),o.set(g,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),o.get(h)!==p&&(t.update(h.instanceMatrix,a.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,a.ARRAY_BUFFER),o.set(h,p))),h.isSkinnedMesh){const y=h.skeleton;o.get(y)!==p&&(y.update(),o.set(y,p))}return g}function u(){o=new WeakMap}function d(h){const p=h.target;p.removeEventListener("dispose",d),i.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:c,dispose:u}}const Xb={[mx]:"LINEAR_TONE_MAPPING",[gx]:"REINHARD_TONE_MAPPING",[_x]:"CINEON_TONE_MAPPING",[jp]:"ACES_FILMIC_TONE_MAPPING",[xx]:"AGX_TONE_MAPPING",[yx]:"NEUTRAL_TONE_MAPPING",[vx]:"CUSTOM_TONE_MAPPING"};function jb(a,e,t,i,s){const o=new pr(e,t,{type:a,depthBuffer:i,stencilBuffer:s,depthTexture:i?new vo(e,t):void 0}),c=new pr(e,t,{type:Wr,depthBuffer:!1,stencilBuffer:!1}),u=new wi;u.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new dn([0,2,0,0,2,0],2));const d=new LE({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new kt(u,d),p=new um(-1,1,1,-1,0,1);let _=null,g=null,y=!1,E,M=null,x=[],S=!1;this.setSize=function(w,R){o.setSize(w,R),c.setSize(w,R);for(let C=0;C<x.length;C++){const L=x[C];L.setSize&&L.setSize(w,R)}},this.setEffects=function(w){x=w,S=x.length>0&&x[0].isRenderPass===!0;const R=o.width,C=o.height;for(let L=0;L<x.length;L++){const D=x[L];D.setSize&&D.setSize(R,C)}},this.begin=function(w,R){if(y||w.toneMapping===hr&&x.length===0)return!1;if(M=R,R!==null){const C=R.width,L=R.height;(o.width!==C||o.height!==L)&&this.setSize(C,L)}return S===!1&&w.setRenderTarget(o),E=w.toneMapping,w.toneMapping=hr,!0},this.hasRenderPass=function(){return S},this.end=function(w,R){w.toneMapping=E,y=!0;let C=o,L=c;for(let D=0;D<x.length;D++){const I=x[D];if(I.enabled!==!1&&(I.render(w,L,C,R),I.needsSwap!==!1)){const T=C;C=L,L=T}}if(_!==w.outputColorSpace||g!==w.toneMapping){_=w.outputColorSpace,g=w.toneMapping,d.defines={},yt.getTransfer(_)===Lt&&(d.defines.SRGB_TRANSFER="");const D=Xb[g];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=C.texture,w.setRenderTarget(M),w.render(h,p),M=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){o.depthTexture&&o.depthTexture.dispose(),o.dispose(),c.dispose(),u.dispose(),d.dispose()}}const Wx=new Dn,Mp=new vo(1,1),Xx=new Px,jx=new cE,qx=new Ux,j0=[],q0=[],Y0=new Float32Array(16),$0=new Float32Array(9),K0=new Float32Array(4);function Mo(a,e,t){const i=a[0];if(i<=0||i>0)return a;const s=e*t;let o=j0[s];if(o===void 0&&(o=new Float32Array(s),j0[s]=o),e!==0){i.toArray(o,0);for(let c=1,u=0;c!==e;++c)u+=t,a[c].toArray(o,u)}return o}function xn(a,e){if(a.length!==e.length)return!1;for(let t=0,i=a.length;t<i;t++)if(a[t]!==e[t])return!1;return!0}function yn(a,e){for(let t=0,i=e.length;t<i;t++)a[t]=e[t]}function Gu(a,e){let t=q0[e];t===void 0&&(t=new Int32Array(e),q0[e]=t);for(let i=0;i!==e;++i)t[i]=a.allocateTextureUnit();return t}function qb(a,e){const t=this.cache;t[0]!==e&&(a.uniform1f(this.addr,e),t[0]=e)}function Yb(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;a.uniform2fv(this.addr,e),yn(t,e)}}function $b(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(a.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(xn(t,e))return;a.uniform3fv(this.addr,e),yn(t,e)}}function Kb(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;a.uniform4fv(this.addr,e),yn(t,e)}}function Zb(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;a.uniformMatrix2fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;K0.set(i),a.uniformMatrix2fv(this.addr,!1,K0),yn(t,i)}}function Jb(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;a.uniformMatrix3fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;$0.set(i),a.uniformMatrix3fv(this.addr,!1,$0),yn(t,i)}}function Qb(a,e){const t=this.cache,i=e.elements;if(i===void 0){if(xn(t,e))return;a.uniformMatrix4fv(this.addr,!1,e),yn(t,e)}else{if(xn(t,i))return;Y0.set(i),a.uniformMatrix4fv(this.addr,!1,Y0),yn(t,i)}}function eA(a,e){const t=this.cache;t[0]!==e&&(a.uniform1i(this.addr,e),t[0]=e)}function tA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;a.uniform2iv(this.addr,e),yn(t,e)}}function nA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;a.uniform3iv(this.addr,e),yn(t,e)}}function iA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;a.uniform4iv(this.addr,e),yn(t,e)}}function rA(a,e){const t=this.cache;t[0]!==e&&(a.uniform1ui(this.addr,e),t[0]=e)}function sA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(a.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(xn(t,e))return;a.uniform2uiv(this.addr,e),yn(t,e)}}function aA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(a.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(xn(t,e))return;a.uniform3uiv(this.addr,e),yn(t,e)}}function oA(a,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(a.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(xn(t,e))return;a.uniform4uiv(this.addr,e),yn(t,e)}}function lA(a,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(a.uniform1i(this.addr,s),i[0]=s);let o;this.type===a.SAMPLER_2D_SHADOW?(Mp.compareFunction=t.isReversedDepthBuffer()?em:Qp,o=Mp):o=Wx,t.setTexture2D(e||o,s)}function cA(a,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(a.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jx,s)}function uA(a,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(a.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||qx,s)}function fA(a,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(a.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Xx,s)}function dA(a){switch(a){case 5126:return qb;case 35664:return Yb;case 35665:return $b;case 35666:return Kb;case 35674:return Zb;case 35675:return Jb;case 35676:return Qb;case 5124:case 35670:return eA;case 35667:case 35671:return tA;case 35668:case 35672:return nA;case 35669:case 35673:return iA;case 5125:return rA;case 36294:return sA;case 36295:return aA;case 36296:return oA;case 35678:case 36198:case 36298:case 36306:case 35682:return lA;case 35679:case 36299:case 36307:return cA;case 35680:case 36300:case 36308:case 36293:return uA;case 36289:case 36303:case 36311:case 36292:return fA}}function hA(a,e){a.uniform1fv(this.addr,e)}function pA(a,e){const t=Mo(e,this.size,2);a.uniform2fv(this.addr,t)}function mA(a,e){const t=Mo(e,this.size,3);a.uniform3fv(this.addr,t)}function gA(a,e){const t=Mo(e,this.size,4);a.uniform4fv(this.addr,t)}function _A(a,e){const t=Mo(e,this.size,4);a.uniformMatrix2fv(this.addr,!1,t)}function vA(a,e){const t=Mo(e,this.size,9);a.uniformMatrix3fv(this.addr,!1,t)}function xA(a,e){const t=Mo(e,this.size,16);a.uniformMatrix4fv(this.addr,!1,t)}function yA(a,e){a.uniform1iv(this.addr,e)}function SA(a,e){a.uniform2iv(this.addr,e)}function MA(a,e){a.uniform3iv(this.addr,e)}function EA(a,e){a.uniform4iv(this.addr,e)}function TA(a,e){a.uniform1uiv(this.addr,e)}function wA(a,e){a.uniform2uiv(this.addr,e)}function bA(a,e){a.uniform3uiv(this.addr,e)}function AA(a,e){a.uniform4uiv(this.addr,e)}function CA(a,e,t){const i=this.cache,s=e.length,o=Gu(t,s);xn(i,o)||(a.uniform1iv(this.addr,o),yn(i,o));let c;this.type===a.SAMPLER_2D_SHADOW?c=Mp:c=Wx;for(let u=0;u!==s;++u)t.setTexture2D(e[u]||c,o[u])}function RA(a,e,t){const i=this.cache,s=e.length,o=Gu(t,s);xn(i,o)||(a.uniform1iv(this.addr,o),yn(i,o));for(let c=0;c!==s;++c)t.setTexture3D(e[c]||jx,o[c])}function PA(a,e,t){const i=this.cache,s=e.length,o=Gu(t,s);xn(i,o)||(a.uniform1iv(this.addr,o),yn(i,o));for(let c=0;c!==s;++c)t.setTextureCube(e[c]||qx,o[c])}function NA(a,e,t){const i=this.cache,s=e.length,o=Gu(t,s);xn(i,o)||(a.uniform1iv(this.addr,o),yn(i,o));for(let c=0;c!==s;++c)t.setTexture2DArray(e[c]||Xx,o[c])}function DA(a){switch(a){case 5126:return hA;case 35664:return pA;case 35665:return mA;case 35666:return gA;case 35674:return _A;case 35675:return vA;case 35676:return xA;case 5124:case 35670:return yA;case 35667:case 35671:return SA;case 35668:case 35672:return MA;case 35669:case 35673:return EA;case 5125:return TA;case 36294:return wA;case 36295:return bA;case 36296:return AA;case 35678:case 36198:case 36298:case 36306:case 35682:return CA;case 35679:case 36299:case 36307:return RA;case 35680:case 36300:case 36308:case 36293:return PA;case 36289:case 36303:case 36311:case 36292:return NA}}class LA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=dA(t.type)}}class IA{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DA(t.type)}}class UA{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let o=0,c=s.length;o!==c;++o){const u=s[o];u.setValue(e,t[u.id],i)}}}const ph=/(\w+)(\])?(\[|\.)?/g;function Z0(a,e){a.seq.push(e),a.map[e.id]=e}function FA(a,e,t){const i=a.name,s=i.length;for(ph.lastIndex=0;;){const o=ph.exec(i),c=ph.lastIndex;let u=o[1];const d=o[2]==="]",h=o[3];if(d&&(u=u|0),h===void 0||h==="["&&c+2===s){Z0(t,h===void 0?new LA(u,a,e):new IA(u,a,e));break}else{let _=t.map[u];_===void 0&&(_=new UA(u),Z0(t,_)),t=_}}}class Eu{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<i;++c){const u=e.getActiveUniform(t,c),d=e.getUniformLocation(t,u.name);FA(u,d,this)}const s=[],o=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(c):o.push(c);s.length>0&&(this.seq=s.concat(o))}setValue(e,t,i,s){const o=this.map[t];o!==void 0&&o.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let o=0,c=t.length;o!==c;++o){const u=t[o],d=i[u.id];d.needsUpdate!==!1&&u.setValue(e,d.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,o=e.length;s!==o;++s){const c=e[s];c.id in t&&i.push(c)}return i}}function J0(a,e,t){const i=a.createShader(e);return a.shaderSource(i,t),a.compileShader(i),i}const OA=37297;let kA=0;function BA(a,e){const t=a.split(`
`),i=[],s=Math.max(e-6,0),o=Math.min(e+6,t.length);for(let c=s;c<o;c++){const u=c+1;i.push(`${u===e?">":" "} ${u}: ${t[c]}`)}return i.join(`
`)}const Q0=new ct;function zA(a){yt._getMatrix(Q0,yt.workingColorSpace,a);const e=`mat3( ${Q0.elements.map(t=>t.toFixed(4))} )`;switch(yt.getTransfer(a)){case Iu:return[e,"LinearTransferOETF"];case Lt:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",a),[e,"LinearTransferOETF"]}}function ev(a,e,t){const i=a.getShaderParameter(e,a.COMPILE_STATUS),o=(a.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const c=/ERROR: 0:(\d+)/.exec(o);if(c){const u=parseInt(c[1]);return t.toUpperCase()+`

`+o+`

`+BA(a.getShaderSource(e),u)}else return o}function VA(a,e){const t=zA(e);return[`vec4 ${a}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const GA={[mx]:"Linear",[gx]:"Reinhard",[_x]:"Cineon",[jp]:"ACESFilmic",[xx]:"AgX",[yx]:"Neutral",[vx]:"Custom"};function HA(a,e){const t=GA[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+a+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+a+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const hu=new se;function WA(){yt.getLuminanceCoefficients(hu);const a=hu.x.toFixed(4),e=hu.y.toFixed(4),t=hu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${a}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XA(a){return[a.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",a.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yl).join(`
`)}function jA(a){const e=[];for(const t in a){const i=a[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function qA(a,e){const t={},i=a.getProgramParameter(e,a.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const o=a.getActiveAttrib(e,s),c=o.name;let u=1;o.type===a.FLOAT_MAT2&&(u=2),o.type===a.FLOAT_MAT3&&(u=3),o.type===a.FLOAT_MAT4&&(u=4),t[c]={type:o.type,location:a.getAttribLocation(e,c),locationSize:u}}return t}function yl(a){return a!==""}function tv(a,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return a.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function nv(a,e){return a.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const YA=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ep(a){return a.replace(YA,KA)}const $A=new Map;function KA(a,e){let t=ht[e];if(t===void 0){const i=$A.get(e);if(i!==void 0)t=ht[i],rt('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ep(t)}const ZA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function iv(a){return a.replace(ZA,JA)}function JA(a,e,t,i){let s="";for(let o=parseInt(e);o<parseInt(t);o++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function rv(a){let e=`precision ${a.precision} float;
	precision ${a.precision} int;
	precision ${a.precision} sampler2D;
	precision ${a.precision} samplerCube;
	precision ${a.precision} sampler3D;
	precision ${a.precision} sampler2DArray;
	precision ${a.precision} sampler2DShadow;
	precision ${a.precision} samplerCubeShadow;
	precision ${a.precision} sampler2DArrayShadow;
	precision ${a.precision} isampler2D;
	precision ${a.precision} isampler3D;
	precision ${a.precision} isamplerCube;
	precision ${a.precision} isampler2DArray;
	precision ${a.precision} usampler2D;
	precision ${a.precision} usampler3D;
	precision ${a.precision} usamplerCube;
	precision ${a.precision} usampler2DArray;
	`;return a.precision==="highp"?e+=`
#define HIGH_PRECISION`:a.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:a.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const QA={[vu]:"SHADOWMAP_TYPE_PCF",[xl]:"SHADOWMAP_TYPE_VSM"};function eC(a){return QA[a.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tC={[fa]:"ENVMAP_TYPE_CUBE",[_o]:"ENVMAP_TYPE_CUBE",[zu]:"ENVMAP_TYPE_CUBE_UV"};function nC(a){return a.envMap===!1?"ENVMAP_TYPE_CUBE":tC[a.envMapMode]||"ENVMAP_TYPE_CUBE"}const iC={[_o]:"ENVMAP_MODE_REFRACTION"};function rC(a){return a.envMap===!1?"ENVMAP_MODE_REFLECTION":iC[a.envMapMode]||"ENVMAP_MODE_REFLECTION"}const sC={[px]:"ENVMAP_BLENDING_MULTIPLY",[G1]:"ENVMAP_BLENDING_MIX",[H1]:"ENVMAP_BLENDING_ADD"};function aC(a){return a.envMap===!1?"ENVMAP_BLENDING_NONE":sC[a.combine]||"ENVMAP_BLENDING_NONE"}function oC(a){const e=a.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function lC(a,e,t,i){const s=a.getContext(),o=t.defines;let c=t.vertexShader,u=t.fragmentShader;const d=eC(t),h=nC(t),p=rC(t),_=aC(t),g=oC(t),y=XA(t),E=jA(o),M=s.createProgram();let x,S,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(yl).join(`
`),x.length>0&&(x+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E].filter(yl).join(`
`),S.length>0&&(S+=`
`)):(x=[rv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yl).join(`
`),S=[rv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,E,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+d:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hr?"#define TONE_MAPPING":"",t.toneMapping!==hr?ht.tonemapping_pars_fragment:"",t.toneMapping!==hr?HA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ht.colorspace_pars_fragment,VA("linearToOutputTexel",t.outputColorSpace),WA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(yl).join(`
`)),c=Ep(c),c=tv(c,t),c=nv(c,t),u=Ep(u),u=tv(u,t),u=nv(u,t),c=iv(c),u=iv(u),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,x=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,S=["#define varying in",t.glslVersion===p0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===p0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const R=w+x+c,C=w+S+u,L=J0(s,s.VERTEX_SHADER,R),D=J0(s,s.FRAGMENT_SHADER,C);s.attachShader(M,L),s.attachShader(M,D),t.index0AttributeName!==void 0?s.bindAttribLocation(M,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(M,0,"position"),s.linkProgram(M);function I(F){if(a.debug.checkShaderErrors){const z=s.getProgramInfoLog(M)||"",$=s.getShaderInfoLog(L)||"",Q=s.getShaderInfoLog(D)||"",V=z.trim(),J=$.trim(),j=Q.trim();let K=!0,X=!0;if(s.getProgramParameter(M,s.LINK_STATUS)===!1)if(K=!1,typeof a.debug.onShaderError=="function")a.debug.onShaderError(s,M,L,D);else{const ee=ev(s,L,"vertex"),O=ev(s,D,"fragment");wt("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(M,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+V+`
`+ee+`
`+O)}else V!==""?rt("WebGLProgram: Program Info Log:",V):(J===""||j==="")&&(X=!1);X&&(F.diagnostics={runnable:K,programLog:V,vertexShader:{log:J,prefix:x},fragmentShader:{log:j,prefix:S}})}s.deleteShader(L),s.deleteShader(D),T=new Eu(s,M),P=qA(s,M)}let T;this.getUniforms=function(){return T===void 0&&I(this),T};let P;this.getAttributes=function(){return P===void 0&&I(this),P};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(M,OA)),k},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(M),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=kA++,this.cacheKey=e,this.usedTimes=1,this.program=M,this.vertexShader=L,this.fragmentShader=D,this}let cC=0;class uC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),o=this._getShaderStage(i),c=this._getShaderCacheForMaterial(e);return c.has(s)===!1&&(c.add(s),s.usedTimes++),c.has(o)===!1&&(c.add(o),o.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new fC(e),t.set(e,i)),i}}class fC{constructor(e){this.id=cC++,this.code=e,this.usedTimes=0}}function dC(a){return a===da||a===Nu||a===Du}function hC(a,e,t,i,s,o){const c=new Nx,u=new uC,d=new Set,h=[],p=new Map,_=i.logarithmicDepthBuffer;let g=i.precision;const y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(T){return d.add(T),T===0?"uv":`uv${T}`}function M(T,P,k,F,z,$){const Q=F.fog,V=z.geometry,J=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,j=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,K=e.get(T.envMap||J,j),X=K&&K.mapping===zu?K.image.height:null,ee=y[T.type];T.precision!==null&&(g=i.getMaxPrecision(T.precision),g!==T.precision&&rt("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const O=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ne=O!==void 0?O.length:0;let Le=0;V.morphAttributes.position!==void 0&&(Le=1),V.morphAttributes.normal!==void 0&&(Le=2),V.morphAttributes.color!==void 0&&(Le=3);let Ie,Ne,ue,ye;if(ee){const at=lr[ee];Ie=at.vertexShader,Ne=at.fragmentShader}else Ie=T.vertexShader,Ne=T.fragmentShader,u.update(T),ue=u.getVertexShaderID(T),ye=u.getFragmentShaderID(T);const me=a.getRenderTarget(),Fe=a.state.buffers.depth.getReversed(),Ze=z.isInstancedMesh===!0,Je=z.isBatchedMesh===!0,Bt=!!T.map,ut=!!T.matcap,bt=!!K,It=!!T.aoMap,ft=!!T.lightMap,Jt=!!T.bumpMap,zt=!!T.normalMap,bn=!!T.displacementMap,q=!!T.emissiveMap,Vt=!!T.metalnessMap,dt=!!T.roughnessMap,Pt=T.anisotropy>0,De=T.clearcoat>0,Xt=T.dispersion>0,U=T.iridescence>0,b=T.sheen>0,te=T.transmission>0,he=Pt&&!!T.anisotropyMap,ge=De&&!!T.clearcoatMap,Me=De&&!!T.clearcoatNormalMap,Pe=De&&!!T.clearcoatRoughnessMap,fe=U&&!!T.iridescenceMap,pe=U&&!!T.iridescenceThicknessMap,Oe=b&&!!T.sheenColorMap,Be=b&&!!T.sheenRoughnessMap,be=!!T.specularMap,Ee=!!T.specularColorMap,nt=!!T.specularIntensityMap,st=te&&!!T.transmissionMap,mt=te&&!!T.thicknessMap,W=!!T.gradientMap,we=!!T.alphaMap,de=T.alphaTest>0,ke=!!T.alphaHash,Ce=!!T.extensions;let _e=hr;T.toneMapped&&(me===null||me.isXRRenderTarget===!0)&&(_e=a.toneMapping);const Xe={shaderID:ee,shaderType:T.type,shaderName:T.name,vertexShader:Ie,fragmentShader:Ne,defines:T.defines,customVertexShaderID:ue,customFragmentShaderID:ye,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Je,batchingColor:Je&&z._colorsTexture!==null,instancing:Ze,instancingColor:Ze&&z.instanceColor!==null,instancingMorph:Ze&&z.morphTexture!==null,outputColorSpace:me===null?a.outputColorSpace:me.isXRRenderTarget===!0?me.texture.colorSpace:yt.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:Bt,matcap:ut,envMap:bt,envMapMode:bt&&K.mapping,envMapCubeUVHeight:X,aoMap:It,lightMap:ft,bumpMap:Jt,normalMap:zt,displacementMap:bn,emissiveMap:q,normalMapObjectSpace:zt&&T.normalMapType===j1,normalMapTangentSpace:zt&&T.normalMapType===xp,packedNormalMap:zt&&T.normalMapType===xp&&dC(T.normalMap.format),metalnessMap:Vt,roughnessMap:dt,anisotropy:Pt,anisotropyMap:he,clearcoat:De,clearcoatMap:ge,clearcoatNormalMap:Me,clearcoatRoughnessMap:Pe,dispersion:Xt,iridescence:U,iridescenceMap:fe,iridescenceThicknessMap:pe,sheen:b,sheenColorMap:Oe,sheenRoughnessMap:Be,specularMap:be,specularColorMap:Ee,specularIntensityMap:nt,transmission:te,transmissionMap:st,thicknessMap:mt,gradientMap:W,opaque:T.transparent===!1&&T.blending===lo&&T.alphaToCoverage===!1,alphaMap:we,alphaTest:de,alphaHash:ke,combine:T.combine,mapUv:Bt&&E(T.map.channel),aoMapUv:It&&E(T.aoMap.channel),lightMapUv:ft&&E(T.lightMap.channel),bumpMapUv:Jt&&E(T.bumpMap.channel),normalMapUv:zt&&E(T.normalMap.channel),displacementMapUv:bn&&E(T.displacementMap.channel),emissiveMapUv:q&&E(T.emissiveMap.channel),metalnessMapUv:Vt&&E(T.metalnessMap.channel),roughnessMapUv:dt&&E(T.roughnessMap.channel),anisotropyMapUv:he&&E(T.anisotropyMap.channel),clearcoatMapUv:ge&&E(T.clearcoatMap.channel),clearcoatNormalMapUv:Me&&E(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&E(T.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&E(T.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&E(T.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&E(T.sheenColorMap.channel),sheenRoughnessMapUv:Be&&E(T.sheenRoughnessMap.channel),specularMapUv:be&&E(T.specularMap.channel),specularColorMapUv:Ee&&E(T.specularColorMap.channel),specularIntensityMapUv:nt&&E(T.specularIntensityMap.channel),transmissionMapUv:st&&E(T.transmissionMap.channel),thicknessMapUv:mt&&E(T.thicknessMap.channel),alphaMapUv:we&&E(T.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(zt||Pt),vertexNormals:!!V.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!V.attributes.uv&&(Bt||we),fog:!!Q,useFog:T.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||V.attributes.normal===void 0&&zt===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Fe,skinning:z.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ne,morphTextureStride:Le,numDirLights:P.directional.length,numPointLights:P.point.length,numSpotLights:P.spot.length,numSpotLightMaps:P.spotLightMap.length,numRectAreaLights:P.rectArea.length,numHemiLights:P.hemi.length,numDirLightShadows:P.directionalShadowMap.length,numPointLightShadows:P.pointShadowMap.length,numSpotLightShadows:P.spotShadowMap.length,numSpotLightShadowsWithMaps:P.numSpotLightShadowsWithMaps,numLightProbes:P.numLightProbes,numLightProbeGrids:$.length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:T.dithering,shadowMapEnabled:a.shadowMap.enabled&&k.length>0,shadowMapType:a.shadowMap.type,toneMapping:_e,decodeVideoTexture:Bt&&T.map.isVideoTexture===!0&&yt.getTransfer(T.map.colorSpace)===Lt,decodeVideoTextureEmissive:q&&T.emissiveMap.isVideoTexture===!0&&yt.getTransfer(T.emissiveMap.colorSpace)===Lt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===Fi,flipSided:T.side===li,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ce&&T.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&T.extensions.multiDraw===!0||Je)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Xe.vertexUv1s=d.has(1),Xe.vertexUv2s=d.has(2),Xe.vertexUv3s=d.has(3),d.clear(),Xe}function x(T){const P=[];if(T.shaderID?P.push(T.shaderID):(P.push(T.customVertexShaderID),P.push(T.customFragmentShaderID)),T.defines!==void 0)for(const k in T.defines)P.push(k),P.push(T.defines[k]);return T.isRawShaderMaterial===!1&&(S(P,T),w(P,T),P.push(a.outputColorSpace)),P.push(T.customProgramCacheKey),P.join()}function S(T,P){T.push(P.precision),T.push(P.outputColorSpace),T.push(P.envMapMode),T.push(P.envMapCubeUVHeight),T.push(P.mapUv),T.push(P.alphaMapUv),T.push(P.lightMapUv),T.push(P.aoMapUv),T.push(P.bumpMapUv),T.push(P.normalMapUv),T.push(P.displacementMapUv),T.push(P.emissiveMapUv),T.push(P.metalnessMapUv),T.push(P.roughnessMapUv),T.push(P.anisotropyMapUv),T.push(P.clearcoatMapUv),T.push(P.clearcoatNormalMapUv),T.push(P.clearcoatRoughnessMapUv),T.push(P.iridescenceMapUv),T.push(P.iridescenceThicknessMapUv),T.push(P.sheenColorMapUv),T.push(P.sheenRoughnessMapUv),T.push(P.specularMapUv),T.push(P.specularColorMapUv),T.push(P.specularIntensityMapUv),T.push(P.transmissionMapUv),T.push(P.thicknessMapUv),T.push(P.combine),T.push(P.fogExp2),T.push(P.sizeAttenuation),T.push(P.morphTargetsCount),T.push(P.morphAttributeCount),T.push(P.numDirLights),T.push(P.numPointLights),T.push(P.numSpotLights),T.push(P.numSpotLightMaps),T.push(P.numHemiLights),T.push(P.numRectAreaLights),T.push(P.numDirLightShadows),T.push(P.numPointLightShadows),T.push(P.numSpotLightShadows),T.push(P.numSpotLightShadowsWithMaps),T.push(P.numLightProbes),T.push(P.shadowMapType),T.push(P.toneMapping),T.push(P.numClippingPlanes),T.push(P.numClipIntersection),T.push(P.depthPacking)}function w(T,P){c.disableAll(),P.instancing&&c.enable(0),P.instancingColor&&c.enable(1),P.instancingMorph&&c.enable(2),P.matcap&&c.enable(3),P.envMap&&c.enable(4),P.normalMapObjectSpace&&c.enable(5),P.normalMapTangentSpace&&c.enable(6),P.clearcoat&&c.enable(7),P.iridescence&&c.enable(8),P.alphaTest&&c.enable(9),P.vertexColors&&c.enable(10),P.vertexAlphas&&c.enable(11),P.vertexUv1s&&c.enable(12),P.vertexUv2s&&c.enable(13),P.vertexUv3s&&c.enable(14),P.vertexTangents&&c.enable(15),P.anisotropy&&c.enable(16),P.alphaHash&&c.enable(17),P.batching&&c.enable(18),P.dispersion&&c.enable(19),P.batchingColor&&c.enable(20),P.gradientMap&&c.enable(21),P.packedNormalMap&&c.enable(22),P.vertexNormals&&c.enable(23),T.push(c.mask),c.disableAll(),P.fog&&c.enable(0),P.useFog&&c.enable(1),P.flatShading&&c.enable(2),P.logarithmicDepthBuffer&&c.enable(3),P.reversedDepthBuffer&&c.enable(4),P.skinning&&c.enable(5),P.morphTargets&&c.enable(6),P.morphNormals&&c.enable(7),P.morphColors&&c.enable(8),P.premultipliedAlpha&&c.enable(9),P.shadowMapEnabled&&c.enable(10),P.doubleSided&&c.enable(11),P.flipSided&&c.enable(12),P.useDepthPacking&&c.enable(13),P.dithering&&c.enable(14),P.transmission&&c.enable(15),P.sheen&&c.enable(16),P.opaque&&c.enable(17),P.pointsUvs&&c.enable(18),P.decodeVideoTexture&&c.enable(19),P.decodeVideoTextureEmissive&&c.enable(20),P.alphaToCoverage&&c.enable(21),P.numLightProbeGrids>0&&c.enable(22),T.push(c.mask)}function R(T){const P=y[T.type];let k;if(P){const F=lr[P];k=PE.clone(F.uniforms)}else k=T.uniforms;return k}function C(T,P){let k=p.get(P);return k!==void 0?++k.usedTimes:(k=new lC(a,P,T,s),h.push(k),p.set(P,k)),k}function L(T){if(--T.usedTimes===0){const P=h.indexOf(T);h[P]=h[h.length-1],h.pop(),p.delete(T.cacheKey),T.destroy()}}function D(T){u.remove(T)}function I(){u.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:R,acquireProgram:C,releaseProgram:L,releaseShaderCache:D,programs:h,dispose:I}}function pC(){let a=new WeakMap;function e(c){return a.has(c)}function t(c){let u=a.get(c);return u===void 0&&(u={},a.set(c,u)),u}function i(c){a.delete(c)}function s(c,u,d){a.get(c)[u]=d}function o(){a=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:o}}function mC(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.material.id!==e.material.id?a.material.id-e.material.id:a.materialVariant!==e.materialVariant?a.materialVariant-e.materialVariant:a.z!==e.z?a.z-e.z:a.id-e.id}function sv(a,e){return a.groupOrder!==e.groupOrder?a.groupOrder-e.groupOrder:a.renderOrder!==e.renderOrder?a.renderOrder-e.renderOrder:a.z!==e.z?e.z-a.z:a.id-e.id}function av(){const a=[];let e=0;const t=[],i=[],s=[];function o(){e=0,t.length=0,i.length=0,s.length=0}function c(g){let y=0;return g.isInstancedMesh&&(y+=2),g.isSkinnedMesh&&(y+=1),y}function u(g,y,E,M,x,S){let w=a[e];return w===void 0?(w={id:g.id,object:g,geometry:y,material:E,materialVariant:c(g),groupOrder:M,renderOrder:g.renderOrder,z:x,group:S},a[e]=w):(w.id=g.id,w.object=g,w.geometry=y,w.material=E,w.materialVariant=c(g),w.groupOrder=M,w.renderOrder=g.renderOrder,w.z=x,w.group=S),e++,w}function d(g,y,E,M,x,S){const w=u(g,y,E,M,x,S);E.transmission>0?i.push(w):E.transparent===!0?s.push(w):t.push(w)}function h(g,y,E,M,x,S){const w=u(g,y,E,M,x,S);E.transmission>0?i.unshift(w):E.transparent===!0?s.unshift(w):t.unshift(w)}function p(g,y){t.length>1&&t.sort(g||mC),i.length>1&&i.sort(y||sv),s.length>1&&s.sort(y||sv)}function _(){for(let g=e,y=a.length;g<y;g++){const E=a[g];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:i,transparent:s,init:o,push:d,unshift:h,finish:_,sort:p}}function gC(){let a=new WeakMap;function e(i,s){const o=a.get(i);let c;return o===void 0?(c=new av,a.set(i,[c])):s>=o.length?(c=new av,o.push(c)):c=o[s],c}function t(){a=new WeakMap}return{get:e,dispose:t}}function _C(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new se,color:new pt};break;case"SpotLight":t={position:new se,direction:new se,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new se,halfWidth:new se,halfHeight:new se};break}return a[e.id]=t,t}}}function vC(){const a={};return{get:function(e){if(a[e.id]!==void 0)return a[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return a[e.id]=t,t}}}let xC=0;function yC(a,e){return(e.castShadow?2:0)-(a.castShadow?2:0)+(e.map?1:0)-(a.map?1:0)}function SC(a){const e=new _C,t=vC(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new se);const s=new se,o=new fn,c=new fn;function u(h){let p=0,_=0,g=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let y=0,E=0,M=0,x=0,S=0,w=0,R=0,C=0,L=0,D=0,I=0;h.sort(yC);for(let P=0,k=h.length;P<k;P++){const F=h[P],z=F.color,$=F.intensity,Q=F.distance;let V=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===da?V=F.shadow.map.texture:V=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)p+=z.r*$,_+=z.g*$,g+=z.b*$;else if(F.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(F.sh.coefficients[J],$);I++}else if(F.isDirectionalLight){const J=e.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const j=F.shadow,K=t.get(F);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,i.directionalShadow[y]=K,i.directionalShadowMap[y]=V,i.directionalShadowMatrix[y]=F.shadow.matrix,w++}i.directional[y]=J,y++}else if(F.isSpotLight){const J=e.get(F);J.position.setFromMatrixPosition(F.matrixWorld),J.color.copy(z).multiplyScalar($),J.distance=Q,J.coneCos=Math.cos(F.angle),J.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),J.decay=F.decay,i.spot[M]=J;const j=F.shadow;if(F.map&&(i.spotLightMap[L]=F.map,L++,j.updateMatrices(F),F.castShadow&&D++),i.spotLightMatrix[M]=j.matrix,F.castShadow){const K=t.get(F);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,i.spotShadow[M]=K,i.spotShadowMap[M]=V,C++}M++}else if(F.isRectAreaLight){const J=e.get(F);J.color.copy(z).multiplyScalar($),J.halfWidth.set(F.width*.5,0,0),J.halfHeight.set(0,F.height*.5,0),i.rectArea[x]=J,x++}else if(F.isPointLight){const J=e.get(F);if(J.color.copy(F.color).multiplyScalar(F.intensity),J.distance=F.distance,J.decay=F.decay,F.castShadow){const j=F.shadow,K=t.get(F);K.shadowIntensity=j.intensity,K.shadowBias=j.bias,K.shadowNormalBias=j.normalBias,K.shadowRadius=j.radius,K.shadowMapSize=j.mapSize,K.shadowCameraNear=j.camera.near,K.shadowCameraFar=j.camera.far,i.pointShadow[E]=K,i.pointShadowMap[E]=V,i.pointShadowMatrix[E]=F.shadow.matrix,R++}i.point[E]=J,E++}else if(F.isHemisphereLight){const J=e.get(F);J.skyColor.copy(F.color).multiplyScalar($),J.groundColor.copy(F.groundColor).multiplyScalar($),i.hemi[S]=J,S++}}x>0&&(a.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ue.LTC_FLOAT_1,i.rectAreaLTC2=Ue.LTC_FLOAT_2):(i.rectAreaLTC1=Ue.LTC_HALF_1,i.rectAreaLTC2=Ue.LTC_HALF_2)),i.ambient[0]=p,i.ambient[1]=_,i.ambient[2]=g;const T=i.hash;(T.directionalLength!==y||T.pointLength!==E||T.spotLength!==M||T.rectAreaLength!==x||T.hemiLength!==S||T.numDirectionalShadows!==w||T.numPointShadows!==R||T.numSpotShadows!==C||T.numSpotMaps!==L||T.numLightProbes!==I)&&(i.directional.length=y,i.spot.length=M,i.rectArea.length=x,i.point.length=E,i.hemi.length=S,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=C+L-D,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=I,T.directionalLength=y,T.pointLength=E,T.spotLength=M,T.rectAreaLength=x,T.hemiLength=S,T.numDirectionalShadows=w,T.numPointShadows=R,T.numSpotShadows=C,T.numSpotMaps=L,T.numLightProbes=I,i.version=xC++)}function d(h,p){let _=0,g=0,y=0,E=0,M=0;const x=p.matrixWorldInverse;for(let S=0,w=h.length;S<w;S++){const R=h[S];if(R.isDirectionalLight){const C=i.directional[_];C.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),_++}else if(R.isSpotLight){const C=i.spot[y];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(x),C.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(x),y++}else if(R.isRectAreaLight){const C=i.rectArea[E];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(x),c.identity(),o.copy(R.matrixWorld),o.premultiply(x),c.extractRotation(o),C.halfWidth.set(R.width*.5,0,0),C.halfHeight.set(0,R.height*.5,0),C.halfWidth.applyMatrix4(c),C.halfHeight.applyMatrix4(c),E++}else if(R.isPointLight){const C=i.point[g];C.position.setFromMatrixPosition(R.matrixWorld),C.position.applyMatrix4(x),g++}else if(R.isHemisphereLight){const C=i.hemi[M];C.direction.setFromMatrixPosition(R.matrixWorld),C.direction.transformDirection(x),M++}}}return{setup:u,setupView:d,state:i}}function ov(a){const e=new SC(a),t=[],i=[],s=[];function o(g){_.camera=g,t.length=0,i.length=0,s.length=0}function c(g){t.push(g)}function u(g){i.push(g)}function d(g){s.push(g)}function h(){e.setup(t)}function p(g){e.setupView(t,g)}const _={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:o,state:_,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:u,pushLightProbeGrid:d}}function MC(a){let e=new WeakMap;function t(s,o=0){const c=e.get(s);let u;return c===void 0?(u=new ov(a),e.set(s,[u])):o>=c.length?(u=new ov(a),c.push(u)):u=c[o],u}function i(){e=new WeakMap}return{get:t,dispose:i}}const EC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,TC=`uniform sampler2D shadow_pass;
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
}`,wC=[new se(1,0,0),new se(-1,0,0),new se(0,1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1)],bC=[new se(0,-1,0),new se(0,-1,0),new se(0,0,1),new se(0,0,-1),new se(0,-1,0),new se(0,-1,0)],lv=new fn,hl=new se,mh=new se;function AC(a,e,t){let i=new rm;const s=new Et,o=new Et,c=new on,u=new IE,d=new UE,h={},p=t.maxTextureSize,_={[As]:li,[li]:As,[Fi]:Fi},g=new vr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:EC,fragmentShader:TC}),y=g.clone();y.defines.HORIZONTAL_PASS=1;const E=new wi;E.setAttribute("position",new mr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const M=new kt(E,g),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vu;let S=this.type;this.render=function(D,I,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||D.length===0)return;this.type===hx&&(rt("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=vu);const P=a.getRenderTarget(),k=a.getActiveCubeFace(),F=a.getActiveMipmapLevel(),z=a.state;z.setBlending(zr),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const $=S!==this.type;$&&I.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(V=>V.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,V=D.length;Q<V;Q++){const J=D[Q],j=J.shadow;if(j===void 0){rt("WebGLShadowMap:",J,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);const K=j.getFrameExtents();s.multiply(K),o.copy(j.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(o.x=Math.floor(p/K.x),s.x=o.x*K.x,j.mapSize.x=o.x),s.y>p&&(o.y=Math.floor(p/K.y),s.y=o.y*K.y,j.mapSize.y=o.y));const X=a.state.buffers.depth.getReversed();if(j.camera._reversedDepth=X,j.map===null||$===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===xl){if(J.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new pr(s.x,s.y,{format:da,type:Wr,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),j.map.texture.name=J.name+".shadowMap",j.map.depthTexture=new vo(s.x,s.y,fr),j.map.depthTexture.name=J.name+".shadowMapDepth",j.map.depthTexture.format=Xr,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Pn,j.map.depthTexture.magFilter=Pn}else J.isPointLight?(j.map=new Hx(s.x),j.map.depthTexture=new CE(s.x,_r)):(j.map=new pr(s.x,s.y),j.map.depthTexture=new vo(s.x,s.y,_r)),j.map.depthTexture.name=J.name+".shadowMap",j.map.depthTexture.format=Xr,this.type===vu?(j.map.depthTexture.compareFunction=X?em:Qp,j.map.depthTexture.minFilter=Gn,j.map.depthTexture.magFilter=Gn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Pn,j.map.depthTexture.magFilter=Pn);j.camera.updateProjectionMatrix()}const ee=j.map.isWebGLCubeRenderTarget?6:1;for(let O=0;O<ee;O++){if(j.map.isWebGLCubeRenderTarget)a.setRenderTarget(j.map,O),a.clear();else{O===0&&(a.setRenderTarget(j.map),a.clear());const ne=j.getViewport(O);c.set(o.x*ne.x,o.y*ne.y,o.x*ne.z,o.y*ne.w),z.viewport(c)}if(J.isPointLight){const ne=j.camera,Le=j.matrix,Ie=J.distance||ne.far;Ie!==ne.far&&(ne.far=Ie,ne.updateProjectionMatrix()),hl.setFromMatrixPosition(J.matrixWorld),ne.position.copy(hl),mh.copy(ne.position),mh.add(wC[O]),ne.up.copy(bC[O]),ne.lookAt(mh),ne.updateMatrixWorld(),Le.makeTranslation(-hl.x,-hl.y,-hl.z),lv.multiplyMatrices(ne.projectionMatrix,ne.matrixWorldInverse),j._frustum.setFromProjectionMatrix(lv,ne.coordinateSystem,ne.reversedDepth)}else j.updateMatrices(J);i=j.getFrustum(),C(I,T,j.camera,J,this.type)}j.isPointLightShadow!==!0&&this.type===xl&&w(j,T),j.needsUpdate=!1}S=this.type,x.needsUpdate=!1,a.setRenderTarget(P,k,F)};function w(D,I){const T=e.update(M);g.defines.VSM_SAMPLES!==D.blurSamples&&(g.defines.VSM_SAMPLES=D.blurSamples,y.defines.VSM_SAMPLES=D.blurSamples,g.needsUpdate=!0,y.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new pr(s.x,s.y,{format:da,type:Wr})),g.uniforms.shadow_pass.value=D.map.depthTexture,g.uniforms.resolution.value=D.mapSize,g.uniforms.radius.value=D.radius,a.setRenderTarget(D.mapPass),a.clear(),a.renderBufferDirect(I,null,T,g,M,null),y.uniforms.shadow_pass.value=D.mapPass.texture,y.uniforms.resolution.value=D.mapSize,y.uniforms.radius.value=D.radius,a.setRenderTarget(D.map),a.clear(),a.renderBufferDirect(I,null,T,y,M,null)}function R(D,I,T,P){let k=null;const F=T.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(F!==void 0)k=F;else if(k=T.isPointLight===!0?d:u,a.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){const z=k.uuid,$=I.uuid;let Q=h[z];Q===void 0&&(Q={},h[z]=Q);let V=Q[$];V===void 0&&(V=k.clone(),Q[$]=V,I.addEventListener("dispose",L)),k=V}if(k.visible=I.visible,k.wireframe=I.wireframe,P===xl?k.side=I.shadowSide!==null?I.shadowSide:I.side:k.side=I.shadowSide!==null?I.shadowSide:_[I.side],k.alphaMap=I.alphaMap,k.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,k.map=I.map,k.clipShadows=I.clipShadows,k.clippingPlanes=I.clippingPlanes,k.clipIntersection=I.clipIntersection,k.displacementMap=I.displacementMap,k.displacementScale=I.displacementScale,k.displacementBias=I.displacementBias,k.wireframeLinewidth=I.wireframeLinewidth,k.linewidth=I.linewidth,T.isPointLight===!0&&k.isMeshDistanceMaterial===!0){const z=a.properties.get(k);z.light=T}return k}function C(D,I,T,P,k){if(D.visible===!1)return;if(D.layers.test(I.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&k===xl)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,D.matrixWorld);const $=e.update(D),Q=D.material;if(Array.isArray(Q)){const V=$.groups;for(let J=0,j=V.length;J<j;J++){const K=V[J],X=Q[K.materialIndex];if(X&&X.visible){const ee=R(D,X,P,k);D.onBeforeShadow(a,D,I,T,$,ee,K),a.renderBufferDirect(T,null,$,ee,D,K),D.onAfterShadow(a,D,I,T,$,ee,K)}}}else if(Q.visible){const V=R(D,Q,P,k);D.onBeforeShadow(a,D,I,T,$,V,null),a.renderBufferDirect(T,null,$,V,D,null),D.onAfterShadow(a,D,I,T,$,V,null)}}const z=D.children;for(let $=0,Q=z.length;$<Q;$++)C(z[$],I,T,P,k)}function L(D){D.target.removeEventListener("dispose",L);for(const T in h){const P=h[T],k=D.target.uuid;k in P&&(P[k].dispose(),delete P[k])}}}function CC(a,e){function t(){let W=!1;const we=new on;let de=null;const ke=new on(0,0,0,0);return{setMask:function(Ce){de!==Ce&&!W&&(a.colorMask(Ce,Ce,Ce,Ce),de=Ce)},setLocked:function(Ce){W=Ce},setClear:function(Ce,_e,Xe,at,Ut){Ut===!0&&(Ce*=at,_e*=at,Xe*=at),we.set(Ce,_e,Xe,at),ke.equals(we)===!1&&(a.clearColor(Ce,_e,Xe,at),ke.copy(we))},reset:function(){W=!1,de=null,ke.set(-1,0,0,0)}}}function i(){let W=!1,we=!1,de=null,ke=null,Ce=null;return{setReversed:function(_e){if(we!==_e){const Xe=e.get("EXT_clip_control");_e?Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.ZERO_TO_ONE_EXT):Xe.clipControlEXT(Xe.LOWER_LEFT_EXT,Xe.NEGATIVE_ONE_TO_ONE_EXT),we=_e;const at=Ce;Ce=null,this.setClear(at)}},getReversed:function(){return we},setTest:function(_e){_e?me(a.DEPTH_TEST):Fe(a.DEPTH_TEST)},setMask:function(_e){de!==_e&&!W&&(a.depthMask(_e),de=_e)},setFunc:function(_e){if(we&&(_e=nE[_e]),ke!==_e){switch(_e){case Ih:a.depthFunc(a.NEVER);break;case Uh:a.depthFunc(a.ALWAYS);break;case Fh:a.depthFunc(a.LESS);break;case go:a.depthFunc(a.LEQUAL);break;case Oh:a.depthFunc(a.EQUAL);break;case kh:a.depthFunc(a.GEQUAL);break;case Bh:a.depthFunc(a.GREATER);break;case zh:a.depthFunc(a.NOTEQUAL);break;default:a.depthFunc(a.LEQUAL)}ke=_e}},setLocked:function(_e){W=_e},setClear:function(_e){Ce!==_e&&(Ce=_e,we&&(_e=1-_e),a.clearDepth(_e))},reset:function(){W=!1,de=null,ke=null,Ce=null,we=!1}}}function s(){let W=!1,we=null,de=null,ke=null,Ce=null,_e=null,Xe=null,at=null,Ut=null;return{setTest:function(At){W||(At?me(a.STENCIL_TEST):Fe(a.STENCIL_TEST))},setMask:function(At){we!==At&&!W&&(a.stencilMask(At),we=At)},setFunc:function(At,Wn,bi){(de!==At||ke!==Wn||Ce!==bi)&&(a.stencilFunc(At,Wn,bi),de=At,ke=Wn,Ce=bi)},setOp:function(At,Wn,bi){(_e!==At||Xe!==Wn||at!==bi)&&(a.stencilOp(At,Wn,bi),_e=At,Xe=Wn,at=bi)},setLocked:function(At){W=At},setClear:function(At){Ut!==At&&(a.clearStencil(At),Ut=At)},reset:function(){W=!1,we=null,de=null,ke=null,Ce=null,_e=null,Xe=null,at=null,Ut=null}}}const o=new t,c=new i,u=new s,d=new WeakMap,h=new WeakMap;let p={},_={},g={},y=new WeakMap,E=[],M=null,x=!1,S=null,w=null,R=null,C=null,L=null,D=null,I=null,T=new pt(0,0,0),P=0,k=!1,F=null,z=null,$=null,Q=null,V=null;const J=a.getParameter(a.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let j=!1,K=0;const X=a.getParameter(a.VERSION);X.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(X)[1]),j=K>=1):X.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),j=K>=2);let ee=null,O={};const ne=a.getParameter(a.SCISSOR_BOX),Le=a.getParameter(a.VIEWPORT),Ie=new on().fromArray(ne),Ne=new on().fromArray(Le);function ue(W,we,de,ke){const Ce=new Uint8Array(4),_e=a.createTexture();a.bindTexture(W,_e),a.texParameteri(W,a.TEXTURE_MIN_FILTER,a.NEAREST),a.texParameteri(W,a.TEXTURE_MAG_FILTER,a.NEAREST);for(let Xe=0;Xe<de;Xe++)W===a.TEXTURE_3D||W===a.TEXTURE_2D_ARRAY?a.texImage3D(we,0,a.RGBA,1,1,ke,0,a.RGBA,a.UNSIGNED_BYTE,Ce):a.texImage2D(we+Xe,0,a.RGBA,1,1,0,a.RGBA,a.UNSIGNED_BYTE,Ce);return _e}const ye={};ye[a.TEXTURE_2D]=ue(a.TEXTURE_2D,a.TEXTURE_2D,1),ye[a.TEXTURE_CUBE_MAP]=ue(a.TEXTURE_CUBE_MAP,a.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[a.TEXTURE_2D_ARRAY]=ue(a.TEXTURE_2D_ARRAY,a.TEXTURE_2D_ARRAY,1,1),ye[a.TEXTURE_3D]=ue(a.TEXTURE_3D,a.TEXTURE_3D,1,1),o.setClear(0,0,0,1),c.setClear(1),u.setClear(0),me(a.DEPTH_TEST),c.setFunc(go),Jt(!1),zt(l0),me(a.CULL_FACE),It(zr);function me(W){p[W]!==!0&&(a.enable(W),p[W]=!0)}function Fe(W){p[W]!==!1&&(a.disable(W),p[W]=!1)}function Ze(W,we){return g[W]!==we?(a.bindFramebuffer(W,we),g[W]=we,W===a.DRAW_FRAMEBUFFER&&(g[a.FRAMEBUFFER]=we),W===a.FRAMEBUFFER&&(g[a.DRAW_FRAMEBUFFER]=we),!0):!1}function Je(W,we){let de=E,ke=!1;if(W){de=y.get(we),de===void 0&&(de=[],y.set(we,de));const Ce=W.textures;if(de.length!==Ce.length||de[0]!==a.COLOR_ATTACHMENT0){for(let _e=0,Xe=Ce.length;_e<Xe;_e++)de[_e]=a.COLOR_ATTACHMENT0+_e;de.length=Ce.length,ke=!0}}else de[0]!==a.BACK&&(de[0]=a.BACK,ke=!0);ke&&a.drawBuffers(de)}function Bt(W){return M!==W?(a.useProgram(W),M=W,!0):!1}const ut={[ta]:a.FUNC_ADD,[w1]:a.FUNC_SUBTRACT,[b1]:a.FUNC_REVERSE_SUBTRACT};ut[A1]=a.MIN,ut[C1]=a.MAX;const bt={[R1]:a.ZERO,[P1]:a.ONE,[N1]:a.SRC_COLOR,[Dh]:a.SRC_ALPHA,[O1]:a.SRC_ALPHA_SATURATE,[U1]:a.DST_COLOR,[L1]:a.DST_ALPHA,[D1]:a.ONE_MINUS_SRC_COLOR,[Lh]:a.ONE_MINUS_SRC_ALPHA,[F1]:a.ONE_MINUS_DST_COLOR,[I1]:a.ONE_MINUS_DST_ALPHA,[k1]:a.CONSTANT_COLOR,[B1]:a.ONE_MINUS_CONSTANT_COLOR,[z1]:a.CONSTANT_ALPHA,[V1]:a.ONE_MINUS_CONSTANT_ALPHA};function It(W,we,de,ke,Ce,_e,Xe,at,Ut,At){if(W===zr){x===!0&&(Fe(a.BLEND),x=!1);return}if(x===!1&&(me(a.BLEND),x=!0),W!==T1){if(W!==S||At!==k){if((w!==ta||L!==ta)&&(a.blendEquation(a.FUNC_ADD),w=ta,L=ta),At)switch(W){case lo:a.blendFuncSeparate(a.ONE,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case c0:a.blendFunc(a.ONE,a.ONE);break;case u0:a.blendFuncSeparate(a.ZERO,a.ONE_MINUS_SRC_COLOR,a.ZERO,a.ONE);break;case f0:a.blendFuncSeparate(a.DST_COLOR,a.ONE_MINUS_SRC_ALPHA,a.ZERO,a.ONE);break;default:wt("WebGLState: Invalid blending: ",W);break}else switch(W){case lo:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE_MINUS_SRC_ALPHA,a.ONE,a.ONE_MINUS_SRC_ALPHA);break;case c0:a.blendFuncSeparate(a.SRC_ALPHA,a.ONE,a.ONE,a.ONE);break;case u0:wt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case f0:wt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:wt("WebGLState: Invalid blending: ",W);break}R=null,C=null,D=null,I=null,T.set(0,0,0),P=0,S=W,k=At}return}Ce=Ce||we,_e=_e||de,Xe=Xe||ke,(we!==w||Ce!==L)&&(a.blendEquationSeparate(ut[we],ut[Ce]),w=we,L=Ce),(de!==R||ke!==C||_e!==D||Xe!==I)&&(a.blendFuncSeparate(bt[de],bt[ke],bt[_e],bt[Xe]),R=de,C=ke,D=_e,I=Xe),(at.equals(T)===!1||Ut!==P)&&(a.blendColor(at.r,at.g,at.b,Ut),T.copy(at),P=Ut),S=W,k=!1}function ft(W,we){W.side===Fi?Fe(a.CULL_FACE):me(a.CULL_FACE);let de=W.side===li;we&&(de=!de),Jt(de),W.blending===lo&&W.transparent===!1?It(zr):It(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),c.setFunc(W.depthFunc),c.setTest(W.depthTest),c.setMask(W.depthWrite),o.setMask(W.colorWrite);const ke=W.stencilWrite;u.setTest(ke),ke&&(u.setMask(W.stencilWriteMask),u.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),u.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),q(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?me(a.SAMPLE_ALPHA_TO_COVERAGE):Fe(a.SAMPLE_ALPHA_TO_COVERAGE)}function Jt(W){F!==W&&(W?a.frontFace(a.CW):a.frontFace(a.CCW),F=W)}function zt(W){W!==M1?(me(a.CULL_FACE),W!==z&&(W===l0?a.cullFace(a.BACK):W===E1?a.cullFace(a.FRONT):a.cullFace(a.FRONT_AND_BACK))):Fe(a.CULL_FACE),z=W}function bn(W){W!==$&&(j&&a.lineWidth(W),$=W)}function q(W,we,de){W?(me(a.POLYGON_OFFSET_FILL),(Q!==we||V!==de)&&(Q=we,V=de,c.getReversed()&&(we=-we),a.polygonOffset(we,de))):Fe(a.POLYGON_OFFSET_FILL)}function Vt(W){W?me(a.SCISSOR_TEST):Fe(a.SCISSOR_TEST)}function dt(W){W===void 0&&(W=a.TEXTURE0+J-1),ee!==W&&(a.activeTexture(W),ee=W)}function Pt(W,we,de){de===void 0&&(ee===null?de=a.TEXTURE0+J-1:de=ee);let ke=O[de];ke===void 0&&(ke={type:void 0,texture:void 0},O[de]=ke),(ke.type!==W||ke.texture!==we)&&(ee!==de&&(a.activeTexture(de),ee=de),a.bindTexture(W,we||ye[W]),ke.type=W,ke.texture=we)}function De(){const W=O[ee];W!==void 0&&W.type!==void 0&&(a.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Xt(){try{a.compressedTexImage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function U(){try{a.compressedTexImage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function b(){try{a.texSubImage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function te(){try{a.texSubImage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function he(){try{a.compressedTexSubImage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function ge(){try{a.compressedTexSubImage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function Me(){try{a.texStorage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function Pe(){try{a.texStorage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function fe(){try{a.texImage2D(...arguments)}catch(W){wt("WebGLState:",W)}}function pe(){try{a.texImage3D(...arguments)}catch(W){wt("WebGLState:",W)}}function Oe(W){return _[W]!==void 0?_[W]:a.getParameter(W)}function Be(W,we){_[W]!==we&&(a.pixelStorei(W,we),_[W]=we)}function be(W){Ie.equals(W)===!1&&(a.scissor(W.x,W.y,W.z,W.w),Ie.copy(W))}function Ee(W){Ne.equals(W)===!1&&(a.viewport(W.x,W.y,W.z,W.w),Ne.copy(W))}function nt(W,we){let de=h.get(we);de===void 0&&(de=new WeakMap,h.set(we,de));let ke=de.get(W);ke===void 0&&(ke=a.getUniformBlockIndex(we,W.name),de.set(W,ke))}function st(W,we){const ke=h.get(we).get(W);d.get(we)!==ke&&(a.uniformBlockBinding(we,ke,W.__bindingPointIndex),d.set(we,ke))}function mt(){a.disable(a.BLEND),a.disable(a.CULL_FACE),a.disable(a.DEPTH_TEST),a.disable(a.POLYGON_OFFSET_FILL),a.disable(a.SCISSOR_TEST),a.disable(a.STENCIL_TEST),a.disable(a.SAMPLE_ALPHA_TO_COVERAGE),a.blendEquation(a.FUNC_ADD),a.blendFunc(a.ONE,a.ZERO),a.blendFuncSeparate(a.ONE,a.ZERO,a.ONE,a.ZERO),a.blendColor(0,0,0,0),a.colorMask(!0,!0,!0,!0),a.clearColor(0,0,0,0),a.depthMask(!0),a.depthFunc(a.LESS),c.setReversed(!1),a.clearDepth(1),a.stencilMask(4294967295),a.stencilFunc(a.ALWAYS,0,4294967295),a.stencilOp(a.KEEP,a.KEEP,a.KEEP),a.clearStencil(0),a.cullFace(a.BACK),a.frontFace(a.CCW),a.polygonOffset(0,0),a.activeTexture(a.TEXTURE0),a.bindFramebuffer(a.FRAMEBUFFER,null),a.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),a.bindFramebuffer(a.READ_FRAMEBUFFER,null),a.useProgram(null),a.lineWidth(1),a.scissor(0,0,a.canvas.width,a.canvas.height),a.viewport(0,0,a.canvas.width,a.canvas.height),a.pixelStorei(a.PACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_ALIGNMENT,4),a.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),a.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),a.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.BROWSER_DEFAULT_WEBGL),a.pixelStorei(a.PACK_ROW_LENGTH,0),a.pixelStorei(a.PACK_SKIP_PIXELS,0),a.pixelStorei(a.PACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_ROW_LENGTH,0),a.pixelStorei(a.UNPACK_IMAGE_HEIGHT,0),a.pixelStorei(a.UNPACK_SKIP_PIXELS,0),a.pixelStorei(a.UNPACK_SKIP_ROWS,0),a.pixelStorei(a.UNPACK_SKIP_IMAGES,0),p={},_={},ee=null,O={},g={},y=new WeakMap,E=[],M=null,x=!1,S=null,w=null,R=null,C=null,L=null,D=null,I=null,T=new pt(0,0,0),P=0,k=!1,F=null,z=null,$=null,Q=null,V=null,Ie.set(0,0,a.canvas.width,a.canvas.height),Ne.set(0,0,a.canvas.width,a.canvas.height),o.reset(),c.reset(),u.reset()}return{buffers:{color:o,depth:c,stencil:u},enable:me,disable:Fe,bindFramebuffer:Ze,drawBuffers:Je,useProgram:Bt,setBlending:It,setMaterial:ft,setFlipSided:Jt,setCullFace:zt,setLineWidth:bn,setPolygonOffset:q,setScissorTest:Vt,activeTexture:dt,bindTexture:Pt,unbindTexture:De,compressedTexImage2D:Xt,compressedTexImage3D:U,texImage2D:fe,texImage3D:pe,pixelStorei:Be,getParameter:Oe,updateUBOMapping:nt,uniformBlockBinding:st,texStorage2D:Me,texStorage3D:Pe,texSubImage2D:b,texSubImage3D:te,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:be,viewport:Ee,reset:mt}}function RC(a,e,t,i,s,o,c){const u=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,d=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Et,p=new WeakMap,_=new Set;let g;const y=new WeakMap;let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(U,b){return E?new OffscreenCanvas(U,b):Ul("canvas")}function x(U,b,te){let he=1;const ge=Xt(U);if((ge.width>te||ge.height>te)&&(he=te/Math.max(ge.width,ge.height)),he<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const Me=Math.floor(he*ge.width),Pe=Math.floor(he*ge.height);g===void 0&&(g=M(Me,Pe));const fe=b?M(Me,Pe):g;return fe.width=Me,fe.height=Pe,fe.getContext("2d").drawImage(U,0,0,Me,Pe),rt("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Me+"x"+Pe+")."),fe}else return"data"in U&&rt("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),U;return U}function S(U){return U.generateMipmaps}function w(U){a.generateMipmap(U)}function R(U){return U.isWebGLCubeRenderTarget?a.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?a.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?a.TEXTURE_2D_ARRAY:a.TEXTURE_2D}function C(U,b,te,he,ge,Me=!1){if(U!==null){if(a[U]!==void 0)return a[U];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Pe;he&&(Pe=e.get("EXT_texture_norm16"),Pe||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let fe=b;if(b===a.RED&&(te===a.FLOAT&&(fe=a.R32F),te===a.HALF_FLOAT&&(fe=a.R16F),te===a.UNSIGNED_BYTE&&(fe=a.R8),te===a.UNSIGNED_SHORT&&Pe&&(fe=Pe.R16_EXT),te===a.SHORT&&Pe&&(fe=Pe.R16_SNORM_EXT)),b===a.RED_INTEGER&&(te===a.UNSIGNED_BYTE&&(fe=a.R8UI),te===a.UNSIGNED_SHORT&&(fe=a.R16UI),te===a.UNSIGNED_INT&&(fe=a.R32UI),te===a.BYTE&&(fe=a.R8I),te===a.SHORT&&(fe=a.R16I),te===a.INT&&(fe=a.R32I)),b===a.RG&&(te===a.FLOAT&&(fe=a.RG32F),te===a.HALF_FLOAT&&(fe=a.RG16F),te===a.UNSIGNED_BYTE&&(fe=a.RG8),te===a.UNSIGNED_SHORT&&Pe&&(fe=Pe.RG16_EXT),te===a.SHORT&&Pe&&(fe=Pe.RG16_SNORM_EXT)),b===a.RG_INTEGER&&(te===a.UNSIGNED_BYTE&&(fe=a.RG8UI),te===a.UNSIGNED_SHORT&&(fe=a.RG16UI),te===a.UNSIGNED_INT&&(fe=a.RG32UI),te===a.BYTE&&(fe=a.RG8I),te===a.SHORT&&(fe=a.RG16I),te===a.INT&&(fe=a.RG32I)),b===a.RGB_INTEGER&&(te===a.UNSIGNED_BYTE&&(fe=a.RGB8UI),te===a.UNSIGNED_SHORT&&(fe=a.RGB16UI),te===a.UNSIGNED_INT&&(fe=a.RGB32UI),te===a.BYTE&&(fe=a.RGB8I),te===a.SHORT&&(fe=a.RGB16I),te===a.INT&&(fe=a.RGB32I)),b===a.RGBA_INTEGER&&(te===a.UNSIGNED_BYTE&&(fe=a.RGBA8UI),te===a.UNSIGNED_SHORT&&(fe=a.RGBA16UI),te===a.UNSIGNED_INT&&(fe=a.RGBA32UI),te===a.BYTE&&(fe=a.RGBA8I),te===a.SHORT&&(fe=a.RGBA16I),te===a.INT&&(fe=a.RGBA32I)),b===a.RGB&&(te===a.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGB16_EXT),te===a.SHORT&&Pe&&(fe=Pe.RGB16_SNORM_EXT),te===a.UNSIGNED_INT_5_9_9_9_REV&&(fe=a.RGB9_E5),te===a.UNSIGNED_INT_10F_11F_11F_REV&&(fe=a.R11F_G11F_B10F)),b===a.RGBA){const pe=Me?Iu:yt.getTransfer(ge);te===a.FLOAT&&(fe=a.RGBA32F),te===a.HALF_FLOAT&&(fe=a.RGBA16F),te===a.UNSIGNED_BYTE&&(fe=pe===Lt?a.SRGB8_ALPHA8:a.RGBA8),te===a.UNSIGNED_SHORT&&Pe&&(fe=Pe.RGBA16_EXT),te===a.SHORT&&Pe&&(fe=Pe.RGBA16_SNORM_EXT),te===a.UNSIGNED_SHORT_4_4_4_4&&(fe=a.RGBA4),te===a.UNSIGNED_SHORT_5_5_5_1&&(fe=a.RGB5_A1)}return(fe===a.R16F||fe===a.R32F||fe===a.RG16F||fe===a.RG32F||fe===a.RGBA16F||fe===a.RGBA32F)&&e.get("EXT_color_buffer_float"),fe}function L(U,b){let te;return U?b===null||b===_r||b===Ll?te=a.DEPTH24_STENCIL8:b===fr?te=a.DEPTH32F_STENCIL8:b===Dl&&(te=a.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===_r||b===Ll?te=a.DEPTH_COMPONENT24:b===fr?te=a.DEPTH_COMPONENT32F:b===Dl&&(te=a.DEPTH_COMPONENT16),te}function D(U,b){return S(U)===!0||U.isFramebufferTexture&&U.minFilter!==Pn&&U.minFilter!==Gn?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function I(U){const b=U.target;b.removeEventListener("dispose",I),P(b),b.isVideoTexture&&p.delete(b),b.isHTMLTexture&&_.delete(b)}function T(U){const b=U.target;b.removeEventListener("dispose",T),F(b)}function P(U){const b=i.get(U);if(b.__webglInit===void 0)return;const te=U.source,he=y.get(te);if(he){const ge=he[b.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&k(U),Object.keys(he).length===0&&y.delete(te)}i.remove(U)}function k(U){const b=i.get(U);a.deleteTexture(b.__webglTexture);const te=U.source,he=y.get(te);delete he[b.__cacheKey],c.memory.textures--}function F(U){const b=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(b.__webglFramebuffer[he]))for(let ge=0;ge<b.__webglFramebuffer[he].length;ge++)a.deleteFramebuffer(b.__webglFramebuffer[he][ge]);else a.deleteFramebuffer(b.__webglFramebuffer[he]);b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer[he])}else{if(Array.isArray(b.__webglFramebuffer))for(let he=0;he<b.__webglFramebuffer.length;he++)a.deleteFramebuffer(b.__webglFramebuffer[he]);else a.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&a.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&a.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let he=0;he<b.__webglColorRenderbuffer.length;he++)b.__webglColorRenderbuffer[he]&&a.deleteRenderbuffer(b.__webglColorRenderbuffer[he]);b.__webglDepthRenderbuffer&&a.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const te=U.textures;for(let he=0,ge=te.length;he<ge;he++){const Me=i.get(te[he]);Me.__webglTexture&&(a.deleteTexture(Me.__webglTexture),c.memory.textures--),i.remove(te[he])}i.remove(U)}let z=0;function $(){z=0}function Q(){return z}function V(U){z=U}function J(){const U=z;return U>=s.maxTextures&&rt("WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+s.maxTextures),z+=1,U}function j(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function K(U,b){const te=i.get(U);if(U.isVideoTexture&&Pt(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&te.__version!==U.version){const he=U.image;if(he===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(te,U,b);return}}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(a.TEXTURE_2D,te.__webglTexture,a.TEXTURE0+b)}function X(U,b){const te=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){Fe(te,U,b);return}else U.isExternalTexture&&(te.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(a.TEXTURE_2D_ARRAY,te.__webglTexture,a.TEXTURE0+b)}function ee(U,b){const te=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&te.__version!==U.version){Fe(te,U,b);return}t.bindTexture(a.TEXTURE_3D,te.__webglTexture,a.TEXTURE0+b)}function O(U,b){const te=i.get(U);if(U.isCubeDepthTexture!==!0&&U.version>0&&te.__version!==U.version){Ze(te,U,b);return}t.bindTexture(a.TEXTURE_CUBE_MAP,te.__webglTexture,a.TEXTURE0+b)}const ne={[Vh]:a.REPEAT,[kr]:a.CLAMP_TO_EDGE,[Gh]:a.MIRRORED_REPEAT},Le={[Pn]:a.NEAREST,[W1]:a.NEAREST_MIPMAP_NEAREST,[jc]:a.NEAREST_MIPMAP_LINEAR,[Gn]:a.LINEAR,[Od]:a.LINEAR_MIPMAP_NEAREST,[sa]:a.LINEAR_MIPMAP_LINEAR},Ie={[q1]:a.NEVER,[J1]:a.ALWAYS,[Y1]:a.LESS,[Qp]:a.LEQUAL,[$1]:a.EQUAL,[em]:a.GEQUAL,[K1]:a.GREATER,[Z1]:a.NOTEQUAL};function Ne(U,b){if(b.type===fr&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Gn||b.magFilter===Od||b.magFilter===jc||b.magFilter===sa||b.minFilter===Gn||b.minFilter===Od||b.minFilter===jc||b.minFilter===sa)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),a.texParameteri(U,a.TEXTURE_WRAP_S,ne[b.wrapS]),a.texParameteri(U,a.TEXTURE_WRAP_T,ne[b.wrapT]),(U===a.TEXTURE_3D||U===a.TEXTURE_2D_ARRAY)&&a.texParameteri(U,a.TEXTURE_WRAP_R,ne[b.wrapR]),a.texParameteri(U,a.TEXTURE_MAG_FILTER,Le[b.magFilter]),a.texParameteri(U,a.TEXTURE_MIN_FILTER,Le[b.minFilter]),b.compareFunction&&(a.texParameteri(U,a.TEXTURE_COMPARE_MODE,a.COMPARE_REF_TO_TEXTURE),a.texParameteri(U,a.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Pn||b.minFilter!==jc&&b.minFilter!==sa||b.type===fr&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const te=e.get("EXT_texture_filter_anisotropic");a.texParameterf(U,te.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ue(U,b){let te=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",I));const he=b.source;let ge=y.get(he);ge===void 0&&(ge={},y.set(he,ge));const Me=j(b);if(Me!==U.__cacheKey){ge[Me]===void 0&&(ge[Me]={texture:a.createTexture(),usedTimes:0},c.memory.textures++,te=!0),ge[Me].usedTimes++;const Pe=ge[U.__cacheKey];Pe!==void 0&&(ge[U.__cacheKey].usedTimes--,Pe.usedTimes===0&&k(b)),U.__cacheKey=Me,U.__webglTexture=ge[Me].texture}return te}function ye(U,b,te){return Math.floor(Math.floor(U/te)/b)}function me(U,b,te,he){const Me=U.updateRanges;if(Me.length===0)t.texSubImage2D(a.TEXTURE_2D,0,0,0,b.width,b.height,te,he,b.data);else{Me.sort((Be,be)=>Be.start-be.start);let Pe=0;for(let Be=1;Be<Me.length;Be++){const be=Me[Pe],Ee=Me[Be],nt=be.start+be.count,st=ye(Ee.start,b.width,4),mt=ye(be.start,b.width,4);Ee.start<=nt+1&&st===mt&&ye(Ee.start+Ee.count-1,b.width,4)===st?be.count=Math.max(be.count,Ee.start+Ee.count-be.start):(++Pe,Me[Pe]=Ee)}Me.length=Pe+1;const fe=t.getParameter(a.UNPACK_ROW_LENGTH),pe=t.getParameter(a.UNPACK_SKIP_PIXELS),Oe=t.getParameter(a.UNPACK_SKIP_ROWS);t.pixelStorei(a.UNPACK_ROW_LENGTH,b.width);for(let Be=0,be=Me.length;Be<be;Be++){const Ee=Me[Be],nt=Math.floor(Ee.start/4),st=Math.ceil(Ee.count/4),mt=nt%b.width,W=Math.floor(nt/b.width),we=st,de=1;t.pixelStorei(a.UNPACK_SKIP_PIXELS,mt),t.pixelStorei(a.UNPACK_SKIP_ROWS,W),t.texSubImage2D(a.TEXTURE_2D,0,mt,W,we,de,te,he,b.data)}U.clearUpdateRanges(),t.pixelStorei(a.UNPACK_ROW_LENGTH,fe),t.pixelStorei(a.UNPACK_SKIP_PIXELS,pe),t.pixelStorei(a.UNPACK_SKIP_ROWS,Oe)}}function Fe(U,b,te){let he=a.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(he=a.TEXTURE_2D_ARRAY),b.isData3DTexture&&(he=a.TEXTURE_3D);const ge=ue(U,b),Me=b.source;t.bindTexture(he,U.__webglTexture,a.TEXTURE0+te);const Pe=i.get(Me);if(Me.version!==Pe.__version||ge===!0){if(t.activeTexture(a.TEXTURE0+te),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const de=yt.getPrimaries(yt.workingColorSpace),ke=b.colorSpace===_s?null:yt.getPrimaries(b.colorSpace),Ce=b.colorSpace===_s||de===ke?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment);let pe=x(b.image,!1,s.maxTextureSize);pe=De(b,pe);const Oe=o.convert(b.format,b.colorSpace),Be=o.convert(b.type);let be=C(b.internalFormat,Oe,Be,b.normalized,b.colorSpace,b.isVideoTexture);Ne(he,b);let Ee;const nt=b.mipmaps,st=b.isVideoTexture!==!0,mt=Pe.__version===void 0||ge===!0,W=Me.dataReady,we=D(b,pe);if(b.isDepthTexture)be=L(b.format===aa,b.type),mt&&(st?t.texStorage2D(a.TEXTURE_2D,1,be,pe.width,pe.height):t.texImage2D(a.TEXTURE_2D,0,be,pe.width,pe.height,0,Oe,Be,null));else if(b.isDataTexture)if(nt.length>0){st&&mt&&t.texStorage2D(a.TEXTURE_2D,we,be,nt[0].width,nt[0].height);for(let de=0,ke=nt.length;de<ke;de++)Ee=nt[de],st?W&&t.texSubImage2D(a.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Oe,Be,Ee.data):t.texImage2D(a.TEXTURE_2D,de,be,Ee.width,Ee.height,0,Oe,Be,Ee.data);b.generateMipmaps=!1}else st?(mt&&t.texStorage2D(a.TEXTURE_2D,we,be,pe.width,pe.height),W&&me(b,pe,Oe,Be)):t.texImage2D(a.TEXTURE_2D,0,be,pe.width,pe.height,0,Oe,Be,pe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){st&&mt&&t.texStorage3D(a.TEXTURE_2D_ARRAY,we,be,nt[0].width,nt[0].height,pe.depth);for(let de=0,ke=nt.length;de<ke;de++)if(Ee=nt[de],b.format!==Ji)if(Oe!==null)if(st){if(W)if(b.layerUpdates.size>0){const Ce=B0(Ee.width,Ee.height,b.format,b.type);for(const _e of b.layerUpdates){const Xe=Ee.data.subarray(_e*Ce/Ee.data.BYTES_PER_ELEMENT,(_e+1)*Ce/Ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,de,0,0,_e,Ee.width,Ee.height,1,Oe,Xe)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(a.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,pe.depth,Oe,Ee.data)}else t.compressedTexImage3D(a.TEXTURE_2D_ARRAY,de,be,Ee.width,Ee.height,pe.depth,0,Ee.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?W&&t.texSubImage3D(a.TEXTURE_2D_ARRAY,de,0,0,0,Ee.width,Ee.height,pe.depth,Oe,Be,Ee.data):t.texImage3D(a.TEXTURE_2D_ARRAY,de,be,Ee.width,Ee.height,pe.depth,0,Oe,Be,Ee.data)}else{st&&mt&&t.texStorage2D(a.TEXTURE_2D,we,be,nt[0].width,nt[0].height);for(let de=0,ke=nt.length;de<ke;de++)Ee=nt[de],b.format!==Ji?Oe!==null?st?W&&t.compressedTexSubImage2D(a.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Oe,Ee.data):t.compressedTexImage2D(a.TEXTURE_2D,de,be,Ee.width,Ee.height,0,Ee.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?W&&t.texSubImage2D(a.TEXTURE_2D,de,0,0,Ee.width,Ee.height,Oe,Be,Ee.data):t.texImage2D(a.TEXTURE_2D,de,be,Ee.width,Ee.height,0,Oe,Be,Ee.data)}else if(b.isDataArrayTexture)if(st){if(mt&&t.texStorage3D(a.TEXTURE_2D_ARRAY,we,be,pe.width,pe.height,pe.depth),W)if(b.layerUpdates.size>0){const de=B0(pe.width,pe.height,b.format,b.type);for(const ke of b.layerUpdates){const Ce=pe.data.subarray(ke*de/pe.data.BYTES_PER_ELEMENT,(ke+1)*de/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,ke,pe.width,pe.height,1,Oe,Be,Ce)}b.clearLayerUpdates()}else t.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Oe,Be,pe.data)}else t.texImage3D(a.TEXTURE_2D_ARRAY,0,be,pe.width,pe.height,pe.depth,0,Oe,Be,pe.data);else if(b.isData3DTexture)st?(mt&&t.texStorage3D(a.TEXTURE_3D,we,be,pe.width,pe.height,pe.depth),W&&t.texSubImage3D(a.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Oe,Be,pe.data)):t.texImage3D(a.TEXTURE_3D,0,be,pe.width,pe.height,pe.depth,0,Oe,Be,pe.data);else if(b.isFramebufferTexture){if(mt)if(st)t.texStorage2D(a.TEXTURE_2D,we,be,pe.width,pe.height);else{let de=pe.width,ke=pe.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(a.TEXTURE_2D,Ce,be,de,ke,0,Oe,Be,null),de>>=1,ke>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in a){const de=a.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),pe.parentNode!==de){de.appendChild(pe),_.add(b),de.onpaint=at=>{const Ut=at.changedElements;for(const At of _)Ut.includes(At.image)&&(At.needsUpdate=!0)},de.requestPaint();return}const ke=0,Ce=a.RGBA,_e=a.RGBA,Xe=a.UNSIGNED_BYTE;a.texElementImage2D(a.TEXTURE_2D,ke,Ce,_e,Xe,pe),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_MIN_FILTER,a.LINEAR),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_S,a.CLAMP_TO_EDGE),a.texParameteri(a.TEXTURE_2D,a.TEXTURE_WRAP_T,a.CLAMP_TO_EDGE)}}else if(nt.length>0){if(st&&mt){const de=Xt(nt[0]);t.texStorage2D(a.TEXTURE_2D,we,be,de.width,de.height)}for(let de=0,ke=nt.length;de<ke;de++)Ee=nt[de],st?W&&t.texSubImage2D(a.TEXTURE_2D,de,0,0,Oe,Be,Ee):t.texImage2D(a.TEXTURE_2D,de,be,Oe,Be,Ee);b.generateMipmaps=!1}else if(st){if(mt){const de=Xt(pe);t.texStorage2D(a.TEXTURE_2D,we,be,de.width,de.height)}W&&t.texSubImage2D(a.TEXTURE_2D,0,0,0,Oe,Be,pe)}else t.texImage2D(a.TEXTURE_2D,0,be,Oe,Be,pe);S(b)&&w(he),Pe.__version=Me.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Ze(U,b,te){if(b.image.length!==6)return;const he=ue(U,b),ge=b.source;t.bindTexture(a.TEXTURE_CUBE_MAP,U.__webglTexture,a.TEXTURE0+te);const Me=i.get(ge);if(ge.version!==Me.__version||he===!0){t.activeTexture(a.TEXTURE0+te);const Pe=yt.getPrimaries(yt.workingColorSpace),fe=b.colorSpace===_s?null:yt.getPrimaries(b.colorSpace),pe=b.colorSpace===_s||Pe===fe?a.NONE:a.BROWSER_DEFAULT_WEBGL;t.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(a.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);const Oe=b.isCompressedTexture||b.image[0].isCompressedTexture,Be=b.image[0]&&b.image[0].isDataTexture,be=[];for(let _e=0;_e<6;_e++)!Oe&&!Be?be[_e]=x(b.image[_e],!0,s.maxCubemapSize):be[_e]=Be?b.image[_e].image:b.image[_e],be[_e]=De(b,be[_e]);const Ee=be[0],nt=o.convert(b.format,b.colorSpace),st=o.convert(b.type),mt=C(b.internalFormat,nt,st,b.normalized,b.colorSpace),W=b.isVideoTexture!==!0,we=Me.__version===void 0||he===!0,de=ge.dataReady;let ke=D(b,Ee);Ne(a.TEXTURE_CUBE_MAP,b);let Ce;if(Oe){W&&we&&t.texStorage2D(a.TEXTURE_CUBE_MAP,ke,mt,Ee.width,Ee.height);for(let _e=0;_e<6;_e++){Ce=be[_e].mipmaps;for(let Xe=0;Xe<Ce.length;Xe++){const at=Ce[Xe];b.format!==Ji?nt!==null?W?de&&t.compressedTexSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Xe,0,0,at.width,at.height,nt,at.data):t.compressedTexImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Xe,mt,at.width,at.height,0,at.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):W?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Xe,0,0,at.width,at.height,nt,st,at.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Xe,mt,at.width,at.height,0,nt,st,at.data)}}}else{if(Ce=b.mipmaps,W&&we){Ce.length>0&&ke++;const _e=Xt(be[0]);t.texStorage2D(a.TEXTURE_CUBE_MAP,ke,mt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Be){W?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,be[_e].width,be[_e].height,nt,st,be[_e].data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,mt,be[_e].width,be[_e].height,0,nt,st,be[_e].data);for(let Xe=0;Xe<Ce.length;Xe++){const Ut=Ce[Xe].image[_e].image;W?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Xe+1,0,0,Ut.width,Ut.height,nt,st,Ut.data):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Xe+1,mt,Ut.width,Ut.height,0,nt,st,Ut.data)}}else{W?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,nt,st,be[_e]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,mt,nt,st,be[_e]);for(let Xe=0;Xe<Ce.length;Xe++){const at=Ce[Xe];W?de&&t.texSubImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Xe+1,0,0,nt,st,at.image[_e]):t.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Xe+1,mt,nt,st,at.image[_e])}}}S(b)&&w(a.TEXTURE_CUBE_MAP),Me.__version=ge.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function Je(U,b,te,he,ge,Me){const Pe=o.convert(te.format,te.colorSpace),fe=o.convert(te.type),pe=C(te.internalFormat,Pe,fe,te.normalized,te.colorSpace),Oe=i.get(b),Be=i.get(te);if(Be.__renderTarget=b,!Oe.__hasExternalTextures){const be=Math.max(1,b.width>>Me),Ee=Math.max(1,b.height>>Me);ge===a.TEXTURE_3D||ge===a.TEXTURE_2D_ARRAY?t.texImage3D(ge,Me,pe,be,Ee,b.depth,0,Pe,fe,null):t.texImage2D(ge,Me,pe,be,Ee,0,Pe,fe,null)}t.bindFramebuffer(a.FRAMEBUFFER,U),dt(b)?u.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,he,ge,Be.__webglTexture,0,Vt(b)):(ge===a.TEXTURE_2D||ge>=a.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=a.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&a.framebufferTexture2D(a.FRAMEBUFFER,he,ge,Be.__webglTexture,Me),t.bindFramebuffer(a.FRAMEBUFFER,null)}function Bt(U,b,te){if(a.bindRenderbuffer(a.RENDERBUFFER,U),b.depthBuffer){const he=b.depthTexture,ge=he&&he.isDepthTexture?he.type:null,Me=L(b.stencilBuffer,ge),Pe=b.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;dt(b)?u.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Vt(b),Me,b.width,b.height):te?a.renderbufferStorageMultisample(a.RENDERBUFFER,Vt(b),Me,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,Me,b.width,b.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,Pe,a.RENDERBUFFER,U)}else{const he=b.textures;for(let ge=0;ge<he.length;ge++){const Me=he[ge],Pe=o.convert(Me.format,Me.colorSpace),fe=o.convert(Me.type),pe=C(Me.internalFormat,Pe,fe,Me.normalized,Me.colorSpace);dt(b)?u.renderbufferStorageMultisampleEXT(a.RENDERBUFFER,Vt(b),pe,b.width,b.height):te?a.renderbufferStorageMultisample(a.RENDERBUFFER,Vt(b),pe,b.width,b.height):a.renderbufferStorage(a.RENDERBUFFER,pe,b.width,b.height)}}a.bindRenderbuffer(a.RENDERBUFFER,null)}function ut(U,b,te){const he=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(a.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ge=i.get(b.depthTexture);if(ge.__renderTarget=b,(!ge.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),he){if(ge.__webglInit===void 0&&(ge.__webglInit=!0,b.depthTexture.addEventListener("dispose",I)),ge.__webglTexture===void 0){ge.__webglTexture=a.createTexture(),t.bindTexture(a.TEXTURE_CUBE_MAP,ge.__webglTexture),Ne(a.TEXTURE_CUBE_MAP,b.depthTexture);const Oe=o.convert(b.depthTexture.format),Be=o.convert(b.depthTexture.type);let be;b.depthTexture.format===Xr?be=a.DEPTH_COMPONENT24:b.depthTexture.format===aa&&(be=a.DEPTH24_STENCIL8);for(let Ee=0;Ee<6;Ee++)a.texImage2D(a.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,be,b.width,b.height,0,Oe,Be,null)}}else K(b.depthTexture,0);const Me=ge.__webglTexture,Pe=Vt(b),fe=he?a.TEXTURE_CUBE_MAP_POSITIVE_X+te:a.TEXTURE_2D,pe=b.depthTexture.format===aa?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;if(b.depthTexture.format===Xr)dt(b)?u.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,pe,fe,Me,0,Pe):a.framebufferTexture2D(a.FRAMEBUFFER,pe,fe,Me,0);else if(b.depthTexture.format===aa)dt(b)?u.framebufferTexture2DMultisampleEXT(a.FRAMEBUFFER,pe,fe,Me,0,Pe):a.framebufferTexture2D(a.FRAMEBUFFER,pe,fe,Me,0);else throw new Error("Unknown depthTexture format")}function bt(U){const b=i.get(U),te=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const he=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),he){const ge=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,he.removeEventListener("dispose",ge)};he.addEventListener("dispose",ge),b.__depthDisposeCallback=ge}b.__boundDepthTexture=he}if(U.depthTexture&&!b.__autoAllocateDepthBuffer)if(te)for(let he=0;he<6;he++)ut(b.__webglFramebuffer[he],U,he);else{const he=U.texture.mipmaps;he&&he.length>0?ut(b.__webglFramebuffer[0],U,0):ut(b.__webglFramebuffer,U,0)}else if(te){b.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[he]),b.__webglDepthbuffer[he]===void 0)b.__webglDepthbuffer[he]=a.createRenderbuffer(),Bt(b.__webglDepthbuffer[he],U,!1);else{const ge=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Me=b.__webglDepthbuffer[he];a.bindRenderbuffer(a.RENDERBUFFER,Me),a.framebufferRenderbuffer(a.FRAMEBUFFER,ge,a.RENDERBUFFER,Me)}}else{const he=U.texture.mipmaps;if(he&&he.length>0?t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(a.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=a.createRenderbuffer(),Bt(b.__webglDepthbuffer,U,!1);else{const ge=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Me=b.__webglDepthbuffer;a.bindRenderbuffer(a.RENDERBUFFER,Me),a.framebufferRenderbuffer(a.FRAMEBUFFER,ge,a.RENDERBUFFER,Me)}}t.bindFramebuffer(a.FRAMEBUFFER,null)}function It(U,b,te){const he=i.get(U);b!==void 0&&Je(he.__webglFramebuffer,U,U.texture,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,0),te!==void 0&&bt(U)}function ft(U){const b=U.texture,te=i.get(U),he=i.get(b);U.addEventListener("dispose",T);const ge=U.textures,Me=U.isWebGLCubeRenderTarget===!0,Pe=ge.length>1;if(Pe||(he.__webglTexture===void 0&&(he.__webglTexture=a.createTexture()),he.__version=b.version,c.memory.textures++),Me){te.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0){te.__webglFramebuffer[fe]=[];for(let pe=0;pe<b.mipmaps.length;pe++)te.__webglFramebuffer[fe][pe]=a.createFramebuffer()}else te.__webglFramebuffer[fe]=a.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){te.__webglFramebuffer=[];for(let fe=0;fe<b.mipmaps.length;fe++)te.__webglFramebuffer[fe]=a.createFramebuffer()}else te.__webglFramebuffer=a.createFramebuffer();if(Pe)for(let fe=0,pe=ge.length;fe<pe;fe++){const Oe=i.get(ge[fe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=a.createTexture(),c.memory.textures++)}if(U.samples>0&&dt(U)===!1){te.__webglMultisampledFramebuffer=a.createFramebuffer(),te.__webglColorRenderbuffer=[],t.bindFramebuffer(a.FRAMEBUFFER,te.__webglMultisampledFramebuffer);for(let fe=0;fe<ge.length;fe++){const pe=ge[fe];te.__webglColorRenderbuffer[fe]=a.createRenderbuffer(),a.bindRenderbuffer(a.RENDERBUFFER,te.__webglColorRenderbuffer[fe]);const Oe=o.convert(pe.format,pe.colorSpace),Be=o.convert(pe.type),be=C(pe.internalFormat,Oe,Be,pe.normalized,pe.colorSpace,U.isXRRenderTarget===!0),Ee=Vt(U);a.renderbufferStorageMultisample(a.RENDERBUFFER,Ee,be,U.width,U.height),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+fe,a.RENDERBUFFER,te.__webglColorRenderbuffer[fe])}a.bindRenderbuffer(a.RENDERBUFFER,null),U.depthBuffer&&(te.__webglDepthRenderbuffer=a.createRenderbuffer(),Bt(te.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(a.FRAMEBUFFER,null)}}if(Me){t.bindTexture(a.TEXTURE_CUBE_MAP,he.__webglTexture),Ne(a.TEXTURE_CUBE_MAP,b);for(let fe=0;fe<6;fe++)if(b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)Je(te.__webglFramebuffer[fe][pe],U,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+fe,pe);else Je(te.__webglFramebuffer[fe],U,b,a.COLOR_ATTACHMENT0,a.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);S(b)&&w(a.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let fe=0,pe=ge.length;fe<pe;fe++){const Oe=ge[fe],Be=i.get(Oe);let be=a.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(be=U.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(be,Be.__webglTexture),Ne(be,Oe),Je(te.__webglFramebuffer,U,Oe,a.COLOR_ATTACHMENT0+fe,be,0),S(Oe)&&w(be)}t.unbindTexture()}else{let fe=a.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(fe=U.isWebGL3DRenderTarget?a.TEXTURE_3D:a.TEXTURE_2D_ARRAY),t.bindTexture(fe,he.__webglTexture),Ne(fe,b),b.mipmaps&&b.mipmaps.length>0)for(let pe=0;pe<b.mipmaps.length;pe++)Je(te.__webglFramebuffer[pe],U,b,a.COLOR_ATTACHMENT0,fe,pe);else Je(te.__webglFramebuffer,U,b,a.COLOR_ATTACHMENT0,fe,0);S(b)&&w(fe),t.unbindTexture()}U.depthBuffer&&bt(U)}function Jt(U){const b=U.textures;for(let te=0,he=b.length;te<he;te++){const ge=b[te];if(S(ge)){const Me=R(U),Pe=i.get(ge).__webglTexture;t.bindTexture(Me,Pe),w(Me),t.unbindTexture()}}}const zt=[],bn=[];function q(U){if(U.samples>0){if(dt(U)===!1){const b=U.textures,te=U.width,he=U.height;let ge=a.COLOR_BUFFER_BIT;const Me=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT,Pe=i.get(U),fe=b.length>1;if(fe)for(let Oe=0;Oe<b.length;Oe++)t.bindFramebuffer(a.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Oe,a.RENDERBUFFER,null),t.bindFramebuffer(a.FRAMEBUFFER,Pe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Oe,a.TEXTURE_2D,null,0);t.bindFramebuffer(a.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer);const pe=U.texture.mipmaps;pe&&pe.length>0?t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer[0]):t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Oe=0;Oe<b.length;Oe++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ge|=a.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ge|=a.STENCIL_BUFFER_BIT)),fe){a.framebufferRenderbuffer(a.READ_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.RENDERBUFFER,Pe.__webglColorRenderbuffer[Oe]);const Be=i.get(b[Oe]).__webglTexture;a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0,a.TEXTURE_2D,Be,0)}a.blitFramebuffer(0,0,te,he,0,0,te,he,ge,a.NEAREST),d===!0&&(zt.length=0,bn.length=0,zt.push(a.COLOR_ATTACHMENT0+Oe),U.depthBuffer&&U.resolveDepthBuffer===!1&&(zt.push(Me),bn.push(Me),a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,bn)),a.invalidateFramebuffer(a.READ_FRAMEBUFFER,zt))}if(t.bindFramebuffer(a.READ_FRAMEBUFFER,null),t.bindFramebuffer(a.DRAW_FRAMEBUFFER,null),fe)for(let Oe=0;Oe<b.length;Oe++){t.bindFramebuffer(a.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),a.framebufferRenderbuffer(a.FRAMEBUFFER,a.COLOR_ATTACHMENT0+Oe,a.RENDERBUFFER,Pe.__webglColorRenderbuffer[Oe]);const Be=i.get(b[Oe]).__webglTexture;t.bindFramebuffer(a.FRAMEBUFFER,Pe.__webglFramebuffer),a.framebufferTexture2D(a.DRAW_FRAMEBUFFER,a.COLOR_ATTACHMENT0+Oe,a.TEXTURE_2D,Be,0)}t.bindFramebuffer(a.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&d){const b=U.stencilBuffer?a.DEPTH_STENCIL_ATTACHMENT:a.DEPTH_ATTACHMENT;a.invalidateFramebuffer(a.DRAW_FRAMEBUFFER,[b])}}}function Vt(U){return Math.min(s.maxSamples,U.samples)}function dt(U){const b=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Pt(U){const b=c.render.frame;p.get(U)!==b&&(p.set(U,b),U.update())}function De(U,b){const te=U.colorSpace,he=U.format,ge=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||te!==Lu&&te!==_s&&(yt.getTransfer(te)===Lt?(he!==Ji||ge!==vi)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):wt("WebGLTextures: Unsupported texture color space:",te)),b}function Xt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(h.width=U.naturalWidth||U.width,h.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(h.width=U.displayWidth,h.height=U.displayHeight):(h.width=U.width,h.height=U.height),h}this.allocateTextureUnit=J,this.resetTextureUnits=$,this.getTextureUnits=Q,this.setTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=X,this.setTexture3D=ee,this.setTextureCube=O,this.rebindTextures=It,this.setupRenderTarget=ft,this.updateRenderTargetMipmap=Jt,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=bt,this.setupFrameBufferTexture=Je,this.useMultisampledRTT=dt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function PC(a,e){function t(i,s=_s){let o;const c=yt.getTransfer(s);if(i===vi)return a.UNSIGNED_BYTE;if(i===Yp)return a.UNSIGNED_SHORT_4_4_4_4;if(i===$p)return a.UNSIGNED_SHORT_5_5_5_1;if(i===Tx)return a.UNSIGNED_INT_5_9_9_9_REV;if(i===wx)return a.UNSIGNED_INT_10F_11F_11F_REV;if(i===Mx)return a.BYTE;if(i===Ex)return a.SHORT;if(i===Dl)return a.UNSIGNED_SHORT;if(i===qp)return a.INT;if(i===_r)return a.UNSIGNED_INT;if(i===fr)return a.FLOAT;if(i===Wr)return a.HALF_FLOAT;if(i===bx)return a.ALPHA;if(i===Ax)return a.RGB;if(i===Ji)return a.RGBA;if(i===Xr)return a.DEPTH_COMPONENT;if(i===aa)return a.DEPTH_STENCIL;if(i===Cx)return a.RED;if(i===Kp)return a.RED_INTEGER;if(i===da)return a.RG;if(i===Zp)return a.RG_INTEGER;if(i===Jp)return a.RGBA_INTEGER;if(i===xu||i===yu||i===Su||i===Mu)if(c===Lt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===xu)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Su)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mu)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===xu)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yu)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Su)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mu)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Hh||i===Wh||i===Xh||i===jh)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===Hh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Wh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Xh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===qh||i===Yh||i===$h||i===Kh||i===Zh||i===Nu||i===Jh)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===qh||i===Yh)return c===Lt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===$h)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC;if(i===Kh)return o.COMPRESSED_R11_EAC;if(i===Zh)return o.COMPRESSED_SIGNED_R11_EAC;if(i===Nu)return o.COMPRESSED_RG11_EAC;if(i===Jh)return o.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Qh||i===ep||i===tp||i===np||i===ip||i===rp||i===sp||i===ap||i===op||i===lp||i===cp||i===up||i===fp||i===dp)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Qh)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ep)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tp)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===np)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ip)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===rp)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sp)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ap)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===op)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lp)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cp)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===up)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fp)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===dp)return c===Lt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hp||i===pp||i===mp)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===hp)return c===Lt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===pp)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===mp)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gp||i===_p||i===Du||i===vp)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===gp)return o.COMPRESSED_RED_RGTC1_EXT;if(i===_p)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Du)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===vp)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ll?a.UNSIGNED_INT_24_8:a[i]!==void 0?a[i]:null}return{convert:t}}const NC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,DC=`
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

}`;class LC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Ox(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new vr({vertexShader:NC,fragmentShader:DC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new ha(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class IC extends ma{constructor(e,t){super();const i=this;let s=null,o=1,c=null,u="local-floor",d=1,h=null,p=null,_=null,g=null,y=null,E=null;const M=typeof XRWebGLBinding<"u",x=new LC,S={},w=t.getContextAttributes();let R=null,C=null;const L=[],D=[],I=new Et;let T=null;const P=new Ui;P.viewport=new on;const k=new Ui;k.viewport=new on;const F=[P,k],z=new WE;let $=null,Q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ue){let ye=L[ue];return ye===void 0&&(ye=new Xd,L[ue]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(ue){let ye=L[ue];return ye===void 0&&(ye=new Xd,L[ue]=ye),ye.getGripSpace()},this.getHand=function(ue){let ye=L[ue];return ye===void 0&&(ye=new Xd,L[ue]=ye),ye.getHandSpace()};function V(ue){const ye=D.indexOf(ue.inputSource);if(ye===-1)return;const me=L[ye];me!==void 0&&(me.update(ue.inputSource,ue.frame,h||c),me.dispatchEvent({type:ue.type,data:ue.inputSource}))}function J(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",J),s.removeEventListener("inputsourceschange",j);for(let ue=0;ue<L.length;ue++){const ye=D[ue];ye!==null&&(D[ue]=null,L[ue].disconnect(ye))}$=null,Q=null,x.reset();for(const ue in S)delete S[ue];e.setRenderTarget(R),y=null,g=null,_=null,s=null,C=null,Ne.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ue){o=ue,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ue){u=ue,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||c},this.setReferenceSpace=function(ue){h=ue},this.getBaseLayer=function(){return g!==null?g:y},this.getBinding=function(){return _===null&&M&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return E},this.getSession=function(){return s},this.setSession=async function(ue){if(s=ue,s!==null){if(R=e.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",J),s.addEventListener("inputsourceschange",j),w.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(I),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,Fe=null,Ze=null;w.depth&&(Ze=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=w.stencil?aa:Xr,Fe=w.stencil?Ll:_r);const Je={colorFormat:t.RGBA8,depthFormat:Ze,scaleFactor:o};_=this.getBinding(),g=_.createProjectionLayer(Je),s.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),C=new pr(g.textureWidth,g.textureHeight,{format:Ji,type:vi,depthTexture:new vo(g.textureWidth,g.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const me={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:o};y=new XRWebGLLayer(s,t,me),s.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),C=new pr(y.framebufferWidth,y.framebufferHeight,{format:Ji,type:vi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(d),h=null,c=await s.requestReferenceSpace(u),Ne.setContext(s),Ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function j(ue){for(let ye=0;ye<ue.removed.length;ye++){const me=ue.removed[ye],Fe=D.indexOf(me);Fe>=0&&(D[Fe]=null,L[Fe].disconnect(me))}for(let ye=0;ye<ue.added.length;ye++){const me=ue.added[ye];let Fe=D.indexOf(me);if(Fe===-1){for(let Je=0;Je<L.length;Je++)if(Je>=D.length){D.push(me),Fe=Je;break}else if(D[Je]===null){D[Je]=me,Fe=Je;break}if(Fe===-1)break}const Ze=L[Fe];Ze&&Ze.connect(me)}}const K=new se,X=new se;function ee(ue,ye,me){K.setFromMatrixPosition(ye.matrixWorld),X.setFromMatrixPosition(me.matrixWorld);const Fe=K.distanceTo(X),Ze=ye.projectionMatrix.elements,Je=me.projectionMatrix.elements,Bt=Ze[14]/(Ze[10]-1),ut=Ze[14]/(Ze[10]+1),bt=(Ze[9]+1)/Ze[5],It=(Ze[9]-1)/Ze[5],ft=(Ze[8]-1)/Ze[0],Jt=(Je[8]+1)/Je[0],zt=Bt*ft,bn=Bt*Jt,q=Fe/(-ft+Jt),Vt=q*-ft;if(ye.matrixWorld.decompose(ue.position,ue.quaternion,ue.scale),ue.translateX(Vt),ue.translateZ(q),ue.matrixWorld.compose(ue.position,ue.quaternion,ue.scale),ue.matrixWorldInverse.copy(ue.matrixWorld).invert(),Ze[10]===-1)ue.projectionMatrix.copy(ye.projectionMatrix),ue.projectionMatrixInverse.copy(ye.projectionMatrixInverse);else{const dt=Bt+q,Pt=ut+q,De=zt-Vt,Xt=bn+(Fe-Vt),U=bt*ut/Pt*dt,b=It*ut/Pt*dt;ue.projectionMatrix.makePerspective(De,Xt,U,b,dt,Pt),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert()}}function O(ue,ye){ye===null?ue.matrixWorld.copy(ue.matrix):ue.matrixWorld.multiplyMatrices(ye.matrixWorld,ue.matrix),ue.matrixWorldInverse.copy(ue.matrixWorld).invert()}this.updateCamera=function(ue){if(s===null)return;let ye=ue.near,me=ue.far;x.texture!==null&&(x.depthNear>0&&(ye=x.depthNear),x.depthFar>0&&(me=x.depthFar)),z.near=k.near=P.near=ye,z.far=k.far=P.far=me,($!==z.near||Q!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),$=z.near,Q=z.far),z.layers.mask=ue.layers.mask|6,P.layers.mask=z.layers.mask&-5,k.layers.mask=z.layers.mask&-3;const Fe=ue.parent,Ze=z.cameras;O(z,Fe);for(let Je=0;Je<Ze.length;Je++)O(Ze[Je],Fe);Ze.length===2?ee(z,P,k):z.projectionMatrix.copy(P.projectionMatrix),ne(ue,z,Fe)};function ne(ue,ye,me){me===null?ue.matrix.copy(ye.matrixWorld):(ue.matrix.copy(me.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(ye.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(ye.projectionMatrix),ue.projectionMatrixInverse.copy(ye.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=Sp*2*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(g===null&&y===null))return d},this.setFoveation=function(ue){d=ue,g!==null&&(g.fixedFoveation=ue),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=ue)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(z)},this.getCameraTexture=function(ue){return S[ue]};let Le=null;function Ie(ue,ye){if(p=ye.getViewerPose(h||c),E=ye,p!==null){const me=p.views;y!==null&&(e.setRenderTargetFramebuffer(C,y.framebuffer),e.setRenderTarget(C));let Fe=!1;me.length!==z.cameras.length&&(z.cameras.length=0,Fe=!0);for(let ut=0;ut<me.length;ut++){const bt=me[ut];let It=null;if(y!==null)It=y.getViewport(bt);else{const Jt=_.getViewSubImage(g,bt);It=Jt.viewport,ut===0&&(e.setRenderTargetTextures(C,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(C))}let ft=F[ut];ft===void 0&&(ft=new Ui,ft.layers.enable(ut),ft.viewport=new on,F[ut]=ft),ft.matrix.fromArray(bt.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(bt.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(It.x,It.y,It.width,It.height),ut===0&&(z.matrix.copy(ft.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Fe===!0&&z.cameras.push(ft)}const Ze=s.enabledFeatures;if(Ze&&Ze.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){_=i.getBinding();const ut=_.getDepthInformation(me[0]);ut&&ut.isValid&&ut.texture&&x.init(ut,s.renderState)}if(Ze&&Ze.includes("camera-access")&&M){e.state.unbindTexture(),_=i.getBinding();for(let ut=0;ut<me.length;ut++){const bt=me[ut].camera;if(bt){let It=S[bt];It||(It=new Ox,S[bt]=It);const ft=_.getCameraImage(bt);It.sourceTexture=ft}}}}for(let me=0;me<L.length;me++){const Fe=D[me],Ze=L[me];Fe!==null&&Ze!==void 0&&Ze.update(Fe,ye,h||c)}Le&&Le(ue,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),E=null}const Ne=new Vx;Ne.setAnimationLoop(Ie),this.setAnimationLoop=function(ue){Le=ue},this.dispose=function(){}}}const UC=new fn,Yx=new ct;Yx.set(-1,0,0,0,1,0,0,0,1);function FC(a,e){function t(x,S){x.matrixAutoUpdate===!0&&x.updateMatrix(),S.value.copy(x.matrix)}function i(x,S){S.color.getRGB(x.fogColor.value,kx(a)),S.isFog?(x.fogNear.value=S.near,x.fogFar.value=S.far):S.isFogExp2&&(x.fogDensity.value=S.density)}function s(x,S,w,R,C){S.isNodeMaterial?S.uniformsNeedUpdate=!1:S.isMeshBasicMaterial?o(x,S):S.isMeshLambertMaterial?(o(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshToonMaterial?(o(x,S),_(x,S)):S.isMeshPhongMaterial?(o(x,S),p(x,S),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)):S.isMeshStandardMaterial?(o(x,S),g(x,S),S.isMeshPhysicalMaterial&&y(x,S,C)):S.isMeshMatcapMaterial?(o(x,S),E(x,S)):S.isMeshDepthMaterial?o(x,S):S.isMeshDistanceMaterial?(o(x,S),M(x,S)):S.isMeshNormalMaterial?o(x,S):S.isLineBasicMaterial?(c(x,S),S.isLineDashedMaterial&&u(x,S)):S.isPointsMaterial?d(x,S,w,R):S.isSpriteMaterial?h(x,S):S.isShadowMaterial?(x.color.value.copy(S.color),x.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function o(x,S){x.opacity.value=S.opacity,S.color&&x.diffuse.value.copy(S.color),S.emissive&&x.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.bumpMap&&(x.bumpMap.value=S.bumpMap,t(S.bumpMap,x.bumpMapTransform),x.bumpScale.value=S.bumpScale,S.side===li&&(x.bumpScale.value*=-1)),S.normalMap&&(x.normalMap.value=S.normalMap,t(S.normalMap,x.normalMapTransform),x.normalScale.value.copy(S.normalScale),S.side===li&&x.normalScale.value.negate()),S.displacementMap&&(x.displacementMap.value=S.displacementMap,t(S.displacementMap,x.displacementMapTransform),x.displacementScale.value=S.displacementScale,x.displacementBias.value=S.displacementBias),S.emissiveMap&&(x.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,x.emissiveMapTransform)),S.specularMap&&(x.specularMap.value=S.specularMap,t(S.specularMap,x.specularMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest);const w=e.get(S),R=w.envMap,C=w.envMapRotation;R&&(x.envMap.value=R,x.envMapRotation.value.setFromMatrix4(UC.makeRotationFromEuler(C)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Yx),x.reflectivity.value=S.reflectivity,x.ior.value=S.ior,x.refractionRatio.value=S.refractionRatio),S.lightMap&&(x.lightMap.value=S.lightMap,x.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,x.lightMapTransform)),S.aoMap&&(x.aoMap.value=S.aoMap,x.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,x.aoMapTransform))}function c(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform))}function u(x,S){x.dashSize.value=S.dashSize,x.totalSize.value=S.dashSize+S.gapSize,x.scale.value=S.scale}function d(x,S,w,R){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.size.value=S.size*w,x.scale.value=R*.5,S.map&&(x.map.value=S.map,t(S.map,x.uvTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function h(x,S){x.diffuse.value.copy(S.color),x.opacity.value=S.opacity,x.rotation.value=S.rotation,S.map&&(x.map.value=S.map,t(S.map,x.mapTransform)),S.alphaMap&&(x.alphaMap.value=S.alphaMap,t(S.alphaMap,x.alphaMapTransform)),S.alphaTest>0&&(x.alphaTest.value=S.alphaTest)}function p(x,S){x.specular.value.copy(S.specular),x.shininess.value=Math.max(S.shininess,1e-4)}function _(x,S){S.gradientMap&&(x.gradientMap.value=S.gradientMap)}function g(x,S){x.metalness.value=S.metalness,S.metalnessMap&&(x.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,x.metalnessMapTransform)),x.roughness.value=S.roughness,S.roughnessMap&&(x.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,x.roughnessMapTransform)),S.envMap&&(x.envMapIntensity.value=S.envMapIntensity)}function y(x,S,w){x.ior.value=S.ior,S.sheen>0&&(x.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),x.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(x.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,x.sheenColorMapTransform)),S.sheenRoughnessMap&&(x.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,x.sheenRoughnessMapTransform))),S.clearcoat>0&&(x.clearcoat.value=S.clearcoat,x.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(x.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,x.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(x.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===li&&x.clearcoatNormalScale.value.negate())),S.dispersion>0&&(x.dispersion.value=S.dispersion),S.iridescence>0&&(x.iridescence.value=S.iridescence,x.iridescenceIOR.value=S.iridescenceIOR,x.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(x.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,x.iridescenceMapTransform)),S.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),S.transmission>0&&(x.transmission.value=S.transmission,x.transmissionSamplerMap.value=w.texture,x.transmissionSamplerSize.value.set(w.width,w.height),S.transmissionMap&&(x.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,x.transmissionMapTransform)),x.thickness.value=S.thickness,S.thicknessMap&&(x.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=S.attenuationDistance,x.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(x.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(x.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=S.specularIntensity,x.specularColor.value.copy(S.specularColor),S.specularColorMap&&(x.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,x.specularColorMapTransform)),S.specularIntensityMap&&(x.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,S){S.matcap&&(x.matcap.value=S.matcap)}function M(x,S){const w=e.get(S).light;x.referencePosition.value.setFromMatrixPosition(w.matrixWorld),x.nearDistance.value=w.shadow.camera.near,x.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function OC(a,e,t,i){let s={},o={},c=[];const u=a.getParameter(a.MAX_UNIFORM_BUFFER_BINDINGS);function d(w,R){const C=R.program;i.uniformBlockBinding(w,C)}function h(w,R){let C=s[w.id];C===void 0&&(E(w),C=p(w),s[w.id]=C,w.addEventListener("dispose",x));const L=R.program;i.updateUBOMapping(w,L);const D=e.render.frame;o[w.id]!==D&&(g(w),o[w.id]=D)}function p(w){const R=_();w.__bindingPointIndex=R;const C=a.createBuffer(),L=w.__size,D=w.usage;return a.bindBuffer(a.UNIFORM_BUFFER,C),a.bufferData(a.UNIFORM_BUFFER,L,D),a.bindBuffer(a.UNIFORM_BUFFER,null),a.bindBufferBase(a.UNIFORM_BUFFER,R,C),C}function _(){for(let w=0;w<u;w++)if(c.indexOf(w)===-1)return c.push(w),w;return wt("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(w){const R=s[w.id],C=w.uniforms,L=w.__cache;a.bindBuffer(a.UNIFORM_BUFFER,R);for(let D=0,I=C.length;D<I;D++){const T=Array.isArray(C[D])?C[D]:[C[D]];for(let P=0,k=T.length;P<k;P++){const F=T[P];if(y(F,D,P,L)===!0){const z=F.__offset,$=Array.isArray(F.value)?F.value:[F.value];let Q=0;for(let V=0;V<$.length;V++){const J=$[V],j=M(J);typeof J=="number"||typeof J=="boolean"?(F.__data[0]=J,a.bufferSubData(a.UNIFORM_BUFFER,z+Q,F.__data)):J.isMatrix3?(F.__data[0]=J.elements[0],F.__data[1]=J.elements[1],F.__data[2]=J.elements[2],F.__data[3]=0,F.__data[4]=J.elements[3],F.__data[5]=J.elements[4],F.__data[6]=J.elements[5],F.__data[7]=0,F.__data[8]=J.elements[6],F.__data[9]=J.elements[7],F.__data[10]=J.elements[8],F.__data[11]=0):ArrayBuffer.isView(J)?F.__data.set(new J.constructor(J.buffer,J.byteOffset,F.__data.length)):(J.toArray(F.__data,Q),Q+=j.storage/Float32Array.BYTES_PER_ELEMENT)}a.bufferSubData(a.UNIFORM_BUFFER,z,F.__data)}}}a.bindBuffer(a.UNIFORM_BUFFER,null)}function y(w,R,C,L){const D=w.value,I=R+"_"+C;if(L[I]===void 0)return typeof D=="number"||typeof D=="boolean"?L[I]=D:ArrayBuffer.isView(D)?L[I]=D.slice():L[I]=D.clone(),!0;{const T=L[I];if(typeof D=="number"||typeof D=="boolean"){if(T!==D)return L[I]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(T.equals(D)===!1)return T.copy(D),!0}}return!1}function E(w){const R=w.uniforms;let C=0;const L=16;for(let I=0,T=R.length;I<T;I++){const P=Array.isArray(R[I])?R[I]:[R[I]];for(let k=0,F=P.length;k<F;k++){const z=P[k],$=Array.isArray(z.value)?z.value:[z.value];for(let Q=0,V=$.length;Q<V;Q++){const J=$[Q],j=M(J),K=C%L,X=K%j.boundary,ee=K+X;C+=X,ee!==0&&L-ee<j.storage&&(C+=L-ee),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=C,C+=j.storage}}}const D=C%L;return D>0&&(C+=L-D),w.__size=C,w.__cache={},this}function M(w){const R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=48,R.storage=48):w.isMatrix4?(R.boundary=64,R.storage=64):w.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(R.boundary=16,R.storage=w.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",w),R}function x(w){const R=w.target;R.removeEventListener("dispose",x);const C=c.indexOf(R.__bindingPointIndex);c.splice(C,1),a.deleteBuffer(s[R.id]),delete s[R.id],delete o[R.id]}function S(){for(const w in s)a.deleteBuffer(s[w]);c=[],s={},o={}}return{bind:d,update:h,dispose:S}}const kC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ar=null;function BC(){return ar===null&&(ar=new TE(kC,16,16,da,Wr),ar.name="DFG_LUT",ar.minFilter=Gn,ar.magFilter=Gn,ar.wrapS=kr,ar.wrapT=kr,ar.generateMipmaps=!1,ar.needsUpdate=!0),ar}class zC{constructor(e={}){const{canvas:t=eE(),context:i=null,depth:s=!0,stencil:o=!1,alpha:c=!1,antialias:u=!1,premultipliedAlpha:d=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:g=!1,outputBufferType:y=vi}=e;this.isWebGLRenderer=!0;let E;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=i.getContextAttributes().alpha}else E=c;const M=y,x=new Set([Jp,Zp,Kp]),S=new Set([vi,_r,Dl,Ll,Yp,$p]),w=new Uint32Array(4),R=new Int32Array(4),C=new se;let L=null,D=null;const I=[],T=[];let P=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const k=this;let F=!1,z=null;this._outputColorSpace=zn;let $=0,Q=0,V=null,J=-1,j=null;const K=new on,X=new on;let ee=null;const O=new pt(0);let ne=0,Le=t.width,Ie=t.height,Ne=1,ue=null,ye=null;const me=new on(0,0,Le,Ie),Fe=new on(0,0,Le,Ie);let Ze=!1;const Je=new rm;let Bt=!1,ut=!1;const bt=new fn,It=new se,ft=new on,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function bn(){return V===null?Ne:1}let q=i;function Vt(N,Z){return t.getContext(N,Z)}try{const N={alpha:!0,depth:s,stencil:o,antialias:u,premultipliedAlpha:d,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Xp}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",at,!1),q===null){const Z="webgl2";if(q=Vt(Z,N),q===null)throw Vt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw wt("WebGLRenderer: "+N.message),N}let dt,Pt,De,Xt,U,b,te,he,ge,Me,Pe,fe,pe,Oe,Be,be,Ee,nt,st,mt,W,we,de;function ke(){dt=new Bb(q),dt.init(),W=new PC(q,dt),Pt=new Nb(q,dt,e,W),De=new CC(q,dt),Pt.reversedDepthBuffer&&g&&De.buffers.depth.setReversed(!0),Xt=new Gb(q),U=new pC,b=new RC(q,dt,De,U,Pt,W,Xt),te=new kb(k),he=new jE(q),we=new Rb(q,he),ge=new zb(q,he,Xt,we),Me=new Wb(q,ge,he,we,Xt),nt=new Hb(q,Pt,b),Be=new Db(U),Pe=new hC(k,te,dt,Pt,we,Be),fe=new FC(k,U),pe=new gC,Oe=new MC(dt),Ee=new Cb(k,te,De,Me,E,d),be=new AC(k,Me,Pt),de=new OC(q,Xt,Pt,De),st=new Pb(q,dt,Xt),mt=new Vb(q,dt,Xt),Xt.programs=Pe.programs,k.capabilities=Pt,k.extensions=dt,k.properties=U,k.renderLists=pe,k.shadowMap=be,k.state=De,k.info=Xt}ke(),M!==vi&&(P=new jb(M,t.width,t.height,s,o));const Ce=new IC(k,q);this.xr=Ce,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const N=dt.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=dt.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return Ne},this.setPixelRatio=function(N){N!==void 0&&(Ne=N,this.setSize(Le,Ie,!1))},this.getSize=function(N){return N.set(Le,Ie)},this.setSize=function(N,Z,le=!0){if(Ce.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Le=N,Ie=Z,t.width=Math.floor(N*Ne),t.height=Math.floor(Z*Ne),le===!0&&(t.style.width=N+"px",t.style.height=Z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,N,Z)},this.getDrawingBufferSize=function(N){return N.set(Le*Ne,Ie*Ne).floor()},this.setDrawingBufferSize=function(N,Z,le){Le=N,Ie=Z,Ne=le,t.width=Math.floor(N*le),t.height=Math.floor(Z*le),this.setViewport(0,0,N,Z)},this.setEffects=function(N){if(M===vi){wt("THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Z=0;Z<N.length;Z++)if(N[Z].isOutputPass===!0){rt("THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(K)},this.getViewport=function(N){return N.copy(me)},this.setViewport=function(N,Z,le,ae){N.isVector4?me.set(N.x,N.y,N.z,N.w):me.set(N,Z,le,ae),De.viewport(K.copy(me).multiplyScalar(Ne).round())},this.getScissor=function(N){return N.copy(Fe)},this.setScissor=function(N,Z,le,ae){N.isVector4?Fe.set(N.x,N.y,N.z,N.w):Fe.set(N,Z,le,ae),De.scissor(X.copy(Fe).multiplyScalar(Ne).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(N){De.setScissorTest(Ze=N)},this.setOpaqueSort=function(N){ue=N},this.setTransparentSort=function(N){ye=N},this.getClearColor=function(N){return N.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(N=!0,Z=!0,le=!0){let ae=0;if(N){let re=!1;if(V!==null){const Re=V.texture.format;re=x.has(Re)}if(re){const Re=V.texture.type,Ge=S.has(Re),Ae=Ee.getClearColor(),je=Ee.getClearAlpha(),Ke=Ae.r,ot=Ae.g,lt=Ae.b;Ge?(w[0]=Ke,w[1]=ot,w[2]=lt,w[3]=je,q.clearBufferuiv(q.COLOR,0,w)):(R[0]=Ke,R[1]=ot,R[2]=lt,R[3]=je,q.clearBufferiv(q.COLOR,0,R))}else ae|=q.COLOR_BUFFER_BIT}Z&&(ae|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ae|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&q.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),z=N},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",at,!1),Ee.dispose(),pe.dispose(),Oe.dispose(),U.dispose(),te.dispose(),Me.dispose(),we.dispose(),de.dispose(),Pe.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Ps),Ce.removeEventListener("sessionend",_a),Sr.stop()};function _e(N){N.preventDefault(),g0("WebGLRenderer: Context Lost."),F=!0}function Xe(){g0("WebGLRenderer: Context Restored."),F=!1;const N=Xt.autoReset,Z=be.enabled,le=be.autoUpdate,ae=be.needsUpdate,re=be.type;ke(),Xt.autoReset=N,be.enabled=Z,be.autoUpdate=le,be.needsUpdate=ae,be.type=re}function at(N){wt("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Ut(N){const Z=N.target;Z.removeEventListener("dispose",Ut),At(Z)}function At(N){Wn(N),U.remove(N)}function Wn(N){const Z=U.get(N).programs;Z!==void 0&&(Z.forEach(function(le){Pe.releaseProgram(le)}),N.isShaderMaterial&&Pe.releaseShaderCache(N))}this.renderBufferDirect=function(N,Z,le,ae,re,Re){Z===null&&(Z=Jt);const Ge=re.isMesh&&re.matrixWorld.determinant()<0,Ae=Wl(N,Z,le,ae,re);De.setMaterial(ae,Ge);let je=le.index,Ke=1;if(ae.wireframe===!0){if(je=ge.getWireframeAttribute(le),je===void 0)return;Ke=2}const ot=le.drawRange,lt=le.attributes.position;let Ye=ot.start*Ke,Mt=(ot.start+ot.count)*Ke;Re!==null&&(Ye=Math.max(Ye,Re.start*Ke),Mt=Math.min(Mt,(Re.start+Re.count)*Ke)),je!==null?(Ye=Math.max(Ye,0),Mt=Math.min(Mt,je.count)):lt!=null&&(Ye=Math.max(Ye,0),Mt=Math.min(Mt,lt.count));const Gt=Mt-Ye;if(Gt<0||Gt===1/0)return;we.setup(re,ae,Ae,le,je);let $t,Nt=st;if(je!==null&&($t=he.get(je),Nt=mt,Nt.setIndex($t)),re.isMesh)ae.wireframe===!0?(De.setLineWidth(ae.wireframeLinewidth*bn()),Nt.setMode(q.LINES)):Nt.setMode(q.TRIANGLES);else if(re.isLine){let hn=ae.linewidth;hn===void 0&&(hn=1),De.setLineWidth(hn*bn()),re.isLineSegments?Nt.setMode(q.LINES):re.isLineLoop?Nt.setMode(q.LINE_LOOP):Nt.setMode(q.LINE_STRIP)}else re.isPoints?Nt.setMode(q.POINTS):re.isSprite&&Nt.setMode(q.TRIANGLES);if(re.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))Nt.renderMultiDraw(re._multiDrawStarts,re._multiDrawCounts,re._multiDrawCount);else{const hn=re._multiDrawStarts,ze=re._multiDrawCounts,An=re._multiDrawCount,gt=je?he.get(je).bytesPerElement:1,Yn=U.get(ae).currentProgram.getUniforms();for(let $n=0;$n<An;$n++)Yn.setValue(q,"_gl_DrawID",$n),Nt.render(hn[$n]/gt,ze[$n])}else if(re.isInstancedMesh)Nt.renderInstances(Ye,Gt,re.count);else if(le.isInstancedBufferGeometry){const hn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,ze=Math.min(le.instanceCount,hn);Nt.renderInstances(Ye,Gt,ze)}else Nt.render(Ye,Gt)};function bi(N,Z,le){N.transparent===!0&&N.side===Fi&&N.forceSinglePass===!1?(N.side=li,N.needsUpdate=!0,va(N,Z,le),N.side=As,N.needsUpdate=!0,va(N,Z,le),N.side=Fi):va(N,Z,le)}this.compile=function(N,Z,le=null){le===null&&(le=N),D=Oe.get(le),D.init(Z),T.push(D),le.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(D.pushLight(re),re.castShadow&&D.pushShadow(re))}),N!==le&&N.traverseVisible(function(re){re.isLight&&re.layers.test(Z.layers)&&(D.pushLight(re),re.castShadow&&D.pushShadow(re))}),D.setupLights();const ae=new Set;return N.traverse(function(re){if(!(re.isMesh||re.isPoints||re.isLine||re.isSprite))return;const Re=re.material;if(Re)if(Array.isArray(Re))for(let Ge=0;Ge<Re.length;Ge++){const Ae=Re[Ge];bi(Ae,le,re),ae.add(Ae)}else bi(Re,le,re),ae.add(Re)}),D=T.pop(),ae},this.compileAsync=function(N,Z,le=null){const ae=this.compile(N,Z,le);return new Promise(re=>{function Re(){if(ae.forEach(function(Ge){U.get(Ge).currentProgram.isReady()&&ae.delete(Ge)}),ae.size===0){re(N);return}setTimeout(Re,10)}dt.get("KHR_parallel_shader_compile")!==null?Re():setTimeout(Re,10)})};let yr=null;function ga(N){yr&&yr(N)}function Ps(){Sr.stop()}function _a(){Sr.start()}const Sr=new Vx;Sr.setAnimationLoop(ga),typeof self<"u"&&Sr.setContext(self),this.setAnimationLoop=function(N){yr=N,Ce.setAnimationLoop(N),N===null?Sr.stop():Sr.start()},Ce.addEventListener("sessionstart",Ps),Ce.addEventListener("sessionend",_a),this.render=function(N,Z){if(Z!==void 0&&Z.isCamera!==!0){wt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;z!==null&&z.renderStart(N,Z);const le=Ce.enabled===!0&&Ce.isPresenting===!0,ae=P!==null&&(V===null||le)&&P.begin(k,V);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(Z),Z=Ce.getCamera()),N.isScene===!0&&N.onBeforeRender(k,N,Z,V),D=Oe.get(N,T.length),D.init(Z),D.state.textureUnits=b.getTextureUnits(),T.push(D),bt.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Je.setFromProjectionMatrix(bt,dr,Z.reversedDepth),ut=this.localClippingEnabled,Bt=Be.init(this.clippingPlanes,ut),L=pe.get(N,I.length),L.init(),I.push(L),Ce.enabled===!0&&Ce.isPresenting===!0){const Ge=k.xr.getDepthSensingMesh();Ge!==null&&Eo(Ge,Z,-1/0,k.sortObjects)}Eo(N,Z,0,k.sortObjects),L.finish(),k.sortObjects===!0&&L.sort(ue,ye),zt=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,zt&&Ee.addToRenderList(L,N),this.info.render.frame++,Bt===!0&&Be.beginShadows();const re=D.state.shadowsArray;if(be.render(re,N,Z),Bt===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ae&&P.hasRenderPass())===!1){const Ge=L.opaque,Ae=L.transmissive;if(D.setupLights(),Z.isArrayCamera){const je=Z.cameras;if(Ae.length>0)for(let Ke=0,ot=je.length;Ke<ot;Ke++){const lt=je[Ke];Qi(Ge,Ae,N,lt)}zt&&Ee.render(N);for(let Ke=0,ot=je.length;Ke<ot;Ke++){const lt=je[Ke];Gl(L,N,lt,lt.viewport)}}else Ae.length>0&&Qi(Ge,Ae,N,Z),zt&&Ee.render(N),Gl(L,N,Z)}V!==null&&Q===0&&(b.updateMultisampleRenderTarget(V),b.updateRenderTargetMipmap(V)),ae&&P.end(k),N.isScene===!0&&N.onAfterRender(k,N,Z),we.resetDefaultState(),J=-1,j=null,T.pop(),T.length>0?(D=T[T.length-1],b.setTextureUnits(D.state.textureUnits),Bt===!0&&Be.setGlobalState(k.clippingPlanes,D.state.camera)):D=null,I.pop(),I.length>0?L=I[I.length-1]:L=null,z!==null&&z.renderEnd()};function Eo(N,Z,le,ae){if(N.visible===!1)return;if(N.layers.test(Z.layers)){if(N.isGroup)le=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Z);else if(N.isLightProbeGrid)D.pushLightProbeGrid(N);else if(N.isLight)D.pushLight(N),N.castShadow&&D.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||Je.intersectsSprite(N)){ae&&ft.setFromMatrixPosition(N.matrixWorld).applyMatrix4(bt);const Ge=Me.update(N),Ae=N.material;Ae.visible&&L.push(N,Ge,Ae,le,ft.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||Je.intersectsObject(N))){const Ge=Me.update(N),Ae=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ft.copy(N.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),ft.copy(Ge.boundingSphere.center)),ft.applyMatrix4(N.matrixWorld).applyMatrix4(bt)),Array.isArray(Ae)){const je=Ge.groups;for(let Ke=0,ot=je.length;Ke<ot;Ke++){const lt=je[Ke],Ye=Ae[lt.materialIndex];Ye&&Ye.visible&&L.push(N,Ge,Ye,le,ft.z,lt)}}else Ae.visible&&L.push(N,Ge,Ae,le,ft.z,null)}}const Re=N.children;for(let Ge=0,Ae=Re.length;Ge<Ae;Ge++)Eo(Re[Ge],Z,le,ae)}function Gl(N,Z,le,ae){const{opaque:re,transmissive:Re,transparent:Ge}=N;D.setupLightsView(le),Bt===!0&&Be.setGlobalState(k.clippingPlanes,le),ae&&De.viewport(K.copy(ae)),re.length>0&&Ns(re,Z,le),Re.length>0&&Ns(Re,Z,le),Ge.length>0&&Ns(Ge,Z,le),De.buffers.depth.setTest(!0),De.buffers.depth.setMask(!0),De.buffers.color.setMask(!0),De.setPolygonOffset(!1)}function Qi(N,Z,le,ae){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(D.state.transmissionRenderTarget[ae.id]===void 0){const Ye=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");D.state.transmissionRenderTarget[ae.id]=new pr(1,1,{generateMipmaps:!0,type:Ye?Wr:vi,minFilter:sa,samples:Math.max(4,Pt.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:yt.workingColorSpace})}const Re=D.state.transmissionRenderTarget[ae.id],Ge=ae.viewport||K;Re.setSize(Ge.z*k.transmissionResolutionScale,Ge.w*k.transmissionResolutionScale);const Ae=k.getRenderTarget(),je=k.getActiveCubeFace(),Ke=k.getActiveMipmapLevel();k.setRenderTarget(Re),k.getClearColor(O),ne=k.getClearAlpha(),ne<1&&k.setClearColor(16777215,.5),k.clear(),zt&&Ee.render(le);const ot=k.toneMapping;k.toneMapping=hr;const lt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),D.setupLightsView(ae),Bt===!0&&Be.setGlobalState(k.clippingPlanes,ae),Ns(N,le,ae),b.updateMultisampleRenderTarget(Re),b.updateRenderTargetMipmap(Re),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let Mt=0,Gt=Z.length;Mt<Gt;Mt++){const $t=Z[Mt],{object:Nt,geometry:hn,material:ze,group:An}=$t;if(ze.side===Fi&&Nt.layers.test(ae.layers)){const gt=ze.side;ze.side=li,ze.needsUpdate=!0,To(Nt,le,ae,hn,ze,An),ze.side=gt,ze.needsUpdate=!0,Ye=!0}}Ye===!0&&(b.updateMultisampleRenderTarget(Re),b.updateRenderTargetMipmap(Re))}k.setRenderTarget(Ae,je,Ke),k.setClearColor(O,ne),lt!==void 0&&(ae.viewport=lt),k.toneMapping=ot}function Ns(N,Z,le){const ae=Z.isScene===!0?Z.overrideMaterial:null;for(let re=0,Re=N.length;re<Re;re++){const Ge=N[re],{object:Ae,geometry:je,group:Ke}=Ge;let ot=Ge.material;ot.allowOverride===!0&&ae!==null&&(ot=ae),Ae.layers.test(le.layers)&&To(Ae,Z,le,je,ot,Ke)}}function To(N,Z,le,ae,re,Re){N.onBeforeRender(k,Z,le,ae,re,Re),N.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),re.onBeforeRender(k,Z,le,ae,N,Re),re.transparent===!0&&re.side===Fi&&re.forceSinglePass===!1?(re.side=li,re.needsUpdate=!0,k.renderBufferDirect(le,Z,ae,re,N,Re),re.side=As,re.needsUpdate=!0,k.renderBufferDirect(le,Z,ae,re,N,Re),re.side=Fi):k.renderBufferDirect(le,Z,ae,re,N,Re),N.onAfterRender(k,Z,le,ae,re,Re)}function va(N,Z,le){Z.isScene!==!0&&(Z=Jt);const ae=U.get(N),re=D.state.lights,Re=D.state.shadowsArray,Ge=re.state.version,Ae=Pe.getParameters(N,re.state,Re,Z,le,D.state.lightProbeGridArray),je=Pe.getProgramCacheKey(Ae);let Ke=ae.programs;ae.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Z.environment:null,ae.fog=Z.fog;const ot=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ae.envMap=te.get(N.envMap||ae.environment,ot),ae.envMapRotation=ae.environment!==null&&N.envMap===null?Z.environmentRotation:N.envMapRotation,Ke===void 0&&(N.addEventListener("dispose",Ut),Ke=new Map,ae.programs=Ke);let lt=Ke.get(je);if(lt!==void 0){if(ae.currentProgram===lt&&ae.lightsStateVersion===Ge)return bo(N,Ae),lt}else Ae.uniforms=Pe.getUniforms(N),z!==null&&N.isNodeMaterial&&z.build(N,le,Ae),N.onBeforeCompile(Ae,k),lt=Pe.acquireProgram(Ae,je),Ke.set(je,lt),ae.uniforms=Ae.uniforms;const Ye=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(Ye.clippingPlanes=Be.uniform),bo(N,Ae),ae.needsLights=Xu(N),ae.lightsStateVersion=Ge,ae.needsLights&&(Ye.ambientLightColor.value=re.state.ambient,Ye.lightProbe.value=re.state.probe,Ye.directionalLights.value=re.state.directional,Ye.directionalLightShadows.value=re.state.directionalShadow,Ye.spotLights.value=re.state.spot,Ye.spotLightShadows.value=re.state.spotShadow,Ye.rectAreaLights.value=re.state.rectArea,Ye.ltc_1.value=re.state.rectAreaLTC1,Ye.ltc_2.value=re.state.rectAreaLTC2,Ye.pointLights.value=re.state.point,Ye.pointLightShadows.value=re.state.pointShadow,Ye.hemisphereLights.value=re.state.hemi,Ye.directionalShadowMatrix.value=re.state.directionalShadowMatrix,Ye.spotLightMatrix.value=re.state.spotLightMatrix,Ye.spotLightMap.value=re.state.spotLightMap,Ye.pointShadowMatrix.value=re.state.pointShadowMatrix),ae.lightProbeGrid=D.state.lightProbeGridArray.length>0,ae.currentProgram=lt,ae.uniformsList=null,lt}function wo(N){if(N.uniformsList===null){const Z=N.currentProgram.getUniforms();N.uniformsList=Eu.seqWithValue(Z.seq,N.uniforms)}return N.uniformsList}function bo(N,Z){const le=U.get(N);le.outputColorSpace=Z.outputColorSpace,le.batching=Z.batching,le.batchingColor=Z.batchingColor,le.instancing=Z.instancing,le.instancingColor=Z.instancingColor,le.instancingMorph=Z.instancingMorph,le.skinning=Z.skinning,le.morphTargets=Z.morphTargets,le.morphNormals=Z.morphNormals,le.morphColors=Z.morphColors,le.morphTargetsCount=Z.morphTargetsCount,le.numClippingPlanes=Z.numClippingPlanes,le.numIntersection=Z.numClipIntersection,le.vertexAlphas=Z.vertexAlphas,le.vertexTangents=Z.vertexTangents,le.toneMapping=Z.toneMapping}function Hl(N,Z){if(N.length===0)return null;if(N.length===1)return N[0].texture!==null?N[0]:null;C.setFromMatrixPosition(Z.matrixWorld);for(let le=0,ae=N.length;le<ae;le++){const re=N[le];if(re.texture!==null&&re.boundingBox.containsPoint(C))return re}return null}function Wl(N,Z,le,ae,re){Z.isScene!==!0&&(Z=Jt),b.resetTextureUnits();const Re=Z.fog,Ge=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?Z.environment:null,Ae=V===null?k.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:yt.workingColorSpace,je=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Ke=te.get(ae.envMap||Ge,je),ot=ae.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,lt=!!le.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Ye=!!le.morphAttributes.position,Mt=!!le.morphAttributes.normal,Gt=!!le.morphAttributes.color;let $t=hr;ae.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&($t=k.toneMapping);const Nt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,hn=Nt!==void 0?Nt.length:0,ze=U.get(ae),An=D.state.lights;if(Bt===!0&&(ut===!0||N!==j)){const Dt=N===j&&ae.id===J;Be.setState(ae,N,Dt)}let gt=!1;ae.version===ze.__version?(ze.needsLights&&ze.lightsStateVersion!==An.state.version||ze.outputColorSpace!==Ae||re.isBatchedMesh&&ze.batching===!1||!re.isBatchedMesh&&ze.batching===!0||re.isBatchedMesh&&ze.batchingColor===!0&&re.colorTexture===null||re.isBatchedMesh&&ze.batchingColor===!1&&re.colorTexture!==null||re.isInstancedMesh&&ze.instancing===!1||!re.isInstancedMesh&&ze.instancing===!0||re.isSkinnedMesh&&ze.skinning===!1||!re.isSkinnedMesh&&ze.skinning===!0||re.isInstancedMesh&&ze.instancingColor===!0&&re.instanceColor===null||re.isInstancedMesh&&ze.instancingColor===!1&&re.instanceColor!==null||re.isInstancedMesh&&ze.instancingMorph===!0&&re.morphTexture===null||re.isInstancedMesh&&ze.instancingMorph===!1&&re.morphTexture!==null||ze.envMap!==Ke||ae.fog===!0&&ze.fog!==Re||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Be.numPlanes||ze.numIntersection!==Be.numIntersection)||ze.vertexAlphas!==ot||ze.vertexTangents!==lt||ze.morphTargets!==Ye||ze.morphNormals!==Mt||ze.morphColors!==Gt||ze.toneMapping!==$t||ze.morphTargetsCount!==hn||!!ze.lightProbeGrid!=D.state.lightProbeGridArray.length>0)&&(gt=!0):(gt=!0,ze.__version=ae.version);let Yn=ze.currentProgram;gt===!0&&(Yn=va(ae,Z,re),z&&ae.isNodeMaterial&&z.onUpdateProgram(ae,Yn,ze));let $n=!1,_t=!1,Mr=!1;const Rt=Yn.getUniforms(),jt=ze.uniforms;if(De.useProgram(Yn.program)&&($n=!0,_t=!0,Mr=!0),ae.id!==J&&(J=ae.id,_t=!0),ze.needsLights){const Dt=Hl(D.state.lightProbeGridArray,re);ze.lightProbeGrid!==Dt&&(ze.lightProbeGrid=Dt,_t=!0)}if($n||j!==N){De.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Rt.setValue(q,"projectionMatrix",N.projectionMatrix),Rt.setValue(q,"viewMatrix",N.matrixWorldInverse);const Vi=Rt.map.cameraPosition;Vi!==void 0&&Vi.setValue(q,It.setFromMatrixPosition(N.matrixWorld)),Pt.logarithmicDepthBuffer&&Rt.setValue(q,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Rt.setValue(q,"isOrthographic",N.isOrthographicCamera===!0),j!==N&&(j=N,_t=!0,Mr=!0)}if(ze.needsLights&&(An.state.directionalShadowMap.length>0&&Rt.setValue(q,"directionalShadowMap",An.state.directionalShadowMap,b),An.state.spotShadowMap.length>0&&Rt.setValue(q,"spotShadowMap",An.state.spotShadowMap,b),An.state.pointShadowMap.length>0&&Rt.setValue(q,"pointShadowMap",An.state.pointShadowMap,b)),re.isSkinnedMesh){Rt.setOptional(q,re,"bindMatrix"),Rt.setOptional(q,re,"bindMatrixInverse");const Dt=re.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),Rt.setValue(q,"boneTexture",Dt.boneTexture,b))}re.isBatchedMesh&&(Rt.setOptional(q,re,"batchingTexture"),Rt.setValue(q,"batchingTexture",re._matricesTexture,b),Rt.setOptional(q,re,"batchingIdTexture"),Rt.setValue(q,"batchingIdTexture",re._indirectTexture,b),Rt.setOptional(q,re,"batchingColorTexture"),re._colorsTexture!==null&&Rt.setValue(q,"batchingColorTexture",re._colorsTexture,b));const zi=le.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0)&&nt.update(re,le,Yn),(_t||ze.receiveShadow!==re.receiveShadow)&&(ze.receiveShadow=re.receiveShadow,Rt.setValue(q,"receiveShadow",re.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&Z.environment!==null&&(jt.envMapIntensity.value=Z.environmentIntensity),jt.dfgLUT!==void 0&&(jt.dfgLUT.value=BC()),_t){if(Rt.setValue(q,"toneMappingExposure",k.toneMappingExposure),ze.needsLights&&Wu(jt,Mr),Re&&ae.fog===!0&&fe.refreshFogUniforms(jt,Re),fe.refreshMaterialUniforms(jt,ae,Ne,Ie,D.state.transmissionRenderTarget[N.id]),ze.needsLights&&ze.lightProbeGrid){const Dt=ze.lightProbeGrid;jt.probesSH.value=Dt.texture,jt.probesMin.value.copy(Dt.boundingBox.min),jt.probesMax.value.copy(Dt.boundingBox.max),jt.probesResolution.value.copy(Dt.resolution)}Eu.upload(q,wo(ze),jt,b)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Eu.upload(q,wo(ze),jt,b),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Rt.setValue(q,"center",re.center),Rt.setValue(q,"modelViewMatrix",re.modelViewMatrix),Rt.setValue(q,"normalMatrix",re.normalMatrix),Rt.setValue(q,"modelMatrix",re.matrixWorld),ae.uniformsGroups!==void 0){const Dt=ae.uniformsGroups;for(let Vi=0,er=Dt.length;Vi<er;Vi++){const Ds=Dt[Vi];de.update(Ds,Yn),de.bind(Ds,Yn)}}return Yn}function Wu(N,Z){N.ambientLightColor.needsUpdate=Z,N.lightProbe.needsUpdate=Z,N.directionalLights.needsUpdate=Z,N.directionalLightShadows.needsUpdate=Z,N.pointLights.needsUpdate=Z,N.pointLightShadows.needsUpdate=Z,N.spotLights.needsUpdate=Z,N.spotLightShadows.needsUpdate=Z,N.rectAreaLights.needsUpdate=Z,N.hemisphereLights.needsUpdate=Z}function Xu(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(N,Z,le){const ae=U.get(N);ae.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),U.get(N.texture).__webglTexture=Z,U.get(N.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:le,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Z){const le=U.get(N);le.__webglFramebuffer=Z,le.__useDefaultFramebuffer=Z===void 0};const Qt=q.createFramebuffer();this.setRenderTarget=function(N,Z=0,le=0){V=N,$=Z,Q=le;let ae=null,re=!1,Re=!1;if(N){const Ae=U.get(N);if(Ae.__useDefaultFramebuffer!==void 0){De.bindFramebuffer(q.FRAMEBUFFER,Ae.__webglFramebuffer),K.copy(N.viewport),X.copy(N.scissor),ee=N.scissorTest,De.viewport(K),De.scissor(X),De.setScissorTest(ee),J=-1;return}else if(Ae.__webglFramebuffer===void 0)b.setupRenderTarget(N);else if(Ae.__hasExternalTextures)b.rebindTextures(N,U.get(N.texture).__webglTexture,U.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const ot=N.depthTexture;if(Ae.__boundDepthTexture!==ot){if(ot!==null&&U.has(ot)&&(N.width!==ot.image.width||N.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(N)}}const je=N.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(Re=!0);const Ke=U.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(Ke[Z])?ae=Ke[Z][le]:ae=Ke[Z],re=!0):N.samples>0&&b.useMultisampledRTT(N)===!1?ae=U.get(N).__webglMultisampledFramebuffer:Array.isArray(Ke)?ae=Ke[le]:ae=Ke,K.copy(N.viewport),X.copy(N.scissor),ee=N.scissorTest}else K.copy(me).multiplyScalar(Ne).floor(),X.copy(Fe).multiplyScalar(Ne).floor(),ee=Ze;if(le!==0&&(ae=Qt),De.bindFramebuffer(q.FRAMEBUFFER,ae)&&De.drawBuffers(N,ae),De.viewport(K),De.scissor(X),De.setScissorTest(ee),re){const Ae=U.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ae.__webglTexture,le)}else if(Re){const Ae=Z;for(let je=0;je<N.textures.length;je++){const Ke=U.get(N.textures[je]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+je,Ke.__webglTexture,le,Ae)}}else if(N!==null&&le!==0){const Ae=U.get(N.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ae.__webglTexture,le)}J=-1},this.readRenderTargetPixels=function(N,Z,le,ae,re,Re,Ge,Ae=0){if(!(N&&N.isWebGLRenderTarget)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let je=U.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ge!==void 0&&(je=je[Ge]),je){De.bindFramebuffer(q.FRAMEBUFFER,je);try{const Ke=N.textures[Ae],ot=Ke.format,lt=Ke.type;if(N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ae),!Pt.textureFormatReadable(ot)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(lt)){wt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=N.width-ae&&le>=0&&le<=N.height-re&&q.readPixels(Z,le,ae,re,W.convert(ot),W.convert(lt),Re)}finally{const Ke=V!==null?U.get(V).__webglFramebuffer:null;De.bindFramebuffer(q.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(N,Z,le,ae,re,Re,Ge,Ae=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let je=U.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ge!==void 0&&(je=je[Ge]),je)if(Z>=0&&Z<=N.width-ae&&le>=0&&le<=N.height-re){De.bindFramebuffer(q.FRAMEBUFFER,je);const Ke=N.textures[Ae],ot=Ke.format,lt=Ke.type;if(N.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Ae),!Pt.textureFormatReadable(ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ye=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,Ye),q.bufferData(q.PIXEL_PACK_BUFFER,Re.byteLength,q.STREAM_READ),q.readPixels(Z,le,ae,re,W.convert(ot),W.convert(lt),0);const Mt=V!==null?U.get(V).__webglFramebuffer:null;De.bindFramebuffer(q.FRAMEBUFFER,Mt);const Gt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await tE(q,Gt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,Ye),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Re),q.deleteBuffer(Ye),q.deleteSync(Gt),Re}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Z=null,le=0){const ae=Math.pow(2,-le),re=Math.floor(N.image.width*ae),Re=Math.floor(N.image.height*ae),Ge=Z!==null?Z.x:0,Ae=Z!==null?Z.y:0;b.setTexture2D(N,0),q.copyTexSubImage2D(q.TEXTURE_2D,le,0,0,Ge,Ae,re,Re),De.unbindTexture()};const ju=q.createFramebuffer(),Ao=q.createFramebuffer();this.copyTextureToTexture=function(N,Z,le=null,ae=null,re=0,Re=0){let Ge,Ae,je,Ke,ot,lt,Ye,Mt,Gt;const $t=N.isCompressedTexture?N.mipmaps[Re]:N.image;if(le!==null)Ge=le.max.x-le.min.x,Ae=le.max.y-le.min.y,je=le.isBox3?le.max.z-le.min.z:1,Ke=le.min.x,ot=le.min.y,lt=le.isBox3?le.min.z:0;else{const jt=Math.pow(2,-re);Ge=Math.floor($t.width*jt),Ae=Math.floor($t.height*jt),N.isDataArrayTexture?je=$t.depth:N.isData3DTexture?je=Math.floor($t.depth*jt):je=1,Ke=0,ot=0,lt=0}ae!==null?(Ye=ae.x,Mt=ae.y,Gt=ae.z):(Ye=0,Mt=0,Gt=0);const Nt=W.convert(Z.format),hn=W.convert(Z.type);let ze;Z.isData3DTexture?(b.setTexture3D(Z,0),ze=q.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(b.setTexture2DArray(Z,0),ze=q.TEXTURE_2D_ARRAY):(b.setTexture2D(Z,0),ze=q.TEXTURE_2D),De.activeTexture(q.TEXTURE0),De.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,Z.flipY),De.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),De.pixelStorei(q.UNPACK_ALIGNMENT,Z.unpackAlignment);const An=De.getParameter(q.UNPACK_ROW_LENGTH),gt=De.getParameter(q.UNPACK_IMAGE_HEIGHT),Yn=De.getParameter(q.UNPACK_SKIP_PIXELS),$n=De.getParameter(q.UNPACK_SKIP_ROWS),_t=De.getParameter(q.UNPACK_SKIP_IMAGES);De.pixelStorei(q.UNPACK_ROW_LENGTH,$t.width),De.pixelStorei(q.UNPACK_IMAGE_HEIGHT,$t.height),De.pixelStorei(q.UNPACK_SKIP_PIXELS,Ke),De.pixelStorei(q.UNPACK_SKIP_ROWS,ot),De.pixelStorei(q.UNPACK_SKIP_IMAGES,lt);const Mr=N.isDataArrayTexture||N.isData3DTexture,Rt=Z.isDataArrayTexture||Z.isData3DTexture;if(N.isDepthTexture){const jt=U.get(N),zi=U.get(Z),Dt=U.get(jt.__renderTarget),Vi=U.get(zi.__renderTarget);De.bindFramebuffer(q.READ_FRAMEBUFFER,Dt.__webglFramebuffer),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,Vi.__webglFramebuffer);for(let er=0;er<je;er++)Mr&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,U.get(N).__webglTexture,re,lt+er),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,U.get(Z).__webglTexture,Re,Gt+er)),q.blitFramebuffer(Ke,ot,Ge,Ae,Ye,Mt,Ge,Ae,q.DEPTH_BUFFER_BIT,q.NEAREST);De.bindFramebuffer(q.READ_FRAMEBUFFER,null),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(re!==0||N.isRenderTargetTexture||U.has(N)){const jt=U.get(N),zi=U.get(Z);De.bindFramebuffer(q.READ_FRAMEBUFFER,ju),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,Ao);for(let Dt=0;Dt<je;Dt++)Mr?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,jt.__webglTexture,re,lt+Dt):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,jt.__webglTexture,re),Rt?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,zi.__webglTexture,Re,Gt+Dt):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,zi.__webglTexture,Re),re!==0?q.blitFramebuffer(Ke,ot,Ge,Ae,Ye,Mt,Ge,Ae,q.COLOR_BUFFER_BIT,q.NEAREST):Rt?q.copyTexSubImage3D(ze,Re,Ye,Mt,Gt+Dt,Ke,ot,Ge,Ae):q.copyTexSubImage2D(ze,Re,Ye,Mt,Ke,ot,Ge,Ae);De.bindFramebuffer(q.READ_FRAMEBUFFER,null),De.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Rt?N.isDataTexture||N.isData3DTexture?q.texSubImage3D(ze,Re,Ye,Mt,Gt,Ge,Ae,je,Nt,hn,$t.data):Z.isCompressedArrayTexture?q.compressedTexSubImage3D(ze,Re,Ye,Mt,Gt,Ge,Ae,je,Nt,$t.data):q.texSubImage3D(ze,Re,Ye,Mt,Gt,Ge,Ae,je,Nt,hn,$t):N.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Re,Ye,Mt,Ge,Ae,Nt,hn,$t.data):N.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Re,Ye,Mt,$t.width,$t.height,Nt,$t.data):q.texSubImage2D(q.TEXTURE_2D,Re,Ye,Mt,Ge,Ae,Nt,hn,$t);De.pixelStorei(q.UNPACK_ROW_LENGTH,An),De.pixelStorei(q.UNPACK_IMAGE_HEIGHT,gt),De.pixelStorei(q.UNPACK_SKIP_PIXELS,Yn),De.pixelStorei(q.UNPACK_SKIP_ROWS,$n),De.pixelStorei(q.UNPACK_SKIP_IMAGES,_t),Re===0&&Z.generateMipmaps&&q.generateMipmap(ze),De.unbindTexture()},this.initRenderTarget=function(N){U.get(N).__webglFramebuffer===void 0&&b.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?b.setTextureCube(N,0):N.isData3DTexture?b.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?b.setTexture2DArray(N,0):b.setTexture2D(N,0),De.unbindTexture()},this.resetState=function(){$=0,Q=0,V=null,De.reset(),we.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=yt._getDrawingBufferColorSpace(e),t.unpackColorSpace=yt._getUnpackColorSpace()}}const fm=[{value:"P",label:"1 andar",description:"Base única",tiers:1,basePrice:85,assetUrl:"/assets/cake-base-p.png"},{value:"M",label:"2 andares",description:"Composição média",tiers:2,basePrice:145,assetUrl:"/assets/cake-base-m.png"},{value:"G",label:"3 andares",description:"Composição alta",tiers:3,basePrice:205,assetUrl:"/assets/cake-base-g.png"}],$x=[{value:"12",valueNumber:12,label:"12 cm",price:55},{value:"15",valueNumber:15,label:"15 cm",price:72},{value:"20",valueNumber:20,label:"20 cm",price:108},{value:"25",valueNumber:25,label:"25 cm",price:148},{value:"30",valueNumber:30,label:"30 cm",price:198}],Kx=[{value:"vanilla",label:"Baunilha",description:"Leve e amanteigada",tint:16312248,assetUrl:"/assets/flavor-vanilla.png"},{value:"chocolate",label:"Chocolate",description:"Cacau intenso",tint:7028262,assetUrl:"/assets/flavor-chocolate.png"},{value:"redVelvet",label:"Red Velvet",description:"Aveludado e marcante",tint:10297135,assetUrl:"/assets/flavor-red-velvet.png"}],Zx=[{value:"ninho",label:"Ninho",price:12,stripe:16774619,assetUrl:"/assets/filling-ninho.png"},{value:"brigadeiro",label:"Brigadeiro",price:14,stripe:4859416,assetUrl:"/assets/filling-brigadeiro.png"},{value:"strawberry",label:"Morango",price:16,stripe:16007006,assetUrl:"/assets/filling-strawberry.png"}],Tp=[{value:"cream",label:"Creme",color:"#fff2dc",tint:16773852,assetUrl:"/assets/topping-cream.png"},{value:"pink",label:"Rosa",color:"#f9a8d4",tint:16361684,assetUrl:"/assets/topping-pink.png"},{value:"blue",label:"Azul",color:"#93c5fd",tint:9684477,assetUrl:"/assets/topping-blue.png"},{value:"chocolate",label:"Chocolate",color:"#7c2d12",tint:8138002,assetUrl:"/assets/topping-chocolate.png"},{value:"lavender",label:"Lavanda",color:"#c4b5fd",tint:12891645,assetUrl:"/assets/topping-lavender.png"}],Jx=[{value:"sprinkles",label:"Granulado",price:10,assetUrl:"/assets/decor-sprinkles.png"},{value:"topStrawberries",label:"Morangos no topo",price:18,assetUrl:"/assets/decor-strawberries.png"},{value:"flowers",label:"Flores organizadas",price:24,assetUrl:"/assets/decor-flowers.png"}],VC=a=>{var e;return((e=fm.find(t=>t.value===a))==null?void 0:e.tiers)??1},pl=a=>new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(a),Qe="/assets/toppers_aniversario_ilustrados",GC=[{id:"none",name:"Sem tema",category:"Classico",palette:["#fff2dc","#f9a8d4","#7c2d12"],frostingColor:"cream",decorations:[],topperType:"simple",topperMessage:"Parabens",price:0,tags:["minimalista"],visualElements:["topo simples"]},{id:"dinosaur",name:"Dinossauro",category:"Aventura",palette:["#86a873","#e5c078","#5f7b46"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Dino Party",price:38,tags:["verde","folhas"],visualElements:["pegadas","folhas"]},{id:"princess",name:"Princesas",category:"Encantado",palette:["#f9a8d4","#fde68a","#c084fc"],frostingColor:"pink",decorations:["flowers"],topperType:"custom",topperMessage:"Princesa",price:42,tags:["coroa","rosa"],visualElements:["coroa","perolas"]},{id:"unicorn",name:"Unicornio",category:"Encantado",palette:["#f9a8d4","#93c5fd","#c4b5fd"],frostingColor:"lavender",decorations:["flowers","sprinkles"],topperType:"custom",topperMessage:"Magia",price:45,tags:["pastel","arco-iris"],visualElements:["chifre","estrelas"]},{id:"safari",name:"Safari",category:"Aventura",palette:["#d9b572","#4d7c50","#a16207"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Safari",price:44,tags:["folhas","animais"],visualElements:["folhagens","tons terra"]},{id:"farm",name:"Fazendinha",category:"Aventura",palette:["#ef4444","#f8e7b8","#65a30d"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Fazendinha",price:36,tags:["rural","verde"],visualElements:["cerca","celeiro"]},{id:"spiderHero",name:"Heroi Aranha",category:"Herois",palette:["#dc2626","#2563eb","#111827"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Super Heroi",price:48,tags:["vermelho","azul"],visualElements:["teia","mascara"]},{id:"icePrincess",name:"Princesa do Gelo",category:"Encantado",palette:["#93c5fd","#e0f2fe","#c4b5fd"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Gelo Magico",price:46,tags:["azul","neve"],visualElements:["flocos","cristais"]},{id:"puppyPatrol",name:"Patrulha de Filhotes",category:"Personagens",palette:["#ef4444","#2563eb","#facc15"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Patrulha",price:44,tags:["filhotes","acao"],visualElements:["escudos","patinhas"]},{id:"blocksGame",name:"Mundo de Blocos",category:"Games",palette:["#65a30d","#854d0e","#38bdf8"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Blocos",price:40,tags:["pixels","verde"],visualElements:["cubos","grama"]},{id:"fashionDoll",name:"Boneca Fashion",category:"Fashion",palette:["#f472b6","#f9a8d4","#111827"],frostingColor:"pink",decorations:["flowers"],topperType:"custom",topperMessage:"Fashion",price:42,tags:["glam","rosa"],visualElements:["lacinho","brilho"]},{id:"pixelGame",name:"Roblox Style",category:"Games",palette:["#38bdf8","#ef4444","#f8fafc"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Game On",price:40,tags:["game","avatar"],visualElements:["cubos","estrelas"]},{id:"ballet",name:"Bailarina",category:"Delicado",palette:["#f9a8d4","#fff2dc","#f0abfc"],frostingColor:"pink",decorations:["flowers"],topperType:"custom",topperMessage:"Bailarina",price:36,tags:["delicado","tule"],visualElements:["sapatilha","lacos"]},{id:"circus",name:"Circo",category:"Festa",palette:["#ef4444","#facc15","#2563eb"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Circo",price:38,tags:["colorido","listras"],visualElements:["tenda","bolinhas"]},{id:"enchantedGarden",name:"Jardim Encantado",category:"Natureza",palette:["#86efac","#f9a8d4","#fef3c7"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Jardim",price:44,tags:["flores","verde"],visualElements:["flores","borboletas"]},{id:"mermaid",name:"Sereia",category:"Fantasia",palette:["#14b8a6","#c4b5fd","#f9a8d4"],frostingColor:"lavender",decorations:["sprinkles"],topperType:"custom",topperMessage:"Sereia",price:46,tags:["mar","perolado"],visualElements:["conchas","cauda"]},{id:"space",name:"Espaco",category:"Aventura",palette:["#111827","#6366f1","#facc15"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Astronauta",price:42,tags:["planetas","estrelas"],visualElements:["planetas","foguete"]},{id:"soccer",name:"Futebol",category:"Esporte",palette:["#16a34a","#f8fafc","#111827"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Gol!",price:34,tags:["bola","campo"],visualElements:["bola","gramado"]},{id:"rainbow",name:"Arco-iris",category:"Colorido",palette:["#f472b6","#facc15","#38bdf8"],frostingColor:"pink",decorations:["sprinkles"],topperType:"custom",topperMessage:"Arco-iris",price:38,tags:["cores","nuvem"],visualElements:["arco","nuvens"]},{id:"cars",name:"Carrinhos",category:"Veiculos",palette:["#ef4444","#111827","#facc15"],frostingColor:"chocolate",decorations:["sprinkles"],topperType:"custom",topperMessage:"Corrida",price:38,tags:["pista","carro"],visualElements:["bandeira","pista"]},{id:"bear",name:"Ursinho",category:"Delicado",palette:["#d6a56d","#fff2dc","#f9a8d4"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Ursinho",price:36,tags:["fofo","neutro"],visualElements:["ursinho","lacos"]},{id:"butterfly",name:"Borboletas",category:"Natureza",palette:["#f0abfc","#93c5fd","#fde68a"],frostingColor:"lavender",decorations:["flowers"],topperType:"custom",topperMessage:"Borboletas",price:40,tags:["asas","flores"],visualElements:["borboletas","florais"]},{id:"underSea",name:"Fundo do Mar",category:"Natureza",palette:["#38bdf8","#14b8a6","#f97316"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Mar",price:42,tags:["peixes","azul"],visualElements:["ondas","conchas"]},{id:"superHeroes",name:"Super Herois",category:"Herois",palette:["#ef4444","#2563eb","#facc15"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Herois",price:48,tags:["acao","quadrinhos"],visualElements:["raios","estrelas"]},{id:"pirates",name:"Piratas",category:"Aventura",palette:["#7c2d12","#111827","#ef4444"],frostingColor:"chocolate",decorations:["sprinkles"],topperType:"custom",topperMessage:"Pirata",price:40,tags:["tesouro","navio"],visualElements:["mapa","moedas"]},{id:"jungle",name:"Selva",category:"Natureza",palette:["#166534","#84cc16","#d97706"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Selva",price:42,tags:["folhas","verde"],visualElements:["folhas","cipos"]},{id:"astronaut",name:"Astronauta",category:"Aventura",palette:["#0f172a","#e0f2fe","#f97316"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Ao infinito",price:42,tags:["foguete","lua"],visualElements:["lua","estrelas"]},{id:"babyShark",name:"Tubarazinho",category:"Musical",palette:["#38bdf8","#facc15","#f97316"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Do do do",price:38,tags:["mar","musica"],visualElements:["ondas","peixinhos"]},{id:"firefighter",name:"Bombeiro",category:"Profissoes",palette:["#dc2626","#facc15","#111827"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Bombeiro",price:36,tags:["caminhao","resgate"],visualElements:["chamas","escada"]},{id:"construction",name:"Construcao",category:"Profissoes",palette:["#facc15","#111827","#a16207"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Construtor",price:36,tags:["obra","maquinas"],visualElements:["cones","placas"]},{id:"littlePrince",name:"Pequeno Principe",category:"Classico",palette:["#93c5fd","#facc15","#e0f2fe"],frostingColor:"blue",decorations:["flowers"],topperType:"custom",topperMessage:"Principe",price:44,tags:["estrelas","delicado"],visualElements:["estrelas","planeta"]},{id:"alice",name:"Pais das Maravilhas",category:"Fantasia",palette:["#93c5fd","#ef4444","#f8fafc"],frostingColor:"blue",decorations:["flowers"],topperType:"custom",topperMessage:"Maravilhas",price:46,tags:["cartas","cha"],visualElements:["cartas","relogio"]},{id:"mickeyInspired",name:"Ratinho Classico",category:"Personagens",palette:["#111827","#ef4444","#facc15"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Oh boy!",price:42,tags:["classico","bolinhas"],visualElements:["orelhas","botoes"]},{id:"minnieInspired",name:"Ratinha Rosa",category:"Personagens",palette:["#f472b6","#111827","#f8fafc"],frostingColor:"pink",decorations:["sprinkles"],topperType:"custom",topperMessage:"Lacinho",price:42,tags:["lacos","rosa"],visualElements:["laco","bolinhas"]},{id:"sonicInspired",name:"Ouriço Veloz",category:"Games",palette:["#2563eb","#facc15","#ef4444"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Turbo",price:44,tags:["velocidade","azul"],visualElements:["aneis","raios"]},{id:"pokemonInspired",name:"Monstrinhos",category:"Games",palette:["#facc15","#ef4444","#111827"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Treinador",price:44,tags:["game","amarelo"],visualElements:["bolas","raios"]},{id:"dragon",name:"Dragao",category:"Fantasia",palette:["#166534","#dc2626","#f97316"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Dragao",price:44,tags:["fantasia","fogo"],visualElements:["escamas","chamas"]},{id:"footballClub",name:"Time do Coracao",category:"Esporte",palette:["#111827","#f8fafc","#ef4444"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Campeao",price:38,tags:["camisa","torcida"],visualElements:["escudo","bola"]},{id:"candyLand",name:"Mundo Doce",category:"Colorido",palette:["#f9a8d4","#facc15","#93c5fd"],frostingColor:"pink",decorations:["sprinkles"],topperType:"custom",topperMessage:"Doce Festa",price:40,tags:["doces","colorido"],visualElements:["pirulitos","balas"]},{id:"toyStoryInspired",name:"Brinquedos",category:"Personagens",palette:["#facc15","#38bdf8","#ef4444"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Brincar",price:44,tags:["brinquedos","festa"],visualElements:["estrelas","nuvens"]},{id:"galaxy",name:"Galaxia",category:"Aventura",palette:["#312e81","#c4b5fd","#facc15"],frostingColor:"lavender",decorations:["sprinkles"],topperType:"custom",topperMessage:"Galaxia",price:42,tags:["espaco","roxo"],visualElements:["estrelas","planetas"]},{id:"bee",name:"Abelhinhas",category:"Natureza",palette:["#facc15","#111827","#fff2dc"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Bee Happy",price:38,tags:["mel","amarelo"],visualElements:["abelhas","flores"]},{id:"ladybug",name:"Joaninha",category:"Natureza",palette:["#ef4444","#111827","#86efac"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Joaninha",price:38,tags:["vermelho","jardim"],visualElements:["bolinhas","folhas"]},{id:"fairy",name:"Fadas",category:"Fantasia",palette:["#f0abfc","#86efac","#fde68a"],frostingColor:"lavender",decorations:["flowers"],topperType:"custom",topperMessage:"Fada",price:42,tags:["magico","flores"],visualElements:["asas","estrelas"]},{id:"cowboy",name:"Cowboy",category:"Aventura",palette:["#a16207","#dc2626","#fff2dc"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Cowboy",price:36,tags:["western","terra"],visualElements:["chapeu","estrela"]},{id:"monsterTruck",name:"Monster Truck",category:"Veiculos",palette:["#65a30d","#111827","#f97316"],frostingColor:"chocolate",decorations:["sprinkles"],topperType:"custom",topperMessage:"Radical",price:40,tags:["carro","lama"],visualElements:["pneus","pista"]},{id:"skate",name:"Skate",category:"Urbano",palette:["#111827","#f97316","#38bdf8"],frostingColor:"chocolate",decorations:["sprinkles"],topperType:"custom",topperMessage:"Skate",price:36,tags:["urbano","radical"],visualElements:["shape","raios"]},{id:"music",name:"Musica",category:"Arte",palette:["#111827","#f9a8d4","#facc15"],frostingColor:"pink",decorations:["sprinkles"],topperType:"custom",topperMessage:"Musica",price:36,tags:["notas","show"],visualElements:["notas","microfone"]},{id:"poolParty",name:"Pool Party",category:"Festa",palette:["#38bdf8","#f97316","#f9a8d4"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Pool Party",price:38,tags:["verao","agua"],visualElements:["boias","ondas"]},{id:"teddyPicnic",name:"Picnic do Ursinho",category:"Delicado",palette:["#d6a56d","#ef4444","#fff2dc"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Picnic",price:40,tags:["picnic","fofo"],visualElements:["cesta","toalha"]},{id:"gamerNeon",name:"Gamer Neon",category:"Games",palette:["#111827","#22d3ee","#f472b6"],frostingColor:"lavender",decorations:["sprinkles"],topperType:"custom",topperMessage:"Level Up",price:42,tags:["neon","controle"],visualElements:["controle","pixels"]}],HC=[{id:"pawPatrolIllustrated",name:"Patrulha Canina",category:"Personagens",palette:["#ef4444","#2563eb","#facc15"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Patrulha",topperAsset:`${Qe}/topper_003_patrulha_canina.png`,price:52,tags:["patrulha","cachorros","canina"],visualElements:["topper ilustrado","patinhas"]},{id:"bolofofosIllustrated",name:"Bolofofos",category:"Personagens",palette:["#f9a8d4","#facc15","#38bdf8"],frostingColor:"pink",decorations:["sprinkles"],topperType:"custom",topperMessage:"Bolofofos",topperAsset:`${Qe}/topper_004_bolofofos.png`,price:48,tags:["musical","infantil"],visualElements:["topper ilustrado","personagens"]},{id:"mundoBitaIllustrated",name:"Mundo Bita",category:"Musical",palette:["#f97316","#38bdf8","#facc15"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Mundo Bita",topperAsset:`${Qe}/topper_005_mundo_bita.png`,price:48,tags:["bita","musica"],visualElements:["topper ilustrado","bigode"]},{id:"galinhaPintadinhaIllustrated",name:"Galinha Pintadinha",category:"Musical",palette:["#2563eb","#ef4444","#facc15"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Pintadinha",topperAsset:`${Qe}/topper_006_galinha_pintadinha.png`,price:48,tags:["galinha","musical"],visualElements:["topper ilustrado","fazendinha"]},{id:"blueyIllustrated",name:"Bluey",category:"Personagens",palette:["#38bdf8","#2563eb","#facc15"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Bluey",topperAsset:`${Qe}/topper_008_bluey.png`,price:50,tags:["bluey","familia"],visualElements:["topper ilustrado","azul"]},{id:"frozenIllustrated",name:"Frozen",category:"Encantado",palette:["#93c5fd","#e0f2fe","#c4b5fd"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Frozen",topperAsset:`${Qe}/topper_009_frozen.png`,price:54,tags:["gelo","princesa"],visualElements:["topper ilustrado","flocos"]},{id:"moanaIllustrated",name:"Moana",category:"Aventura",palette:["#14b8a6","#f97316","#fde68a"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Moana",topperAsset:`${Qe}/topper_010_moana.png`,price:52,tags:["mar","ilha"],visualElements:["topper ilustrado","praia"]},{id:"littleMermaidIllustrated",name:"Pequena Sereia",category:"Fantasia",palette:["#14b8a6","#c4b5fd","#f9a8d4"],frostingColor:"lavender",decorations:["sprinkles"],topperType:"custom",topperMessage:"Sereia",topperAsset:`${Qe}/topper_011_pequena_sereia.png`,price:52,tags:["sereia","mar"],visualElements:["topper ilustrado","conchas"]},{id:"batmanIllustrated",name:"Batman",category:"Herois",palette:["#111827","#facc15","#4b5563"],frostingColor:"chocolate",decorations:["sprinkles"],topperType:"custom",topperMessage:"Batman",topperAsset:`${Qe}/topper_014_batman.png`,price:54,tags:["heroi","morcego"],visualElements:["topper ilustrado","simbolo"]},{id:"wonderWomanIllustrated",name:"Mulher Maravilha",category:"Herois",palette:["#dc2626","#facc15","#2563eb"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Heroina",topperAsset:`${Qe}/topper_015_mulher_maravilha.png`,price:54,tags:["heroina","mulher maravilha"],visualElements:["topper ilustrado","estrela"]},{id:"narutoIllustrated",name:"Naruto",category:"Anime",palette:["#f97316","#111827","#facc15"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Naruto",topperAsset:`${Qe}/topper_020_naruto.png`,price:52,tags:["anime","ninja"],visualElements:["topper ilustrado","ninja"]},{id:"pokemonIllustrated",name:"Pokemon",category:"Games",palette:["#facc15","#ef4444","#111827"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Pokemon",topperAsset:`${Qe}/topper_022_pokemon.png`,price:52,tags:["pokemon","game"],visualElements:["topper ilustrado","monstrinhos"]},{id:"sonicIllustrated",name:"Sonic",category:"Games",palette:["#2563eb","#facc15","#ef4444"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Sonic",topperAsset:`${Qe}/topper_023_sonic.png`,price:52,tags:["sonic","velocidade"],visualElements:["topper ilustrado","aneis"]},{id:"marioIllustrated",name:"Mario",category:"Games",palette:["#ef4444","#2563eb","#facc15"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Mario",topperAsset:`${Qe}/topper_024_mario.png`,price:52,tags:["mario","game"],visualElements:["topper ilustrado","cogumelos"]},{id:"toyStoryIllustrated",name:"Toy Story",category:"Personagens",palette:["#facc15","#38bdf8","#ef4444"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Toy Story",topperAsset:`${Qe}/topper_025_toy_story.png`,price:52,tags:["brinquedos","toy story"],visualElements:["topper ilustrado","brinquedos"]},{id:"hotWheelsIllustrated",name:"Hot Wheels",category:"Veiculos",palette:["#ef4444","#f97316","#111827"],frostingColor:"chocolate",decorations:["sprinkles"],topperType:"custom",topperMessage:"Hot Wheels",topperAsset:`${Qe}/topper_027_hot_wheels.png`,price:50,tags:["carros","corrida"],visualElements:["topper ilustrado","pista"]},{id:"barbieIllustrated",name:"Barbie",category:"Fashion",palette:["#f472b6","#f9a8d4","#111827"],frostingColor:"pink",decorations:["flowers"],topperType:"custom",topperMessage:"Barbie",topperAsset:`${Qe}/topper_028_barbie.png`,price:52,tags:["barbie","rosa"],visualElements:["topper ilustrado","glam"]},{id:"princessesIllustrated",name:"Princesas Disney",category:"Encantado",palette:["#f9a8d4","#fde68a","#c084fc"],frostingColor:"pink",decorations:["flowers"],topperType:"custom",topperMessage:"Princesas",topperAsset:`${Qe}/topper_029_princesas.png`,price:54,tags:["princesas","coroa"],visualElements:["topper ilustrado","castelo"]},{id:"beautyBeastIllustrated",name:"Bela e a Fera",category:"Encantado",palette:["#facc15","#7c2d12","#dc2626"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Bela",topperAsset:`${Qe}/topper_030_bela_fera.png`,price:54,tags:["bela","fera"],visualElements:["topper ilustrado","rosa"]},{id:"robloxIllustrated",name:"Roblox",category:"Games",palette:["#38bdf8","#ef4444","#f8fafc"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Roblox",topperAsset:`${Qe}/topper_051_roblox.png`,price:50,tags:["roblox","avatar"],visualElements:["topper ilustrado","cubos"]},{id:"minecraftIllustrated",name:"Minecraft",category:"Games",palette:["#65a30d","#854d0e","#38bdf8"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Minecraft",topperAsset:`${Qe}/topper_052_minecraft.png`,price:50,tags:["minecraft","blocos"],visualElements:["topper ilustrado","pixels"]},{id:"freeFireIllustrated",name:"Free Fire",category:"Games",palette:["#111827","#f97316","#facc15"],frostingColor:"chocolate",decorations:["sprinkles"],topperType:"custom",topperMessage:"Free Fire",topperAsset:`${Qe}/topper_053_free_fire.png`,price:50,tags:["free fire","game"],visualElements:["topper ilustrado","acao"]},{id:"amongUsIllustrated",name:"Among Us",category:"Games",palette:["#ef4444","#38bdf8","#111827"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Among Us",topperAsset:`${Qe}/topper_054_among_us.png`,price:48,tags:["among us","game"],visualElements:["topper ilustrado","tripulante"]},{id:"fortniteIllustrated",name:"Fortnite",category:"Games",palette:["#312e81","#22d3ee","#f472b6"],frostingColor:"lavender",decorations:["sprinkles"],topperType:"custom",topperMessage:"Fortnite",topperAsset:`${Qe}/topper_055_fortnite.png`,price:50,tags:["fortnite","game"],visualElements:["topper ilustrado","neon"]},{id:"safariIllustrated",name:"Safari Ilustrado",category:"Aventura",palette:["#d9b572","#4d7c50","#a16207"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Safari",topperAsset:`${Qe}/topper_057_safari.png`,price:50,tags:["safari","animais"],visualElements:["topper ilustrado","folhas"]},{id:"circusIllustrated",name:"Circo Ilustrado",category:"Festa",palette:["#ef4444","#facc15","#2563eb"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Circo",topperAsset:`${Qe}/topper_058_circo.png`,price:48,tags:["circo","colorido"],visualElements:["topper ilustrado","tenda"]},{id:"enchantedGardenIllustrated",name:"Jardim Encantado Ilustrado",category:"Natureza",palette:["#86efac","#f9a8d4","#fef3c7"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Jardim",topperAsset:`${Qe}/topper_059_jardim_encantado.png`,price:50,tags:["jardim","flores"],visualElements:["topper ilustrado","borboletas"]},{id:"farmIllustrated",name:"Fazendinha Ilustrada",category:"Aventura",palette:["#ef4444","#f8e7b8","#65a30d"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Fazendinha",topperAsset:`${Qe}/topper_060_fazendinha.png`,price:48,tags:["fazendinha","rural"],visualElements:["topper ilustrado","celeiro"]},{id:"astronautIllustrated",name:"Astronauta Ilustrado",category:"Aventura",palette:["#0f172a","#e0f2fe","#f97316"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Astronauta",topperAsset:`${Qe}/topper_061_astronauta.png`,price:50,tags:["astronauta","espaco"],visualElements:["topper ilustrado","foguete"]},{id:"dinosaurIllustrated",name:"Dinossauros Ilustrado",category:"Aventura",palette:["#86a873","#e5c078","#5f7b46"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Dino Party",topperAsset:`${Qe}/topper_062_dinossauros.png`,price:50,tags:["dinossauros","dino"],visualElements:["topper ilustrado","pegadas"]},{id:"unicornIllustrated",name:"Unicornio Ilustrado",category:"Encantado",palette:["#f9a8d4","#93c5fd","#c4b5fd"],frostingColor:"lavender",decorations:["flowers","sprinkles"],topperType:"custom",topperMessage:"Magia",topperAsset:`${Qe}/topper_063_unicornio.png`,price:50,tags:["unicornio","pastel"],visualElements:["topper ilustrado","arco-iris"]},{id:"mermaidIllustrated",name:"Sereia Ilustrada",category:"Fantasia",palette:["#14b8a6","#c4b5fd","#f9a8d4"],frostingColor:"lavender",decorations:["sprinkles"],topperType:"custom",topperMessage:"Sereia",topperAsset:`${Qe}/topper_064_sereia.png`,price:50,tags:["sereia","mar"],visualElements:["topper ilustrado","cauda"]},{id:"underSeaIllustrated",name:"Fundo do Mar Ilustrado",category:"Natureza",palette:["#38bdf8","#14b8a6","#f97316"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Mar",topperAsset:`${Qe}/topper_065_fundo_do_mar.png`,price:50,tags:["fundo do mar","peixes"],visualElements:["topper ilustrado","ondas"]},{id:"ecBahiaIllustrated",name:"EC Bahia",category:"Esporte",palette:["#0057b8","#e30613","#ffffff"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Bahia",topperAsset:`${Qe}/topper_bahia_oficial.png`,price:48,tags:["bahia","futebol","escudo oficial"],visualElements:["topper oficial","escudo"]},{id:"ecVitoriaIllustrated",name:"EC Vitoria",category:"Esporte",palette:["#e30613","#111111","#ffffff"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Vitoria",topperAsset:`${Qe}/topper_vitoria_oficial.png`,price:48,tags:["vitoria","futebol","escudo oficial"],visualElements:["topper oficial","escudo"]},{id:"footballIllustrated",name:"Futebol Ilustrado",category:"Esporte",palette:["#16a34a","#f8fafc","#111827"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Gol!",topperAsset:`${Qe}/topper_083_futebol.png`,price:44,tags:["futebol","bola"],visualElements:["topper ilustrado","campo"]},{id:"arraiaIllustrated",name:"Arraia",category:"Regional",palette:["#f97316","#facc15","#ef4444"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Arraia",topperAsset:`${Qe}/topper_084_arraia.png`,price:44,tags:["sao joao","junino"],visualElements:["topper ilustrado","bandeirinhas"]},{id:"carnavalIllustrated",name:"Carnaval",category:"Regional",palette:["#f472b6","#facc15","#22d3ee"],frostingColor:"pink",decorations:["sprinkles"],topperType:"custom",topperMessage:"Carnaval",topperAsset:`${Qe}/topper_085_carnaval.png`,price:44,tags:["carnaval","cores"],visualElements:["topper ilustrado","confete"]},{id:"bahiaRegionalIllustrated",name:"Bahia Regional",category:"Regional",palette:["#38bdf8","#facc15","#ef4444"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Bahia",topperAsset:`${Qe}/topper_086_bahia_regional.png`,price:44,tags:["bahia","regional"],visualElements:["topper ilustrado","regional"]},{id:"beachIllustrated",name:"Praia",category:"Festa",palette:["#38bdf8","#f97316","#fde68a"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"Praia",topperAsset:`${Qe}/topper_087_praia.png`,price:44,tags:["praia","verao"],visualElements:["topper ilustrado","sol"]},{id:"flamengoIllustrated",name:"Flamengo",category:"Esporte",palette:["#d71920","#050505","#ffffff"],frostingColor:"chocolate",decorations:["sprinkles"],topperType:"custom",topperMessage:"Flamengo",topperAsset:`${Qe}/topper_flamengo_oficial.png`,price:48,tags:["flamengo","futebol","escudo oficial"],visualElements:["topper oficial","escudo"]},{id:"palmeirasIllustrated",name:"Palmeiras",category:"Esporte",palette:["#006437","#ffffff","#00a859"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Palmeiras",topperAsset:`${Qe}/topper_palmeiras_oficial.png`,price:48,tags:["palmeiras","futebol","escudo oficial"],visualElements:["topper oficial","escudo"]},{id:"corinthiansIllustrated",name:"Corinthians",category:"Esporte",palette:["#111111","#ffffff","#c8102e"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Corinthians",topperAsset:`${Qe}/topper_corinthians_oficial.png`,price:48,tags:["corinthians","futebol","escudo oficial"],visualElements:["topper oficial","escudo"]},{id:"safariPinkIllustrated",name:"Safari Rosa",category:"Aventura",palette:["#f9a8d4","#86a873","#e5c078"],frostingColor:"pink",decorations:["flowers"],topperType:"custom",topperMessage:"Safari Rosa",topperAsset:`${Qe}/topper_091_safari_rosa.png`,price:50,tags:["safari","rosa"],visualElements:["topper ilustrado","animais"]},{id:"colorPartyIllustrated",name:"Festa das Cores",category:"Colorido",palette:["#f472b6","#facc15","#38bdf8"],frostingColor:"pink",decorations:["sprinkles"],topperType:"custom",topperMessage:"Festa",topperAsset:`${Qe}/topper_092_festa_cores.png`,price:44,tags:["cores","colorido"],visualElements:["topper ilustrado","confete"]},{id:"dpaIllustrated",name:"DPA",category:"Personagens",palette:["#ef4444","#2563eb","#facc15"],frostingColor:"blue",decorations:["sprinkles"],topperType:"custom",topperMessage:"DPA",topperAsset:`${Qe}/topper_093_dpa.png`,price:48,tags:["dpa","detetives"],visualElements:["topper ilustrado","misterio"]},{id:"patatiPatataIllustrated",name:"Patati Patata",category:"Circo",palette:["#ef4444","#2563eb","#facc15"],frostingColor:"cream",decorations:["sprinkles"],topperType:"custom",topperMessage:"Patati Patata",topperAsset:`${Qe}/topper_094_patati_patata.png`,price:48,tags:["palhacos","circo"],visualElements:["topper ilustrado","colorido"]},{id:"gabyEstrellaIllustrated",name:"Gaby Estrella",category:"Musical",palette:["#f472b6","#facc15","#c4b5fd"],frostingColor:"pink",decorations:["sprinkles"],topperType:"custom",topperMessage:"Gaby",topperAsset:`${Qe}/topper_095_gaby_estrella.png`,price:48,tags:["gaby","musical"],visualElements:["topper ilustrado","estrelas"]},{id:"baptismIllustrated",name:"Batismo",category:"Religioso",palette:["#ffffff","#60a5fa","#fbbf24"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Batismo",topperAsset:`${Qe}/topper_batismo_fundo_branco.png`,price:52,tags:["batismo","religioso","celebracao"],visualElements:["topper ilustrado","cruz"]},{id:"confirmationIllustrated",name:"Crisma",category:"Religioso",palette:["#ffffff","#ef4444","#fbbf24"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Crisma",topperAsset:`${Qe}/topper_crisma_fundo_branco.png`,price:52,tags:["crisma","religioso","celebracao"],visualElements:["topper ilustrado","espirito santo"]},{id:"firstCommunionIllustrated",name:"Primeira Comunhao",category:"Religioso",palette:["#ffffff","#facc15","#93c5fd"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Comunhao",topperAsset:`${Qe}/topper_primeira_comunhao_fundo_branco.png`,price:52,tags:["primeira comunhao","comunhao","religioso"],visualElements:["topper ilustrado","calice"]},{id:"classicWeddingIllustrated",name:"Casamento Classico",category:"Casamento",palette:["#ffffff","#fbbf24","#f9a8d4"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Casamento",topperAsset:`${Qe}/topper_casamento_classico_fundo_branco.png`,price:58,tags:["casamento","classico","noivos"],visualElements:["topper ilustrado","aliancas"]},{id:"modernWeddingIllustrated",name:"Casamento Moderno",category:"Casamento",palette:["#ffffff","#111827","#d4af37"],frostingColor:"cream",decorations:["flowers"],topperType:"custom",topperMessage:"Casamento",topperAsset:`${Qe}/topper_casamento_moderno_fundo_branco.png`,price:58,tags:["casamento","moderno","noivos"],visualElements:["topper ilustrado","minimalista"]}],Uu=[GC[0],...HC],Hu=a=>Uu.find(e=>e.id===a)??Uu[0],cv=a=>{let e;const t=new Set,i=(h,p)=>{const _=typeof h=="function"?h(e):h;if(!Object.is(_,e)){const g=e;e=p??(typeof _!="object"||_===null)?_:Object.assign({},e,_),t.forEach(y=>y(e,g))}},s=()=>e,u={setState:i,getState:s,getInitialState:()=>d,subscribe:h=>(t.add(h),()=>t.delete(h))},d=e=a(i,s,u);return u},WC=(a=>a?cv(a):cv),XC=a=>a;function jC(a,e=XC){const t=gl.useSyncExternalStore(a.subscribe,gl.useCallback(()=>e(a.getState()),[a,e]),gl.useCallback(()=>e(a.getInitialState()),[a,e]));return gl.useDebugValue(t),t}const uv=a=>{const e=WC(a),t=i=>jC(e,i);return Object.assign(t,e),t},qC=(a=>a?uv(a):uv),YC=(a,e)=>Array.from({length:e},(t,i)=>a[i]??"ninho"),$C=(a,e)=>{const t=e===1?[20]:e===2?[25,15]:[30,20,12];return Array.from({length:e},(i,s)=>a[s]??t[s]??15)},KC=(a,e,t)=>Array.from({length:e},(i,s)=>a[s]??t),fv=(a,e)=>{const t=o=>{const c=o.replace("#","");return{r:Number.parseInt(c.slice(0,2),16),g:Number.parseInt(c.slice(2,4),16),b:Number.parseInt(c.slice(4,6),16)}},i=t(a),s=t(e);return Math.abs(i.r-s.r)+Math.abs(i.g-s.g)+Math.abs(i.b-s.b)},ZC=a=>[{color:"cream",hex:"#fff2dc"},{color:"pink",hex:"#f9a8d4"},{color:"blue",hex:"#93c5fd"},{color:"chocolate",hex:"#7c2d12"},{color:"lavender",hex:"#c4b5fd"}].reduce((t,i)=>fv(a,i.hex)<fv(a,t.hex)?i:t).color,JC=(a,e)=>Array.from({length:e},(t,i)=>ZC(a[i%a.length])),dv=a=>{var u;const e=((u=fm.find(d=>d.value===a.size))==null?void 0:u.basePrice)??0,t=a.tierCircumferences.reduce((d,h)=>{const p=$x.find(_=>_.valueNumber===h);return d+((p==null?void 0:p.price)??0)},0),i=a.fillings.reduce((d,h)=>{const p=Zx.find(_=>_.value===h);return d+((p==null?void 0:p.price)??0)},0),s=a.decorations.reduce((d,h)=>{const p=Jx.find(_=>_.value===h);return d+((p==null?void 0:p.price)??0)},0),o=a.topperType==="custom"?35:14,c=Hu(a.themeId).price;return e+t+i+s+o+c},Qx=qC((a,e)=>({size:"M",tiers:2,tierCircumferences:[25,15],flavor:"vanilla",fillings:["ninho","brigadeiro"],frostingColor:"pink",tierFrostingColors:["pink","cream"],decorations:["sprinkles"],themeId:"none",topperType:"simple",topperMessage:"Parabens",setSize:t=>a(i=>{const s=VC(t);return{size:t,tiers:s,fillings:YC(i.fillings,s),tierCircumferences:$C(i.tierCircumferences,s),tierFrostingColors:KC(i.tierFrostingColors,s,i.frostingColor)}}),setTierCircumference:(t,i)=>a(s=>({tierCircumferences:s.tierCircumferences.map((o,c)=>c===t?i:o)})),setFlavor:t=>a({flavor:t}),setFilling:(t,i)=>a(s=>({fillings:s.fillings.map((o,c)=>c===t?i:o)})),setFrostingColor:t=>a(i=>({frostingColor:t,tierFrostingColors:Array.from({length:i.tiers},()=>t)})),setTierFrostingColor:(t,i)=>a(s=>({tierFrostingColors:s.tierFrostingColors.map((o,c)=>c===t?i:o),frostingColor:i})),toggleDecoration:t=>a(i=>({decorations:i.decorations.includes(t)?i.decorations.filter(s=>s!==t):[...i.decorations,t]})),setTheme:t=>{const i=Hu(t),s=JC(i.palette,e().tiers);a({themeId:t,frostingColor:s[0]??i.frostingColor,tierFrostingColors:s,decorations:i.decorations,topperType:i.topperType,topperMessage:i.topperMessage})},setTopperType:t=>a(i=>({topperType:t,topperMessage:t==="simple"&&!i.topperMessage.trim()?"Parabens":i.topperMessage})),setTopperMessage:t=>a({topperMessage:t.slice(0,28)}),getTotalPrice:()=>dv(e()),getOrderJson:()=>{const t=e();return{size:t.size,tiers:t.tiers,tierCircumferences:t.tierCircumferences,flavor:t.flavor,fillings:t.fillings,frostingColor:t.frostingColor,tierFrostingColors:t.tierFrostingColors,decorations:t.decorations,themeId:t.themeId,topperType:t.topperType,topperMessage:t.topperMessage,totalPrice:dv(t)}}})),QC=[1.08,1,.94],e2=a=>.72+a/30*1.75,gh=a=>new pt(a),t2=a=>{const e=new pt(a),t={h:0,s:0,l:0};return e.getHSL(t),t.l<.12?(e.setHSL(t.h,t.s,Math.max(.025,t.l)),e):(e.setHSL(t.h,Math.min(1,t.s*1.35+.08),Math.min(.82,Math.max(.36,t.l*1.08))),e)},n2=a=>new xr({color:a,roughness:.72,metalness:0}),hv=a=>{a.traverse(e=>{e instanceof kt&&(e.geometry.dispose(),(Array.isArray(e.material)?e.material:[e.material]).forEach(i=>{var o;(o=i.map)==null||o.dispose(),i.dispose()}))})},i2=({radius:a,height:e,frostingColor:t,flavorColor:i})=>{const s=new Si,o=n2(t),c=new kt(new Br(a,a*1.02,e,96,1,!1),o);c.userData.kind="xrayOuter",c.castShadow=!0,c.receiveShadow=!0,s.add(c);const u=new kt(new Br(a*1.03,a*1.03,.18,96),o);u.userData.kind="xrayOuter",u.position.y=e/2+.05,u.castShadow=!0,u.receiveShadow=!0,s.add(u);const d=new xr({color:i,roughness:.9,metalness:0,transparent:!0,opacity:0}),h=new kt(new Br(a*.72,a*.73,e*.78,72,1,!1),d);h.userData.kind="xrayInner",h.visible=!1,h.position.set(0,-e*.03,0),h.castShadow=!1,h.receiveShadow=!0,s.add(h);const p=new xr({color:i.clone().lerp(new pt("#ffffff"),.42),roughness:.82,metalness:0,transparent:!0,opacity:0});return[-.18,.18].forEach(_=>{const g=new kt(new Br(a*.74,a*.74,.045,72,1,!1),p);g.userData.kind="xrayInner",g.visible=!1,g.position.y=_*e,s.add(g)}),s},r2=()=>{const a=new Si,e=new kt(new xo(.16,24,20),new lm({color:"#d91f45",roughness:.46,clearcoat:.35,clearcoatRoughness:.35}));e.scale.set(.86,1.15,.8),e.castShadow=!0,a.add(e);const t=new xr({color:"#2f8c4c",roughness:.68});for(let i=0;i<5;i+=1){const s=new kt(new om(.045,.13,6),t);s.position.y=.15,s.rotation.z=Math.PI*2*i/5,s.rotation.x=1.1,a.add(s)}return a},s2=()=>{const a=new Si,e=new xr({color:"#f0a3c3",roughness:.72});for(let t=0;t<6;t+=1){const i=new kt(new xo(.085,18,12),e);i.scale.set(.75,.25,1.35),i.position.set(Math.cos(Math.PI*2*t/6)*.1,0,Math.sin(Math.PI*2*t/6)*.1),i.rotation.y=Math.PI*2*t/6,i.castShadow=!0,a.add(i)}return a.add(new kt(new xo(.055,16,12),new xr({color:"#f4c542",roughness:.58}))),a},a2=(a,e)=>{const t=new Si,i=a.trim()||"Parabens",s=e?1.78:1.32,o=e?.62:.44,c=document.createElement("canvas");c.width=768,c.height=320;const u=c.getContext("2d");u&&(u.clearRect(0,0,c.width,c.height),u.fillStyle=e?"#fff4f8":"#fffaf0",u.strokeStyle=e?"#be3455":"#8a5b49",u.lineWidth=12,u.beginPath(),u.roundRect(28,38,c.width-56,c.height-76,36),u.fill(),u.stroke(),e&&(u.fillStyle="#f8b6c7",u.beginPath(),u.arc(98,92,22,0,Math.PI*2),u.arc(c.width-98,92,22,0,Math.PI*2),u.fill()),u.fillStyle="#3f2a21",u.font=i.length>18?"700 54px Georgia":"700 68px Georgia",u.textAlign="center",u.textBaseline="middle",u.fillText(i,c.width/2,c.height/2+6,c.width-120));const d=new Fx(c);d.colorSpace=zn;const h=new kt(new ha(s,o),new lm({map:d,roughness:.38,metalness:0,clearcoat:.16,side:Fi,transparent:!0}));h.position.y=.58,h.position.z=.02,h.castShadow=!0,t.add(h);const p=new xr({color:e?"#be3455":"#6b3f2d",roughness:.58});return[-s*.32,s*.32].forEach(_=>{const g=new kt(new Br(.018,.018,.72,12),p);g.position.set(_,.14,0),g.castShadow=!0,t.add(g)}),t},o2=a=>{if(a.topperAsset){const h=new BE().load(a.topperAsset);h.colorSpace=zn;const p=new Si,_=new kt(new ha(1.38,1.38),new Fl({map:h,transparent:!0,side:Fi,depthWrite:!1}));return _.position.set(0,1.1,.06),p.add(_),p}const[e,t,i]=a.palette,s=document.createElement("canvas");s.width=512,s.height=512;const o=s.getContext("2d");if(o){o.clearRect(0,0,s.width,s.height),o.fillStyle=t,o.globalAlpha=.16,o.beginPath(),o.arc(256,256,218,0,Math.PI*2),o.fill(),o.globalAlpha=1,o.fillStyle=i,o.beginPath(),o.moveTo(110,94),o.lineTo(128,132),o.lineTo(167,149),o.lineTo(128,166),o.lineTo(110,204),o.lineTo(93,166),o.lineTo(54,149),o.lineTo(93,132),o.closePath(),o.fill(),o.lineWidth=18,o.lineCap="round",o.lineJoin="round",o.strokeStyle="#3f2a21",o.fillStyle=e;const h=()=>{o.beginPath(),o.moveTo(96,356),o.lineTo(132,178),o.lineTo(220,270),o.lineTo(270,142),o.lineTo(330,270),o.lineTo(418,178),o.lineTo(452,356),o.closePath(),o.fill(),o.stroke(),o.fillStyle=i,[132,270,418].forEach((x,S)=>{o.beginPath(),o.arc(x,S===1?134:176,24,0,Math.PI*2),o.fill()})},p=()=>{o.beginPath(),o.roundRect(104,190,300,166,72),o.fill(),o.stroke(),o.beginPath(),o.moveTo(382,236),o.lineTo(472,260),o.lineTo(392,306),o.closePath(),o.fill(),o.stroke(),o.fillStyle="#3f2a21",o.beginPath(),o.arc(324,238,12,0,Math.PI*2),o.fill(),o.fillStyle=i,[176,238,300].forEach(x=>{o.beginPath(),o.moveTo(x,190),o.lineTo(x+28,122),o.lineTo(x+54,198),o.closePath(),o.fill(),o.stroke()})},_=()=>{o.fillStyle="#f8fafc",o.beginPath(),o.arc(256,256,152,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle="#3f2a21",o.beginPath(),o.moveTo(256,154),o.lineTo(322,202),o.lineTo(297,280),o.lineTo(215,280),o.lineTo(190,202),o.closePath(),o.fill()},g=()=>{o.beginPath(),o.moveTo(254,72),o.bezierCurveTo(350,166,342,286,286,386),o.bezierCurveTo(186,310,178,184,254,72),o.closePath(),o.fill(),o.stroke(),o.fillStyle=t,o.beginPath(),o.arc(256,190,36,0,Math.PI*2),o.fill(),o.stroke(),o.fillStyle=i,o.beginPath(),o.moveTo(212,360),o.lineTo(144,446),o.lineTo(238,398),o.closePath(),o.fill(),o.stroke(),o.beginPath(),o.moveTo(302,360),o.lineTo(370,446),o.lineTo(274,398),o.closePath(),o.fill(),o.stroke()},y=()=>{o.beginPath(),o.roundRect(96,184,320,150,68),o.fill(),o.stroke(),o.strokeStyle=t,o.lineWidth=20,o.beginPath(),o.moveTo(172,258),o.lineTo(246,258),o.moveTo(209,220),o.lineTo(209,296),o.stroke(),o.fillStyle=i,o.beginPath(),o.arc(328,240,18,0,Math.PI*2),o.arc(370,282,18,0,Math.PI*2),o.fill()},E=()=>{o.beginPath(),o.moveTo(248,260),o.bezierCurveTo(168,112,56,174,104,292),o.bezierCurveTo(146,396,230,358,248,260),o.closePath(),o.fill(),o.stroke(),o.beginPath(),o.moveTo(264,260),o.bezierCurveTo(344,112,456,174,408,292),o.bezierCurveTo(366,396,282,358,264,260),o.closePath(),o.fill(),o.stroke(),o.strokeStyle="#3f2a21",o.lineWidth=18,o.beginPath(),o.moveTo(256,206),o.lineTo(256,352),o.stroke()},M=()=>{o.beginPath(),o.moveTo(256,94),o.lineTo(302,196),o.lineTo(414,210),o.lineTo(330,284),o.lineTo(354,396),o.lineTo(256,338),o.lineTo(158,396),o.lineTo(182,284),o.lineTo(98,210),o.lineTo(210,196),o.closePath(),o.fill(),o.stroke()};a.id==="dinosaur"||a.category==="Aventura"?p():a.id==="princess"||a.category==="Encantado"?h():a.id==="soccer"||a.category==="Esporte"?_():a.id==="space"||a.id==="astronaut"||a.category==="Fantasia"?g():a.category==="Games"?y():a.category==="Natureza"||a.id==="butterfly"?E():M()}const c=new Fx(s);c.colorSpace=zn;const u=new Si,d=new kt(new ha(.98,.98),new Fl({map:c,transparent:!0,side:Fi}));return d.position.set(0,1.1,.04),u.add(d),u},l2=(a,e)=>{const t=new Si,i=a.map(s=>new pt(s));for(let s=0;s<6;s+=1){const o=Math.PI*2*s/6+.25,c=e*(.48+s%2*.12),u=new kt(new xo(.055+s%3*.012,18,12),new xr({color:i[s%i.length],roughness:.44}));u.position.set(Math.cos(o)*c,.075,Math.sin(o)*c),u.castShadow=!0,t.add(u)}return t},pv=a=>Array.isArray(a)?a:[a],_h=(a,e)=>{a&&a.traverse(t=>{t instanceof kt&&(t.userData.kind==="xrayOuter"&&pv(t.material).forEach(i=>{i.transparent=e,ra.to(i,{opacity:e?.22:1,duration:.28,ease:"power2.out",onUpdate:()=>{i.needsUpdate=!0},onComplete:()=>{i.transparent=e,i.needsUpdate=!0}})}),t.userData.kind==="xrayInner"&&(t.visible=!0,pv(t.material).forEach(i=>{i.transparent=!0,ra.to(i,{opacity:e?1:0,duration:.28,ease:"power2.out",onUpdate:()=>{i.needsUpdate=!0},onComplete:()=>{t.visible=e,i.needsUpdate=!0}})})))})};function c2(){const a=Wt.useRef(null),e=Wt.useRef(null),t=Wt.useRef(null),i=Wt.useRef(null),s=Wt.useRef(null),o=Wt.useRef(null),c=Wt.useRef(null),u=Wt.useRef(!1),{tiers:d,tierCircumferences:h,tierFrostingColors:p,flavor:_,fillings:g,frostingColor:y,decorations:E,themeId:M,topperType:x,topperMessage:S}=Qx(),w=Wt.useMemo(()=>{var R,C;return{flavorColor:gh(((R=Kx.find(L=>L.value===_))==null?void 0:R.tint)??16312248),frostingColor:gh(((C=Tp.find(L=>L.value===y))==null?void 0:C.tint)??16361684),theme:Hu(M)}},[_,y,M]);return Wt.useEffect(()=>{const R=a.current;if(!R)return;const C=new _E;C.fog=new nm("#fff4e8",9,18);const L=new Ui(32,1,.1,100);L.position.set(0,3.25,10.2),L.lookAt(0,1.12,0);const D=new zC({antialias:!0,alpha:!0});D.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),D.shadowMap.enabled=!0,D.shadowMap.type=hx,D.outputColorSpace=zn,D.toneMapping=jp,D.toneMappingExposure=1.08,D.domElement.className="h-full w-full",R.appendChild(D.domElement);const I=new zE("#fff6ee","#7a5143",1.25);C.add(I);const T=new O0("#fff3df",3.2);T.position.set(-4,6,5),T.castShadow=!0,T.shadow.mapSize.set(2048,2048),T.shadow.camera.near=.5,T.shadow.camera.far=20,T.shadow.camera.left=-6,T.shadow.camera.right=6,T.shadow.camera.top=6,T.shadow.camera.bottom=-6,C.add(T);const P=new O0("#f7c0ce",1.15);P.position.set(4,2.5,-4),C.add(P);const k=new kt(new Br(3.25,3.45,.22,128),new lm({color:"#f5eee6",roughness:.42,metalness:0,clearcoat:.22}));k.position.y=-1.28,k.receiveShadow=!0,C.add(k);const F=new kt(new am(4.2,96),new Fl({color:"#ffffff",transparent:!0,opacity:.28}));F.position.set(0,1.25,-2.15),C.add(F);const z=new Si;C.add(z),e.current=D,t.current=C,i.current=L,s.current=z;const $=()=>{const{width:K,height:X}=R.getBoundingClientRect();D.setSize(K,X,!1),L.aspect=K/Math.max(X,1),L.updateProjectionMatrix()};$();const Q=new ResizeObserver($);Q.observe(R),c.current=Q;const V=()=>{z.rotation.y+=.0032,D.render(C,L),o.current=window.requestAnimationFrame(V)};V();const J=()=>{u.current=!0,_h(s.current,!0)},j=()=>{u.current=!1,_h(s.current,!1)};return R.addEventListener("pointerenter",J),R.addEventListener("pointerleave",j),()=>{o.current&&window.cancelAnimationFrame(o.current),Q.disconnect(),ra.killTweensOf(z.position),ra.killTweensOf(z.rotation),R.removeEventListener("pointerenter",J),R.removeEventListener("pointerleave",j),hv(C),D.dispose(),R.replaceChildren(),e.current=null,t.current=null,i.current=null,s.current=null}},[]),Wt.useEffect(()=>{var k;const R=s.current;if(!R)return;R.children.forEach(F=>hv(F)),R.clear();const C=Array.from({length:d},(F,z)=>({radius:e2(h[z]??20),height:QC[z]??.76}));let L=-.98;for(let F=0;F<d;F+=1){const z=C[F],$=M!=="none"?t2(w.theme.palette[F%w.theme.palette.length]):gh(((k=Tp.find(V=>V.value===(p[F]??y)))==null?void 0:k.tint)??16361684),Q=i2({radius:z.radius,height:z.height,frostingColor:$,flavorColor:w.flavorColor.clone()});if(Q.position.y=L+z.height/2,Q.position.x=0,R.add(Q),F===d-1){const V=Q.position.y;Q.position.y=V+4,ra.to(Q.position,{y:V,duration:.95,ease:"elastic.out(1, 0.58)",delay:F*.04})}L+=z.height+.08}const D=C[d-1],I=-.98+C.reduce((F,z)=>F+z.height+.08,0)-.08+.18,T=new Si;if(T.name="decorations",T.position.y=I,R.add(T),E.includes("sprinkles")){const F=["#ef4444","#2563eb","#facc15","#22c55e","#f472b6"];for(let z=0;z<28;z+=1){const $=Math.random()*Math.PI*2,Q=Math.sqrt(Math.random())*D.radius*.78,V=new kt(new sm(.014,.085,4,8),new xr({color:F[z%F.length],roughness:.42}));V.position.set(Math.cos($)*Q,.05,Math.sin($)*Q),V.rotation.set(Math.random()*Math.PI,Math.random()*Math.PI,Math.random()*Math.PI),V.castShadow=!0,T.add(V)}}E.includes("topStrawberries")&&[-.42,.42].forEach((F,z)=>{const $=r2();$.position.set(F,.2,z%2===0?-.1:.15),$.rotation.y=z*.8,T.add($)}),E.includes("flowers")&&[[-.72,.14],[.72,-.12]].forEach(([F,z],$)=>{const Q=s2();Q.position.set(F,.16,z),Q.rotation.set(-.18,$*1.7,.18),Q.scale.setScalar($===2?.86:1),T.add(Q)}),M!=="none"&&T.add(l2(w.theme.palette,D.radius));const P=a2(S,x==="custom");M!=="none"&&P.add(o2(w.theme)),P.position.set(0,.16,-D.radius*.12),P.rotation.x=-.08,T.add(P),R.rotation.y=-.28,R.scale.setScalar(.78),ra.fromTo(R.scale,{x:.74,y:.74,z:.74},{x:.78,y:.78,z:.78,duration:.34,ease:"power2.out"}),_h(R,u.current)},[E,g,y,w.flavorColor,w.frostingColor,w.theme.palette,M,h,p,d,S,x]),G.jsx("section",{className:"flex min-h-[560px] items-center justify-center bg-[#fff7f0] p-4 lg:min-h-[840px] lg:p-8",children:G.jsxs("div",{className:"relative aspect-[4/5] w-full max-w-[720px] overflow-hidden rounded-[8px] border border-[#ead8c8] bg-[radial-gradient(circle_at_50%_12%,#ffffff_0%,#fff3e8_34%,#dcc2b5_100%)] shadow-soft",children:[G.jsx("div",{className:"pointer-events-none absolute left-6 top-6 z-10 rounded-full border border-white/50 bg-white/55 px-4 py-2 text-sm font-bold text-[#6f3f35] backdrop-blur-md",children:"visualizacao 3D"}),G.jsx("div",{className:"pointer-events-none absolute bottom-6 left-1/2 z-10 -translate-x-1/2 rounded-full border border-white/55 bg-white/65 px-4 py-2 text-xs font-bold text-[#6f3f35] backdrop-blur-md",children:"passe o mouse para ver a massa"}),G.jsx("div",{className:"pointer-events-none absolute inset-x-12 bottom-10 h-10 rounded-full bg-[#4b2f25]/20 blur-xl"}),G.jsx("div",{ref:a,className:"absolute inset-0","aria-label":"Visualizador 3D interativo do bolo personalizado"})]})})}const Zs=["Andares","Tema","Massa","Recheios","Decoracao","Topo"];function u2(){const[a,e]=Wt.useState(0),[t,i]=Wt.useState(""),[s,o]=Wt.useState(""),{size:c,tiers:u,tierCircumferences:d,flavor:h,fillings:p,frostingColor:_,tierFrostingColors:g,decorations:y,themeId:E,topperType:M,topperMessage:x,setSize:S,setTierCircumference:w,setFlavor:R,setFilling:C,setFrostingColor:L,setTierFrostingColor:D,toggleDecoration:I,setTheme:T,setTopperType:P,setTopperMessage:k,getTotalPrice:F,getOrderJson:z}=Qx(),$=F(),Q=Zs[a],V=Hu(E),J=Wt.useMemo(()=>t||"",[t]),j=Wt.useMemo(()=>{const X=s.trim().toLowerCase();return X?Uu.filter(ee=>[ee.name,ee.category,...ee.tags,...ee.visualElements].some(O=>O.toLowerCase().includes(X))):Uu},[s]),K=()=>{const X=JSON.stringify(z(),null,2);i(X),console.info("Pedido adicionado ao carrinho",JSON.parse(X))};return G.jsxs("aside",{className:"flex min-h-[760px] flex-col border-l border-[#ead8c8] bg-white",children:[G.jsxs("div",{className:"border-b border-[#ead8c8] px-5 py-5 sm:px-7",children:[G.jsx("p",{className:"text-sm font-semibold uppercase tracking-[0.18em] text-[#be3455]",children:"FB Confeitaria"}),G.jsx("h1",{className:"mt-2 text-2xl font-bold text-[#3f2a21]",children:"Monte seu bolo personalizado"})]}),G.jsx("div",{className:"flex gap-2 overflow-x-auto border-b border-[#ead8c8] px-5 py-4 sm:px-7",children:Zs.map((X,ee)=>G.jsxs("button",{type:"button",onClick:()=>e(ee),className:`flex min-w-[120px] items-center gap-2 rounded-[8px] border px-3 py-2 text-left text-sm font-semibold transition ${a===ee?"border-[#be3455] bg-[#fff1f5] text-[#8a2340]":"border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]"}`,children:[G.jsx("span",{className:"grid h-6 w-6 place-items-center rounded-full bg-current text-[11px] text-white",children:ee<a?G.jsx(YS,{size:14}):ee+1}),X]},X))}),G.jsxs("div",{className:"flex-1 overflow-y-auto px-5 py-6 sm:px-7",children:[G.jsxs("div",{className:"mb-5 flex items-center justify-between",children:[G.jsx("h2",{className:"text-xl font-bold text-[#3f2a21]",children:Q}),G.jsxs("span",{className:"rounded-[8px] bg-[#f8f1ea] px-3 py-1 text-sm font-semibold text-[#765448]",children:[a+1,"/",Zs.length]})]}),a===0&&G.jsxs("div",{className:"space-y-6",children:[G.jsxs("div",{children:[G.jsx("p",{className:"mb-3 text-sm font-bold text-[#5b4036]",children:"Quantidade de andares"}),G.jsx("div",{className:"grid gap-3",children:fm.map(X=>G.jsx(pu,{selected:c===X.value,label:X.label,description:`${X.description} - estrutura ${pl(X.basePrice)}`,onClick:()=>S(X.value)},X.value))})]}),G.jsxs("div",{className:"space-y-4",children:[G.jsx("p",{className:"text-sm font-bold text-[#5b4036]",children:"Circunferencia por andar"}),Array.from({length:u},(X,ee)=>G.jsxs("div",{children:[G.jsxs("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8b6d60]",children:["Andar ",ee+1]}),G.jsx("div",{className:"grid grid-cols-5 gap-2",children:$x.map(O=>G.jsx("button",{type:"button",onClick:()=>w(ee,O.valueNumber),className:`rounded-[8px] border px-2 py-3 text-center text-sm font-bold transition ${d[ee]===O.valueNumber?"border-[#be3455] bg-[#fff1f5] text-[#8a2340]":"border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]"}`,children:O.label},O.value))})]},ee))]})]}),a===1&&G.jsxs("div",{className:"space-y-4",children:[G.jsx("input",{type:"search",value:s,onChange:X=>o(X.target.value),placeholder:"Buscar tema: safari, gamer, princesa...",className:"h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"}),G.jsx("div",{className:"rounded-[8px] border border-[#ead8c8] bg-[#fffaf7] p-4",children:G.jsxs("div",{className:"flex gap-4",children:[V.topperAsset&&G.jsx("div",{className:"grid h-20 w-20 shrink-0 place-items-center rounded-[8px] bg-white p-2",children:G.jsx("img",{src:V.topperAsset,alt:`Topo ${V.name}`,className:"max-h-full max-w-full object-contain"})}),G.jsxs("div",{children:[G.jsx("p",{className:"text-sm font-bold text-[#3f2a21]",children:V.name}),G.jsxs("p",{className:"mt-1 text-xs font-semibold text-[#8b6d60]",children:[V.category," - ",V.visualElements.join(", ")]}),G.jsx("div",{className:"mt-3 flex gap-2",children:V.palette.map(X=>G.jsx("span",{className:"h-6 w-6 rounded-full border border-black/10",style:{backgroundColor:X}},X))})]})]})}),G.jsx("div",{className:"grid max-h-[520px] gap-3 overflow-y-auto pr-1 sm:grid-cols-2",children:j.map(X=>G.jsxs("button",{type:"button",onClick:()=>T(X.id),className:`rounded-[8px] border p-3 text-left transition ${E===X.id?"border-[#be3455] bg-[#fff1f5]":"border-[#ead8c8] bg-white hover:border-[#d8b8aa]"}`,children:[G.jsxs("div",{className:"flex items-start justify-between gap-3",children:[X.topperAsset&&G.jsx("span",{className:"grid h-14 w-14 shrink-0 place-items-center rounded-[8px] bg-[#fffaf7] p-1.5",children:G.jsx("img",{src:X.topperAsset,alt:"",className:"max-h-full max-w-full object-contain"})}),G.jsxs("span",{className:"min-w-0 flex-1",children:[G.jsx("span",{className:"block text-sm font-black text-[#3f2a21]",children:X.name}),G.jsx("span",{className:"mt-1 block text-xs font-semibold text-[#8b6d60]",children:X.category})]}),G.jsxs("span",{className:"text-xs font-bold text-[#be3455]",children:["+ ",pl(X.price)]})]}),G.jsx("div",{className:"mt-3 flex gap-1.5",children:X.palette.map(ee=>G.jsx("span",{className:"h-5 w-5 rounded-full border border-black/10",style:{backgroundColor:ee}},ee))})]},X.id))})]}),a===2&&G.jsx("div",{className:"grid gap-3",children:Kx.map(X=>G.jsx(pu,{selected:h===X.value,label:X.label,description:X.description,onClick:()=>R(X.value)},X.value))}),a===3&&G.jsx("div",{className:"space-y-5",children:Array.from({length:u},(X,ee)=>G.jsxs("div",{children:[G.jsxs("p",{className:"mb-2 text-sm font-bold text-[#5b4036]",children:["Andar ",ee+1]}),G.jsx("div",{className:"grid gap-2 sm:grid-cols-3",children:Zx.map(O=>G.jsxs("button",{type:"button",onClick:()=>C(ee,O.value),className:`rounded-[8px] border px-3 py-3 text-left text-sm transition ${p[ee]===O.value?"border-[#be3455] bg-[#fff1f5] text-[#8a2340]":"border-[#ead8c8] bg-white text-[#6f5a50] hover:border-[#d8b8aa]"}`,children:[G.jsx("span",{className:"block font-bold",children:O.label}),G.jsxs("span",{className:"mt-1 block text-xs opacity-75",children:["+ ",pl(O.price??0)]})]},O.value))})]},ee))}),a===4&&G.jsxs("div",{className:"space-y-7",children:[G.jsxs("div",{children:[G.jsx("p",{className:"mb-3 text-sm font-bold text-[#5b4036]",children:"Cor por andar"}),G.jsx("div",{className:"mb-4",children:G.jsx("button",{type:"button",onClick:()=>L(_),className:"rounded-[8px] border border-[#ead8c8] bg-white px-3 py-2 text-sm font-bold text-[#6f5a50] transition hover:border-[#d8b8aa]",children:"Aplicar cor atual em todos"})}),G.jsx("div",{className:"space-y-4",children:Array.from({length:u},(X,ee)=>G.jsxs("div",{children:[G.jsxs("p",{className:"mb-2 text-xs font-bold uppercase tracking-[0.14em] text-[#8b6d60]",children:["Andar ",ee+1]}),G.jsx("div",{className:"grid grid-cols-5 gap-3",children:Tp.map(O=>G.jsx("button",{type:"button",title:`${O.label} - andar ${ee+1}`,onClick:()=>D(ee,O.value),className:`grid aspect-square place-items-center rounded-[8px] border transition ${g[ee]===O.value?"border-[#be3455] ring-2 ring-[#f9a8d4]":"border-[#ead8c8]"}`,children:G.jsx("span",{className:"h-8 w-8 rounded-full border border-black/10",style:{backgroundColor:O.color}})},O.value))})]},ee))})]}),G.jsxs("div",{children:[G.jsx("p",{className:"mb-3 text-sm font-bold text-[#5b4036]",children:"Adicionais"}),G.jsx("div",{className:"grid gap-3",children:Jx.map(X=>G.jsxs("label",{className:`flex cursor-pointer items-center justify-between rounded-[8px] border px-4 py-3 transition ${y.includes(X.value)?"border-[#be3455] bg-[#fff1f5]":"border-[#ead8c8] bg-white hover:border-[#d8b8aa]"}`,children:[G.jsxs("span",{children:[G.jsx("span",{className:"block font-bold text-[#3f2a21]",children:X.label}),G.jsxs("span",{className:"text-sm text-[#775f54]",children:["+ ",pl(X.price??0)]})]}),G.jsx("input",{type:"checkbox",checked:y.includes(X.value),onChange:()=>I(X.value),className:"h-5 w-5 accent-[#be3455]"})]},X.value))})]})]}),a===5&&G.jsxs("div",{className:"space-y-6",children:[G.jsxs("div",{children:[G.jsx("p",{className:"mb-3 text-sm font-bold text-[#5b4036]",children:"Tipo do topo"}),G.jsxs("div",{className:"grid gap-3 sm:grid-cols-2",children:[G.jsx(pu,{selected:M==="simple",label:"Topo simples",description:"+ R$ 14,00",onClick:()=>P("simple")}),G.jsx(pu,{selected:M==="custom",label:"Topo personalizado",description:"+ R$ 35,00",onClick:()=>P("custom")})]})]}),G.jsxs("label",{className:"block",children:[G.jsx("span",{className:"mb-2 block text-sm font-bold text-[#5b4036]",children:"Mensagem do topo"}),G.jsx("input",{type:"text",value:x,onChange:X=>k(X.target.value),placeholder:M==="custom"?"Ex: Feliz 30, Ana!":"Ex: Parabens",className:"h-12 w-full rounded-[8px] border border-[#d8b8aa] bg-white px-4 font-semibold text-[#3f2a21] outline-none transition focus:border-[#be3455] focus:ring-2 focus:ring-[#f9a8d4]"}),G.jsxs("span",{className:"mt-2 block text-xs font-semibold text-[#8b6d60]",children:[x.length,"/28 caracteres"]})]})]}),J&&G.jsx("pre",{className:"mt-6 max-h-56 overflow-auto rounded-[8px] bg-[#2f211b] p-4 text-xs leading-relaxed text-[#fff7ed]",children:J})]}),G.jsxs("div",{className:"border-t border-[#ead8c8] bg-[#fffaf7] px-5 py-5 sm:px-7",children:[G.jsxs("div",{className:"mb-4 flex items-end justify-between gap-4",children:[G.jsx("span",{className:"text-sm font-semibold text-[#765448]",children:"Total atualizado"}),G.jsx("strong",{className:"text-2xl text-[#3f2a21]",children:pl($)})]}),G.jsxs("div",{className:"grid grid-cols-[48px_1fr_48px] gap-3",children:[G.jsx("button",{type:"button",title:"Etapa anterior",onClick:()=>e(X=>Math.max(0,X-1)),disabled:a===0,className:"grid h-12 place-items-center rounded-[8px] border border-[#d8b8aa] text-[#5b4036] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40",children:G.jsx($S,{size:20})}),a===Zs.length-1?G.jsxs("button",{type:"button",onClick:K,className:"flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#be3455] px-4 font-bold text-white transition hover:bg-[#a92847]",children:[G.jsx(tM,{size:19}),"Adicionar ao Carrinho"]}):G.jsx("button",{type:"button",onClick:()=>e(X=>Math.min(Zs.length-1,X+1)),className:"h-12 rounded-[8px] bg-[#3f2a21] px-4 font-bold text-white transition hover:bg-[#2d1d17]",children:"Continuar"}),G.jsx("button",{type:"button",title:"Proxima etapa",onClick:()=>e(X=>Math.min(Zs.length-1,X+1)),disabled:a===Zs.length-1,className:"grid h-12 place-items-center rounded-[8px] border border-[#d8b8aa] text-[#5b4036] transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40",children:G.jsx(KS,{size:20})})]})]})]})}function pu({selected:a,label:e,description:t,onClick:i}){return G.jsxs("button",{type:"button",onClick:i,className:`rounded-[8px] border px-4 py-4 text-left transition ${a?"border-[#be3455] bg-[#fff1f5] text-[#8a2340]":"border-[#ead8c8] bg-white text-[#5b4036] hover:border-[#d8b8aa]"}`,children:[G.jsx("span",{className:"block text-base font-bold",children:e}),t&&G.jsx("span",{className:"mt-1 block text-sm opacity-75",children:t})]})}const f2=[{title:"Chocolate intenso",image:"/assets/gallery-chocolate.png",tags:["Ganache","Brigadeiro","Frutas"]},{title:"Casamento floral",image:"/assets/gallery-wedding.png",tags:["2 andares","Flores","Perolas"]},{title:"Festa infantil premium",image:"/assets/gallery-kids.png",tags:["Pastel","Macarons","Sprinkles"]}],d2=[["900+","bolos entregues"],["4.9","avaliacao media"],["72h","producao planejada"]],Js=[{name:"Fernanda",role:"Confeiteira criativa",image:"/assets/chef-team-01.png",text:"Especialista em acabamento espatulado, flores de buttercream e bolos infantis cheios de personalidade.",signature:"Flores em buttercream"},{name:"Bianca",role:"Chef de recheios",image:"/assets/chef-team-02.png",text:"Cuida das massas, recheios e equilibrio de sabores para que cada bolo seja bonito e gostoso no corte.",signature:"Recheios cremosos"},{name:"Equipe FB",role:"Atelier sob encomenda",image:"/assets/chef-team-03.png",text:"Uma rotina de producao planejada, com briefing, testes de textura e montagem cuidadosa antes da entrega.",signature:"Montagem final"},{name:"Atendimento artesanal",role:"Do briefing ao topo",image:"/assets/chef-team-04.png",text:"Cada detalhe visual nasce da conversa com o cliente: tema, paleta, mensagem, altura e decoracao.",signature:"Tema e toppers"}],wp="Rua Joana Angelica, 123, Candeias - BA",ey=encodeURIComponent(wp),ml="https://maps.app.goo.gl/WYmQDimWpsPAeu968",h2=`https://www.google.com/maps?q=${ey}&output=embed`;function p2(){const[a,e]=Wt.useState(0),[t,i]=Wt.useState(ml),[s,o]=Wt.useState("rota pronta pelo Maps");Wt.useEffect(()=>{const d=window.setInterval(()=>{e(h=>(h+1)%Js.length)},5200);return()=>window.clearInterval(d)},[]);const c=Js[a],u=()=>{if(!navigator.geolocation){o("geolocalizacao indisponivel neste navegador");return}o("localizando voce..."),navigator.geolocation.getCurrentPosition(d=>{const h=`${d.coords.latitude},${d.coords.longitude}`;i(`https://www.google.com/maps/dir/?api=1&origin=${h}&destination=${ey}`),o("rota criada a partir da sua localizacao")},()=>{o("nao foi possivel acessar sua localizacao"),i(ml)},{enableHighAccuracy:!0,timeout:9e3})};return G.jsxs("main",{className:"min-h-screen bg-[#fffaf5] text-[#35241d]",children:[G.jsx("header",{className:"fixed inset-x-0 top-0 z-50 px-3 pt-3",children:G.jsxs("nav",{className:"mx-auto flex h-16 max-w-7xl items-center justify-between rounded-[8px] border border-white/20 bg-[#2c1b16]/82 px-4 text-white shadow-soft backdrop-blur-xl lg:px-5",children:[G.jsxs("a",{href:"#inicio",className:"group flex items-center gap-3 font-bold",children:[G.jsxs("span",{className:"relative grid h-11 w-11 place-items-center rounded-[8px] bg-[#f5b6c6] text-[#2c1b16] transition group-hover:rotate-[-3deg]",children:[G.jsx(qS,{size:22}),G.jsx("span",{className:"absolute -right-1 -top-1 h-3 w-3 rounded-full bg-[#8dd3c7]"})]}),G.jsxs("span",{className:"leading-tight",children:[G.jsx("span",{className:"block text-base",children:"FB Confeitaria"}),G.jsx("span",{className:"block text-[11px] font-bold uppercase tracking-[0.22em] text-[#f5b6c6]",children:"atelier de bolos"})]})]}),G.jsxs("div",{className:"hidden items-center gap-2 text-sm font-semibold text-white/80 md:flex",children:[G.jsx("a",{href:"#bolos",className:"rounded-[8px] px-3 py-2 hover:bg-white/10 hover:text-white",children:"Bolos"}),G.jsx("a",{href:"#sobre",className:"rounded-[8px] px-3 py-2 hover:bg-white/10 hover:text-white",children:"Confeiteiras"}),G.jsx("a",{href:"#configurador",className:"rounded-[8px] px-3 py-2 hover:bg-white/10 hover:text-white",children:"Monte o seu"}),G.jsx("a",{href:"#localizacao",className:"rounded-[8px] px-3 py-2 hover:bg-white/10 hover:text-white",children:"Localizacao"})]}),G.jsx("a",{href:"#configurador",className:"hidden rounded-[8px] bg-[#f5b6c6] px-4 py-2 text-sm font-bold text-[#2c1b16] transition hover:bg-[#ffd0dc] sm:inline-flex",children:"Criar meu bolo"})]})}),G.jsxs("section",{id:"inicio",className:"relative min-h-[92vh] overflow-hidden",children:[G.jsx("img",{src:"/assets/hero-cake.png",alt:"Bolo personalizado premium da FB Confeitaria",className:"absolute inset-0 h-full w-full scale-105 object-cover transition duration-[1400ms] ease-out hover:scale-100"}),G.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(90deg,rgba(35,20,15,0.84)_0%,rgba(35,20,15,0.58)_42%,rgba(35,20,15,0.08)_100%)]"}),G.jsx("div",{className:"absolute left-[8%] top-[24%] hidden h-24 w-24 rounded-full border border-white/25 bg-white/10 backdrop-blur-md lg:block"}),G.jsxs("div",{className:"absolute bottom-[18%] right-[10%] hidden rounded-[8px] border border-white/25 bg-white/13 p-4 text-white shadow-soft backdrop-blur-lg lg:block",children:[G.jsx("p",{className:"text-xs font-bold uppercase tracking-[0.18em] text-[#f5b6c6]",children:"feito sob medida"}),G.jsx("p",{className:"mt-1 text-2xl font-black",children:"tema + sabor + topo"})]}),G.jsx("div",{className:"relative z-10 mx-auto flex min-h-[92vh] max-w-7xl items-end px-5 pb-16 pt-28 lg:px-8",children:G.jsxs("div",{className:"max-w-2xl text-white",children:[G.jsxs("p",{className:"mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-2 text-sm font-bold backdrop-blur-md",children:[G.jsx(nM,{size:16}),"bolos autorais para momentos grandes"]}),G.jsx("h1",{className:"text-5xl font-black leading-[0.95] sm:text-6xl lg:text-7xl",children:"FB Confeitaria"}),G.jsx("p",{className:"mt-6 max-w-xl text-lg leading-8 text-white/86",children:"Criamos bolos personalizados com acabamento sofisticado, sabores memoraveis e uma experiencia visual pensada para cada celebracao."}),G.jsxs("div",{className:"mt-8 flex flex-col gap-3 sm:flex-row",children:[G.jsxs("a",{href:"#configurador",className:"inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#f5b6c6] px-6 font-bold text-[#2c1b16] transition hover:-translate-y-0.5 hover:bg-[#ffd0dc]",children:["Montar meu bolo",G.jsx(H_,{size:18})]}),G.jsx("a",{href:"#bolos",className:"inline-flex h-12 items-center justify-center rounded-[8px] border border-white/35 px-6 font-bold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/12",children:"Ver bolos feitos"})]})]})})]}),G.jsx("section",{className:"border-y border-[#ead8c8] bg-[#2c1b16] px-5 py-6 text-white lg:px-8",children:G.jsx("div",{className:"mx-auto grid max-w-7xl gap-4 sm:grid-cols-3",children:d2.map(([d,h])=>G.jsxs("div",{className:"flex items-center gap-4",children:[G.jsx("strong",{className:"text-3xl text-[#f5b6c6]",children:d}),G.jsx("span",{className:"text-sm font-semibold uppercase tracking-[0.16em] text-white/65",children:h})]},h))})}),G.jsx("section",{id:"bolos",className:"px-5 py-20 lg:px-8",children:G.jsxs("div",{className:"mx-auto max-w-7xl",children:[G.jsxs("div",{className:"mb-9 flex flex-col justify-between gap-5 md:flex-row md:items-end",children:[G.jsxs("div",{children:[G.jsx("p",{className:"text-sm font-bold uppercase tracking-[0.2em] text-[#be3455]",children:"Bolos ja feitos"}),G.jsx("h2",{className:"mt-3 max-w-3xl text-4xl font-black leading-tight text-[#35241d] lg:text-5xl",children:"Acabamentos que parecem fotografia de revista, mas chegam na sua mesa."})]}),G.jsx("p",{className:"max-w-sm text-[#6f5a50]",children:"Cada bolo nasce de uma combinacao entre briefing, sabor e desenho visual. O resultado e bonito antes do primeiro corte."})]}),G.jsx("div",{className:"grid gap-5 md:grid-cols-3",children:f2.map(d=>G.jsxs("article",{className:"group overflow-hidden rounded-[8px] bg-white shadow-soft transition duration-500 hover:-translate-y-1",children:[G.jsx("div",{className:"aspect-[4/5] overflow-hidden",children:G.jsx("img",{src:d.image,alt:d.title,className:"h-full w-full object-cover transition duration-700 group-hover:scale-105"})}),G.jsxs("div",{className:"p-5",children:[G.jsx("h3",{className:"text-xl font-black",children:d.title}),G.jsx("div",{className:"mt-4 flex flex-wrap gap-2",children:d.tags.map(h=>G.jsx("span",{className:"rounded-full bg-[#fff1f5] px-3 py-1 text-xs font-bold text-[#9b2945]",children:h},h))})]})]},d.title))})]})}),G.jsx("section",{id:"sobre",className:"bg-[#f3e5dd] px-5 py-20 lg:px-8",children:G.jsxs("div",{className:"mx-auto max-w-7xl",children:[G.jsxs("div",{className:"mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end",children:[G.jsxs("div",{children:[G.jsx("p",{className:"text-sm font-bold uppercase tracking-[0.2em] text-[#0f766e]",children:"As confeiteiras"}),G.jsx("h2",{className:"mt-3 max-w-4xl text-4xl font-black leading-tight lg:text-5xl",children:"Maos treinadas, olhar de vitrine e carinho de atelier."})]}),G.jsx("p",{className:"max-w-sm leading-7 text-[#6f5a50]",children:"O bolo passa por gente: quem recheia, quem alisa, quem monta, quem revisa o topo e quem entrega o detalhe final."})]}),G.jsxs("div",{className:"grid gap-6 lg:grid-cols-[1.15fr_0.85fr]",children:[G.jsxs("div",{className:"relative min-h-[620px] overflow-hidden rounded-[8px] bg-[#2c1b16] shadow-soft",children:[Js.map((d,h)=>G.jsx("img",{src:d.image,alt:`${d.name} - ${d.role}`,className:`absolute inset-0 h-full w-full object-cover transition duration-700 ${h===a?"scale-100 opacity-100":"scale-105 opacity-0"}`},d.image)),G.jsx("div",{className:"absolute inset-0 bg-[linear-gradient(0deg,rgba(44,27,22,0.78)_0%,rgba(44,27,22,0.2)_52%,rgba(44,27,22,0.04)_100%)]"}),G.jsxs("div",{className:"absolute inset-x-0 bottom-0 p-6 text-white sm:p-8",children:[G.jsx("p",{className:"text-sm font-bold uppercase tracking-[0.16em] text-[#f5b6c6]",children:c.role}),G.jsx("h3",{className:"mt-2 text-4xl font-black",children:c.name}),G.jsx("p",{className:"mt-3 max-w-2xl leading-7 text-white/84",children:c.text})]}),G.jsxs("div",{className:"absolute right-5 top-5 flex gap-2",children:[G.jsx("button",{type:"button",title:"Foto anterior",onClick:()=>e(d=>(d-1+Js.length)%Js.length),className:"grid h-10 w-10 place-items-center rounded-[8px] border border-white/35 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25",children:G.jsx(jS,{size:18})}),G.jsx("button",{type:"button",title:"Proxima foto",onClick:()=>e(d=>(d+1)%Js.length),className:"grid h-10 w-10 place-items-center rounded-[8px] border border-white/35 bg-white/15 text-white backdrop-blur-md transition hover:bg-white/25",children:G.jsx(H_,{size:18})})]})]}),G.jsx("div",{className:"grid gap-4",children:Js.map((d,h)=>G.jsxs("button",{type:"button",onClick:()=>e(h),className:`group grid grid-cols-[96px_1fr] gap-4 rounded-[8px] border p-3 text-left transition ${h===a?"border-[#be3455] bg-white shadow-soft":"border-[#ead8c8] bg-[#fffaf5] hover:border-[#d8b8aa]"}`,children:[G.jsx("img",{src:d.image,alt:"",className:"h-24 w-24 rounded-[8px] object-cover transition group-hover:scale-[1.03]"}),G.jsxs("span",{className:"self-center",children:[G.jsx("span",{className:"block text-lg font-black text-[#35241d]",children:d.name}),G.jsx("span",{className:"mt-1 block text-sm font-bold text-[#be3455]",children:d.signature}),G.jsx("span",{className:"mt-2 block text-sm leading-6 text-[#6f5a50]",children:d.role})]})]},d.name))})]})]})}),G.jsxs("section",{id:"configurador",className:"bg-[#fff7f0]",children:[G.jsxs("div",{className:"border-y border-[#ead8c8] px-5 py-12 text-center lg:px-8",children:[G.jsx("p",{className:"text-sm font-bold uppercase tracking-[0.2em] text-[#be3455]",children:"Experiencia interativa"}),G.jsx("h2",{className:"mx-auto mt-3 max-w-4xl text-4xl font-black leading-tight lg:text-5xl",children:"Monte uma ideia de bolo em tempo real e veja o preco estimado na hora."})]}),G.jsxs("div",{className:"lg:grid lg:grid-cols-[minmax(0,1.2fr)_minmax(420px,0.8fr)]",children:[G.jsx(c2,{}),G.jsx(u2,{})]})]}),G.jsx("section",{id:"localizacao",className:"px-5 py-20 lg:px-8",children:G.jsxs("div",{className:"mx-auto grid max-w-7xl overflow-hidden rounded-[8px] bg-[#2c1b16] text-white shadow-soft lg:grid-cols-[0.92fr_1.08fr]",children:[G.jsxs("div",{className:"p-8 lg:p-12",children:[G.jsx("p",{className:"text-sm font-bold uppercase tracking-[0.2em] text-[#f5b6c6]",children:"Endereco real no Maps"}),G.jsx("h2",{className:"mt-3 text-4xl font-black",children:"Venha buscar seu bolo no atelier."}),G.jsxs("div",{className:"mt-8 space-y-5 text-white/78",children:[G.jsxs("p",{className:"flex gap-3",children:[G.jsx(QS,{className:"mt-1 shrink-0 text-[#8dd3c7]",size:20})," ",wp]}),G.jsxs("p",{className:"flex gap-3",children:[G.jsx(ZS,{className:"mt-1 shrink-0 text-[#8dd3c7]",size:20})," Retiradas sob agendamento, com horario combinado no pedido"]}),G.jsxs("p",{className:"flex gap-3",children:[G.jsx(JS,{className:"mt-1 shrink-0 text-[#8dd3c7]",size:20})," @fbconfeitaria"]})]}),G.jsxs("div",{className:"mt-8 grid gap-3 sm:grid-cols-2",children:[G.jsxs("button",{type:"button",onClick:u,className:"inline-flex h-12 items-center justify-center gap-2 rounded-[8px] bg-[#f5b6c6] px-4 font-bold text-[#2c1b16] transition hover:bg-[#ffd0dc]",children:[G.jsx(eM,{size:18}),"Tracar rota"]}),G.jsx("a",{href:ml,target:"_blank",rel:"noreferrer",className:"inline-flex h-12 items-center justify-center rounded-[8px] border border-white/30 px-4 font-bold text-white transition hover:bg-white/10",children:"Abrir no Maps"})]}),t!==ml&&G.jsx("a",{href:t,target:"_blank",rel:"noreferrer",className:"mt-3 inline-flex h-11 items-center justify-center rounded-[8px] bg-white px-4 text-sm font-black text-[#2c1b16] transition hover:bg-[#fff4ed]",children:"Abrir rota calculada"}),G.jsx("p",{className:"mt-3 text-sm font-semibold text-white/58",children:s}),G.jsx("p",{className:"mt-6 max-w-md text-sm leading-7 text-white/62",children:"O mapa abaixo usa a visualizacao real do Google Maps. A sua localizacao so e usada para montar a rota quando voce autorizar."})]}),G.jsx("div",{className:"min-h-[420px] bg-[#f3e5dd] p-5",children:G.jsxs("div",{className:"relative h-full min-h-[380px] overflow-hidden rounded-[8px] bg-[#fffaf5] shadow-soft",children:[G.jsx("iframe",{title:"Mapa da FB Confeitaria",src:h2,className:"absolute inset-0 h-full w-full border-0",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),G.jsx("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#2c1b16]/78 via-[#2c1b16]/12 to-transparent p-5 pt-20",children:G.jsxs("div",{className:"pointer-events-auto rounded-[8px] border border-white/25 bg-white/92 p-4 text-[#35241d] shadow-soft backdrop-blur-md",children:[G.jsx("p",{className:"text-xs font-bold uppercase tracking-[0.18em] text-[#be3455]",children:"destino confirmado"}),G.jsx("p",{className:"mt-1 font-black",children:wp}),G.jsx("a",{href:ml,target:"_blank",rel:"noreferrer",className:"mt-3 inline-flex h-10 items-center justify-center rounded-[8px] bg-[#2c1b16] px-4 text-sm font-bold text-white transition hover:bg-[#442920]",children:"Ver local no Google Maps"})]})})]})})]})}),G.jsx("footer",{className:"border-t border-[#ead8c8] px-5 py-8 text-center text-sm font-semibold text-[#6f5a50] lg:px-8",children:"FB Confeitaria - bolos personalizados, doces finos e encomendas especiais."})]})}GS.createRoot(document.getElementById("root")).render(G.jsx(gl.StrictMode,{children:G.jsx(p2,{})}));
