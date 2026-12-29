(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))r(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&r(c)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var pf={exports:{}},Ka={},mf={exports:{}},Tt={};var Lm;function Dv(){if(Lm)return Tt;Lm=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),S=Symbol.iterator;function _(k){return k===null||typeof k!="object"?null:(k=S&&k[S]||k["@@iterator"],typeof k=="function"?k:null)}var M={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,C={};function x(k,te,Re){this.props=k,this.context=te,this.refs=C,this.updater=Re||M}x.prototype.isReactComponent={},x.prototype.setState=function(k,te){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,te,"setState")},x.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function y(){}y.prototype=x.prototype;function b(k,te,Re){this.props=k,this.context=te,this.refs=C,this.updater=Re||M}var I=b.prototype=new y;I.constructor=b,E(I,x.prototype),I.isPureReactComponent=!0;var P=Array.isArray,N=Object.prototype.hasOwnProperty,L={current:null},g={key:!0,ref:!0,__self:!0,__source:!0};function R(k,te,Re){var ee,pe={},ye=null,De=null;if(te!=null)for(ee in te.ref!==void 0&&(De=te.ref),te.key!==void 0&&(ye=""+te.key),te)N.call(te,ee)&&!g.hasOwnProperty(ee)&&(pe[ee]=te[ee]);var xe=arguments.length-2;if(xe===1)pe.children=Re;else if(1<xe){for(var ke=Array(xe),lt=0;lt<xe;lt++)ke[lt]=arguments[lt+2];pe.children=ke}if(k&&k.defaultProps)for(ee in xe=k.defaultProps,xe)pe[ee]===void 0&&(pe[ee]=xe[ee]);return{$$typeof:s,type:k,key:ye,ref:De,props:pe,_owner:L.current}}function G(k,te){return{$$typeof:s,type:k.type,key:te,ref:k.ref,props:k.props,_owner:k._owner}}function O(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function X(k){var te={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(Re){return te[Re]})}var F=/\/+/g;function H(k,te){return typeof k=="object"&&k!==null&&k.key!=null?X(""+k.key):te.toString(36)}function ne(k,te,Re,ee,pe){var ye=typeof k;(ye==="undefined"||ye==="boolean")&&(k=null);var De=!1;if(k===null)De=!0;else switch(ye){case"string":case"number":De=!0;break;case"object":switch(k.$$typeof){case s:case e:De=!0}}if(De)return De=k,pe=pe(De),k=ee===""?"."+H(De,0):ee,P(pe)?(Re="",k!=null&&(Re=k.replace(F,"$&/")+"/"),ne(pe,te,Re,"",function(lt){return lt})):pe!=null&&(O(pe)&&(pe=G(pe,Re+(!pe.key||De&&De.key===pe.key?"":(""+pe.key).replace(F,"$&/")+"/")+k)),te.push(pe)),1;if(De=0,ee=ee===""?".":ee+":",P(k))for(var xe=0;xe<k.length;xe++){ye=k[xe];var ke=ee+H(ye,xe);De+=ne(ye,te,Re,ke,pe)}else if(ke=_(k),typeof ke=="function")for(k=ke.call(k),xe=0;!(ye=k.next()).done;)ye=ye.value,ke=ee+H(ye,xe++),De+=ne(ye,te,Re,ke,pe);else if(ye==="object")throw te=String(k),Error("Objects are not valid as a React child (found: "+(te==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":te)+"). If you meant to render a collection of children, use an array instead.");return De}function re(k,te,Re){if(k==null)return k;var ee=[],pe=0;return ne(k,ee,"","",function(ye){return te.call(Re,ye,pe++)}),ee}function fe(k){if(k._status===-1){var te=k._result;te=te(),te.then(function(Re){(k._status===0||k._status===-1)&&(k._status=1,k._result=Re)},function(Re){(k._status===0||k._status===-1)&&(k._status=2,k._result=Re)}),k._status===-1&&(k._status=0,k._result=te)}if(k._status===1)return k._result.default;throw k._result}var K={current:null},$={transition:null},Z={ReactCurrentDispatcher:K,ReactCurrentBatchConfig:$,ReactCurrentOwner:L};function Q(){throw Error("act(...) is not supported in production builds of React.")}return Tt.Children={map:re,forEach:function(k,te,Re){re(k,function(){te.apply(this,arguments)},Re)},count:function(k){var te=0;return re(k,function(){te++}),te},toArray:function(k){return re(k,function(te){return te})||[]},only:function(k){if(!O(k))throw Error("React.Children.only expected to receive a single React element child.");return k}},Tt.Component=x,Tt.Fragment=t,Tt.Profiler=o,Tt.PureComponent=b,Tt.StrictMode=r,Tt.Suspense=h,Tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Z,Tt.act=Q,Tt.cloneElement=function(k,te,Re){if(k==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+k+".");var ee=E({},k.props),pe=k.key,ye=k.ref,De=k._owner;if(te!=null){if(te.ref!==void 0&&(ye=te.ref,De=L.current),te.key!==void 0&&(pe=""+te.key),k.type&&k.type.defaultProps)var xe=k.type.defaultProps;for(ke in te)N.call(te,ke)&&!g.hasOwnProperty(ke)&&(ee[ke]=te[ke]===void 0&&xe!==void 0?xe[ke]:te[ke])}var ke=arguments.length-2;if(ke===1)ee.children=Re;else if(1<ke){xe=Array(ke);for(var lt=0;lt<ke;lt++)xe[lt]=arguments[lt+2];ee.children=xe}return{$$typeof:s,type:k.type,key:pe,ref:ye,props:ee,_owner:De}},Tt.createContext=function(k){return k={$$typeof:c,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},k.Provider={$$typeof:l,_context:k},k.Consumer=k},Tt.createElement=R,Tt.createFactory=function(k){var te=R.bind(null,k);return te.type=k,te},Tt.createRef=function(){return{current:null}},Tt.forwardRef=function(k){return{$$typeof:d,render:k}},Tt.isValidElement=O,Tt.lazy=function(k){return{$$typeof:v,_payload:{_status:-1,_result:k},_init:fe}},Tt.memo=function(k,te){return{$$typeof:p,type:k,compare:te===void 0?null:te}},Tt.startTransition=function(k){var te=$.transition;$.transition={};try{k()}finally{$.transition=te}},Tt.unstable_act=Q,Tt.useCallback=function(k,te){return K.current.useCallback(k,te)},Tt.useContext=function(k){return K.current.useContext(k)},Tt.useDebugValue=function(){},Tt.useDeferredValue=function(k){return K.current.useDeferredValue(k)},Tt.useEffect=function(k,te){return K.current.useEffect(k,te)},Tt.useId=function(){return K.current.useId()},Tt.useImperativeHandle=function(k,te,Re){return K.current.useImperativeHandle(k,te,Re)},Tt.useInsertionEffect=function(k,te){return K.current.useInsertionEffect(k,te)},Tt.useLayoutEffect=function(k,te){return K.current.useLayoutEffect(k,te)},Tt.useMemo=function(k,te){return K.current.useMemo(k,te)},Tt.useReducer=function(k,te,Re){return K.current.useReducer(k,te,Re)},Tt.useRef=function(k){return K.current.useRef(k)},Tt.useState=function(k){return K.current.useState(k)},Tt.useSyncExternalStore=function(k,te,Re){return K.current.useSyncExternalStore(k,te,Re)},Tt.useTransition=function(){return K.current.useTransition()},Tt.version="18.3.1",Tt}var Dm;function zd(){return Dm||(Dm=1,mf.exports=Dv()),mf.exports}var Nm;function Nv(){if(Nm)return Ka;Nm=1;var s=zd(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,o=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(d,h,p){var v,S={},_=null,M=null;p!==void 0&&(_=""+p),h.key!==void 0&&(_=""+h.key),h.ref!==void 0&&(M=h.ref);for(v in h)r.call(h,v)&&!l.hasOwnProperty(v)&&(S[v]=h[v]);if(d&&d.defaultProps)for(v in h=d.defaultProps,h)S[v]===void 0&&(S[v]=h[v]);return{$$typeof:e,type:d,key:_,ref:M,props:S,_owner:o.current}}return Ka.Fragment=t,Ka.jsx=c,Ka.jsxs=c,Ka}var Im;function Iv(){return Im||(Im=1,pf.exports=Nv()),pf.exports}var Y=Iv(),en=zd(),Al={},gf={exports:{}},jn={},_f={exports:{}},vf={};var Um;function Uv(){return Um||(Um=1,(function(s){function e($,Z){var Q=$.length;$.push(Z);e:for(;0<Q;){var k=Q-1>>>1,te=$[k];if(0<o(te,Z))$[k]=Z,$[Q]=te,Q=k;else break e}}function t($){return $.length===0?null:$[0]}function r($){if($.length===0)return null;var Z=$[0],Q=$.pop();if(Q!==Z){$[0]=Q;e:for(var k=0,te=$.length,Re=te>>>1;k<Re;){var ee=2*(k+1)-1,pe=$[ee],ye=ee+1,De=$[ye];if(0>o(pe,Q))ye<te&&0>o(De,pe)?($[k]=De,$[ye]=Q,k=ye):($[k]=pe,$[ee]=Q,k=ee);else if(ye<te&&0>o(De,Q))$[k]=De,$[ye]=Q,k=ye;else break e}}return Z}function o($,Z){var Q=$.sortIndex-Z.sortIndex;return Q!==0?Q:$.id-Z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var c=Date,d=c.now();s.unstable_now=function(){return c.now()-d}}var h=[],p=[],v=1,S=null,_=3,M=!1,E=!1,C=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,b=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function I($){for(var Z=t(p);Z!==null;){if(Z.callback===null)r(p);else if(Z.startTime<=$)r(p),Z.sortIndex=Z.expirationTime,e(h,Z);else break;Z=t(p)}}function P($){if(C=!1,I($),!E)if(t(h)!==null)E=!0,fe(N);else{var Z=t(p);Z!==null&&K(P,Z.startTime-$)}}function N($,Z){E=!1,C&&(C=!1,y(R),R=-1),M=!0;var Q=_;try{for(I(Z),S=t(h);S!==null&&(!(S.expirationTime>Z)||$&&!X());){var k=S.callback;if(typeof k=="function"){S.callback=null,_=S.priorityLevel;var te=k(S.expirationTime<=Z);Z=s.unstable_now(),typeof te=="function"?S.callback=te:S===t(h)&&r(h),I(Z)}else r(h);S=t(h)}if(S!==null)var Re=!0;else{var ee=t(p);ee!==null&&K(P,ee.startTime-Z),Re=!1}return Re}finally{S=null,_=Q,M=!1}}var L=!1,g=null,R=-1,G=5,O=-1;function X(){return!(s.unstable_now()-O<G)}function F(){if(g!==null){var $=s.unstable_now();O=$;var Z=!0;try{Z=g(!0,$)}finally{Z?H():(L=!1,g=null)}}else L=!1}var H;if(typeof b=="function")H=function(){b(F)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,re=ne.port2;ne.port1.onmessage=F,H=function(){re.postMessage(null)}}else H=function(){x(F,0)};function fe($){g=$,L||(L=!0,H())}function K($,Z){R=x(function(){$(s.unstable_now())},Z)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function($){$.callback=null},s.unstable_continueExecution=function(){E||M||(E=!0,fe(N))},s.unstable_forceFrameRate=function($){0>$||125<$?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<$?Math.floor(1e3/$):5},s.unstable_getCurrentPriorityLevel=function(){return _},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function($){switch(_){case 1:case 2:case 3:var Z=3;break;default:Z=_}var Q=_;_=Z;try{return $()}finally{_=Q}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function($,Z){switch($){case 1:case 2:case 3:case 4:case 5:break;default:$=3}var Q=_;_=$;try{return Z()}finally{_=Q}},s.unstable_scheduleCallback=function($,Z,Q){var k=s.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?k+Q:k):Q=k,$){case 1:var te=-1;break;case 2:te=250;break;case 5:te=1073741823;break;case 4:te=1e4;break;default:te=5e3}return te=Q+te,$={id:v++,callback:Z,priorityLevel:$,startTime:Q,expirationTime:te,sortIndex:-1},Q>k?($.sortIndex=Q,e(p,$),t(h)===null&&$===t(p)&&(C?(y(R),R=-1):C=!0,K(P,Q-k))):($.sortIndex=te,e(h,$),E||M||(E=!0,fe(N))),$},s.unstable_shouldYield=X,s.unstable_wrapCallback=function($){var Z=_;return function(){var Q=_;_=Z;try{return $.apply(this,arguments)}finally{_=Q}}}})(vf)),vf}var Fm;function Fv(){return Fm||(Fm=1,_f.exports=Uv()),_f.exports}var Om;function Ov(){if(Om)return jn;Om=1;var s=zd(),e=Fv();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,o={};function l(n,i){c(n,i),c(n+"Capture",i)}function c(n,i){for(o[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,v={},S={};function _(n){return h.call(S,n)?!0:h.call(v,n)?!1:p.test(n)?S[n]=!0:(v[n]=!0,!1)}function M(n,i,a,u){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return u?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,u){if(i===null||typeof i>"u"||M(n,i,a,u))return!0;if(u)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function C(n,i,a,u,f,m,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=u,this.attributeNamespace=f,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=m,this.removeEmptyString=T}var x={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){x[n]=new C(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];x[i]=new C(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){x[n]=new C(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){x[n]=new C(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){x[n]=new C(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){x[n]=new C(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){x[n]=new C(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){x[n]=new C(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){x[n]=new C(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function b(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,b);x[i]=new C(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,b);x[i]=new C(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,b);x[i]=new C(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){x[n]=new C(n,1,!1,n.toLowerCase(),null,!1,!1)}),x.xlinkHref=new C("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){x[n]=new C(n,1,!1,n.toLowerCase(),null,!0,!0)});function I(n,i,a,u){var f=x.hasOwnProperty(i)?x[i]:null;(f!==null?f.type!==0:u||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,f,u)&&(a=null),u||f===null?_(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):f.mustUseProperty?n[f.propertyName]=a===null?f.type===3?!1:"":a:(i=f.attributeName,u=f.attributeNamespace,a===null?n.removeAttribute(i):(f=f.type,a=f===3||f===4&&a===!0?"":""+a,u?n.setAttributeNS(u,i,a):n.setAttribute(i,a))))}var P=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,N=Symbol.for("react.element"),L=Symbol.for("react.portal"),g=Symbol.for("react.fragment"),R=Symbol.for("react.strict_mode"),G=Symbol.for("react.profiler"),O=Symbol.for("react.provider"),X=Symbol.for("react.context"),F=Symbol.for("react.forward_ref"),H=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),re=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),K=Symbol.for("react.offscreen"),$=Symbol.iterator;function Z(n){return n===null||typeof n!="object"?null:(n=$&&n[$]||n["@@iterator"],typeof n=="function"?n:null)}var Q=Object.assign,k;function te(n){if(k===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);k=i&&i[1]||""}return`
`+k+n}var Re=!1;function ee(n,i){if(!n||Re)return"";Re=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ce){var u=ce}Reflect.construct(n,[],i)}else{try{i.call()}catch(ce){u=ce}n.call(i.prototype)}else{try{throw Error()}catch(ce){u=ce}n()}}catch(ce){if(ce&&u&&typeof ce.stack=="string"){for(var f=ce.stack.split(`
`),m=u.stack.split(`
`),T=f.length-1,B=m.length-1;1<=T&&0<=B&&f[T]!==m[B];)B--;for(;1<=T&&0<=B;T--,B--)if(f[T]!==m[B]){if(T!==1||B!==1)do if(T--,B--,0>B||f[T]!==m[B]){var W=`
`+f[T].replace(" at new "," at ");return n.displayName&&W.includes("<anonymous>")&&(W=W.replace("<anonymous>",n.displayName)),W}while(1<=T&&0<=B);break}}}finally{Re=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?te(n):""}function pe(n){switch(n.tag){case 5:return te(n.type);case 16:return te("Lazy");case 13:return te("Suspense");case 19:return te("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function ye(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case g:return"Fragment";case L:return"Portal";case G:return"Profiler";case R:return"StrictMode";case H:return"Suspense";case ne:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case X:return(n.displayName||"Context")+".Consumer";case O:return(n._context.displayName||"Context")+".Provider";case F:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case re:return i=n.displayName||null,i!==null?i:ye(n.type)||"Memo";case fe:i=n._payload,n=n._init;try{return ye(n(i))}catch{}}return null}function De(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ye(i);case 8:return i===R?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function xe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ke(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function lt(n){var i=ke(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),u=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var f=a.get,m=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return f.call(this)},set:function(T){u=""+T,m.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return u},setValue:function(T){u=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Fe(n){n._valueTracker||(n._valueTracker=lt(n))}function et(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),u="";return n&&(u=ke(n)?n.checked?"true":"false":n.value),n=u,n!==a?(i.setValue(n),!0):!1}function yt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function st(n,i){var a=i.checked;return Q({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function $t(n,i){var a=i.defaultValue==null?"":i.defaultValue,u=i.checked!=null?i.checked:i.defaultChecked;a=xe(i.value!=null?i.value:a),n._wrapperState={initialChecked:u,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function It(n,i){i=i.checked,i!=null&&I(n,"checked",i,!1)}function un(n,i){It(n,i);var a=xe(i.value),u=i.type;if(a!=null)u==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Mn(n,i.type,a):i.hasOwnProperty("defaultValue")&&Mn(n,i.type,xe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Ut(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var u=i.type;if(!(u!=="submit"&&u!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function Mn(n,i,a){(i!=="number"||yt(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var Ft=Array.isArray;function Vt(n,i,a,u){if(n=n.options,i){i={};for(var f=0;f<a.length;f++)i["$"+a[f]]=!0;for(a=0;a<n.length;a++)f=i.hasOwnProperty("$"+n[a].value),n[a].selected!==f&&(n[a].selected=f),f&&u&&(n[a].defaultSelected=!0)}else{for(a=""+xe(a),i=null,f=0;f<n.length;f++){if(n[f].value===a){n[f].selected=!0,u&&(n[f].defaultSelected=!0);return}i!==null||n[f].disabled||(i=n[f])}i!==null&&(i.selected=!0)}}function vn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return Q({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function He(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(Ft(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:xe(a)}}function z(n,i){var a=xe(i.value),u=xe(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),u!=null&&(n.defaultValue=""+u)}function ht(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function rt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ct(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?rt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var _e,xt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,u,f){MSApp.execUnsafeLocalFunction(function(){return n(i,a,u,f)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(_e=_e||document.createElement("div"),_e.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=_e.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function Ye(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var Ve={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},D=["Webkit","ms","Moz","O"];Object.keys(Ve).forEach(function(n){D.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),Ve[i]=Ve[n]})});function w(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||Ve.hasOwnProperty(n)&&Ve[n]?(""+i).trim():i+"px"}function J(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var u=a.indexOf("--")===0,f=w(a,i[a],u);a==="float"&&(a="cssFloat"),u?n.setProperty(a,f):n[a]=f}}var ve=Q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function me(n,i){if(i){if(ve[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function be(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ne=null;function de(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var he=null,Pe=null,Se=null;function U(n){if(n=Ua(n)){if(typeof he!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Ho(i),he(n.stateNode,n.type,i))}}function oe(n){Pe?Se?Se.push(n):Se=[n]:Pe=n}function ge(){if(Pe){var n=Pe,i=Se;if(Se=Pe=null,U(n),i)for(n=0;n<i.length;n++)U(i[n])}}function Me(n,i){return n(i)}function Ce(){}var Oe=!1;function at(n,i,a){if(Oe)return n(i,a);Oe=!0;try{return Me(n,i,a)}finally{Oe=!1,(Pe!==null||Se!==null)&&(Ce(),ge())}}function Ee(n,i){var a=n.stateNode;if(a===null)return null;var u=Ho(a);if(u===null)return null;a=u[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var ot=!1;if(d)try{var Xe={};Object.defineProperty(Xe,"passive",{get:function(){ot=!0}}),window.addEventListener("test",Xe,Xe),window.removeEventListener("test",Xe,Xe)}catch{ot=!1}function Be(n,i,a,u,f,m,T,B,W){var ce=Array.prototype.slice.call(arguments,3);try{i.apply(a,ce)}catch(Te){this.onError(Te)}}var gt=!1,Wt=null,Rn=!1,gs=null,ma={onError:function(n){gt=!0,Wt=n}};function Ou(n,i,a,u,f,m,T,B,W){gt=!1,Wt=null,Be.apply(ma,arguments)}function Mo(n,i,a,u,f,m,T,B,W){if(Ou.apply(this,arguments),gt){if(gt){var ce=Wt;gt=!1,Wt=null}else throw Error(t(198));Rn||(Rn=!0,gs=ce)}}function Pi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Li(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function _s(n){if(Pi(n)!==n)throw Error(t(188))}function Eo(n){var i=n.alternate;if(!i){if(i=Pi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,u=i;;){var f=a.return;if(f===null)break;var m=f.alternate;if(m===null){if(u=f.return,u!==null){a=u;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===a)return _s(f),n;if(m===u)return _s(f),i;m=m.sibling}throw Error(t(188))}if(a.return!==u.return)a=f,u=m;else{for(var T=!1,B=f.child;B;){if(B===a){T=!0,a=f,u=m;break}if(B===u){T=!0,u=f,a=m;break}B=B.sibling}if(!T){for(B=m.child;B;){if(B===a){T=!0,a=m,u=f;break}if(B===u){T=!0,u=m,a=f;break}B=B.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==u)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function ga(n){return n=Eo(n),n!==null?Xr(n):null}function Xr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Xr(n);if(i!==null)return i;n=n.sibling}return null}var _a=e.unstable_scheduleCallback,va=e.unstable_cancelCallback,Yr=e.unstable_shouldYield,ku=e.unstable_requestPaint,Kt=e.unstable_now,wo=e.unstable_getCurrentPriorityLevel,xa=e.unstable_ImmediatePriority,To=e.unstable_UserBlockingPriority,vs=e.unstable_NormalPriority,Ao=e.unstable_LowPriority,A=e.unstable_IdlePriority,V=null,le=null;function se(n){if(le&&typeof le.onCommitFiberRoot=="function")try{le.onCommitFiberRoot(V,n,void 0,(n.current.flags&128)===128)}catch{}}var ie=Math.clz32?Math.clz32:Ue,Ie=Math.log,je=Math.LN2;function Ue(n){return n>>>=0,n===0?32:31-(Ie(n)/je|0)|0}var ze=64,it=4194304;function ut(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function St(n,i){var a=n.pendingLanes;if(a===0)return 0;var u=0,f=n.suspendedLanes,m=n.pingedLanes,T=a&268435455;if(T!==0){var B=T&~f;B!==0?u=ut(B):(m&=T,m!==0&&(u=ut(m)))}else T=a&~f,T!==0?u=ut(T):m!==0&&(u=ut(m));if(u===0)return 0;if(i!==0&&i!==u&&(i&f)===0&&(f=u&-u,m=i&-i,f>=m||f===16&&(m&4194240)!==0))return i;if((u&4)!==0&&(u|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=u;0<i;)a=31-ie(i),f=1<<a,u|=n[a],i&=~f;return u}function Je(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Mt(n,i){for(var a=n.suspendedLanes,u=n.pingedLanes,f=n.expirationTimes,m=n.pendingLanes;0<m;){var T=31-ie(m),B=1<<T,W=f[T];W===-1?((B&a)===0||(B&u)!==0)&&(f[T]=Je(B,i)):W<=i&&(n.expiredLanes|=B),m&=~B}}function Ht(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Ot(){var n=ze;return ze<<=1,(ze&4194240)===0&&(ze=64),n}function Dt(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function tn(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ie(i),n[i]=a}function $e(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<a;){var f=31-ie(a),m=1<<f;i[f]=0,u[f]=-1,n[f]=-1,a&=~m}}function cn(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var u=31-ie(a),f=1<<u;f&i|n[u]&i&&(n[u]|=i),a&=~f}}var tt=0;function Di(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var fn,_r,gi,Ni,At,nn=!1,bn=[],bt=null,zt=null,dn=null,vr=new Map,ya=new Map,xr=[],e_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function ph(n,i){switch(n){case"focusin":case"focusout":bt=null;break;case"dragenter":case"dragleave":zt=null;break;case"mouseover":case"mouseout":dn=null;break;case"pointerover":case"pointerout":vr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ya.delete(i.pointerId)}}function Sa(n,i,a,u,f,m){return n===null||n.nativeEvent!==m?(n={blockedOn:i,domEventName:a,eventSystemFlags:u,nativeEvent:m,targetContainers:[f]},i!==null&&(i=Ua(i),i!==null&&_r(i)),n):(n.eventSystemFlags|=u,i=n.targetContainers,f!==null&&i.indexOf(f)===-1&&i.push(f),n)}function t_(n,i,a,u,f){switch(i){case"focusin":return bt=Sa(bt,n,i,a,u,f),!0;case"dragenter":return zt=Sa(zt,n,i,a,u,f),!0;case"mouseover":return dn=Sa(dn,n,i,a,u,f),!0;case"pointerover":var m=f.pointerId;return vr.set(m,Sa(vr.get(m)||null,n,i,a,u,f)),!0;case"gotpointercapture":return m=f.pointerId,ya.set(m,Sa(ya.get(m)||null,n,i,a,u,f)),!0}return!1}function mh(n){var i=qr(n.target);if(i!==null){var a=Pi(i);if(a!==null){if(i=a.tag,i===13){if(i=Li(a),i!==null){n.blockedOn=i,At(n.priority,function(){gi(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Ro(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=zu(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var u=new a.constructor(a.type,a);Ne=u,a.target.dispatchEvent(u),Ne=null}else return i=Ua(a),i!==null&&_r(i),n.blockedOn=a,!1;i.shift()}return!0}function gh(n,i,a){Ro(n)&&a.delete(i)}function n_(){nn=!1,bt!==null&&Ro(bt)&&(bt=null),zt!==null&&Ro(zt)&&(zt=null),dn!==null&&Ro(dn)&&(dn=null),vr.forEach(gh),ya.forEach(gh)}function Ma(n,i){n.blockedOn===i&&(n.blockedOn=null,nn||(nn=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,n_)))}function Ea(n){function i(f){return Ma(f,n)}if(0<bn.length){Ma(bn[0],n);for(var a=1;a<bn.length;a++){var u=bn[a];u.blockedOn===n&&(u.blockedOn=null)}}for(bt!==null&&Ma(bt,n),zt!==null&&Ma(zt,n),dn!==null&&Ma(dn,n),vr.forEach(i),ya.forEach(i),a=0;a<xr.length;a++)u=xr[a],u.blockedOn===n&&(u.blockedOn=null);for(;0<xr.length&&(a=xr[0],a.blockedOn===null);)mh(a),a.blockedOn===null&&xr.shift()}var xs=P.ReactCurrentBatchConfig,bo=!0;function i_(n,i,a,u){var f=tt,m=xs.transition;xs.transition=null;try{tt=1,Bu(n,i,a,u)}finally{tt=f,xs.transition=m}}function r_(n,i,a,u){var f=tt,m=xs.transition;xs.transition=null;try{tt=4,Bu(n,i,a,u)}finally{tt=f,xs.transition=m}}function Bu(n,i,a,u){if(bo){var f=zu(n,i,a,u);if(f===null)ic(n,i,u,Co,a),ph(n,u);else if(t_(f,n,i,a,u))u.stopPropagation();else if(ph(n,u),i&4&&-1<e_.indexOf(n)){for(;f!==null;){var m=Ua(f);if(m!==null&&fn(m),m=zu(n,i,a,u),m===null&&ic(n,i,u,Co,a),m===f)break;f=m}f!==null&&u.stopPropagation()}else ic(n,i,u,null,a)}}var Co=null;function zu(n,i,a,u){if(Co=null,n=de(u),n=qr(n),n!==null)if(i=Pi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Li(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Co=n,null}function _h(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(wo()){case xa:return 1;case To:return 4;case vs:case Ao:return 16;case A:return 536870912;default:return 16}default:return 16}}var yr=null,Hu=null,Po=null;function vh(){if(Po)return Po;var n,i=Hu,a=i.length,u,f="value"in yr?yr.value:yr.textContent,m=f.length;for(n=0;n<a&&i[n]===f[n];n++);var T=a-n;for(u=1;u<=T&&i[a-u]===f[m-u];u++);return Po=f.slice(n,1<u?1-u:void 0)}function Lo(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function Do(){return!0}function xh(){return!1}function Jn(n){function i(a,u,f,m,T){this._reactName=a,this._targetInst=f,this.type=u,this.nativeEvent=m,this.target=T,this.currentTarget=null;for(var B in n)n.hasOwnProperty(B)&&(a=n[B],this[B]=a?a(m):m[B]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Do:xh,this.isPropagationStopped=xh,this}return Q(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Do)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Do)},persist:function(){},isPersistent:Do}),i}var ys={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Gu=Jn(ys),wa=Q({},ys,{view:0,detail:0}),s_=Jn(wa),Vu,Wu,Ta,No=Q({},wa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Yu,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ta&&(Ta&&n.type==="mousemove"?(Vu=n.screenX-Ta.screenX,Wu=n.screenY-Ta.screenY):Wu=Vu=0,Ta=n),Vu)},movementY:function(n){return"movementY"in n?n.movementY:Wu}}),yh=Jn(No),a_=Q({},No,{dataTransfer:0}),o_=Jn(a_),l_=Q({},wa,{relatedTarget:0}),Xu=Jn(l_),u_=Q({},ys,{animationName:0,elapsedTime:0,pseudoElement:0}),c_=Jn(u_),f_=Q({},ys,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),d_=Jn(f_),h_=Q({},ys,{data:0}),Sh=Jn(h_),p_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},m_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},g_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function __(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=g_[n])?!!i[n]:!1}function Yu(){return __}var v_=Q({},wa,{key:function(n){if(n.key){var i=p_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Lo(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?m_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Yu,charCode:function(n){return n.type==="keypress"?Lo(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Lo(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),x_=Jn(v_),y_=Q({},No,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mh=Jn(y_),S_=Q({},wa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Yu}),M_=Jn(S_),E_=Q({},ys,{propertyName:0,elapsedTime:0,pseudoElement:0}),w_=Jn(E_),T_=Q({},No,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),A_=Jn(T_),R_=[9,13,27,32],qu=d&&"CompositionEvent"in window,Aa=null;d&&"documentMode"in document&&(Aa=document.documentMode);var b_=d&&"TextEvent"in window&&!Aa,Eh=d&&(!qu||Aa&&8<Aa&&11>=Aa),wh=" ",Th=!1;function Ah(n,i){switch(n){case"keyup":return R_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Ss=!1;function C_(n,i){switch(n){case"compositionend":return Rh(i);case"keypress":return i.which!==32?null:(Th=!0,wh);case"textInput":return n=i.data,n===wh&&Th?null:n;default:return null}}function P_(n,i){if(Ss)return n==="compositionend"||!qu&&Ah(n,i)?(n=vh(),Po=Hu=yr=null,Ss=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return Eh&&i.locale!=="ko"?null:i.data;default:return null}}var L_={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!L_[n.type]:i==="textarea"}function Ch(n,i,a,u){oe(u),i=ko(i,"onChange"),0<i.length&&(a=new Gu("onChange","change",null,a,u),n.push({event:a,listeners:i}))}var Ra=null,ba=null;function D_(n){qh(n,0)}function Io(n){var i=As(n);if(et(i))return n}function N_(n,i){if(n==="change")return i}var Ph=!1;if(d){var ju;if(d){var $u="oninput"in document;if(!$u){var Lh=document.createElement("div");Lh.setAttribute("oninput","return;"),$u=typeof Lh.oninput=="function"}ju=$u}else ju=!1;Ph=ju&&(!document.documentMode||9<document.documentMode)}function Dh(){Ra&&(Ra.detachEvent("onpropertychange",Nh),ba=Ra=null)}function Nh(n){if(n.propertyName==="value"&&Io(ba)){var i=[];Ch(i,ba,n,de(n)),at(D_,i)}}function I_(n,i,a){n==="focusin"?(Dh(),Ra=i,ba=a,Ra.attachEvent("onpropertychange",Nh)):n==="focusout"&&Dh()}function U_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Io(ba)}function F_(n,i){if(n==="click")return Io(i)}function O_(n,i){if(n==="input"||n==="change")return Io(i)}function k_(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var _i=typeof Object.is=="function"?Object.is:k_;function Ca(n,i){if(_i(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),u=Object.keys(i);if(a.length!==u.length)return!1;for(u=0;u<a.length;u++){var f=a[u];if(!h.call(i,f)||!_i(n[f],i[f]))return!1}return!0}function Ih(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Uh(n,i){var a=Ih(n);n=0;for(var u;a;){if(a.nodeType===3){if(u=n+a.textContent.length,n<=i&&u>=i)return{node:a,offset:i-n};n=u}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Ih(a)}}function Fh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Fh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Oh(){for(var n=window,i=yt();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=yt(n.document)}return i}function Ku(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function B_(n){var i=Oh(),a=n.focusedElem,u=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Fh(a.ownerDocument.documentElement,a)){if(u!==null&&Ku(a)){if(i=u.start,n=u.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var f=a.textContent.length,m=Math.min(u.start,f);u=u.end===void 0?m:Math.min(u.end,f),!n.extend&&m>u&&(f=u,u=m,m=f),f=Uh(a,m);var T=Uh(a,u);f&&T&&(n.rangeCount!==1||n.anchorNode!==f.node||n.anchorOffset!==f.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(f.node,f.offset),n.removeAllRanges(),m>u?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var z_=d&&"documentMode"in document&&11>=document.documentMode,Ms=null,Zu=null,Pa=null,Ju=!1;function kh(n,i,a){var u=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;Ju||Ms==null||Ms!==yt(u)||(u=Ms,"selectionStart"in u&&Ku(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),Pa&&Ca(Pa,u)||(Pa=u,u=ko(Zu,"onSelect"),0<u.length&&(i=new Gu("onSelect","select",null,i,a),n.push({event:i,listeners:u}),i.target=Ms)))}function Uo(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Es={animationend:Uo("Animation","AnimationEnd"),animationiteration:Uo("Animation","AnimationIteration"),animationstart:Uo("Animation","AnimationStart"),transitionend:Uo("Transition","TransitionEnd")},Qu={},Bh={};d&&(Bh=document.createElement("div").style,"AnimationEvent"in window||(delete Es.animationend.animation,delete Es.animationiteration.animation,delete Es.animationstart.animation),"TransitionEvent"in window||delete Es.transitionend.transition);function Fo(n){if(Qu[n])return Qu[n];if(!Es[n])return n;var i=Es[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Bh)return Qu[n]=i[a];return n}var zh=Fo("animationend"),Hh=Fo("animationiteration"),Gh=Fo("animationstart"),Vh=Fo("transitionend"),Wh=new Map,Xh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Sr(n,i){Wh.set(n,i),l(i,[n])}for(var ec=0;ec<Xh.length;ec++){var tc=Xh[ec],H_=tc.toLowerCase(),G_=tc[0].toUpperCase()+tc.slice(1);Sr(H_,"on"+G_)}Sr(zh,"onAnimationEnd"),Sr(Hh,"onAnimationIteration"),Sr(Gh,"onAnimationStart"),Sr("dblclick","onDoubleClick"),Sr("focusin","onFocus"),Sr("focusout","onBlur"),Sr(Vh,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var La="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),V_=new Set("cancel close invalid load scroll toggle".split(" ").concat(La));function Yh(n,i,a){var u=n.type||"unknown-event";n.currentTarget=a,Mo(u,i,void 0,n),n.currentTarget=null}function qh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var u=n[a],f=u.event;u=u.listeners;e:{var m=void 0;if(i)for(var T=u.length-1;0<=T;T--){var B=u[T],W=B.instance,ce=B.currentTarget;if(B=B.listener,W!==m&&f.isPropagationStopped())break e;Yh(f,B,ce),m=W}else for(T=0;T<u.length;T++){if(B=u[T],W=B.instance,ce=B.currentTarget,B=B.listener,W!==m&&f.isPropagationStopped())break e;Yh(f,B,ce),m=W}}}if(Rn)throw n=gs,Rn=!1,gs=null,n}function Xt(n,i){var a=i[uc];a===void 0&&(a=i[uc]=new Set);var u=n+"__bubble";a.has(u)||(jh(i,n,2,!1),a.add(u))}function nc(n,i,a){var u=0;i&&(u|=4),jh(a,n,u,i)}var Oo="_reactListening"+Math.random().toString(36).slice(2);function Da(n){if(!n[Oo]){n[Oo]=!0,r.forEach(function(a){a!=="selectionchange"&&(V_.has(a)||nc(a,!1,n),nc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Oo]||(i[Oo]=!0,nc("selectionchange",!1,i))}}function jh(n,i,a,u){switch(_h(i)){case 1:var f=i_;break;case 4:f=r_;break;default:f=Bu}a=f.bind(null,i,a,n),f=void 0,!ot||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(f=!0),u?f!==void 0?n.addEventListener(i,a,{capture:!0,passive:f}):n.addEventListener(i,a,!0):f!==void 0?n.addEventListener(i,a,{passive:f}):n.addEventListener(i,a,!1)}function ic(n,i,a,u,f){var m=u;if((i&1)===0&&(i&2)===0&&u!==null)e:for(;;){if(u===null)return;var T=u.tag;if(T===3||T===4){var B=u.stateNode.containerInfo;if(B===f||B.nodeType===8&&B.parentNode===f)break;if(T===4)for(T=u.return;T!==null;){var W=T.tag;if((W===3||W===4)&&(W=T.stateNode.containerInfo,W===f||W.nodeType===8&&W.parentNode===f))return;T=T.return}for(;B!==null;){if(T=qr(B),T===null)return;if(W=T.tag,W===5||W===6){u=m=T;continue e}B=B.parentNode}}u=u.return}at(function(){var ce=m,Te=de(a),Ae=[];e:{var we=Wh.get(n);if(we!==void 0){var We=Gu,Ke=n;switch(n){case"keypress":if(Lo(a)===0)break e;case"keydown":case"keyup":We=x_;break;case"focusin":Ke="focus",We=Xu;break;case"focusout":Ke="blur",We=Xu;break;case"beforeblur":case"afterblur":We=Xu;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":We=yh;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":We=o_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":We=M_;break;case zh:case Hh:case Gh:We=c_;break;case Vh:We=w_;break;case"scroll":We=s_;break;case"wheel":We=A_;break;case"copy":case"cut":case"paste":We=d_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":We=Mh}var Qe=(i&4)!==0,an=!Qe&&n==="scroll",ae=Qe?we!==null?we+"Capture":null:we;Qe=[];for(var q=ce,ue;q!==null;){ue=q;var Le=ue.stateNode;if(ue.tag===5&&Le!==null&&(ue=Le,ae!==null&&(Le=Ee(q,ae),Le!=null&&Qe.push(Na(q,Le,ue)))),an)break;q=q.return}0<Qe.length&&(we=new We(we,Ke,null,a,Te),Ae.push({event:we,listeners:Qe}))}}if((i&7)===0){e:{if(we=n==="mouseover"||n==="pointerover",We=n==="mouseout"||n==="pointerout",we&&a!==Ne&&(Ke=a.relatedTarget||a.fromElement)&&(qr(Ke)||Ke[ji]))break e;if((We||we)&&(we=Te.window===Te?Te:(we=Te.ownerDocument)?we.defaultView||we.parentWindow:window,We?(Ke=a.relatedTarget||a.toElement,We=ce,Ke=Ke?qr(Ke):null,Ke!==null&&(an=Pi(Ke),Ke!==an||Ke.tag!==5&&Ke.tag!==6)&&(Ke=null)):(We=null,Ke=ce),We!==Ke)){if(Qe=yh,Le="onMouseLeave",ae="onMouseEnter",q="mouse",(n==="pointerout"||n==="pointerover")&&(Qe=Mh,Le="onPointerLeave",ae="onPointerEnter",q="pointer"),an=We==null?we:As(We),ue=Ke==null?we:As(Ke),we=new Qe(Le,q+"leave",We,a,Te),we.target=an,we.relatedTarget=ue,Le=null,qr(Te)===ce&&(Qe=new Qe(ae,q+"enter",Ke,a,Te),Qe.target=ue,Qe.relatedTarget=an,Le=Qe),an=Le,We&&Ke)t:{for(Qe=We,ae=Ke,q=0,ue=Qe;ue;ue=ws(ue))q++;for(ue=0,Le=ae;Le;Le=ws(Le))ue++;for(;0<q-ue;)Qe=ws(Qe),q--;for(;0<ue-q;)ae=ws(ae),ue--;for(;q--;){if(Qe===ae||ae!==null&&Qe===ae.alternate)break t;Qe=ws(Qe),ae=ws(ae)}Qe=null}else Qe=null;We!==null&&$h(Ae,we,We,Qe,!1),Ke!==null&&an!==null&&$h(Ae,an,Ke,Qe,!0)}}e:{if(we=ce?As(ce):window,We=we.nodeName&&we.nodeName.toLowerCase(),We==="select"||We==="input"&&we.type==="file")var nt=N_;else if(bh(we))if(Ph)nt=O_;else{nt=U_;var ft=I_}else(We=we.nodeName)&&We.toLowerCase()==="input"&&(we.type==="checkbox"||we.type==="radio")&&(nt=F_);if(nt&&(nt=nt(n,ce))){Ch(Ae,nt,a,Te);break e}ft&&ft(n,we,ce),n==="focusout"&&(ft=we._wrapperState)&&ft.controlled&&we.type==="number"&&Mn(we,"number",we.value)}switch(ft=ce?As(ce):window,n){case"focusin":(bh(ft)||ft.contentEditable==="true")&&(Ms=ft,Zu=ce,Pa=null);break;case"focusout":Pa=Zu=Ms=null;break;case"mousedown":Ju=!0;break;case"contextmenu":case"mouseup":case"dragend":Ju=!1,kh(Ae,a,Te);break;case"selectionchange":if(z_)break;case"keydown":case"keyup":kh(Ae,a,Te)}var dt;if(qu)e:{switch(n){case"compositionstart":var pt="onCompositionStart";break e;case"compositionend":pt="onCompositionEnd";break e;case"compositionupdate":pt="onCompositionUpdate";break e}pt=void 0}else Ss?Ah(n,a)&&(pt="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(pt="onCompositionStart");pt&&(Eh&&a.locale!=="ko"&&(Ss||pt!=="onCompositionStart"?pt==="onCompositionEnd"&&Ss&&(dt=vh()):(yr=Te,Hu="value"in yr?yr.value:yr.textContent,Ss=!0)),ft=ko(ce,pt),0<ft.length&&(pt=new Sh(pt,n,null,a,Te),Ae.push({event:pt,listeners:ft}),dt?pt.data=dt:(dt=Rh(a),dt!==null&&(pt.data=dt)))),(dt=b_?C_(n,a):P_(n,a))&&(ce=ko(ce,"onBeforeInput"),0<ce.length&&(Te=new Sh("onBeforeInput","beforeinput",null,a,Te),Ae.push({event:Te,listeners:ce}),Te.data=dt))}qh(Ae,i)})}function Na(n,i,a){return{instance:n,listener:i,currentTarget:a}}function ko(n,i){for(var a=i+"Capture",u=[];n!==null;){var f=n,m=f.stateNode;f.tag===5&&m!==null&&(f=m,m=Ee(n,a),m!=null&&u.unshift(Na(n,m,f)),m=Ee(n,i),m!=null&&u.push(Na(n,m,f))),n=n.return}return u}function ws(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function $h(n,i,a,u,f){for(var m=i._reactName,T=[];a!==null&&a!==u;){var B=a,W=B.alternate,ce=B.stateNode;if(W!==null&&W===u)break;B.tag===5&&ce!==null&&(B=ce,f?(W=Ee(a,m),W!=null&&T.unshift(Na(a,W,B))):f||(W=Ee(a,m),W!=null&&T.push(Na(a,W,B)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var W_=/\r\n?/g,X_=/\u0000|\uFFFD/g;function Kh(n){return(typeof n=="string"?n:""+n).replace(W_,`
`).replace(X_,"")}function Bo(n,i,a){if(i=Kh(i),Kh(n)!==i&&a)throw Error(t(425))}function zo(){}var rc=null,sc=null;function ac(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var oc=typeof setTimeout=="function"?setTimeout:void 0,Y_=typeof clearTimeout=="function"?clearTimeout:void 0,Zh=typeof Promise=="function"?Promise:void 0,q_=typeof queueMicrotask=="function"?queueMicrotask:typeof Zh<"u"?function(n){return Zh.resolve(null).then(n).catch(j_)}:oc;function j_(n){setTimeout(function(){throw n})}function lc(n,i){var a=i,u=0;do{var f=a.nextSibling;if(n.removeChild(a),f&&f.nodeType===8)if(a=f.data,a==="/$"){if(u===0){n.removeChild(f),Ea(i);return}u--}else a!=="$"&&a!=="$?"&&a!=="$!"||u++;a=f}while(a);Ea(i)}function Mr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Jh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ts=Math.random().toString(36).slice(2),Ii="__reactFiber$"+Ts,Ia="__reactProps$"+Ts,ji="__reactContainer$"+Ts,uc="__reactEvents$"+Ts,$_="__reactListeners$"+Ts,K_="__reactHandles$"+Ts;function qr(n){var i=n[Ii];if(i)return i;for(var a=n.parentNode;a;){if(i=a[ji]||a[Ii]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Jh(n);n!==null;){if(a=n[Ii])return a;n=Jh(n)}return i}n=a,a=n.parentNode}return null}function Ua(n){return n=n[Ii]||n[ji],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function As(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Ho(n){return n[Ia]||null}var cc=[],Rs=-1;function Er(n){return{current:n}}function Yt(n){0>Rs||(n.current=cc[Rs],cc[Rs]=null,Rs--)}function Gt(n,i){Rs++,cc[Rs]=n.current,n.current=i}var wr={},Cn=Er(wr),Vn=Er(!1),jr=wr;function bs(n,i){var a=n.type.contextTypes;if(!a)return wr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===i)return u.__reactInternalMemoizedMaskedChildContext;var f={},m;for(m in a)f[m]=i[m];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=f),f}function Wn(n){return n=n.childContextTypes,n!=null}function Go(){Yt(Vn),Yt(Cn)}function Qh(n,i,a){if(Cn.current!==wr)throw Error(t(168));Gt(Cn,i),Gt(Vn,a)}function ep(n,i,a){var u=n.stateNode;if(i=i.childContextTypes,typeof u.getChildContext!="function")return a;u=u.getChildContext();for(var f in u)if(!(f in i))throw Error(t(108,De(n)||"Unknown",f));return Q({},a,u)}function Vo(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||wr,jr=Cn.current,Gt(Cn,n),Gt(Vn,Vn.current),!0}function tp(n,i,a){var u=n.stateNode;if(!u)throw Error(t(169));a?(n=ep(n,i,jr),u.__reactInternalMemoizedMergedChildContext=n,Yt(Vn),Yt(Cn),Gt(Cn,n)):Yt(Vn),Gt(Vn,a)}var $i=null,Wo=!1,fc=!1;function np(n){$i===null?$i=[n]:$i.push(n)}function Z_(n){Wo=!0,np(n)}function Tr(){if(!fc&&$i!==null){fc=!0;var n=0,i=tt;try{var a=$i;for(tt=1;n<a.length;n++){var u=a[n];do u=u(!0);while(u!==null)}$i=null,Wo=!1}catch(f){throw $i!==null&&($i=$i.slice(n+1)),_a(xa,Tr),f}finally{tt=i,fc=!1}}return null}var Cs=[],Ps=0,Xo=null,Yo=0,ai=[],oi=0,$r=null,Ki=1,Zi="";function Kr(n,i){Cs[Ps++]=Yo,Cs[Ps++]=Xo,Xo=n,Yo=i}function ip(n,i,a){ai[oi++]=Ki,ai[oi++]=Zi,ai[oi++]=$r,$r=n;var u=Ki;n=Zi;var f=32-ie(u)-1;u&=~(1<<f),a+=1;var m=32-ie(i)+f;if(30<m){var T=f-f%5;m=(u&(1<<T)-1).toString(32),u>>=T,f-=T,Ki=1<<32-ie(i)+f|a<<f|u,Zi=m+n}else Ki=1<<m|a<<f|u,Zi=n}function dc(n){n.return!==null&&(Kr(n,1),ip(n,1,0))}function hc(n){for(;n===Xo;)Xo=Cs[--Ps],Cs[Ps]=null,Yo=Cs[--Ps],Cs[Ps]=null;for(;n===$r;)$r=ai[--oi],ai[oi]=null,Zi=ai[--oi],ai[oi]=null,Ki=ai[--oi],ai[oi]=null}var Qn=null,ei=null,Zt=!1,vi=null;function rp(n,i){var a=fi(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function sp(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,Qn=n,ei=Mr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,Qn=n,ei=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=$r!==null?{id:Ki,overflow:Zi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=fi(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,Qn=n,ei=null,!0):!1;default:return!1}}function pc(n){return(n.mode&1)!==0&&(n.flags&128)===0}function mc(n){if(Zt){var i=ei;if(i){var a=i;if(!sp(n,i)){if(pc(n))throw Error(t(418));i=Mr(a.nextSibling);var u=Qn;i&&sp(n,i)?rp(u,a):(n.flags=n.flags&-4097|2,Zt=!1,Qn=n)}}else{if(pc(n))throw Error(t(418));n.flags=n.flags&-4097|2,Zt=!1,Qn=n}}}function ap(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;Qn=n}function qo(n){if(n!==Qn)return!1;if(!Zt)return ap(n),Zt=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!ac(n.type,n.memoizedProps)),i&&(i=ei)){if(pc(n))throw op(),Error(t(418));for(;i;)rp(n,i),i=Mr(i.nextSibling)}if(ap(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){ei=Mr(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}ei=null}}else ei=Qn?Mr(n.stateNode.nextSibling):null;return!0}function op(){for(var n=ei;n;)n=Mr(n.nextSibling)}function Ls(){ei=Qn=null,Zt=!1}function gc(n){vi===null?vi=[n]:vi.push(n)}var J_=P.ReactCurrentBatchConfig;function Fa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var u=a.stateNode}if(!u)throw Error(t(147,n));var f=u,m=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===m?i.ref:(i=function(T){var B=f.refs;T===null?delete B[m]:B[m]=T},i._stringRef=m,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function jo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function lp(n){var i=n._init;return i(n._payload)}function up(n){function i(ae,q){if(n){var ue=ae.deletions;ue===null?(ae.deletions=[q],ae.flags|=16):ue.push(q)}}function a(ae,q){if(!n)return null;for(;q!==null;)i(ae,q),q=q.sibling;return null}function u(ae,q){for(ae=new Map;q!==null;)q.key!==null?ae.set(q.key,q):ae.set(q.index,q),q=q.sibling;return ae}function f(ae,q){return ae=Nr(ae,q),ae.index=0,ae.sibling=null,ae}function m(ae,q,ue){return ae.index=ue,n?(ue=ae.alternate,ue!==null?(ue=ue.index,ue<q?(ae.flags|=2,q):ue):(ae.flags|=2,q)):(ae.flags|=1048576,q)}function T(ae){return n&&ae.alternate===null&&(ae.flags|=2),ae}function B(ae,q,ue,Le){return q===null||q.tag!==6?(q=lf(ue,ae.mode,Le),q.return=ae,q):(q=f(q,ue),q.return=ae,q)}function W(ae,q,ue,Le){var nt=ue.type;return nt===g?Te(ae,q,ue.props.children,Le,ue.key):q!==null&&(q.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===fe&&lp(nt)===q.type)?(Le=f(q,ue.props),Le.ref=Fa(ae,q,ue),Le.return=ae,Le):(Le=vl(ue.type,ue.key,ue.props,null,ae.mode,Le),Le.ref=Fa(ae,q,ue),Le.return=ae,Le)}function ce(ae,q,ue,Le){return q===null||q.tag!==4||q.stateNode.containerInfo!==ue.containerInfo||q.stateNode.implementation!==ue.implementation?(q=uf(ue,ae.mode,Le),q.return=ae,q):(q=f(q,ue.children||[]),q.return=ae,q)}function Te(ae,q,ue,Le,nt){return q===null||q.tag!==7?(q=rs(ue,ae.mode,Le,nt),q.return=ae,q):(q=f(q,ue),q.return=ae,q)}function Ae(ae,q,ue){if(typeof q=="string"&&q!==""||typeof q=="number")return q=lf(""+q,ae.mode,ue),q.return=ae,q;if(typeof q=="object"&&q!==null){switch(q.$$typeof){case N:return ue=vl(q.type,q.key,q.props,null,ae.mode,ue),ue.ref=Fa(ae,null,q),ue.return=ae,ue;case L:return q=uf(q,ae.mode,ue),q.return=ae,q;case fe:var Le=q._init;return Ae(ae,Le(q._payload),ue)}if(Ft(q)||Z(q))return q=rs(q,ae.mode,ue,null),q.return=ae,q;jo(ae,q)}return null}function we(ae,q,ue,Le){var nt=q!==null?q.key:null;if(typeof ue=="string"&&ue!==""||typeof ue=="number")return nt!==null?null:B(ae,q,""+ue,Le);if(typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case N:return ue.key===nt?W(ae,q,ue,Le):null;case L:return ue.key===nt?ce(ae,q,ue,Le):null;case fe:return nt=ue._init,we(ae,q,nt(ue._payload),Le)}if(Ft(ue)||Z(ue))return nt!==null?null:Te(ae,q,ue,Le,null);jo(ae,ue)}return null}function We(ae,q,ue,Le,nt){if(typeof Le=="string"&&Le!==""||typeof Le=="number")return ae=ae.get(ue)||null,B(q,ae,""+Le,nt);if(typeof Le=="object"&&Le!==null){switch(Le.$$typeof){case N:return ae=ae.get(Le.key===null?ue:Le.key)||null,W(q,ae,Le,nt);case L:return ae=ae.get(Le.key===null?ue:Le.key)||null,ce(q,ae,Le,nt);case fe:var ft=Le._init;return We(ae,q,ue,ft(Le._payload),nt)}if(Ft(Le)||Z(Le))return ae=ae.get(ue)||null,Te(q,ae,Le,nt,null);jo(q,Le)}return null}function Ke(ae,q,ue,Le){for(var nt=null,ft=null,dt=q,pt=q=0,Sn=null;dt!==null&&pt<ue.length;pt++){dt.index>pt?(Sn=dt,dt=null):Sn=dt.sibling;var Pt=we(ae,dt,ue[pt],Le);if(Pt===null){dt===null&&(dt=Sn);break}n&&dt&&Pt.alternate===null&&i(ae,dt),q=m(Pt,q,pt),ft===null?nt=Pt:ft.sibling=Pt,ft=Pt,dt=Sn}if(pt===ue.length)return a(ae,dt),Zt&&Kr(ae,pt),nt;if(dt===null){for(;pt<ue.length;pt++)dt=Ae(ae,ue[pt],Le),dt!==null&&(q=m(dt,q,pt),ft===null?nt=dt:ft.sibling=dt,ft=dt);return Zt&&Kr(ae,pt),nt}for(dt=u(ae,dt);pt<ue.length;pt++)Sn=We(dt,ae,pt,ue[pt],Le),Sn!==null&&(n&&Sn.alternate!==null&&dt.delete(Sn.key===null?pt:Sn.key),q=m(Sn,q,pt),ft===null?nt=Sn:ft.sibling=Sn,ft=Sn);return n&&dt.forEach(function(Ir){return i(ae,Ir)}),Zt&&Kr(ae,pt),nt}function Qe(ae,q,ue,Le){var nt=Z(ue);if(typeof nt!="function")throw Error(t(150));if(ue=nt.call(ue),ue==null)throw Error(t(151));for(var ft=nt=null,dt=q,pt=q=0,Sn=null,Pt=ue.next();dt!==null&&!Pt.done;pt++,Pt=ue.next()){dt.index>pt?(Sn=dt,dt=null):Sn=dt.sibling;var Ir=we(ae,dt,Pt.value,Le);if(Ir===null){dt===null&&(dt=Sn);break}n&&dt&&Ir.alternate===null&&i(ae,dt),q=m(Ir,q,pt),ft===null?nt=Ir:ft.sibling=Ir,ft=Ir,dt=Sn}if(Pt.done)return a(ae,dt),Zt&&Kr(ae,pt),nt;if(dt===null){for(;!Pt.done;pt++,Pt=ue.next())Pt=Ae(ae,Pt.value,Le),Pt!==null&&(q=m(Pt,q,pt),ft===null?nt=Pt:ft.sibling=Pt,ft=Pt);return Zt&&Kr(ae,pt),nt}for(dt=u(ae,dt);!Pt.done;pt++,Pt=ue.next())Pt=We(dt,ae,pt,Pt.value,Le),Pt!==null&&(n&&Pt.alternate!==null&&dt.delete(Pt.key===null?pt:Pt.key),q=m(Pt,q,pt),ft===null?nt=Pt:ft.sibling=Pt,ft=Pt);return n&&dt.forEach(function(Lv){return i(ae,Lv)}),Zt&&Kr(ae,pt),nt}function an(ae,q,ue,Le){if(typeof ue=="object"&&ue!==null&&ue.type===g&&ue.key===null&&(ue=ue.props.children),typeof ue=="object"&&ue!==null){switch(ue.$$typeof){case N:e:{for(var nt=ue.key,ft=q;ft!==null;){if(ft.key===nt){if(nt=ue.type,nt===g){if(ft.tag===7){a(ae,ft.sibling),q=f(ft,ue.props.children),q.return=ae,ae=q;break e}}else if(ft.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===fe&&lp(nt)===ft.type){a(ae,ft.sibling),q=f(ft,ue.props),q.ref=Fa(ae,ft,ue),q.return=ae,ae=q;break e}a(ae,ft);break}else i(ae,ft);ft=ft.sibling}ue.type===g?(q=rs(ue.props.children,ae.mode,Le,ue.key),q.return=ae,ae=q):(Le=vl(ue.type,ue.key,ue.props,null,ae.mode,Le),Le.ref=Fa(ae,q,ue),Le.return=ae,ae=Le)}return T(ae);case L:e:{for(ft=ue.key;q!==null;){if(q.key===ft)if(q.tag===4&&q.stateNode.containerInfo===ue.containerInfo&&q.stateNode.implementation===ue.implementation){a(ae,q.sibling),q=f(q,ue.children||[]),q.return=ae,ae=q;break e}else{a(ae,q);break}else i(ae,q);q=q.sibling}q=uf(ue,ae.mode,Le),q.return=ae,ae=q}return T(ae);case fe:return ft=ue._init,an(ae,q,ft(ue._payload),Le)}if(Ft(ue))return Ke(ae,q,ue,Le);if(Z(ue))return Qe(ae,q,ue,Le);jo(ae,ue)}return typeof ue=="string"&&ue!==""||typeof ue=="number"?(ue=""+ue,q!==null&&q.tag===6?(a(ae,q.sibling),q=f(q,ue),q.return=ae,ae=q):(a(ae,q),q=lf(ue,ae.mode,Le),q.return=ae,ae=q),T(ae)):a(ae,q)}return an}var Ds=up(!0),cp=up(!1),$o=Er(null),Ko=null,Ns=null,_c=null;function vc(){_c=Ns=Ko=null}function xc(n){var i=$o.current;Yt($o),n._currentValue=i}function yc(n,i,a){for(;n!==null;){var u=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,u!==null&&(u.childLanes|=i)):u!==null&&(u.childLanes&i)!==i&&(u.childLanes|=i),n===a)break;n=n.return}}function Is(n,i){Ko=n,_c=Ns=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Xn=!0),n.firstContext=null)}function li(n){var i=n._currentValue;if(_c!==n)if(n={context:n,memoizedValue:i,next:null},Ns===null){if(Ko===null)throw Error(t(308));Ns=n,Ko.dependencies={lanes:0,firstContext:n}}else Ns=Ns.next=n;return i}var Zr=null;function Sc(n){Zr===null?Zr=[n]:Zr.push(n)}function fp(n,i,a,u){var f=i.interleaved;return f===null?(a.next=a,Sc(i)):(a.next=f.next,f.next=a),i.interleaved=a,Ji(n,u)}function Ji(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Ar=!1;function Mc(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function dp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Qi(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Rr(n,i,a){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Ct&2)!==0){var f=u.pending;return f===null?i.next=i:(i.next=f.next,f.next=i),u.pending=i,Ji(n,a)}return f=u.interleaved,f===null?(i.next=i,Sc(u)):(i.next=f.next,f.next=i),u.interleaved=i,Ji(n,a)}function Zo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,cn(n,a)}}function hp(n,i){var a=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,a===u)){var f=null,m=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};m===null?f=m=T:m=m.next=T,a=a.next}while(a!==null);m===null?f=m=i:m=m.next=i}else f=m=i;a={baseState:u.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:u.shared,effects:u.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Jo(n,i,a,u){var f=n.updateQueue;Ar=!1;var m=f.firstBaseUpdate,T=f.lastBaseUpdate,B=f.shared.pending;if(B!==null){f.shared.pending=null;var W=B,ce=W.next;W.next=null,T===null?m=ce:T.next=ce,T=W;var Te=n.alternate;Te!==null&&(Te=Te.updateQueue,B=Te.lastBaseUpdate,B!==T&&(B===null?Te.firstBaseUpdate=ce:B.next=ce,Te.lastBaseUpdate=W))}if(m!==null){var Ae=f.baseState;T=0,Te=ce=W=null,B=m;do{var we=B.lane,We=B.eventTime;if((u&we)===we){Te!==null&&(Te=Te.next={eventTime:We,lane:0,tag:B.tag,payload:B.payload,callback:B.callback,next:null});e:{var Ke=n,Qe=B;switch(we=i,We=a,Qe.tag){case 1:if(Ke=Qe.payload,typeof Ke=="function"){Ae=Ke.call(We,Ae,we);break e}Ae=Ke;break e;case 3:Ke.flags=Ke.flags&-65537|128;case 0:if(Ke=Qe.payload,we=typeof Ke=="function"?Ke.call(We,Ae,we):Ke,we==null)break e;Ae=Q({},Ae,we);break e;case 2:Ar=!0}}B.callback!==null&&B.lane!==0&&(n.flags|=64,we=f.effects,we===null?f.effects=[B]:we.push(B))}else We={eventTime:We,lane:we,tag:B.tag,payload:B.payload,callback:B.callback,next:null},Te===null?(ce=Te=We,W=Ae):Te=Te.next=We,T|=we;if(B=B.next,B===null){if(B=f.shared.pending,B===null)break;we=B,B=we.next,we.next=null,f.lastBaseUpdate=we,f.shared.pending=null}}while(!0);if(Te===null&&(W=Ae),f.baseState=W,f.firstBaseUpdate=ce,f.lastBaseUpdate=Te,i=f.shared.interleaved,i!==null){f=i;do T|=f.lane,f=f.next;while(f!==i)}else m===null&&(f.shared.lanes=0);es|=T,n.lanes=T,n.memoizedState=Ae}}function pp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var u=n[i],f=u.callback;if(f!==null){if(u.callback=null,u=a,typeof f!="function")throw Error(t(191,f));f.call(u)}}}var Oa={},Ui=Er(Oa),ka=Er(Oa),Ba=Er(Oa);function Jr(n){if(n===Oa)throw Error(t(174));return n}function Ec(n,i){switch(Gt(Ba,i),Gt(ka,n),Gt(Ui,Oa),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:ct(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=ct(i,n)}Yt(Ui),Gt(Ui,i)}function Us(){Yt(Ui),Yt(ka),Yt(Ba)}function mp(n){Jr(Ba.current);var i=Jr(Ui.current),a=ct(i,n.type);i!==a&&(Gt(ka,n),Gt(Ui,a))}function wc(n){ka.current===n&&(Yt(Ui),Yt(ka))}var Jt=Er(0);function Qo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var Tc=[];function Ac(){for(var n=0;n<Tc.length;n++)Tc[n]._workInProgressVersionPrimary=null;Tc.length=0}var el=P.ReactCurrentDispatcher,Rc=P.ReactCurrentBatchConfig,Qr=0,Qt=null,hn=null,xn=null,tl=!1,za=!1,Ha=0,Q_=0;function Pn(){throw Error(t(321))}function bc(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!_i(n[a],i[a]))return!1;return!0}function Cc(n,i,a,u,f,m){if(Qr=m,Qt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,el.current=n===null||n.memoizedState===null?iv:rv,n=a(u,f),za){m=0;do{if(za=!1,Ha=0,25<=m)throw Error(t(301));m+=1,xn=hn=null,i.updateQueue=null,el.current=sv,n=a(u,f)}while(za)}if(el.current=rl,i=hn!==null&&hn.next!==null,Qr=0,xn=hn=Qt=null,tl=!1,i)throw Error(t(300));return n}function Pc(){var n=Ha!==0;return Ha=0,n}function Fi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?Qt.memoizedState=xn=n:xn=xn.next=n,xn}function ui(){if(hn===null){var n=Qt.alternate;n=n!==null?n.memoizedState:null}else n=hn.next;var i=xn===null?Qt.memoizedState:xn.next;if(i!==null)xn=i,hn=n;else{if(n===null)throw Error(t(310));hn=n,n={memoizedState:hn.memoizedState,baseState:hn.baseState,baseQueue:hn.baseQueue,queue:hn.queue,next:null},xn===null?Qt.memoizedState=xn=n:xn=xn.next=n}return xn}function Ga(n,i){return typeof i=="function"?i(n):i}function Lc(n){var i=ui(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=hn,f=u.baseQueue,m=a.pending;if(m!==null){if(f!==null){var T=f.next;f.next=m.next,m.next=T}u.baseQueue=f=m,a.pending=null}if(f!==null){m=f.next,u=u.baseState;var B=T=null,W=null,ce=m;do{var Te=ce.lane;if((Qr&Te)===Te)W!==null&&(W=W.next={lane:0,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null}),u=ce.hasEagerState?ce.eagerState:n(u,ce.action);else{var Ae={lane:Te,action:ce.action,hasEagerState:ce.hasEagerState,eagerState:ce.eagerState,next:null};W===null?(B=W=Ae,T=u):W=W.next=Ae,Qt.lanes|=Te,es|=Te}ce=ce.next}while(ce!==null&&ce!==m);W===null?T=u:W.next=B,_i(u,i.memoizedState)||(Xn=!0),i.memoizedState=u,i.baseState=T,i.baseQueue=W,a.lastRenderedState=u}if(n=a.interleaved,n!==null){f=n;do m=f.lane,Qt.lanes|=m,es|=m,f=f.next;while(f!==n)}else f===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Dc(n){var i=ui(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var u=a.dispatch,f=a.pending,m=i.memoizedState;if(f!==null){a.pending=null;var T=f=f.next;do m=n(m,T.action),T=T.next;while(T!==f);_i(m,i.memoizedState)||(Xn=!0),i.memoizedState=m,i.baseQueue===null&&(i.baseState=m),a.lastRenderedState=m}return[m,u]}function gp(){}function _p(n,i){var a=Qt,u=ui(),f=i(),m=!_i(u.memoizedState,f);if(m&&(u.memoizedState=f,Xn=!0),u=u.queue,Nc(yp.bind(null,a,u,n),[n]),u.getSnapshot!==i||m||xn!==null&&xn.memoizedState.tag&1){if(a.flags|=2048,Va(9,xp.bind(null,a,u,f,i),void 0,null),yn===null)throw Error(t(349));(Qr&30)!==0||vp(a,i,f)}return f}function vp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Qt.updateQueue,i===null?(i={lastEffect:null,stores:null},Qt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function xp(n,i,a,u){i.value=a,i.getSnapshot=u,Sp(i)&&Mp(n)}function yp(n,i,a){return a(function(){Sp(i)&&Mp(n)})}function Sp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!_i(n,a)}catch{return!0}}function Mp(n){var i=Ji(n,1);i!==null&&Mi(i,n,1,-1)}function Ep(n){var i=Fi();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ga,lastRenderedState:n},i.queue=n,n=n.dispatch=nv.bind(null,Qt,n),[i.memoizedState,n]}function Va(n,i,a,u){return n={tag:n,create:i,destroy:a,deps:u,next:null},i=Qt.updateQueue,i===null?(i={lastEffect:null,stores:null},Qt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(u=a.next,a.next=n,n.next=u,i.lastEffect=n)),n}function wp(){return ui().memoizedState}function nl(n,i,a,u){var f=Fi();Qt.flags|=n,f.memoizedState=Va(1|i,a,void 0,u===void 0?null:u)}function il(n,i,a,u){var f=ui();u=u===void 0?null:u;var m=void 0;if(hn!==null){var T=hn.memoizedState;if(m=T.destroy,u!==null&&bc(u,T.deps)){f.memoizedState=Va(i,a,m,u);return}}Qt.flags|=n,f.memoizedState=Va(1|i,a,m,u)}function Tp(n,i){return nl(8390656,8,n,i)}function Nc(n,i){return il(2048,8,n,i)}function Ap(n,i){return il(4,2,n,i)}function Rp(n,i){return il(4,4,n,i)}function bp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Cp(n,i,a){return a=a!=null?a.concat([n]):null,il(4,4,bp.bind(null,i,n),a)}function Ic(){}function Pp(n,i){var a=ui();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&bc(i,u[1])?u[0]:(a.memoizedState=[n,i],n)}function Lp(n,i){var a=ui();i=i===void 0?null:i;var u=a.memoizedState;return u!==null&&i!==null&&bc(i,u[1])?u[0]:(n=n(),a.memoizedState=[n,i],n)}function Dp(n,i,a){return(Qr&21)===0?(n.baseState&&(n.baseState=!1,Xn=!0),n.memoizedState=a):(_i(a,i)||(a=Ot(),Qt.lanes|=a,es|=a,n.baseState=!0),i)}function ev(n,i){var a=tt;tt=a!==0&&4>a?a:4,n(!0);var u=Rc.transition;Rc.transition={};try{n(!1),i()}finally{tt=a,Rc.transition=u}}function Np(){return ui().memoizedState}function tv(n,i,a){var u=Lr(n);if(a={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null},Ip(n))Up(i,a);else if(a=fp(n,i,a,u),a!==null){var f=Bn();Mi(a,n,u,f),Fp(a,i,u)}}function nv(n,i,a){var u=Lr(n),f={lane:u,action:a,hasEagerState:!1,eagerState:null,next:null};if(Ip(n))Up(i,f);else{var m=n.alternate;if(n.lanes===0&&(m===null||m.lanes===0)&&(m=i.lastRenderedReducer,m!==null))try{var T=i.lastRenderedState,B=m(T,a);if(f.hasEagerState=!0,f.eagerState=B,_i(B,T)){var W=i.interleaved;W===null?(f.next=f,Sc(i)):(f.next=W.next,W.next=f),i.interleaved=f;return}}catch{}a=fp(n,i,f,u),a!==null&&(f=Bn(),Mi(a,n,u,f),Fp(a,i,u))}}function Ip(n){var i=n.alternate;return n===Qt||i!==null&&i===Qt}function Up(n,i){za=tl=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Fp(n,i,a){if((a&4194240)!==0){var u=i.lanes;u&=n.pendingLanes,a|=u,i.lanes=a,cn(n,a)}}var rl={readContext:li,useCallback:Pn,useContext:Pn,useEffect:Pn,useImperativeHandle:Pn,useInsertionEffect:Pn,useLayoutEffect:Pn,useMemo:Pn,useReducer:Pn,useRef:Pn,useState:Pn,useDebugValue:Pn,useDeferredValue:Pn,useTransition:Pn,useMutableSource:Pn,useSyncExternalStore:Pn,useId:Pn,unstable_isNewReconciler:!1},iv={readContext:li,useCallback:function(n,i){return Fi().memoizedState=[n,i===void 0?null:i],n},useContext:li,useEffect:Tp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,nl(4194308,4,bp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return nl(4194308,4,n,i)},useInsertionEffect:function(n,i){return nl(4,2,n,i)},useMemo:function(n,i){var a=Fi();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var u=Fi();return i=a!==void 0?a(i):i,u.memoizedState=u.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},u.queue=n,n=n.dispatch=tv.bind(null,Qt,n),[u.memoizedState,n]},useRef:function(n){var i=Fi();return n={current:n},i.memoizedState=n},useState:Ep,useDebugValue:Ic,useDeferredValue:function(n){return Fi().memoizedState=n},useTransition:function(){var n=Ep(!1),i=n[0];return n=ev.bind(null,n[1]),Fi().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var u=Qt,f=Fi();if(Zt){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),yn===null)throw Error(t(349));(Qr&30)!==0||vp(u,i,a)}f.memoizedState=a;var m={value:a,getSnapshot:i};return f.queue=m,Tp(yp.bind(null,u,m,n),[n]),u.flags|=2048,Va(9,xp.bind(null,u,m,a,i),void 0,null),a},useId:function(){var n=Fi(),i=yn.identifierPrefix;if(Zt){var a=Zi,u=Ki;a=(u&~(1<<32-ie(u)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ha++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=Q_++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},rv={readContext:li,useCallback:Pp,useContext:li,useEffect:Nc,useImperativeHandle:Cp,useInsertionEffect:Ap,useLayoutEffect:Rp,useMemo:Lp,useReducer:Lc,useRef:wp,useState:function(){return Lc(Ga)},useDebugValue:Ic,useDeferredValue:function(n){var i=ui();return Dp(i,hn.memoizedState,n)},useTransition:function(){var n=Lc(Ga)[0],i=ui().memoizedState;return[n,i]},useMutableSource:gp,useSyncExternalStore:_p,useId:Np,unstable_isNewReconciler:!1},sv={readContext:li,useCallback:Pp,useContext:li,useEffect:Nc,useImperativeHandle:Cp,useInsertionEffect:Ap,useLayoutEffect:Rp,useMemo:Lp,useReducer:Dc,useRef:wp,useState:function(){return Dc(Ga)},useDebugValue:Ic,useDeferredValue:function(n){var i=ui();return hn===null?i.memoizedState=n:Dp(i,hn.memoizedState,n)},useTransition:function(){var n=Dc(Ga)[0],i=ui().memoizedState;return[n,i]},useMutableSource:gp,useSyncExternalStore:_p,useId:Np,unstable_isNewReconciler:!1};function xi(n,i){if(n&&n.defaultProps){i=Q({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Uc(n,i,a,u){i=n.memoizedState,a=a(u,i),a=a==null?i:Q({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var sl={isMounted:function(n){return(n=n._reactInternals)?Pi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var u=Bn(),f=Lr(n),m=Qi(u,f);m.payload=i,a!=null&&(m.callback=a),i=Rr(n,m,f),i!==null&&(Mi(i,n,f,u),Zo(i,n,f))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var u=Bn(),f=Lr(n),m=Qi(u,f);m.tag=1,m.payload=i,a!=null&&(m.callback=a),i=Rr(n,m,f),i!==null&&(Mi(i,n,f,u),Zo(i,n,f))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=Bn(),u=Lr(n),f=Qi(a,u);f.tag=2,i!=null&&(f.callback=i),i=Rr(n,f,u),i!==null&&(Mi(i,n,u,a),Zo(i,n,u))}};function Op(n,i,a,u,f,m,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,m,T):i.prototype&&i.prototype.isPureReactComponent?!Ca(a,u)||!Ca(f,m):!0}function kp(n,i,a){var u=!1,f=wr,m=i.contextType;return typeof m=="object"&&m!==null?m=li(m):(f=Wn(i)?jr:Cn.current,u=i.contextTypes,m=(u=u!=null)?bs(n,f):wr),i=new i(a,m),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=sl,n.stateNode=i,i._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=f,n.__reactInternalMemoizedMaskedChildContext=m),i}function Bp(n,i,a,u){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,u),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,u),i.state!==n&&sl.enqueueReplaceState(i,i.state,null)}function Fc(n,i,a,u){var f=n.stateNode;f.props=a,f.state=n.memoizedState,f.refs={},Mc(n);var m=i.contextType;typeof m=="object"&&m!==null?f.context=li(m):(m=Wn(i)?jr:Cn.current,f.context=bs(n,m)),f.state=n.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Uc(n,i,m,a),f.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(i=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),i!==f.state&&sl.enqueueReplaceState(f,f.state,null),Jo(n,a,f,u),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308)}function Fs(n,i){try{var a="",u=i;do a+=pe(u),u=u.return;while(u);var f=a}catch(m){f=`
Error generating stack: `+m.message+`
`+m.stack}return{value:n,source:i,stack:f,digest:null}}function Oc(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function kc(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var av=typeof WeakMap=="function"?WeakMap:Map;function zp(n,i,a){a=Qi(-1,a),a.tag=3,a.payload={element:null};var u=i.value;return a.callback=function(){dl||(dl=!0,Qc=u),kc(n,i)},a}function Hp(n,i,a){a=Qi(-1,a),a.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var f=i.value;a.payload=function(){return u(f)},a.callback=function(){kc(n,i)}}var m=n.stateNode;return m!==null&&typeof m.componentDidCatch=="function"&&(a.callback=function(){kc(n,i),typeof u!="function"&&(Cr===null?Cr=new Set([this]):Cr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function Gp(n,i,a){var u=n.pingCache;if(u===null){u=n.pingCache=new av;var f=new Set;u.set(i,f)}else f=u.get(i),f===void 0&&(f=new Set,u.set(i,f));f.has(a)||(f.add(a),n=yv.bind(null,n,i,a),i.then(n,n))}function Vp(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Wp(n,i,a,u,f){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Qi(-1,1),i.tag=2,Rr(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=f,n)}var ov=P.ReactCurrentOwner,Xn=!1;function kn(n,i,a,u){i.child=n===null?cp(i,null,a,u):Ds(i,n.child,a,u)}function Xp(n,i,a,u,f){a=a.render;var m=i.ref;return Is(i,f),u=Cc(n,i,a,u,m,f),a=Pc(),n!==null&&!Xn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,er(n,i,f)):(Zt&&a&&dc(i),i.flags|=1,kn(n,i,u,f),i.child)}function Yp(n,i,a,u,f){if(n===null){var m=a.type;return typeof m=="function"&&!of(m)&&m.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=m,qp(n,i,m,u,f)):(n=vl(a.type,null,u,i,i.mode,f),n.ref=i.ref,n.return=i,i.child=n)}if(m=n.child,(n.lanes&f)===0){var T=m.memoizedProps;if(a=a.compare,a=a!==null?a:Ca,a(T,u)&&n.ref===i.ref)return er(n,i,f)}return i.flags|=1,n=Nr(m,u),n.ref=i.ref,n.return=i,i.child=n}function qp(n,i,a,u,f){if(n!==null){var m=n.memoizedProps;if(Ca(m,u)&&n.ref===i.ref)if(Xn=!1,i.pendingProps=u=m,(n.lanes&f)!==0)(n.flags&131072)!==0&&(Xn=!0);else return i.lanes=n.lanes,er(n,i,f)}return Bc(n,i,a,u,f)}function jp(n,i,a){var u=i.pendingProps,f=u.children,m=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},Gt(ks,ti),ti|=a;else{if((a&1073741824)===0)return n=m!==null?m.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,Gt(ks,ti),ti|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=m!==null?m.baseLanes:a,Gt(ks,ti),ti|=u}else m!==null?(u=m.baseLanes|a,i.memoizedState=null):u=a,Gt(ks,ti),ti|=u;return kn(n,i,f,a),i.child}function $p(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Bc(n,i,a,u,f){var m=Wn(a)?jr:Cn.current;return m=bs(i,m),Is(i,f),a=Cc(n,i,a,u,m,f),u=Pc(),n!==null&&!Xn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~f,er(n,i,f)):(Zt&&u&&dc(i),i.flags|=1,kn(n,i,a,f),i.child)}function Kp(n,i,a,u,f){if(Wn(a)){var m=!0;Vo(i)}else m=!1;if(Is(i,f),i.stateNode===null)ol(n,i),kp(i,a,u),Fc(i,a,u,f),u=!0;else if(n===null){var T=i.stateNode,B=i.memoizedProps;T.props=B;var W=T.context,ce=a.contextType;typeof ce=="object"&&ce!==null?ce=li(ce):(ce=Wn(a)?jr:Cn.current,ce=bs(i,ce));var Te=a.getDerivedStateFromProps,Ae=typeof Te=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ae||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(B!==u||W!==ce)&&Bp(i,T,u,ce),Ar=!1;var we=i.memoizedState;T.state=we,Jo(i,u,T,f),W=i.memoizedState,B!==u||we!==W||Vn.current||Ar?(typeof Te=="function"&&(Uc(i,a,Te,u),W=i.memoizedState),(B=Ar||Op(i,a,B,u,we,W,ce))?(Ae||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=u,i.memoizedState=W),T.props=u,T.state=W,T.context=ce,u=B):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),u=!1)}else{T=i.stateNode,dp(n,i),B=i.memoizedProps,ce=i.type===i.elementType?B:xi(i.type,B),T.props=ce,Ae=i.pendingProps,we=T.context,W=a.contextType,typeof W=="object"&&W!==null?W=li(W):(W=Wn(a)?jr:Cn.current,W=bs(i,W));var We=a.getDerivedStateFromProps;(Te=typeof We=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(B!==Ae||we!==W)&&Bp(i,T,u,W),Ar=!1,we=i.memoizedState,T.state=we,Jo(i,u,T,f);var Ke=i.memoizedState;B!==Ae||we!==Ke||Vn.current||Ar?(typeof We=="function"&&(Uc(i,a,We,u),Ke=i.memoizedState),(ce=Ar||Op(i,a,ce,u,we,Ke,W)||!1)?(Te||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(u,Ke,W),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(u,Ke,W)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||B===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),i.memoizedProps=u,i.memoizedState=Ke),T.props=u,T.state=Ke,T.context=W,u=ce):(typeof T.componentDidUpdate!="function"||B===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||B===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),u=!1)}return zc(n,i,a,u,m,f)}function zc(n,i,a,u,f,m){$p(n,i);var T=(i.flags&128)!==0;if(!u&&!T)return f&&tp(i,a,!1),er(n,i,m);u=i.stateNode,ov.current=i;var B=T&&typeof a.getDerivedStateFromError!="function"?null:u.render();return i.flags|=1,n!==null&&T?(i.child=Ds(i,n.child,null,m),i.child=Ds(i,null,B,m)):kn(n,i,B,m),i.memoizedState=u.state,f&&tp(i,a,!0),i.child}function Zp(n){var i=n.stateNode;i.pendingContext?Qh(n,i.pendingContext,i.pendingContext!==i.context):i.context&&Qh(n,i.context,!1),Ec(n,i.containerInfo)}function Jp(n,i,a,u,f){return Ls(),gc(f),i.flags|=256,kn(n,i,a,u),i.child}var Hc={dehydrated:null,treeContext:null,retryLane:0};function Gc(n){return{baseLanes:n,cachePool:null,transitions:null}}function Qp(n,i,a){var u=i.pendingProps,f=Jt.current,m=!1,T=(i.flags&128)!==0,B;if((B=T)||(B=n!==null&&n.memoizedState===null?!1:(f&2)!==0),B?(m=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(f|=1),Gt(Jt,f&1),n===null)return mc(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=u.children,n=u.fallback,m?(u=i.mode,m=i.child,T={mode:"hidden",children:T},(u&1)===0&&m!==null?(m.childLanes=0,m.pendingProps=T):m=xl(T,u,0,null),n=rs(n,u,a,null),m.return=i,n.return=i,m.sibling=n,i.child=m,i.child.memoizedState=Gc(a),i.memoizedState=Hc,n):Vc(i,T));if(f=n.memoizedState,f!==null&&(B=f.dehydrated,B!==null))return lv(n,i,T,u,B,f,a);if(m){m=u.fallback,T=i.mode,f=n.child,B=f.sibling;var W={mode:"hidden",children:u.children};return(T&1)===0&&i.child!==f?(u=i.child,u.childLanes=0,u.pendingProps=W,i.deletions=null):(u=Nr(f,W),u.subtreeFlags=f.subtreeFlags&14680064),B!==null?m=Nr(B,m):(m=rs(m,T,a,null),m.flags|=2),m.return=i,u.return=i,u.sibling=m,i.child=u,u=m,m=i.child,T=n.child.memoizedState,T=T===null?Gc(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},m.memoizedState=T,m.childLanes=n.childLanes&~a,i.memoizedState=Hc,u}return m=n.child,n=m.sibling,u=Nr(m,{mode:"visible",children:u.children}),(i.mode&1)===0&&(u.lanes=a),u.return=i,u.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=u,i.memoizedState=null,u}function Vc(n,i){return i=xl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function al(n,i,a,u){return u!==null&&gc(u),Ds(i,n.child,null,a),n=Vc(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function lv(n,i,a,u,f,m,T){if(a)return i.flags&256?(i.flags&=-257,u=Oc(Error(t(422))),al(n,i,T,u)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(m=u.fallback,f=i.mode,u=xl({mode:"visible",children:u.children},f,0,null),m=rs(m,f,T,null),m.flags|=2,u.return=i,m.return=i,u.sibling=m,i.child=u,(i.mode&1)!==0&&Ds(i,n.child,null,T),i.child.memoizedState=Gc(T),i.memoizedState=Hc,m);if((i.mode&1)===0)return al(n,i,T,null);if(f.data==="$!"){if(u=f.nextSibling&&f.nextSibling.dataset,u)var B=u.dgst;return u=B,m=Error(t(419)),u=Oc(m,u,void 0),al(n,i,T,u)}if(B=(T&n.childLanes)!==0,Xn||B){if(u=yn,u!==null){switch(T&-T){case 4:f=2;break;case 16:f=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:f=32;break;case 536870912:f=268435456;break;default:f=0}f=(f&(u.suspendedLanes|T))!==0?0:f,f!==0&&f!==m.retryLane&&(m.retryLane=f,Ji(n,f),Mi(u,n,f,-1))}return af(),u=Oc(Error(t(421))),al(n,i,T,u)}return f.data==="$?"?(i.flags|=128,i.child=n.child,i=Sv.bind(null,n),f._reactRetry=i,null):(n=m.treeContext,ei=Mr(f.nextSibling),Qn=i,Zt=!0,vi=null,n!==null&&(ai[oi++]=Ki,ai[oi++]=Zi,ai[oi++]=$r,Ki=n.id,Zi=n.overflow,$r=i),i=Vc(i,u.children),i.flags|=4096,i)}function em(n,i,a){n.lanes|=i;var u=n.alternate;u!==null&&(u.lanes|=i),yc(n.return,i,a)}function Wc(n,i,a,u,f){var m=n.memoizedState;m===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:u,tail:a,tailMode:f}:(m.isBackwards=i,m.rendering=null,m.renderingStartTime=0,m.last=u,m.tail=a,m.tailMode=f)}function tm(n,i,a){var u=i.pendingProps,f=u.revealOrder,m=u.tail;if(kn(n,i,u.children,a),u=Jt.current,(u&2)!==0)u=u&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&em(n,a,i);else if(n.tag===19)em(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Gt(Jt,u),(i.mode&1)===0)i.memoizedState=null;else switch(f){case"forwards":for(a=i.child,f=null;a!==null;)n=a.alternate,n!==null&&Qo(n)===null&&(f=a),a=a.sibling;a=f,a===null?(f=i.child,i.child=null):(f=a.sibling,a.sibling=null),Wc(i,!1,f,a,m);break;case"backwards":for(a=null,f=i.child,i.child=null;f!==null;){if(n=f.alternate,n!==null&&Qo(n)===null){i.child=f;break}n=f.sibling,f.sibling=a,a=f,f=n}Wc(i,!0,a,null,m);break;case"together":Wc(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function ol(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function er(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),es|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Nr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Nr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function uv(n,i,a){switch(i.tag){case 3:Zp(i),Ls();break;case 5:mp(i);break;case 1:Wn(i.type)&&Vo(i);break;case 4:Ec(i,i.stateNode.containerInfo);break;case 10:var u=i.type._context,f=i.memoizedProps.value;Gt($o,u._currentValue),u._currentValue=f;break;case 13:if(u=i.memoizedState,u!==null)return u.dehydrated!==null?(Gt(Jt,Jt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?Qp(n,i,a):(Gt(Jt,Jt.current&1),n=er(n,i,a),n!==null?n.sibling:null);Gt(Jt,Jt.current&1);break;case 19:if(u=(a&i.childLanes)!==0,(n.flags&128)!==0){if(u)return tm(n,i,a);i.flags|=128}if(f=i.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),Gt(Jt,Jt.current),u)break;return null;case 22:case 23:return i.lanes=0,jp(n,i,a)}return er(n,i,a)}var nm,Xc,im,rm;nm=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Xc=function(){},im=function(n,i,a,u){var f=n.memoizedProps;if(f!==u){n=i.stateNode,Jr(Ui.current);var m=null;switch(a){case"input":f=st(n,f),u=st(n,u),m=[];break;case"select":f=Q({},f,{value:void 0}),u=Q({},u,{value:void 0}),m=[];break;case"textarea":f=vn(n,f),u=vn(n,u),m=[];break;default:typeof f.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=zo)}me(a,u);var T;a=null;for(ce in f)if(!u.hasOwnProperty(ce)&&f.hasOwnProperty(ce)&&f[ce]!=null)if(ce==="style"){var B=f[ce];for(T in B)B.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else ce!=="dangerouslySetInnerHTML"&&ce!=="children"&&ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&ce!=="autoFocus"&&(o.hasOwnProperty(ce)?m||(m=[]):(m=m||[]).push(ce,null));for(ce in u){var W=u[ce];if(B=f?.[ce],u.hasOwnProperty(ce)&&W!==B&&(W!=null||B!=null))if(ce==="style")if(B){for(T in B)!B.hasOwnProperty(T)||W&&W.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in W)W.hasOwnProperty(T)&&B[T]!==W[T]&&(a||(a={}),a[T]=W[T])}else a||(m||(m=[]),m.push(ce,a)),a=W;else ce==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,B=B?B.__html:void 0,W!=null&&B!==W&&(m=m||[]).push(ce,W)):ce==="children"?typeof W!="string"&&typeof W!="number"||(m=m||[]).push(ce,""+W):ce!=="suppressContentEditableWarning"&&ce!=="suppressHydrationWarning"&&(o.hasOwnProperty(ce)?(W!=null&&ce==="onScroll"&&Xt("scroll",n),m||B===W||(m=[])):(m=m||[]).push(ce,W))}a&&(m=m||[]).push("style",a);var ce=m;(i.updateQueue=ce)&&(i.flags|=4)}},rm=function(n,i,a,u){a!==u&&(i.flags|=4)};function Wa(n,i){if(!Zt)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var u=null;a!==null;)a.alternate!==null&&(u=a),a=a.sibling;u===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Ln(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,u=0;if(i)for(var f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags&14680064,u|=f.flags&14680064,f.return=n,f=f.sibling;else for(f=n.child;f!==null;)a|=f.lanes|f.childLanes,u|=f.subtreeFlags,u|=f.flags,f.return=n,f=f.sibling;return n.subtreeFlags|=u,n.childLanes=a,i}function cv(n,i,a){var u=i.pendingProps;switch(hc(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ln(i),null;case 1:return Wn(i.type)&&Go(),Ln(i),null;case 3:return u=i.stateNode,Us(),Yt(Vn),Yt(Cn),Ac(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(qo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,vi!==null&&(nf(vi),vi=null))),Xc(n,i),Ln(i),null;case 5:wc(i);var f=Jr(Ba.current);if(a=i.type,n!==null&&i.stateNode!=null)im(n,i,a,u,f),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!u){if(i.stateNode===null)throw Error(t(166));return Ln(i),null}if(n=Jr(Ui.current),qo(i)){u=i.stateNode,a=i.type;var m=i.memoizedProps;switch(u[Ii]=i,u[Ia]=m,n=(i.mode&1)!==0,a){case"dialog":Xt("cancel",u),Xt("close",u);break;case"iframe":case"object":case"embed":Xt("load",u);break;case"video":case"audio":for(f=0;f<La.length;f++)Xt(La[f],u);break;case"source":Xt("error",u);break;case"img":case"image":case"link":Xt("error",u),Xt("load",u);break;case"details":Xt("toggle",u);break;case"input":$t(u,m),Xt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!m.multiple},Xt("invalid",u);break;case"textarea":He(u,m),Xt("invalid",u)}me(a,m),f=null;for(var T in m)if(m.hasOwnProperty(T)){var B=m[T];T==="children"?typeof B=="string"?u.textContent!==B&&(m.suppressHydrationWarning!==!0&&Bo(u.textContent,B,n),f=["children",B]):typeof B=="number"&&u.textContent!==""+B&&(m.suppressHydrationWarning!==!0&&Bo(u.textContent,B,n),f=["children",""+B]):o.hasOwnProperty(T)&&B!=null&&T==="onScroll"&&Xt("scroll",u)}switch(a){case"input":Fe(u),Ut(u,m,!0);break;case"textarea":Fe(u),ht(u);break;case"select":case"option":break;default:typeof m.onClick=="function"&&(u.onclick=zo)}u=f,i.updateQueue=u,u!==null&&(i.flags|=4)}else{T=f.nodeType===9?f:f.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=rt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=T.createElement(a,{is:u.is}):(n=T.createElement(a),a==="select"&&(T=n,u.multiple?T.multiple=!0:u.size&&(T.size=u.size))):n=T.createElementNS(n,a),n[Ii]=i,n[Ia]=u,nm(n,i,!1,!1),i.stateNode=n;e:{switch(T=be(a,u),a){case"dialog":Xt("cancel",n),Xt("close",n),f=u;break;case"iframe":case"object":case"embed":Xt("load",n),f=u;break;case"video":case"audio":for(f=0;f<La.length;f++)Xt(La[f],n);f=u;break;case"source":Xt("error",n),f=u;break;case"img":case"image":case"link":Xt("error",n),Xt("load",n),f=u;break;case"details":Xt("toggle",n),f=u;break;case"input":$t(n,u),f=st(n,u),Xt("invalid",n);break;case"option":f=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},f=Q({},u,{value:void 0}),Xt("invalid",n);break;case"textarea":He(n,u),f=vn(n,u),Xt("invalid",n);break;default:f=u}me(a,f),B=f;for(m in B)if(B.hasOwnProperty(m)){var W=B[m];m==="style"?J(n,W):m==="dangerouslySetInnerHTML"?(W=W?W.__html:void 0,W!=null&&xt(n,W)):m==="children"?typeof W=="string"?(a!=="textarea"||W!=="")&&Ye(n,W):typeof W=="number"&&Ye(n,""+W):m!=="suppressContentEditableWarning"&&m!=="suppressHydrationWarning"&&m!=="autoFocus"&&(o.hasOwnProperty(m)?W!=null&&m==="onScroll"&&Xt("scroll",n):W!=null&&I(n,m,W,T))}switch(a){case"input":Fe(n),Ut(n,u,!1);break;case"textarea":Fe(n),ht(n);break;case"option":u.value!=null&&n.setAttribute("value",""+xe(u.value));break;case"select":n.multiple=!!u.multiple,m=u.value,m!=null?Vt(n,!!u.multiple,m,!1):u.defaultValue!=null&&Vt(n,!!u.multiple,u.defaultValue,!0);break;default:typeof f.onClick=="function"&&(n.onclick=zo)}switch(a){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Ln(i),null;case 6:if(n&&i.stateNode!=null)rm(n,i,n.memoizedProps,u);else{if(typeof u!="string"&&i.stateNode===null)throw Error(t(166));if(a=Jr(Ba.current),Jr(Ui.current),qo(i)){if(u=i.stateNode,a=i.memoizedProps,u[Ii]=i,(m=u.nodeValue!==a)&&(n=Qn,n!==null))switch(n.tag){case 3:Bo(u.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Bo(u.nodeValue,a,(n.mode&1)!==0)}m&&(i.flags|=4)}else u=(a.nodeType===9?a:a.ownerDocument).createTextNode(u),u[Ii]=i,i.stateNode=u}return Ln(i),null;case 13:if(Yt(Jt),u=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Zt&&ei!==null&&(i.mode&1)!==0&&(i.flags&128)===0)op(),Ls(),i.flags|=98560,m=!1;else if(m=qo(i),u!==null&&u.dehydrated!==null){if(n===null){if(!m)throw Error(t(318));if(m=i.memoizedState,m=m!==null?m.dehydrated:null,!m)throw Error(t(317));m[Ii]=i}else Ls(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Ln(i),m=!1}else vi!==null&&(nf(vi),vi=null),m=!0;if(!m)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Jt.current&1)!==0?pn===0&&(pn=3):af())),i.updateQueue!==null&&(i.flags|=4),Ln(i),null);case 4:return Us(),Xc(n,i),n===null&&Da(i.stateNode.containerInfo),Ln(i),null;case 10:return xc(i.type._context),Ln(i),null;case 17:return Wn(i.type)&&Go(),Ln(i),null;case 19:if(Yt(Jt),m=i.memoizedState,m===null)return Ln(i),null;if(u=(i.flags&128)!==0,T=m.rendering,T===null)if(u)Wa(m,!1);else{if(pn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Qo(n),T!==null){for(i.flags|=128,Wa(m,!1),u=T.updateQueue,u!==null&&(i.updateQueue=u,i.flags|=4),i.subtreeFlags=0,u=a,a=i.child;a!==null;)m=a,n=u,m.flags&=14680066,T=m.alternate,T===null?(m.childLanes=0,m.lanes=n,m.child=null,m.subtreeFlags=0,m.memoizedProps=null,m.memoizedState=null,m.updateQueue=null,m.dependencies=null,m.stateNode=null):(m.childLanes=T.childLanes,m.lanes=T.lanes,m.child=T.child,m.subtreeFlags=0,m.deletions=null,m.memoizedProps=T.memoizedProps,m.memoizedState=T.memoizedState,m.updateQueue=T.updateQueue,m.type=T.type,n=T.dependencies,m.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return Gt(Jt,Jt.current&1|2),i.child}n=n.sibling}m.tail!==null&&Kt()>Bs&&(i.flags|=128,u=!0,Wa(m,!1),i.lanes=4194304)}else{if(!u)if(n=Qo(T),n!==null){if(i.flags|=128,u=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),Wa(m,!0),m.tail===null&&m.tailMode==="hidden"&&!T.alternate&&!Zt)return Ln(i),null}else 2*Kt()-m.renderingStartTime>Bs&&a!==1073741824&&(i.flags|=128,u=!0,Wa(m,!1),i.lanes=4194304);m.isBackwards?(T.sibling=i.child,i.child=T):(a=m.last,a!==null?a.sibling=T:i.child=T,m.last=T)}return m.tail!==null?(i=m.tail,m.rendering=i,m.tail=i.sibling,m.renderingStartTime=Kt(),i.sibling=null,a=Jt.current,Gt(Jt,u?a&1|2:a&1),i):(Ln(i),null);case 22:case 23:return sf(),u=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(i.flags|=8192),u&&(i.mode&1)!==0?(ti&1073741824)!==0&&(Ln(i),i.subtreeFlags&6&&(i.flags|=8192)):Ln(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function fv(n,i){switch(hc(i),i.tag){case 1:return Wn(i.type)&&Go(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Us(),Yt(Vn),Yt(Cn),Ac(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return wc(i),null;case 13:if(Yt(Jt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ls()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Yt(Jt),null;case 4:return Us(),null;case 10:return xc(i.type._context),null;case 22:case 23:return sf(),null;case 24:return null;default:return null}}var ll=!1,Dn=!1,dv=typeof WeakSet=="function"?WeakSet:Set,qe=null;function Os(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(u){rn(n,i,u)}else a.current=null}function Yc(n,i,a){try{a()}catch(u){rn(n,i,u)}}var sm=!1;function hv(n,i){if(rc=bo,n=Oh(),Ku(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var u=a.getSelection&&a.getSelection();if(u&&u.rangeCount!==0){a=u.anchorNode;var f=u.anchorOffset,m=u.focusNode;u=u.focusOffset;try{a.nodeType,m.nodeType}catch{a=null;break e}var T=0,B=-1,W=-1,ce=0,Te=0,Ae=n,we=null;t:for(;;){for(var We;Ae!==a||f!==0&&Ae.nodeType!==3||(B=T+f),Ae!==m||u!==0&&Ae.nodeType!==3||(W=T+u),Ae.nodeType===3&&(T+=Ae.nodeValue.length),(We=Ae.firstChild)!==null;)we=Ae,Ae=We;for(;;){if(Ae===n)break t;if(we===a&&++ce===f&&(B=T),we===m&&++Te===u&&(W=T),(We=Ae.nextSibling)!==null)break;Ae=we,we=Ae.parentNode}Ae=We}a=B===-1||W===-1?null:{start:B,end:W}}else a=null}a=a||{start:0,end:0}}else a=null;for(sc={focusedElem:n,selectionRange:a},bo=!1,qe=i;qe!==null;)if(i=qe,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,qe=n;else for(;qe!==null;){i=qe;try{var Ke=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Ke!==null){var Qe=Ke.memoizedProps,an=Ke.memoizedState,ae=i.stateNode,q=ae.getSnapshotBeforeUpdate(i.elementType===i.type?Qe:xi(i.type,Qe),an);ae.__reactInternalSnapshotBeforeUpdate=q}break;case 3:var ue=i.stateNode.containerInfo;ue.nodeType===1?ue.textContent="":ue.nodeType===9&&ue.documentElement&&ue.removeChild(ue.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Le){rn(i,i.return,Le)}if(n=i.sibling,n!==null){n.return=i.return,qe=n;break}qe=i.return}return Ke=sm,sm=!1,Ke}function Xa(n,i,a){var u=i.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var f=u=u.next;do{if((f.tag&n)===n){var m=f.destroy;f.destroy=void 0,m!==void 0&&Yc(i,a,m)}f=f.next}while(f!==u)}}function ul(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var u=a.create;a.destroy=u()}a=a.next}while(a!==i)}}function qc(n){var i=n.ref;if(i!==null){var a=n.stateNode;n.tag,n=a,typeof i=="function"?i(n):i.current=n}}function am(n){var i=n.alternate;i!==null&&(n.alternate=null,am(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ii],delete i[Ia],delete i[uc],delete i[$_],delete i[K_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function om(n){return n.tag===5||n.tag===3||n.tag===4}function lm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||om(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function jc(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=zo));else if(u!==4&&(n=n.child,n!==null))for(jc(n,i,a),n=n.sibling;n!==null;)jc(n,i,a),n=n.sibling}function $c(n,i,a){var u=n.tag;if(u===5||u===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for($c(n,i,a),n=n.sibling;n!==null;)$c(n,i,a),n=n.sibling}var En=null,yi=!1;function br(n,i,a){for(a=a.child;a!==null;)um(n,i,a),a=a.sibling}function um(n,i,a){if(le&&typeof le.onCommitFiberUnmount=="function")try{le.onCommitFiberUnmount(V,a)}catch{}switch(a.tag){case 5:Dn||Os(a,i);case 6:var u=En,f=yi;En=null,br(n,i,a),En=u,yi=f,En!==null&&(yi?(n=En,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):En.removeChild(a.stateNode));break;case 18:En!==null&&(yi?(n=En,a=a.stateNode,n.nodeType===8?lc(n.parentNode,a):n.nodeType===1&&lc(n,a),Ea(n)):lc(En,a.stateNode));break;case 4:u=En,f=yi,En=a.stateNode.containerInfo,yi=!0,br(n,i,a),En=u,yi=f;break;case 0:case 11:case 14:case 15:if(!Dn&&(u=a.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){f=u=u.next;do{var m=f,T=m.destroy;m=m.tag,T!==void 0&&((m&2)!==0||(m&4)!==0)&&Yc(a,i,T),f=f.next}while(f!==u)}br(n,i,a);break;case 1:if(!Dn&&(Os(a,i),u=a.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=a.memoizedProps,u.state=a.memoizedState,u.componentWillUnmount()}catch(B){rn(a,i,B)}br(n,i,a);break;case 21:br(n,i,a);break;case 22:a.mode&1?(Dn=(u=Dn)||a.memoizedState!==null,br(n,i,a),Dn=u):br(n,i,a);break;default:br(n,i,a)}}function cm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new dv),i.forEach(function(u){var f=Mv.bind(null,n,u);a.has(u)||(a.add(u),u.then(f,f))})}}function Si(n,i){var a=i.deletions;if(a!==null)for(var u=0;u<a.length;u++){var f=a[u];try{var m=n,T=i,B=T;e:for(;B!==null;){switch(B.tag){case 5:En=B.stateNode,yi=!1;break e;case 3:En=B.stateNode.containerInfo,yi=!0;break e;case 4:En=B.stateNode.containerInfo,yi=!0;break e}B=B.return}if(En===null)throw Error(t(160));um(m,T,f),En=null,yi=!1;var W=f.alternate;W!==null&&(W.return=null),f.return=null}catch(ce){rn(f,i,ce)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)fm(i,n),i=i.sibling}function fm(n,i){var a=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Si(i,n),Oi(n),u&4){try{Xa(3,n,n.return),ul(3,n)}catch(Qe){rn(n,n.return,Qe)}try{Xa(5,n,n.return)}catch(Qe){rn(n,n.return,Qe)}}break;case 1:Si(i,n),Oi(n),u&512&&a!==null&&Os(a,a.return);break;case 5:if(Si(i,n),Oi(n),u&512&&a!==null&&Os(a,a.return),n.flags&32){var f=n.stateNode;try{Ye(f,"")}catch(Qe){rn(n,n.return,Qe)}}if(u&4&&(f=n.stateNode,f!=null)){var m=n.memoizedProps,T=a!==null?a.memoizedProps:m,B=n.type,W=n.updateQueue;if(n.updateQueue=null,W!==null)try{B==="input"&&m.type==="radio"&&m.name!=null&&It(f,m),be(B,T);var ce=be(B,m);for(T=0;T<W.length;T+=2){var Te=W[T],Ae=W[T+1];Te==="style"?J(f,Ae):Te==="dangerouslySetInnerHTML"?xt(f,Ae):Te==="children"?Ye(f,Ae):I(f,Te,Ae,ce)}switch(B){case"input":un(f,m);break;case"textarea":z(f,m);break;case"select":var we=f._wrapperState.wasMultiple;f._wrapperState.wasMultiple=!!m.multiple;var We=m.value;We!=null?Vt(f,!!m.multiple,We,!1):we!==!!m.multiple&&(m.defaultValue!=null?Vt(f,!!m.multiple,m.defaultValue,!0):Vt(f,!!m.multiple,m.multiple?[]:"",!1))}f[Ia]=m}catch(Qe){rn(n,n.return,Qe)}}break;case 6:if(Si(i,n),Oi(n),u&4){if(n.stateNode===null)throw Error(t(162));f=n.stateNode,m=n.memoizedProps;try{f.nodeValue=m}catch(Qe){rn(n,n.return,Qe)}}break;case 3:if(Si(i,n),Oi(n),u&4&&a!==null&&a.memoizedState.isDehydrated)try{Ea(i.containerInfo)}catch(Qe){rn(n,n.return,Qe)}break;case 4:Si(i,n),Oi(n);break;case 13:Si(i,n),Oi(n),f=n.child,f.flags&8192&&(m=f.memoizedState!==null,f.stateNode.isHidden=m,!m||f.alternate!==null&&f.alternate.memoizedState!==null||(Jc=Kt())),u&4&&cm(n);break;case 22:if(Te=a!==null&&a.memoizedState!==null,n.mode&1?(Dn=(ce=Dn)||Te,Si(i,n),Dn=ce):Si(i,n),Oi(n),u&8192){if(ce=n.memoizedState!==null,(n.stateNode.isHidden=ce)&&!Te&&(n.mode&1)!==0)for(qe=n,Te=n.child;Te!==null;){for(Ae=qe=Te;qe!==null;){switch(we=qe,We=we.child,we.tag){case 0:case 11:case 14:case 15:Xa(4,we,we.return);break;case 1:Os(we,we.return);var Ke=we.stateNode;if(typeof Ke.componentWillUnmount=="function"){u=we,a=we.return;try{i=u,Ke.props=i.memoizedProps,Ke.state=i.memoizedState,Ke.componentWillUnmount()}catch(Qe){rn(u,a,Qe)}}break;case 5:Os(we,we.return);break;case 22:if(we.memoizedState!==null){pm(Ae);continue}}We!==null?(We.return=we,qe=We):pm(Ae)}Te=Te.sibling}e:for(Te=null,Ae=n;;){if(Ae.tag===5){if(Te===null){Te=Ae;try{f=Ae.stateNode,ce?(m=f.style,typeof m.setProperty=="function"?m.setProperty("display","none","important"):m.display="none"):(B=Ae.stateNode,W=Ae.memoizedProps.style,T=W!=null&&W.hasOwnProperty("display")?W.display:null,B.style.display=w("display",T))}catch(Qe){rn(n,n.return,Qe)}}}else if(Ae.tag===6){if(Te===null)try{Ae.stateNode.nodeValue=ce?"":Ae.memoizedProps}catch(Qe){rn(n,n.return,Qe)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===n)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===n)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===n)break e;Te===Ae&&(Te=null),Ae=Ae.return}Te===Ae&&(Te=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:Si(i,n),Oi(n),u&4&&cm(n);break;case 21:break;default:Si(i,n),Oi(n)}}function Oi(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(om(a)){var u=a;break e}a=a.return}throw Error(t(160))}switch(u.tag){case 5:var f=u.stateNode;u.flags&32&&(Ye(f,""),u.flags&=-33);var m=lm(n);$c(n,m,f);break;case 3:case 4:var T=u.stateNode.containerInfo,B=lm(n);jc(n,B,T);break;default:throw Error(t(161))}}catch(W){rn(n,n.return,W)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function pv(n,i,a){qe=n,dm(n)}function dm(n,i,a){for(var u=(n.mode&1)!==0;qe!==null;){var f=qe,m=f.child;if(f.tag===22&&u){var T=f.memoizedState!==null||ll;if(!T){var B=f.alternate,W=B!==null&&B.memoizedState!==null||Dn;B=ll;var ce=Dn;if(ll=T,(Dn=W)&&!ce)for(qe=f;qe!==null;)T=qe,W=T.child,T.tag===22&&T.memoizedState!==null?mm(f):W!==null?(W.return=T,qe=W):mm(f);for(;m!==null;)qe=m,dm(m),m=m.sibling;qe=f,ll=B,Dn=ce}hm(n)}else(f.subtreeFlags&8772)!==0&&m!==null?(m.return=f,qe=m):hm(n)}}function hm(n){for(;qe!==null;){var i=qe;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Dn||ul(5,i);break;case 1:var u=i.stateNode;if(i.flags&4&&!Dn)if(a===null)u.componentDidMount();else{var f=i.elementType===i.type?a.memoizedProps:xi(i.type,a.memoizedProps);u.componentDidUpdate(f,a.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var m=i.updateQueue;m!==null&&pp(i,m,u);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}pp(i,T,a)}break;case 5:var B=i.stateNode;if(a===null&&i.flags&4){a=B;var W=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":W.autoFocus&&a.focus();break;case"img":W.src&&(a.src=W.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ce=i.alternate;if(ce!==null){var Te=ce.memoizedState;if(Te!==null){var Ae=Te.dehydrated;Ae!==null&&Ea(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Dn||i.flags&512&&qc(i)}catch(we){rn(i,i.return,we)}}if(i===n){qe=null;break}if(a=i.sibling,a!==null){a.return=i.return,qe=a;break}qe=i.return}}function pm(n){for(;qe!==null;){var i=qe;if(i===n){qe=null;break}var a=i.sibling;if(a!==null){a.return=i.return,qe=a;break}qe=i.return}}function mm(n){for(;qe!==null;){var i=qe;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{ul(4,i)}catch(W){rn(i,a,W)}break;case 1:var u=i.stateNode;if(typeof u.componentDidMount=="function"){var f=i.return;try{u.componentDidMount()}catch(W){rn(i,f,W)}}var m=i.return;try{qc(i)}catch(W){rn(i,m,W)}break;case 5:var T=i.return;try{qc(i)}catch(W){rn(i,T,W)}}}catch(W){rn(i,i.return,W)}if(i===n){qe=null;break}var B=i.sibling;if(B!==null){B.return=i.return,qe=B;break}qe=i.return}}var mv=Math.ceil,cl=P.ReactCurrentDispatcher,Kc=P.ReactCurrentOwner,ci=P.ReactCurrentBatchConfig,Ct=0,yn=null,on=null,wn=0,ti=0,ks=Er(0),pn=0,Ya=null,es=0,fl=0,Zc=0,qa=null,Yn=null,Jc=0,Bs=1/0,tr=null,dl=!1,Qc=null,Cr=null,hl=!1,Pr=null,pl=0,ja=0,ef=null,ml=-1,gl=0;function Bn(){return(Ct&6)!==0?Kt():ml!==-1?ml:ml=Kt()}function Lr(n){return(n.mode&1)===0?1:(Ct&2)!==0&&wn!==0?wn&-wn:J_.transition!==null?(gl===0&&(gl=Ot()),gl):(n=tt,n!==0||(n=window.event,n=n===void 0?16:_h(n.type)),n)}function Mi(n,i,a,u){if(50<ja)throw ja=0,ef=null,Error(t(185));tn(n,a,u),((Ct&2)===0||n!==yn)&&(n===yn&&((Ct&2)===0&&(fl|=a),pn===4&&Dr(n,wn)),qn(n,u),a===1&&Ct===0&&(i.mode&1)===0&&(Bs=Kt()+500,Wo&&Tr()))}function qn(n,i){var a=n.callbackNode;Mt(n,i);var u=St(n,n===yn?wn:0);if(u===0)a!==null&&va(a),n.callbackNode=null,n.callbackPriority=0;else if(i=u&-u,n.callbackPriority!==i){if(a!=null&&va(a),i===1)n.tag===0?Z_(_m.bind(null,n)):np(_m.bind(null,n)),q_(function(){(Ct&6)===0&&Tr()}),a=null;else{switch(Di(u)){case 1:a=xa;break;case 4:a=To;break;case 16:a=vs;break;case 536870912:a=A;break;default:a=vs}a=Tm(a,gm.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function gm(n,i){if(ml=-1,gl=0,(Ct&6)!==0)throw Error(t(327));var a=n.callbackNode;if(zs()&&n.callbackNode!==a)return null;var u=St(n,n===yn?wn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||i)i=_l(n,u);else{i=u;var f=Ct;Ct|=2;var m=xm();(yn!==n||wn!==i)&&(tr=null,Bs=Kt()+500,ns(n,i));do try{vv();break}catch(B){vm(n,B)}while(!0);vc(),cl.current=m,Ct=f,on!==null?i=0:(yn=null,wn=0,i=pn)}if(i!==0){if(i===2&&(f=Ht(n),f!==0&&(u=f,i=tf(n,f))),i===1)throw a=Ya,ns(n,0),Dr(n,u),qn(n,Kt()),a;if(i===6)Dr(n,u);else{if(f=n.current.alternate,(u&30)===0&&!gv(f)&&(i=_l(n,u),i===2&&(m=Ht(n),m!==0&&(u=m,i=tf(n,m))),i===1))throw a=Ya,ns(n,0),Dr(n,u),qn(n,Kt()),a;switch(n.finishedWork=f,n.finishedLanes=u,i){case 0:case 1:throw Error(t(345));case 2:is(n,Yn,tr);break;case 3:if(Dr(n,u),(u&130023424)===u&&(i=Jc+500-Kt(),10<i)){if(St(n,0)!==0)break;if(f=n.suspendedLanes,(f&u)!==u){Bn(),n.pingedLanes|=n.suspendedLanes&f;break}n.timeoutHandle=oc(is.bind(null,n,Yn,tr),i);break}is(n,Yn,tr);break;case 4:if(Dr(n,u),(u&4194240)===u)break;for(i=n.eventTimes,f=-1;0<u;){var T=31-ie(u);m=1<<T,T=i[T],T>f&&(f=T),u&=~m}if(u=f,u=Kt()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*mv(u/1960))-u,10<u){n.timeoutHandle=oc(is.bind(null,n,Yn,tr),u);break}is(n,Yn,tr);break;case 5:is(n,Yn,tr);break;default:throw Error(t(329))}}}return qn(n,Kt()),n.callbackNode===a?gm.bind(null,n):null}function tf(n,i){var a=qa;return n.current.memoizedState.isDehydrated&&(ns(n,i).flags|=256),n=_l(n,i),n!==2&&(i=Yn,Yn=a,i!==null&&nf(i)),n}function nf(n){Yn===null?Yn=n:Yn.push.apply(Yn,n)}function gv(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var u=0;u<a.length;u++){var f=a[u],m=f.getSnapshot;f=f.value;try{if(!_i(m(),f))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Dr(n,i){for(i&=~Zc,i&=~fl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ie(i),u=1<<a;n[a]=-1,i&=~u}}function _m(n){if((Ct&6)!==0)throw Error(t(327));zs();var i=St(n,0);if((i&1)===0)return qn(n,Kt()),null;var a=_l(n,i);if(n.tag!==0&&a===2){var u=Ht(n);u!==0&&(i=u,a=tf(n,u))}if(a===1)throw a=Ya,ns(n,0),Dr(n,i),qn(n,Kt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,is(n,Yn,tr),qn(n,Kt()),null}function rf(n,i){var a=Ct;Ct|=1;try{return n(i)}finally{Ct=a,Ct===0&&(Bs=Kt()+500,Wo&&Tr())}}function ts(n){Pr!==null&&Pr.tag===0&&(Ct&6)===0&&zs();var i=Ct;Ct|=1;var a=ci.transition,u=tt;try{if(ci.transition=null,tt=1,n)return n()}finally{tt=u,ci.transition=a,Ct=i,(Ct&6)===0&&Tr()}}function sf(){ti=ks.current,Yt(ks)}function ns(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,Y_(a)),on!==null)for(a=on.return;a!==null;){var u=a;switch(hc(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&Go();break;case 3:Us(),Yt(Vn),Yt(Cn),Ac();break;case 5:wc(u);break;case 4:Us();break;case 13:Yt(Jt);break;case 19:Yt(Jt);break;case 10:xc(u.type._context);break;case 22:case 23:sf()}a=a.return}if(yn=n,on=n=Nr(n.current,null),wn=ti=i,pn=0,Ya=null,Zc=fl=es=0,Yn=qa=null,Zr!==null){for(i=0;i<Zr.length;i++)if(a=Zr[i],u=a.interleaved,u!==null){a.interleaved=null;var f=u.next,m=a.pending;if(m!==null){var T=m.next;m.next=f,u.next=T}a.pending=u}Zr=null}return n}function vm(n,i){do{var a=on;try{if(vc(),el.current=rl,tl){for(var u=Qt.memoizedState;u!==null;){var f=u.queue;f!==null&&(f.pending=null),u=u.next}tl=!1}if(Qr=0,xn=hn=Qt=null,za=!1,Ha=0,Kc.current=null,a===null||a.return===null){pn=1,Ya=i,on=null;break}e:{var m=n,T=a.return,B=a,W=i;if(i=wn,B.flags|=32768,W!==null&&typeof W=="object"&&typeof W.then=="function"){var ce=W,Te=B,Ae=Te.tag;if((Te.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var we=Te.alternate;we?(Te.updateQueue=we.updateQueue,Te.memoizedState=we.memoizedState,Te.lanes=we.lanes):(Te.updateQueue=null,Te.memoizedState=null)}var We=Vp(T);if(We!==null){We.flags&=-257,Wp(We,T,B,m,i),We.mode&1&&Gp(m,ce,i),i=We,W=ce;var Ke=i.updateQueue;if(Ke===null){var Qe=new Set;Qe.add(W),i.updateQueue=Qe}else Ke.add(W);break e}else{if((i&1)===0){Gp(m,ce,i),af();break e}W=Error(t(426))}}else if(Zt&&B.mode&1){var an=Vp(T);if(an!==null){(an.flags&65536)===0&&(an.flags|=256),Wp(an,T,B,m,i),gc(Fs(W,B));break e}}m=W=Fs(W,B),pn!==4&&(pn=2),qa===null?qa=[m]:qa.push(m),m=T;do{switch(m.tag){case 3:m.flags|=65536,i&=-i,m.lanes|=i;var ae=zp(m,W,i);hp(m,ae);break e;case 1:B=W;var q=m.type,ue=m.stateNode;if((m.flags&128)===0&&(typeof q.getDerivedStateFromError=="function"||ue!==null&&typeof ue.componentDidCatch=="function"&&(Cr===null||!Cr.has(ue)))){m.flags|=65536,i&=-i,m.lanes|=i;var Le=Hp(m,B,i);hp(m,Le);break e}}m=m.return}while(m!==null)}Sm(a)}catch(nt){i=nt,on===a&&a!==null&&(on=a=a.return);continue}break}while(!0)}function xm(){var n=cl.current;return cl.current=rl,n===null?rl:n}function af(){(pn===0||pn===3||pn===2)&&(pn=4),yn===null||(es&268435455)===0&&(fl&268435455)===0||Dr(yn,wn)}function _l(n,i){var a=Ct;Ct|=2;var u=xm();(yn!==n||wn!==i)&&(tr=null,ns(n,i));do try{_v();break}catch(f){vm(n,f)}while(!0);if(vc(),Ct=a,cl.current=u,on!==null)throw Error(t(261));return yn=null,wn=0,pn}function _v(){for(;on!==null;)ym(on)}function vv(){for(;on!==null&&!Yr();)ym(on)}function ym(n){var i=wm(n.alternate,n,ti);n.memoizedProps=n.pendingProps,i===null?Sm(n):on=i,Kc.current=null}function Sm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=cv(a,i,ti),a!==null){on=a;return}}else{if(a=fv(a,i),a!==null){a.flags&=32767,on=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{pn=6,on=null;return}}if(i=i.sibling,i!==null){on=i;return}on=i=n}while(i!==null);pn===0&&(pn=5)}function is(n,i,a){var u=tt,f=ci.transition;try{ci.transition=null,tt=1,xv(n,i,a,u)}finally{ci.transition=f,tt=u}return null}function xv(n,i,a,u){do zs();while(Pr!==null);if((Ct&6)!==0)throw Error(t(327));a=n.finishedWork;var f=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var m=a.lanes|a.childLanes;if($e(n,m),n===yn&&(on=yn=null,wn=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||hl||(hl=!0,Tm(vs,function(){return zs(),null})),m=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||m){m=ci.transition,ci.transition=null;var T=tt;tt=1;var B=Ct;Ct|=4,Kc.current=null,hv(n,a),fm(a,n),B_(sc),bo=!!rc,sc=rc=null,n.current=a,pv(a),ku(),Ct=B,tt=T,ci.transition=m}else n.current=a;if(hl&&(hl=!1,Pr=n,pl=f),m=n.pendingLanes,m===0&&(Cr=null),se(a.stateNode),qn(n,Kt()),i!==null)for(u=n.onRecoverableError,a=0;a<i.length;a++)f=i[a],u(f.value,{componentStack:f.stack,digest:f.digest});if(dl)throw dl=!1,n=Qc,Qc=null,n;return(pl&1)!==0&&n.tag!==0&&zs(),m=n.pendingLanes,(m&1)!==0?n===ef?ja++:(ja=0,ef=n):ja=0,Tr(),null}function zs(){if(Pr!==null){var n=Di(pl),i=ci.transition,a=tt;try{if(ci.transition=null,tt=16>n?16:n,Pr===null)var u=!1;else{if(n=Pr,Pr=null,pl=0,(Ct&6)!==0)throw Error(t(331));var f=Ct;for(Ct|=4,qe=n.current;qe!==null;){var m=qe,T=m.child;if((qe.flags&16)!==0){var B=m.deletions;if(B!==null){for(var W=0;W<B.length;W++){var ce=B[W];for(qe=ce;qe!==null;){var Te=qe;switch(Te.tag){case 0:case 11:case 15:Xa(8,Te,m)}var Ae=Te.child;if(Ae!==null)Ae.return=Te,qe=Ae;else for(;qe!==null;){Te=qe;var we=Te.sibling,We=Te.return;if(am(Te),Te===ce){qe=null;break}if(we!==null){we.return=We,qe=we;break}qe=We}}}var Ke=m.alternate;if(Ke!==null){var Qe=Ke.child;if(Qe!==null){Ke.child=null;do{var an=Qe.sibling;Qe.sibling=null,Qe=an}while(Qe!==null)}}qe=m}}if((m.subtreeFlags&2064)!==0&&T!==null)T.return=m,qe=T;else e:for(;qe!==null;){if(m=qe,(m.flags&2048)!==0)switch(m.tag){case 0:case 11:case 15:Xa(9,m,m.return)}var ae=m.sibling;if(ae!==null){ae.return=m.return,qe=ae;break e}qe=m.return}}var q=n.current;for(qe=q;qe!==null;){T=qe;var ue=T.child;if((T.subtreeFlags&2064)!==0&&ue!==null)ue.return=T,qe=ue;else e:for(T=q;qe!==null;){if(B=qe,(B.flags&2048)!==0)try{switch(B.tag){case 0:case 11:case 15:ul(9,B)}}catch(nt){rn(B,B.return,nt)}if(B===T){qe=null;break e}var Le=B.sibling;if(Le!==null){Le.return=B.return,qe=Le;break e}qe=B.return}}if(Ct=f,Tr(),le&&typeof le.onPostCommitFiberRoot=="function")try{le.onPostCommitFiberRoot(V,n)}catch{}u=!0}return u}finally{tt=a,ci.transition=i}}return!1}function Mm(n,i,a){i=Fs(a,i),i=zp(n,i,1),n=Rr(n,i,1),i=Bn(),n!==null&&(tn(n,1,i),qn(n,i))}function rn(n,i,a){if(n.tag===3)Mm(n,n,a);else for(;i!==null;){if(i.tag===3){Mm(i,n,a);break}else if(i.tag===1){var u=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Cr===null||!Cr.has(u))){n=Fs(a,n),n=Hp(i,n,1),i=Rr(i,n,1),n=Bn(),i!==null&&(tn(i,1,n),qn(i,n));break}}i=i.return}}function yv(n,i,a){var u=n.pingCache;u!==null&&u.delete(i),i=Bn(),n.pingedLanes|=n.suspendedLanes&a,yn===n&&(wn&a)===a&&(pn===4||pn===3&&(wn&130023424)===wn&&500>Kt()-Jc?ns(n,0):Zc|=a),qn(n,i)}function Em(n,i){i===0&&((n.mode&1)===0?i=1:(i=it,it<<=1,(it&130023424)===0&&(it=4194304)));var a=Bn();n=Ji(n,i),n!==null&&(tn(n,i,a),qn(n,a))}function Sv(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),Em(n,a)}function Mv(n,i){var a=0;switch(n.tag){case 13:var u=n.stateNode,f=n.memoizedState;f!==null&&(a=f.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(i),Em(n,a)}var wm;wm=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||Vn.current)Xn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Xn=!1,uv(n,i,a);Xn=(n.flags&131072)!==0}else Xn=!1,Zt&&(i.flags&1048576)!==0&&ip(i,Yo,i.index);switch(i.lanes=0,i.tag){case 2:var u=i.type;ol(n,i),n=i.pendingProps;var f=bs(i,Cn.current);Is(i,a),f=Cc(null,i,u,n,f,a);var m=Pc();return i.flags|=1,typeof f=="object"&&f!==null&&typeof f.render=="function"&&f.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Wn(u)?(m=!0,Vo(i)):m=!1,i.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,Mc(i),f.updater=sl,i.stateNode=f,f._reactInternals=i,Fc(i,u,n,a),i=zc(null,i,u,!0,m,a)):(i.tag=0,Zt&&m&&dc(i),kn(null,i,f,a),i=i.child),i;case 16:u=i.elementType;e:{switch(ol(n,i),n=i.pendingProps,f=u._init,u=f(u._payload),i.type=u,f=i.tag=wv(u),n=xi(u,n),f){case 0:i=Bc(null,i,u,n,a);break e;case 1:i=Kp(null,i,u,n,a);break e;case 11:i=Xp(null,i,u,n,a);break e;case 14:i=Yp(null,i,u,xi(u.type,n),a);break e}throw Error(t(306,u,""))}return i;case 0:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:xi(u,f),Bc(n,i,u,f,a);case 1:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:xi(u,f),Kp(n,i,u,f,a);case 3:e:{if(Zp(i),n===null)throw Error(t(387));u=i.pendingProps,m=i.memoizedState,f=m.element,dp(n,i),Jo(i,u,null,a);var T=i.memoizedState;if(u=T.element,m.isDehydrated)if(m={element:u,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=m,i.memoizedState=m,i.flags&256){f=Fs(Error(t(423)),i),i=Jp(n,i,u,a,f);break e}else if(u!==f){f=Fs(Error(t(424)),i),i=Jp(n,i,u,a,f);break e}else for(ei=Mr(i.stateNode.containerInfo.firstChild),Qn=i,Zt=!0,vi=null,a=cp(i,null,u,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ls(),u===f){i=er(n,i,a);break e}kn(n,i,u,a)}i=i.child}return i;case 5:return mp(i),n===null&&mc(i),u=i.type,f=i.pendingProps,m=n!==null?n.memoizedProps:null,T=f.children,ac(u,f)?T=null:m!==null&&ac(u,m)&&(i.flags|=32),$p(n,i),kn(n,i,T,a),i.child;case 6:return n===null&&mc(i),null;case 13:return Qp(n,i,a);case 4:return Ec(i,i.stateNode.containerInfo),u=i.pendingProps,n===null?i.child=Ds(i,null,u,a):kn(n,i,u,a),i.child;case 11:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:xi(u,f),Xp(n,i,u,f,a);case 7:return kn(n,i,i.pendingProps,a),i.child;case 8:return kn(n,i,i.pendingProps.children,a),i.child;case 12:return kn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(u=i.type._context,f=i.pendingProps,m=i.memoizedProps,T=f.value,Gt($o,u._currentValue),u._currentValue=T,m!==null)if(_i(m.value,T)){if(m.children===f.children&&!Vn.current){i=er(n,i,a);break e}}else for(m=i.child,m!==null&&(m.return=i);m!==null;){var B=m.dependencies;if(B!==null){T=m.child;for(var W=B.firstContext;W!==null;){if(W.context===u){if(m.tag===1){W=Qi(-1,a&-a),W.tag=2;var ce=m.updateQueue;if(ce!==null){ce=ce.shared;var Te=ce.pending;Te===null?W.next=W:(W.next=Te.next,Te.next=W),ce.pending=W}}m.lanes|=a,W=m.alternate,W!==null&&(W.lanes|=a),yc(m.return,a,i),B.lanes|=a;break}W=W.next}}else if(m.tag===10)T=m.type===i.type?null:m.child;else if(m.tag===18){if(T=m.return,T===null)throw Error(t(341));T.lanes|=a,B=T.alternate,B!==null&&(B.lanes|=a),yc(T,a,i),T=m.sibling}else T=m.child;if(T!==null)T.return=m;else for(T=m;T!==null;){if(T===i){T=null;break}if(m=T.sibling,m!==null){m.return=T.return,T=m;break}T=T.return}m=T}kn(n,i,f.children,a),i=i.child}return i;case 9:return f=i.type,u=i.pendingProps.children,Is(i,a),f=li(f),u=u(f),i.flags|=1,kn(n,i,u,a),i.child;case 14:return u=i.type,f=xi(u,i.pendingProps),f=xi(u.type,f),Yp(n,i,u,f,a);case 15:return qp(n,i,i.type,i.pendingProps,a);case 17:return u=i.type,f=i.pendingProps,f=i.elementType===u?f:xi(u,f),ol(n,i),i.tag=1,Wn(u)?(n=!0,Vo(i)):n=!1,Is(i,a),kp(i,u,f),Fc(i,u,f,a),zc(null,i,u,!0,n,a);case 19:return tm(n,i,a);case 22:return jp(n,i,a)}throw Error(t(156,i.tag))};function Tm(n,i){return _a(n,i)}function Ev(n,i,a,u){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function fi(n,i,a,u){return new Ev(n,i,a,u)}function of(n){return n=n.prototype,!(!n||!n.isReactComponent)}function wv(n){if(typeof n=="function")return of(n)?1:0;if(n!=null){if(n=n.$$typeof,n===F)return 11;if(n===re)return 14}return 2}function Nr(n,i){var a=n.alternate;return a===null?(a=fi(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function vl(n,i,a,u,f,m){var T=2;if(u=n,typeof n=="function")of(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case g:return rs(a.children,f,m,i);case R:T=8,f|=8;break;case G:return n=fi(12,a,i,f|2),n.elementType=G,n.lanes=m,n;case H:return n=fi(13,a,i,f),n.elementType=H,n.lanes=m,n;case ne:return n=fi(19,a,i,f),n.elementType=ne,n.lanes=m,n;case K:return xl(a,f,m,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case O:T=10;break e;case X:T=9;break e;case F:T=11;break e;case re:T=14;break e;case fe:T=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=fi(T,a,i,f),i.elementType=n,i.type=u,i.lanes=m,i}function rs(n,i,a,u){return n=fi(7,n,u,i),n.lanes=a,n}function xl(n,i,a,u){return n=fi(22,n,u,i),n.elementType=K,n.lanes=a,n.stateNode={isHidden:!1},n}function lf(n,i,a){return n=fi(6,n,null,i),n.lanes=a,n}function uf(n,i,a){return i=fi(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Tv(n,i,a,u,f){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Dt(0),this.expirationTimes=Dt(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Dt(0),this.identifierPrefix=u,this.onRecoverableError=f,this.mutableSourceEagerHydrationData=null}function cf(n,i,a,u,f,m,T,B,W){return n=new Tv(n,i,a,B,W),i===1?(i=1,m===!0&&(i|=8)):i=0,m=fi(3,null,null,i),n.current=m,m.stateNode=n,m.memoizedState={element:u,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},Mc(m),n}function Av(n,i,a){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:u==null?null:""+u,children:n,containerInfo:i,implementation:a}}function Am(n){if(!n)return wr;n=n._reactInternals;e:{if(Pi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Wn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(Wn(a))return ep(n,a,i)}return i}function Rm(n,i,a,u,f,m,T,B,W){return n=cf(a,u,!0,n,f,m,T,B,W),n.context=Am(null),a=n.current,u=Bn(),f=Lr(a),m=Qi(u,f),m.callback=i??null,Rr(a,m,f),n.current.lanes=f,tn(n,f,u),qn(n,u),n}function yl(n,i,a,u){var f=i.current,m=Bn(),T=Lr(f);return a=Am(a),i.context===null?i.context=a:i.pendingContext=a,i=Qi(m,T),i.payload={element:n},u=u===void 0?null:u,u!==null&&(i.callback=u),n=Rr(f,i,T),n!==null&&(Mi(n,f,T,m),Zo(n,f,T)),T}function Sl(n){return n=n.current,n.child?(n.child.tag===5,n.child.stateNode):null}function bm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function ff(n,i){bm(n,i),(n=n.alternate)&&bm(n,i)}function Rv(){return null}var Cm=typeof reportError=="function"?reportError:function(n){console.error(n)};function df(n){this._internalRoot=n}Ml.prototype.render=df.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));yl(n,i,null,null)},Ml.prototype.unmount=df.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;ts(function(){yl(null,n,null,null)}),i[ji]=null}};function Ml(n){this._internalRoot=n}Ml.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ni();n={blockedOn:null,target:n,priority:i};for(var a=0;a<xr.length&&i!==0&&i<xr[a].priority;a++);xr.splice(a,0,n),a===0&&mh(n)}};function hf(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function El(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function Pm(){}function bv(n,i,a,u,f){if(f){if(typeof u=="function"){var m=u;u=function(){var ce=Sl(T);m.call(ce)}}var T=Rm(i,u,n,0,null,!1,!1,"",Pm);return n._reactRootContainer=T,n[ji]=T.current,Da(n.nodeType===8?n.parentNode:n),ts(),T}for(;f=n.lastChild;)n.removeChild(f);if(typeof u=="function"){var B=u;u=function(){var ce=Sl(W);B.call(ce)}}var W=cf(n,0,!1,null,null,!1,!1,"",Pm);return n._reactRootContainer=W,n[ji]=W.current,Da(n.nodeType===8?n.parentNode:n),ts(function(){yl(i,W,a,u)}),W}function wl(n,i,a,u,f){var m=a._reactRootContainer;if(m){var T=m;if(typeof f=="function"){var B=f;f=function(){var W=Sl(T);B.call(W)}}yl(i,T,n,f)}else T=bv(a,i,n,f,u);return Sl(T)}fn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=ut(i.pendingLanes);a!==0&&(cn(i,a|1),qn(i,Kt()),(Ct&6)===0&&(Bs=Kt()+500,Tr()))}break;case 13:ts(function(){var u=Ji(n,1);if(u!==null){var f=Bn();Mi(u,n,1,f)}}),ff(n,1)}},_r=function(n){if(n.tag===13){var i=Ji(n,134217728);if(i!==null){var a=Bn();Mi(i,n,134217728,a)}ff(n,134217728)}},gi=function(n){if(n.tag===13){var i=Lr(n),a=Ji(n,i);if(a!==null){var u=Bn();Mi(a,n,i,u)}ff(n,i)}},Ni=function(){return tt},At=function(n,i){var a=tt;try{return tt=n,i()}finally{tt=a}},he=function(n,i,a){switch(i){case"input":if(un(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var u=a[i];if(u!==n&&u.form===n.form){var f=Ho(u);if(!f)throw Error(t(90));et(u),un(u,f)}}}break;case"textarea":z(n,a);break;case"select":i=a.value,i!=null&&Vt(n,!!a.multiple,i,!1)}},Me=rf,Ce=ts;var Cv={usingClientEntryPoint:!1,Events:[Ua,As,Ho,oe,ge,rf]},$a={findFiberByHostInstance:qr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Pv={bundleType:$a.bundleType,version:$a.version,rendererPackageName:$a.rendererPackageName,rendererConfig:$a.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:P.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=ga(n),n===null?null:n.stateNode},findFiberByHostInstance:$a.findFiberByHostInstance||Rv,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Tl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Tl.isDisabled&&Tl.supportsFiber)try{V=Tl.inject(Pv),le=Tl}catch{}}return jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Cv,jn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!hf(i))throw Error(t(200));return Av(n,i,null,a)},jn.createRoot=function(n,i){if(!hf(n))throw Error(t(299));var a=!1,u="",f=Cm;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(u=i.identifierPrefix),i.onRecoverableError!==void 0&&(f=i.onRecoverableError)),i=cf(n,1,!1,null,null,a,!1,u,f),n[ji]=i.current,Da(n.nodeType===8?n.parentNode:n),new df(i)},jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=ga(i),n=n===null?null:n.stateNode,n},jn.flushSync=function(n){return ts(n)},jn.hydrate=function(n,i,a){if(!El(i))throw Error(t(200));return wl(null,n,i,!0,a)},jn.hydrateRoot=function(n,i,a){if(!hf(n))throw Error(t(405));var u=a!=null&&a.hydratedSources||null,f=!1,m="",T=Cm;if(a!=null&&(a.unstable_strictMode===!0&&(f=!0),a.identifierPrefix!==void 0&&(m=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=Rm(i,null,n,1,a??null,f,!1,m,T),n[ji]=i.current,Da(n),u)for(n=0;n<u.length;n++)a=u[n],f=a._getVersion,f=f(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,f]:i.mutableSourceEagerHydrationData.push(a,f);return new Ml(i)},jn.render=function(n,i,a){if(!El(i))throw Error(t(200));return wl(null,n,i,!1,a)},jn.unmountComponentAtNode=function(n){if(!El(n))throw Error(t(40));return n._reactRootContainer?(ts(function(){wl(null,null,n,!1,function(){n._reactRootContainer=null,n[ji]=null})}),!0):!1},jn.unstable_batchedUpdates=rf,jn.unstable_renderSubtreeIntoContainer=function(n,i,a,u){if(!El(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return wl(n,i,a,!1,u)},jn.version="18.3.1-next-f1338f8080-20240426",jn}var km;function kv(){if(km)return gf.exports;km=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),gf.exports=Ov(),gf.exports}var Bm;function Bv(){if(Bm)return Al;Bm=1;var s=kv();return Al.createRoot=s.createRoot,Al.hydrateRoot=s.hydrateRoot,Al}var zv=Bv();const Hd="188",aa={ROTATE:0,DOLLY:1,PAN:2},sa={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Hv=0,zm=1,Gv=2,lu=1,Vv=2,lo=3,cs=0,Zn=1,Ri=2,oa=0,co=1,zr=2,Hm=3,Gm=4,Wv=5,ra=100,Xv=101,Yv=102,qv=103,jv=104,$v=200,Kv=201,Zv=202,Jv=203,i0=204,r0=205,Qv=206,ex=207,tx=208,nx=209,ix=210,rx=211,sx=212,ax=213,ox=214,Zf=0,Jf=1,Qf=2,mo=3,ed=4,td=5,nd=6,id=7,s0=0,lx=1,ux=2,fr=0,a0=1,o0=2,l0=3,Gd=4,u0=5,c0=6,f0=7,d0=300,Hr=301,fs=302,uu=303,cu=304,rd=1e3,cr=1001,sd=1002,sn=1003,xf=1004,Vm=1005,Gn=1006,cx=1007,ds=1008,si=1009,h0=1010,p0=1011,go=1012,Vd=1013,Yi=1014,pi=1015,qi=1016,Wd=1017,Xd=1018,ua=1020,m0=35902,g0=35899,_0=1021,v0=1022,Vi=1023,pr=1026,lr=1027,Yd=1028,qd=1029,hs=1030,jd=1031,$d=1033,fu=33776,du=33777,hu=33778,pu=33779,ad=35840,od=35841,ld=35842,ud=35843,cd=36196,fd=37492,dd=37496,hd=37488,pd=37489,_u=37490,md=37491,gd=37808,_d=37809,vd=37810,xd=37811,yd=37812,Sd=37813,Md=37814,Ed=37815,wd=37816,Td=37817,Ad=37818,Rd=37819,bd=37820,Cd=37821,Pd=36492,Ld=36494,Dd=36495,Nd=36283,Id=36284,vu=36285,Ud=36286,fx=3200,Fd=0,dx=1,Br="",ri="srgb",xu="srgb-linear",yu="linear",kt="srgb",yf=7680,hx=519,px=512,mx=513,gx=514,x0=515,_x=516,vx=517,y0=518,S0=519,M0=35044,Wm="300 es",bi=2e3,_o=2001;function xx(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Su(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function yx(){const s=Su("canvas");return s.style.display="block",s}const Xm={};function Mu(...s){const e="THREE."+s.shift();console.log(e,...s)}function E0(s){const e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function mt(...s){s=E0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Lt(...s){s=E0(s);const e="THREE."+s.shift();{const t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Ci(...s){const e=s.join(" ");e in Xm||(Xm[e]=!0,mt(...s))}function Sx(s,e,t){return new Promise(function(r,o){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:o();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}const Mx={[Zf]:Zf,[Qf]:nd,[ed]:ed,[mo]:td,[Jf]:Jf,[nd]:Qf,[id]:id,[td]:mo};class Gr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){const r=this._listeners;if(r===void 0)return;const o=r[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const r=t[e.type];if(r!==void 0){e.target=this;const o=r.slice(0);for(let l=0,c=o.length;l<c;l++)o[l].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ym=1234567;const fo=Math.PI/180,vo=180/Math.PI;function Vr(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function Kd(s,e){return(s%e+e)%e}function Ex(s,e,t,r,o){return r+(s-e)*(o-r)/(t-e)}function wx(s,e,t){return s!==e?(t-s)/(e-s):0}function ho(s,e,t){return(1-t)*s+t*e}function Tx(s,e,t,r){return ho(s,e,1-Math.exp(-t*r))}function Ax(s,e=1){return e-Math.abs(Kd(s,e*2)-e)}function Rx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function bx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Cx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Px(s,e){return s+Math.random()*(e-s)}function Lx(s){return s*(.5-Math.random())}function Dx(s){s!==void 0&&(Ym=s);let e=Ym+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Nx(s){return s*fo}function Ix(s){return s*vo}function Ux(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Fx(s){return Math.pow(2,Math.ceil(Math.log2(s)))}function Eu(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Ox(s,e,t,r,o){const l=Math.cos,c=Math.sin,d=l(t/2),h=c(t/2),p=l((e+r)/2),v=c((e+r)/2),S=l((e-r)/2),_=c((e-r)/2),M=l((r-e)/2),E=c((r-e)/2);switch(o){case"XYX":s.set(d*v,h*S,h*_,d*p);break;case"YZY":s.set(h*_,d*v,h*S,d*p);break;case"ZXZ":s.set(h*S,h*_,d*v,d*p);break;case"XZX":s.set(d*v,h*E,h*M,d*p);break;case"YXY":s.set(h*M,d*v,h*E,d*p);break;case"ZYZ":s.set(h*E,h*M,d*v,d*p);break;default:mt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+o)}}function Lu(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Zd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Lu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function Jd(s,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return s;const t=Lu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}const Kn={DEG2RAD:fo,RAD2DEG:vo,generateUUID:Vr,clamp:wt,euclideanModulo:Kd,mapLinear:Ex,inverseLerp:wx,lerp:ho,damp:Tx,pingpong:Ax,smoothstep:Rx,smootherstep:bx,randInt:Cx,randFloat:Px,randFloatSpread:Lx,seededRandom:Dx,degToRad:Nx,radToDeg:Ix,isPowerOfTwo:Ux,ceilPowerOfTwo:Fx,floorPowerOfTwo:Eu,setQuaternionFromProperEuler:Ox,normalize:Jd,denormalize:Zd},ch=class ch{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,o=e.elements;return this.x=o[0]*t+o[3]*r+o[6],this.y=o[1]*t+o[4]*r+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),o=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*r-c*o+e.x,this.y=l*o+c*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ch.prototype.isVector2=!0;let Ze=ch;class mr{constructor(e=0,t=0,r=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=o}static slerpFlat(e,t,r,o,l,c,d){let h=r[o+0],p=r[o+1],v=r[o+2],S=r[o+3],_=l[c+0],M=l[c+1],E=l[c+2],C=l[c+3];if(S!==C||h!==_||p!==M||v!==E){let x=h*_+p*M+v*E+S*C;x<0&&(_=-_,M=-M,E=-E,C=-C,x=-x);let y=1-d;if(x<.9995){const b=Math.acos(x),I=Math.sin(b);y=Math.sin(y*b)/I,d=Math.sin(d*b)/I,h=h*y+_*d,p=p*y+M*d,v=v*y+E*d,S=S*y+C*d}else{h=h*y+_*d,p=p*y+M*d,v=v*y+E*d,S=S*y+C*d;const b=1/Math.sqrt(h*h+p*p+v*v+S*S);h*=b,p*=b,v*=b,S*=b}}e[t]=h,e[t+1]=p,e[t+2]=v,e[t+3]=S}static multiplyQuaternionsFlat(e,t,r,o,l,c){const d=r[o],h=r[o+1],p=r[o+2],v=r[o+3],S=l[c],_=l[c+1],M=l[c+2],E=l[c+3];return e[t]=d*E+v*S+h*M-p*_,e[t+1]=h*E+v*_+p*S-d*M,e[t+2]=p*E+v*M+d*_-h*S,e[t+3]=v*E-d*S-h*_-p*M,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,o){return this._x=e,this._y=t,this._z=r,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,o=e._y,l=e._z,c=e._order,d=Math.cos,h=Math.sin,p=d(r/2),v=d(o/2),S=d(l/2),_=h(r/2),M=h(o/2),E=h(l/2);switch(c){case"XYZ":this._x=_*v*S+p*M*E,this._y=p*M*S-_*v*E,this._z=p*v*E+_*M*S,this._w=p*v*S-_*M*E;break;case"YXZ":this._x=_*v*S+p*M*E,this._y=p*M*S-_*v*E,this._z=p*v*E-_*M*S,this._w=p*v*S+_*M*E;break;case"ZXY":this._x=_*v*S-p*M*E,this._y=p*M*S+_*v*E,this._z=p*v*E+_*M*S,this._w=p*v*S-_*M*E;break;case"ZYX":this._x=_*v*S-p*M*E,this._y=p*M*S+_*v*E,this._z=p*v*E-_*M*S,this._w=p*v*S+_*M*E;break;case"YZX":this._x=_*v*S+p*M*E,this._y=p*M*S+_*v*E,this._z=p*v*E-_*M*S,this._w=p*v*S-_*M*E;break;case"XZY":this._x=_*v*S-p*M*E,this._y=p*M*S-_*v*E,this._z=p*v*E+_*M*S,this._w=p*v*S+_*M*E;break;default:mt("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,o=Math.sin(r);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],o=t[4],l=t[8],c=t[1],d=t[5],h=t[9],p=t[2],v=t[6],S=t[10],_=r+d+S;if(_>0){const M=.5/Math.sqrt(_+1);this._w=.25/M,this._x=(v-h)*M,this._y=(l-p)*M,this._z=(c-o)*M}else if(r>d&&r>S){const M=2*Math.sqrt(1+r-d-S);this._w=(v-h)/M,this._x=.25*M,this._y=(o+c)/M,this._z=(l+p)/M}else if(d>S){const M=2*Math.sqrt(1+d-r-S);this._w=(l-p)/M,this._x=(o+c)/M,this._y=.25*M,this._z=(h+v)/M}else{const M=2*Math.sqrt(1+S-r-d);this._w=(c-o)/M,this._x=(l+p)/M,this._y=(h+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<1e-8?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const o=Math.min(1,t/r);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,o=e._y,l=e._z,c=e._w,d=t._x,h=t._y,p=t._z,v=t._w;return this._x=r*v+c*d+o*p-l*h,this._y=o*v+c*h+l*d-r*p,this._z=l*v+c*p+r*h-o*d,this._w=c*v-r*d-o*h-l*p,this._onChangeCallback(),this}slerp(e,t){let r=e._x,o=e._y,l=e._z,c=e._w,d=this.dot(e);d<0&&(r=-r,o=-o,l=-l,c=-c,d=-d);let h=1-t;if(d<.9995){const p=Math.acos(d),v=Math.sin(p);h=Math.sin(h*p)/v,t=Math.sin(t*p)/v,this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this._onChangeCallback()}else this._x=this._x*h+r*t,this._y=this._y*h+o*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this.normalize();return this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),o=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const fh=class fh{constructor(e=0,t=0,r=0){this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(qm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(qm.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*o,this.y=l[1]*t+l[4]*r+l[7]*o,this.z=l[2]*t+l[5]*r+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=e.elements,c=1/(l[3]*t+l[7]*r+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*o+l[12])*c,this.y=(l[1]*t+l[5]*r+l[9]*o+l[13])*c,this.z=(l[2]*t+l[6]*r+l[10]*o+l[14])*c,this}applyQuaternion(e){const t=this.x,r=this.y,o=this.z,l=e.x,c=e.y,d=e.z,h=e.w,p=2*(c*o-d*r),v=2*(d*t-l*o),S=2*(l*r-c*t);return this.x=t+h*p+c*S-d*v,this.y=r+h*v+d*p-l*S,this.z=o+h*S+l*v-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*o,this.y=l[1]*t+l[5]*r+l[9]*o,this.z=l[2]*t+l[6]*r+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,o=e.y,l=e.z,c=t.x,d=t.y,h=t.z;return this.x=o*h-l*d,this.y=l*c-r*h,this.z=r*d-o*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Sf.copy(this).projectOnVector(e),this.sub(Sf)}reflect(e){return this.sub(Sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(wt(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,o=this.z-e.z;return t*t+r*r+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const o=Math.sin(t)*e;return this.x=o*Math.sin(r),this.y=Math.cos(t)*e,this.z=o*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fh.prototype.isVector3=!0;let j=fh;const Sf=new j,qm=new mr,dh=class dh{constructor(e,t,r,o,l,c,d,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,d,h,p)}set(e,t,r,o,l,c,d,h,p){const v=this.elements;return v[0]=e,v[1]=o,v[2]=d,v[3]=t,v[4]=l,v[5]=h,v[6]=r,v[7]=c,v[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],d=r[3],h=r[6],p=r[1],v=r[4],S=r[7],_=r[2],M=r[5],E=r[8],C=o[0],x=o[3],y=o[6],b=o[1],I=o[4],P=o[7],N=o[2],L=o[5],g=o[8];return l[0]=c*C+d*b+h*N,l[3]=c*x+d*I+h*L,l[6]=c*y+d*P+h*g,l[1]=p*C+v*b+S*N,l[4]=p*x+v*I+S*L,l[7]=p*y+v*P+S*g,l[2]=_*C+M*b+E*N,l[5]=_*x+M*I+E*L,l[8]=_*y+M*P+E*g,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],v=e[8];return t*c*v-t*d*p-r*l*v+r*d*h+o*l*p-o*c*h}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],v=e[8],S=v*c-d*p,_=d*h-v*l,M=p*l-c*h,E=t*S+r*_+o*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=S*C,e[1]=(o*p-v*r)*C,e[2]=(d*r-o*c)*C,e[3]=_*C,e[4]=(v*t-o*h)*C,e[5]=(o*l-d*t)*C,e[6]=M*C,e[7]=(r*h-p*t)*C,e[8]=(c*t-r*l)*C,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,o,l,c,d){const h=Math.cos(l),p=Math.sin(l);return this.set(r*h,r*p,-r*(h*c+p*d)+c+e,-o*p,o*h,-o*(-p*c+h*d)+d+t,0,0,1),this}scale(e,t){return Ci("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mf.makeScale(e,t)),this}rotate(e){return Ci("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mf.makeRotation(-e)),this}translate(e,t){return Ci("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<9;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}};dh.prototype.isMatrix3=!0;let _t=dh;const Mf=new _t,jm=new _t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$m=new _t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kx(){const s={enabled:!0,workingColorSpace:xu,spaces:{},convert:function(o,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===kt&&(o.r=dr(o.r),o.g=dr(o.g),o.b=dr(o.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===kt&&(o.r=la(o.r),o.g=la(o.g),o.b=la(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Br?yu:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,c){return o.copy(this.spaces[c].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],r=[.3127,.329];return s.define({[xu]:{primaries:e,whitePoint:r,transfer:yu,toXYZ:jm,fromXYZ:$m,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ri},outputColorSpaceConfig:{drawingBufferColorSpace:ri}},[ri]:{primaries:e,whitePoint:r,transfer:kt,toXYZ:jm,fromXYZ:$m,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ri}}}),s}const Rt=kx();function dr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function la(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let Hs;class Bx{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Hs===void 0&&(Hs=Su("canvas")),Hs.width=e.width,Hs.height=e.height;const o=Hs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),r=Hs}return r.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Su("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const o=r.getImageData(0,0,e.width,e.height),l=o.data;for(let c=0;c<l.length;c++)l[c]=dr(l[c]/255)*255;return r.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(dr(t[r]/255)*255):t[r]=dr(t[r]);return{data:t,width:e.width,height:e.height}}else return mt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zx=0;class Qd{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let c=0,d=o.length;c<d;c++)o[c].isDataTexture?l.push(Ef(o[c].image)):l.push(Ef(o[c]))}else l=Ef(o);r.url=l}return t||(e.images[this.uuid]=r),r}}function Ef(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bx.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(mt("Texture: Unable to serialize Texture."),{})}let Hx=0;const wf=new j;class Fn extends Gr{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,r=cr,o=cr,l=Gn,c=ds,d=Vi,h=si,p=Fn.DEFAULT_ANISOTROPY,v=Br){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Vr(),this.name="",this.source=new Qd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=o,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=h,this.offset=new Ze(0,0),this.repeat=new Ze(1,1),this.center=new Ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _t,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wf).x}get height(){return this.source.getSize(wf).y}get depth(){return this.source.getSize(wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const r=e[t];if(r===void 0){mt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){mt(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&r&&o.isVector2&&r.isVector2||o&&r&&o.isVector3&&r.isVector3||o&&r&&o.isMatrix3&&r.isMatrix3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==d0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rd:e.x=e.x-Math.floor(e.x);break;case cr:e.x=e.x<0?0:1;break;case sd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rd:e.y=e.y-Math.floor(e.y);break;case cr:e.y=e.y<0?0:1;break;case sd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=d0;Fn.DEFAULT_ANISOTROPY=1;const hh=class hh{constructor(e=0,t=0,r=0,o=1){this.x=e,this.y=t,this.z=r,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,o){return this.x=e,this.y=t,this.z=r,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,o=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*r+c[8]*o+c[12]*l,this.y=c[1]*t+c[5]*r+c[9]*o+c[13]*l,this.z=c[2]*t+c[6]*r+c[10]*o+c[14]*l,this.w=c[3]*t+c[7]*r+c[11]*o+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=wt(e.w,-1,1);this.w=2*Math.acos(t);const r=Math.sqrt(1-t*t);return r<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/r,this.y=e.y/r,this.z=e.z/r),this}setAxisAngleFromRotationMatrix(e){let t,r,o,l;const h=e.elements,p=h[0],v=h[4],S=h[8],_=h[1],M=h[5],E=h[9],C=h[2],x=h[6],y=h[10];if(Math.abs(v-_)<.01&&Math.abs(S-C)<.01&&Math.abs(E-x)<.01){if(Math.abs(v+_)<.1&&Math.abs(S+C)<.1&&Math.abs(E+x)<.1&&Math.abs(p+M+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const I=(p+1)/2,P=(M+1)/2,N=(y+1)/2,L=(v+_)/4,g=(S+C)/4,R=(E+x)/4;return I>P&&I>N?I<.01?(r=0,o=.707106781,l=.707106781):(r=Math.sqrt(I),o=L/r,l=g/r):P>N?P<.01?(r=.707106781,o=0,l=.707106781):(o=Math.sqrt(P),r=L/o,l=R/o):N<.01?(r=.707106781,o=.707106781,l=0):(l=Math.sqrt(N),r=g/l,o=R/l),this.set(r,o,l,t),this}let b=Math.sqrt((x-E)*(x-E)+(S-C)*(S-C)+(_-v)*(_-v));return Math.abs(b)<.001&&(b=1),this.x=(x-E)/b,this.y=(S-C)/b,this.z=(_-v)/b,this.w=Math.acos((p+M+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(wt(r,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hh.prototype.isVector4=!0;let qt=hh;class Gx extends Gr{constructor(e=1,t=1,r={}){super(),r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},r),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=r.depth,this.scissor=new qt(0,0,e,t),this.scissorTest=!1,this.viewport=new qt(0,0,e,t),this.textures=[];const o=r.count;for(let l=0;l<o;l++)this.textures[l]=new Fn({width:e,height:t,depth:r.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(r),this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveColorBuffer=r.resolveColorBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.storeMultisampledColorBuffer=r.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=r.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=r.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=r.depthTexture,this.samples=r.samples,this.multiview=r.multiview,this.useArrayDepthTexture=r.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let r=0;r<this.textures.length;r++)this.textures[r].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++){const d=this.textures[l],h=d.images?d.images[0]:d.image;h.width=e,h.height=t,h.depth=r,d.isData3DTexture!==!0&&(d.isArrayTexture=h.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=r),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,r=e.textures.length;t<r;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Qd(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends Gx{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class w0 extends Fn{constructor(e=null,t=1,r=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=sn,this.minFilter=sn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vx extends Fn{constructor(e=null,t=1,r=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:o},this.magFilter=sn,this.minFilter=sn,this.wrapR=cr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Pu=class Pu{constructor(e,t,r,o,l,c,d,h,p,v,S,_,M,E,C,x){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,o,l,c,d,h,p,v,S,_,M,E,C,x)}set(e,t,r,o,l,c,d,h,p,v,S,_,M,E,C,x){const y=this.elements;return y[0]=e,y[4]=t,y[8]=r,y[12]=o,y[1]=l,y[5]=c,y[9]=d,y[13]=h,y[2]=p,y[6]=v,y[10]=S,y[14]=_,y[3]=M,y[7]=E,y[11]=C,y[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Pu().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),r.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this)}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,r=e.elements,o=1/Gs.setFromMatrixColumn(e,0).length(),l=1/Gs.setFromMatrixColumn(e,1).length(),c=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=r[0]*o,t[1]=r[1]*o,t[2]=r[2]*o,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*c,t[9]=r[9]*c,t[10]=r[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,o=e.y,l=e.z,c=Math.cos(r),d=Math.sin(r),h=Math.cos(o),p=Math.sin(o),v=Math.cos(l),S=Math.sin(l);if(e.order==="XYZ"){const _=c*v,M=c*S,E=d*v,C=d*S;t[0]=h*v,t[4]=-h*S,t[8]=p,t[1]=M+E*p,t[5]=_-C*p,t[9]=-d*h,t[2]=C-_*p,t[6]=E+M*p,t[10]=c*h}else if(e.order==="YXZ"){const _=h*v,M=h*S,E=p*v,C=p*S;t[0]=_+C*d,t[4]=E*d-M,t[8]=c*p,t[1]=c*S,t[5]=c*v,t[9]=-d,t[2]=M*d-E,t[6]=C+_*d,t[10]=c*h}else if(e.order==="ZXY"){const _=h*v,M=h*S,E=p*v,C=p*S;t[0]=_-C*d,t[4]=-c*S,t[8]=E+M*d,t[1]=M+E*d,t[5]=c*v,t[9]=C-_*d,t[2]=-c*p,t[6]=d,t[10]=c*h}else if(e.order==="ZYX"){const _=c*v,M=c*S,E=d*v,C=d*S;t[0]=h*v,t[4]=E*p-M,t[8]=_*p+C,t[1]=h*S,t[5]=C*p+_,t[9]=M*p-E,t[2]=-p,t[6]=d*h,t[10]=c*h}else if(e.order==="YZX"){const _=c*h,M=c*p,E=d*h,C=d*p;t[0]=h*v,t[4]=C-_*S,t[8]=E*S+M,t[1]=S,t[5]=c*v,t[9]=-d*v,t[2]=-p*v,t[6]=M*S+E,t[10]=_-C*S}else if(e.order==="XZY"){const _=c*h,M=c*p,E=d*h,C=d*p;t[0]=h*v,t[4]=-S,t[8]=p*v,t[1]=_*S+C,t[5]=c*v,t[9]=M*S-E,t[2]=E*S-M,t[6]=d*v,t[10]=C*S+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wx,e,Xx)}lookAt(e,t,r){const o=this.elements;return ni.subVectors(e,t),ni.lengthSq()===0&&(ni.z=1),ni.normalize(),Ur.crossVectors(r,ni),Ur.lengthSq()===0&&(Math.abs(r.z)===1?ni.x+=1e-4:ni.z+=1e-4,ni.normalize(),Ur.crossVectors(r,ni)),Ur.normalize(),Rl.crossVectors(ni,Ur),o[0]=Ur.x,o[4]=Rl.x,o[8]=ni.x,o[1]=Ur.y,o[5]=Rl.y,o[9]=ni.y,o[2]=Ur.z,o[6]=Rl.z,o[10]=ni.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,o=t.elements,l=this.elements,c=r[0],d=r[4],h=r[8],p=r[12],v=r[1],S=r[5],_=r[9],M=r[13],E=r[2],C=r[6],x=r[10],y=r[14],b=r[3],I=r[7],P=r[11],N=r[15],L=o[0],g=o[4],R=o[8],G=o[12],O=o[1],X=o[5],F=o[9],H=o[13],ne=o[2],re=o[6],fe=o[10],K=o[14],$=o[3],Z=o[7],Q=o[11],k=o[15];return l[0]=c*L+d*O+h*ne+p*$,l[4]=c*g+d*X+h*re+p*Z,l[8]=c*R+d*F+h*fe+p*Q,l[12]=c*G+d*H+h*K+p*k,l[1]=v*L+S*O+_*ne+M*$,l[5]=v*g+S*X+_*re+M*Z,l[9]=v*R+S*F+_*fe+M*Q,l[13]=v*G+S*H+_*K+M*k,l[2]=E*L+C*O+x*ne+y*$,l[6]=E*g+C*X+x*re+y*Z,l[10]=E*R+C*F+x*fe+y*Q,l[14]=E*G+C*H+x*K+y*k,l[3]=b*L+I*O+P*ne+N*$,l[7]=b*g+I*X+P*re+N*Z,l[11]=b*R+I*F+P*fe+N*Q,l[15]=b*G+I*H+P*K+N*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[12],c=e[1],d=e[5],h=e[9],p=e[13],v=e[2],S=e[6],_=e[10],M=e[14],E=e[3],C=e[7],x=e[11],y=e[15],b=h*M-p*_,I=d*M-p*S,P=d*_-h*S,N=c*M-p*v,L=c*_-h*v,g=c*S-d*v;return t*(C*b-x*I+y*P)-r*(E*b-x*N+y*L)+o*(E*I-C*N+y*g)-l*(E*P-C*L+x*g)}determinantAffine(){const e=this.elements,t=e[0],r=e[4],o=e[8],l=e[1],c=e[5],d=e[9],h=e[2],p=e[6],v=e[10];return t*(c*v-d*p)-r*(l*v-d*h)+o*(l*p-c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],o=e[2],l=e[3],c=e[4],d=e[5],h=e[6],p=e[7],v=e[8],S=e[9],_=e[10],M=e[11],E=e[12],C=e[13],x=e[14],y=e[15],b=t*d-r*c,I=t*h-o*c,P=t*p-l*c,N=r*h-o*d,L=r*p-l*d,g=o*p-l*h,R=v*C-S*E,G=v*x-_*E,O=v*y-M*E,X=S*x-_*C,F=S*y-M*C,H=_*y-M*x,ne=b*H-I*F+P*X+N*O-L*G+g*R;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const re=1/ne;return e[0]=(d*H-h*F+p*X)*re,e[1]=(o*F-r*H-l*X)*re,e[2]=(C*g-x*L+y*N)*re,e[3]=(_*L-S*g-M*N)*re,e[4]=(h*O-c*H-p*G)*re,e[5]=(t*H-o*O+l*G)*re,e[6]=(x*P-E*g-y*I)*re,e[7]=(v*g-_*P+M*I)*re,e[8]=(c*F-d*O+p*R)*re,e[9]=(r*O-t*F-l*R)*re,e[10]=(E*L-C*P+y*b)*re,e[11]=(S*P-v*L-M*b)*re,e[12]=(d*G-c*X-h*R)*re,e[13]=(t*X-r*G+o*R)*re,e[14]=(C*I-E*N-x*b)*re,e[15]=(v*N-S*I+_*b)*re,this}scale(e){const t=this.elements,r=e.x,o=e.y,l=e.z;return t[0]*=r,t[4]*=o,t[8]*=l,t[1]*=r,t[5]*=o,t[9]*=l,t[2]*=r,t[6]*=o,t[10]*=l,t[3]*=r,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,o))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),o=Math.sin(t),l=1-r,c=e.x,d=e.y,h=e.z,p=l*c,v=l*d;return this.set(p*c+r,p*d-o*h,p*h+o*d,0,p*d+o*h,v*d+r,v*h-o*c,0,p*h-o*d,v*h+o*c,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,o,l,c){return this.set(1,r,l,0,e,1,c,0,t,o,1,0,0,0,0,1),this}compose(e,t,r){const o=this.elements,l=t._x,c=t._y,d=t._z,h=t._w,p=l+l,v=c+c,S=d+d,_=l*p,M=l*v,E=l*S,C=c*v,x=c*S,y=d*S,b=h*p,I=h*v,P=h*S,N=r.x,L=r.y,g=r.z;return o[0]=(1-(C+y))*N,o[1]=(M+P)*N,o[2]=(E-I)*N,o[3]=0,o[4]=(M-P)*L,o[5]=(1-(_+y))*L,o[6]=(x+b)*L,o[7]=0,o[8]=(E+I)*g,o[9]=(x-b)*g,o[10]=(1-(_+C))*g,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,r){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return r.set(1,1,1),t.identity(),this;let c=Gs.set(o[0],o[1],o[2]).length();const d=Gs.set(o[4],o[5],o[6]).length(),h=Gs.set(o[8],o[9],o[10]).length();l<0&&(c=-c),Ei.copy(this);const p=1/c,v=1/d,S=1/h;return Ei.elements[0]*=p,Ei.elements[1]*=p,Ei.elements[2]*=p,Ei.elements[4]*=v,Ei.elements[5]*=v,Ei.elements[6]*=v,Ei.elements[8]*=S,Ei.elements[9]*=S,Ei.elements[10]*=S,t.setFromRotationMatrix(Ei),r.x=c,r.y=d,r.z=h,this}makePerspective(e,t,r,o,l,c,d=bi,h=!1){const p=this.elements,v=2*l/(t-e),S=2*l/(r-o),_=(t+e)/(t-e),M=(r+o)/(r-o);let E,C;if(h)E=l/(c-l),C=c*l/(c-l);else if(d===bi)E=-(c+l)/(c-l),C=-2*c*l/(c-l);else if(d===_o)E=-c/(c-l),C=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=_,p[12]=0,p[1]=0,p[5]=S,p[9]=M,p[13]=0,p[2]=0,p[6]=0,p[10]=E,p[14]=C,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,r,o,l,c,d=bi,h=!1){const p=this.elements,v=2/(t-e),S=2/(r-o),_=-(t+e)/(t-e),M=-(r+o)/(r-o);let E,C;if(h)E=1/(c-l),C=c/(c-l);else if(d===bi)E=-2/(c-l),C=-(c+l)/(c-l);else if(d===_o)E=-1/(c-l),C=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=v,p[4]=0,p[8]=0,p[12]=_,p[1]=0,p[5]=S,p[9]=0,p[13]=M,p[2]=0,p[6]=0,p[10]=E,p[14]=C,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let o=0;o<16;o++)if(t[o]!==r[o])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}};Pu.prototype.isMatrix4=!0;let Bt=Pu;const Gs=new j,Ei=new Bt,Wx=new j(0,0,0),Xx=new j(1,1,1),Ur=new j,Rl=new j,ni=new j,Km=new Bt,Zm=new mr;class mi{constructor(e=0,t=0,r=0,o=mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,o=this._order){return this._x=e,this._y=t,this._z=r,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const o=e.elements,l=o[0],c=o[4],d=o[8],h=o[1],p=o[5],v=o[9],S=o[2],_=o[6],M=o[10];switch(t){case"XYZ":this._y=Math.asin(wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(_,p),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,M),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-S,l),this._z=0);break;case"ZXY":this._x=Math.asin(wt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-wt(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(_,M),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(wt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,p),this._y=Math.atan2(-S,l)):(this._x=0,this._y=Math.atan2(d,M));break;case"XZY":this._z=Math.asin(-wt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,p),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-v,M),this._y=0);break;default:mt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return Km.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Km,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zm.setFromEuler(this),this.setFromQuaternion(Zm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mi.DEFAULT_ORDER="XYZ";class T0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yx=0;const Jm=new j,Vs=new mr,nr=new Bt,bl=new j,Za=new j,qx=new j,jx=new mr,Qm=new j(1,0,0),eg=new j(0,1,0),tg=new j(0,0,1),ng={type:"added"},$x={type:"removed"},Ws={type:"childadded",child:null},Tf={type:"childremoved",child:null};let Af=!0,Rf=!0;class Tn extends Gr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yx++}),this.uuid=Vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Tn.DEFAULT_UP.clone();const e=new j,t=new mi,r=new mr,o=new j(1,1,1);function l(){r.setFromEuler(t,!1)}function c(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Bt},normalMatrix:{value:new _t}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=Af,this.matrixWorldAutoUpdate=Rf,this.matrixWorldNeedsUpdate=!1,this.layers=new T0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Qm,e)}rotateY(e){return this.rotateOnAxis(eg,e)}rotateZ(e){return this.rotateOnAxis(tg,e)}translateOnAxis(e,t){return Jm.copy(e).applyQuaternion(this.quaternion),this.position.add(Jm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Qm,e)}translateY(e){return this.translateOnAxis(eg,e)}translateZ(e){return this.translateOnAxis(tg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(nr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?bl.copy(e):bl.set(e,t,r);const o=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nr.lookAt(Za,bl,this.up):nr.lookAt(bl,Za,this.up),this.quaternion.setFromRotationMatrix(nr),o&&(nr.extractRotation(o.matrixWorld),Vs.setFromRotationMatrix(nr),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Lt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ng),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):Lt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($x),Tf.child=e,this.dispatchEvent(Tf),Tf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ng),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,o=this.children.length;r<o;r++){const c=this.children[r].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const o=this.children;for(let l=0,c=o.length;l<c;l++)o[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,qx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,jx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,r=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*r-l[8]*o,l[13]+=r-l[1]*t-l[5]*r-l[9]*o,l[14]+=o-l[2]*t-l[6]*r-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,o=t.length;r<o;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t,r=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(r=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||r)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,r=!0),t===!0){const l=this.children;for(let c=0,d=l.length;c<d;c++)l[c].updateWorldMatrix(!1,!0,r)}return r}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(d=>({...d,boundingBox:d.boundingBox?d.boundingBox.toJSON():void 0,boundingSphere:d.boundingSphere?d.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(d=>({...d})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let p=0,v=h.length;p<v;p++){const S=h[p];l(e.shapes,S)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,p=this.material.length;h<p;h++)d.push(l(e.materials,this.material[h]));o.material=d}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let d=0;d<this.children.length;d++)o.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];o.animations.push(l(e.animations,h))}}if(t){const d=c(e.geometries),h=c(e.materials),p=c(e.textures),v=c(e.images),S=c(e.shapes),_=c(e.skeletons),M=c(e.animations),E=c(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),p.length>0&&(r.textures=p),v.length>0&&(r.images=v),S.length>0&&(r.shapes=S),_.length>0&&(r.skeletons=_),M.length>0&&(r.animations=M),E.length>0&&(r.nodes=E)}return r.object=o,r;function c(d){const h=[];for(const p in d){const v=d[p];delete v.metadata,h.push(v)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const o=e.children[r];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Af}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Af=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rf}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Ci('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Rf=e}}Tn.DEFAULT_UP=new j(0,1,0);class Wi extends Tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Kx={type:"move"};class bf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Wi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Wi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new j,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new j),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Wi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new j,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new j,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let o=null,l=null,c=null;const d=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const C of e.hand.values()){const x=t.getJointPose(C,r),y=this._getHandJoint(p,C);x!==null&&(y.matrix.fromArray(x.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=x.radius),y.visible=x!==null}const v=p.joints["index-finger-tip"],S=p.joints["thumb-tip"],_=v.position.distanceTo(S.position),M=.02,E=.005;p.inputState.pinching&&_>M+E?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&_<=M-E&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));d!==null&&(o=t.getPose(e.targetRaySpace,r),o===null&&l!==null&&(o=l),o!==null&&(d.matrix.fromArray(o.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,o.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(o.linearVelocity)):d.hasLinearVelocity=!1,o.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(o.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(Kx)))}return d!==null&&(d.visible=o!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Wi;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},ss={h:0,s:0,l:0};function Cf(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class vt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,r,o=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=r,Rt.colorSpaceToWorking(this,o),this}setHSL(e,t,r,o=Rt.workingColorSpace){if(e=Kd(e,1),t=wt(t,0,1),r=wt(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,c=2*r-l;this.r=Cf(c,l,e+1/3),this.g=Cf(c,l,e),this.b=Cf(c,l,e-1/3)}return Rt.colorSpaceToWorking(this,o),this}setStyle(e,t=ri){function r(l){l!==void 0&&parseFloat(l)<1&&mt("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=o[1],d=o[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:mt("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);mt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ri){const r=A0[e.toLowerCase()];return r!==void 0?this.setHex(r,t):mt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=la(e.r),this.g=la(e.g),this.b=la(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ri){return Rt.workingToColorSpace(In.copy(this),e),Math.round(wt(In.r*255,0,255))*65536+Math.round(wt(In.g*255,0,255))*256+Math.round(wt(In.b*255,0,255))}getHexString(e=ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(In.copy(this),t);const r=In.r,o=In.g,l=In.b,c=Math.max(r,o,l),d=Math.min(r,o,l);let h,p;const v=(d+c)/2;if(d===c)h=0,p=0;else{const S=c-d;switch(p=v<=.5?S/(c+d):S/(2-c-d),c){case r:h=(o-l)/S+(o<l?6:0);break;case o:h=(l-r)/S+2;break;case l:h=(r-o)/S+4;break}h/=6}return e.h=h,e.s=p,e.l=v,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(In.copy(this),t),e.r=In.r,e.g=In.g,e.b=In.b,e}getStyle(e=ri){Rt.workingToColorSpace(In.copy(this),e);const t=In.r,r=In.g,o=In.b;return e!==ri?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(o*255)})`}offsetHSL(e,t,r){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(ss),wi.s===0&&(wi.h=ss.h),ss.s===0&&(ss.h=wi.h);const r=ho(wi.h,ss.h,t),o=ho(wi.s,ss.s,t),l=ho(wi.l,ss.l,t);return this.setHSL(r,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*o,this.g=l[1]*t+l[4]*r+l[7]*o,this.b=l[2]*t+l[5]*r+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const In=new vt;vt.NAMES=A0;class Zx extends Tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentIntensity=1,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ti=new j,ir=new j,Pf=new j,rr=new j,Xs=new j,Ys=new j,ig=new j,Lf=new j,Df=new j,Nf=new j,If=new qt,Uf=new qt,Ff=new qt;class ur{constructor(e=new j,t=new j,r=new j){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,o){o.subVectors(r,t),Ti.subVectors(e,t),o.cross(Ti);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,r,o,l){Ti.subVectors(o,t),ir.subVectors(r,t),Pf.subVectors(e,t);const c=Ti.dot(Ti),d=Ti.dot(ir),h=Ti.dot(Pf),p=ir.dot(ir),v=ir.dot(Pf),S=c*p-d*d;if(S===0)return l.set(0,0,0),null;const _=1/S,M=(p*h-d*v)*_,E=(c*v-d*h)*_;return l.set(1-M-E,E,M)}static containsPoint(e,t,r,o){return this.getBarycoord(e,t,r,o,rr)===null?!1:rr.x>=0&&rr.y>=0&&rr.x+rr.y<=1}static getInterpolation(e,t,r,o,l,c,d,h){return this.getBarycoord(e,t,r,o,rr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,rr.x),h.addScaledVector(c,rr.y),h.addScaledVector(d,rr.z),h)}static getInterpolatedAttribute(e,t,r,o,l,c){return If.setScalar(0),Uf.setScalar(0),Ff.setScalar(0),If.fromBufferAttribute(e,t),Uf.fromBufferAttribute(e,r),Ff.fromBufferAttribute(e,o),c.setScalar(0),c.addScaledVector(If,l.x),c.addScaledVector(Uf,l.y),c.addScaledVector(Ff,l.z),c}static isFrontFacing(e,t,r,o){return Ti.subVectors(r,t),ir.subVectors(e,t),Ti.cross(ir).dot(o)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,o){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,r,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ir.subVectors(this.a,this.b),Ti.cross(ir).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ur.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ur.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,o,l){return ur.getInterpolation(e,this.a,this.b,this.c,t,r,o,l)}containsPoint(e){return ur.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ur.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,o=this.b,l=this.c;let c,d;Xs.subVectors(o,r),Ys.subVectors(l,r),Lf.subVectors(e,r);const h=Xs.dot(Lf),p=Ys.dot(Lf);if(h<=0&&p<=0)return t.copy(r);Df.subVectors(e,o);const v=Xs.dot(Df),S=Ys.dot(Df);if(v>=0&&S<=v)return t.copy(o);const _=h*S-v*p;if(_<=0&&h>=0&&v<=0&&h-v>0)return c=h/(h-v),t.copy(r).addScaledVector(Xs,c);Nf.subVectors(e,l);const M=Xs.dot(Nf),E=Ys.dot(Nf);if(E>=0&&M<=E)return t.copy(l);const C=M*p-h*E;if(C<=0&&p>=0&&E<=0)return d=p/(p-E),t.copy(r).addScaledVector(Ys,d);const x=v*E-M*S;if(x<=0&&S-v>=0&&M-E>=0)return ig.subVectors(l,o),d=(S-v)/(S-v+(M-E)),t.copy(o).addScaledVector(ig,d);const y=1/(x+C+_);return c=C*y,d=_*y,t.copy(r).addScaledVector(Xs,c).addScaledVector(Ys,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ps{constructor(e=new j(1/0,1/0,1/0),t=new j(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let c=0,d=l.count;c<d;c++)e.isMesh===!0?e.getVertexPosition(c,Ai):Ai.fromBufferAttribute(l,c),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cl.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),Cl.copy(r.boundingBox)),Cl.applyMatrix4(e.matrixWorld),this.union(Cl)}const o=e.children;for(let l=0,c=o.length;l<c;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ja),Pl.subVectors(this.max,Ja),qs.subVectors(e.a,Ja),js.subVectors(e.b,Ja),$s.subVectors(e.c,Ja),!Of(Jx,qs,js,$s,Pl)))return!1;Fr.subVectors(js,qs),Or.subVectors($s,js),as.subVectors(qs,$s);let t=[0,-Fr.z,Fr.y,0,-Or.z,Or.y,0,-as.z,as.y,Fr.z,0,-Fr.x,Or.z,0,-Or.x,as.z,0,-as.x,-Fr.y,Fr.x,0,-Or.y,Or.x,0,-as.y,as.x,0];return Of(t,qs,js,$s,Pl)?(Ll.crossVectors(Fr,Or),t=[Ll.x,Ll.y,Ll.z],Of(t,qs,js,$s,Pl)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(sr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),sr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),sr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),sr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),sr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),sr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),sr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),sr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(sr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const sr=[new j,new j,new j,new j,new j,new j,new j,new j],Ai=new j,Cl=new ps,qs=new j,js=new j,$s=new j,Fr=new j,Or=new j,as=new j,Ja=new j,Pl=new j,Ll=new j,os=new j,Jx=[1,0,0,0,1,0,0,0,1];function Of(s,e,t,r,o){for(let l=0,c=s.length-3;l<=c;l+=3){os.fromArray(s,l);const d=o.x*Math.abs(os.x)+o.y*Math.abs(os.y)+o.z*Math.abs(os.z),h=e.dot(os),p=t.dot(os),v=r.dot(os);if(Math.max(-Math.max(h,p,v),Math.min(h,p,v))>d)return!1}return!0}const ln=new j,Dl=new Ze;let Qx=0;class hr extends Gr{constructor(e,t,r=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=M0,this.updateRanges=[],this.gpuType=pi,this.version=0,this._normalizationScale=e!==void 0?Lu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[r+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)Dl.fromBufferAttribute(this,t),Dl.applyMatrix3(e),this.setXY(t,Dl.x,Dl.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix3(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyMatrix4(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.applyNormalMatrix(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)ln.fromBufferAttribute(this,t),ln.transformDirection(e),this.setXYZ(t,ln.x,ln.y,ln.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zd(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.array)}}class R0 extends hr{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class b0 extends hr{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class jt extends hr{constructor(e,t,r){super(new Float32Array(e),t,r)}}const ey=new ps,Qa=new j,kf=new j;class ms{constructor(e=new j,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):ey.setFromPoints(e).getCenter(r);let o=0;for(let l=0,c=e.length;l<c;l++)o=Math.max(o,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);const t=Qa.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),o=(r-this.radius)*.5;this.center.addScaledVector(Qa,o/r),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(kf)),this.expandByPoint(Qa.copy(e.center).sub(kf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let ty=0;const di=new Bt,Bf=new Tn,Ks=new j,ii=new ps,eo=new ps,ki=new j,Nl=new j,Il=new j;class An extends Gr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ty++}),this.uuid=Vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xx(e)?b0:R0)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new _t().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return di.makeRotationFromQuaternion(e),this.applyMatrix4(di),this}rotateX(e){return di.makeRotationX(e),this.applyMatrix4(di),this}rotateY(e){return di.makeRotationY(e),this.applyMatrix4(di),this}rotateZ(e){return di.makeRotationZ(e),this.applyMatrix4(di),this}translate(e,t,r){return di.makeTranslation(e,t,r),this.applyMatrix4(di),this}scale(e,t,r){return di.makeScale(e,t,r),this.applyMatrix4(di),this}lookAt(e){return Bf.lookAt(e),Bf.updateMatrix(),this.applyMatrix4(Bf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];r.push(c.x,c.y,c.z||0)}this.setAttribute("position",new jt(r,3))}else{const r=Math.min(e.length,t.count);for(let o=0;o<r;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&mt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new j(-1/0,-1/0,-1/0),new j(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const l=t[r];ii.setFromBufferAttribute(l),this.morphTargetsRelative?(Nl.addVectors(this.boundingBox.min,ii.min),Il.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Nl),this.boundingBox.expandByPoint(Il)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Lt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Lt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new j,1/0);return}if(e){const r=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const d=t[l];eo.setFromBufferAttribute(d),this.morphTargetsRelative?(Nl.addVectors(ii.min,eo.min),Il.addVectors(ii.max,eo.max),ii.expandByPoint(Nl),ii.expandByPoint(Il)):(ii.expandByPoint(eo.min),ii.expandByPoint(eo.max))}ii.getCenter(r);let o=0;for(let l=0,c=e.count;l<c;l++)ki.fromBufferAttribute(e,l),o=Math.max(o,r.distanceToSquared(ki));if(t)for(let l=0,c=t.length;l<c;l++){const d=t[l],h=this.morphTargetsRelative;for(let p=0,v=d.count;p<v;p++)ki.fromBufferAttribute(d,p),h&&(Ks.fromBufferAttribute(e,p),ki.add(Ks)),o=Math.max(o,r.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Lt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Lt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,o=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==r.count)&&(c=new hr(new Float32Array(4*r.count),4),this.setAttribute("tangent",c));const d=[],h=[],p=new Uint8Array(r.count);for(let G=0;G<r.count;G++)d[G]=new j,h[G]=new j;const v=new j,S=new j,_=new j,M=new Ze,E=new Ze,C=new Ze,x=new j,y=new j;function b(G,O,X){p[G]=p[O]=p[X]=1,v.fromBufferAttribute(r,G),S.fromBufferAttribute(r,O),_.fromBufferAttribute(r,X),M.fromBufferAttribute(l,G),E.fromBufferAttribute(l,O),C.fromBufferAttribute(l,X),S.sub(v),_.sub(v),E.sub(M),C.sub(M);const F=1/(E.x*C.y-C.x*E.y);isFinite(F)&&(x.copy(S).multiplyScalar(C.y).addScaledVector(_,-E.y).multiplyScalar(F),y.copy(_).multiplyScalar(E.x).addScaledVector(S,-C.x).multiplyScalar(F),d[G].add(x),d[O].add(x),d[X].add(x),h[G].add(y),h[O].add(y),h[X].add(y))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let G=0,O=I.length;G<O;++G){const X=I[G],F=X.start,H=X.count;for(let ne=F,re=Math.min(e.count,F+H);ne<re;ne+=3)b(e.getX(ne+0),e.getX(ne+1),e.getX(ne+2))}const P=new j,N=new j,L=new j,g=new j;function R(G){L.fromBufferAttribute(o,G),g.copy(L);const O=d[G];P.copy(O),P.sub(L.multiplyScalar(L.dot(O))).normalize(),P.lengthSq()===0&&(Math.abs(g.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(g,P).normalize()),N.crossVectors(g,O);const F=N.dot(h[G])<0?-1:1;c.setXYZW(G,P.x,P.y,P.z,F)}for(let G=0,O=r.count;G<O;++G)p[G]&&R(G);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0||r.count!==t.count)r=new hr(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let _=0,M=r.count;_<M;_++)r.setXYZ(_,0,0,0);const o=new j,l=new j,c=new j,d=new j,h=new j,p=new j,v=new j,S=new j;if(e)for(let _=0,M=e.count;_<M;_+=3){const E=e.getX(_+0),C=e.getX(_+1),x=e.getX(_+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,C),c.fromBufferAttribute(t,x),v.subVectors(c,l),S.subVectors(o,l),v.cross(S),d.fromBufferAttribute(r,E),h.fromBufferAttribute(r,C),p.fromBufferAttribute(r,x),d.add(v),h.add(v),p.add(v),r.setXYZ(E,d.x,d.y,d.z),r.setXYZ(C,h.x,h.y,h.z),r.setXYZ(x,p.x,p.y,p.z)}else for(let _=0,M=t.count;_<M;_+=3)o.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),c.fromBufferAttribute(t,_+2),v.subVectors(c,l),S.subVectors(o,l),v.cross(S),r.setXYZ(_+0,v.x,v.y,v.z),r.setXYZ(_+1,v.x,v.y,v.z),r.setXYZ(_+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)ki.fromBufferAttribute(e,t),ki.normalize(),e.setXYZ(t,ki.x,ki.y,ki.z)}toNonIndexed(){function e(d,h){const p=d.array,v=d.itemSize,S=d.normalized,_=new p.constructor(h.length*v);let M=0,E=0;for(let C=0,x=h.length;C<x;C++){d.isInterleavedBufferAttribute?M=h[C]*d.data.stride+d.offset:M=h[C]*v;for(let y=0;y<v;y++)_[E++]=p[M++]}return new hr(_,v,S)}if(this.index===null)return mt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new An,r=this.index.array,o=this.attributes;for(const d in o){const h=o[d],p=e(h,r);t.setAttribute(d,p)}const l=this.morphAttributes;for(const d in l){const h=[],p=l[d];for(let v=0,S=p.length;v<S;v++){const _=p[v],M=e(_,r);h.push(M)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let d=0,h=c.length;d<h;d++){const p=c[d];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const p=r[h];e.data.attributes[h]=p.toJSON(e.data)}const o={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],v=[];for(let S=0,_=p.length;S<_;S++){const M=p[S];v.push(M.toJSON(e.data))}v.length>0&&(o[h]=v,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere=d.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const o=e.attributes;for(const p in o){const v=o[p];this.setAttribute(p,v.clone(t))}const l=e.morphAttributes;for(const p in l){const v=[],S=l[p];for(let _=0,M=S.length;_<M;_++)v.push(S[_].clone(t));this.morphAttributes[p]=v}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,v=c.length;p<v;p++){const S=c[p];this.addGroup(S.start,S.count,S.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ny{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=M0,this.updateRanges=[],this.version=0,this.uuid=Vr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let o=0,l=this.stride;o<l;o++)this.array[e+o]=t.array[r+o];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=rg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const r=new this.array.constructor(e.arrayBuffers[t]),o=new this.constructor(r,this.stride);return o.setUsage(this.usage),o}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=rg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const r={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return r.usage=this.usage,r}}function rg(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Vr()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}const zn=new j;class wu{constructor(e,t,r,o=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=o,this._normalizationScale=e!==void 0?Lu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)zn.fromBufferAttribute(this,t),zn.applyMatrix4(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)zn.fromBufferAttribute(this,t),zn.applyNormalMatrix(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)zn.fromBufferAttribute(this,t),zn.transformDirection(e),this.setXYZ(t,zn.x,zn.y,zn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=this._denormalize(r)),r}setComponent(e,t,r){return this.normalized&&(r=this._normalize(r)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,o){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this}setXYZW(e,t,r,o,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),r=this._normalize(r),o=this._normalize(o),l=this._normalize(l)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=o,this.data.array[e+3]=l,this}clone(e){if(e===void 0){Mu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return new hr(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new wu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Mu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const o=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[o+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Zd(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Jd(e,this.data.array)}}const zf=new j,iy=new j,ry=new _t;class or{constructor(e=new j(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,o){return this.normal.set(e,t,r),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const o=zf.subVectors(r,t).cross(iy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,r=!0){const o=e.delta(zf),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return r===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(o,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||ry.getNormalMatrix(e),o=this.coplanarPoint(zf).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let sy=0;class Wr extends Gr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sy++}),this.uuid=Vr(),this.name="",this.type="Material",this.blending=co,this.side=cs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=i0,this.blendDst=r0,this.blendEquation=ra,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new vt(0,0,0),this.blendAlpha=0,this.depthFunc=mo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=yf,this.stencilZFail=yf,this.stencilZPass=yf,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){mt(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){mt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(r):o&&o.isVector2&&r&&r.isVector2||o&&o.isEuler&&r&&r.isEuler||o&&o.isVector3&&r&&r.isVector3?o.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,r.blending=this.blending,r.side=this.side,r.shadowSide=this.shadowSide,r.vertexColors=this.vertexColors,r.opacity=this.opacity,r.transparent=this.transparent,r.blendSrc=this.blendSrc,r.blendDst=this.blendDst,r.blendEquation=this.blendEquation,r.blendSrcAlpha=this.blendSrcAlpha,r.blendDstAlpha=this.blendDstAlpha,r.blendEquationAlpha=this.blendEquationAlpha,r.blendColor=this.blendColor.getHex(),r.blendAlpha=this.blendAlpha,r.depthFunc=this.depthFunc,r.depthTest=this.depthTest,r.depthWrite=this.depthWrite,r.colorWrite=this.colorWrite,r.clipIntersection=this.clipIntersection,r.clipShadows=this.clipShadows,r.stencilWriteMask=this.stencilWriteMask,r.stencilFunc=this.stencilFunc,r.stencilRef=this.stencilRef,r.stencilFuncMask=this.stencilFuncMask,r.stencilFail=this.stencilFail,r.stencilZFail=this.stencilZFail,r.stencilZPass=this.stencilZPass,r.stencilWrite=this.stencilWrite,r.polygonOffset=this.polygonOffset,r.polygonOffsetFactor=this.polygonOffsetFactor,r.polygonOffsetUnits=this.polygonOffsetUnits,r.dithering=this.dithering,r.alphaTest=this.alphaTest,r.alphaHash=this.alphaHash,r.alphaToCoverage=this.alphaToCoverage,r.premultipliedAlpha=this.premultipliedAlpha,r.forceSinglePass=this.forceSinglePass,r.allowOverride=this.allowOverride,r.visible=this.visible,r.toneMapped=this.toneMapped,r.name=this.name,this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(r.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(r.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(r.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(r.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(r.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(r.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(r.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(r.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(r.rotation=this.rotation),this.depthPacking!==void 0&&(r.depthPacking=this.depthPacking),this.linewidth!==void 0&&(r.linewidth=this.linewidth),this.linecap!==void 0&&(r.linecap=this.linecap),this.linejoin!==void 0&&(r.linejoin=this.linejoin),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.wireframe!==void 0&&(r.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(r.flatShading=this.flatShading),this.fog!==void 0&&(r.fog=this.fog),Object.keys(this.userData).length>0&&(r.userData=this.userData);function o(l){const c=[];for(const d in l){const h=l[d];delete h.metadata,c.push(h)}return c}if(t){const l=o(e.textures),c=o(e.images);l.length>0&&(r.textures=l),c.length>0&&(r.images=c)}return r}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new vt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(r=>new or().fromJSON(r))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let r=e.normalScale;Array.isArray(r)===!1&&(r=[r,r]),this.normalScale=new Ze().fromArray(r)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const o=t.length;r=new Array(o);for(let l=0;l!==o;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Tu extends Wr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Zs;const to=new j,Js=new j,Qs=new j,ea=new Ze,no=new Ze,C0=new Bt,Ul=new j,io=new j,Fl=new j,sg=new Ze,Hf=new Ze,ag=new Ze;class mu extends Tn{constructor(e=new Tu){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new An;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new ny(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new wu(r,3,0,!1)),Zs.setAttribute("uv",new wu(r,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new Ze(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Lt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),C0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Qs.z);const r=this.material.rotation;let o,l;r!==0&&(l=Math.cos(r),o=Math.sin(r));const c=this.center;Ol(Ul.set(-.5,-.5,0),Qs,c,Js,o,l),Ol(io.set(.5,-.5,0),Qs,c,Js,o,l),Ol(Fl.set(.5,.5,0),Qs,c,Js,o,l),sg.set(0,0),Hf.set(1,0),ag.set(1,1);let d=e.ray.intersectTriangle(Ul,io,Fl,!1,to);if(d===null&&(Ol(io.set(-.5,.5,0),Qs,c,Js,o,l),Hf.set(0,1),d=e.ray.intersectTriangle(Ul,Fl,io,!1,to),d===null))return;const h=e.ray.origin.distanceTo(to);h<e.near||h>e.far||t.push({distance:h,point:to.clone(),uv:ur.getInterpolation(to,Ul,io,Fl,sg,Hf,ag,new Ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){const t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}}function Ol(s,e,t,r,o,l){ea.subVectors(s,t).addScalar(.5).multiply(r),o!==void 0?(no.x=l*ea.x-o*ea.y,no.y=o*ea.x+l*ea.y):no.copy(ea),s.copy(e),s.x+=no.x,s.y+=no.y,s.applyMatrix4(C0)}const ar=new j,Gf=new j,kl=new j,Bl=new j;class Du{constructor(e=new j,t=new j(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ar)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ar.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ar.copy(this.origin).addScaledVector(this.direction,t),ar.distanceToSquared(e))}distanceSqToSegment(e,t,r,o){Gf.copy(e).add(t).multiplyScalar(.5),kl.copy(t).sub(e).normalize(),Bl.copy(this.origin).sub(Gf);const l=e.distanceTo(t)*.5,c=-this.direction.dot(kl),d=Bl.dot(this.direction),h=-Bl.dot(kl),p=Bl.lengthSq(),v=Math.abs(1-c*c);let S,_,M,E;if(v>0)if(S=c*h-d,_=c*d-h,E=l*v,S>=0)if(_>=-E)if(_<=E){const C=1/v;S*=C,_*=C,M=S*(S+c*_+2*d)+_*(c*S+_+2*h)+p}else _=l,S=Math.max(0,-(c*_+d)),M=-S*S+_*(_+2*h)+p;else _=-l,S=Math.max(0,-(c*_+d)),M=-S*S+_*(_+2*h)+p;else _<=-E?(S=Math.max(0,-(-c*l+d)),_=S>0?-l:Math.min(Math.max(-l,-h),l),M=-S*S+_*(_+2*h)+p):_<=E?(S=0,_=Math.min(Math.max(-l,-h),l),M=_*(_+2*h)+p):(S=Math.max(0,-(c*l+d)),_=S>0?l:Math.min(Math.max(-l,-h),l),M=-S*S+_*(_+2*h)+p);else _=c>0?-l:l,S=Math.max(0,-(c*_+d)),M=-S*S+_*(_+2*h)+p;return r&&r.copy(this.origin).addScaledVector(this.direction,S),o&&o.copy(Gf).addScaledVector(kl,_),M}intersectSphere(e,t){if(e.radius<0)return null;ar.subVectors(e.center,this.origin);const r=ar.dot(this.direction),o=ar.dot(ar)-r*r,l=e.radius*e.radius;if(o>l)return null;const c=Math.sqrt(l-o),d=r-c,h=r+c;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,o,l,c,d,h;const p=1/this.direction.x,v=1/this.direction.y,S=1/this.direction.z,_=this.origin;return p>=0?(r=(e.min.x-_.x)*p,o=(e.max.x-_.x)*p):(r=(e.max.x-_.x)*p,o=(e.min.x-_.x)*p),v>=0?(l=(e.min.y-_.y)*v,c=(e.max.y-_.y)*v):(l=(e.max.y-_.y)*v,c=(e.min.y-_.y)*v),r>c||l>o||((l>r||isNaN(r))&&(r=l),(c<o||isNaN(o))&&(o=c),S>=0?(d=(e.min.z-_.z)*S,h=(e.max.z-_.z)*S):(d=(e.max.z-_.z)*S,h=(e.min.z-_.z)*S),r>h||d>o)||((d>r||r!==r)&&(r=d),(h<o||o!==o)&&(o=h),o<0)?null:this.at(r>=0?r:o,t)}intersectsBox(e){return this.intersectBox(e,ar)!==null}intersectTriangle(e,t,r,o,l){const c=this.origin,d=this.direction,h=d.x,p=d.y,v=d.z,S=e.x-c.x,_=e.y-c.y,M=e.z-c.z,E=t.x-c.x,C=t.y-c.y,x=t.z-c.z,y=r.x-c.x,b=r.y-c.y,I=r.z-c.z,P=Math.abs(h),N=Math.abs(p),L=Math.abs(v);let g,R,G,O,X,F,H,ne,re,fe,K,$;if(P>=N&&P>=L?(G=h,F=S,re=E,$=y,h>=0?(g=p,R=v,O=_,X=M,H=C,ne=x,fe=b,K=I):(g=v,R=p,O=M,X=_,H=x,ne=C,fe=I,K=b)):N>=L?(G=p,F=_,re=C,$=b,p>=0?(g=v,R=h,O=M,X=S,H=x,ne=E,fe=I,K=y):(g=h,R=v,O=S,X=M,H=E,ne=x,fe=y,K=I)):(G=v,F=M,re=x,$=I,v>=0?(g=h,R=p,O=S,X=_,H=E,ne=C,fe=y,K=b):(g=p,R=h,O=_,X=S,H=C,ne=E,fe=b,K=y)),G===0)return null;const Z=g/G,Q=R/G,k=1/G,te=O-Z*F,Re=X-Q*F,ee=H-Z*re,pe=ne-Q*re,ye=fe-Z*$,De=K-Q*$,xe=ye*pe-De*ee,ke=te*De-Re*ye,lt=ee*Re-pe*te;if(o){if(xe<0||ke<0||lt<0)return null}else if((xe<0||ke<0||lt<0)&&(xe>0||ke>0||lt>0))return null;const Fe=xe+ke+lt;if(Fe===0)return null;const et=k*(xe*F+ke*re+lt*$);return(Fe>0?et<0:et>0)?null:this.at(et/Fe,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class xo extends Wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=s0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const og=new Bt,ls=new Du,zl=new ms,lg=new j,Hl=new j,Gl=new j,Vl=new j,ug=new j,cg=new j,fg=new j,Wl=new Ze,Xl=new Ze,Yl=new Ze,Vf=new qt,ql=new qt,dg=new j,jl=new j;class Un extends Tn{constructor(e=new An,t=new xo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,r){const o=this.geometry,l=o.attributes[e],c=o.morphAttributes[e],d=o.morphTargetsRelative;r.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(c&&h){ql.setScalar(0);for(let p=0,v=c.length;p<v;p++){const S=h[p];S!==0&&(Vf.fromBufferAttribute(c[p],t),d?ql.addScaledVector(Vf,S):ql.addScaledVector(Vf.sub(r),S))}r.add(ql)}return r}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),zl.copy(r.boundingSphere),zl.applyMatrix4(l),ls.copy(e.ray).recast(e.near),!(zl.containsPoint(ls.origin)===!1&&(ls.intersectSphere(zl,lg)===null||ls.origin.distanceToSquared(lg)>(e.far-e.near)**2))&&(og.copy(l).invert(),ls.copy(e.ray).applyMatrix4(og),!(r.boundingBox!==null&&ls.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,r){let o;const l=this.geometry,c=this.material,d=l.index,h=l.attributes.position,p=l.attributes.uv,v=l.attributes.uv1,S=l.attributes.normal,_=l.groups,M=l.drawRange;if(d!==null)if(Array.isArray(c))for(let E=0,C=_.length;E<C;E++){const x=_[E],y=c[x.materialIndex],b=Math.max(x.start,M.start),I=Math.min(d.count,Math.min(x.start+x.count,M.start+M.count));for(let P=b,N=I;P<N;P+=3){const L=d.getX(P),g=d.getX(P+1),R=d.getX(P+2);o=$l(this,y,e,r,p,v,S,L,g,R),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),C=Math.min(d.count,M.start+M.count);for(let x=E,y=C;x<y;x+=3){const b=d.getX(x),I=d.getX(x+1),P=d.getX(x+2);o=$l(this,c,e,r,p,v,S,b,I,P),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}else if(h!==void 0)if(Array.isArray(c))for(let E=0,C=_.length;E<C;E++){const x=_[E],y=c[x.materialIndex],b=Math.max(x.start,M.start),I=Math.min(h.count,Math.min(x.start+x.count,M.start+M.count));for(let P=b,N=I;P<N;P+=3){const L=P,g=P+1,R=P+2;o=$l(this,y,e,r,p,v,S,L,g,R),o&&(o.faceIndex=Math.floor(P/3),o.face.materialIndex=x.materialIndex,t.push(o))}}else{const E=Math.max(0,M.start),C=Math.min(h.count,M.start+M.count);for(let x=E,y=C;x<y;x+=3){const b=x,I=x+1,P=x+2;o=$l(this,c,e,r,p,v,S,b,I,P),o&&(o.faceIndex=Math.floor(x/3),t.push(o))}}}}function ay(s,e,t,r,o,l,c,d){let h;if(e.side===Zn?h=r.intersectTriangle(c,l,o,!0,d):h=r.intersectTriangle(o,l,c,e.side===cs,d),h===null)return null;jl.copy(d),jl.applyMatrix4(s.matrixWorld);const p=t.ray.origin.distanceTo(jl);return p<t.near||p>t.far?null:{distance:p,point:jl.clone(),object:s}}function $l(s,e,t,r,o,l,c,d,h,p){s.getVertexAttribute("position",d,Hl),s.getVertexAttribute("position",h,Gl),s.getVertexAttribute("position",p,Vl);const v=ay(s,e,t,r,Hl,Gl,Vl,dg);if(v){const S=new j;ur.getBarycoord(dg,Hl,Gl,Vl,S),o&&(s.getVertexAttribute("uv",d,Wl),s.getVertexAttribute("uv",h,Xl),s.getVertexAttribute("uv",p,Yl),v.uv=new Ze().addScaledVector(Wl,S.x).addScaledVector(Xl,S.y).addScaledVector(Yl,S.z)),l&&(s.getVertexAttribute("uv1",d,Wl),s.getVertexAttribute("uv1",h,Xl),s.getVertexAttribute("uv1",p,Yl),v.uv1=new Ze().addScaledVector(Wl,S.x).addScaledVector(Xl,S.y).addScaledVector(Yl,S.z)),c&&(s.getVertexAttribute("normal",d,ug),s.getVertexAttribute("normal",h,cg),s.getVertexAttribute("normal",p,fg),v.normal=new j().addScaledVector(ug,S.x).addScaledVector(cg,S.y).addScaledVector(fg,S.z),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const _={a:d,b:h,c:p,normal:new j,materialIndex:0};ur.getNormal(Hl,Gl,Vl,_.normal),v.face=_,v.barycoord=S}return v}class eh extends Fn{constructor(e=null,t=1,r=1,o,l,c,d,h,p=sn,v=sn,S,_){super(null,c,d,h,p,v,o,l,S,_),this.isDataTexture=!0,this.image={data:e,width:t,height:r},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hg extends hr{constructor(e,t,r,o=1){super(e,t,r),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=o}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ta=new Bt,pg=new Bt,Kl=[],mg=new ps,oy=new Bt,ro=new Un,so=new ms;class ly extends Un{constructor(e,t,r){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hg(new Float32Array(r*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=r,this.boundingBox=null,this.boundingSphere=null;for(let o=0;o<r;o++)this.setMatrixAt(o,oy)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ps),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,ta),mg.copy(e.boundingBox).applyMatrix4(ta),this.boundingBox.union(mg)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ms),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let r=0;r<t;r++)this.getMatrixAt(r,ta),so.copy(e.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const r=t.morphTargetInfluences,o=this.morphTexture.source.data.data,l=r.length+1,c=e*l+1;for(let d=0;d<r.length;d++)r[d]=o[c+d]}raycast(e,t){const r=this.matrixWorld,o=this.count;if(ro.geometry=this.geometry,ro.material=this.material,ro.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(r),e.ray.intersectsSphere(so)!==!1))for(let l=0;l<o;l++){this.getMatrixAt(l,ta),pg.multiplyMatrices(r,ta),ro.matrixWorld=pg,ro.raycast(e,Kl);for(let c=0,d=Kl.length;c<d;c++){const h=Kl[c];h.instanceId=l,h.object=this,t.push(h)}Kl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hg(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const r=t.morphTargetInfluences,o=r.length+1;this.morphTexture===null&&(this.morphTexture=new eh(new Float32Array(o*this.count),o,this.count,Yd,pi));const l=this.morphTexture.source.data.data;let c=0;for(let p=0;p<r.length;p++)c+=r[p];const d=this.geometry.morphTargetsRelative?1:1-c,h=o*e;return l[h]=d,l.set(r,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}}const us=new ms,uy=new Ze(.5,.5),Zl=new j;class yo{constructor(e=new or,t=new or,r=new or,o=new or,l=new or,c=new or){this.planes=[e,t,r,o,l,c]}set(e,t,r,o,l,c){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(o),d[4].copy(l),d[5].copy(c),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=bi,r=!1){const o=this.planes,l=e.elements,c=l[0],d=l[1],h=l[2],p=l[3],v=l[4],S=l[5],_=l[6],M=l[7],E=l[8],C=l[9],x=l[10],y=l[11],b=l[12],I=l[13],P=l[14],N=l[15];if(o[0].setComponents(p-c,M-v,y-E,N-b).normalize(),o[1].setComponents(p+c,M+v,y+E,N+b).normalize(),o[2].setComponents(p+d,M+S,y+C,N+I).normalize(),o[3].setComponents(p-d,M-S,y-C,N-I).normalize(),r)o[4].setComponents(h,_,x,P).normalize(),o[5].setComponents(p-h,M-_,y-x,N-P).normalize();else if(o[4].setComponents(p-h,M-_,y-x,N-P).normalize(),t===bi)o[5].setComponents(p+h,M+_,y+x,N+P).normalize();else if(t===_o)o[5].setComponents(h,_,x,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){us.center.set(0,0,0);const t=uy.distanceTo(e.center);return us.radius=.7071067811865476+t,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){const t=this.planes,r=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const o=t[r];if(Zl.x=o.normal.x>0?e.max.x:e.min.x,Zl.y=o.normal.y>0?e.max.y:e.min.y,Zl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Zl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const gg=new Bt;class th{constructor(){this.coordinateSystem=bi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,r=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];gg.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),r[o]===void 0&&(r[o]=new yo),r[o].setFromProjectionMatrix(gg,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let r=0;r<this._count;r++)if(t[r].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,r=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new yo),t[o].copy(r[o]);return this._count=e._count,this}clone(){return new th().copy(this)}}class P0 extends Wr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new vt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Au=new j,Ru=new j,_g=new Bt,ao=new Du,Jl=new ms,Wf=new j,vg=new j;class L0 extends Tn{constructor(e=new An,t=new P0){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let o=1,l=t.count;o<l;o++)Au.fromBufferAttribute(t,o-1),Ru.fromBufferAttribute(t,o),r[o]=r[o-1],r[o]+=Au.distanceTo(Ru);e.setAttribute("lineDistance",new jt(r,1))}else mt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Line.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Jl.copy(r.boundingSphere),Jl.applyMatrix4(o),Jl.radius+=l,e.ray.intersectsSphere(Jl)===!1)return;_g.copy(o).invert(),ao.copy(e.ray).applyMatrix4(_g);const d=l/o.getMaxScaleOnAxis(),h=d*d,p=this.isLineSegments?2:1,v=r.index,_=r.attributes.position;if(v!==null){const M=Math.max(0,c.start),E=Math.min(v.count,c.start+c.count);for(let C=M,x=E-1;C<x;C+=p){const y=v.getX(C),b=v.getX(C+1),I=Ql(this,e,ao,h,y,b,C);I&&t.push(I)}if(this.isLineLoop){const C=v.getX(E-1),x=v.getX(M),y=Ql(this,e,ao,h,C,x,E-1);y&&t.push(y)}}else{const M=Math.max(0,c.start),E=Math.min(_.count,c.start+c.count);for(let C=M,x=E-1;C<x;C+=p){const y=Ql(this,e,ao,h,C,C+1,C);y&&t.push(y)}if(this.isLineLoop){const C=Ql(this,e,ao,h,E-1,M,E-1);C&&t.push(C)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Ql(s,e,t,r,o,l,c){const d=s.geometry.attributes.position;if(Au.fromBufferAttribute(d,o),Ru.fromBufferAttribute(d,l),t.distanceSqToSegment(Au,Ru,Wf,vg)>r)return;Wf.applyMatrix4(s.matrixWorld);const p=e.ray.origin.distanceTo(Wf);if(!(p<e.near||p>e.far))return{distance:p,point:vg.clone().applyMatrix4(s.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:s}}class cy extends L0{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class D0 extends Wr{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new vt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const xg=new Bt,Od=new Du,eu=new ms,tu=new j;class yg extends Tn{constructor(e=new An,t=new D0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const r=this.geometry,o=this.matrixWorld,l=e.params.Points.threshold,c=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),eu.copy(r.boundingSphere),eu.applyMatrix4(o),eu.radius+=l,e.ray.intersectsSphere(eu)===!1)return;xg.copy(o).invert(),Od.copy(e.ray).applyMatrix4(xg);const d=l/o.getMaxScaleOnAxis(),h=d*d,p=r.index,S=r.attributes.position;if(p!==null){const _=Math.max(0,c.start),M=Math.min(p.count,c.start+c.count);for(let E=_,C=M;E<C;E++){const x=p.getX(E);tu.fromBufferAttribute(S,x),Sg(tu,x,h,o,e,t,this)}}else{const _=Math.max(0,c.start),M=Math.min(S.count,c.start+c.count);for(let E=_,C=M;E<C;E++)tu.fromBufferAttribute(S,E),Sg(tu,E,h,o,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const o=t[r[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=o.length;l<c;l++){const d=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Sg(s,e,t,r,o,l,c){const d=Od.distanceSqToPoint(s);if(d<t){const h=new j;Od.closestPointToPoint(s,h),h.applyMatrix4(r);const p=o.ray.origin.distanceTo(h);if(p<o.near||p>o.far)return;l.push({distance:p,distanceToRay:Math.sqrt(d),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class N0 extends Fn{constructor(e=[],t=Hr,r,o,l,c,d,h,p,v){super(e,t,r,o,l,c,d,h,p,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Mg extends Fn{constructor(e,t,r,o,l,c,d,h,p){super(e,t,r,o,l,c,d,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ca extends Fn{constructor(e,t,r=Yi,o,l,c,d=sn,h=sn,p,v=pr,S=1){if(v!==pr&&v!==lr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:S};super(_,o,l,c,d,h,v,r,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qd(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class I0 extends ca{constructor(e,t=Yi,r=Hr,o,l,c=sn,d=sn,h,p=pr){const v={width:e,height:e,depth:1},S=[v,v,v,v,v,v];super(e,e,t,r,o,l,c,d,h,p),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class U0 extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class da extends An{constructor(e=1,t=1,r=1,o=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:o,heightSegments:l,depthSegments:c};const d=this;o=Math.floor(o),l=Math.floor(l),c=Math.floor(c);const h=[],p=[],v=[],S=[];let _=0,M=0;E("z","y","x",-1,-1,r,t,e,c,l,0),E("z","y","x",1,-1,r,t,-e,c,l,1),E("x","z","y",1,1,e,r,t,o,c,2),E("x","z","y",1,-1,e,r,-t,o,c,3),E("x","y","z",1,-1,e,t,r,o,l,4),E("x","y","z",-1,-1,e,t,-r,o,l,5),this.setIndex(h),this.setAttribute("position",new jt(p,3)),this.setAttribute("normal",new jt(v,3)),this.setAttribute("uv",new jt(S,2));function E(C,x,y,b,I,P,N,L,g,R,G){const O=P/g,X=N/R,F=P/2,H=N/2,ne=L/2,re=g+1,fe=R+1;let K=0,$=0;const Z=new j;for(let Q=0;Q<fe;Q++){const k=Q*X-H;for(let te=0;te<re;te++){const Re=te*O-F;Z[C]=Re*b,Z[x]=k*I,Z[y]=ne,p.push(Z.x,Z.y,Z.z),Z[C]=0,Z[x]=0,Z[y]=L>0?1:-1,v.push(Z.x,Z.y,Z.z),S.push(te/g),S.push(1-Q/R),K+=1}}for(let Q=0;Q<R;Q++)for(let k=0;k<g;k++){const te=_+k+re*Q,Re=_+k+re*(Q+1),ee=_+(k+1)+re*(Q+1),pe=_+(k+1)+re*Q;h.push(te,Re,pe),h.push(Re,ee,pe),$+=6}d.addGroup(M,$,G),M+=$,_+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new da(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Nu extends An{constructor(e=1,t=1,r=1,o=32,l=1,c=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:o,heightSegments:l,openEnded:c,thetaStart:d,thetaLength:h};const p=this;o=Math.floor(o),l=Math.floor(l);const v=[],S=[],_=[],M=[];let E=0;const C=[],x=r/2;let y=0;b(),c===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(v),this.setAttribute("position",new jt(S,3)),this.setAttribute("normal",new jt(_,3)),this.setAttribute("uv",new jt(M,2));function b(){const P=new j,N=new j;let L=0;const g=(t-e)/r;for(let R=0;R<=l;R++){const G=[],O=R/l,X=O*(t-e)+e;for(let F=0;F<=o;F++){const H=F/o,ne=H*h+d,re=Math.sin(ne),fe=Math.cos(ne);N.x=X*re,N.y=-O*r+x,N.z=X*fe,S.push(N.x,N.y,N.z),P.set(re,g,fe).normalize(),_.push(P.x,P.y,P.z),M.push(H,1-O),G.push(E++)}C.push(G)}for(let R=0;R<o;R++)for(let G=0;G<l;G++){const O=C[G][R],X=C[G+1][R],F=C[G+1][R+1],H=C[G][R+1];(e>0||G!==0)&&(v.push(O,X,H),L+=3),(t>0||G!==l-1)&&(v.push(X,F,H),L+=3)}p.addGroup(y,L,0),y+=L}function I(P){const N=E,L=new Ze,g=new j;let R=0;const G=P===!0?e:t,O=P===!0?1:-1;for(let F=1;F<=o;F++)S.push(0,x*O,0),_.push(0,O,0),M.push(.5,.5),E++;const X=E;for(let F=0;F<=o;F++){const ne=F/o*h+d,re=Math.cos(ne),fe=Math.sin(ne);g.x=G*fe,g.y=x*O,g.z=G*re,S.push(g.x,g.y,g.z),_.push(0,O,0),L.x=re*.5+.5,L.y=fe*.5*O+.5,M.push(L.x,L.y),E++}for(let F=0;F<o;F++){const H=N+F,ne=X+F;P===!0?v.push(ne,ne+1,H):v.push(ne+1,ne,H),R+=3}p.addGroup(y,R,P===!0?1:2),y+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nu(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class nh extends Nu{constructor(e=1,t=1,r=32,o=1,l=!1,c=0,d=Math.PI*2){super(0,e,t,r,o,l,c,d),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:r,heightSegments:o,openEnded:l,thetaStart:c,thetaLength:d}}static fromJSON(e){return new nh(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ih extends An{constructor(e=[],t=[],r=1,o=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:r,detail:o};const l=[],c=[];d(o),p(r),v(),this.setAttribute("position",new jt(l,3)),this.setAttribute("normal",new jt(l.slice(),3)),this.setAttribute("uv",new jt(c,2)),o===0?this.computeVertexNormals():this.normalizeNormals();function d(b){const I=new j,P=new j,N=new j;for(let L=0;L<t.length;L+=3)M(t[L+0],I),M(t[L+1],P),M(t[L+2],N),h(I,P,N,b)}function h(b,I,P,N){const L=N+1,g=[];for(let R=0;R<=L;R++){g[R]=[];const G=b.clone().lerp(P,R/L),O=I.clone().lerp(P,R/L),X=L-R;for(let F=0;F<=X;F++)F===0&&R===L?g[R][F]=G:g[R][F]=G.clone().lerp(O,F/X)}for(let R=0;R<L;R++)for(let G=0;G<2*(L-R)-1;G++){const O=Math.floor(G/2);G%2===0?(_(g[R][O+1]),_(g[R+1][O]),_(g[R][O])):(_(g[R][O+1]),_(g[R+1][O+1]),_(g[R+1][O]))}}function p(b){const I=new j;for(let P=0;P<l.length;P+=3)I.x=l[P+0],I.y=l[P+1],I.z=l[P+2],I.normalize().multiplyScalar(b),l[P+0]=I.x,l[P+1]=I.y,l[P+2]=I.z}function v(){const b=new j;for(let I=0;I<l.length;I+=3){b.x=l[I+0],b.y=l[I+1],b.z=l[I+2];const P=x(b)/2/Math.PI+.5,N=y(b)/Math.PI+.5;c.push(P,1-N)}E(),S()}function S(){for(let b=0;b<c.length;b+=6){const I=c[b+0],P=c[b+2],N=c[b+4],L=Math.max(I,P,N),g=Math.min(I,P,N);L>.9&&g<.1&&(I<.2&&(c[b+0]+=1),P<.2&&(c[b+2]+=1),N<.2&&(c[b+4]+=1))}}function _(b){l.push(b.x,b.y,b.z)}function M(b,I){const P=b*3;I.x=e[P+0],I.y=e[P+1],I.z=e[P+2]}function E(){const b=new j,I=new j,P=new j,N=new j,L=new Ze,g=new Ze,R=new Ze;for(let G=0,O=0;G<l.length;G+=9,O+=6){b.set(l[G+0],l[G+1],l[G+2]),I.set(l[G+3],l[G+4],l[G+5]),P.set(l[G+6],l[G+7],l[G+8]),L.set(c[O+0],c[O+1]),g.set(c[O+2],c[O+3]),R.set(c[O+4],c[O+5]),N.copy(b).add(I).add(P).divideScalar(3);const X=x(N);C(L,O+0,b,X),C(g,O+2,I,X),C(R,O+4,P,X)}}function C(b,I,P,N){N<0&&b.x===1&&(c[I]=b.x-1),P.x===0&&P.z===0&&(c[I]=N/2/Math.PI+.5)}function x(b){return Math.atan2(b.z,-b.x)}function y(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ih(e.vertices,e.indices,e.radius,e.detail)}}class rh extends ih{constructor(e=1,t=0){const r=(1+Math.sqrt(5))/2,o=1/r,l=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-o,-r,0,-o,r,0,o,-r,0,o,r,-o,-r,0,-o,r,0,o,-r,0,o,r,0,-r,0,-o,r,0,-o,-r,0,o,r,0,o],c=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(l,c,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new rh(e.radius,e.detail)}}class Iu extends An{constructor(e=1,t=1,r=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:o};const l=e/2,c=t/2,d=Math.floor(r),h=Math.floor(o),p=d+1,v=h+1,S=e/d,_=t/h,M=[],E=[],C=[],x=[];for(let y=0;y<v;y++){const b=y*_-c;for(let I=0;I<p;I++){const P=I*S-l;E.push(P,-b,0),C.push(0,0,1),x.push(I/d),x.push(1-y/h)}}for(let y=0;y<h;y++)for(let b=0;b<d;b++){const I=b+p*y,P=b+p*(y+1),N=b+1+p*(y+1),L=b+1+p*y;M.push(I,P,L),M.push(P,N,L)}this.setIndex(M),this.setAttribute("position",new jt(E,3)),this.setAttribute("normal",new jt(C,3)),this.setAttribute("uv",new jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Iu(e.width,e.height,e.widthSegments,e.heightSegments)}}class sh extends An{constructor(e=.5,t=1,r=32,o=1,l=0,c=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:r,phiSegments:o,thetaStart:l,thetaLength:c},r=Math.max(3,r),o=Math.max(1,o);const d=[],h=[],p=[],v=[];let S=e;const _=(t-e)/o,M=new j,E=new Ze;for(let C=0;C<=o;C++){for(let x=0;x<=r;x++){const y=l+x/r*c;M.x=S*Math.cos(y),M.y=S*Math.sin(y),h.push(M.x,M.y,M.z),p.push(0,0,1),E.x=(M.x/t+1)/2,E.y=(M.y/t+1)/2,v.push(E.x,E.y)}S+=_}for(let C=0;C<o;C++){const x=C*(r+1);for(let y=0;y<r;y++){const b=y+x,I=b,P=b+r+1,N=b+r+2,L=b+1;d.push(I,P,L),d.push(P,N,L)}}this.setIndex(d),this.setAttribute("position",new jt(h,3)),this.setAttribute("normal",new jt(p,3)),this.setAttribute("uv",new jt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sh(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class So extends An{constructor(e=1,t=32,r=16,o=0,l=Math.PI*2,c=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:o,phiLength:l,thetaStart:c,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(c+d,Math.PI);let p=0;const v=[],S=new j,_=new j,M=[],E=[],C=[],x=[];for(let y=0;y<=r;y++){const b=[],I=y/r,P=c+I*d,N=e*Math.cos(P),L=Math.sqrt(e*e-N*N);let g=0;y===0&&c===0?g=.5/t:y===r&&h===Math.PI&&(g=-.5/t);for(let R=0;R<=t;R++){const G=R/t,O=o+G*l;S.x=-L*Math.cos(O),S.y=N,S.z=L*Math.sin(O),E.push(S.x,S.y,S.z),_.copy(S).normalize(),C.push(_.x,_.y,_.z),x.push(G+g,1-I),b.push(p++)}v.push(b)}for(let y=0;y<r;y++)for(let b=0;b<t;b++){const I=v[y][b+1],P=v[y][b],N=v[y+1][b],L=v[y+1][b+1];(y!==0||c>0)&&M.push(I,P,L),(y!==r-1||h<Math.PI)&&M.push(P,N,L)}this.setIndex(M),this.setAttribute("position",new jt(E,3)),this.setAttribute("normal",new jt(C,3)),this.setAttribute("uv",new jt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new So(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function fa(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const o=s[t][r];if(Eg(o))o.isRenderTargetTexture?(mt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=o.clone();else if(Array.isArray(o))if(Eg(o[0])){const l=[];for(let c=0,d=o.length;c<d;c++)l[c]=o[c].clone();e[t][r]=l}else e[t][r]=o.slice();else e[t][r]=o}}return e}function Hn(s){const e={};for(let t=0;t<s.length;t++){const r=fa(s[t]);for(const o in r)e[o]=r[o]}return e}function Eg(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function fy(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function F0(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}const dy={clone:fa,merge:Hn};var hy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,py=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gr extends Wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hy,this.fragmentShader=py,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=fa(e.uniforms),this.uniformsGroups=fy(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?t.uniforms[o]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[o]={type:"m4",value:c.toArray()}:t.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const o in this.extensions)this.extensions[o]===!0&&(r[o]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const r in e.uniforms){const o=e.uniforms[r];switch(this.uniforms[r]={},o.type){case"t":this.uniforms[r].value=t[o.value]||null;break;case"c":this.uniforms[r].value=new vt().setHex(o.value);break;case"v2":this.uniforms[r].value=new Ze().fromArray(o.value);break;case"v3":this.uniforms[r].value=new j().fromArray(o.value);break;case"v4":this.uniforms[r].value=new qt().fromArray(o.value);break;case"m3":this.uniforms[r].value=new _t().fromArray(o.value);break;case"m4":this.uniforms[r].value=new Bt().fromArray(o.value);break;default:this.uniforms[r].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const r in e.extensions)this.extensions[r]=e.extensions[r];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class my extends gr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class po extends Wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fd,this.normalScale=new Ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class gy extends po{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ze(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ci('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class _y extends Wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class vy extends Wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class ah extends Tn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new vt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class xy extends ah{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new vt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Xf=new Bt,wg=new j,Tg=new j;class O0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ze(512,512),this.mapType=si,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new Ze(1,1),this._viewportCount=1,this._viewports=[new qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;wg.setFromMatrixPosition(e.matrixWorld),t.position.copy(wg),Tg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,r,o){Xf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),r.setFromProjectionMatrix(Xf,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,c=o?o.z/l.x:1,d=o?o.w/l.y:1,h=o?o.x/l.x:0,p=o?o.y/l.y:0;e.coordinateSystem===_o||e.reversedDepth?t.set(.5*c,0,0,.5*c+h,0,.5*d,0,.5*d+p,0,0,1,0,0,0,0,1):t.set(.5*c,0,0,.5*c+h,0,.5*d,0,.5*d+p,0,0,.5,.5,0,0,0,1),t.multiply(Xf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const nu=new j,iu=new mr,Bi=new j;class k0 extends Tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nu,iu,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nu,iu,Bi.set(1,1,1)).invert()}updateWorldMatrix(e,t,r=!1){const o=super.updateWorldMatrix(e,t,r);return this.matrixWorld.decompose(nu,iu,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nu,iu,Bi.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const kr=new j,Ag=new Ze,Rg=new Ze;class hi extends k0{constructor(e=50,t=1,r=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=vo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(fo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vo*2*Math.atan(Math.tan(fo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Ag,Rg),t.subVectors(Rg,Ag)}setViewOffset(e,t,r,o,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(fo*.5*this.fov)/this.zoom,r=2*t,o=this.aspect*r,l=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,p=c.fullHeight;l+=c.offsetX*o/h,t-=c.offsetY*r/p,o*=c.width/h,r*=c.height/p}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-r,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class yy extends O0{constructor(){super(new hi(90,1,.5,500)),this.isPointLightShadow=!0}}class bg extends ah{constructor(e,t,r=0,o=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=r,this.decay=o,this.shadow=new yy}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class B0 extends k0{constructor(e=-1,t=1,r=1,o=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=o,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,o,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=o,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=r-e,c=r+e,d=o+t,h=o-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,d-=v*this.view.offsetY,h=d-v*this.view.height}this.projectionMatrix.makeOrthographic(l,c,d,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Sy extends O0{constructor(){super(new B0(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class My extends ah{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tn.DEFAULT_UP),this.updateMatrix(),this.target=new Tn,this.shadow=new Sy}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const na=-90,ia=1;class oh extends Tn{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new hi(na,ia,e,t);o.layers=this.layers,this.add(o);const l=new hi(na,ia,e,t);l.layers=this.layers,this.add(l);const c=new hi(na,ia,e,t);c.layers=this.layers,this.add(c);const d=new hi(na,ia,e,t);d.layers=this.layers,this.add(d);const h=new hi(na,ia,e,t);h.layers=this.layers,this.add(h);const p=new hi(na,ia,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,o,l,c,d,h]=t;for(const p of t)this.remove(p);if(e===bi)r.up.set(0,1,0),r.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===_o)r.up.set(0,-1,0),r.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,d,h,p,v]=this.children,S=e.getRenderTarget(),_=e.getActiveCubeFace(),M=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const C=r.texture.mipmapsAutoUpdate;r.texture.mipmapsAutoUpdate=!1;let x=!1;e.isWebGLRenderer===!0?x=e.state.buffers.depth.getReversed():x=e.reversedDepthBuffer,e.setRenderTarget(r,0,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(r,1,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(r,2,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(r,3,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(r,4,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),r.texture.mipmapsAutoUpdate=C,e.setRenderTarget(r,5,o),x&&e.autoClear===!1&&e.clearDepth(),e.render(t,v),e.setRenderTarget(S,_,M),e.xr.enabled=E,r.texture.needsPMREMUpdate=!0}}class Ey extends hi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Cg{constructor(e=1,t=0,r=0){this.radius=e,this.phi=t,this.theta=r}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=wt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(wt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class wy extends Gr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function Pg(s,e,t,r){const o=Ty(r);switch(t){case _0:return s*e;case Yd:return s*e/o.components*o.byteLength;case qd:return s*e/o.components*o.byteLength;case hs:return s*e*2/o.components*o.byteLength;case jd:return s*e*2/o.components*o.byteLength;case v0:return s*e*3/o.components*o.byteLength;case Vi:return s*e*4/o.components*o.byteLength;case $d:return s*e*4/o.components*o.byteLength;case fu:case du:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case hu:case pu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case od:case ud:return Math.max(s,16)*Math.max(e,8)/4;case ad:case ld:return Math.max(s,8)*Math.max(e,8)/2;case cd:case fd:case hd:case pd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case dd:case _u:case md:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case gd:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case _d:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case vd:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case xd:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case yd:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Sd:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Md:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case Ed:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case wd:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case Td:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Ad:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Rd:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case bd:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Cd:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Pd:case Ld:case Dd:return Math.ceil(s/4)*Math.ceil(e/4)*16;case Nd:case Id:return Math.ceil(s/4)*Math.ceil(e/4)*8;case vu:case Ud:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ty(s){switch(s){case si:case h0:return{byteLength:1,components:1};case go:case p0:case qi:return{byteLength:2,components:1};case Wd:case Xd:return{byteLength:2,components:4};case Yi:case Vd:case pi:return{byteLength:4,components:1};case m0:case g0:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Hd}}));typeof window<"u"&&(window.__THREE__?mt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Hd);function z0(){let s=null,e=!1,t=null,r=null;function o(l,c){r=s.requestAnimationFrame(o),t(l,c)}return{start:function(){e!==!0&&t!==null&&s!==null&&(r=s.requestAnimationFrame(o),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function Ay(s){const e=new WeakMap;function t(h,p){const v=h.array,S=h.usage,_=v.byteLength,M=s.createBuffer();s.bindBuffer(p,M),s.bufferData(p,v,S),h.onUploadCallback();let E;if(v instanceof Float32Array)E=s.FLOAT;else if(typeof Float16Array<"u"&&v instanceof Float16Array)E=s.HALF_FLOAT;else if(v instanceof Uint16Array)E=s.UNSIGNED_SHORT;else if(v instanceof Int16Array)E=s.SHORT;else if(v instanceof Uint32Array)E=s.UNSIGNED_INT;else if(v instanceof Int32Array)E=s.INT;else if(v instanceof Int8Array)E=s.BYTE;else if(v instanceof Uint8Array)E=s.UNSIGNED_BYTE;else if(v instanceof Uint8ClampedArray)E=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+v);return{buffer:M,type:E,bytesPerElement:v.BYTES_PER_ELEMENT,version:h.version,size:_}}function r(h,p,v){const S=p.array,_=p.updateRanges;if(s.bindBuffer(v,h),_.length===0)s.bufferSubData(v,0,S);else{_.sort(o);let M=0;for(let E=1;E<_.length;E++){const C=_[M],x=_[E];x.start<=C.start+C.count+1?C.count=Math.max(C.count,x.start+x.count-C.start):(++M,_[M]=x)}_.length=M+1;for(let E=0,C=_.length;E<C;E++){const x=_[E];s.bufferSubData(v,x.start*S.BYTES_PER_ELEMENT,S,x.start,x.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h,p){return h.start-p.start}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function c(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=e.get(h);p&&(s.deleteBuffer(p.buffer),e.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=e.get(h);(!S||S.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const v=e.get(h);if(v===void 0)e.set(h,t(h,p));else if(v.version<h.version){if(v.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(v.buffer,h,p),v.version=h.version}}return{get:l,remove:c,update:d}}var Ry=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,by=`#ifdef USE_ALPHAHASH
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
#endif`,Cy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Py=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Ly=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ny=`#ifdef USE_AOMAP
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
#endif`,Iy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uy=`#ifdef USE_BATCHING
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
#endif`,Fy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Oy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ky=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,By=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,zy=`#ifdef USE_IRIDESCENCE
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
#endif`,Hy=`#ifdef USE_BUMPMAP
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
#endif`,Gy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jy=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,$y=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ky=`#define PI 3.141592653589793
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
} // validated`,Zy=`vec3 transformedNormal = objectNormal;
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
#endif`,Jy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Qy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,eS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nS="gl_FragColor = linearToOutputTexel( gl_FragColor );",iS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rS=`#ifdef USE_ENVMAP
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
#endif`,sS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,aS=`#ifdef USE_ENVMAP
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
#endif`,oS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,lS=`#ifdef USE_ENVMAP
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
#endif`,uS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hS=`#ifdef USE_GRADIENTMAP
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
}`,pS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_S=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,vS=`#ifdef USE_ANISOTROPY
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
#endif`,xS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,SS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,MS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ES=`PhysicalMaterial material;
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
#endif`,wS=`uniform sampler2D dfgLUT;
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
}`,TS=`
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
#endif`,AS=`#if defined( RE_IndirectDiffuse )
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
#endif`,RS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,CS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,NS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,IS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,US=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,FS=`#if defined( USE_POINTS_UV )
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
#endif`,OS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,kS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,BS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zS=`#if defined( USE_MORPHCOLORS )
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
#endif`,HS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,GS=`#ifdef USE_MORPHTARGETS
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
#endif`,VS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,WS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,XS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,YS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,$S=`#ifdef USE_NORMALMAP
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
#endif`,KS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ZS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,JS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,QS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,tM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,nM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,iM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,sM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,aM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,oM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fM=`float getShadowMask() {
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
}`,dM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,pM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mM=`#ifdef USE_SKINNING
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
#endif`,gM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_M=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yM=`#ifdef USE_TRANSMISSION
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
#endif`,SM=`#ifdef USE_TRANSMISSION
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
#endif`,MM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,EM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,TM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const AM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,RM=`uniform sampler2D t2D;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CM=`uniform float backgroundBlurriness;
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
}`,PM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,LM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,DM=`#include <common>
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
}`,NM=`#if DEPTH_PACKING == 3200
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
}`,IM=`#define DISTANCE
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
}`,UM=`#define DISTANCE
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
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kM=`uniform float scale;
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
}`,BM=`uniform vec3 diffuse;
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
}`,zM=`#include <common>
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
}`,HM=`uniform vec3 diffuse;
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
}`,GM=`#define LAMBERT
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
}`,VM=`#define LAMBERT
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
}`,WM=`#define MATCAP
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
}`,XM=`#define MATCAP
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
}`,YM=`#define NORMAL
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
}`,qM=`#define NORMAL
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
}`,jM=`#define PHONG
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
}`,$M=`#define PHONG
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
}`,KM=`#define STANDARD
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
}`,ZM=`#define STANDARD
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
}`,JM=`#define TOON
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
}`,QM=`#define TOON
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
}`,eE=`uniform float size;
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
}`,tE=`uniform vec3 diffuse;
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
}`,nE=`#include <common>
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
}`,iE=`uniform vec3 color;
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
}`,rE=`uniform float rotation;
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
}`,sE=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:Ry,alphahash_pars_fragment:by,alphamap_fragment:Cy,alphamap_pars_fragment:Py,alphatest_fragment:Ly,alphatest_pars_fragment:Dy,aomap_fragment:Ny,aomap_pars_fragment:Iy,batching_pars_vertex:Uy,batching_vertex:Fy,begin_vertex:Oy,beginnormal_vertex:ky,bsdfs:By,iridescence_fragment:zy,bumpmap_pars_fragment:Hy,clipping_planes_fragment:Gy,clipping_planes_pars_fragment:Vy,clipping_planes_pars_vertex:Wy,clipping_planes_vertex:Xy,color_fragment:Yy,color_pars_fragment:qy,color_pars_vertex:jy,color_vertex:$y,common:Ky,defaultnormal_vertex:Zy,displacementmap_pars_vertex:Jy,displacementmap_vertex:Qy,emissivemap_fragment:eS,emissivemap_pars_fragment:tS,colorspace_fragment:nS,colorspace_pars_fragment:iS,envmap_fragment:rS,envmap_common_pars_fragment:sS,envmap_pars_fragment:aS,envmap_pars_vertex:oS,envmap_physical_pars_fragment:vS,envmap_vertex:lS,fog_vertex:uS,fog_pars_vertex:cS,fog_fragment:fS,fog_pars_fragment:dS,gradientmap_pars_fragment:hS,lightmap_pars_fragment:pS,lights_lambert_fragment:mS,lights_lambert_pars_fragment:gS,lights_pars_begin:_S,lights_toon_fragment:xS,lights_toon_pars_fragment:yS,lights_phong_fragment:SS,lights_phong_pars_fragment:MS,lights_physical_fragment:ES,lights_physical_pars_fragment:wS,lights_fragment_begin:TS,lights_fragment_maps:AS,lights_fragment_end:RS,lightprobes_pars_fragment:bS,logdepthbuf_fragment:CS,logdepthbuf_pars_fragment:PS,logdepthbuf_pars_vertex:LS,logdepthbuf_vertex:DS,map_fragment:NS,map_pars_fragment:IS,map_particle_fragment:US,map_particle_pars_fragment:FS,metalnessmap_fragment:OS,metalnessmap_pars_fragment:kS,morphinstance_vertex:BS,morphcolor_vertex:zS,morphnormal_vertex:HS,morphtarget_pars_vertex:GS,morphtarget_vertex:VS,normal_fragment_begin:WS,normal_fragment_maps:XS,normal_pars_fragment:YS,normal_pars_vertex:qS,normal_vertex:jS,normalmap_pars_fragment:$S,clearcoat_normal_fragment_begin:KS,clearcoat_normal_fragment_maps:ZS,clearcoat_pars_fragment:JS,iridescence_pars_fragment:QS,opaque_fragment:eM,packing:tM,premultiplied_alpha_fragment:nM,project_vertex:iM,dithering_fragment:rM,dithering_pars_fragment:sM,roughnessmap_fragment:aM,roughnessmap_pars_fragment:oM,shadowmap_pars_fragment:lM,shadowmap_pars_vertex:uM,shadowmap_vertex:cM,shadowmask_pars_fragment:fM,skinbase_vertex:dM,skinning_pars_vertex:hM,skinning_vertex:pM,skinnormal_vertex:mM,specularmap_fragment:gM,specularmap_pars_fragment:_M,tonemapping_fragment:vM,tonemapping_pars_fragment:xM,transmission_fragment:yM,transmission_pars_fragment:SM,uv_pars_fragment:MM,uv_pars_vertex:EM,uv_vertex:wM,worldpos_vertex:TM,background_vert:AM,background_frag:RM,backgroundCube_vert:bM,backgroundCube_frag:CM,cube_vert:PM,cube_frag:LM,depth_vert:DM,depth_frag:NM,distance_vert:IM,distance_frag:UM,equirect_vert:FM,equirect_frag:OM,linedashed_vert:kM,linedashed_frag:BM,meshbasic_vert:zM,meshbasic_frag:HM,meshlambert_vert:GM,meshlambert_frag:VM,meshmatcap_vert:WM,meshmatcap_frag:XM,meshnormal_vert:YM,meshnormal_frag:qM,meshphong_vert:jM,meshphong_frag:$M,meshphysical_vert:KM,meshphysical_frag:ZM,meshtoon_vert:JM,meshtoon_frag:QM,points_vert:eE,points_frag:tE,shadow_vert:nE,shadow_frag:iE,sprite_vert:rE,sprite_frag:sE};class lh extends Xi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},o=[r,r,r,r,r,r];this.texture=new N0(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},o=new da(5,5,5),l=new gr({name:"CubemapFromEquirect",uniforms:fa(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:Zn,blending:oa});l.uniforms.tEquirect.value=t;const c=new Un(o,l),d=t.minFilter;return t.minFilter===ds&&(t.minFilter=Gn),new oh(1,10,this).update(e,c),t.minFilter=d,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,r=!0,o=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,r,o);e.setRenderTarget(l)}}class H0{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new oh(1,10,null),this._boxMesh=new Un(new da(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let r;return e.mapping===Hr||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(this._name)),r=this._cubemapMaterial,r.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lg(this._name)),r=this._equirectMaterial),r.uniforms.envMap.value=e,this.render(t,0,r),t}render(e,t,r){const o=this._boxMesh,l=this._cubeCamera;o.material=r,l.renderTarget=e,l.activeMipmapLevel=t;const c=e.width>>t;e.viewport.set(0,0,c,c),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function bu(s,e,t){return new lh(s,{minFilter:ds,generateMipmaps:e,type:qi,colorSpace:xu,depthBuffer:t})}function ha(s,e,t){return new gr({name:s,uniforms:e,vertexShader:Et.cube_vert,fragmentShader:t,side:Zn,blending:oa,depthTest:!1,depthWrite:!1})}function Lg(s){return ha(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Dg(s){return ha(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const aE=256,Ng=256,oE=512;class lE{constructor(e){this._cubeMapGenerator=new H0(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,r=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,c=Math.min(Math.max(Eu(6/l),16),aE),d=Math.min(2*c,Ng),h=2/d,p=2/c,v=Math.max(Math.sqrt(Math.max(l*l-p*p/3-h*h/6,0)),.25*p);r!==null&&r.width!==c&&(r.dispose(),r=null),r===null&&(r=bu(c,!1,!1),r.texture.minFilter=Gn);const S=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uE());const _=this._blurMaterial.uniforms;return _.envMap.value=S.texture,_.falloff.value=-.5/(v*v),_.level.value=Math.log2(S.width/d),_.sourceSize.value=d,_.radius.value=c>16?Math.ceil(4*v/h):0,this._cubeMapGenerator.render(r,0,this._blurMaterial),r}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===Hr||e.mapping===fs?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(Eu(o),Ng),oE);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bu(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function uE(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}const Ge={common:{diffuse:{value:new vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _t}},envmap:{envMap:{value:null},envMapRotation:{value:new _t},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _t},normalScale:{value:new Ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0},uvTransform:{value:new _t}},sprite:{diffuse:{value:new vt(16777215)},opacity:{value:1},center:{value:new Ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _t},alphaMap:{value:null},alphaMapTransform:{value:new _t},alphaTest:{value:0}}},Gi={basic:{uniforms:Hn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Hn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new vt(0)},envMapIntensity:{value:1}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Hn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new vt(0)},specular:{value:new vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Hn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Hn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new vt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Hn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Hn([Ge.points,Ge.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Hn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Hn([Ge.common,Ge.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Hn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Hn([Ge.sprite,Ge.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new _t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _t}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distance:{uniforms:Hn([Ge.common,Ge.displacementmap,{referencePosition:{value:new j},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distance_vert,fragmentShader:Et.distance_frag},shadow:{uniforms:Hn([Ge.lights,Ge.fog,{color:{value:new vt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Gi.physical={uniforms:Hn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _t},clearcoatNormalScale:{value:new Ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _t},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _t},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _t},sheen:{value:0},sheenColor:{value:new vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _t},transmissionSamplerSize:{value:new Ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _t},attenuationDistance:{value:0},attenuationColor:{value:new vt(0)},specularColor:{value:new vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _t},anisotropyVector:{value:new Ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _t}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const ru={r:0,b:0,g:0},cE=new Bt,G0=new _t;G0.set(-1,0,0,0,1,0,0,0,1);function fE(s,e,t,r,o,l){const c=new vt(0);let d=o===!0?0:1,h,p,v=null,S=0,_=null,M=new WeakMap,E=null;function C(N){let L=N.isScene===!0?N.background:null;if(L&&L.isTexture){const g=L.mapping;(g===Hr||g===fs||g===uu||g===cu)&&N.backgroundBlurriness>0&&L.isPMREMTexture===!1?L=x(N):L=e.get(L)}return L}function x(N){const L=N.background;let g=M.get(N);g===void 0&&(g={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){g.texture.removeEventListener("dispose",g.onTextureDispose),g.texture=null,g.renderTarget.dispose(),g.renderTarget=null}},M.set(N,g));const R=N.backgroundBlurriness;if(g.texture!==L||g.version!==L.pmremVersion||g.blurriness!==R){const G=L.image;if(!(G&&(L.isCubeTexture===!0?G.length===6&&G.includes(void 0)===!1:G.height>0)))return null;E===null&&(E=new lE(s)),g.renderTarget=E.fromTexture(L,R,g.renderTarget),g.texture!==L&&(g.texture!==null&&g.texture.removeEventListener("dispose",g.onTextureDispose),L.addEventListener("dispose",g.onTextureDispose),g.texture=L),g.version=L.pmremVersion,g.blurriness=R}return g.renderTarget.texture}function y(N){let L=!1;const g=C(N);g===null?I(c,d):g&&g.isColor&&(I(g,1),L=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,l):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(s.autoClear||L)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function b(N,L){const g=C(L);g&&g.isCubeTexture?(p===void 0&&(p=new Un(new da(1,1,1),new gr({name:"BackgroundCubeMaterial",uniforms:fa(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(R,G,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(p)),p.material.uniforms.envMap.value=g,p.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(cE.makeRotationFromEuler(L.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(G0),p.material.toneMapped=Rt.getTransfer(g.colorSpace)!==kt,(v!==g||S!==g.version||_!==s.toneMapping)&&(p.material.needsUpdate=!0,v=g,S=g.version,_=s.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null)):g&&g.isTexture&&(h===void 0&&(h=new Un(new Iu(2,2),new gr({name:"BackgroundMaterial",uniforms:fa(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:cs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(h)),h.material.uniforms.t2D.value=g,h.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,h.material.toneMapped=Rt.getTransfer(g.colorSpace)!==kt,g.matrixAutoUpdate===!0&&g.updateMatrix(),h.material.uniforms.uvTransform.value.copy(g.matrix),(v!==g||S!==g.version||_!==s.toneMapping)&&(h.material.needsUpdate=!0,v=g,S=g.version,_=s.toneMapping),h.layers.enableAll(),N.unshift(h,h.geometry,h.material,0,0,null))}function I(N,L){N.getRGB(ru,F0(s)),t.buffers.color.setClear(ru.r,ru.g,ru.b,L,l)}function P(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),M=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return c},setClearColor:function(N,L=1){c.set(N),d=L,I(c,d)},getClearAlpha:function(){return d},setClearAlpha:function(N){d=N,I(c,d)},render:y,addToRenderList:b,dispose:P}}function dE(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},o=_(null);let l=o,c=!1;function d(X,F,H,ne,re){let fe=!1;const K=S(X,ne,H,F);l!==K&&(l=K,p(l.object)),fe=M(X,ne,H,re),fe&&E(X,ne,H,re),re!==null&&e.update(re,s.ELEMENT_ARRAY_BUFFER),(fe||c)&&(c=!1,P(X,F,H,ne),re!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function h(){return s.createVertexArray()}function p(X){return s.bindVertexArray(X)}function v(X){return s.deleteVertexArray(X)}function S(X,F,H,ne){const re=ne.wireframe===!0;let fe=r[F.id];fe===void 0&&(fe={},r[F.id]=fe);const K=X.isInstancedMesh===!0?X.id:0;let $=fe[K];$===void 0&&($={},fe[K]=$);let Z=$[H.id];Z===void 0&&(Z={},$[H.id]=Z);let Q=Z[re];return Q===void 0&&(Q=_(h()),Z[re]=Q),Q}function _(X){const F=[],H=[],ne=[];for(let re=0;re<t;re++)F[re]=0,H[re]=0,ne[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:ne,object:X,attributes:{},index:null}}function M(X,F,H,ne){const re=l.attributes,fe=F.attributes;let K=0;const $=H.getAttributes();for(const Z in $)if($[Z].location>=0){const k=re[Z];let te=fe[Z];if(te===void 0&&(Z==="instanceMatrix"&&X.instanceMatrix&&(te=X.instanceMatrix),Z==="instanceColor"&&X.instanceColor&&(te=X.instanceColor)),k===void 0||k.attribute!==te||te&&k.data!==te.data)return!0;K++}return l.attributesNum!==K||l.index!==ne}function E(X,F,H,ne){const re={},fe=F.attributes;let K=0;const $=H.getAttributes();for(const Z in $)if($[Z].location>=0){let k=fe[Z];k===void 0&&(Z==="instanceMatrix"&&X.instanceMatrix&&(k=X.instanceMatrix),Z==="instanceColor"&&X.instanceColor&&(k=X.instanceColor));const te={};te.attribute=k,k&&k.data&&(te.data=k.data),re[Z]=te,K++}l.attributes=re,l.attributesNum=K,l.index=ne}function C(){const X=l.newAttributes;for(let F=0,H=X.length;F<H;F++)X[F]=0}function x(X){y(X,0)}function y(X,F){const H=l.newAttributes,ne=l.enabledAttributes,re=l.attributeDivisors;H[X]=1,ne[X]===0&&(s.enableVertexAttribArray(X),ne[X]=1),re[X]!==F&&(s.vertexAttribDivisor(X,F),re[X]=F)}function b(){const X=l.newAttributes,F=l.enabledAttributes;for(let H=0,ne=F.length;H<ne;H++)F[H]!==X[H]&&(s.disableVertexAttribArray(H),F[H]=0)}function I(X,F,H,ne,re,fe,K){K===!0?s.vertexAttribIPointer(X,F,H,re,fe):s.vertexAttribPointer(X,F,H,ne,re,fe)}function P(X,F,H,ne){C();const re=ne.attributes,fe=H.getAttributes(),K=F.defaultAttributeValues;for(const $ in fe){const Z=fe[$];if(Z.location>=0){let Q=re[$];if(Q===void 0&&($==="instanceMatrix"&&X.instanceMatrix&&(Q=X.instanceMatrix),$==="instanceColor"&&X.instanceColor&&(Q=X.instanceColor)),Q!==void 0){const k=Q.normalized,te=Q.itemSize,Re=e.get(Q);if(Re===void 0)continue;const ee=Re.buffer,pe=Re.type,ye=Re.bytesPerElement,De=pe===s.INT||pe===s.UNSIGNED_INT||Q.gpuType===Vd;if(Q.isInterleavedBufferAttribute){const xe=Q.data,ke=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,lt=Q.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Fe=0;Fe<Z.locationSize;Fe++)y(Z.location+Fe,xe.meshPerAttribute);X.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Fe=0;Fe<Z.locationSize;Fe++)x(Z.location+Fe);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Fe=0;Fe<Z.locationSize;Fe++)I(Z.location+Fe,te/Z.locationSize,pe,k,ke*ye,(lt+te/Z.locationSize*Fe)*ye,De)}else{if(Q.isInstancedBufferAttribute){for(let xe=0;xe<Z.locationSize;xe++)y(Z.location+xe,Q.meshPerAttribute);X.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let xe=0;xe<Z.locationSize;xe++)x(Z.location+xe);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let xe=0;xe<Z.locationSize;xe++)I(Z.location+xe,te/Z.locationSize,pe,k,te*ye,te/Z.locationSize*xe*ye,De)}}else if(K!==void 0){const k=K[$];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(Z.location,k);break;case 3:s.vertexAttrib3fv(Z.location,k);break;case 4:s.vertexAttrib4fv(Z.location,k);break;default:s.vertexAttrib1fv(Z.location,k)}}}}b()}function N(){G();for(const X in r){const F=r[X];for(const H in F){const ne=F[H];for(const re in ne){const fe=ne[re];for(const K in fe)v(fe[K].object),delete fe[K];delete ne[re]}}delete r[X]}}function L(X){if(r[X.id]===void 0)return;const F=r[X.id];for(const H in F){const ne=F[H];for(const re in ne){const fe=ne[re];for(const K in fe)v(fe[K].object),delete fe[K];delete ne[re]}}delete r[X.id]}function g(X){for(const F in r){const H=r[F];for(const ne in H){const re=H[ne];if(re[X.id]===void 0)continue;const fe=re[X.id];for(const K in fe)v(fe[K].object),delete fe[K];delete re[X.id]}}}function R(X){for(const F in r){const H=r[F],ne=X.isInstancedMesh===!0?X.id:0,re=H[ne];if(re!==void 0){for(const fe in re){const K=re[fe];for(const $ in K)v(K[$].object),delete K[$];delete re[fe]}delete H[ne],Object.keys(H).length===0&&delete r[F]}}}function G(){O(),c=!0,l!==o&&(l=o,p(l.object))}function O(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:d,reset:G,resetDefaultState:O,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfObject:R,releaseStatesOfProgram:g,initAttributes:C,enableAttribute:x,disableUnusedAttributes:b}}function hE(s,e,t){let r;function o(h){r=h}function l(h,p){s.drawArrays(r,h,p),t.update(p,r,1)}function c(h,p,v){v!==0&&(s.drawArraysInstanced(r,h,p,v),t.update(p,r,v))}function d(h,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,h,0,p,0,v);let _=0;for(let M=0;M<v;M++)_+=p[M];t.update(_,r,1)}this.setMode=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function pE(s,e,t,r){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const g=e.get("EXT_texture_filter_anisotropic");o=s.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(g){return!(g!==Vi&&r.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(g){const R=g===qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(g!==si&&g!==pi&&!R&&r.convert(g)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function h(g){if(g==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const v=h(p);v!==p&&(mt("WebGLRenderer:",p,"not supported, using",v,"instead."),p=v);const S=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&S===!1;t.reversedDepthBuffer===!0&&S===!1&&mt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&S===!0&&mt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=s.getParameter(s.MAX_TEXTURE_SIZE),x=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),y=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),I=s.getParameter(s.MAX_VARYING_VECTORS),P=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),N=s.getParameter(s.MAX_SAMPLES),L=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:d,precision:p,logarithmicDepthBuffer:_,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:E,maxTextureSize:C,maxCubemapSize:x,maxAttributes:y,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:P,maxSamples:N,samples:L}}function mE(s){const e=this;let t=null,r=0,o=!1,l=!1;const c=new or,d=new _t,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(S,_){const M=S.length!==0||_||r!==0||o;return o=_,r=S.length,M},this.beginShadows=function(){l=!0,v(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(S,_){t=v(S,_,0)},this.setState=function(S,_,M){const E=S.clippingPlanes,C=S.clipIntersection,x=S.clipShadows,y=s.get(S);if(!o||E===null||E.length===0||l&&!x)l?v(null):p();else{const b=l?0:r,I=b*4;let P=y.clippingState||null;h.value=P,P=v(E,_,I,M);for(let N=0;N!==I;++N)P[N]=t[N];y.clippingState=P,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=b}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(S,_,M,E){const C=S!==null?S.length:0;let x=null;if(C!==0){if(x=h.value,E!==!0||x===null){const y=M+C*4,b=_.matrixWorldInverse;d.getNormalMatrix(b),(x===null||x.length<y)&&(x=new Float32Array(y));for(let I=0,P=M;I!==C;++I,P+=4)c.copy(S[I]).applyMatrix4(b,d),c.normal.toArray(x,P),x[P+3]=c.constant}h.value=x,h.needsUpdate=!0}return e.numPlanes=C,e.numIntersection=0,x}}const Ig=256,gE=3,_E=20,V0=256,W0=16,vE=3,xE=new j,yE=new vt;class Cu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new H0(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,r=.1,o=100,l={}){const{size:c=256,position:d=xE}=l,h=this._renderer;this._setSize(c);const p=this._allocateTarget(),v=this._getSourceTarget(!0);t>0&&(v.texture.mipmapsAutoUpdate=!1);const S=h.autoClear,_=h.autoClearColor,M=h.autoClearDepth,E=h.autoClearStencil,C=e.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,C===null&&(e.background=h.getClearColor(yE));const x=new oh(r,o,v);return x.position.copy(d),x.update(h,e),h.autoClear=S,h.autoClearColor=_,h.autoClearDepth=M,h.autoClearStencil=E,e.background=C,t>0&&(v.texture.mipmapsAutoUpdate=!0,this._blur(p,t)),this._applyPMREM(p),p}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ig,Eu(e))}_fromTexture(e,t){e.mapping===Hr||e.mapping===fs?this._setSize(e.image.length===0?Ig:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const r=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(r),r}_allocateTarget(){const e=this._cubeSize,t=bu(e,!1,!1),r=Math.log2(e)-gE;for(let o=0;o<=r;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,r=this._sourceTarget;return(r===null||r.width!==t||e&&r.depthBuffer===!1)&&(r!==null&&r.dispose(),this._sourceTarget=bu(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=SE(),this._integrationMaterial=ME());const t=this._cubeSize,r=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/W0);for(let c=0;c<=r;c++){const d=Cu.lodToRoughness(c,r);if(c>r-vE)l.roughness.value=d,this._cubeMapGenerator.render(e,c,this._integrationMaterial);else{const h=d>0?Math.log2(t)+.5*Math.log2(6/(V0*Math.pow(d,4)))+.5:0;o.roughness.value=d,o.lodBias.value=h,this._cubeMapGenerator.render(e,c,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=EE());const r=this._blurMaterial,o=r.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,r),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,r)}}function SE(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${V0}u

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
	`)}function ME(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:W0}},`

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
	`)}function EE(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_E}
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
	`)}function wE(s){let e=new WeakMap,t=new WeakMap,r=null;function o(_,M=!1){return _==null?null:M?c(_):l(_)}function l(_){if(_&&_.isTexture){const M=_.mapping;if(M===uu||M===cu)if(e.has(_)){const E=e.get(_).texture;return d(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const C=new lh(E.height);return C.fromEquirectangularTexture(s,_),e.set(_,C),_.addEventListener("dispose",p),d(C.texture,_.mapping)}else return null}}return _}function c(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const M=_.mapping,E=M===uu||M===cu,C=M===Hr||M===fs;if(E||C){let x=t.get(_);const y=x!==void 0?x.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return r===null&&(r=new Cu(s)),x=E?r.fromEquirectangular(_,x):r.fromCubemap(_,x),x.texture.pmremVersion=_.pmremVersion,t.set(_,x),x.texture;if(x!==void 0)return x.texture;{const b=_.image;return E&&b&&b.height>0||C&&b&&h(b)?(r===null&&(r=new Cu(s)),x=E?r.fromEquirectangular(_):r.fromCubemap(_),x.texture.pmremVersion=_.pmremVersion,t.set(_,x),_.addEventListener("dispose",v),x.texture):null}}}return _}function d(_,M){return M===uu?_.mapping=Hr:M===cu&&(_.mapping=fs),_}function h(_){let M=0;const E=6;for(let C=0;C<E;C++)_[C]!==void 0&&M++;return M===E}function p(_){const M=_.target;M.removeEventListener("dispose",p);const E=e.get(M);E!==void 0&&(e.delete(M),E.dispose())}function v(_){const M=_.target;M.removeEventListener("dispose",v);const E=t.get(M);E!==void 0&&(t.delete(M),E.dispose())}function S(){e=new WeakMap,t=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:o,dispose:S}}function TE(s){const e={};function t(r){if(e[r]!==void 0)return e[r];const o=s.getExtension(r);return e[r]=o,o}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const o=t(r);return o===null&&Ci("WebGLRenderer: "+r+" extension not supported."),o}}}function AE(s,e,t,r){const o={},l=new WeakMap,c=new FinalizationRegistry(E=>delete o[E]);function d(E){h(E.target)}function h(E){E.index!==null&&e.remove(E.index);for(const x in E.attributes)e.remove(E.attributes[x]);E.removeEventListener("dispose",d),delete o[E.id],c.unregister(E);const C=l.get(E);C&&(e.remove(C),l.delete(E)),r.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function p(E,C){return o[C.id]!==void 0||(C.addEventListener("dispose",d),o[C.id]=new WeakRef(C),c.register(C,C.id,C),t.memory.geometries++),C}function v(E){const C=E.attributes;for(const x in C)e.update(C[x],s.ARRAY_BUFFER)}function S(E){const C=E.index,x=E.attributes.position;let y=0;if(x===void 0)return;const b=C!==null?C.count:x.count-1,I=x.count>=65535?b0:R0,P=new I(Math.ceil(b/3)*6,1),N=P.array;if(C!==null){const g=C.array;y=C.version;for(let R=0,G=0;R<b;R+=3){const O=g[R+0],X=g[R+1],F=g[R+2];N[G++]=O,N[G++]=X,N[G++]=X,N[G++]=F,N[G++]=F,N[G++]=O}}else{y=x.version;for(let g=0,R=0;g<b;g+=3){const G=g+0,O=g+1,X=g+2;N[R++]=G,N[R++]=O,N[R++]=O,N[R++]=X,N[R++]=X,N[R++]=G}}P.version=y;const L=l.get(E);L&&e.remove(L),l.set(E,P)}function _(E){const C=l.get(E);if(C){const x=E.index;x!==null&&C.version<x.version&&S(E)}else S(E);return l.get(E)}function M(){for(const E in o){const C=o[E].deref();C!==void 0&&h(C)}}return{get:p,update:v,getWireframeAttribute:_,dispose:M}}function RE(s,e,t){let r;function o(S){r=S}let l,c;function d(S){l=S.type,c=S.bytesPerElement}function h(S,_){s.drawElements(r,_,l,S*c),t.update(_,r,1)}function p(S,_,M){M!==0&&(s.drawElementsInstanced(r,_,l,S*c,M),t.update(_,r,M))}function v(S,_,M){if(M===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,_,0,l,S,0,M);let C=0;for(let x=0;x<M;x++)C+=_[x];t.update(C,r,1)}this.setMode=o,this.setIndex=d,this.render=h,this.renderInstances=p,this.renderMultiDraw=v}function bE(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,c,d){switch(t.calls++,c){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:Lt("WebGLInfo: Unknown draw mode:",c);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:r}}function CE(s,e,t){const r=new WeakMap,o=new qt;function l(c,d,h){const p=c.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,S=v!==void 0?v.length:0;let _=r.get(d);if(_===void 0||_.count!==S){let O=function(){R.dispose(),r.delete(d),d.removeEventListener("dispose",O)};var M=O;_!==void 0&&_.texture.dispose();const E=d.morphAttributes.position!==void 0,C=d.morphAttributes.normal!==void 0,x=d.morphAttributes.color!==void 0,y=d.morphAttributes.position||[],b=d.morphAttributes.normal||[],I=d.morphAttributes.color||[];let P=0;E===!0&&(P=1),C===!0&&(P=2),x===!0&&(P=3);let N=d.attributes.position.count*P,L=1;N>e.maxTextureSize&&(L=Math.ceil(N/e.maxTextureSize),N=e.maxTextureSize);const g=new Float32Array(N*L*4*S),R=new w0(g,N,L,S);R.type=pi,R.needsUpdate=!0;const G=P*4;for(let X=0;X<S;X++){const F=y[X],H=b[X],ne=I[X],re=N*L*4*X;for(let fe=0;fe<F.count;fe++){const K=fe*G;E===!0&&(o.fromBufferAttribute(F,fe),g[re+K+0]=o.x,g[re+K+1]=o.y,g[re+K+2]=o.z,g[re+K+3]=0),C===!0&&(o.fromBufferAttribute(H,fe),g[re+K+4]=o.x,g[re+K+5]=o.y,g[re+K+6]=o.z,g[re+K+7]=0),x===!0&&(o.fromBufferAttribute(ne,fe),g[re+K+8]=o.x,g[re+K+9]=o.y,g[re+K+10]=o.z,g[re+K+11]=ne.itemSize===4?o.w:1)}}_={count:S,texture:R,size:new Ze(N,L)},r.set(d,_),d.addEventListener("dispose",O)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",c.morphTexture,t);else{let E=0;for(let x=0;x<p.length;x++)E+=p[x];const C=d.morphTargetsRelative?1:1-E;h.getUniforms().setValue(s,"morphTargetBaseInfluence",C),h.getUniforms().setValue(s,"morphTargetInfluences",p)}h.getUniforms().setValue(s,"morphTargetsTexture",_.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",_.size)}return{update:l}}function PE(s,e,t,r,o){let l=new WeakMap;function c(p){const v=o.render.frame,S=p.geometry,_=e.get(p,S);if(l.get(_)!==v&&(e.update(_),l.set(_,v)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==v&&(t.update(p.instanceMatrix,s.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,s.ARRAY_BUFFER),l.set(p,v))),p.isSkinnedMesh){const M=p.skeleton;l.get(M)!==v&&(M.update(),l.set(M,v))}return _}function d(){l=new WeakMap}function h(p){const v=p.target;v.removeEventListener("dispose",h),r.releaseStatesOfObject(v),t.remove(v.instanceMatrix),v.instanceColor!==null&&t.remove(v.instanceColor)}return{update:c,dispose:d}}const LE={[a0]:"LINEAR_TONE_MAPPING",[o0]:"REINHARD_TONE_MAPPING",[l0]:"CINEON_TONE_MAPPING",[Gd]:"ACES_FILMIC_TONE_MAPPING",[c0]:"AGX_TONE_MAPPING",[f0]:"NEUTRAL_TONE_MAPPING",[u0]:"CUSTOM_TONE_MAPPING"};function DE(s,e,t,r,o,l){const c=new Xi(e,t,{type:s,depthBuffer:o,stencilBuffer:l,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let d=null,h=null,p=null;const v=new An;v.setAttribute("position",new jt([-1,3,0,-1,-1,0,3,-1,0],3)),v.setAttribute("uv",new jt([0,2,0,0,2,0],2));const S=new my({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),_=new Un(v,S),M=new B0(-1,1,1,-1,0,1);let E=null,C=null,x=!1,y,b=null,I=[],P=!1,N=performance.now();this.setSize=function(L,g){c.setSize(L,g),d!==null&&d.setSize(L,g),h!==null&&h.setSize(L,g);for(let R=0;R<I.length;R++){const G=I[R];G.setSize&&G.setSize(L,g)}},this.setEffects=function(L){I=L,P=I.length>0&&I[0].isRenderPass===!0;const g=c.width,R=c.height;I.length>0&&d===null&&(d=new Xi(g,R,{type:qi,depthBuffer:!1,stencilBuffer:!1}),h=new Xi(g,R,{type:qi,depthBuffer:!1,stencilBuffer:!1}));const G=o===!0&&I.some(O=>O.needsDepthTexture===!0);G!==(c.depthTexture!==null)&&(G===!0&&p===null&&(p=new ca(g,R),l===!0&&(p.format=lr,p.type=ua)),c.dispose(),c.depthTexture=G?p:null,c.resolveDepthBuffer=G,c.storeMultisampledDepthBuffer=G);for(let O=0;O<I.length;O++){const X=I[O];X.setSize&&X.setSize(g,R),G&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(p)}},this.begin=function(L,g){if(x||L.toneMapping===fr&&I.length===0)return!1;if(b=g,g!==null){const R=g.width,G=g.height;(c.width!==R||c.height!==G)&&this.setSize(R,G)}return P===!1&&L.setRenderTarget(c),y=L.toneMapping,L.toneMapping=fr,!0},this.hasRenderPass=function(){return P},this.end=function(L){L.toneMapping=y,x=!0;const g=performance.now(),R=(g-N)/1e3;N=g;let G=c,O=d;for(let X=0;X<I.length;X++){const F=I[X];F.enabled!==!1&&(F.render(L,O,G,R),F.needsSwap!==!1&&(G=O,O=O===d?h:d))}if(E!==L.outputColorSpace||C!==L.toneMapping){E=L.outputColorSpace,C=L.toneMapping,S.defines={},Rt.getTransfer(E)===kt&&(S.defines.SRGB_TRANSFER="");const X=LE[C];X&&(S.defines[X]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=G.texture,L.setRenderTarget(b),L.render(_,M),b=null,x=!1},this.isCompositing=function(){return x},this.dispose=function(){c.dispose(),d!==null&&d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),v.dispose(),S.dispose()}}const X0=new Fn,Y0=new ca(1,1),q0=new I0(1),j0=new w0,$0=new Vx,K0=new N0,Ug=[],Fg=[],Og=new Float32Array(16),kg=new Float32Array(9),Bg=new Float32Array(4);function pa(s,e,t){const r=s[0];if(r<=0||r>0)return s;const o=e*t;let l=Ug[o];if(l===void 0&&(l=new Float32Array(o),Ug[o]=l),e!==0){r.toArray(l,0);for(let c=1,d=0;c!==e;++c)d+=t,s[c].toArray(l,d)}return l}function gn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function _n(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function Uu(s,e){let t=Fg[e];t===void 0&&(t=new Int32Array(e),Fg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function NE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function IE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2fv(this.addr,e),_n(t,e)}}function UE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gn(t,e))return;s.uniform3fv(this.addr,e),_n(t,e)}}function FE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4fv(this.addr,e),_n(t,e)}}function OE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(gn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,r))return;Bg.set(r),s.uniformMatrix2fv(this.addr,!1,Bg),_n(t,r)}}function kE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(gn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,r))return;kg.set(r),s.uniformMatrix3fv(this.addr,!1,kg),_n(t,r)}}function BE(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(gn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),_n(t,e)}else{if(gn(t,r))return;Og.set(r),s.uniformMatrix4fv(this.addr,!1,Og),_n(t,r)}}function zE(s,e){const t=this.cache;e=Number(e),t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function HE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2iv(this.addr,e),_n(t,e)}}function GE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3iv(this.addr,e),_n(t,e)}}function VE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4iv(this.addr,e),_n(t,e)}}function WE(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function XE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gn(t,e))return;s.uniform2uiv(this.addr,e),_n(t,e)}}function YE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gn(t,e))return;s.uniform3uiv(this.addr,e),_n(t,e)}}function qE(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gn(t,e))return;s.uniform4uiv(this.addr,e),_n(t,e)}}function Fu(s){return s.version===0&&(s.compareFunction=S0,s.needsUpdate=!0),s}function jE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_2D_SHADOW?l=Fu(Y0):l=X0,t.setTexture2D(e||l,o)}function $E(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture3D(e||$0,o)}function KE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o);let l;this.type===s.SAMPLER_CUBE_SHADOW?l=Fu(q0):l=K0,t.setTextureCube(e||l,o)}function ZE(s,e,t){const r=this.cache,o=t.allocateTextureUnit();r[0]!==o&&(s.uniform1i(this.addr,o),r[0]=o),t.setTexture2DArray(e||j0,o)}function JE(s){switch(s){case 5126:return NE;case 35664:return IE;case 35665:return UE;case 35666:return FE;case 35674:return OE;case 35675:return kE;case 35676:return BE;case 5124:case 35670:return zE;case 35667:case 35671:return HE;case 35668:case 35672:return GE;case 35669:case 35673:return VE;case 5125:return WE;case 36294:return XE;case 36295:return YE;case 36296:return qE;case 35678:case 36198:case 36298:case 36306:case 35682:return jE;case 35679:case 36299:case 36307:return $E;case 35680:case 36300:case 36308:case 36293:return KE;case 36289:case 36303:case 36311:case 36292:return ZE}}function QE(s,e){s.uniform1fv(this.addr,e)}function e1(s,e){const t=pa(e,this.size,2);s.uniform2fv(this.addr,t)}function t1(s,e){const t=pa(e,this.size,3);s.uniform3fv(this.addr,t)}function n1(s,e){const t=pa(e,this.size,4);s.uniform4fv(this.addr,t)}function i1(s,e){const t=pa(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function r1(s,e){const t=pa(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function s1(s,e){const t=pa(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function a1(s,e){s.uniform1iv(this.addr,e)}function o1(s,e){s.uniform2iv(this.addr,e)}function l1(s,e){s.uniform3iv(this.addr,e)}function u1(s,e){s.uniform4iv(this.addr,e)}function c1(s,e){s.uniform1uiv(this.addr,e)}function f1(s,e){s.uniform2uiv(this.addr,e)}function d1(s,e){s.uniform3uiv(this.addr,e)}function h1(s,e){s.uniform4uiv(this.addr,e)}function p1(s,e,t){const r=this.cache,o=e.length,l=Uu(t,o);gn(r,l)||(s.uniform1iv(this.addr,l),_n(r,l));let c;this.type===s.SAMPLER_2D_SHADOW?c=Fu(Y0):c=X0;for(let d=0;d!==o;++d)t.setTexture2D(e[d]||c,l[d])}function m1(s,e,t){const r=this.cache,o=e.length,l=Uu(t,o);gn(r,l)||(s.uniform1iv(this.addr,l),_n(r,l));for(let c=0;c!==o;++c)t.setTexture3D(e[c]||$0,l[c])}function g1(s,e,t){const r=this.cache,o=e.length,l=Uu(t,o);gn(r,l)||(s.uniform1iv(this.addr,l),_n(r,l));let c;this.type===s.SAMPLER_CUBE_SHADOW?c=Fu(q0):c=K0;for(let d=0;d!==o;++d)t.setTextureCube(e[d]||c,l[d])}function _1(s,e,t){const r=this.cache,o=e.length,l=Uu(t,o);gn(r,l)||(s.uniform1iv(this.addr,l),_n(r,l));for(let c=0;c!==o;++c)t.setTexture2DArray(e[c]||j0,l[c])}function v1(s){switch(s){case 5126:return QE;case 35664:return e1;case 35665:return t1;case 35666:return n1;case 35674:return i1;case 35675:return r1;case 35676:return s1;case 5124:case 35670:return a1;case 35667:case 35671:return o1;case 35668:case 35672:return l1;case 35669:case 35673:return u1;case 5125:return c1;case 36294:return f1;case 36295:return d1;case 36296:return h1;case 35678:case 36198:case 36298:case 36306:case 35682:return p1;case 35679:case 36299:case 36307:return m1;case 35680:case 36300:case 36308:case 36293:return g1;case 36289:case 36303:case 36311:case 36292:return _1}}class x1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=JE(t.type)}}class y1{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v1(t.type)}}class S1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const o=this.seq;for(let l=0,c=o.length;l!==c;++l){const d=o[l];d.setValue(e,t[d.id],r)}}}const Yf=/(\w+)(\])?(\[|\.)?/g;function zg(s,e){s.seq.push(e),s.map[e.id]=e}function M1(s,e,t){const r=s.name,o=r.length;for(Yf.lastIndex=0;;){const l=Yf.exec(r),c=Yf.lastIndex;let d=l[1];const h=l[2]==="]",p=l[3];if(h&&(d=d|0),p===void 0||p==="["&&c+2===o){zg(t,p===void 0?new x1(d,s,e):new y1(d,s,e));break}else{let S=t.map[d];S===void 0&&(S=new S1(d),zg(t,S)),t=S}}}class gu{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<r;++c){const d=e.getActiveUniform(t,c),h=e.getUniformLocation(t,d.name);M1(d,h,this)}const o=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(c):l.push(c);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,r,o){const l=this.map[t];l!==void 0&&l.setValue(e,r,o)}setOptional(e,t,r){const o=t[r];o!==void 0&&this.setValue(e,r,o)}static upload(e,t,r,o){for(let l=0,c=t.length;l!==c;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,o)}}static seqWithValue(e,t){const r=[];for(let o=0,l=e.length;o!==l;++o){const c=e[o];c.id in t&&r.push(c)}return r}}function Hg(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const E1=37297;let w1=0;function T1(s,e){const t=s.split(`
`),r=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=o;c<l;c++){const d=c+1;r.push(`${d===e?">":" "} ${d}: ${t[c]}`)}return r.join(`
`)}const Gg=new _t;function A1(s){Rt._getMatrix(Gg,Rt.workingColorSpace,s);const e=`mat3( ${Gg.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(s)){case yu:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return mt("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),l=(s.getShaderInfoLog(e)||"").trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const d=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+T1(s.getShaderSource(e),d)}else return l}function R1(s,e){const t=A1(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const b1={[a0]:"Linear",[o0]:"Reinhard",[l0]:"Cineon",[Gd]:"ACESFilmic",[c0]:"AgX",[f0]:"Neutral",[u0]:"Custom"};function C1(s,e){const t=b1[e];return t===void 0?(mt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const su=new j;function P1(){Rt.getLuminanceCoefficients(su);const s=su.x.toFixed(4),e=su.y.toFixed(4),t=su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L1(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(uo).join(`
`)}function D1(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function N1(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let o=0;o<r;o++){const l=s.getActiveAttrib(e,o),c=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[c]={type:l.type,location:s.getAttribLocation(e,c),locationSize:d}}return t}function uo(s){return s!==""}function Wg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Xg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const I1=/^[ \t]*#include +<([\w\d./]+)>/gm;function kd(s){return s.replace(I1,U1)}function U1(s,e){const t=Et[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return kd(t)}const F1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Yg(s){return s.replace(F1,O1)}function O1(s,e,t,r){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function qg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const k1={[lu]:"SHADOWMAP_TYPE_PCF",[lo]:"SHADOWMAP_TYPE_VSM"};function B1(s){return k1[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const z1={[fs]:"ENVMAP_MODE_REFRACTION"};function H1(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":z1[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}const G1={[s0]:"ENVMAP_BLENDING_MULTIPLY",[lx]:"ENVMAP_BLENDING_MIX",[ux]:"ENVMAP_BLENDING_ADD"};function V1(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":G1[s.combine]||"ENVMAP_BLENDING_NONE"}function W1(s,e,t,r){const o=s.getContext(),l=t.defines;let c=t.vertexShader,d=t.fragmentShader;const h=B1(t),p=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",v=H1(t),S=V1(t),_=L1(t),M=D1(l),E=o.createProgram();let C,x,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(C=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(uo).join(`
`),C.length>0&&(C+=`
`),x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(uo).join(`
`),x.length>0&&(x+=`
`)):(C=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+v:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(uo).join(`
`),x=[qg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+v:"",t.envMap?"#define "+S:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fr?"#define TONE_MAPPING":"",t.toneMapping!==fr?Et.tonemapping_pars_fragment:"",t.toneMapping!==fr?C1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,R1("linearToOutputTexel",t.outputColorSpace),P1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(uo).join(`
`)),c=kd(c),c=Wg(c,t),c=Xg(c,t),d=kd(d),d=Wg(d,t),d=Xg(d,t),c=Yg(c),d=Yg(d),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,C=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,x=["#define varying in",t.glslVersion===Wm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Wm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const b=y+C+c,I=y+x+d,P=Hg(o,o.VERTEX_SHADER,b),N=Hg(o,o.FRAGMENT_SHADER,I);o.attachShader(E,P),o.attachShader(E,N),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function L(O){if(s.debug.checkShaderErrors){const X=o.getProgramInfoLog(E)||"",F=o.getShaderInfoLog(P)||"",H=o.getShaderInfoLog(N)||"",ne=X.trim(),re=F.trim(),fe=H.trim();let K=!0,$=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(K=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(o,E,P,N);else{const Z=Vg(o,P,"vertex"),Q=Vg(o,N,"fragment");Lt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+ne+`
`+Z+`
`+Q)}else ne!==""?mt("WebGLProgram: Program Info Log:",ne):(re===""||fe==="")&&($=!1);$&&(O.diagnostics={runnable:K,programLog:ne,vertexShader:{log:re,prefix:C},fragmentShader:{log:fe,prefix:x}})}o.deleteShader(P),o.deleteShader(N),g=new gu(o,E),R=N1(o,E)}let g;this.getUniforms=function(){return g===void 0&&L(this),g};let R;this.getAttributes=function(){return R===void 0&&L(this),R};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=o.getProgramParameter(E,E1)),G},this.destroy=function(){r.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w1++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=P,this.fragmentShader=N,this}let X1=0;class Y1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,r){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new q1(e),t.set(e,r)),r}}class q1{constructor(e){this.id=X1++,this.code=e,this.usedTimes=0}}function j1(s){return s===hs||s===_u||s===vu}function $1(s,e,t,r,o,l){const c=new T0,d=new Y1,h=new Set,p=[],v=new Map,S=r.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(g){return h.add(g),g===0?"uv":`uv${g}`}function E(g,R,G,O,X,F){const H=O.fog,ne=X.geometry,re=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?O.environment:null,fe=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,K=e.get(g.envMap||re,fe),$=_[g.type];let Z=r.precision;g.precision!==null&&(Z=r.getMaxPrecision(g.precision),Z!==g.precision&&mt("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead."));const Q=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,k=Q!==void 0?Q.length:0;let te=0;ne.morphAttributes.position!==void 0&&(te=1),ne.morphAttributes.normal!==void 0&&(te=2),ne.morphAttributes.color!==void 0&&(te=3);let Re,ee,pe,ye;if($){const Be=Gi[$];Re=Be.vertexShader,ee=Be.fragmentShader}else{Re=g.vertexShader,ee=g.fragmentShader;const Be=d.getVertexShaderStage(g),gt=d.getFragmentShaderStage(g);d.update(g,Be,gt),pe=Be.id,ye=gt.id}const De=s.getRenderTarget(),xe=s.state.buffers.depth.getReversed(),ke=X.isInstancedMesh===!0,lt=X.isBatchedMesh===!0,Fe=!!g.map,et=!!g.matcap,yt=!!K,st=yt&&K.isPMREMTexture===!0,$t=!!g.aoMap,It=!!g.lightMap,un=!!g.bumpMap&&g.wireframe===!1,Ut=!!g.normalMap,Mn=!!g.displacementMap,Ft=!!g.emissiveMap,Vt=!!g.metalnessMap,vn=!!g.roughnessMap,He=g.anisotropy>0,z=g.clearcoat>0,ht=g.diffuseRoughness>0,rt=g.dispersion>0,ct=g.retroreflectivity>0,_e=g.iridescence>0,xt=g.sheen>0,Ye=g.transmission>0,Ve=He&&!!g.anisotropyMap,D=z&&!!g.clearcoatMap,w=z&&!!g.clearcoatNormalMap,J=z&&!!g.clearcoatRoughnessMap,ve=ht&&!!g.diffuseRoughnessMap,me=_e&&!!g.iridescenceMap,be=_e&&!!g.iridescenceThicknessMap,Ne=xt&&!!g.sheenColorMap,de=xt&&!!g.sheenRoughnessMap,he=!!g.specularMap,Pe=!!g.specularColorMap,Se=!!g.specularIntensityMap,U=Ye&&!!g.transmissionMap,oe=Ye&&!!g.thicknessMap,ge=!!g.gradientMap,Me=!!g.alphaMap,Ce=g.alphaTest>0,Oe=!!g.alphaHash,at=!!g.extensions;let Ee=fr;g.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(Ee=s.toneMapping);const ot=st?K.isCompressedCubeTexture?K.image[0].mipmaps:K.mipmaps:null,Xe={shaderID:$,shaderType:g.type,shaderName:g.name,vertexShader:Re,fragmentShader:ee,defines:g.defines,customVertexShaderID:pe,customFragmentShaderID:ye,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:lt,batchingColor:lt&&X._colorsTexture!==null,instancing:ke,instancingColor:ke&&X.instanceColor!==null,instancingMorph:ke&&X.morphTexture!==null,outputColorSpace:De===null?s.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:Fe,matcap:et,envMap:yt,envMapMode:yt&&K.mapping,envMapPMREM:st,envMapMaxLod:st?ot.length-1:null,envMapSize:st?ot[0].width:null,aoMap:$t,lightMap:It,bumpMap:un,normalMap:Ut,displacementMap:Mn,emissiveMap:Ft,normalMapObjectSpace:Ut&&g.normalMapType===dx,normalMapTangentSpace:Ut&&g.normalMapType===Fd,packedNormalMap:Ut&&g.normalMapType===Fd&&j1(g.normalMap.format),metalnessMap:Vt,roughnessMap:vn,anisotropy:He,anisotropyMap:Ve,clearcoat:z,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:J,diffuseRoughness:ht,diffuseRoughnessMap:ve,dispersion:rt,retroreflection:ct,iridescence:_e,iridescenceMap:me,iridescenceThicknessMap:be,sheen:xt,sheenColorMap:Ne,sheenRoughnessMap:de,specularMap:he,specularColorMap:Pe,specularIntensityMap:Se,transmission:Ye,transmissionMap:U,thicknessMap:oe,gradientMap:ge,opaque:g.transparent===!1&&g.blending===co&&g.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ce,alphaHash:Oe,combine:g.combine,mapUv:Fe&&M(g.map.channel),aoMapUv:$t&&M(g.aoMap.channel),lightMapUv:It&&M(g.lightMap.channel),bumpMapUv:un&&M(g.bumpMap.channel),normalMapUv:Ut&&M(g.normalMap.channel),displacementMapUv:Mn&&M(g.displacementMap.channel),emissiveMapUv:Ft&&M(g.emissiveMap.channel),metalnessMapUv:Vt&&M(g.metalnessMap.channel),roughnessMapUv:vn&&M(g.roughnessMap.channel),anisotropyMapUv:Ve&&M(g.anisotropyMap.channel),clearcoatMapUv:D&&M(g.clearcoatMap.channel),clearcoatNormalMapUv:w&&M(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&M(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ve&&M(g.diffuseRoughnessMap.channel),iridescenceMapUv:me&&M(g.iridescenceMap.channel),iridescenceThicknessMapUv:be&&M(g.iridescenceThicknessMap.channel),sheenColorMapUv:Ne&&M(g.sheenColorMap.channel),sheenRoughnessMapUv:de&&M(g.sheenRoughnessMap.channel),specularMapUv:he&&M(g.specularMap.channel),specularColorMapUv:Pe&&M(g.specularColorMap.channel),specularIntensityMapUv:Se&&M(g.specularIntensityMap.channel),transmissionMapUv:U&&M(g.transmissionMap.channel),thicknessMapUv:oe&&M(g.thicknessMap.channel),alphaMapUv:Me&&M(g.alphaMap.channel),vertexTangents:!!ne.attributes.tangent&&(Ut||He),vertexNormals:!!ne.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!ne.attributes.uv&&(Fe||Me),fog:!!H,useFog:g.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||ne.attributes.normal===void 0&&Ut===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:xe,skinning:X.isSkinnedMesh===!0,hasPositionAttribute:ne.attributes.position!==void 0,morphTargets:ne.morphAttributes.position!==void 0,morphNormals:ne.morphAttributes.normal!==void 0,morphColors:ne.morphAttributes.color!==void 0,morphTargetsCount:k,morphTextureStride:te,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:F.filter(Be=>Be.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:g.dithering,shadowMapEnabled:s.shadowMap.enabled&&G.length>0,shadowMapType:s.shadowMap.type,toneMapping:Ee,decodeVideoTexture:Fe&&g.map.isVideoTexture===!0&&Rt.getTransfer(g.map.colorSpace)===kt,decodeVideoTextureEmissive:Ft&&g.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(g.emissiveMap.colorSpace)===kt,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===Ri,flipSided:g.side===Zn,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:at&&g.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&g.extensions.multiDraw===!0||lt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return Xe.vertexUv1s=h.has(1),Xe.vertexUv2s=h.has(2),Xe.vertexUv3s=h.has(3),h.clear(),Xe}function C(g){const R=[];if(g.shaderID?R.push(g.shaderID):(R.push(g.customVertexShaderID),R.push(g.customFragmentShaderID)),g.defines!==void 0)for(const G in g.defines)R.push(G),R.push(g.defines[G]);return g.isRawShaderMaterial===!1&&(x(R,g),y(R,g)),R.push(g.customProgramCacheKey),R.join()}function x(g,R){g.push(R.precision),g.push(R.outputColorSpace),g.push(R.envMapMode),g.push(R.envMapPMREM),g.push(R.envMapMaxLod),g.push(R.envMapSize),g.push(R.mapUv),g.push(R.alphaMapUv),g.push(R.lightMapUv),g.push(R.aoMapUv),g.push(R.bumpMapUv),g.push(R.normalMapUv),g.push(R.displacementMapUv),g.push(R.emissiveMapUv),g.push(R.metalnessMapUv),g.push(R.roughnessMapUv),g.push(R.anisotropyMapUv),g.push(R.clearcoatMapUv),g.push(R.clearcoatNormalMapUv),g.push(R.clearcoatRoughnessMapUv),g.push(R.diffuseRoughnessMapUv),g.push(R.iridescenceMapUv),g.push(R.iridescenceThicknessMapUv),g.push(R.sheenColorMapUv),g.push(R.sheenRoughnessMapUv),g.push(R.specularMapUv),g.push(R.specularColorMapUv),g.push(R.specularIntensityMapUv),g.push(R.transmissionMapUv),g.push(R.thicknessMapUv),g.push(R.combine),g.push(R.fogExp2),g.push(R.sizeAttenuation),g.push(R.morphTargetsCount),g.push(R.numSunLights),g.push(R.numDirLights),g.push(R.numPointLights),g.push(R.numSpotLights),g.push(R.numSpotLightMaps),g.push(R.numHemiLights),g.push(R.numRectAreaLights),g.push(R.numSunLightShadows),g.push(R.numDirLightShadows),g.push(R.numPointLightShadows),g.push(R.numSpotLightShadows),g.push(R.numSpotLightShadowsWithMaps),g.push(R.numLightProbeGrids),g.push(R.shadowMapType),g.push(R.toneMapping),g.push(R.numClippingPlanes),g.push(R.numClipIntersection),g.push(R.depthPacking)}function y(g,R){c.disableAll(),R.instancing&&c.enable(0),R.instancingColor&&c.enable(1),R.instancingMorph&&c.enable(2),R.matcap&&c.enable(3),R.envMap&&c.enable(4),R.normalMapObjectSpace&&c.enable(5),R.normalMapTangentSpace&&c.enable(6),R.clearcoat&&c.enable(7),R.iridescence&&c.enable(8),R.alphaTest&&c.enable(9),R.vertexColors&&c.enable(10),R.vertexAlphas&&c.enable(11),R.vertexUv1s&&c.enable(12),R.vertexUv2s&&c.enable(13),R.vertexUv3s&&c.enable(14),R.vertexTangents&&c.enable(15),R.anisotropy&&c.enable(16),R.alphaHash&&c.enable(17),R.batching&&c.enable(18),R.dispersion&&c.enable(19),R.retroreflection&&c.enable(24),R.diffuseRoughness&&c.enable(25),R.batchingColor&&c.enable(20),R.gradientMap&&c.enable(21),R.packedNormalMap&&c.enable(22),R.vertexNormals&&c.enable(23),g.push(c.mask),c.disableAll(),R.fog&&c.enable(0),R.useFog&&c.enable(1),R.flatShading&&c.enable(2),R.logarithmicDepthBuffer&&c.enable(3),R.reversedDepthBuffer&&c.enable(4),R.skinning&&c.enable(5),R.morphTargets&&c.enable(6),R.morphNormals&&c.enable(7),R.morphColors&&c.enable(8),R.premultipliedAlpha&&c.enable(9),R.shadowMapEnabled&&c.enable(10),R.doubleSided&&c.enable(11),R.flipSided&&c.enable(12),R.useDepthPacking&&c.enable(13),R.dithering&&c.enable(14),R.transmission&&c.enable(15),R.sheen&&c.enable(16),R.opaque&&c.enable(17),R.pointsUvs&&c.enable(18),R.decodeVideoTexture&&c.enable(19),R.decodeVideoTextureEmissive&&c.enable(20),R.alphaToCoverage&&c.enable(21),R.numLightProbeGrids>0&&c.enable(22),R.hasPositionAttribute&&c.enable(23),g.push(c.mask)}function b(g){const R=_[g.type];let G;if(R){const O=Gi[R];G=dy.clone(O.uniforms)}else G=g.uniforms;return G}function I(g,R){let G=v.get(R);return G!==void 0?++G.usedTimes:(G=new W1(s,R,g,o),p.push(G),v.set(R,G)),G}function P(g){if(--g.usedTimes===0){const R=p.indexOf(g);p[R]=p[p.length-1],p.pop(),v.delete(g.cacheKey),g.destroy()}}function N(g){d.remove(g)}function L(){d.dispose()}return{getParameters:E,getProgramCacheKey:C,getUniforms:b,acquireProgram:I,releaseProgram:P,releaseShaderCache:N,programs:p,dispose:L}}function K1(){let s=new WeakMap;function e(c){return s.has(c)}function t(c){let d=s.get(c);return d===void 0&&(d={},s.set(c,d)),d}function r(c){s.delete(c)}function o(c,d,h){s.get(c)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:o,dispose:l}}function Z1(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function jg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function $g(){const s=[];let e=0;const t=[],r=[],o=[];function l(){e=0,t.length=0,r.length=0,o.length=0}function c(_){let M=0;return _.isInstancedMesh&&(M+=2),_.isSkinnedMesh&&(M+=1),M}function d(_,M,E,C,x,y){let b=s[e];return b===void 0?(b={id:_.id,object:_,geometry:M,material:E,materialVariant:c(_),groupOrder:C,renderOrder:_.renderOrder,z:x,group:y},s[e]=b):(b.id=_.id,b.object=_,b.geometry=M,b.material=E,b.materialVariant=c(_),b.groupOrder=C,b.renderOrder=_.renderOrder,b.z=x,b.group=y),e++,b}function h(_,M,E,C,x,y,b){b.reversedDepth===!0&&(x=-x);const I=d(_,M,E,C,x,y);E.transmission>0?r.push(I):E.transparent===!0?o.push(I):t.push(I)}function p(_,M,E,C,x,y){const b=d(_,M,E,C,x,y);E.transmission>0?r.unshift(b):E.transparent===!0?o.unshift(b):t.unshift(b)}function v(_,M){t.length>1&&t.sort(_||Z1),r.length>1&&r.sort(M||jg),o.length>1&&o.sort(M||jg)}function S(){for(let _=e,M=s.length;_<M;_++){const E=s[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:r,transparent:o,init:l,push:h,unshift:p,finish:S,sort:v}}function J1(){let s=new WeakMap;function e(r,o){const l=s.get(r);let c;return l===void 0?(c=new $g,s.set(r,[c])):o>=l.length?(c=new $g,l.push(c)):c=l[o],c}function t(){s=new WeakMap}return{get:e,dispose:t}}function Q1(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new j,color:new vt};break;case"SpotLight":t={position:new j,direction:new j,color:new vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new j,color:new vt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new j,skyColor:new vt,groundColor:new vt};break;case"RectAreaLight":t={color:new vt,position:new j,halfWidth:new j,halfHeight:new j};break}return s[e.id]=t,t}}}function ew(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let tw=0;function nw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function iw(s){const e=new Q1,t=ew(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new j,l=new Bt,c=new Bt;function d(p){let v=0,S=0,_=0,M=0,E=0,C=0,x=0,y=0,b=0,I=0,P=0,N=0,L=0,g=0,R=0,G=0;p.sort(nw);for(let X=0,F=p.length;X<F;X++){const H=p[X],ne=H.color,re=H.intensity,fe=H.distance;let K=null;if(H.shadow&&H.shadow.map&&(H.shadow.map.texture.format===hs?K=H.shadow.map.texture:K=H.shadow.map.depthTexture||H.shadow.map.texture),H.isAmbientLight)v+=ne.r*re,S+=ne.g*re,_+=ne.b*re;else if(H.isSunLight){const $=e.get(H);if($.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Z=H.shadow,Q=t.get(H);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize.copy(Z.mapSize).multiply(Z.getFrameExtents()),r.sunShadow[E]=Q,r.sunShadowMap[E]=K;const k=Z.getViewportCount();for(let te=0;te<k;te++)r.sunShadowMatrix[C+te]=Z.getMatrix(te),r.sunShadowCascade[C+te]=Z._cascadeData[te];C+=k,E++}r.sun[M]=$,M++}else if(H.isDirectionalLight){const $=e.get(H);if($.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const Z=H.shadow,Q=t.get(H);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,r.directionalShadow[x]=Q,r.directionalShadowMap[x]=K,r.directionalShadowMatrix[x]=H.shadow.matrix,N++}r.directional[x]=$,x++}else if(H.isSpotLight){const $=e.get(H);$.position.setFromMatrixPosition(H.matrixWorld),$.color.copy(ne).multiplyScalar(re),$.distance=fe,$.coneCos=Math.cos(H.angle),$.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),$.decay=H.decay,r.spot[b]=$;const Z=H.shadow;if(H.map&&(r.spotLightMap[R]=H.map,R++,Z.updateMatrices(H),H.castShadow&&G++),r.spotLightMatrix[b]=Z.matrix,H.castShadow){const Q=t.get(H);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,r.spotShadow[b]=Q,r.spotShadowMap[b]=K,g++}b++}else if(H.isRectAreaLight){const $=e.get(H);$.color.copy(ne).multiplyScalar(re),$.halfWidth.set(H.width*.5,0,0),$.halfHeight.set(0,H.height*.5,0),r.rectArea[I]=$,I++}else if(H.isPointLight){const $=e.get(H);if($.color.copy(H.color).multiplyScalar(H.intensity),$.distance=H.distance,$.decay=H.decay,H.castShadow){const Z=H.shadow,Q=t.get(H);Q.shadowIntensity=Z.intensity,Q.shadowBias=Z.bias,Q.shadowNormalBias=Z.normalBias,Q.shadowRadius=Z.radius,Q.shadowMapSize=Z.mapSize,Q.shadowCameraNear=Z.camera.near,Q.shadowCameraFar=Z.camera.far,r.pointShadow[y]=Q,r.pointShadowMap[y]=K,r.pointShadowMatrix[y]=H.shadow.matrix,L++}r.point[y]=$,y++}else if(H.isHemisphereLight){const $=e.get(H);$.skyColor.copy(H.color).multiplyScalar(re),$.groundColor.copy(H.groundColor).multiplyScalar(re),r.hemi[P]=$,P++}}I>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ge.LTC_FLOAT_1,r.rectAreaLTC2=Ge.LTC_FLOAT_2):(r.rectAreaLTC1=Ge.LTC_HALF_1,r.rectAreaLTC2=Ge.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=S,r.ambient[2]=_;const O=r.hash;(O.sunLength!==M||O.directionalLength!==x||O.pointLength!==y||O.spotLength!==b||O.rectAreaLength!==I||O.hemiLength!==P||O.numSunShadows!==E||O.numDirectionalShadows!==N||O.numPointShadows!==L||O.numSpotShadows!==g||O.numSpotMaps!==R)&&(r.sun.length=M,r.directional.length=x,r.spot.length=b,r.rectArea.length=I,r.point.length=y,r.hemi.length=P,r.sunShadow.length=E,r.sunShadowMap.length=E,r.sunShadowMatrix.length=C,r.sunShadowCascade.length=C,r.directionalShadow.length=N,r.directionalShadowMap.length=N,r.directionalShadowMatrix.length=N,r.pointShadow.length=L,r.pointShadowMap.length=L,r.pointShadowMatrix.length=L,r.spotShadow.length=g,r.spotShadowMap.length=g,r.spotLightMatrix.length=g+R-G,r.spotLightMap.length=R,r.numSpotLightShadowsWithMaps=G,O.sunLength=M,O.directionalLength=x,O.pointLength=y,O.spotLength=b,O.rectAreaLength=I,O.hemiLength=P,O.numSunShadows=E,O.numDirectionalShadows=N,O.numPointShadows=L,O.numSpotShadows=g,O.numSpotMaps=R,r.version=tw++)}function h(p,v){let S=0,_=0,M=0,E=0,C=0,x=0;const y=v.matrixWorldInverse;for(let b=0,I=p.length;b<I;b++){const P=p[b];if(P.isSunLight){const N=r.sun[S];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(y),S++}else if(P.isDirectionalLight){const N=r.directional[_];N.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(y),_++}else if(P.isSpotLight){const N=r.spot[E];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(y),N.direction.setFromMatrixPosition(P.matrixWorld),o.setFromMatrixPosition(P.target.matrixWorld),N.direction.sub(o),N.direction.transformDirection(y),E++}else if(P.isRectAreaLight){const N=r.rectArea[C];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(y),c.identity(),l.copy(P.matrixWorld),l.premultiply(y),c.extractRotation(l),N.halfWidth.set(P.width*.5,0,0),N.halfHeight.set(0,P.height*.5,0),N.halfWidth.applyMatrix4(c),N.halfHeight.applyMatrix4(c),C++}else if(P.isPointLight){const N=r.point[M];N.position.setFromMatrixPosition(P.matrixWorld),N.position.applyMatrix4(y),M++}else if(P.isHemisphereLight){const N=r.hemi[x];N.direction.setFromMatrixPosition(P.matrixWorld),N.direction.transformDirection(y),x++}}}return{setup:d,setupView:h,state:r}}function Kg(s){const e=new iw(s),t=[],r=[],o=[];function l(S){v.camera=S,t.length=0,r.length=0,o.length=0}function c(S){S.isLightProbeGrid?o.push(S):t.push(S)}function d(S){r.push(S)}function h(){e.setup(t),o.sort((S,_)=>S.priority-_.priority||S.id-_.id)}function p(S){e.setupView(t,S)}const v={lightsArray:t,shadowsArray:r,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:h,setupLightsView:p,pushLight:c,pushShadow:d}}function rw(s){let e=new WeakMap;function t(o,l=0){const c=e.get(o);let d;return c===void 0?(d=new Kg(s),e.set(o,[d])):l>=c.length?(d=new Kg(s),c.push(d)):d=c[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}const sw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aw=`uniform sampler2D shadow_pass;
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
}`,ow=[new j(1,0,0),new j(-1,0,0),new j(0,1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1)],lw=[new j(0,-1,0),new j(0,-1,0),new j(0,0,1),new j(0,0,-1),new j(0,-1,0),new j(0,-1,0)],Zg=new Bt,oo=new j,qf=new j;function uw(s,e,t){let r=new yo;const o=new Ze,l=new Ze,c=new qt,d=new _y,h=new vy,p={},v=t.maxTextureSize,S={[cs]:Zn,[Zn]:cs,[Ri]:Ri},_=new gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ze},radius:{value:4}},vertexShader:sw,fragmentShader:aw}),M=_.clone();M.defines.HORIZONTAL_PASS=1;const E=new An;E.setAttribute("position",new hr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const C=new Un(E,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lu;let y=this.type;this.render=function(L,g,R){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||L.length===0)return;this.type===Vv&&(mt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lu);const G=s.getRenderTarget(),O=s.getActiveCubeFace(),X=s.getActiveMipmapLevel(),F=s.state;F.setBlending(oa),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const H=y!==this.type;H&&g.traverse(function(ne){ne.material&&(Array.isArray(ne.material)?ne.material.forEach(re=>re.needsUpdate=!0):ne.material.needsUpdate=!0)});for(let ne=0,re=L.length;ne<re;ne++){const fe=L[ne],K=fe.shadow;if(K===void 0){mt("WebGLShadowMap:",fe,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;o.copy(K.mapSize);const $=K.getFrameExtents();o.multiply($),l.copy(K.mapSize),(o.x>v||o.y>v)&&(o.x>v&&(l.x=Math.floor(v/$.x),o.x=l.x*$.x,K.mapSize.x=l.x),o.y>v&&(l.y=Math.floor(v/$.y),o.y=l.y*$.y,K.mapSize.y=l.y));const Z=s.state.buffers.depth.getReversed();if(K.camera._reversedDepth=Z,K.map===null||H===!0){if(K.map!==null&&(K.map.depthTexture!==null&&(K.map.depthTexture.dispose(),K.map.depthTexture=null),K.map.dispose()),this.type===lo){if(fe.isPointLight){mt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}K.map=new Xi(o.x,o.y,{format:hs,type:qi,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),K.map.texture.name=fe.name+".shadowMap",K.map.depthTexture=new ca(o.x,o.y,pi),K.map.depthTexture.name=fe.name+".shadowMapDepth",K.map.depthTexture.format=pr,K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=sn,K.map.depthTexture.magFilter=sn}else fe.isPointLight?(K.map=new lh(o.x),K.map.depthTexture=new I0(o.x,Yi)):(K.map=new Xi(o.x,o.y),K.map.depthTexture=new ca(o.x,o.y,Yi)),K.map.depthTexture.name=fe.name+".shadowMap",K.map.depthTexture.format=pr,this.type===lu?(K.map.depthTexture.compareFunction=Z?y0:x0,K.map.depthTexture.minFilter=Gn,K.map.depthTexture.magFilter=Gn):(K.map.depthTexture.compareFunction=null,K.map.depthTexture.minFilter=sn,K.map.depthTexture.magFilter=sn);K.camera.updateProjectionMatrix()}K.map.isWebGLCubeRenderTarget!==!0&&(K.map.width!==o.x||K.map.height!==o.y)&&K.map.setSize(o.x,o.y);const Q=K.map.isWebGLCubeRenderTarget?6:K.getViewportCount();fe.isPointLight!==!0&&K.updateMatrices(fe,R);const k=(K.camera.layers.mask&4294967294)!==0?K.camera.layers:R.layers;for(let te=0;te<Q;te++){const Re=K.getCamera(te);if(fe.isPointLight){const ee=K.camera,pe=K.matrix,ye=fe.distance||ee.far;ye!==ee.far&&(ee.far=ye,ee.updateProjectionMatrix()),oo.setFromMatrixPosition(fe.matrixWorld),ee.position.copy(oo),qf.copy(ee.position),qf.add(ow[te]),ee.up.copy(lw[te]),ee.lookAt(qf),ee.updateMatrixWorld(),pe.makeTranslation(-oo.x,-oo.y,-oo.z),Zg.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),K._frustum.setFromProjectionMatrix(Zg,ee.coordinateSystem,ee.reversedDepth)}if(K.map.isWebGLCubeRenderTarget)s.setRenderTarget(K.map,te),s.clear();else{te===0&&(s.setRenderTarget(K.map),s.clear());const ee=K.getViewport(te);c.set(l.x*ee.x,l.y*ee.y,l.x*ee.z,l.y*ee.w),F.viewport(c)}r=K.getFrustum(te),P(g,R,Re,fe,k,this.type)}K.isPointLightShadow!==!0&&this.type===lo&&b(K,R),K.needsUpdate=!1}y=this.type,x.needsUpdate=!1,s.setRenderTarget(G,O,X)};function b(L,g){const R=e.update(C);_.defines.VSM_SAMPLES!==L.blurSamples&&(_.defines.VSM_SAMPLES=L.blurSamples,M.defines.VSM_SAMPLES=L.blurSamples,_.needsUpdate=!0,M.needsUpdate=!0),L.mapPass===null?L.mapPass=new Xi(o.x,o.y,{format:hs,type:qi}):(L.mapPass.width!==L.map.width||L.mapPass.height!==L.map.height)&&L.mapPass.setSize(L.map.width,L.map.height),_.uniforms.shadow_pass.value=L.map.depthTexture,_.uniforms.resolution.value.set(L.map.width,L.map.height),_.uniforms.radius.value=L.radius,s.setRenderTarget(L.mapPass),s.clear(),s.renderBufferDirect(g,null,R,_,C,null),M.uniforms.shadow_pass.value=L.mapPass.texture,M.uniforms.resolution.value.set(L.map.width,L.map.height),M.uniforms.radius.value=L.radius,s.setRenderTarget(L.map),s.clear(),s.renderBufferDirect(g,null,R,M,C,null)}function I(L,g,R,G){let O=null;const X=R.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(X!==void 0)O=X;else if(O=R.isPointLight===!0?h:d,s.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){const F=O.uuid,H=g.uuid;let ne=p[F];ne===void 0&&(ne={},p[F]=ne);let re=ne[H];re===void 0&&(re=O.clone(),ne[H]=re,g.addEventListener("dispose",N)),O=re}if(O.visible=g.visible,O.wireframe=g.wireframe,G===lo?O.side=g.shadowSide!==null?g.shadowSide:g.side:O.side=g.shadowSide!==null?g.shadowSide:S[g.side],O.alphaMap=g.alphaMap,O.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,O.map=g.map,O.clipShadows=g.clipShadows,O.clippingPlanes=g.clippingPlanes,O.clipIntersection=g.clipIntersection,O.displacementMap=g.displacementMap,O.displacementScale=g.displacementScale,O.displacementBias=g.displacementBias,O.wireframeLinewidth=g.wireframeLinewidth,O.linewidth=g.linewidth,R.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const F=s.properties.get(O);F.light=R}return O}function P(L,g,R,G,O,X){if(L.visible===!1)return;if(L.layers.test(O)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&X===lo)&&(!L.frustumCulled||L.intersectsFrustum(r))){L.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,L.matrixWorld);const ne=e.update(L),re=L.material;if(Array.isArray(re)){const fe=ne.groups;for(let K=0,$=fe.length;K<$;K++){const Z=fe[K],Q=re[Z.materialIndex];if(Q&&Q.visible){const k=I(L,Q,G,X);L.onBeforeShadow(s,L,g,R,ne,k,Z),s.renderBufferDirect(R,null,ne,k,L,Z),L.onAfterShadow(s,L,g,R,ne,k,Z)}}}else if(re.visible){const fe=I(L,re,G,X);L.onBeforeShadow(s,L,g,R,ne,fe,null),s.renderBufferDirect(R,null,ne,fe,L,null),L.onAfterShadow(s,L,g,R,ne,fe,null)}}const H=L.children;for(let ne=0,re=H.length;ne<re;ne++)P(H[ne],g,R,G,O,X)}function N(L){L.target.removeEventListener("dispose",N);for(const R in p){const G=p[R],O=L.target.uuid;O in G&&(G[O].dispose(),delete G[O])}}}function cw(s,e){function t(){let U=!1;const oe=new qt;let ge=null;const Me=new qt(0,0,0,0);return{setMask:function(Ce){ge!==Ce&&!U&&(s.colorMask(Ce,Ce,Ce,Ce),ge=Ce)},setLocked:function(Ce){U=Ce},setClear:function(Ce,Oe,at,Ee,ot){ot===!0&&(Ce*=Ee,Oe*=Ee,at*=Ee),oe.set(Ce,Oe,at,Ee),Me.equals(oe)===!1&&(s.clearColor(Ce,Oe,at,Ee),Me.copy(oe))},reset:function(){U=!1,ge=null,Me.set(-1,0,0,0)}}}function r(){let U=!1,oe=!1,ge=null,Me=null,Ce=null;return{setReversed:function(Oe){if(oe!==Oe){const at=e.get("EXT_clip_control");Oe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT),oe=Oe;const Ee=Ce;Ce=null,this.setClear(Ee)}},getReversed:function(){return oe},setTest:function(Oe){Oe?xe(s.DEPTH_TEST):ke(s.DEPTH_TEST)},setMask:function(Oe){ge!==Oe&&!U&&(s.depthMask(Oe),ge=Oe)},setFunc:function(Oe){if(oe&&(Oe=Mx[Oe]),Me!==Oe){switch(Oe){case Zf:s.depthFunc(s.NEVER);break;case Jf:s.depthFunc(s.ALWAYS);break;case Qf:s.depthFunc(s.LESS);break;case mo:s.depthFunc(s.LEQUAL);break;case ed:s.depthFunc(s.EQUAL);break;case td:s.depthFunc(s.GEQUAL);break;case nd:s.depthFunc(s.GREATER);break;case id:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Me=Oe}},setLocked:function(Oe){U=Oe},setClear:function(Oe){Ce!==Oe&&(Ce=Oe,oe&&(Oe=1-Oe),s.clearDepth(Oe))},reset:function(){U=!1,ge=null,Me=null,Ce=null,oe=!1}}}function o(){let U=!1,oe=null,ge=null,Me=null,Ce=null,Oe=null,at=null,Ee=null,ot=null;return{setTest:function(Xe){U||(Xe?xe(s.STENCIL_TEST):ke(s.STENCIL_TEST))},setMask:function(Xe){oe!==Xe&&!U&&(s.stencilMask(Xe),oe=Xe)},setFunc:function(Xe,Be,gt){(ge!==Xe||Me!==Be||Ce!==gt)&&(s.stencilFunc(Xe,Be,gt),ge=Xe,Me=Be,Ce=gt)},setOp:function(Xe,Be,gt){(Oe!==Xe||at!==Be||Ee!==gt)&&(s.stencilOp(Xe,Be,gt),Oe=Xe,at=Be,Ee=gt)},setLocked:function(Xe){U=Xe},setClear:function(Xe){ot!==Xe&&(s.clearStencil(Xe),ot=Xe)},reset:function(){U=!1,oe=null,ge=null,Me=null,Ce=null,Oe=null,at=null,Ee=null,ot=null}}}const l=new t,c=new r,d=new o;let h={};const p=new WeakMap;let v={},S={},_={},M=new WeakMap,E=[],C=null,x=!1,y=null,b=null,I=null,P=null,N=null,L=null,g=null,R=new vt(0,0,0),G=0,O=!1,X=null,F=null,H=null,ne=null,re=null;const fe=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,$=0;const Z=s.getParameter(s.VERSION);Z.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(Z)[1]),K=$>=1):Z.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),K=$>=2);let Q=null,k={};const te=s.getParameter(s.SCISSOR_BOX),Re=s.getParameter(s.VIEWPORT),ee=new qt().fromArray(te),pe=new qt().fromArray(Re);function ye(U,oe,ge,Me){const Ce=new Uint8Array(4),Oe=s.createTexture();s.bindTexture(U,Oe),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let at=0;at<ge;at++)U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY?s.texImage3D(oe,0,s.RGBA,1,1,Me,0,s.RGBA,s.UNSIGNED_BYTE,Ce):s.texImage2D(oe+at,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ce);return Oe}const De={};De[s.TEXTURE_2D]=ye(s.TEXTURE_2D,s.TEXTURE_2D,1),De[s.TEXTURE_CUBE_MAP]=ye(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[s.TEXTURE_2D_ARRAY]=ye(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),De[s.TEXTURE_3D]=ye(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),d.setClear(0),xe(s.DEPTH_TEST),c.setFunc(mo),Ut(!1),Mn(zm),xe(s.CULL_FACE),It(oa);function xe(U){v[U]!==!0&&(s.enable(U),v[U]=!0)}function ke(U){v[U]!==!1&&(s.disable(U),v[U]=!1)}function lt(U,oe){return U===s.FRAMEBUFFER?_[s.DRAW_FRAMEBUFFER]===oe&&_[s.READ_FRAMEBUFFER]===oe?!1:(s.bindFramebuffer(s.FRAMEBUFFER,oe),_[s.DRAW_FRAMEBUFFER]=oe,_[s.READ_FRAMEBUFFER]=oe,!0):_[U]===oe?!1:(s.bindFramebuffer(U,oe),_[U]=oe,!0)}function Fe(U){return U===s.FRAMEBUFFER&&(U=s.DRAW_FRAMEBUFFER),_[U]||null}function et(U,oe){let ge=E,Me=!1;if(U){ge=M.get(oe),ge===void 0&&(ge=[],M.set(oe,ge));const Ce=U.textures;if(ge.length!==Ce.length||ge[0]!==s.COLOR_ATTACHMENT0){for(let Oe=0,at=Ce.length;Oe<at;Oe++)ge[Oe]=s.COLOR_ATTACHMENT0+Oe;ge.length=Ce.length,Me=!0}}else ge[0]!==s.BACK&&(ge[0]=s.BACK,Me=!0);Me&&s.drawBuffers(ge)}function yt(U){return C!==U?(s.useProgram(U),C=U,!0):!1}const st={[ra]:s.FUNC_ADD,[Xv]:s.FUNC_SUBTRACT,[Yv]:s.FUNC_REVERSE_SUBTRACT};st[qv]=s.MIN,st[jv]=s.MAX;const $t={[$v]:s.ZERO,[Kv]:s.ONE,[Zv]:s.SRC_COLOR,[i0]:s.SRC_ALPHA,[ix]:s.SRC_ALPHA_SATURATE,[tx]:s.DST_COLOR,[Qv]:s.DST_ALPHA,[Jv]:s.ONE_MINUS_SRC_COLOR,[r0]:s.ONE_MINUS_SRC_ALPHA,[nx]:s.ONE_MINUS_DST_COLOR,[ex]:s.ONE_MINUS_DST_ALPHA,[rx]:s.CONSTANT_COLOR,[sx]:s.ONE_MINUS_CONSTANT_COLOR,[ax]:s.CONSTANT_ALPHA,[ox]:s.ONE_MINUS_CONSTANT_ALPHA};function It(U,oe,ge,Me,Ce,Oe,at,Ee,ot,Xe){if(U===oa){x===!0&&(ke(s.BLEND),x=!1);return}if(x===!1&&(xe(s.BLEND),x=!0),U!==Wv){if(U!==y||Xe!==O){if((b!==ra||N!==ra)&&(s.blendEquation(s.FUNC_ADD),b=ra,N=ra),Xe)switch(U){case co:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zr:s.blendFunc(s.ONE,s.ONE);break;case Hm:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Gm:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Lt("WebGLState: Invalid blending: ",U);break}else switch(U){case co:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case zr:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Hm:Lt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gm:Lt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Lt("WebGLState: Invalid blending: ",U);break}I=null,P=null,L=null,g=null,R.set(0,0,0),G=0,y=U,O=Xe}return}Ce=Ce||oe,Oe=Oe||ge,at=at||Me,(oe!==b||Ce!==N)&&(s.blendEquationSeparate(st[oe],st[Ce]),b=oe,N=Ce),(ge!==I||Me!==P||Oe!==L||at!==g)&&(s.blendFuncSeparate($t[ge],$t[Me],$t[Oe],$t[at]),I=ge,P=Me,L=Oe,g=at),(Ee.equals(R)===!1||ot!==G)&&(s.blendColor(Ee.r,Ee.g,Ee.b,ot),R.copy(Ee),G=ot),y=U,O=!1}function un(U,oe){U.side===Ri?ke(s.CULL_FACE):xe(s.CULL_FACE);let ge=U.side===Zn;oe&&(ge=!ge),Ut(ge),U.blending===co&&U.transparent===!1?It(oa):It(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),l.setMask(U.colorWrite);const Me=U.stencilWrite;d.setTest(Me),Me&&(d.setMask(U.stencilWriteMask),d.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),d.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Vt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?xe(s.SAMPLE_ALPHA_TO_COVERAGE):ke(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ut(U){X!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),X=U)}function Mn(U){U!==Hv?(xe(s.CULL_FACE),U!==F&&(U===zm?s.cullFace(s.BACK):U===Gv?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ke(s.CULL_FACE),F=U}function Ft(U){U!==H&&(K&&s.lineWidth(U),H=U)}function Vt(U,oe,ge){U?(xe(s.POLYGON_OFFSET_FILL),(ne!==oe||re!==ge)&&(ne=oe,re=ge,c.getReversed()&&(oe=-oe,ge=-ge),s.polygonOffset(oe,ge))):ke(s.POLYGON_OFFSET_FILL)}function vn(U){U?xe(s.SCISSOR_TEST):ke(s.SCISSOR_TEST)}function He(U){U===void 0&&(U=s.TEXTURE0+fe-1),Q!==U&&(s.activeTexture(U),Q=U)}function z(U,oe,ge){ge===void 0&&(Q===null?ge=s.TEXTURE0+fe-1:ge=Q);let Me=k[ge];Me===void 0&&(Me={type:void 0,texture:void 0},k[ge]=Me),(Me.type!==U||Me.texture!==oe)&&(Q!==ge&&(s.activeTexture(ge),Q=ge),s.bindTexture(U,oe||De[U]),Me.type=U,Me.texture=oe)}function ht(){const U=k[Q];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function rt(){try{s.compressedTexImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function ct(){try{s.compressedTexImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function _e(){try{s.texSubImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function xt(){try{s.texSubImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Ye(){try{s.compressedTexSubImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function Ve(){try{s.compressedTexSubImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function D(){try{s.texStorage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function w(){try{s.texStorage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function J(){try{s.texImage2D(...arguments)}catch(U){Lt("WebGLState:",U)}}function ve(){try{s.texImage3D(...arguments)}catch(U){Lt("WebGLState:",U)}}function me(U){return S[U]!==void 0?S[U]:s.getParameter(U)}function be(U,oe){S[U]!==oe&&(s.pixelStorei(U,oe),S[U]=oe)}function Ne(U){ee.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),ee.copy(U))}function de(U){pe.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),pe.copy(U))}function he(U,oe){let ge=p.get(oe);ge===void 0&&(ge=new WeakMap,p.set(oe,ge));let Me=ge.get(U);Me===void 0&&(Me=s.getUniformBlockIndex(oe,U.name),s.uniformBlockBinding(oe,Me,Me),ge.set(U,Me))}function Pe(U,oe,ge){const Ce=p.get(oe).get(U);h[Ce]!==ge&&(s.bindBufferBase(s.UNIFORM_BUFFER,Ce,ge),h[Ce]=ge)}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),c.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),v={},S={},Q=null,k={},_={},h={},M=new WeakMap,E=[],C=null,x=!1,y=null,b=null,I=null,P=null,N=null,L=null,g=null,R=new vt(0,0,0),G=0,O=!1,X=null,F=null,H=null,ne=null,re=null,ee.set(0,0,s.canvas.width,s.canvas.height),pe.set(0,0,s.canvas.width,s.canvas.height),l.reset(),c.reset(),d.reset()}return{buffers:{color:l,depth:c,stencil:d},enable:xe,disable:ke,bindFramebuffer:lt,getBoundFramebuffer:Fe,drawBuffers:et,useProgram:yt,setBlending:It,setMaterial:un,setFlipSided:Ut,setCullFace:Mn,setLineWidth:Ft,setPolygonOffset:Vt,setScissorTest:vn,activeTexture:He,bindTexture:z,unbindTexture:ht,compressedTexImage2D:rt,compressedTexImage3D:ct,texImage2D:J,texImage3D:ve,pixelStorei:be,getParameter:me,updateUBOMapping:he,uniformBlockBinding:Pe,texStorage2D:D,texStorage3D:w,texSubImage2D:_e,texSubImage3D:xt,compressedTexSubImage2D:Ye,compressedTexSubImage3D:Ve,scissor:Ne,viewport:de,reset:Se}}function fw(s,e,t,r,o,l,c){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Ze,v=new WeakMap,S=new Set;let _;const M=new WeakMap,E=new Set,C=new FinalizationRegistry(D=>E.delete(D));let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,w){return x?new OffscreenCanvas(D,w):Su("canvas")}function b(D,w,J){let ve=1;const me=Ve(D);if((me.width>J||me.height>J)&&(ve=J/Math.max(me.width,me.height)),ve<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const be=Math.floor(ve*me.width),Ne=Math.floor(ve*me.height);_===void 0&&(_=y(be,Ne));const de=w?y(be,Ne):_;return de.width=be,de.height=Ne,de.getContext("2d").drawImage(D,0,0,be,Ne),mt("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+be+"x"+Ne+")."),de}else return"data"in D&&mt("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),D;return D}function I(D){return D.type===pi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function P(D){s.generateMipmap(D)}function N(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function L(D,w,J,ve,me,be=!1){if(D!==null){if(s[D]!==void 0)return s[D];mt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ne;ve&&(Ne=e.get("EXT_texture_norm16"),Ne||mt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let de=w;if(w===s.RED&&(J===s.FLOAT&&(de=s.R32F),J===s.HALF_FLOAT&&(de=s.R16F),J===s.UNSIGNED_BYTE&&(de=s.R8),J===s.UNSIGNED_SHORT&&Ne&&(de=Ne.R16_EXT),J===s.SHORT&&Ne&&(de=Ne.R16_SNORM_EXT)),w===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.R8UI),J===s.UNSIGNED_SHORT&&(de=s.R16UI),J===s.UNSIGNED_INT&&(de=s.R32UI),J===s.BYTE&&(de=s.R8I),J===s.SHORT&&(de=s.R16I),J===s.INT&&(de=s.R32I)),w===s.RG&&(J===s.FLOAT&&(de=s.RG32F),J===s.HALF_FLOAT&&(de=s.RG16F),J===s.UNSIGNED_BYTE&&(de=s.RG8),J===s.UNSIGNED_SHORT&&Ne&&(de=Ne.RG16_EXT),J===s.SHORT&&Ne&&(de=Ne.RG16_SNORM_EXT)),w===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.RG8UI),J===s.UNSIGNED_SHORT&&(de=s.RG16UI),J===s.UNSIGNED_INT&&(de=s.RG32UI),J===s.BYTE&&(de=s.RG8I),J===s.SHORT&&(de=s.RG16I),J===s.INT&&(de=s.RG32I)),w===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.RGB8UI),J===s.UNSIGNED_SHORT&&(de=s.RGB16UI),J===s.UNSIGNED_INT&&(de=s.RGB32UI),J===s.BYTE&&(de=s.RGB8I),J===s.SHORT&&(de=s.RGB16I),J===s.INT&&(de=s.RGB32I)),w===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(de=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(de=s.RGBA16UI),J===s.UNSIGNED_INT&&(de=s.RGBA32UI),J===s.BYTE&&(de=s.RGBA8I),J===s.SHORT&&(de=s.RGBA16I),J===s.INT&&(de=s.RGBA32I)),w===s.RGB&&(J===s.UNSIGNED_SHORT&&Ne&&(de=Ne.RGB16_EXT),J===s.SHORT&&Ne&&(de=Ne.RGB16_SNORM_EXT),J===s.UNSIGNED_INT_5_9_9_9_REV&&(de=s.RGB9_E5),J===s.UNSIGNED_INT_10F_11F_11F_REV&&(de=s.R11F_G11F_B10F)),w===s.RGBA){const he=be?yu:Rt.getTransfer(me);J===s.FLOAT&&(de=s.RGBA32F),J===s.HALF_FLOAT&&(de=s.RGBA16F),J===s.UNSIGNED_BYTE&&(de=he===kt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT&&Ne&&(de=Ne.RGBA16_EXT),J===s.SHORT&&Ne&&(de=Ne.RGBA16_SNORM_EXT),J===s.UNSIGNED_SHORT_4_4_4_4&&(de=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(de=s.RGB5_A1)}return(de===s.R16F||de===s.R32F||de===s.RG16F||de===s.RG32F||de===s.RGBA16F||de===s.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function g(D,w){let J;return D?w===null||w===Yi||w===ua?J=s.DEPTH24_STENCIL8:w===pi?J=s.DEPTH32F_STENCIL8:w===go&&(J=s.DEPTH24_STENCIL8,mt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===ua?J=s.DEPTH_COMPONENT24:w===pi?J=s.DEPTH_COMPONENT32F:w===go&&(J=s.DEPTH_COMPONENT16),J}function R(D,w){return I(D)===!0||D.isFramebufferTexture&&D.minFilter!==sn&&D.minFilter!==Gn?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function G(D){const w=new WeakRef(D);r.get(D).__ref=w,E.add(w),C.register(D,w,w)}function O(D){const w=r.get(D).__ref;w!==void 0&&(E.delete(w),C.unregister(w))}function X(D){H(D.target)}function F(D){ne(D.target)}function H(D){D.removeEventListener("dispose",X),O(D),fe(D),D.isVideoTexture&&v.delete(D),D.isHTMLTexture&&S.delete(D)}function ne(D){D.removeEventListener("dispose",F),O(D),$(D)}function re(){for(const D of E){const w=D.deref();w!==void 0&&(w.isRenderTarget===!0?ne(w):H(w))}E.clear(),S.clear()}function fe(D){const w=r.get(D);if(w.__webglInit===void 0)return;const J=D.source,ve=M.get(J);if(ve){const me=ve[w.__cacheKey];me.usedTimes--,me.usedTimes===0&&K(D),Object.keys(ve).length===0&&M.delete(J)}r.remove(D)}function K(D){const w=r.get(D);s.deleteTexture(w.__webglTexture);const J=D.source,ve=M.get(J);delete ve[w.__cacheKey],c.memory.textures--}function $(D){const w=r.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();const J=D.depthTexture;if(J&&J.renderTarget===D&&H(J),D.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(w.__webglFramebuffer[me]))for(let be=0;be<w.__webglFramebuffer[me].length;be++)s.deleteFramebuffer(w.__webglFramebuffer[me][be]);else s.deleteFramebuffer(w.__webglFramebuffer[me]);w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer[me])}else{if(Array.isArray(w.__webglFramebuffer))for(let me=0;me<w.__webglFramebuffer.length;me++)s.deleteFramebuffer(w.__webglFramebuffer[me]);else s.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&s.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&s.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let me=0;me<w.__webglColorRenderbuffer.length;me++)w.__webglColorRenderbuffer[me]&&s.deleteRenderbuffer(w.__webglColorRenderbuffer[me]);w.__webglDepthRenderbuffer&&s.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ve=D.textures;for(let me=0,be=ve.length;me<be;me++){const Ne=r.get(ve[me]);Ne.__webglTexture&&(s.deleteTexture(Ne.__webglTexture),c.memory.textures--),r.remove(ve[me])}r.remove(D)}let Z=0;function Q(){Z=0}function k(){return Z}function te(D){Z=D}function Re(){const D=Z;return D>=o.maxTextures&&mt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),Z+=1,D}function ee(D){const w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function pe(D,w){const J=r.get(D);if(D.isVideoTexture&&xt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){const ve=D.image;if(ve===null)mt("WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)mt("WebGLRenderer: Texture marked for update but image is incomplete");else{It(J,D,w);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+w)}function ye(D,w){const J=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){It(J,D,w);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+w)}function De(D,w){const J=r.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){It(J,D,w);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+w)}function xe(D,w){const J=r.get(D);if(D.version>0&&J.__version!==D.version){un(J,D,w);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+w)}const ke={[rd]:s.REPEAT,[cr]:s.CLAMP_TO_EDGE,[sd]:s.MIRRORED_REPEAT},lt={[sn]:s.NEAREST,[xf]:s.NEAREST_MIPMAP_NEAREST,[Vm]:s.NEAREST_MIPMAP_LINEAR,[Gn]:s.LINEAR,[cx]:s.LINEAR_MIPMAP_NEAREST,[ds]:s.LINEAR_MIPMAP_LINEAR},Fe={[px]:s.NEVER,[S0]:s.ALWAYS,[mx]:s.LESS,[x0]:s.LEQUAL,[gx]:s.EQUAL,[y0]:s.GEQUAL,[_x]:s.GREATER,[vx]:s.NOTEQUAL};function et(D,w){let J=w.magFilter,ve=w.minFilter;if(w.type===pi&&w.format!==pr&&w.format!==lr&&e.has("OES_texture_float_linear")===!1&&((J!==sn||ve!==sn&&ve!==xf)&&Ci("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=sn,ve=ve!==sn&&ve!==Gn&&w.mipmaps.length>0?xf:sn),s.texParameteri(D,s.TEXTURE_WRAP_S,ke[w.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,ke[w.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,ke[w.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,lt[J]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,lt[ve]),w.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Fe[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===sn||w.minFilter!==Vm&&w.minFilter!==ds||w.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||r.get(w).__currentAnisotropy){const me=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,me.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,o.getMaxAnisotropy())),r.get(w).__currentAnisotropy=w.anisotropy}}}function yt(D,w){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",X),G(w));const ve=w.source;let me=M.get(ve);me===void 0&&(me={},M.set(ve,me));const be=ee(w);if(be!==D.__cacheKey){me[be]===void 0&&(me[be]={texture:s.createTexture(),usedTimes:0},c.memory.textures++,J=!0),me[be].usedTimes++;const Ne=me[D.__cacheKey];Ne!==void 0&&(me[D.__cacheKey].usedTimes--,Ne.usedTimes===0&&K(w)),D.__cacheKey=be,D.__webglTexture=me[be].texture}return J}function st(D,w,J){return Math.floor(Math.floor(D/J)/w)}function $t(D,w,J,ve){const be=D.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,w.width,w.height,J,ve,w.data);else{be.sort((Se,U)=>Se.start-U.start);let Ne=0;for(let Se=1;Se<be.length;Se++){const U=be[Ne],oe=be[Se],ge=U.start+U.count,Me=st(oe.start,w.width,4),Ce=st(U.start,w.width,4);oe.start<=ge+1&&Me===Ce&&st(oe.start+oe.count-1,w.width,4)===Me?U.count=Math.max(U.count,oe.start+oe.count-U.start):(++Ne,be[Ne]=oe)}be.length=Ne+1;const de=t.getParameter(s.UNPACK_ROW_LENGTH),he=t.getParameter(s.UNPACK_SKIP_PIXELS),Pe=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,w.width);for(let Se=0,U=be.length;Se<U;Se++){const oe=be[Se],ge=Math.floor(oe.start/4),Me=Math.ceil(oe.count/4),Ce=ge%w.width,Oe=Math.floor(ge/w.width),at=Me,Ee=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(s.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(s.TEXTURE_2D,0,Ce,Oe,at,Ee,J,ve,w.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,de),t.pixelStorei(s.UNPACK_SKIP_PIXELS,he),t.pixelStorei(s.UNPACK_SKIP_ROWS,Pe)}}function It(D,w,J){let ve=s.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ve=s.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ve=s.TEXTURE_3D);const me=yt(D,w),be=w.source;t.bindTexture(ve,D.__webglTexture,s.TEXTURE0+J);const Ne=r.get(be);if(be.version!==Ne.__version||me===!0){if(t.activeTexture(s.TEXTURE0+J),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const Ee=Rt.getPrimaries(Rt.workingColorSpace),ot=w.colorSpace===Br?null:Rt.getPrimaries(w.colorSpace),Xe=w.colorSpace===Br||Ee===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment);let he=b(w.image,!1,o.maxTextureSize);he=Ye(w,he);const Pe=l.convert(w.format,w.colorSpace),Se=l.convert(w.type);let U=L(w.internalFormat,Pe,Se,w.normalized,w.colorSpace,w.isVideoTexture);et(ve,w);let oe;const ge=w.mipmaps,Me=w.isVideoTexture!==!0,Ce=Ne.__version===void 0||me===!0,Oe=be.dataReady,at=R(w,he);if(w.isDepthTexture)U=g(w.format===lr,w.type),Ce&&(Me?t.texStorage2D(s.TEXTURE_2D,1,U,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,U,he.width,he.height,0,Pe,Se,null));else if(w.isDataTexture)if(ge.length>0){Me&&Ce&&t.texStorage2D(s.TEXTURE_2D,at,U,ge[0].width,ge[0].height);for(let Ee=0,ot=ge.length;Ee<ot;Ee++)oe=ge[Ee],Me?Oe&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,oe.width,oe.height,Pe,Se,oe.data):t.texImage2D(s.TEXTURE_2D,Ee,U,oe.width,oe.height,0,Pe,Se,oe.data);w.generateMipmaps=!1}else Me?(Ce&&t.texStorage2D(s.TEXTURE_2D,at,U,he.width,he.height),Oe&&$t(w,he,Pe,Se)):t.texImage2D(s.TEXTURE_2D,0,U,he.width,he.height,0,Pe,Se,he.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Me&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,U,ge[0].width,ge[0].height,he.depth);for(let Ee=0,ot=ge.length;Ee<ot;Ee++)if(oe=ge[Ee],w.format!==Vi)if(Pe!==null)if(Me){if(Oe)if(w.layerUpdates.size>0){const Xe=Pg(oe.width,oe.height,w.format,w.type);for(const Be of w.layerUpdates){const gt=oe.data.subarray(Be*Xe/oe.data.BYTES_PER_ELEMENT,(Be+1)*Xe/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,Be,oe.width,oe.height,1,Pe,gt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,oe.width,oe.height,he.depth,Pe,oe.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Ee,U,oe.width,oe.height,he.depth,0,oe.data,0,0);else mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Me?Oe&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,Ee,0,0,0,oe.width,oe.height,he.depth,Pe,Se,oe.data):t.texImage3D(s.TEXTURE_2D_ARRAY,Ee,U,oe.width,oe.height,he.depth,0,Pe,Se,oe.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{Me&&Ce&&t.texStorage2D(s.TEXTURE_2D,at,U,ge[0].width,ge[0].height);for(let Ee=0,ot=ge.length;Ee<ot;Ee++)oe=ge[Ee],w.format!==Vi?Pe!==null?Me?Oe&&t.compressedTexSubImage2D(s.TEXTURE_2D,Ee,0,0,oe.width,oe.height,Pe,oe.data):t.compressedTexImage2D(s.TEXTURE_2D,Ee,U,oe.width,oe.height,0,oe.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Me?Oe&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,oe.width,oe.height,Pe,Se,oe.data):t.texImage2D(s.TEXTURE_2D,Ee,U,oe.width,oe.height,0,Pe,Se,oe.data)}else if(w.isDataArrayTexture)if(Me){if(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,at,U,he.width,he.height,he.depth),Oe)if(w.layerUpdates.size>0){const Ee=Pg(he.width,he.height,w.format,w.type);for(const ot of w.layerUpdates){const Xe=he.data.subarray(ot*Ee/he.data.BYTES_PER_ELEMENT,(ot+1)*Ee/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,he.width,he.height,1,Pe,Se,Xe)}w.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Pe,Se,he.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,U,he.width,he.height,he.depth,0,Pe,Se,he.data);else if(w.isData3DTexture)Me?(Ce&&t.texStorage3D(s.TEXTURE_3D,at,U,he.width,he.height,he.depth),Oe&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Pe,Se,he.data)):t.texImage3D(s.TEXTURE_3D,0,U,he.width,he.height,he.depth,0,Pe,Se,he.data);else if(w.isFramebufferTexture){if(Ce)if(Me)t.texStorage2D(s.TEXTURE_2D,at,U,he.width,he.height);else{let Ee=he.width,ot=he.height;for(let Xe=0;Xe<at;Xe++)t.texImage2D(s.TEXTURE_2D,Xe,U,Ee,ot,0,Pe,Se,null),Ee>>=1,ot>>=1}}else if(w.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){const Ee=s.canvas;if(Ee.getAttribute("content")!=="drawable"&&Ee.setAttribute("content","drawable"),he.hasAttribute("drawable")||he.setAttribute("drawable",""),he.parentNode!==Ee){Ee.appendChild(he),S.add(w),Ee.onpaint=gt=>{const Wt=gt.changedElements;for(const Rn of S)Wt.includes(Rn.image)&&(Rn.needsUpdate=!0)},Ee.requestPaint();return}let ot;try{ot=Ee.getElementImageDefaultSize(he)}catch(gt){if(gt.name!=="InvalidStateError")throw gt;Ee.requestPaint();return}const Xe=Math.ceil(ot.width),Be=Math.ceil(ot.height);if(Xe===0||Be===0)return;(Ce||D.__width!==Xe||D.__height!==Be)&&(t.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Xe,Be,0,s.RGBA,s.UNSIGNED_BYTE,null),D.__width=Xe,D.__height=Be),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,he,{width:Xe,height:Be}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(ge.length>0){if(Me&&Ce){const Ee=Ve(ge[0]);t.texStorage2D(s.TEXTURE_2D,at,U,Ee.width,Ee.height)}for(let Ee=0,ot=ge.length;Ee<ot;Ee++)oe=ge[Ee],Me?Oe&&t.texSubImage2D(s.TEXTURE_2D,Ee,0,0,Pe,Se,oe):t.texImage2D(s.TEXTURE_2D,Ee,U,Pe,Se,oe);w.generateMipmaps=!1}else if(Me){if(Ce){const Ee=Ve(he);t.texStorage2D(s.TEXTURE_2D,at,U,Ee.width,Ee.height)}Oe&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Pe,Se,he)}else t.texImage2D(s.TEXTURE_2D,0,U,Pe,Se,he);I(w)&&w.mipmapsAutoUpdate===!0&&P(ve),Ne.__version=be.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function un(D,w,J){if(w.image.length!==6)return;const ve=yt(D,w),me=w.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+J);const be=r.get(me);if(me.version!==be.__version||ve===!0){t.activeTexture(s.TEXTURE0+J);const Ne=Rt.getPrimaries(Rt.workingColorSpace),de=w.colorSpace===Br?null:Rt.getPrimaries(w.colorSpace),he=w.colorSpace===Br||Ne===de?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const Pe=w.isCompressedTexture||w.image[0].isCompressedTexture,Se=w.image[0]&&w.image[0].isDataTexture,U=[];for(let Be=0;Be<6;Be++)!Pe&&!Se?U[Be]=b(w.image[Be],!0,o.maxCubemapSize):U[Be]=Se?w.image[Be].image:w.image[Be],U[Be]=Ye(w,U[Be]);const oe=U[0],ge=l.convert(w.format,w.colorSpace),Me=l.convert(w.type);let Ce=L(w.internalFormat,ge,Me,w.normalized,w.colorSpace);const Oe=w.isVideoTexture!==!0,at=be.__version===void 0||ve===!0,Ee=me.dataReady;let ot=R(w,oe);et(s.TEXTURE_CUBE_MAP,w);let Xe;if(w.isDepthTexture){if(Ce=g(w.format===lr,w.type),at)if(Oe)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ce,oe.width,oe.height);else for(let Be=0;Be<6;Be++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ce,oe.width,oe.height,0,ge,Me,null)}else if(Pe){Oe&&at&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Ce,oe.width,oe.height);for(let Be=0;Be<6;Be++){Xe=U[Be].mipmaps;for(let gt=0;gt<Xe.length;gt++){const Wt=Xe[gt];w.format!==Vi?ge!==null?Oe?Ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,0,0,Wt.width,Wt.height,ge,Wt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,Ce,Wt.width,Wt.height,0,Wt.data):mt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,0,0,Wt.width,Wt.height,ge,Me,Wt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt,Ce,Wt.width,Wt.height,0,ge,Me,Wt.data)}}}else{if(Xe=w.mipmaps,Oe&&at){Xe.length>0&&ot++;const Be=Ve(U[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ot,Ce,Be.width,Be.height)}for(let Be=0;Be<6;Be++)if(Se){Oe?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,U[Be].width,U[Be].height,ge,Me,U[Be].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ce,U[Be].width,U[Be].height,0,ge,Me,U[Be].data);for(let gt=0;gt<Xe.length;gt++){const Rn=Xe[gt].image[Be].image;Oe?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,0,0,Rn.width,Rn.height,ge,Me,Rn.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,Ce,Rn.width,Rn.height,0,ge,Me,Rn.data)}}else{Oe?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,0,0,ge,Me,U[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,0,Ce,ge,Me,U[Be]);for(let gt=0;gt<Xe.length;gt++){const Wt=Xe[gt];Oe?Ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,0,0,ge,Me,Wt.image[Be]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Be,gt+1,Ce,ge,Me,Wt.image[Be])}}}I(w)&&w.mipmapsAutoUpdate===!0&&P(s.TEXTURE_CUBE_MAP),be.__version=me.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Ut(D,w,J,ve,me,be){const Ne=l.convert(J.format,J.colorSpace),de=l.convert(J.type),he=L(J.internalFormat,Ne,de,J.normalized,J.colorSpace),Pe=r.get(w),Se=r.get(J);if(Se.__renderTarget=w,!Pe.__hasExternalTextures){const U=Math.max(1,w.width>>be),oe=Math.max(1,w.height>>be);me===s.TEXTURE_3D||me===s.TEXTURE_2D_ARRAY?t.texImage3D(me,be,he,U,oe,w.depth,0,Ne,de,null):t.texImage2D(me,be,he,U,oe,0,Ne,de,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),_e(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ve,me,Se.__webglTexture,0,ct(w)):(me===s.TEXTURE_2D||me>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ve,me,Se.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Mn(D,w,J){if(s.bindRenderbuffer(s.RENDERBUFFER,D),w.depthBuffer){const ve=w.depthTexture,me=ve&&ve.isDepthTexture?ve.type:null,be=g(w.stencilBuffer,me),Ne=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;_e(w)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(w),be,w.width,w.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(w),be,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,be,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ne,s.RENDERBUFFER,D)}else{const ve=w.textures;for(let me=0;me<ve.length;me++){const be=ve[me],Ne=l.convert(be.format,be.colorSpace),de=l.convert(be.type),he=L(be.internalFormat,Ne,de,be.normalized,be.colorSpace);_e(w)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ct(w),he,w.width,w.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ct(w),he,w.width,w.height):s.renderbufferStorage(s.RENDERBUFFER,he,w.width,w.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ft(D,w,J){const ve=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const me=r.get(w.depthTexture);me.__renderTarget=w;const be=ve?w.depthTexture.image[0]:w.depthTexture.image;(!me.__webglTexture||be.width!==w.width||be.height!==w.height)&&(be.width=w.width,be.height=w.height,w.depthTexture.needsUpdate=!0),ve?xe(w.depthTexture,0):pe(w.depthTexture,0);const Ne=me.__webglTexture,de=ct(w),he=ve?s.TEXTURE_CUBE_MAP_POSITIVE_X+J:s.TEXTURE_2D,Pe=w.depthTexture.format===lr?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(w.depthTexture.format===pr)_e(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,he,Ne,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,he,Ne,0);else if(w.depthTexture.format===lr)_e(w)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Pe,he,Ne,0,de):s.framebufferTexture2D(s.FRAMEBUFFER,Pe,he,Ne,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(D){const w=r.get(D),J=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){const ve=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ve){const me=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ve.removeEventListener("dispose",me)};ve.addEventListener("dispose",me),w.__depthDisposeCallback=me}w.__boundDepthTexture=ve}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(J)for(let ve=0;ve<6;ve++)Ft(w.__webglFramebuffer[ve],D,ve);else D.texture.mipmaps.length>0?Ft(w.__webglFramebuffer[0],D,0):Ft(w.__webglFramebuffer,D,0);else if(J){w.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[ve]),w.__webglDepthbuffer[ve]===void 0)w.__webglDepthbuffer[ve]=s.createRenderbuffer(),Mn(w.__webglDepthbuffer[ve],D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer[ve];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,be)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=s.createRenderbuffer(),Mn(w.__webglDepthbuffer,D,!1);else{const me=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=w.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,me,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function vn(D,w,J){const ve=r.get(D);w!==void 0&&Ut(ve.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&Vt(D)}function He(D){const w=D.texture,J=r.get(D),ve=r.get(w);D.addEventListener("dispose",F),G(D);const me=D.textures,be=D.isWebGLCubeRenderTarget===!0,Ne=me.length>1;if(Ne||(ve.__webglTexture===void 0&&(ve.__webglTexture=s.createTexture()),ve.__version=w.version,c.memory.textures++),be){J.__webglFramebuffer=[];for(let de=0;de<6;de++)if(w.mipmaps.length>0){J.__webglFramebuffer[de]=[];for(let he=0;he<w.mipmaps.length;he++)J.__webglFramebuffer[de][he]=s.createFramebuffer()}else J.__webglFramebuffer[de]=s.createFramebuffer()}else{if(w.mipmaps.length>0){J.__webglFramebuffer=[];for(let de=0;de<w.mipmaps.length;de++)J.__webglFramebuffer[de]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Ne)for(let de=0,he=me.length;de<he;de++){const Pe=r.get(me[de]);Pe.__webglTexture===void 0&&(Pe.__webglTexture=s.createTexture(),c.memory.textures++)}if(D.samples>0&&_e(D)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let de=0;de<me.length;de++){const he=me[de];J.__webglColorRenderbuffer[de]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[de]);const Pe=l.convert(he.format,he.colorSpace),Se=l.convert(he.type),U=L(he.internalFormat,Pe,Se,he.normalized,he.colorSpace,D.isXRRenderTarget===!0),oe=ct(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,oe,U,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+de,s.RENDERBUFFER,J.__webglColorRenderbuffer[de])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Mn(J.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,ve.__webglTexture),et(s.TEXTURE_CUBE_MAP,w);for(let de=0;de<6;de++)if(w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)Ut(J.__webglFramebuffer[de][he],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,he);else Ut(J.__webglFramebuffer[de],D,w,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);I(w)?P(s.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}else if(Ne){for(let de=0,he=me.length;de<he;de++){const Pe=me[de],Se=r.get(Pe);let U=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(U=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(U,Se.__webglTexture),et(U,Pe),Ut(J.__webglFramebuffer,D,Pe,s.COLOR_ATTACHMENT0+de,U,0),I(Pe)&&P(U)}t.unbindTexture()}else{let de=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(de=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(de,ve.__webglTexture),et(de,w),w.mipmaps.length>0)for(let he=0;he<w.mipmaps.length;he++)Ut(J.__webglFramebuffer[he],D,w,s.COLOR_ATTACHMENT0,de,he);else Ut(J.__webglFramebuffer,D,w,s.COLOR_ATTACHMENT0,de,0);I(w)?P(de):w.mipmaps.length>0&&s.texParameteri(de,s.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&Vt(D)}function z(D){const w=D.textures;for(let J=0,ve=w.length;J<ve;J++){const me=w[J];if(I(me)&&me.mipmapsAutoUpdate===!0){const be=N(D),Ne=r.get(me).__webglTexture;t.bindTexture(be,Ne),P(be),t.unbindTexture()}}}const ht=[];function rt(D){if(D.samples>0){if(_e(D)===!1){const w=D.textures,J=D.width,ve=D.height;let me=s.COLOR_BUFFER_BIT;const be=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ne=r.get(D),de=w.length>1;if(de)for(let Pe=0;Pe<w.length;Pe++)t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Pe=0;Pe<w.length;Pe++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(me|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(me|=s.STENCIL_BUFFER_BIT)),de){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Pe]);const Se=r.get(w[Pe]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Se,0)}s.blitFramebuffer(0,0,J,ve,0,0,J,ve,me,s.NEAREST),h===!0&&(ht.length=0,ht.push(s.COLOR_ATTACHMENT0+Pe),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&ht.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),de)for(let Pe=0;Pe<w.length;Pe++){t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.RENDERBUFFER,Ne.__webglColorRenderbuffer[Pe]);const Se=r.get(w[Pe]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Pe,s.TEXTURE_2D,Se,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&h){const w=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[w])}}}function ct(D){return Math.min(o.maxSamples,D.samples)}function _e(D){const w=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function xt(D){const w=c.render.frame;v.get(D)!==w&&(v.set(D,w),D.update())}function Ye(D,w){const J=D.colorSpace,ve=D.format,me=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==xu&&J!==Br&&(Rt.getTransfer(J)===kt?(ve!==Vi||me!==si)&&mt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Lt("WebGLTextures: Unsupported texture color space:",J)),w}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(p.width=D.naturalWidth||D.width,p.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(p.width=D.displayWidth,p.height=D.displayHeight):(p.width=D.width,p.height=D.height),p}this.allocateTextureUnit=Re,this.resetTextureUnits=Q,this.getTextureUnits=k,this.setTextureUnits=te,this.setTexture2D=pe,this.setTexture2DArray=ye,this.setTexture3D=De,this.setTextureCube=xe,this.rebindTextures=vn,this.setupRenderTarget=He,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Ut,this.useMultisampledRTT=_e,this.dispose=re}function dw(s,e){function t(r,o=Br){let l;const c=Rt.getTransfer(o);if(r===si)return s.UNSIGNED_BYTE;if(r===Wd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Xd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===m0)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===g0)return s.UNSIGNED_INT_10F_11F_11F_REV;if(r===h0)return s.BYTE;if(r===p0)return s.SHORT;if(r===go)return s.UNSIGNED_SHORT;if(r===Vd)return s.INT;if(r===Yi)return s.UNSIGNED_INT;if(r===pi)return s.FLOAT;if(r===qi)return s.HALF_FLOAT;if(r===_0)return s.ALPHA;if(r===v0)return s.RGB;if(r===Vi)return s.RGBA;if(r===pr)return s.DEPTH_COMPONENT;if(r===lr)return s.DEPTH_STENCIL;if(r===Yd)return s.RED;if(r===qd)return s.RED_INTEGER;if(r===hs)return s.RG;if(r===jd)return s.RG_INTEGER;if(r===$d)return s.RGBA_INTEGER;if(r===fu||r===du||r===hu||r===pu)if(c===kt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===fu)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===du)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===hu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===pu)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===fu)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===du)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===hu)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===pu)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ad||r===od||r===ld||r===ud)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===ad)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===od)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===ld)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ud)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===cd||r===fd||r===dd||r===hd||r===pd||r===_u||r===md)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===cd||r===fd)return c===kt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===dd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(r===hd)return l.COMPRESSED_R11_EAC;if(r===pd)return l.COMPRESSED_SIGNED_R11_EAC;if(r===_u)return l.COMPRESSED_RG11_EAC;if(r===md)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(r===gd||r===_d||r===vd||r===xd||r===yd||r===Sd||r===Md||r===Ed||r===wd||r===Td||r===Ad||r===Rd||r===bd||r===Cd)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===gd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===_d)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Sd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Md)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ed)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===wd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Td)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ad)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Rd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===bd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Cd)return c===kt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pd||r===Ld||r===Dd)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Pd)return c===kt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ld)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Dd)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Nd||r===Id||r===vu||r===Ud)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Nd)return l.COMPRESSED_RED_RGTC1_EXT;if(r===Id)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===vu)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Ud)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ua?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}const hw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pw=`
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

}`;class mw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const r=new U0(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new gr({vertexShader:hw,fragmentShader:pw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Un(new Iu(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gw extends Gr{constructor(e,t){super();const r=this;let o=null,l=1,c=null,d="local-floor",h=1,p=null,v=null,S=null,_=null,M=null,E=null;const C=typeof XRWebGLBinding<"u",x=new mw,y={},b=t.getContextAttributes();let I=null,P=null;const N=[],L=[],g=new Ze;let R=null,G=null;const O=new hi;O.viewport=new qt;const X=new hi;X.viewport=new qt;const F=[O,X],H=new Ey;let ne=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let pe=N[ee];return pe===void 0&&(pe=new bf,N[ee]=pe),pe.getTargetRaySpace()},this.getControllerGrip=function(ee){let pe=N[ee];return pe===void 0&&(pe=new bf,N[ee]=pe),pe.getGripSpace()},this.getHand=function(ee){let pe=N[ee];return pe===void 0&&(pe=new bf,N[ee]=pe),pe.getHandSpace()};function fe(ee){const pe=L.indexOf(ee.inputSource);if(pe===-1)return;const ye=N[pe];ye!==void 0&&(ye.update(ee.inputSource,ee.frame,p||c),ye.dispatchEvent({type:ee.type,data:ee.inputSource}))}function K(){o.removeEventListener("select",fe),o.removeEventListener("selectstart",fe),o.removeEventListener("selectend",fe),o.removeEventListener("squeeze",fe),o.removeEventListener("squeezestart",fe),o.removeEventListener("squeezeend",fe),o.removeEventListener("end",K),o.removeEventListener("inputsourceschange",$);for(let ee=0;ee<N.length;ee++){const pe=L[ee];pe!==null&&(L[ee]=null,N[ee].disconnect(pe))}ne=null,re=null,x.reset();for(const ee in y)delete y[ee];if(e.setRenderTarget(I),M=null,_=null,S=null,o=null,P=null,Re.stop(),r.isPresenting=!1,e.setPixelRatio(R),e.setSize(g.width,g.height,!1),G!==null){const ee=G.camera;ee.fov=G.fov,ee.zoom=G.zoom,ee.updateProjectionMatrix(),G=null}r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&mt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){d=ee,r.isPresenting===!0&&mt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(ee){p=ee},this.getBaseLayer=function(){return _!==null?_:M},this.getBinding=function(){return S===null&&C&&(S=new XRWebGLBinding(o,t)),S},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(ee){if(o=ee,o!==null){if(I=e.getRenderTarget(),o.addEventListener("select",fe),o.addEventListener("selectstart",fe),o.addEventListener("selectend",fe),o.addEventListener("squeeze",fe),o.addEventListener("squeezestart",fe),o.addEventListener("squeezeend",fe),o.addEventListener("end",K),o.addEventListener("inputsourceschange",$),b.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(g),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,De=null,xe=null;b.depth&&(xe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ye=b.stencil?lr:pr,De=b.stencil?ua:Yi);const ke={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:l};S=this.getBinding(),_=S.createProjectionLayer(ke),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),P=new Xi(_.textureWidth,_.textureHeight,{format:Vi,type:si,depthTexture:new ca(_.textureWidth,_.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const ye={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:l};M=new XRWebGLLayer(o,t,ye),o.updateRenderState({baseLayer:M}),e.setPixelRatio(1),e.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new Xi(M.framebufferWidth,M.framebufferHeight,{format:Vi,type:si,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(h),p=null,c=await o.requestReferenceSpace(d),Re.setContext(o),Re.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function $(ee){for(let pe=0;pe<ee.removed.length;pe++){const ye=ee.removed[pe],De=L.indexOf(ye);De>=0&&(L[De]=null,N[De].disconnect(ye))}for(let pe=0;pe<ee.added.length;pe++){const ye=ee.added[pe];let De=L.indexOf(ye);if(De===-1){for(let ke=0;ke<N.length;ke++)if(ke>=L.length){L.push(ye),De=ke;break}else if(L[ke]===null){L[ke]=ye,De=ke;break}if(De===-1)break}const xe=N[De];xe&&xe.connect(ye)}}function Z(ee,pe){pe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(pe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(o===null)return;let pe=ee.near,ye=ee.far;x.texture!==null&&(x.depthNear>0&&(pe=x.depthNear),x.depthFar>0&&(ye=x.depthFar)),H.near=X.near=O.near=pe,H.far=X.far=O.far=ye,(ne!==H.near||re!==H.far)&&(o.updateRenderState({depthNear:H.near,depthFar:H.far}),ne=H.near,re=H.far),H.layers.mask=ee.layers.mask|6,O.layers.mask=H.layers.mask&-5,X.layers.mask=H.layers.mask&-3;const De=ee.parent,xe=H.cameras;Z(H,De);for(let ke=0;ke<xe.length;ke++)Z(xe[ke],De);H.projectionMatrix.copy(O.projectionMatrix),H.projectionMatrixInverse.copy(O.projectionMatrixInverse),G===null&&ee.isPerspectiveCamera&&(G={camera:ee,fov:ee.fov,zoom:ee.zoom}),Q(ee,H,De)};function Q(ee,pe,ye){ye===null?ee.matrix.copy(pe.matrixWorld):(ee.matrix.copy(ye.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(pe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(pe.projectionMatrix),ee.projectionMatrixInverse.copy(pe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=vo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(_===null&&M===null))return h},this.setFoveation=function(ee){h=ee,_!==null&&(_.fixedFoveation=ee),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=ee)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(H)},this.getCameraTexture=function(ee){return y[ee]};let k=null;function te(ee,pe){if(v=pe.getViewerPose(p||c),E=pe,v!==null){const ye=v.views;M!==null&&(e.setRenderTargetFramebuffer(P,M.framebuffer),e.setRenderTarget(P));let De=!1;ye.length!==H.cameras.length&&(H.cameras.length=0,De=!0);for(let Fe=0;Fe<ye.length;Fe++){const et=ye[Fe];let yt=null;if(M!==null)yt=M.getViewport(et);else{const $t=S.getViewSubImage(_,et);yt=$t.viewport,Fe===0&&(e.setRenderTargetTextures(P,$t.colorTexture,$t.depthStencilTexture),e.setRenderTarget(P))}let st=F[Fe];st===void 0&&(st=new hi,st.layers.enable(Fe),st.viewport=new qt,F[Fe]=st),st.matrix.fromArray(et.transform.matrix),st.matrix.decompose(st.position,st.quaternion,st.scale),st.projectionMatrix.fromArray(et.projectionMatrix),st.projectionMatrixInverse.copy(st.projectionMatrix).invert(),st.viewport.set(yt.x,yt.y,yt.width,yt.height),Fe===0&&(H.matrix.copy(st.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),De===!0&&H.cameras.push(st)}const xe=o.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&C){S=r.getBinding();const Fe=S.getDepthInformation(ye[0]);Fe&&Fe.isValid&&Fe.texture&&x.init(Fe,o.renderState)}if(xe&&xe.includes("camera-access")&&C){e.state.unbindTexture(),S=r.getBinding();for(let Fe=0;Fe<ye.length;Fe++){const et=ye[Fe].camera;if(et){let yt=y[et];yt||(yt=new U0,y[et]=yt);const st=S.getCameraImage(et);yt.sourceTexture=st}}}}for(let ye=0;ye<N.length;ye++){const De=L[ye],xe=N[ye];De!==null&&xe!==void 0&&xe.update(De,pe,p||c)}k&&k(ee,pe),pe.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:pe}),E=null}const Re=new z0;Re.setAnimationLoop(te),this.setAnimationLoop=function(ee){k=ee},this.dispose=function(){}}}const _w=new Bt,Z0=new _t;Z0.set(-1,0,0,0,1,0,0,0,1);function vw(s,e){function t(x,y){x.matrixAutoUpdate===!0&&x.updateMatrix(),y.value.copy(x.matrix)}function r(x,y){y.color.getRGB(x.fogColor.value,F0(s)),y.isFog?(x.fogNear.value=y.near,x.fogFar.value=y.far):y.isFogExp2&&(x.fogDensity.value=y.density)}function o(x,y,b,I,P){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(x,y):y.isMeshLambertMaterial?(l(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(x,y),S(x,y)):y.isMeshPhongMaterial?(l(x,y),v(x,y),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(x,y),_(x,y),y.isMeshPhysicalMaterial&&M(x,y,P)):y.isMeshMatcapMaterial?(l(x,y),E(x,y)):y.isMeshDepthMaterial?l(x,y):y.isMeshDistanceMaterial?(l(x,y),C(x,y)):y.isMeshNormalMaterial?l(x,y):y.isLineBasicMaterial?(c(x,y),y.isLineDashedMaterial&&d(x,y)):y.isPointsMaterial?h(x,y,b,I):y.isSpriteMaterial?p(x,y):y.isShadowMaterial?(x.color.value.copy(y.color),x.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(x,y){x.opacity.value=y.opacity,y.color&&x.diffuse.value.copy(y.color),y.emissive&&x.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.bumpMap&&(x.bumpMap.value=y.bumpMap,t(y.bumpMap,x.bumpMapTransform),x.bumpScale.value=y.bumpScale,y.side===Zn&&(x.bumpScale.value*=-1)),y.normalMap&&(x.normalMap.value=y.normalMap,t(y.normalMap,x.normalMapTransform),x.normalScale.value.copy(y.normalScale),y.side===Zn&&x.normalScale.value.negate()),y.displacementMap&&(x.displacementMap.value=y.displacementMap,t(y.displacementMap,x.displacementMapTransform),x.displacementScale.value=y.displacementScale,x.displacementBias.value=y.displacementBias),y.emissiveMap&&(x.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,x.emissiveMapTransform)),y.specularMap&&(x.specularMap.value=y.specularMap,t(y.specularMap,x.specularMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest);const b=e.get(y),I=b.envMap,P=b.envMapRotation;I&&(x.envMap.value=I,x.envMapRotation.value.setFromMatrix4(_w.makeRotationFromEuler(P)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&x.envMapRotation.value.premultiply(Z0),x.reflectivity.value=y.reflectivity,x.ior.value=y.ior,x.refractionRatio.value=y.refractionRatio),y.lightMap&&(x.lightMap.value=y.lightMap,x.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,x.lightMapTransform)),y.aoMap&&(x.aoMap.value=y.aoMap,x.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,x.aoMapTransform))}function c(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform))}function d(x,y){x.dashSize.value=y.dashSize,x.totalSize.value=y.dashSize+y.gapSize,x.scale.value=y.scale}function h(x,y,b,I){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.size.value=y.size*b,x.scale.value=I*.5,y.map&&(x.map.value=y.map,t(y.map,x.uvTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function p(x,y){x.diffuse.value.copy(y.color),x.opacity.value=y.opacity,x.rotation.value=y.rotation,y.map&&(x.map.value=y.map,t(y.map,x.mapTransform)),y.alphaMap&&(x.alphaMap.value=y.alphaMap,t(y.alphaMap,x.alphaMapTransform)),y.alphaTest>0&&(x.alphaTest.value=y.alphaTest)}function v(x,y){x.specular.value.copy(y.specular),x.shininess.value=Math.max(y.shininess,1e-4)}function S(x,y){y.gradientMap&&(x.gradientMap.value=y.gradientMap)}function _(x,y){x.metalness.value=y.metalness,y.metalnessMap&&(x.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,x.metalnessMapTransform)),x.roughness.value=y.roughness,y.roughnessMap&&(x.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,x.roughnessMapTransform)),y.envMap&&(x.envMapIntensity.value=y.envMapIntensity)}function M(x,y,b){x.ior.value=y.ior,y.diffuseRoughness>0&&(x.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(x.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,x.diffuseRoughnessMapTransform))),y.sheen>0&&(x.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),x.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(x.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,x.sheenColorMapTransform)),y.sheenRoughnessMap&&(x.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,x.sheenRoughnessMapTransform))),y.clearcoat>0&&(x.clearcoat.value=y.clearcoat,x.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(x.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,x.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(x.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Zn&&x.clearcoatNormalScale.value.negate())),y.dispersion>0&&(x.dispersion.value=y.dispersion),y.retroreflectivity>0&&(x.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(x.iridescence.value=y.iridescence,x.iridescenceIOR.value=y.iridescenceIOR,x.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,x.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(x.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,x.iridescenceMapTransform)),y.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),y.transmission>0&&(x.transmission.value=y.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),y.transmissionMap&&(x.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,x.transmissionMapTransform)),x.thickness.value=y.thickness,y.thicknessMap&&(x.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=y.attenuationDistance,x.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(x.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(x.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=y.specularIntensity,x.specularColor.value.copy(y.specularColor),y.specularColorMap&&(x.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,x.specularColorMapTransform)),y.specularIntensityMap&&(x.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,x.specularIntensityMapTransform))}function E(x,y){y.matcap&&(x.matcap.value=y.matcap)}function C(x,y){const b=e.get(y).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:o}}function xw(s,e,t,r){let o={},l={};function c(b,I){const P=I.program;r.uniformBlockBinding(b,P,o[b.id])}function d(b,I){let P=o[b.id];P===void 0&&(E(b),P=h(b),o[b.id]=P,b.addEventListener("dispose",x));const N=I.program;r.updateUBOMapping(b,N);const L=e.render.frame;l[b.id]!==L&&(p(b),l[b.id]=L)}function h(b){const I=s.createBuffer(),P=b.__size,N=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,P,N),s.bindBuffer(s.UNIFORM_BUFFER,null),I}function p(b){const I=o[b.id],P=b.uniforms,N=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,I);for(let L=0,g=P.length;L<g;L++){const R=P[L];if(Array.isArray(R))for(let G=0,O=R.length;G<O;G++)v(R[G],L,G,N);else v(R,L,0,N)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function v(b,I,P,N){if(_(b,I,P,N)===!0){const L=b.__offset,g=b.value;if(Array.isArray(g)){let R=0;for(let G=0;G<g.length;G++){const O=g[G],X=C(O,!0);S(O,b.__data,R),R+=X.storage/Float32Array.BYTES_PER_ELEMENT}}else S(g,b.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,L,b.__data)}}function S(b,I,P){typeof b=="number"||typeof b=="boolean"?I[P]=b:b.isMatrix3?(I[P]=b.elements[0],I[P+1]=b.elements[1],I[P+2]=b.elements[2],I[P+3]=0,I[P+4]=b.elements[3],I[P+5]=b.elements[4],I[P+6]=b.elements[5],I[P+7]=0,I[P+8]=b.elements[6],I[P+9]=b.elements[7],I[P+10]=b.elements[8],I[P+11]=0):ArrayBuffer.isView(b)?I.set(b.subarray(0,I.length-P),P):b.toArray(I,P)}function _(b,I,P,N){const L=b.value,g=I+"_"+P;if(Array.isArray(L)){N[g]===void 0&&(N[g]=[]);const R=N[g];let G=!1;for(let O=0;O<L.length;O++)M(L[O],R,O)===!0&&(G=!0);return G}return M(L,N,g)}function M(b,I,P){if(I[P]===void 0)return typeof b=="number"||typeof b=="boolean"?I[P]=b:ArrayBuffer.isView(b)?I[P]=b.slice():I[P]=b.clone(),!0;{const N=I[P];if(typeof b=="number"||typeof b=="boolean"){if(N!==b)return I[P]=b,!0}else{if(ArrayBuffer.isView(b))return!0;if(N.equals(b)===!1)return N.copy(b),!0}}return!1}function E(b){const I=b.uniforms;let P=0;const N=16;for(let g=0,R=I.length;g<R;g++){const G=Array.isArray(I[g])?I[g]:[I[g]];for(let O=0,X=G.length;O<X;O++){const F=G[O],H=Array.isArray(F.value)?F.value:[F.value],ne=Array.isArray(I[g])||Array.isArray(F.value);let re=P;for(let K=0,$=H.length;K<$;K++){const Z=H[K],Q=C(Z,ne),k=P%N,te=k%Q.boundary,Re=k+te;P+=te,Re!==0&&N-Re<Q.storage&&(P+=N-Re),K===0&&(re=P),P+=Q.storage}const fe=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new fe((P-re)/Float32Array.BYTES_PER_ELEMENT),F.__offset=re}}const L=P%N;return L>0&&(P+=N-L),b.__size=P,b.__cache={},this}function C(b,I){const P={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(P.boundary=4,P.storage=4):b.isVector2?(P.boundary=8,P.storage=8):b.isVector3||b.isColor?(P.boundary=16,P.storage=12):b.isVector4?(P.boundary=16,P.storage=16):b.isMatrix3?(P.boundary=16,P.storage=48):b.isMatrix4?(P.boundary=16,P.storage=64):b.isTexture?mt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(b)?(P.boundary=16,P.storage=b.byteLength):mt("WebGLRenderer: Unsupported uniform value type.",b),I===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function x(b){const I=b.target;I.removeEventListener("dispose",x),s.deleteBuffer(o[I.id]),delete o[I.id],delete l[I.id]}function y(){for(const b in o)s.deleteBuffer(o[b]);o={},l={}}return{bind:c,update:d,dispose:y}}const yw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let zi=null;function Sw(){return zi===null&&(zi=new eh(yw,16,16,hs,qi),zi.name="DFG_LUT",zi.minFilter=Gn,zi.magFilter=Gn,zi.wrapS=cr,zi.wrapT=cr,zi.generateMipmaps=!1,zi.needsUpdate=!0),zi}class Mw{constructor(e={}){const{canvas:t=yx(),context:r=null,depth:o=!0,stencil:l=!1,alpha:c=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:_=!1,outputBufferType:M=si}=e;this.isWebGLRenderer=!0;let E;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=r.getContextAttributes().alpha}else E=c;const C=M,x=new Set([$d,jd,qd]),y=new Set([si,Yi,go,ua,Wd,Xd]),b=new Uint32Array(4),I=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]};let N=null,L=null;const g=[],R=[];let G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let X=!1,F=null,H=null,ne=null,re=null;this._outputColorSpace=ri;let fe=0,K=0,$=null,Z=-1,Q=null;const k=new qt,te=new qt;let Re=null;const ee=new vt(0);let pe=0,ye=t.width,De=t.height,xe=1,ke=null,lt=null;const Fe=new qt(0,0,ye,De),et=new qt(0,0,ye,De);let yt=!1;const st=new yo,$t=new th;let It=!1,un=!1;const Ut=new Bt,Mn=new j,Ft=new qt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vn=!1;function He(){return $===null?xe:1}let z=r;function ht(A,V){return t.getContext(A,V)}let rt,ct,_e,xt,Ye,Ve,D,w,J,ve,me,be,Ne,de,he,Pe,Se,U,oe,ge,Me,Ce,Oe;try{const A={alpha:!0,depth:o,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:v,failIfMajorPerformanceCaveat:S};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Hd}`),t.addEventListener("webglcontextlost",ot,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Be,!1),z===null){const V="webgl2";if(z=ht(V,A),z===null)throw ht(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}at()}catch(A){throw t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),Lt("WebGLRenderer: "+A.message),A}function at(){rt=new TE(z),rt.init(),Me=new dw(z,rt),ct=new pE(z,rt,e,Me),_e=new cw(z,rt),ct.reversedDepthBuffer&&_&&_e.buffers.depth.setReversed(!0),H=z.createFramebuffer(),ne=z.createFramebuffer(),re=z.createFramebuffer(),xt=new bE(z),Ye=new K1,Ve=new fw(z,rt,_e,Ye,ct,Me,xt),D=new wE(O),w=new Ay(z),Ce=new dE(z,w),J=new AE(z,w,xt,Ce),ve=new PE(z,J,w,Ce,xt),U=new CE(z,ct,Ve),he=new mE(Ye),me=new $1(O,D,rt,ct,Ce,he),be=new vw(O,Ye),Ne=new J1,de=new rw(rt),Se=new fE(O,D,_e,ve,E,h),Pe=new uw(O,ve,ct),Oe=new xw(z,xt,ct,_e),oe=new hE(z,rt,xt),ge=new RE(z,rt,xt),xt.programs=me.programs,O.capabilities=ct,O.extensions=rt,O.properties=Ye,O.renderLists=Ne,O.shadowMap=Pe,O.state=_e,O.info=xt}C!==si&&(G=new DE(C,t.width,t.height,d,o,l));const Ee=new gw(O,z);this.xr=Ee,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const A=rt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=rt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A===void 0||A===xe||(xe=A,this.setSize(ye,De,!1))},this.getSize=function(A){return A.set(ye,De)},this.setSize=function(A,V,le=!0){if(Ee.isPresenting){mt("WebGLRenderer: Can't change size while VR device is presenting.");return}ye=A,De=V,t.width=Math.floor(A*xe),t.height=Math.floor(V*xe),le===!0&&(t.style.width=A+"px",t.style.height=V+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.getDrawingBufferSize=function(A){return A.set(ye*xe,De*xe).floor()},this.setDrawingBufferSize=function(A,V,le){ye=A,De=V,xe=le,t.width=Math.floor(A*le),t.height=Math.floor(V*le),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,A,V)},this.setEffects=function(A){if(C===si){Lt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let V=0;V<A.length;V++)if(A[V].isOutputPass===!0){mt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(k)},this.getViewport=function(A){return A.copy(Fe)},this.setViewport=function(A,V,le,se){A.isVector4?Fe.set(A.x,A.y,A.z,A.w):Fe.set(A,V,le,se),_e.viewport(k.copy(Fe).multiplyScalar(He()).round())},this.getScissor=function(A){return A.copy(et)},this.setScissor=function(A,V,le,se){A.isVector4?et.set(A.x,A.y,A.z,A.w):et.set(A,V,le,se),_e.scissor(te.copy(et).multiplyScalar(He()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(A){_e.setScissorTest(yt=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){lt=A},this.getClearColor=function(A){return A.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(A=!0,V=!0,le=!0){let se=0;if(A){let ie=!1;if($!==null){const Ie=$.texture.format;ie=x.has(Ie)}if(ie){const Ie=$.texture.type,je=y.has(Ie),Ue=Se.getClearColor(),ze=Se.getClearAlpha(),it=Ue.r,ut=Ue.g,St=Ue.b;je?(b[0]=it,b[1]=ut,b[2]=St,b[3]=ze,z.clearBufferuiv(z.COLOR,0,b)):(I[0]=it,I[1]=ut,I[2]=St,I[3]=ze,z.clearBufferiv(z.COLOR,0,I))}else se|=z.COLOR_BUFFER_BIT}V&&(se|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(se|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&z.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),F=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ot,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Be,!1),G!==null&&G.dispose(),Se.dispose(),Ne.dispose(),de.dispose(),Ve.dispose(),Ye.dispose(),D.dispose(),ve.dispose(),J.dispose(),Ce.dispose(),Oe.dispose(),me.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Mo),Ee.removeEventListener("sessionend",Pi),Li.stop()};function ot(A){A.preventDefault(),Mu("WebGLRenderer: Context Lost."),X=!0}function Xe(){Mu("WebGLRenderer: Context Restored."),X=!1;const A=xt.autoReset,V=Pe.enabled,le=Pe.autoUpdate,se=Pe.needsUpdate,ie=Pe.type;at(),xt.autoReset=A,Pe.enabled=V,Pe.autoUpdate=le,Pe.needsUpdate=se,Pe.type=ie}function Be(A){Lt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function gt(A){const V=A.target;V.removeEventListener("dispose",gt),Wt(V)}function Wt(A){Rn(A),Ye.remove(A)}function Rn(A){const V=Ye.get(A).programs;V!==void 0&&(V.forEach(function(le){me.releaseProgram(le)}),(A.isShaderMaterial||A.isNodeMaterial)&&me.releaseShaderCache(A))}this.renderBufferDirect=function(A,V,le,se,ie,Ie){V===null&&(V=Vt);const je=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ue=xa(A,V,le,se,ie);_e.setMaterial(se,je);let ze=le.index,it=1;if(se.wireframe===!0){if(ze=J.getWireframeAttribute(le),ze===void 0)return;it=2}const ut=le.drawRange,St=le.attributes.position;let Je=ut.start*it,Mt=(ut.start+ut.count)*it;Ie!==null&&(Je=Math.max(Je,Ie.start*it),Mt=Math.min(Mt,(Ie.start+Ie.count)*it)),ze!==null?(Je=Math.max(Je,0),Mt=Math.min(Mt,ze.count)):St!=null&&(Je=Math.max(Je,0),Mt=Math.min(Mt,St.count));const Ht=Mt-Je;if(Ht<0||Ht===1/0)return;Ce.setup(ie,se,Ue,le,ze);let Ot,Dt=oe;if(ze!==null&&(Ot=w.get(ze),Dt=ge,Dt.setIndex(Ot)),ie.isMesh)se.wireframe===!0?(_e.setLineWidth(se.wireframeLinewidth*He()),Dt.setMode(z.LINES)):Dt.setMode(z.TRIANGLES);else if(ie.isLine){let tn=se.linewidth;tn===void 0&&(tn=1),_e.setLineWidth(tn*He()),ie.isLineSegments?Dt.setMode(z.LINES):ie.isLineLoop?Dt.setMode(z.LINE_LOOP):Dt.setMode(z.LINE_STRIP)}else ie.isPoints?Dt.setMode(z.POINTS):ie.isSprite&&Dt.setMode(z.TRIANGLES);if(ie.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))Dt.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const tn=ie._multiDrawStarts,$e=ie._multiDrawCounts,cn=ie._multiDrawCount,tt=ze?w.get(ze).bytesPerElement:1,Di=Ye.get(se).currentProgram.getUniforms();for(let fn=0;fn<cn;fn++)Di.setValue(z,"_gl_DrawID",fn),Dt.render(tn[fn]/tt,$e[fn])}else if(ie.isInstancedMesh)Dt.renderInstances(Je,Ht,ie.count);else if(le.isInstancedBufferGeometry){const tn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,$e=Math.min(le.instanceCount,tn);Dt.renderInstances(Je,Ht,$e)}else Dt.render(Je,Ht)};function gs(A,V,le,se){F!==null&&A.isNodeMaterial&&F.setObject(se,A),It===!0&&he.setState(A,le,!1),A.transparent===!0&&A.side===Ri&&A.forceSinglePass===!1?(A.side=Zn,A.needsUpdate=!0,Yr(A,V,se),A.side=cs,A.needsUpdate=!0,Yr(A,V,se),A.side=Ri):Yr(A,V,se)}this.compile=function(A,V,le=null){le===null&&(le=A),F!==null&&F.renderStart(A,V,le),L=de.get(le),L.init(V),R.push(L),le.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(L.pushLight(ie),ie.castShadow&&L.pushShadow(ie))}),A!==le&&A.traverseVisible(function(ie){ie.isLight&&ie.layers.test(V.layers)&&(L.pushLight(ie),ie.castShadow&&L.pushShadow(ie))}),L.setupLights(),F!==null&&F.updateLights(L.state.lightsArray),un=this.localClippingEnabled,It=he.init(this.clippingPlanes,un),It===!0&&he.setGlobalState(this.clippingPlanes,V),F!==null&&Pe.render(L.state.shadowsArray,le,V);const se=new Set;return A.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Ie=ie.material;if(Ie)if(Array.isArray(Ie))for(let je=0;je<Ie.length;je++){const Ue=Ie[je];gs(Ue,le,V,ie),se.add(Ue)}else gs(Ie,le,V,ie),se.add(Ie)}),L=R.pop(),F!==null&&F.renderEnd(),se},this.compileAsync=function(A,V,le=null){const se=this.compile(A,V,le);return new Promise(ie=>{function Ie(){if(se.forEach(function(je){const ze=Ye.get(je).currentProgram;(ze===void 0||ze.isReady())&&se.delete(je)}),se.size===0){ie(A);return}setTimeout(Ie,10)}rt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let ma=null;function Ou(A){ma&&ma(A)}function Mo(){Li.stop()}function Pi(){Li.start()}const Li=new z0;Li.setAnimationLoop(Ou),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(A){ma=A,Ee.setAnimationLoop(A),A===null?Li.stop():Li.start()},Ee.addEventListener("sessionstart",Mo),Ee.addEventListener("sessionend",Pi),this.render=function(A,V){if(V!==void 0&&V.isCamera!==!0){Lt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(X===!0)return;F!==null&&F.renderStart(A,V);const le=Ee.enabled===!0&&Ee.isPresenting===!0,se=G!==null&&($===null||le)&&G.begin(O,$);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(V),V=Ee.getCamera()),A.isScene===!0&&A.onBeforeRender(O,A,V,$),L=de.get(A,R.length),L.init(V),L.state.textureUnits=Ve.getTextureUnits(),R.push(L),Ut.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?$t.setFromArrayCamera(V):st.setFromProjectionMatrix(Ut,bi,V.reversedDepth),un=this.localClippingEnabled,It=he.init(this.clippingPlanes,un),N=Ne.get(A,g.length),N.init(),g.push(N),this.info.render.frame++,Ee.enabled===!0&&Ee.isPresenting===!0){const je=O.xr.getDepthSensingMesh();je!==null&&_s(je,V,-1/0,O.sortObjects)}_s(A,V,0,O.sortObjects),N.finish(),F!==null&&F.updateLights(L.state.lightsArray),O.sortObjects===!0&&N.sort(ke,lt),vn=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,vn&&Se.addToRenderList(N,A),this.info.autoReset===!0&&this.info.reset(),It===!0&&he.beginShadows();const ie=L.state.shadowsArray;if(Pe.render(ie,A,V),It===!0&&he.endShadows(),(se&&G.hasRenderPass())===!1){const je=N.opaque,Ue=N.transmissive;if(L.setupLights(),V.isArrayCamera){const ze=V.cameras;if(Ue.length>0)for(let it=0,ut=ze.length;it<ut;it++){const St=ze[it];ga(je,Ue,A,St)}vn&&Se.render(A);for(let it=0,ut=ze.length;it<ut;it++){const St=ze[it];Eo(N,A,St,St.viewport)}}else Ue.length>0&&ga(je,Ue,A,V),vn&&Se.render(A),Eo(N,A,V)}$!==null&&K===0&&(Ve.updateMultisampleRenderTarget($),Ve.updateRenderTargetMipmap($)),se&&G.end(O),A.isScene===!0&&A.onAfterRender(O,A,V),Ce.resetDefaultState(),Z=-1,Q=null,R.pop(),R.length>0?(L=R[R.length-1],Ve.setTextureUnits(L.state.textureUnits),It===!0&&he.setGlobalState(O.clippingPlanes,L.state.camera)):L=null,g.pop(),g.length>0?N=g[g.length-1]:N=null,F!==null&&F.renderEnd()};function _s(A,V,le,se){if(A.visible===!1)return;if(A.layers.test(V.layers)){if(A.isGroup)le=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(V);else if(A.isLight)L.pushLight(A),A.castShadow&&L.pushShadow(A);else if(A.isSprite){const je=V.isArrayCamera?$t:st;if(!A.frustumCulled||A.intersectsFrustum(je)){se&&Ft.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ut);const Ue=ve.update(A),ze=A.material;ze.visible&&N.push(A,Ue,ze,le,Ft.z,null,V)}}else if(A.isMesh||A.isLine||A.isPoints){const je=V.isArrayCamera?$t:st;if(!A.frustumCulled||A.intersectsFrustum(je)){const Ue=ve.update(A),ze=A.material;if(se&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ft.copy(A.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),Ft.copy(Ue.boundingSphere.center)),Ft.applyMatrix4(A.matrixWorld).applyMatrix4(Ut)),Array.isArray(ze)){const it=Ue.groups;for(let ut=0,St=it.length;ut<St;ut++){const Je=it[ut],Mt=ze[Je.materialIndex];Mt&&Mt.visible&&N.push(A,Ue,Mt,le,Ft.z,Je,V)}}else ze.visible&&N.push(A,Ue,ze,le,Ft.z,null,V)}}}const Ie=A.children;for(let je=0,Ue=Ie.length;je<Ue;je++)_s(Ie[je],V,le,se)}function Eo(A,V,le,se){const{opaque:ie,transmissive:Ie,transparent:je}=A;L.setupLightsView(le),It===!0&&he.setGlobalState(O.clippingPlanes,le),se&&_e.viewport(k.copy(se)),ie.length>0&&Xr(ie,V,le),Ie.length>0&&Xr(Ie,V,le),je.length>0&&Xr(je,V,le),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ga(A,V,le,se){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[se.id]===void 0){const Je=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[se.id]=new Xi(1,1,{generateMipmaps:!0,type:Je?qi:si,minFilter:ds,samples:Math.max(4,ct.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}const Ie=L.state.transmissionRenderTarget[se.id],je=se.viewport||k;Ie.setSize(je.z*O.transmissionResolutionScale,je.w*O.transmissionResolutionScale);const Ue=O.getRenderTarget(),ze=O.getActiveCubeFace(),it=O.getActiveMipmapLevel();O.setRenderTarget(Ie),O.getClearColor(ee),pe=O.getClearAlpha(),pe<1&&O.setClearColor(16777215,.5),O.clear(),vn&&Se.render(le);const ut=O.toneMapping;O.toneMapping=fr;const St=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),L.setupLightsView(se),It===!0&&he.setGlobalState(O.clippingPlanes,se),Xr(A,le,se),Ve.updateMultisampleRenderTarget(Ie),Ve.updateRenderTargetMipmap(Ie),rt.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Mt=0,Ht=V.length;Mt<Ht;Mt++){const Ot=V[Mt],{object:Dt,geometry:tn,material:$e,group:cn}=Ot;if($e.side===Ri&&Dt.layers.test(se.layers)){const tt=$e.side;$e.side=Zn,$e.needsUpdate=!0,_a(Dt,le,se,tn,$e,cn),$e.side=tt,$e.needsUpdate=!0,Je=!0}}Je===!0&&(Ve.updateMultisampleRenderTarget(Ie),Ve.updateRenderTargetMipmap(Ie))}O.setRenderTarget(Ue,ze,it),O.setClearColor(ee,pe),St!==void 0&&(se.viewport=St),O.toneMapping=ut}function Xr(A,V,le){const se=V.isScene===!0?V.overrideMaterial:null;for(let ie=0,Ie=A.length;ie<Ie;ie++){const je=A[ie],{object:Ue,geometry:ze,group:it}=je;let ut=je.material;ut.allowOverride===!0&&se!==null&&(ut=se),Ue.layers.test(le.layers)&&_a(Ue,V,le,ze,ut,it)}}function _a(A,V,le,se,ie,Ie){F!==null&&ie.isNodeMaterial&&F.setObject(A,ie),A.onBeforeRender(O,V,le,se,ie,Ie),A.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ie.onBeforeRender(O,V,le,se,A,Ie),ie.transparent===!0&&ie.side===Ri&&ie.forceSinglePass===!1?(ie.side=Zn,ie.needsUpdate=!0,O.renderBufferDirect(le,V,se,ie,A,Ie),ie.side=cs,ie.needsUpdate=!0,O.renderBufferDirect(le,V,se,ie,A,Ie),ie.side=Ri):O.renderBufferDirect(le,V,se,ie,A,Ie),A.onAfterRender(O,V,le,se,ie,Ie)}function va(A){let V=0;for(const le of A)le.texture!==null&&V++;return V}function Yr(A,V,le){V.isScene!==!0&&(V=Vt);const se=Ye.get(A),ie=L.state.lights,Ie=L.state.shadowsArray,je=ie.state.version,Ue=me.getParameters(A,ie.state,Ie,V,le,L.state.lightProbeGridArray),ze=me.getProgramCacheKey(Ue);let it=se.programs;se.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?V.environment:null,se.fog=V.fog;const ut=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;se.envMap=D.get(A.envMap||se.environment,ut),se.envMapRotation=se.environment!==null&&A.envMap===null?V.environmentRotation:A.envMapRotation,it===void 0&&(A.addEventListener("dispose",gt),it=new Map,se.programs=it,se.programVariants=new Map);let St=it.get(ze);if(St!==void 0){if(se.currentProgram===St&&se.lightsStateVersion===je)return wo(A,Ue),St}else Ue.uniforms=me.getUniforms(A),F!==null&&A.isNodeMaterial&&F.build(A,le,Ue),A.onBeforeCompile(Ue,O),St=me.acquireProgram(Ue,ze),it.set(ze,St),se.uniforms=Ue.uniforms;const Je=se.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Je.clippingPlanes=he.uniform),wo(A,Ue),se.needsLights=vs(A),se.lightsStateVersion=je,se.needsLights&&(Je.ambientLightColor.value=ie.state.ambient,Je.sunLights.value=ie.state.sun,Je.sunLightShadows.value=ie.state.sunShadow,Je.directionalLights.value=ie.state.directional,Je.directionalLightShadows.value=ie.state.directionalShadow,Je.spotLights.value=ie.state.spot,Je.spotLightShadows.value=ie.state.spotShadow,Je.rectAreaLights.value=ie.state.rectArea,Je.ltc_1.value=ie.state.rectAreaLTC1,Je.ltc_2.value=ie.state.rectAreaLTC2,Je.pointLights.value=ie.state.point,Je.pointLightShadows.value=ie.state.pointShadow,Je.hemisphereLights.value=ie.state.hemi,Je.sunShadowMatrix.value=ie.state.sunShadowMatrix,Je.sunShadowCascade.value=ie.state.sunShadowCascade,Je.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Je.spotLightMatrix.value=ie.state.spotLightMatrix,Je.spotLightMap.value=ie.state.spotLightMap,Je.pointShadowMatrix.value=ie.state.pointShadowMatrix),se.numLightProbeGrids=va(L.state.lightProbeGridArray),se.currentProgram=St,se.uniformsList=null,St}function ku(A,V,le,se,ie){const Ie=Ye.get(A),je=Ie.currentProgram.id+","+se+","+ie;let Ue=Ie.programVariants.get(je);return Ue===void 0?(Ue=Yr(A,V,le),Ie.programVariants.set(je,Ue)):(Ie.currentProgram=Ue,Ie.uniformsList=null,Ie.outputColorSpace=se,Ie.toneMapping=ie),Ue}function Kt(A){if(A.uniformsList===null){const V=A.currentProgram.getUniforms();A.uniformsList=gu.seqWithValue(V.seq,A.uniforms)}return A.uniformsList}function wo(A,V){const le=Ye.get(A);le.outputColorSpace=V.outputColorSpace,le.batching=V.batching,le.batchingColor=V.batchingColor,le.instancing=V.instancing,le.instancingColor=V.instancingColor,le.instancingMorph=V.instancingMorph,le.skinning=V.skinning,le.morphTargets=V.morphTargets,le.morphNormals=V.morphNormals,le.morphColors=V.morphColors,le.morphTargetsCount=V.morphTargetsCount,le.numClippingPlanes=V.numClippingPlanes,le.numIntersection=V.numClipIntersection,le.vertexAlphas=V.vertexAlphas,le.vertexTangents=V.vertexTangents,le.toneMapping=V.toneMapping}function xa(A,V,le,se,ie){V.isScene!==!0&&(V=Vt),Ve.resetTextureUnits();const Ie=V.fog,je=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?V.environment:null,Ue=$===null?O.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Rt.workingColorSpace,ze=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,it=D.get(se.envMap||je,ze),ut=se.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,St=!!le.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Je=!!le.morphAttributes.position,Mt=!!le.morphAttributes.normal,Ht=!!le.morphAttributes.color;let Ot=fr;se.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Ot=O.toneMapping);const Dt=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,tn=Dt!==void 0?Dt.length:0,$e=Ye.get(se),cn=L.state.lights;if(It===!0&&(un===!0||A!==Q)){const bt=A===Q&&se.id===Z;he.setState(se,A,bt)}let tt=!1,Di=!1;se.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==cn.state.version||ie.isBatchedMesh&&$e.batching===!1||!ie.isBatchedMesh&&$e.batching===!0||ie.isBatchedMesh&&$e.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&$e.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&$e.instancing===!1||!ie.isInstancedMesh&&$e.instancing===!0||ie.isSkinnedMesh&&$e.skinning===!1||!ie.isSkinnedMesh&&$e.skinning===!0||ie.isInstancedMesh&&$e.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&$e.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&$e.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&$e.instancingMorph===!1&&ie.morphTexture!==null||$e.envMap!==it||se.fog===!0&&$e.fog!==Ie||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==he.numPlanes||$e.numIntersection!==he.numIntersection)||$e.vertexAlphas!==ut||$e.vertexTangents!==St||$e.morphTargets!==Je||$e.morphNormals!==Mt||$e.morphColors!==Ht||$e.morphTargetsCount!==tn||$e.numLightProbeGrids!==va(L.state.lightProbeGridArray)?tt=!0:($e.outputColorSpace!==Ue||$e.toneMapping!==Ot)&&(Di=!0):(tt=!0,$e.__version=se.version);let fn=$e.currentProgram;(tt===!0||Di===!0)&&(fn=Di===!0?ku(se,V,ie,Ue,Ot):Yr(se,V,ie),F&&se.isNodeMaterial&&F.onUpdateProgram(se,fn,$e));let _r=!1,gi=!1,Ni=!1;const At=fn.getUniforms(),nn=$e.uniforms;if(_e.useProgram(fn.program)&&(_r=!0,gi=!0,Ni=!0),se.id!==Z&&(Z=se.id,gi=!0),_r||Q!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),At.setValue(z,"projectionMatrix",A.projectionMatrix),At.setValue(z,"viewMatrix",A.matrixWorldInverse);const zt=At.map.cameraPosition;zt!==void 0&&zt.setValue(z,Mn.setFromMatrixPosition(A.matrixWorld)),ct.logarithmicDepthBuffer&&At.setValue(z,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&At.setValue(z,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,gi=!0,Ni=!0)}if($e.needsLights&&(cn.state.sunShadowMap.length>0&&At.setValue(z,"sunShadowMap",cn.state.sunShadowMap,Ve),cn.state.directionalShadowMap.length>0&&At.setValue(z,"directionalShadowMap",cn.state.directionalShadowMap,Ve),cn.state.spotShadowMap.length>0&&At.setValue(z,"spotShadowMap",cn.state.spotShadowMap,Ve),cn.state.pointShadowMap.length>0&&At.setValue(z,"pointShadowMap",cn.state.pointShadowMap,Ve)),ie.isSkinnedMesh){At.setOptional(z,ie,"bindMatrix"),At.setOptional(z,ie,"bindMatrixInverse");const bt=ie.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),At.setValue(z,"boneTexture",bt.boneTexture,Ve))}ie.isBatchedMesh&&(At.setOptional(z,ie,"batchingTexture"),At.setValue(z,"batchingTexture",ie._matricesTexture,Ve),At.setOptional(z,ie,"batchingIdTexture"),At.setValue(z,"batchingIdTexture",ie._indirectTexture,Ve),At.setOptional(z,ie,"batchingColorTexture"),ie._colorsTexture!==null&&At.setValue(z,"batchingColorTexture",ie._colorsTexture,Ve));const bn=le.morphAttributes;if((bn.position!==void 0||bn.normal!==void 0||bn.color!==void 0)&&U.update(ie,le,fn),(gi||$e.receiveShadow!==ie.receiveShadow)&&($e.receiveShadow=ie.receiveShadow,At.setValue(z,"receiveShadow",ie.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&V.environment!==null&&(nn.envMapIntensity.value=V.environmentIntensity),nn.dfgLUT!==void 0&&(nn.dfgLUT.value=Sw()),gi){if(At.setValue(z,"toneMappingExposure",O.toneMappingExposure),$e.needsLights&&To(nn,Ni),Ie&&se.fog===!0&&be.refreshFogUniforms(nn,Ie),be.refreshMaterialUniforms(nn,se,xe,De,L.state.transmissionRenderTarget[A.id]),$e.needsLights&&$e.numLightProbeGrids>0){const bt=P;let zt=0;for(const dn of L.state.lightProbeGridArray)dn.texture!==null&&(bt.textures[zt]=dn.texture,bt.min[zt]=dn.boundingBox.min,bt.max[zt]=dn.boundingBox.max,bt.resolution[zt]=dn.resolution,bt.intensity[zt]=dn.intensity,zt++);for(const dn in bt)bt[dn].length=zt;nn.probesSH.value=bt.textures,nn.probesMin.value=bt.min,nn.probesMax.value=bt.max,nn.probesResolution.value=bt.resolution,nn.probesIntensity.value=bt.intensity}gu.upload(z,Kt($e),nn,Ve)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(gu.upload(z,Kt($e),nn,Ve),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&At.setValue(z,"center",ie.center),At.setValue(z,"modelViewMatrix",ie.modelViewMatrix),At.setValue(z,"normalMatrix",ie.normalMatrix),At.setValue(z,"modelMatrix",ie.matrixWorld),se.uniformsGroups!==void 0){const bt=se.uniformsGroups;for(let zt=0,dn=bt.length;zt<dn;zt++){const vr=bt[zt];Oe.update(vr,fn),Oe.bind(vr,fn)}}return fn}function To(A,V){A.ambientLightColor.needsUpdate=V,A.sunLights.needsUpdate=V,A.sunLightShadows.needsUpdate=V,A.directionalLights.needsUpdate=V,A.directionalLightShadows.needsUpdate=V,A.pointLights.needsUpdate=V,A.pointLightShadows.needsUpdate=V,A.spotLights.needsUpdate=V,A.spotLightShadows.needsUpdate=V,A.rectAreaLights.needsUpdate=V,A.hemisphereLights.needsUpdate=V}function vs(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return fe},this.getActiveMipmapLevel=function(){return K},this.getRenderTarget=function(){return $},this.setRenderTargetTextures=function(A,V,le){const se=Ye.get(A);se.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Ye.get(A.texture).__webglTexture=V,Ye.get(A.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:le,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,V){const le=Ye.get(A);le.__webglFramebuffer=V,le.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(A,V=0,le=0){$=A,fe=V,K=le;let se=null,ie=!1,Ie=!1;if(A){const Ue=Ye.get(A);if(Ue.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(z.FRAMEBUFFER,Ue.__webglFramebuffer),k.copy(A.viewport),te.copy(A.scissor),Re=A.scissorTest,_e.viewport(k),_e.scissor(te),_e.setScissorTest(Re),Z=-1;return}else if(Ue.__webglFramebuffer===void 0)Ve.setupRenderTarget(A);else if(Ue.__hasExternalTextures)Ve.rebindTextures(A,Ye.get(A.texture).__webglTexture,Ye.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ut=A.depthTexture;if(Ue.__boundDepthTexture!==ut){if(ut!==null&&Ye.has(ut)&&(A.width!==ut.image.width||A.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(A)}}const ze=A.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Ie=!0);const it=Ye.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(it[V])?se=it[V][le]:se=it[V],ie=!0):A.samples>0&&Ve.useMultisampledRTT(A)===!1?se=Ye.get(A).__webglMultisampledFramebuffer:Array.isArray(it)?se=it[le]:se=it,k.copy(A.viewport),te.copy(A.scissor),Re=A.scissorTest}else k.copy(Fe).multiplyScalar(xe).round(),te.copy(et).multiplyScalar(xe).round(),Re=yt;if(le!==0&&(se=H),_e.bindFramebuffer(z.FRAMEBUFFER,se)&&_e.drawBuffers(A,se),_e.viewport(k),_e.scissor(te),_e.setScissorTest(Re),ie){const Ue=Ye.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ue.__webglTexture,le)}else if(Ie){const Ue=V;for(let ze=0;ze<A.textures.length;ze++){const it=Ye.get(A.textures[ze]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+ze,it.__webglTexture,le,Ue)}}else if(A!==null&&le!==0){const Ue=Ye.get(A.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ue.__webglTexture,le)}Z=-1};function Ao(A){const V=Ye.get(A);return(V.__readFormat!==A.format||V.__readType!==A.type)&&(V.__readFormat=A.format,V.__readType=A.type,V.__formatReadable=ct.textureFormatReadable(A.format),V.__typeReadable=ct.textureTypeReadable(A.type)),V}this.readRenderTargetPixels=function(A,V,le,se,ie,Ie,je,Ue=0){if(!(A&&A.isWebGLRenderTarget)){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(ze=ze[je]),Array.isArray(ze)&&(ze=ze[0]),ze){const it=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,ze);try{const ut=A.textures[Ue],St=ut.format,Je=ut.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ue);const Mt=Ao(ut);if(Mt.__formatReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Lt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=A.width-se&&le>=0&&le<=A.height-ie&&z.readPixels(V,le,se,ie,Me.convert(St),Me.convert(Je),Ie)}finally{_e.bindFramebuffer(z.READ_FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(A,V,le,se,ie,Ie,je,Ue=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ye.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&je!==void 0&&(ze=ze[je]),Array.isArray(ze)&&(ze=ze[0]),ze)if(V>=0&&V<=A.width-se&&le>=0&&le<=A.height-ie){const it=_e.getBoundFramebuffer(z.READ_FRAMEBUFFER);_e.bindFramebuffer(z.READ_FRAMEBUFFER,ze);const ut=A.textures[Ue],St=ut.format,Je=ut.type;A.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ue);const Mt=Ao(ut);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ht=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Ht),z.bufferData(z.PIXEL_PACK_BUFFER,Ie.byteLength,z.STREAM_READ),z.readPixels(V,le,se,ie,Me.convert(St),Me.convert(Je),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),_e.bindFramebuffer(z.READ_FRAMEBUFFER,it);const Ot=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Sx(z,Ot,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Ht),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ie),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Ht),z.deleteSync(Ot),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,V=null,le=0){const se=Math.pow(2,-le),ie=Math.floor(A.image.width*se),Ie=Math.floor(A.image.height*se),je=V!==null?V.x:0,Ue=V!==null?V.y:0;Ve.setTexture2D(A,0),_e.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,le,0,0,je,Ue,ie,Ie),_e.unbindTexture()},this.copyTextureToTexture=function(A,V,le=null,se=null,ie=0,Ie=0){let je,Ue,ze,it,ut,St,Je,Mt,Ht;const Ot=A.isCompressedTexture?A.mipmaps[Ie]:A.image;if(le!==null)je=le.max.x-le.min.x,Ue=le.max.y-le.min.y,ze=le.isBox3?le.max.z-le.min.z:1,it=le.min.x,ut=le.min.y,St=le.isBox3?le.min.z:0;else{const At=Math.pow(2,-ie);je=Math.floor(A.width*At),Ue=Math.floor(A.height*At),A.isDataArrayTexture?ze=Ot.depth:A.isData3DTexture?ze=Math.floor(Ot.depth*At):ze=1,it=0,ut=0,St=0}se!==null?(Je=se.x,Mt=se.y,Ht=se.z):(Je=0,Mt=0,Ht=0);const Dt=Me.convert(V.format),tn=Me.convert(V.type);let $e;V.isData3DTexture?(Ve.setTexture3D(V,0),$e=z.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(Ve.setTexture2DArray(V,0),$e=z.TEXTURE_2D_ARRAY):(Ve.setTexture2D(V,0),$e=z.TEXTURE_2D),_e.activeTexture(z.TEXTURE0),_e.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,V.flipY),_e.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),_e.pixelStorei(z.UNPACK_ALIGNMENT,V.unpackAlignment);const cn=_e.getParameter(z.UNPACK_ROW_LENGTH),tt=_e.getParameter(z.UNPACK_IMAGE_HEIGHT),Di=_e.getParameter(z.UNPACK_SKIP_PIXELS),fn=_e.getParameter(z.UNPACK_SKIP_ROWS),_r=_e.getParameter(z.UNPACK_SKIP_IMAGES);_e.pixelStorei(z.UNPACK_ROW_LENGTH,Ot.width),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ot.height),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,it),_e.pixelStorei(z.UNPACK_SKIP_ROWS,ut),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,St);const gi=A.isDataArrayTexture||A.isData3DTexture,Ni=V.isDataArrayTexture||V.isData3DTexture;if(A.isDepthTexture){const At=Ye.get(A),nn=Ye.get(V),bn=Ye.get(At.__renderTarget),bt=Ye.get(nn.__renderTarget);_e.bindFramebuffer(z.READ_FRAMEBUFFER,bn.__webglFramebuffer),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let zt=0;zt<ze;zt++)gi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ye.get(A).__webglTexture,ie,St+zt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ye.get(V).__webglTexture,Ie,Ht+zt)),z.blitFramebuffer(it,ut,it+je,ut+Ue,Je,Mt,Je+je,Mt+Ue,z.DEPTH_BUFFER_BIT,z.NEAREST);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(ie!==0||A.isRenderTargetTexture||Ye.has(A)){const At=Ye.get(A),nn=Ye.get(V);_e.bindFramebuffer(z.READ_FRAMEBUFFER,ne),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,re);for(let bn=0;bn<ze;bn++)gi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,At.__webglTexture,ie,St+bn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,At.__webglTexture,ie),Ni?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,nn.__webglTexture,Ie,Ht+bn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,nn.__webglTexture,Ie),ie!==0?z.blitFramebuffer(it,ut,it+je,ut+Ue,Je,Mt,Je+je,Mt+Ue,z.COLOR_BUFFER_BIT,z.NEAREST):Ni?z.copyTexSubImage3D($e,Ie,Je,Mt,Ht+bn,it,ut,je,Ue):z.copyTexSubImage2D($e,Ie,Je,Mt,it,ut,je,Ue);_e.bindFramebuffer(z.READ_FRAMEBUFFER,null),_e.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Ni?A.isDataTexture||A.isData3DTexture?z.texSubImage3D($e,Ie,Je,Mt,Ht,je,Ue,ze,Dt,tn,Ot.data):V.isCompressedArrayTexture?z.compressedTexSubImage3D($e,Ie,Je,Mt,Ht,Ot.width,Ot.height,ze,Dt,Ot.data):z.texSubImage3D($e,Ie,Je,Mt,Ht,je,Ue,ze,Dt,tn,Ot):A.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ie,Je,Mt,je,Ue,Dt,tn,Ot.data):A.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ie,Je,Mt,Ot.width,Ot.height,Dt,Ot.data):z.texSubImage2D(z.TEXTURE_2D,Ie,Je,Mt,je,Ue,Dt,tn,Ot);_e.pixelStorei(z.UNPACK_ROW_LENGTH,cn),_e.pixelStorei(z.UNPACK_IMAGE_HEIGHT,tt),_e.pixelStorei(z.UNPACK_SKIP_PIXELS,Di),_e.pixelStorei(z.UNPACK_SKIP_ROWS,fn),_e.pixelStorei(z.UNPACK_SKIP_IMAGES,_r),Ie===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&z.generateMipmap($e),_e.unbindTexture()},this.initRenderTarget=function(A){Ye.get(A).__webglFramebuffer===void 0&&Ve.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ve.setTextureCube(A,0):A.isData3DTexture?Ve.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ve.setTexture2DArray(A,0):Ve.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){fe=0,K=0,$=null,_e.reset(),Ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}}function Ew(s){const e=new Wi,t=(E,C=.55,x=.36)=>new po({color:E,metalness:C,roughness:x,side:Ri}),r=t(11979734),o=t(14937069,.38),l=t(1648440,.38),c=t(11827783),d=new gy({color:1340821,roughness:.14,metalness:.36,clearcoat:1,iridescence:.6,emissive:407120}),h=new xo({color:9566975}),p=new xo({color:16741977});function v(E,C,x=0,y=0,b=0){const I=new Un(E,C);return I.position.set(x,y,b),e.add(I),I}function S(E,C){const x=[],y=[];E.forEach(([I,P,N,L,g],R)=>{for(let G=0;G<8;G++){const O=G*Math.PI/4;if(x.push(P+N*Math.cos(O),I,L+g*Math.sin(O)),R){const X=R*8+G,F=R*8+(G+1)%8;y.push(X-8,X,F,F,F-8,X-8)}}});const b=new An;return b.setAttribute("position",new jt(x,3)),b.setIndex(y),b.computeVertexNormals(),v(b,C)}S([[-.81,0,.02,0,.01],[-.78,0,.22,0,.15],[-.29,0,.32,0,.21],[.34,0,.2,.035,.16],[1.08,0,.012,.04,.012]],r),S([[-.37,0,.15,.18,.03],[.03,0,.21,.15,.15],[.69,0,.01,.11,.01]],l);const _=v(new So(1,24,16),d,0,.13,.205);_.scale.set(.155,.39,.132),_.rotation.x=-.16;for(let E=0;E<4;E++)v(new da(.23,.036,.035),l,0,-.39-E*.088,.18-E*.009);const M=[];for(const E of[-1,1]){S([[-.83,.51*E,.36,-.045,.01],[-.58,.54*E,.43,0,.06],[-.26,.38*E,.28,.01,.086],[.41,.13*E,.045,.025,.03]],l),S([[-.72,.53*E,.36,.03,.02],[-.55,.54*E,.41,.06,.055],[-.22,.37*E,.24,.075,.063],[.36,.13*E,.035,.07,.014]],o),S([[-.79,.69*E,.046,.05,.02],[-.64,.72*E,.036,.38,.1],[-.28,.55*E,.03,.09,.018]],r);const C=.355*E;S([[-.77,C,.105,.09,.09],[-.36,C,.138,.09,.14],[.14,C,.015,.1,.015]],r);for(const[b,I,P,N]of[[-.75,.115,.19,l],[-.81,.12,.043,c],[-.86,.096,.065,h]])v(new Nu(I,I*.93,P,16),N,C,b,.09);v(new So(.034,8,6),E<0?p:h,.945*E,-.55,.065);const x=new Wi;x.position.set(C,-.88,.09),e.add(x),M.push(x);for(const[b,I,P]of[[.064,.49,.98],[.094,.81,.57]]){const N=new gr({transparent:!0,depthWrite:!1,blending:zr,uniforms:{opacity:{value:P}},vertexShader:"varying vec2 v; void main(){ v=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec2 v; uniform float opacity;
          void main(){
            float t=v.y;
            vec3 col=mix(vec3(1.,.96,.84),vec3(.12,.8,1.),smoothstep(.0,.34,t));
            col=mix(col,vec3(.23,.22,1.),smoothstep(.24,1.,t));
            float shock=.77+.23*cos(42.*t);
            gl_FragColor=vec4(col,opacity*shock*(1.-smoothstep(.05,1.,t)));
          }`}),L=new Un(new nh(b,I,20,1,!0),N);L.rotation.z=Math.PI,L.position.y=-I/2,x.add(L)}const y=new mu(new Tu({map:s,color:4315903,blending:zr,depthWrite:!1,transparent:!0}));y.position.set(0,-.11,.1),y.scale.set(.85,1.4,1),x.add(y)}return{craft:e,jets:M}}const Jg={type:"change"},uh={type:"start"},J0={type:"end"},au=new Du,Qg=new or,ww=Math.cos(70*Kn.DEG2RAD),mn=new j,$n=2*Math.PI,Nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},jf=1e-6;class Tw extends wy{constructor(e,t=null){super(e,t),this.state=Nt.NONE,this.target=new j,this.cursor=new j,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:aa.ROTATE,MIDDLE:aa.DOLLY,RIGHT:aa.PAN},this.touches={ONE:sa.ROTATE,TWO:sa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new j,this._lastQuaternion=new mr,this._lastTargetPosition=new j,this._quat=new mr().setFromUnitVectors(e.up,new j(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Cg,this._sphericalDelta=new Cg,this._scale=1,this._panOffset=new j,this._rotateStart=new Ze,this._rotateEnd=new Ze,this._rotateDelta=new Ze,this._panStart=new Ze,this._panEnd=new Ze,this._panDelta=new Ze,this._dollyStart=new Ze,this._dollyEnd=new Ze,this._dollyDelta=new Ze,this._dollyDirection=new j,this._mouse=new Ze,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Rw.bind(this),this._onPointerDown=Aw.bind(this),this._onPointerUp=bw.bind(this),this._onContextMenu=Uw.bind(this),this._onMouseWheel=Lw.bind(this),this._onKeyDown=Dw.bind(this),this._onTouchStart=Nw.bind(this),this._onTouchMove=Iw.bind(this),this._onMouseDown=Cw.bind(this),this._onMouseMove=Pw.bind(this),this._interceptControlDown=Fw.bind(this),this._interceptControlUp=Ow.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Nt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Jg),this.update(),this.state=Nt.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const t=this.object.position;mn.copy(t).sub(this.target),mn.applyQuaternion(this._quat),this._spherical.setFromVector3(mn),this.autoRotate&&this.state===Nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,o=this.maxAzimuthAngle;isFinite(r)&&isFinite(o)&&(r<-Math.PI?r+=$n:r>Math.PI&&(r-=$n),o<-Math.PI?o+=$n:o>Math.PI&&(o-=$n),r<=o?this._spherical.theta=Math.max(r,Math.min(o,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+o)/2?Math.max(r,this._spherical.theta):Math.min(o,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const c=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=c!=this._spherical.radius}if(mn.setFromSpherical(this._spherical),mn.applyQuaternion(this._quatInverse),t.copy(this.target).add(mn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let c=null;if(this.object.isPerspectiveCamera){const d=mn.length();c=this._clampDistance(d*this._scale);const h=d-c;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new j(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const p=new j(this._mouse.x,this._mouse.y,0);p.unproject(this.object),this.object.position.sub(p).add(d),this.object.updateMatrixWorld(),c=mn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;c!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(c).add(this.object.position):(au.origin.copy(this.object.position),au.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(au.direction))<ww?this.object.lookAt(this.target):(Qg.setFromNormalAndCoplanarPoint(this.object.up,this.target),au.intersectPlane(Qg,this.target))))}else if(this.object.isOrthographicCamera){const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),c!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>jf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>jf||this._lastTargetPosition.distanceToSquared(this.target)>jf?(this.dispatchEvent(Jg),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?$n/60*this.autoRotateSpeed*e:$n/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){mn.setFromMatrixColumn(t,0),mn.multiplyScalar(-e),this._panOffset.add(mn)}_panUp(e,t){this.screenSpacePanning===!0?mn.setFromMatrixColumn(t,1):(mn.setFromMatrixColumn(t,0),mn.crossVectors(this.object.up,mn)),mn.multiplyScalar(e),this._panOffset.add(mn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const o=this.object.position;mn.copy(o).sub(this.target);let l=mn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),o=e-r.left,l=t-r.top,c=r.width,d=r.height;this._mouse.x=o/c*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft($n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-$n*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._rotateStart.set(r,o)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panStart.set(r,o)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),o=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(o,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft($n*this._rotateDelta.x/t.clientHeight),this._rotateUp($n*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),o=.5*(e.pageY+t.y);this._panEnd.set(r,o)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,o=e.pageY-t.y,l=Math.sqrt(r*r+o*o);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const c=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(c,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new Ze,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Aw(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Rw(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function bw(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(J0),this.state=Nt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Cw(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case aa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Nt.DOLLY;break;case aa.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Nt.ROTATE}break;case aa.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Nt.PAN}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(uh)}function Pw(s){switch(this.state){case Nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Lw(s){this.enabled===!1||this.enableZoom===!1||this.state!==Nt.NONE||(s.preventDefault(),this.dispatchEvent(uh),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(J0))}function Dw(s){this.enabled!==!1&&this._handleKeyDown(s)}function Nw(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case sa.ROTATE:if(this.enableRotate===!1){this.state=Nt.NONE;break}this._handleTouchStartRotate(s),this.state=Nt.TOUCH_ROTATE;break;case sa.PAN:if(this.enablePan===!1){this.state=Nt.NONE;break}this._handleTouchStartPan(s),this.state=Nt.TOUCH_PAN;break;default:this.state=Nt.NONE}break;case 2:switch(this.touches.TWO){case sa.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Nt.TOUCH_DOLLY_PAN;break;case sa.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Nt.TOUCH_DOLLY_ROTATE;break;default:this.state=Nt.NONE}break;default:this.state=Nt.NONE}this.state!==Nt.NONE&&this.dispatchEvent(uh)}function Iw(s){switch(this._trackPointer(s),this.state){case Nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Nt.NONE}}function Uw(s){this.enabled!==!1&&s.preventDefault()}function Fw(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Ow(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function kw(s,e){const t=[["#ff6925","#ffad43","#ffedaa","#fffbea"],["#20163e","#643ba2","#c599fc","#fff0ff"],["#703c2c","#bd7848","#fbc792","#fff3cf"],["#491d31","#a63839","#ee785d","#ffc593"],["#11383d","#337376","#91cdb6","#e2fff3"],["#12416d","#207c97","#77ac60","#e7e4bc"],["#372b75","#914d92","#ff9674","#ffe2a8"],["#142c6d","#236acc","#7ce0ff","#ffdf98"]][s].map(p=>new vt(p)),r=new Uint8Array(512*256*4),o=Float32Array.from({length:65536},e),l=(p,v)=>o[(p&255)+256*(v&255)];function c(p,v){const S=Math.floor(p),_=Math.floor(v),M=Kn.smoothstep(p-S,0,1),E=Kn.smoothstep(v-_,0,1);return(1-E)*(l(S,_)*(1-M)+M*l(S+1,_))+E*(l(S,_+1)*(1-M)+M*l(S+1,_+1))}const d=new vt;for(let p=0;p<256;p++)for(let v=0;v<512;v++){const S=v/512,_=p/256;let M=0;for(let P=4;P<=128;P*=2){const N=_*P+2*M;M+=(c(S*P,N)*(1-S)+c((S-1)*P,N)*S-.5)*Math.pow(4/P,.55)}let E=.5+M*.72;[1,2,6,7].includes(s)&&(E=.5+.32*M+.18*Math.sin(_*43+M*3)+.09*Math.sin(_*183+M*6)),s===5&&(E=.47+M*.95+Math.pow(Math.abs(_*2-1),6));const C=c(v*.46,p*.46)-.5,x=c(32*S+2*M,24*_+M);if(E+=C*.075+(x-.5)*.13,[1,2,6,7].includes(s)){const P=Math.hypot((S-.68)*7,(_-.57)*13);E+=.045*Math.sin(_*330+x*4+M*10),E+=Math.exp(-P*P*2)*(.24*Math.cos(P*22+x*3)-.1)}else if(s===5)E+=.35*Math.max(0,Math.abs(_-.5)*12-4);else if(s===3||s===4){const P=Math.hypot(v%32-16,p%32-16)/(4+6*l(v>>5,p>>5));E+=.13*Math.exp(-((P-1)**2)*32)-.1*Math.max(0,1-P)}const y=Kn.clamp(E*3,0,2.999),b=Math.floor(y);d.copy(t[b]).lerp(t[b+1],y-b).convertLinearToSRGB();const I=(p*512+v)*4;r[I]=255*d.r,r[I+1]=255*d.g,r[I+2]=255*d.b,r[I+3]=255}const h=new eh(r,512,256);return h.colorSpace=ri,h.magFilter=Gn,h.minFilter=ds,h.generateMipmaps=!0,h.needsUpdate=!0,h}function Bw(s,e){const t=document.createElement("canvas"),r=t.getContext("webgl2",{alpha:!0,antialias:!0});if(!r)return;const o=new Mw({canvas:t,context:r,alpha:!0,antialias:!0});o.toneMapping=Gd,o.toneMappingExposure=1.12;const l=new Zx,c=new hi(43,1,.1,450),d=new Tw(c,t),h=matchMedia("(prefers-reduced-motion: reduce)");d.enableDamping=!h.matches,d.enablePan=!0,d.minDistance=2.6,d.maxDistance=60,d.maxTargetRadius=14,d.zoomSpeed=1.15,d.rotateSpeed=.52;const p=Array.from(s.querySelectorAll(".planet-destination"));let v=856;const S=()=>(v=v*16807%2147483647)/2147483647,_=[],M=document.createElement("canvas");M.width=M.height=256;const E=M.getContext("2d"),C=E.createRadialGradient(128,128,0,128,128,128);for(const[He,z]of[[0,1],[.16,.84],[.22,.36],[.44,.09],[1,0]])C.addColorStop(He,"rgba(255,255,255,"+z+")");E.fillStyle=C,E.fillRect(0,0,256,256);const x=new Mg(M);_.push(x);function y(He,z,ht,rt){const ct=new mu(new Tu({map:x,color:ht,opacity:rt,transparent:!0,depthWrite:!1,blending:zr}));ct.scale.setScalar(z),He.add(ct)}function b(He,z,ht,rt=!1){const ct=[],_e=[];for(let Ve=0;Ve<He;Ve++){const D=S()**1.6,w=S()*6.283;if(ht){const ve=Ve%3*2.094+Math.log(.08+D)*3+(S()-.5)*1.1;ct.push(D*Math.cos(ve),(S()-.5)*.08,D*Math.sin(ve))}else{const ve=S()*2-1,me=Math.sqrt(1-ve*ve),be=rt?185*Math.sqrt(D):150;ct.push(me*Math.cos(w)*be,ve*be,me*Math.sin(w)*be)}const J=new vt(ht&&D<.17?"#ffd5ae":S()<.55?"#82caff":"#c3abff");J.multiplyScalar((.18+S()**4)*(ht?1-D:1)),_e.push(J.r,J.g,J.b)}const xt=new An;xt.setAttribute("position",new jt(ct,3)),xt.setAttribute("color",new jt(_e,3));const Ye=new yg(xt,new D0({size:z,vertexColors:!0,transparent:!0,opacity:ht?.44:.82,blending:zr,depthWrite:!1}));return l.add(Ye),Ye}b(12500,.38,!1);function I(He){const z=document.createElement("canvas");z.width=512,z.height=256;const ht=z.getContext("2d");for(let ct=0;ct<1100;ct++){const _e=S(),xt=S()+S()-1;let Ye=50+410*_e,Ve=128;if(He===0){const w=ct%3-1;Ve+=24*Math.sin(9*_e)+w*76*_e*_e+xt*(12+32*_e)}else if(He===1){const w=_e*5.25+.44,J=1+xt*.23+.08*Math.sin(5*w);Ye=256+152*J*Math.cos(w),Ve+=78*J*Math.sin(w)+10*Math.sin(3*w)}else He===2?(Ye=70+365*_e*_e,Ve+=xt*105*(1-_e)+22*Math.cos(11*_e)):Ve+=Math.sign(xt)*Math.sin(2*Math.PI*_e)*68+xt*45;const D=4+S()**3*50;ht.globalAlpha=(1-Math.abs(xt))*.16*Math.sin(_e*Math.PI),ht.drawImage(M,Ye-D,Ve-D,D*2,D*2)}const rt=new Mg(z);return _.push(rt),rt}const P=new Wi;P.rotation.x=-1.07,l.add(P);for(const[He,z,ht,rt,ct,_e,xt,Ye]of[[0,-26,6,-73,.72,4619487,68,37],[1,29,-19,-66,-.42,11486569,45,39],[2,-4,-24,-84,.21,3182484,54,27],[3,54,20,48,.9,9594567,70,59]]){const Ve=I(He);for(let w=0;w<2;w++){const J=new mu(new Tu({map:Ve,color:w===1?11255807:_e,rotation:ct+w*.12,transparent:!0,opacity:w===1?.19:.48,depthWrite:!1,blending:zr}));J.position.set(z+w*2,ht+w,rt+w*4),J.scale.set(xt-w*8,Ye-w*4,1),P.add(J)}if(He!==0)continue;const D=b(320,.22,!1,!0);P.add(D),D.position.set(z,ht,rt+8),D.scale.set(.042,.023,.035),y(D,62,"#bcdfff",.8)}const N=new ly(new rh(1),new po({color:7367529,roughness:1}),380),L=new Tn;for(let He=0;He<N.count;He++){const z=S()*Math.PI*2,ht=14+S()*2.6,rt=.016+.071*S()**4;L.position.set(Math.cos(z)*ht,(S()-.5)*.8,Math.sin(z)*ht*.84),L.rotation.set(z,S()*6,S()*6),L.scale.set(rt,rt*.66,rt*1.45),L.updateMatrix(),N.setMatrixAt(He,L.matrix)}l.add(N);const g=new Wi;g.position.set(-12,16.56,-42),P.add(g),y(g,2.4,"#ddfbff",1);for(let He=1;He<=36;He++){const z=new Wi;z.position.set(-He*.31,He*.12+He*He*.001,0),y(z,.76+He*.063,"#7ccaff",.34*(1-He/37)**2),g.add(z)}const R=[];for(const[He,z,ht,rt,ct]of[[0,0,-62,12,-.46],[12,30,94,30,.3]]){const _e=b(14500,.31,!0);R.length||P.add(_e),R.push(_e),_e.position.set(He,z,ht),_e.scale.setScalar(rt),_e.rotation.set(ht<0?.74:.6,.2,ct,"ZXY"),y(_e,1.65,"#bea4ff",.47),y(_e,.42,"#ffe2ae",.95)}l.add(new xy(13295103,7757955,.73),new bg(16768689,105));const G=new My(11394559,1.15);G.position.set(-6,6,-7),l.add(G);const O=new So(1,64,40),X=e.map((He,z)=>{const ht=new Wi;l.add(ht);const rt=[1.14,.84,1.02,.64,.59,.91,.76,.74][z],ct=kw(z,S);_.push(ct);const _e=new Un(O,z?new po({map:ct,roughness:.81,bumpMap:ct,bumpScale:[3,4,5].includes(z)?.035:.008}):new xo({map:ct,toneMapped:!1}));if(_e.scale.setScalar(rt),_e.rotation.z=(z-3)*.14,ht.add(_e),y(ht,rt*6,z?He:"#ff9c44",z?.28:.98),z||y(ht,16,"#ff7c28",.32),z){const D=new Un(O,new gr({uniforms:{tint:{value:new vt(He)}},transparent:!0,depthWrite:!1,blending:zr,vertexShader:"varying float rim; void main(){vec4 p=modelViewMatrix*vec4(position,1.); rim=1.-max(0.,dot(normalMatrix*normal/length(normalMatrix*normal),normalize(-p.xyz))); gl_Position=projectionMatrix*p;}",fragmentShader:"varying float rim; uniform vec3 tint; void main(){gl_FragColor=vec4(tint,0.78*pow(rim,3.));}"}));D.scale.setScalar(rt*1.007),ht.add(D)}if(z===5||z===7){const D=new Un(O,new po({alphaMap:ct,color:14874367,transparent:!0,opacity:.32,depthWrite:!1}));D.scale.setScalar(rt*1.016),D.rotation.z=.48,ht.add(D),D.onBeforeRender=()=>{D.rotation.y=yt*.26}}if(z===2||z===6)for(const[D,w,J]of[[1.21,1.36,.24],[1.38,1.73,.55],[1.78,1.84,.4],[1.89,1.92,.22]]){const ve=new Un(new sh(rt*D,rt*w,128),new xo({color:He,side:Ri,transparent:!0,opacity:J,depthWrite:!1}));ve.rotation.set(1.18,z===2?.46:-.55,0),ht.add(ve)}const xt=[0,6.1,9.7,10,8,6.9,10.7,5.6][z],Ye=[0,4.92,5.94,2.85,.45,2.08,3.73,1.06][z],Ve=D=>new j(xt*Math.cos(D),Math.sin(D+z)*xt*.13,xt*.68*Math.sin(D));if(z){const D=new An().setFromPoints(Array.from({length:160},(w,J)=>Ve(J*Math.PI/80)));l.add(new cy(D,new P0({color:He,transparent:!0,opacity:.095,depthWrite:!1})))}return{body:ht,mesh:_e,radius:rt,phase:Ye,orbit:Ve,distance:xt}}),{craft:F,jets:H}=Ew(x);l.add(F);const ne=new j(-2,1.2,4);F.position.copy(ne);const re=new j,fe=new j,K=new j(0,1,0),$=new j,Z=new j,Q=new mr,k=new bg(13430527,1,3);l.add(k);let te=0,Re=!1,ee=0;const pe=new Ze(-.14,-.18),ye=new Ze,De=new Ze;let xe=0,ke=0;function lt(){pe.set(-.14,-.18),ye.setScalar(0),xe=0,ke=0,Re=!1,$t=!0,te=0,fe.setScalar(0)}s.prepend(t),s.classList.add("spatial");let Fe=0,et=0,yt=0,st=-1,$t=!0;const It=new j;function un(){Fe=s.clientWidth,et=s.clientHeight,o.setPixelRatio(Math.min(devicePixelRatio,1.5)),o.setSize(Fe,et),c.setViewOffset(Fe,et,Fe>900?-Fe*.065:0,-et*.015,Fe,et),It.set(0,.88,.48).setLength(Math.max(28,30*et/Fe));const He=2*(It.length()+62)*Math.tan(Kn.degToRad(c.fov/2));R[0].position.set(He*Fe/et*(Fe>900?.225:.28),He*(Fe<500?.245:.29),-62),R[0].scale.setScalar(He*Math.min(1,Fe/et)*.155),st<0&&c.position.copy(It)}un();const Ut=new ResizeObserver(un);Ut.observe(s),d.addEventListener("start",()=>{$t=!1});const Mn=new j,Ft=new j;let Vt=0;function vn(He,z,ht,rt){z!==st&&(re.copy(F.position),!rt&&st<0&&re.lerp(c.position,-2),st=z,ee=0,lt()),rt&&ht.size&&z<0&&(Re=!0),d.enabled=!Re&&z<0,s.classList.toggle("piloting",Re);const ct=z<0?0:1;Vt=h.matches?ct:Kn.damp(Vt,ct,4,He);const _e=Fe<=650,xt=Kn.lerp(Fe>900?-.065*Fe:0,_e?0:Math.min(204,Fe*.24),Vt),Ye=Kn.lerp(-.015*et,_e?.255*et:.045*et,Vt);c.setViewOffset(Fe,et,xt,Ye,Fe,et),h.matches||(R.forEach((Se,U)=>Se.rotateY(He*(U===1?-.065:.048))),N.rotation.y+=He*.012,g.position.x+=He*1.75,g.position.x>62&&(g.position.x=-62),g.position.y=12-g.position.x*.38,g.position.z=-42,s.querySelector("button:hover")||(yt+=He)),X.forEach(({mesh:Se,body:U,phase:oe,orbit:ge},Me)=>{Se.rotation.y=yt*(.11+Me*.017),U.position.copy(ge(oe+yt*.023+.04*Math.sin(yt*.11+Me)))});const Ve=X[st],D=h.matches?1:1-Math.exp(-He*4),w=Se=>1-Math.exp(-He/(Se?.36:.54)),J=_e?.31:.4;let ve=J,me=.16;if(Ve){ee=h.matches?1:Math.min(1,ee+He/3.5);const Se=Kn.smootherstep(ee,0,1),U=Ve.body.position,oe=Z.set(-.25,.93,.27).normalize();ve=Kn.lerp(J,.115,Se);const ge=Ft.copy(U).addScaledVector(oe,Ve.radius+(st===0?.32:.036));F.position.lerpVectors(re,ge,Se),F.position.y+=Math.sin(Se*Math.PI)*3.4,F.position.z+=Math.sin(Se*Math.PI)*1.8,Q.setFromEuler(new mi(-Math.PI/2-.3*Se,.25,-.24,"ZXY"));const Me=F.position.clone().lerp(U,.21*Se);d.target.lerp(Me,D);const Ce=_e?Math.max(3.5,1.95*et/Fe):Math.max(2.8,3*et/Fe);Ft.set(.16,.42,.9).normalize().multiplyScalar(Ce+9*(1-Se)).add(Me),c.position.lerp(Ft,D),me=1-Se}else if(Re){const Se=(Me,Ce)=>Number(ht.has(Me))-Number(ht.has(Ce)),U=Se("a","d")+Se("arrowleft","arrowright"),oe=Se("w","s")+Se("arrowup","arrowdown"),ge=Se("c","z");xe=Kn.damp(xe,U,U?5:3.8,He),Math.abs(xe)<.002&&(xe=0),te+=xe*He*1.05,$.set(-Math.sin(te),0,-Math.cos(te)),fe.lerp(Ft.copy($).multiplyScalar(oe*2).addScaledVector(K,ge*1.5),w(!!(oe||ge))),fe.lengthSq()<1e-4&&fe.setScalar(0),F.position.addScaledVector(fe,He).clampLength(0,32);for(const{body:Me,radius:Ce}of X)Z.subVectors(F.position,Me.position),Z.length()<Ce+.39&&F.position.copy(Me.position).add(Z.setLength(Ce+.39));Q.setFromEuler(new mi(-Math.PI/2+fe.y*.14,te,xe*.42,"YXZ")),d.target.lerp(Ft.copy(F.position).addScaledVector($,1.1),D),c.position.lerp(Ft.copy(F.position).addScaledVector($,-3.6).addScaledVector(K,1.45),D),ve=.32,me=.22+fe.length()*.22}else F.position.lerp(ne,D),Q.setFromEuler(new mi(-1.32,.32,.12,"YXZ")),$t&&(d.target.lerp(Mn,D),c.position.lerp(It,D));if(F.scale.setScalar(ve),F.quaternion.slerp(Q,D),k.position.copy(F.position).addScaledVector(K,ve*1.6),k.intensity=ve*ve*3,d.enabled?d.update():c.lookAt(d.target),!rt&&!Ve){const Se=(ge,Me)=>Number(ht.has(ge)||ht.has(Me)),U=Se("d","arrowright")-Se("a","arrowleft"),oe=Se("w","arrowup")-Se("s","arrowdown");if(De.set(U,oe).normalize().multiplyScalar(220),ye.lerp(De,w(!!(U||oe))),ye.lengthSq()<1&&ye.setScalar(0),pe.x=Kn.clamp(pe.x+ye.x*He/Fe,-.88,.88),pe.y=Kn.clamp(pe.y+ye.y*He/et,-.64,.68),Math.abs(pe.x)===.88&&(ye.x=0),Math.abs(pe.y)===.68&&(ye.y=0),U||oe){const ge=Math.atan2(-U,oe)-ke;ke+=Math.atan2(Math.sin(ge),Math.cos(ge))*(1-Math.exp(-10*He))}c.updateMatrixWorld(),F.position.set(pe.x,pe.y,0).unproject(c),F.position.sub(c.position).setLength(3).add(c.position),F.scale.setScalar(Math.min(_e?25:38,Math.min(Fe,et)*.039)*3/(c.projectionMatrix.elements[5]*et)),Q.setFromEuler(new mi(-.44,0,ke,"ZXY")).premultiply(c.quaternion),F.quaternion.copy(Q),k.position.copy(F.position).lerp(c.position,.06),k.intensity=.04,me=.18+ye.length()/220*(U||oe?.82:.26)}H.forEach((Se,U)=>{const oe=h.matches?1:1+.05*Math.sin(51*yt+U)+.035*Math.sin(81*yt);Se.scale.y=Kn.damp(Se.scale.y,me*oe,13,He),Se.visible=Se.scale.y>.015}),o.clear(),o.render(l,c);const be=[],Ne=[];let de=-1,he=1/0;X.map(({body:Se,radius:U},oe)=>{const ge=Se.position.clone().project(c),Me=-Se.position.clone().applyMatrix4(c.matrixWorldInverse).z;return{i:oe,x:(1+ge.x)*Fe/2,y:(1-ge.y)*et/2,size:Math.max(30,U*et*c.projectionMatrix.elements[5]/Me),depth:Me}}).sort((Se,U)=>Se.depth-U.depth).forEach(({i:Se,x:U,y:oe,size:ge,depth:Me})=>{const Ce=p[Se],Oe=Ne.some(ot=>Math.hypot(U-ot.x,oe-ot.y)<ot.r+ge*.28);Me>0&&Ne.push({x:U,y:oe,r:ge/2});const at=Oe||st>=0&&Se===st||Me<.2||U<0||U>Fe||oe<0||oe>et;if(Ce.style.visibility=at?"hidden":"visible",at)return;if(!Ve){const ot=X[Se],Xe=rt?(F.position.distanceTo(ot.body.position)-ot.radius)/2.1:(Math.hypot(U-(1+pe.x)*Fe/2,oe-(1-pe.y)*et/2)-ge/2)/48;Xe<1&&Xe<he&&(he=Xe,de=Se)}const Ee=oe+ge/2;Ce.classList.toggle("crowded",be.some(ot=>Math.abs(U-ot.x)<(Fe<700?94:145)&&Math.abs(Ee-ot.y)<46)),be.push({x:U,y:Ee}),Object.assign(Ce.style,{left:U+"px",top:oe+"px",width:ge+"px",height:ge+"px",zIndex:String(Math.max(1,Math.round(500-Me*5)))})});const Pe=rt?fe.lengthSq()>0||xe!==0:ye.lengthSq()>0;return{nearby:de,landed:!!Ve&&ee>=1,moving:Ve?ee<1:Pe}}return{update:vn,reset:lt,dispose(){Ut.disconnect(),N.dispose(),d.dispose(),l.traverse(He=>{(He instanceof Un||He instanceof L0||He instanceof yg||He instanceof mu)&&(He.geometry.dispose(),He.material.dispose())}),_.forEach(He=>He.dispose()),o.dispose(),t.remove(),s.classList.remove("spatial")}}}const zw=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Hw=s=>s.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,r)=>r?r.toUpperCase():t.toLowerCase()),e0=s=>{const e=Hw(s);return e.charAt(0).toUpperCase()+e.slice(1)},Q0=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim(),Gw=s=>{for(const e in s)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};var Vw={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};const Ww=en.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:o="",children:l,iconNode:c,...d},h)=>en.createElement("svg",{ref:h,...Vw,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Q0("lucide",o),...!l&&!Gw(d)&&{"aria-hidden":"true"},...d},[...c.map(([p,v])=>en.createElement(p,v)),...Array.isArray(l)?l:[l]]));const On=(s,e)=>{const t=en.forwardRef(({className:r,...o},l)=>en.createElement(Ww,{ref:l,iconNode:e,className:Q0(`lucide-${zw(e0(s))}`,`lucide-${s}`,r),...o}));return t.displayName=e0(s),t};const Xw=[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]],t0=On("arrow-down",Xw);const Yw=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],$f=On("arrow-left",Yw);const qw=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Kf=On("arrow-right",qw);const jw=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],ou=On("arrow-up-right",jw);const $w=[["path",{d:"m5 12 7-7 7 7",key:"hav0vg"}],["path",{d:"M12 19V5",key:"x0mq9r"}]],n0=On("arrow-up",$w);const Kw=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],Zw=On("chevron-right",Kw);const Jw=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],Qw=On("code-xml",Jw);const eT=[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],tT=On("compass",eT);const nT=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]],iT=On("crosshair",nT);const rT=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],sT=On("gamepad-2",rT);const aT=[["path",{d:"M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4",key:"tonef"}],["path",{d:"M9 18c-4.51 2-5-2-7-2",key:"9comsn"}]],oT=On("github",aT);const lT=[["rect",{width:"20",height:"20",x:"2",y:"2",rx:"5",ry:"5",key:"2e1cvw"}],["path",{d:"M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z",key:"9exkf1"}],["line",{x1:"17.5",x2:"17.51",y1:"6.5",y2:"6.5",key:"r4j83e"}]],uT=On("instagram",lT);const cT=[["path",{d:"M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",key:"c2jq9f"}],["rect",{width:"4",height:"12",x:"2",y:"9",key:"mk3on5"}],["circle",{cx:"4",cy:"4",r:"2",key:"bt5ra8"}]],fT=On("linkedin",cT);const dT=[["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 18h.01",key:"1tta3j"}],["path",{d:"M3 6h.01",key:"1rqtza"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 18h13",key:"1lx6n3"}],["path",{d:"M8 6h13",key:"ik3vkj"}]],hT=On("list",dT);const pT=[["path",{d:"M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",key:"m3kijz"}],["path",{d:"m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",key:"1fmvmk"}],["path",{d:"M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0",key:"1f8sc4"}],["path",{d:"M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5",key:"qeys4"}]],mT=On("rocket",pT);const gT=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Bd=On("x",gT),Hi=[{name:"Abhistack",type:"THE HOME STAR",category:"Portfolio",url:"https://abhistack.pages.dev/",description:"A little more about me. Explore my work, my experiments, and the things that make me curious.",x:20,y:47,mobileX:25,mobileY:41,size:142,color:"#66d9d2",style:"ocean",number:"01"},{name:"Igris",type:"ARTIFICIAL INTELLIGENCE",category:"Conversational AI",url:"https://agentigris.pages.dev/",description:"Meet your next AI companion. Modular personalities, a personal knowledge base, and conversations with context.",x:52,y:29,mobileX:73,mobileY:39,size:108,color:"#c1a3ff",style:"violet",number:"02"},{name:"Traata",type:"THE VAULT PLANET",category:"Privacy & security",url:"https://traata.pages.dev/",description:"Your secrets have a safe home. A lightweight password manager built for simplicity and privacy.",x:81,y:43,mobileX:76,mobileY:58,size:130,color:"#efbd83",style:"sand",number:"03"},{name:"BlunderBot",type:"A WORTHY OPPONENT",category:"AI chess",url:"https://blunderbot.pages.dev/",description:"Make your move. An AI chess opponent with a sharp mind and an even sharper sense of humor.",x:18,y:73,mobileX:24,mobileY:74,size:82,color:"#ed959e",style:"red",number:"04"},{name:"Terminal Sandbox",type:"THE EXPERIMENTAL OUTPOST",category:"Linux playground",url:"https://terminalsandbox.pages.dev/",description:"A Debian Linux terminal, right in your browser. A small outpost for big experiments.",x:83,y:73,mobileX:75,mobileY:74,size:76,color:"#95caa4",style:"green",number:"05"},{name:"Mosslight Isle",type:"THE WANDERING WORLD",category:"Relaxing exploration",url:"https://mosslight-isle.pages.dev/",description:"A quiet island escape where the journey is the point. Wander at your own pace, take in the scenery, and enjoy an open world without a checklist.",x:52,y:69,mobileX:24,mobileY:59,size:122,color:"#a9dfa5",style:"moss",number:"06"},{name:"Infinite Isekai",type:"THE WORLD OF INFINITE LIVES",category:"Fantasy RPG",url:"https://infinites.pages.dev/",description:Y.jsxs(Y.Fragment,{children:[Y.jsx("strong",{children:"Infinite Isekai — One World. Infinite Lives."}),Y.jsx("br",{}),Y.jsx("br",{}),"What if another world wasn't just somewhere you visited, but somewhere you lived?",Y.jsx("br",{}),Y.jsx("br",{}),"Infinite Isekai is an illustrated fantasy life-and-adventure RPG where your story begins in childhood and unfolds into a world of magic, ancient civilizations, sprawling wilderness and uncharted seas.",Y.jsx("br",{}),Y.jsx("br",{}),"Become a warrior, master magic, pursue a peaceful occupation, sail across oceans or take to the skies on dragonback. Discover forgotten kingdoms, forge relationships and explore a living world that evolves around you.",Y.jsx("br",{}),Y.jsx("br",{}),"Death is not the end. Return to an earlier chapter of your life, make different choices and discover who you could have become.",Y.jsx("br",{}),Y.jsx("br",{}),"A world to inhabit, not merely conquer."]}),x:36,y:51,mobileX:50,mobileY:34,size:92,color:"#ffca91",style:"isekai",number:"07"},{name:"Anthegaa",type:"THE PUBLIC SQUARE",category:"Offline utilities",url:"https://anthegaa.pages.dev/",description:"Prepare a photo, process a document or check for scams. Explore 48 free tools in English, Telugu and Hindi, all running on your device.",x:66,y:53,mobileX:50,mobileY:64,size:86,color:"#9feaff",style:"mandapa",number:"08"}],_T=["My portfolio, work and experiments.","A conversational AI with memory and personalities.","A private vault for passwords and notes.","Play chess against a witty AI rival.","Try Debian Linux in your browser.","Explore a quiet island at your own pace.","Live many lives in a fantasy RPG.","48 offline tools in English, Telugu and Hindi."],vT=[{name:"GitHub",icon:oT,url:"https://github.com/AbhishekDvs"},{name:"LinkedIn",icon:fT,url:"https://linkedin.com/in/allstarabhishek"},{name:"Dev.to",icon:Qw,url:"https://dev.to/abhishekdvs"},{name:"Instagram",icon:uT,url:"https://www.instagram.com/fourforcephoto/"},{name:"X",icon:Bd,url:"https://x.com/abhisheksdistro"},{name:"Chess.com",icon:sT,url:"https://www.chess.com/member/dovahkiinishere"}],xT=Array.from({length:190},(s,e)=>({x:(e*127.31+14)%100,y:(e*73.79+3)%100,size:e%11===0?2.5:e%3===0?1.5:1,delay:e%7}));function yT(){const[s,e]=en.useState(null),[t,r]=en.useState(-1),[o,l]=en.useState(!1),[c,d]=en.useState(!1),[h,p]=en.useState(!1),[v,S]=en.useState(!1),_=en.useRef(null),[M,E]=en.useState(!1),C=en.useRef(!1),x=en.useRef(void 0),y=en.useRef(-1);en.useEffect(()=>{y.current=s??-1,s===null&&(P.current=null)},[s]);const b=en.useRef(null),I=en.useRef({x:50,y:57,angle:0}),P=en.useRef(null),N=en.useRef(new Set),L=Y.jsxs("button",{className:"back-explore",onClick:()=>{N.current.clear(),P.current=null,y.current=-1,x.current?.(),e(null),l(!1),r(-1)},children:[Y.jsx($f,{size:14}),"Back to explore"]}),g=F=>{e(F),l(!1),p(!1),d(!1),N.current.clear();const H=document.querySelectorAll(".planet-destination")[F]?.getBoundingClientRect(),ne=document.querySelector(".universe")?.getBoundingClientRect();H&&ne&&(P.current={x:Math.min(92,(H.right-ne.left+34)/ne.width*100),y:(H.top+H.height/2-ne.top)/ne.height*100})};en.useEffect(()=>{const F=Bw(_.current,Hi.map(Re=>Re.color));x.current=F?.reset;let H=0,ne=0,re=-1,fe=!1,K=!1,$=-1;const Z=Re=>{if(Re.target instanceof HTMLElement&&["INPUT","TEXTAREA"].includes(Re.target.tagName))return;const ee=Re.key.toLowerCase();!C.current&&(ee==="z"||ee==="c")||(["arrowup","arrowdown","arrowleft","arrowright","w","a","s","d","z","c"].includes(ee)&&(Re.preventDefault(),F&&e(null),N.current.add(ee),P.current=null),ee==="escape"&&(x.current?.(),e(null),p(!1),d(!1),P.current=null))},Q=Re=>N.current.delete(Re.key.toLowerCase()),k=()=>N.current.clear(),te=Re=>{const ee=Math.min((Re-ne)/1e3,.04);if(ne=Re,F){const lt=F.update(ee,y.current,N.current,C.current);lt.nearby!==re&&(re=lt.nearby,r(re)),lt.moving!==K&&(S(lt.moving),K=lt.moving),lt.landed!==fe&&(l(lt.landed),fe=lt.landed),H=requestAnimationFrame(te);return}const pe=I.current;let ye=Number(N.current.has("d")||N.current.has("arrowright"))-Number(N.current.has("a")||N.current.has("arrowleft")),De=Number(N.current.has("s")||N.current.has("arrowdown"))-Number(N.current.has("w")||N.current.has("arrowup"));P.current&&(ye=P.current.x-pe.x,De=P.current.y-pe.y,Math.hypot(ye,De)<.5&&(P.current=null,fe=!0,ye=0,De=0,l(!0)));const xe=Math.hypot(ye,De),ke=xe>0;if(ke){const lt=P.current?Math.min(23,xe*3+2):15;pe.x=Math.max(5,Math.min(95,pe.x+ye/xe*lt*ee)),pe.y=Math.max(18,Math.min(89,pe.y+De/xe*lt*ee)),pe.angle=Math.atan2(De*(b.current?.parentElement?.clientHeight??window.innerHeight),ye*(b.current?.parentElement?.clientWidth??window.innerWidth))*180/Math.PI+90}if(ke&&!P.current&&N.current.size>0){const lt=document.querySelector(".universe").getBoundingClientRect(),Fe=document.querySelectorAll(".planet-destination"),et=Array.from(Fe).findIndex(yt=>{const st=yt.getBoundingClientRect();return yt instanceof HTMLElement&&yt.style.visibility!=="hidden"&&Math.hypot(pe.x/100*lt.width-(st.left-lt.left+st.width/2),pe.y/100*lt.height-(st.top-lt.top+st.height/2))<st.width/2+22});et>=0&&et!==$&&(e(et),l(!0),p(!1),d(!1)),$=et,et<0&&l(!1)}ke!==K&&(S(ke),K=ke),b.current&&(b.current.style.left=`${pe.x}%`,b.current.style.top=`${pe.y}%`,b.current.style.setProperty("--angle",`${pe.angle}deg`)),H=requestAnimationFrame(te)};return window.addEventListener("keydown",Z),window.addEventListener("keyup",Q),window.addEventListener("blur",k),H=requestAnimationFrame(te),()=>{F?.dispose(),cancelAnimationFrame(H),window.removeEventListener("keydown",Z),window.removeEventListener("keyup",Q),window.removeEventListener("blur",k)}},[]);const R=s!==null?Hi[s]:null,G=s??t,O=!h&&!c&&(!R||!o)?Hi[G]:null,X=String(Hi.length).padStart(2,"0");return Y.jsxs("main",{className:"universe",children:[Y.jsx("a",{className:"skip-link",href:"#destinations",onClick:()=>{d(!0),e(null),p(!1)},children:"Skip to destination links"}),Y.jsxs("div",{className:"cosmos","aria-hidden":"true",children:[Y.jsx("div",{className:"nebula nebula-one"}),Y.jsx("div",{className:"nebula nebula-two"}),Y.jsx("div",{className:"nebula nebula-three"}),Y.jsx("div",{className:"nebula-cloud nebula-cloud-one"}),Y.jsx("div",{className:"nebula-cloud nebula-cloud-two"}),Y.jsx("div",{className:"starfield",children:xT.map((F,H)=>Y.jsx("i",{style:{left:`${F.x}%`,top:`${F.y}%`,width:F.size,height:F.size,animationDelay:`${F.delay}s`}},H))}),Y.jsx("div",{className:"orbit orbit-one"}),Y.jsx("div",{className:"orbit orbit-two"}),Y.jsx("div",{className:"orbit orbit-three"}),Y.jsx("div",{className:"comet comet-one"}),Y.jsx("div",{className:"comet comet-two"}),Y.jsx("div",{className:"distant-planet"})]}),Y.jsxs("header",{className:"header",children:[Y.jsx("div",{className:"flight-mode",role:"group","aria-label":"Flight mode",children:[!1,!0].map(F=>Y.jsx("button",{"aria-pressed":M===F,onClick:()=>{C.current!==F&&(N.current.clear(),e(null),x.current?.(),C.current=F,E(F))},children:F?"3D":"2D"},String(F)))}),Y.jsxs("a",{className:"brand",href:"#","aria-label":"Linkverse home",onClick:F=>{F.preventDefault(),x.current?.(),e(null),p(!1),d(!1),P.current={x:50,y:57}},children:[Y.jsxs("svg",{width:"36",height:"36","aria-hidden":"true",xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 48 48",children:[Y.jsx("defs",{children:Y.jsxs("linearGradient",{id:"a",x2:".7",y2:"1",children:[Y.jsx("stop",{stopColor:"#fff"}),Y.jsx("stop",{offset:"1",stopColor:"#66dfc9"})]})}),Y.jsx("path",{fill:"url(#a)",d:"M3 10 13 5l8 23 18-16 6 2-25 29z"}),Y.jsx("path",{fill:"#9ecafa",d:"m16 4 7 2 2 9 8-6-10 14z"}),Y.jsx("path",{fill:"#ffe5a2",d:"m38 0 1.7 5.3L45 7l-5.3 1.7L38 14l-1.7-5.3L31 7l5.3-1.7z"})]}),Y.jsxs("span",{children:["LINKVERSE",Y.jsx("span",{className:"brand-dot",children:"®"})]})]}),Y.jsxs("div",{className:"header-center",children:[Y.jsx("span",{className:"status-dot"})," ABHISHEK'S CORNER OF THE COSMOS"]}),Y.jsxs("button",{className:"about-button",onClick:()=>{p(!h),e(null),d(!1)},children:["Meet the explorer ",Y.jsx(ou,{size:14})]})]}),Y.jsxs("section",{className:"intro","aria-label":"Welcome",children:[Y.jsxs("div",{className:"eyebrow",children:[Y.jsx("span",{})," PERSONAL UNIVERSE · EST. ON EARTH"]}),Y.jsxs("h1",{children:["A little curiosity.",Y.jsx("br",{}),"An ",Y.jsx("em",{children:"entire universe."})]}),Y.jsxs("p",{children:["Ideas, experiments, and things I've built.",Y.jsx("br",{}),"Drag to orbit. Pick a world to travel."]})]}),Y.jsxs("div",{className:"sector-label",children:[Y.jsx("span",{children:"SECTOR 001 — THE CREATIVE SYSTEM"}),Y.jsxs("span",{children:[X," WORLDS TO DISCOVER"]})]}),Y.jsx("section",{ref:_,className:"planet-map","aria-label":"Explore project planets",children:Hi.map((F,H)=>Y.jsxs("button",{className:`planet-destination ${F.style} ${s===H?"selected":""}`,style:{"--x":`${F.x}%`,"--y":`${F.y}%`,"--size":`${F.size}px`,"--mobile-x":`${F.mobileX}%`,"--mobile-y":`${F.mobileY}%`,"--planet-color":F.color},onClick:()=>g(H),"aria-label":`Travel to ${F.name}, ${F.category}`,"aria-pressed":s===H,children:[Y.jsx("span",{className:"planet-halo"}),Y.jsx("span",{className:"planet-atmosphere"}),Y.jsx("span",{className:"planet-ring back-ring"}),Y.jsxs("span",{className:"planet-sphere",children:[Y.jsx("span",{className:"planet-texture"}),Y.jsx("span",{className:"planet-clouds"})]}),Y.jsx("span",{className:"planet-ring front-ring"}),F.style==="moss"&&Y.jsxs(Y.Fragment,{children:[Y.jsx("span",{className:"moon-orbit"}),Y.jsx("span",{className:"planet-moon"}),Y.jsx("span",{className:"world-tag",children:"ISLAND WORLD"})]}),Y.jsxs("span",{className:"planet-label",children:[Y.jsxs("span",{className:"planet-number",children:[Y.jsx("span",{className:"world-index",children:F.number})," ",F.category]}),Y.jsxs("span",{className:"planet-name",children:[F.name,Y.jsx(ou,{size:14})]})]}),Y.jsx("span",{className:"selection-bracket top-left"}),Y.jsx("span",{className:"selection-bracket bottom-right"})]},F.name))}),Y.jsxs("div",{ref:b,className:`spaceship ${v?"flying":""}`,style:{left:"50%",top:"57%"},"aria-hidden":"true",children:[Y.jsxs("div",{className:"ship-body",children:[Y.jsxs("svg",{className:"ship-svg",width:"52",height:"64",viewBox:"0 0 52 64",children:[Y.jsxs("defs",{children:[Y.jsxs("linearGradient",{id:"hull",x1:"0",y1:"0",x2:"1",y2:"0",children:[Y.jsx("stop",{stopColor:"#4c6579"}),Y.jsx("stop",{offset:".45",stopColor:"#d4dfe4"}),Y.jsx("stop",{offset:".6",stopColor:"#91a9ba"}),Y.jsx("stop",{offset:"1",stopColor:"#374f64"})]}),Y.jsxs("linearGradient",{id:"glass",x2:"0",y2:"1",children:[Y.jsx("stop",{stopColor:"#c9ffff"}),Y.jsx("stop",{offset:".4",stopColor:"#50cee4"}),Y.jsx("stop",{offset:"1",stopColor:"#154665"})]})]}),Y.jsx("path",{d:"M21 23 4 40 3 49 18 43 23 37M31 23 48 40 49 49 34 43 29 37",fill:"#728c9e",stroke:"#c1d3de",strokeWidth:".6"}),Y.jsx("path",{d:"m20 29-11 12v4l11-6m12-10 11 12v4l-11-6",fill:"#273b51"}),Y.jsx("path",{d:"M11 34h7v19h-7zm23 0h7v19h-7z",fill:"url(#hull)",stroke:"#a5bfcc",strokeWidth:".5"}),Y.jsx("path",{d:"M12 49h5v5h-5zm23 0h5v5h-5z",fill:"#6adcf0"}),Y.jsx("path",{d:"M26 4 32 19 32 37 30 49H22L20 37V19Z",fill:"url(#hull)",stroke:"#d2e3ea",strokeWidth:".7"}),Y.jsx("path",{d:"m26 13 3 9v9h-6v-9Z",fill:"url(#glass)",stroke:"#152d46"}),Y.jsx("path",{d:"M23 35h6v8h-6z",fill:"#304b61"}),Y.jsx("path",{d:"M26 5v7M8 43l9-7m27 7-9-7M23 46h6",stroke:"#effaff",strokeWidth:".6"}),Y.jsx("path",{d:"M4 43h3v3H4z",fill:"#f38981"}),Y.jsx("path",{d:"M45 43h3v3h-3z",fill:"#89efbc"})]}),Y.jsx("span",{className:"engine engine-left"}),Y.jsx("span",{className:"engine engine-right"})]}),Y.jsx("span",{className:"ship-label",children:"YOU ARE HERE"})]}),Y.jsxs("div",{className:"left-coordinate","aria-hidden":"true",children:["X 07.284 / Y 19.063 ",Y.jsx("span",{children:"∞"})," KEEP EXPLORING"]}),R&&o&&Y.jsxs("aside",{className:"destination-panel","aria-label":`${R.name} destination`,style:{"--planet-color":R.color},children:[Y.jsxs("div",{className:"panel-top",children:[Y.jsxs("span",{children:[Y.jsx("span",{className:"status-dot"})," ",o?s===0?"STELLAR HOVER":"TOUCHDOWN":v?"FINAL APPROACH":"DESTINATION SELECTED"]}),L]}),Y.jsx("div",{className:`panel-world ${R.style}`,"aria-hidden":"true",children:Y.jsx("span",{className:"planet-sphere",children:Y.jsx("span",{className:"planet-texture"})})}),Y.jsxs("div",{className:"eyebrow",children:["WORLD ",R.number," / ",R.type]}),Y.jsx("h2",{children:R.name}),Y.jsx("p",{children:R.description}),Y.jsxs("a",{className:"launch-link",href:R.url,target:"_blank",rel:"noopener noreferrer",children:[o?"Explore this world":"Open destination",Y.jsx(ou,{size:18})]}),Y.jsx("span",{className:"external-note",children:"Opens in a new tab. Your ship stays here."}),Y.jsxs("div",{className:"world-navigation",children:[Y.jsxs("button",{"aria-label":"Travel to previous world",onClick:()=>g((s+Hi.length-1)%Hi.length),children:[Y.jsx($f,{size:13})," Previous world"]}),Y.jsxs("span",{children:[R.number," / ",X]}),Y.jsxs("button",{"aria-label":"Travel to next world",onClick:()=>g((s+1)%Hi.length),children:["Next world ",Y.jsx(Kf,{size:13})]})]})]},R.number),h&&Y.jsxs("aside",{className:"destination-panel about-panel","aria-label":"About Abhishek",children:[Y.jsxs("div",{className:"panel-top",children:[Y.jsx("span",{children:"TRANSMISSION FROM EARTH"}),Y.jsx("button",{className:"icon-button","aria-label":"Close about",onClick:()=>p(!1),children:Y.jsx(Bd,{size:17})})]}),Y.jsx("div",{className:"eyebrow",children:"THE EXPLORER BEHIND THE WORLDS"}),Y.jsxs("h2",{children:["Hey, I'm Abhishek",Y.jsx("span",{children:"."})]}),Y.jsx("p",{children:"A full-stack developer exploring AI, security, and useful little ideas. Away from the keyboard: photography, biking, and one more game of chess."}),Y.jsx("div",{className:"socials",children:vT.map(F=>Y.jsx("a",{href:F.url,target:"_blank",rel:"noopener noreferrer","aria-label":F.name,title:F.name,children:Y.jsx(F.icon,{size:19})},F.name))})]}),c&&Y.jsxs("aside",{id:"destinations",className:"destination-panel destinations-panel","aria-label":"All destinations",children:[Y.jsxs("div",{className:"panel-top",children:[Y.jsx("span",{children:"CHOOSE YOUR NEXT WORLD"}),Y.jsx("button",{className:"icon-button","aria-label":"Close destinations",onClick:()=>d(!1),children:Y.jsx(Bd,{size:17})})]}),Y.jsxs("h2",{children:["Star atlas",Y.jsx("span",{children:"."})]}),Y.jsxs("p",{className:"atlas-intro",children:[Hi.length," small worlds. A few big ideas.",Y.jsx("br",{}),"Choose a destination and follow your curiosity."]}),Y.jsx("div",{className:"atlas-grid",children:Hi.map((F,H)=>Y.jsxs("div",{className:"atlas-row",children:[Y.jsxs("button",{onClick:()=>g(H),children:[Y.jsx("span",{className:`mini-planet ${F.style}`}),Y.jsxs("span",{className:"atlas-world-copy",children:[Y.jsxs("span",{className:"atlas-index",children:["WORLD ",F.number]}),Y.jsx("strong",{children:F.name}),Y.jsx("small",{children:F.category})]}),Y.jsx(Zw,{size:16})]}),Y.jsx("a",{href:F.url,target:"_blank",rel:"noopener noreferrer","aria-label":`Open ${F.name} in new tab`,children:Y.jsx(ou,{size:17})})]},F.name))})]}),Y.jsxs("footer",{className:"flight-deck",children:[O?Y.jsxs("div",{className:"approach",children:[Y.jsxs("div",{children:[Y.jsxs("strong",{style:{color:O.color},children:[R?"Approaching":"Nearby"," ",O.name]}),Y.jsx("p",{children:_T[G]})]}),R?L:Y.jsxs("button",{className:"back-explore visit-world",onClick:()=>g(G),children:["Visit it ",Y.jsx(Kf,{size:14})]})]}):Y.jsxs(Y.Fragment,{children:[Y.jsxs("div",{className:"pilot-info",children:[Y.jsx("span",{className:"pilot-icon",children:Y.jsx(mT,{size:19})}),Y.jsxs("div",{children:[Y.jsx("span",{children:"YOUR SHIP, YOUR JOURNEY"}),Y.jsx("strong",{children:v?"Cruising through the cosmos":"A good place to get a little lost."})]})]}),Y.jsxs("div",{className:"flight-controls",children:[Y.jsxs("span",{className:"key-group",children:[Y.jsx("kbd",{children:"W"}),Y.jsx("kbd",{children:"A"}),Y.jsx("kbd",{children:"S"}),Y.jsx("kbd",{children:"D"})]}),Y.jsx("span",{children:M?"to fly · Z down · C up · Esc reset":"to fly · Esc reset"}),Y.jsx("span",{className:"control-divider"}),Y.jsx(iT,{size:15}),Y.jsx("span",{children:"drag to orbit · scroll to zoom"})]})]}),Y.jsxs("button",{className:`atlas-toggle ${c?"active":""}`,onClick:()=>{d(!c),e(null),p(!1)},"aria-expanded":c,children:[Y.jsx(hT,{size:17}),Y.jsx("span",{children:"Star atlas"}),Y.jsx("span",{className:"atlas-count",children:X})]})]}),Y.jsx("div",{className:"mobile-controls",role:"group","aria-label":"Ship direction controls",children:[{k:"arrowleft",icon:$f,label:M?"Turn left":"Fly left"},{k:"arrowup",icon:n0,label:M?"Forward":"Fly up"},{k:"arrowdown",icon:t0,label:M?"Reverse":"Fly down"},{k:"arrowright",icon:Kf,label:M?"Turn right":"Fly right"},...M?[{k:"c",icon:n0,label:"Ascend"},{k:"z",icon:t0,label:"Descend"}]:[]].map(({k:F,icon:H,label:ne})=>Y.jsxs("button",{className:"pad-"+F,"aria-label":ne,onPointerDown:re=>{re.currentTarget.setPointerCapture(re.pointerId),P.current=null,N.current.add(F)},onLostPointerCapture:()=>N.current.delete(F),onPointerUp:()=>N.current.delete(F),onPointerCancel:()=>N.current.delete(F),onContextMenu:re=>re.preventDefault(),children:[Y.jsx(H,{size:20}),F==="z"?"Down":F==="c"?"Up":null]},F))}),Y.jsxs("div",{className:"bottom-line",children:[Y.jsx("span",{children:"BUILT BY ABHISHEK DVS"}),Y.jsxs("span",{children:[Y.jsx(tT,{size:11})," MADE OF CODE & CURIOSITY"]}),Y.jsx("span",{children:"TAKE YOUR TIME. THERE'S SPACE."})]}),Y.jsx("div",{className:"sr-only",role:"status","aria-live":"polite",children:R?`${o?"Arrived at":"Traveling to"} ${R.name}`:""})]})}zv.createRoot(document.getElementById("root")).render(Y.jsx(en.StrictMode,{children:Y.jsx(yT,{})}));
