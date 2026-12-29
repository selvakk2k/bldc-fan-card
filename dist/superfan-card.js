function t(t,e,s,i){var o,r=arguments.length,n=r<3?e:null===i?i=Object.getOwnPropertyDescriptor(e,s):i;if("object"==typeof Reflect&&"function"==typeof Reflect.decorate)n=Reflect.decorate(t,e,s,i);else for(var a=t.length-1;a>=0;a--)(o=t[a])&&(n=(r<3?o(n):r>3?o(e,s,n):o(e,s))||n);return r>3&&n&&Object.defineProperty(e,s,n),n}"function"==typeof SuppressedError&&SuppressedError;
/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e=globalThis,s=e.ShadowRoot&&(void 0===e.ShadyCSS||e.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,i=Symbol(),o=new WeakMap;let r=class{constructor(t,e,s){if(this._$cssResult$=!0,s!==i)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if(s&&void 0===t){const s=void 0!==e&&1===e.length;s&&(t=o.get(e)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),s&&o.set(e,t))}return t}toString(){return this.cssText}};const n=s?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return(t=>new r("string"==typeof t?t:t+"",void 0,i))(e)})(t):t,{is:a,defineProperty:c,getOwnPropertyDescriptor:l,getOwnPropertyNames:d,getOwnPropertySymbols:h,getPrototypeOf:p}=Object,u=globalThis,f=u.trustedTypes,g=f?f.emptyScript:"",m=u.reactiveElementPolyfillSupport,b=(t,e)=>t,v={toAttribute(t,e){switch(e){case Boolean:t=t?g:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t)}return t},fromAttribute(t,e){let s=t;switch(e){case Boolean:s=null!==t;break;case Number:s=null===t?null:Number(t);break;case Object:case Array:try{s=JSON.parse(t)}catch(t){s=null}}return s}},_=(t,e)=>!a(t,e),x={attribute:!0,type:String,converter:v,reflect:!1,useDefault:!1,hasChanged:_};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */Symbol.metadata??=Symbol("metadata"),u.litPropertyMetadata??=new WeakMap;let $=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=x){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const s=Symbol(),i=this.getPropertyDescriptor(t,s,e);void 0!==i&&c(this.prototype,t,i)}}static getPropertyDescriptor(t,e,s){const{get:i,set:o}=l(this.prototype,t)??{get(){return this[e]},set(t){this[e]=t}};return{get:i,set(e){const r=i?.call(this);o?.call(this,e),this.requestUpdate(t,r,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??x}static _$Ei(){if(this.hasOwnProperty(b("elementProperties")))return;const t=p(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(b("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(b("properties"))){const t=this.properties,e=[...d(t),...h(t)];for(const s of e)this.createProperty(s,t[s])}const t=this[Symbol.metadata];if(null!==t){const e=litPropertyMetadata.get(t);if(void 0!==e)for(const[t,s]of e)this.elementProperties.set(t,s)}this._$Eh=new Map;for(const[t,e]of this.elementProperties){const s=this._$Eu(t,e);void 0!==s&&this._$Eh.set(s,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const s=new Set(t.flat(1/0).reverse());for(const t of s)e.unshift(n(t))}else void 0!==t&&e.push(n(t));return e}static _$Eu(t,e){const s=e.attribute;return!1===s?void 0:"string"==typeof s?s:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(t=>t(this))}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.()}removeController(t){this._$EO?.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const s of e.keys())this.hasOwnProperty(s)&&(t.set(s,this[s]),delete this[s]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return((t,i)=>{if(s)t.adoptedStyleSheets=i.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(const s of i){const i=document.createElement("style"),o=e.litNonce;void 0!==o&&i.setAttribute("nonce",o),i.textContent=s.cssText,t.appendChild(i)}})(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(t=>t.hostConnected?.())}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach(t=>t.hostDisconnected?.())}attributeChangedCallback(t,e,s){this._$AK(t,s)}_$ET(t,e){const s=this.constructor.elementProperties.get(t),i=this.constructor._$Eu(t,s);if(void 0!==i&&!0===s.reflect){const o=(void 0!==s.converter?.toAttribute?s.converter:v).toAttribute(e,s.type);this._$Em=t,null==o?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(t,e){const s=this.constructor,i=s._$Eh.get(t);if(void 0!==i&&this._$Em!==i){const t=s.getPropertyOptions(i),o="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:v;this._$Em=i;const r=o.fromAttribute(e,t.type);this[i]=r??this._$Ej?.get(i)??r,this._$Em=null}}requestUpdate(t,e,s,i=!1,o){if(void 0!==t){const r=this.constructor;if(!1===i&&(o=this[t]),s??=r.getPropertyOptions(t),!((s.hasChanged??_)(o,e)||s.useDefault&&s.reflect&&o===this._$Ej?.get(t)&&!this.hasAttribute(r._$Eu(t,s))))return;this.C(t,e,s)}!1===this.isUpdatePending&&(this._$ES=this._$EP())}C(t,e,{useDefault:s,reflect:i,wrapped:o},r){s&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??e??this[t]),!0!==o||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||s||(e=void 0),this._$AL.set(t,e)),!0===i&&this._$Em!==t&&(this._$Eq??=new Set).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,e]of this._$Ep)this[t]=e;this._$Ep=void 0}const t=this.constructor.elementProperties;if(t.size>0)for(const[e,s]of t){const{wrapped:t}=s,i=this[e];!0!==t||this._$AL.has(e)||void 0===i||this.C(e,void 0,s,i)}}let t=!1;const e=this._$AL;try{t=this.shouldUpdate(e),t?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(e){throw t=!1,this._$EM(),e}t&&this._$AE(e)}willUpdate(t){}_$AE(t){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(t){}firstUpdated(t){}};$.elementStyles=[],$.shadowRootOptions={mode:"open"},$[b("elementProperties")]=new Map,$[b("finalized")]=new Map,m?.({ReactiveElement:$}),(u.reactiveElementVersions??=[]).push("2.1.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const y=globalThis,w=t=>t,A=y.trustedTypes,S=A?A.createPolicy("lit-html",{createHTML:t=>t}):void 0,k="$lit$",C=`lit$${Math.random().toFixed(9).slice(2)}$`,P="?"+C,E=`<${P}>`,T=document,D=()=>T.createComment(""),z=t=>null===t||"object"!=typeof t&&"function"!=typeof t,L=Array.isArray,M="[ \t\n\f\r]",O=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,H=/-->/g,j=/>/g,N=RegExp(`>|${M}(?:([^\\s"'>=/]+)(${M}*=${M}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),U=/'/g,R=/"/g,I=/^(?:script|style|textarea|title)$/i,B=(t=>(e,...s)=>({_$litType$:t,strings:e,values:s}))(1),F=Symbol.for("lit-noChange"),W=Symbol.for("lit-nothing"),q=new WeakMap,G=T.createTreeWalker(T,129);function V(t,e){if(!L(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==S?S.createHTML(e):e}const J=(t,e)=>{const s=t.length-1,i=[];let o,r=2===e?"<svg>":3===e?"<math>":"",n=O;for(let e=0;e<s;e++){const s=t[e];let a,c,l=-1,d=0;for(;d<s.length&&(n.lastIndex=d,c=n.exec(s),null!==c);)d=n.lastIndex,n===O?"!--"===c[1]?n=H:void 0!==c[1]?n=j:void 0!==c[2]?(I.test(c[2])&&(o=RegExp("</"+c[2],"g")),n=N):void 0!==c[3]&&(n=N):n===N?">"===c[0]?(n=o??O,l=-1):void 0===c[1]?l=-2:(l=n.lastIndex-c[2].length,a=c[1],n=void 0===c[3]?N:'"'===c[3]?R:U):n===R||n===U?n=N:n===H||n===j?n=O:(n=N,o=void 0);const h=n===N&&t[e+1].startsWith("/>")?" ":"";r+=n===O?s+E:l>=0?(i.push(a),s.slice(0,l)+k+s.slice(l)+C+h):s+C+(-2===l?e:h)}return[V(t,r+(t[s]||"<?>")+(2===e?"</svg>":3===e?"</math>":"")),i]};class K{constructor({strings:t,_$litType$:e},s){let i;this.parts=[];let o=0,r=0;const n=t.length-1,a=this.parts,[c,l]=J(t,e);if(this.el=K.createElement(c,s),G.currentNode=this.el.content,2===e||3===e){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes)}for(;null!==(i=G.nextNode())&&a.length<n;){if(1===i.nodeType){if(i.hasAttributes())for(const t of i.getAttributeNames())if(t.endsWith(k)){const e=l[r++],s=i.getAttribute(t).split(C),n=/([.?@])?(.*)/.exec(e);a.push({type:1,index:o,name:n[2],strings:s,ctor:"."===n[1]?tt:"?"===n[1]?et:"@"===n[1]?st:X}),i.removeAttribute(t)}else t.startsWith(C)&&(a.push({type:6,index:o}),i.removeAttribute(t));if(I.test(i.tagName)){const t=i.textContent.split(C),e=t.length-1;if(e>0){i.textContent=A?A.emptyScript:"";for(let s=0;s<e;s++)i.append(t[s],D()),G.nextNode(),a.push({type:2,index:++o});i.append(t[e],D())}}}else if(8===i.nodeType)if(i.data===P)a.push({type:2,index:o});else{let t=-1;for(;-1!==(t=i.data.indexOf(C,t+1));)a.push({type:7,index:o}),t+=C.length-1}o++}}static createElement(t,e){const s=T.createElement("template");return s.innerHTML=t,s}}function Y(t,e,s=t,i){if(e===F)return e;let o=void 0!==i?s._$Co?.[i]:s._$Cl;const r=z(e)?void 0:e._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),void 0===r?o=void 0:(o=new r(t),o._$AT(t,s,i)),void 0!==i?(s._$Co??=[])[i]=o:s._$Cl=o),void 0!==o&&(e=Y(t,o._$AS(t,e.values),o,i)),e}class Z{constructor(t,e){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:e},parts:s}=this._$AD,i=(t?.creationScope??T).importNode(e,!0);G.currentNode=i;let o=G.nextNode(),r=0,n=0,a=s[0];for(;void 0!==a;){if(r===a.index){let e;2===a.type?e=new Q(o,o.nextSibling,this,t):1===a.type?e=new a.ctor(o,a.name,a.strings,this,t):6===a.type&&(e=new it(o,this,t)),this._$AV.push(e),a=s[++n]}r!==a?.index&&(o=G.nextNode(),r++)}return G.currentNode=T,i}p(t){let e=0;for(const s of this._$AV)void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,e),e+=s.strings.length-2):s._$AI(t[e])),e++}}class Q{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,e,s,i){this.type=2,this._$AH=W,this._$AN=void 0,this._$AA=t,this._$AB=e,this._$AM=s,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode;const e=this._$AM;return void 0!==e&&11===t?.nodeType&&(t=e.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,e=this){t=Y(this,t,e),z(t)?t===W||null==t||""===t?(this._$AH!==W&&this._$AR(),this._$AH=W):t!==this._$AH&&t!==F&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):(t=>L(t)||"function"==typeof t?.[Symbol.iterator])(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==W&&z(this._$AH)?this._$AA.nextSibling.data=t:this.T(T.createTextNode(t)),this._$AH=t}$(t){const{values:e,_$litType$:s}=t,i="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=K.createElement(V(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===i)this._$AH.p(e);else{const t=new Z(i,this),s=t.u(this.options);t.p(e),this.T(s),this._$AH=t}}_$AC(t){let e=q.get(t.strings);return void 0===e&&q.set(t.strings,e=new K(t)),e}k(t){L(this._$AH)||(this._$AH=[],this._$AR());const e=this._$AH;let s,i=0;for(const o of t)i===e.length?e.push(s=new Q(this.O(D()),this.O(D()),this,this.options)):s=e[i],s._$AI(o),i++;i<e.length&&(this._$AR(s&&s._$AB.nextSibling,i),e.length=i)}_$AR(t=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);t!==this._$AB;){const e=w(t).nextSibling;w(t).remove(),t=e}}setConnected(t){void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t))}}class X{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,e,s,i,o){this.type=1,this._$AH=W,this._$AN=void 0,this.element=t,this.name=e,this._$AM=i,this.options=o,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=W}_$AI(t,e=this,s,i){const o=this.strings;let r=!1;if(void 0===o)t=Y(this,t,e,0),r=!z(t)||t!==this._$AH&&t!==F,r&&(this._$AH=t);else{const i=t;let n,a;for(t=o[0],n=0;n<o.length-1;n++)a=Y(this,i[s+n],e,n),a===F&&(a=this._$AH[n]),r||=!z(a)||a!==this._$AH[n],a===W?t=W:t!==W&&(t+=(a??"")+o[n+1]),this._$AH[n]=a}r&&!i&&this.j(t)}j(t){t===W?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"")}}class tt extends X{constructor(){super(...arguments),this.type=3}j(t){this.element[this.name]=t===W?void 0:t}}class et extends X{constructor(){super(...arguments),this.type=4}j(t){this.element.toggleAttribute(this.name,!!t&&t!==W)}}class st extends X{constructor(t,e,s,i,o){super(t,e,s,i,o),this.type=5}_$AI(t,e=this){if((t=Y(this,t,e,0)??W)===F)return;const s=this._$AH,i=t===W&&s!==W||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,o=t!==W&&(s===W||i);i&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,t),this._$AH=t}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t)}}class it{constructor(t,e,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=e,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(t){Y(this,t)}}const ot=y.litHtmlPolyfillSupport;ot?.(K,Q),(y.litHtmlVersions??=[]).push("3.3.3");const rt=globalThis;
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */class nt extends ${constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=((t,e,s)=>{const i=s?.renderBefore??e;let o=i._$litPart$;if(void 0===o){const t=s?.renderBefore??null;i._$litPart$=o=new Q(e.insertBefore(D(),t),t,void 0,s??{})}return o._$AI(t),o})(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return F}}nt._$litElement$=!0,nt.finalized=!0,rt.litElementHydrateSupport?.({LitElement:nt});const at=rt.litElementPolyfillSupport;at?.({LitElement:nt}),(rt.litElementVersions??=[]).push("4.2.2");
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const ct={attribute:!0,type:String,converter:v,reflect:!1,hasChanged:_},lt=(t=ct,e,s)=>{const{kind:i,metadata:o}=s;let r=globalThis.litPropertyMetadata.get(o);if(void 0===r&&globalThis.litPropertyMetadata.set(o,r=new Map),"setter"===i&&((t=Object.create(t)).wrapped=!0),r.set(s.name,t),"accessor"===i){const{name:i}=s;return{set(s){const o=e.get.call(this);e.set.call(this,s),this.requestUpdate(i,o,t,!0,s)},init(e){return void 0!==e&&this.C(i,void 0,t,e),e}}}if("setter"===i){const{name:i}=s;return function(s){const o=this[i];e.call(this,s),this.requestUpdate(i,o,t,!0,s)}}throw Error("Unsupported decorator location: "+i)};
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function dt(t){return(e,s)=>"object"==typeof s?lt(t,e,s):((t,e,s)=>{const i=e.hasOwnProperty(s);return e.constructor.createProperty(s,t),i?Object.getOwnPropertyDescriptor(e,s):void 0})(t,e,s)}
/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function ht(t){return dt({...t,state:!0,attribute:!1})}const pt=((t,...e)=>{const s=1===t.length?t[0]:e.reduce((e,s,i)=>e+(t=>{if(!0===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[i+1],t[0]);return new r(s,t,i)})`
  /* ──────────────────────────────────────────────────────────
     Default Token Layer (Standard Home Assistant)
     ────────────────────────────────────────────────────────── */
  :host {
    display: block;
    --sf-accent:            var(--primary-color, #7c4dff);

    /* Surfaces - color-mix ensures deep contrast in both light & dark themes */
    --sf-bg:                var(--ha-card-background, var(--card-background-color, var(--lovelace-background)));
    --sf-surface:           color-mix(in srgb, var(--primary-text-color, #000) 10%, var(--ha-card-background, var(--card-background-color, #fff)));
    --sf-surface-hover:     color-mix(in srgb, var(--primary-text-color, #000) 18%, var(--sf-surface));
    --sf-border:            color-mix(in srgb, var(--primary-text-color, #000) 24%, transparent);

    /* Text */
    --sf-text:              var(--primary-text-color, #111111);
    --sf-text-2:            color-mix(in srgb, var(--primary-text-color, #000) 80%, transparent);
    --sf-on-accent:         var(--text-primary-color, var(--sf-bg));

    /* Active state */
    --sf-active-bg:         color-mix(in srgb, var(--sf-accent) 22%, var(--sf-surface));
    --sf-active-border:     color-mix(in srgb, var(--sf-accent) 75%, transparent);
  }

  /* ──────────────────────────────────────────────────────────
     Material You Token Layer (Activated via Config)
     ────────────────────────────────────────────────────────── */
  :host([theme="material_you"]) {
    --sf-accent:            var(--md-sys-color-primary, var(--primary-color, #7c4dff));

    --sf-bg:                var(--md-sys-color-surface-variant, var(--md-sys-color-surface, var(--ha-card-background, var(--card-background-color, var(--lovelace-background)))));
    --sf-surface:           var(--md-sys-color-surface, color-mix(in srgb, var(--primary-text-color, #000) 10%, var(--ha-card-background, var(--card-background-color, #fff))));
    --sf-surface-hover:     color-mix(in srgb, var(--md-sys-color-on-surface, var(--sf-text)) 18%, var(--sf-surface));
    --sf-border:            var(--md-sys-color-outline-variant, var(--md-sys-color-outline, color-mix(in srgb, var(--primary-text-color, #000) 24%, transparent)));

    /* Text */
    --sf-text:              var(--md-sys-color-on-surface, var(--primary-text-color, #111111));
    --sf-text-2:            var(--md-sys-color-on-surface-variant, color-mix(in srgb, var(--primary-text-color, #000) 80%, transparent));
    --sf-on-accent:         var(--md-sys-color-on-primary, var(--text-primary-color, var(--sf-bg)));

    /* Active state */
    --sf-active-bg:         var(--md-sys-color-secondary-container, color-mix(in srgb, var(--sf-accent) 22%, var(--sf-surface)));
    --sf-active-border:     var(--md-sys-color-secondary, color-mix(in srgb, var(--sf-accent) 75%, transparent));
  }

  ha-card {
    background: var(--sf-bg, var(--ha-card-background, var(--card-background-color, #1e1e24)));
    border: 1px solid var(--sf-border);
    border-radius: var(--ha-card-border-radius, 18px);
    padding: 20px 18px 18px;
    box-shadow: var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, 0.15));
    box-sizing: border-box;
    font-family: var(--paper-font-body1_-_font-family, inherit);
    color: var(--sf-text);
    overflow: hidden;
  }

  /* ── Card Header ── */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 18px;
  }
  .header-left {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .title-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .header-icon {
    --mdc-icon-size: 22px;
    color: var(--sf-accent);
  }
  .title {
    font-size: 1.05rem;
    font-weight: 700;
    line-height: 1.2;
  }
  .subtitle {
    font-size: 0.78rem;
    font-weight: 600;
    color: var(--sf-text-2);
  }
  .header-right {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .collapse-btn {
    width: 40px; height: 40px; border-radius: 50%;
    border: 1px solid var(--sf-border); cursor: pointer; display: flex; align-items: center; justify-content: center;
    background: var(--sf-surface); color: var(--sf-text-2);
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    outline: none;
  }
  .collapse-btn:hover { background: var(--sf-surface-hover); color: var(--sf-text); }

  .power-btn {
    width: 40px; height: 40px; border-radius: 50%;
    border: 1px solid var(--sf-border); cursor: pointer; display: flex; align-items: center; justify-content: center;
    background: var(--sf-surface); color: var(--sf-text);
    transition: all 0.25s cubic-bezier(0.4, 0, 0.2, 1);
    outline: none;
  }
  .power-btn:hover { background: var(--sf-surface-hover); }
  .power-btn.disabled { opacity: 0.5; cursor: not-allowed; }
  .power-btn.on {
    background: var(--sf-accent);
    color: var(--sf-on-accent, #ffffff);
    border-color: var(--sf-accent);
    box-shadow: 0 4px 14px color-mix(in srgb, var(--sf-accent) 40%, transparent);
  }

  /* ── Body Layout ── */
  .body-container {
    display: flex;
    gap: 16px;
    align-items: stretch;
  }

  /* ── Left Column: Speed Selector ── */
  .vertical-selector {
    display: flex;
    flex-direction: column;
    gap: 4px;
    width: 76px;
    flex-shrink: 0;
    align-self: flex-start;
    background: rgba(128, 128, 128, 0.08);
    border: 1px solid var(--sf-border);
    border-radius: 16px;
    padding: 4px;
    box-sizing: border-box;
  }

  .speed-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    padding: 10px 4px;
    border-radius: 10px;
    border: none;
    background: transparent;
    color: var(--sf-text-2);
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    outline: none;
  }
  .speed-btn:hover:not(.disabled) {
    background: rgba(128, 128, 128, 0.12);
    color: var(--sf-text);
  }
  .speed-btn.disabled {
    opacity: 0.4;
    pointer-events: none;
  }
  .speed-btn ha-icon {
    --mdc-icon-size: 18px;
  }
  .speed-btn.active {
    background: var(--sf-accent);
    color: var(--sf-on-accent, #ffffff);
    font-weight: 700;
    box-shadow: 0 0 16px color-mix(in srgb, var(--sf-accent) 55%, transparent), 0 2px 8px color-mix(in srgb, var(--sf-accent) 35%, transparent);
  }

  /* ── Right Column: Presets ── */
  .presets-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 0;
  }

  .section-label {
    font-size: 0.72rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: var(--sf-text-2);
  }

  .pill-grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    width: 100%;
  }

  .pill-btn {
    flex: 1 1 calc(50% - 8px);
    min-width: 90px;
    height: 40px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 6px;
    padding: 0 10px;
    border-radius: 12px;
    border: 1px solid var(--sf-border);
    background: var(--sf-surface);
    color: var(--sf-text);
    font-size: 0.8rem;
    font-weight: 600;
    cursor: pointer;
    white-space: nowrap;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
    box-sizing: border-box;
    overflow: hidden;
  }
  .pill-btn:hover:not(.disabled) {
    background: var(--sf-surface-hover);
    border-color: color-mix(in srgb, var(--sf-accent) 40%, var(--sf-border));
  }
  .pill-btn.disabled {
    opacity: 0.38;
    cursor: not-allowed;
  }
  .pill-btn ha-icon {
    --mdc-icon-size: 16px;
    flex-shrink: 0;
  }
  .pill-btn span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    text-align: center;
    max-width: 100%;
  }

  .pill-btn.active {
    background: var(--sf-active-bg, color-mix(in srgb, var(--sf-accent) 15%, transparent));
    border-color: var(--sf-active-border, var(--sf-accent));
    color: var(--sf-accent);
    font-weight: 700;
    box-shadow: 0 2px 8px color-mix(in srgb, var(--sf-accent) 25%, transparent);
  }

  /* ── Telemetry & Connection Footer ── */
  .footer-telemetry-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 16px;
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--sf-border);
    font-size: 0.76rem;
    color: var(--sf-text-2);
  }
  .connection-status-pill {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.76rem;
    color: var(--sf-text-2);
  }
  .status-dot {
    width: 7px;
    height: 7px;
    border-radius: 50%;
    background: #e74c3c;
    flex-shrink: 0;
  }
  .status-dot.online {
    background: #2ecc71;
    box-shadow: 0 0 6px rgba(46, 204, 113, 0.5);
  }

  /* ──────────────────────────────────────────────────────────
     Google Home / Material Design 3 Full Layout
     ────────────────────────────────────────────────────────── */
  .gh-full-card {
    background: var(--sf-bg, var(--ha-card-background, var(--card-background-color, #1e1e24)));
    border-radius: 28px;
    border: none;
    box-shadow: none;
    padding: 16px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .gh-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .gh-header-left {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .gh-icon {
    --mdc-icon-size: 22px;
    color: var(--sf-text-2);
  }
  .gh-title {
    font-size: 1.1rem;
    font-weight: 500;
    color: var(--sf-text);
  }
  .gh-power-btn {
    width: 44px; height: 44px; border-radius: 50%;
    display: flex; align-items: center; justify-content: center;
    background: transparent; border: none; color: var(--sf-text-2);
    cursor: pointer; transition: 0.2s ease; outline: none;
  }
  .gh-power-btn:hover { background: rgba(128, 128, 128, 0.15); }
  .gh-power-btn.disabled { opacity: 0.4; cursor: not-allowed; }
  .gh-power-btn.on {
    background: var(--sf-active-bg);
    color: var(--sf-accent);
  }

  .gh-center {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 12px 0 6px 0;
  }
  .gh-value-large {
    font-size: 5rem;
    font-weight: 400;
    color: var(--sf-text);
    line-height: 1.1;
    text-align: center;
    max-width: 100%;
    word-break: break-word;
  }
  .gh-subtitle-large {
    font-size: 0.95rem;
    font-weight: 500;
    color: var(--sf-text-2);
    margin-top: 4px;
    text-align: center;
  }

  /* ── Google Home Stepper Action Row ── */
  .gh-action-row {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 48px;
    padding: 6px 0 12px 0;
  }
  .gh-circular-btn {
    width: 72px;
    height: 72px;
    border-radius: 50%;
    background: rgba(128, 128, 128, 0.15);
    border: none;
    color: var(--sf-text);
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: 0.2s ease;
    --mdc-icon-size: 32px;
    outline: none;
  }
  .gh-circular-btn:hover:not(:disabled) {
    background: rgba(128, 128, 128, 0.25);
  }
  .gh-circular-btn:disabled, .gh-circular-btn.disabled {
    opacity: 0.3;
    cursor: not-allowed;
  }

  /* ── Custom Dropdown Selectors ── */
  .gh-select-container {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding-top: 4px;
  }
  .gh-select-wrapper {
    flex: 1 1 calc(33.3% - 8px);
    min-width: 100px;
    position: relative;
  }
  .gh-select-wrapper.active {
    z-index: 100;
  }
  .gh-custom-select {
    width: 100%;
    background: rgba(128, 128, 128, 0.15);
    border-radius: 20px;
    border: none;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 14px;
    color: var(--sf-text);
    font-size: 0.88rem;
    font-weight: 500;
    font-family: inherit;
    cursor: pointer;
    user-select: none;
    outline: none;
    transition: background 0.2s ease;
  }
  .gh-custom-select:hover:not(:disabled) {
    background: rgba(128, 128, 128, 0.22);
  }
  .gh-custom-select:disabled, .gh-custom-select.disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }
  .gh-custom-select span, .gh-custom-select ha-icon {
    pointer-events: none;
  }
  .gh-custom-select ha-icon {
    color: var(--sf-text-2);
    --mdc-icon-size: 18px;
  }
  .gh-dropdown-menu {
    position: absolute;
    bottom: calc(100% + 8px);
    left: 0;
    width: 100%;
    background: var(--sf-surface);
    border: 1px solid var(--sf-border);
    border-radius: 16px;
    overflow: hidden;
    z-index: 10;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.35);
    display: flex;
    flex-direction: column;
  }
  .gh-dropdown-item {
    width: 100%;
    text-align: left;
    border: none;
    background: transparent;
    font-family: inherit;
    padding: 10px 14px;
    font-size: 0.88rem;
    color: var(--sf-text);
    transition: 0.15s ease;
    cursor: pointer;
    outline: none;
  }
  .gh-dropdown-item:hover {
    background: rgba(128, 128, 128, 0.12);
  }
  .gh-dropdown-item.active {
    color: var(--sf-accent);
    background: var(--sf-active-bg);
    font-weight: 600;
  }

  /* ── Extra Action Chips ── */
  .gh-extra-chips {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 8px;
    padding-top: 4px;
  }
  .gh-chip {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    gap: 6px;
    padding: 6px 12px;
    border-radius: 16px;
    background: rgba(128, 128, 128, 0.15);
    border: none;
    color: var(--sf-text);
    font-size: 0.8rem;
    font-weight: 500;
    cursor: pointer;
    transition: 0.2s ease;
    --mdc-icon-size: 16px;
    outline: none;
    min-width: 0;
  }
  .gh-chip span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    text-align: center;
    max-width: 100%;
  }
  .gh-chip:hover:not(:disabled), .gh-pill:hover {
    background: rgba(128, 128, 128, 0.25);
  }
  .gh-chip.active {
    background: var(--sf-active-bg);
    color: var(--sf-accent);
    font-weight: 600;
  }
  .gh-chip:disabled, .gh-chip.disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  /* ── Compact Views: Classic vs Google Home ── */
  .compact-card {
    cursor: pointer;
    transition: all 0.2s ease;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  /* Classic Compact */
  .compact-card.classic {
    border-radius: 16px;
    border: 1px solid var(--sf-border);
    background: var(--sf-bg);
    padding: 16px;
  }
  .compact-card.classic .compact-icon-btn {
    width: 38px; height: 38px; border-radius: 10px;
    border: 1px solid var(--sf-border); cursor: pointer; display: flex; align-items: center; justify-content: center;
    background: var(--sf-surface); color: var(--sf-text);
    transition: all 0.2s ease; flex-shrink: 0;
  }
  .compact-card.classic .compact-icon-btn.on {
    background: var(--sf-accent);
    color: var(--sf-on-accent);
    border-color: var(--sf-accent);
    box-shadow: 0 4px 14px color-mix(in srgb, var(--sf-accent) 40%, transparent);
  }
  .compact-card.classic .compact-action-btn {
    width: 38px; height: 38px; border-radius: 10px;
    border: 1px solid var(--sf-border); cursor: pointer; display: flex; align-items: center; justify-content: center;
    background: var(--sf-surface); color: var(--sf-text);
    transition: all 0.2s ease;
  }
  .compact-card.classic .compact-value {
    font-size: 2.4rem;
    font-weight: 800;
    color: var(--sf-text);
  }

  /* Google Home Compact */
  .compact-card.google-home {
    background: var(--sf-bg, var(--ha-card-background, var(--card-background-color, #1e1e24)));
    border-radius: 28px;
    border: none;
    box-shadow: none;
    padding: 16px;
  }
  .compact-card.google-home .compact-icon-btn {
    width: 40px; height: 40px; border-radius: 50%;
    border: none; cursor: pointer; display: flex; align-items: center; justify-content: center;
    background: rgba(128, 128, 128, 0.15); color: var(--sf-text-2);
    transition: all 0.2s ease; flex-shrink: 0;
  }
  .compact-card.google-home .compact-icon-btn.on {
    background: var(--sf-active-bg);
    color: var(--sf-accent);
  }
  .compact-card.google-home .compact-action-btn {
    width: 40px; height: 40px; border-radius: 50%;
    border: none; cursor: pointer; display: flex; align-items: center; justify-content: center;
    background: rgba(128, 128, 128, 0.15); color: var(--sf-text);
    transition: all 0.2s ease;
  }
  .compact-card.google-home .compact-value {
    font-size: 2.5rem;
    font-weight: 400;
    color: var(--sf-text);
  }

  .compact-header {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .compact-title {
    font-size: 1rem;
    font-weight: 600;
    flex: 1;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .compact-chevron {
    color: var(--sf-text-2);
  }
  .compact-center {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .compact-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 4px;
  }
  .compact-icon-btn:hover { background: var(--sf-surface-hover); }
  .compact-icon-btn.disabled { opacity: 0.4; cursor: not-allowed; }
  .compact-action-btn:hover { background: var(--sf-surface-hover); }
  .compact-action-btn:disabled, .compact-action-btn.disabled { opacity: 0.3; cursor: not-allowed; }
  .compact-subtitle {
    font-size: 0.82rem;
    font-weight: 500;
    color: var(--sf-text-2);
  }
`,ut={type:"superfan-card",name:"Indian BLDC Fan Card",description:"A premium custom Lovelace card for Indian BLDC ceiling fans (Atomberg, Superfan, Orient, Activa, Goldmedal).",preview:!0,domain:"fan",domains:["fan"],documentationURL:"https://github.com/selvakk2k/bldc-fan-card"};window.customCards=window.customCards||[];const ft=window.customCards.findIndex(t=>"superfan-card"===t.type||"custom:superfan-card"===t.type);ft>=0?window.customCards[ft]=ut:window.customCards.push(ut);const gt={Breeze:"Simulates natural gusting wind by modulating motor RPM smoothly",Nature:"Simulates outdoor ambient air currents",Sleep:"Gradually steps down fan speed overnight to prevent chills",Boost:"Operates BLDC motor at maximum RPM for rapid air turnover",Eco:"Optimizes motor duty cycle for ultra-low power consumption","Speed Adjust":"Fine-tune discrete speed levels from the remote control","1 Hr Timer":"Automatically turns off the fan after 1 hour","2 Hr Timer":"Automatically turns off the fan after 2 hours","4 Hr Timer":"Automatically turns off the fan after 4 hours","6 Hr Timer":"Automatically turns off the fan after 6 hours","8 Hr Timer":"Automatically turns off the fan after 8 hours"};let mt=class extends nt{constructor(){super(...arguments),this._expanded=!1,this._ghDropdown=null,this._handleWindowClick=t=>{const e=t.composedPath();this._ghDropdown&&!e.includes(this)&&(this._ghDropdown=null)},this._touchTimer=null,this._isLongPress=!1}connectedCallback(){super.connectedCallback(),window.addEventListener("click",this._handleWindowClick)}disconnectedCallback(){window.removeEventListener("click",this._handleWindowClick),super.disconnectedCallback()}static get styles(){return pt}static getConfigForm(){return{schema:[{name:"entity",required:!0,label:"Fan Entity",selector:{entity:{domain:"fan"}}},{name:"name",label:"Custom Title",selector:{text:{}}},{name:"theme",label:"Theme",selector:{select:{options:[{label:"Default HA Theme",value:"default"},{label:"Material You (Optimized for Material 3 Theme)",value:"material_you"}]}}},{name:"layout",label:"Card Layout",selector:{select:{options:[{label:"Default (Full)",value:"default"},{label:"Compact (Expandable)",value:"compact"}]}}},{name:"full_layout",label:"Full View Style",selector:{select:{options:[{label:"Classic",value:"default"},{label:"Google Home",value:"google_home"}]}}},{name:"",type:"expandable",title:"Theming & Colors",icon:"mdi:palette",schema:[{name:"accent_color",label:"Accent Color",selector:{ui_color:{}}},{name:"main_color",label:"Background Color",selector:{ui_color:{}}}]},{name:"",type:"expandable",title:"Companion Entities (Auto-Discovered if blank)",icon:"mdi:link-variant",schema:[{name:"control_source_sensor",label:"Control Source Sensor",selector:{entity:{domain:"sensor",integration:"superfan_ir"}}},{name:"ir_blaster_sensor",label:"IR Blaster Sensor",selector:{entity:{domain:["binary_sensor","infrared","remote"]}}}]}]}}static getStubConfig(t,e,s){let i="";if(e&&e.length&&(i=e.find(t=>t.startsWith("fan."))||""),!i&&s&&s.length&&(i=s.find(t=>t.startsWith("fan."))||""),!i&&t&&t.states){const e=Object.keys(t.states).filter(t=>t.startsWith("fan."));i=e.find(t=>t.includes("superfan")||t.includes("bldc"))||e[0]||""}return{type:"custom:superfan-card",entity:i}}_handleTouchStart(t){t&&(this._isLongPress=!1,this._touchTimer=setTimeout(()=>{this._isLongPress=!0,this._showToast(t)},500))}_handleTouchEnd(){this._touchTimer&&(clearTimeout(this._touchTimer),this._touchTimer=null)}setConfig(t){if(!t)throw new Error("Invalid configuration");this._config={...t}}updated(t){if(super.updated(t),t.has("_config")){const t=this._config?.theme||"default";this.getAttribute("theme")!==t&&this.setAttribute("theme",t),this._config?.accent_color?(this.style.setProperty("--appliance-accent",this._config.accent_color),this.style.setProperty("--sf-accent",this._config.accent_color)):(this.style.removeProperty("--appliance-accent"),this.style.removeProperty("--sf-accent")),this._config?.main_color?(this.style.setProperty("--appliance-bg",this._config.main_color),this.style.setProperty("--sf-bg",this._config.main_color)):(this.style.removeProperty("--appliance-bg"),this.style.removeProperty("--sf-bg"))}}getCardSize(){return"compact"!==this._config?.layout||this._expanded?4:2}_haptic(t="light"){window.dispatchEvent(new CustomEvent("haptic",{detail:t}))}_sourceIcon(t){const e=(t||"").toLowerCase();return e.includes("remote")?"mdi:remote":e.includes("switch")?"mdi:toggle-switch":e.includes("blaster")||e.includes("failover")||"ir"===e?"mdi:remote-desktop":e.includes("cloud")||"mqtt"===e?"mdi:cloud-check":"mdi:remote-desktop"}_showToast(t){this._haptic("warning"),this.dispatchEvent(new CustomEvent("hass-notification",{bubbles:!0,composed:!0,detail:{message:t}}))}_getEntityId(){if(this._config?.entity)return this._config.entity;if(this.hass?.states){const t=Object.keys(this.hass.states).filter(t=>t.startsWith("fan."));return t.find(t=>t.includes("superfan")||t.includes("bldc"))||t[0]||""}return""}_setSpeed(t){const e=this._getEntityId();e&&(this._haptic("selection"),this.hass.callService("fan","set_percentage",{entity_id:e,percentage:t}))}_toggle(){if(!this.hass||!this._config)return;const t=this._getEntityId();if(!t)return;this._haptic("medium");const e=this.hass.states[t];e&&("off"===e.state?this.hass.callService("fan","turn_on",{entity_id:t}):this.hass.callService("fan","turn_off",{entity_id:t}))}_setPreset(t){const e=this._getEntityId();e&&(this._haptic("light"),this.hass.callService("fan","set_preset_mode",{entity_id:e,preset_mode:t}))}_formatPresetName(t){return t?t.replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase()):""}_formatPresetLabel(t,e="mode"){if(!t)return"";let s=t.replace(/_/g," ").replace(/\b\w/g,t=>t.toUpperCase());return"mode"===e?s=s.replace(/\s+Mode$/i,"").trim():"timer"===e&&(s=s.replace(/\s+Timer$/i,"").trim()),s}_getPresetIcon(t){const e=t.toLowerCase();return e.includes("breeze")?"mdi:weather-windy":e.includes("nature")?"mdi:nature":e.includes("smart")?"mdi:brain":e.includes("speed")?"mdi:swap-vertical":e.includes("eco")?"mdi:leaf":e.includes("wellness")?"mdi:heart-pulse":e.includes("ac")?"mdi:air-conditioner":e.includes("reverse")?"mdi:rotate-left":e.includes("sleep")?"mdi:bed-clock":e.includes("led")||e.includes("light")?"mdi:lightbulb-outline":e.includes("boost")?"mdi:rocket-launch-outline":e.includes("timer")||e.includes("hr")||e.includes("hour")?"mdi:timer-outline":"mdi:fan"}render(){if(!this._config||!this.hass)return null;const t=this._getEntityId(),e=t?this.hass.states[t]:void 0;if(!e)return B`
        <ha-card class="superfan-card">
          <div style="padding: 24px; text-align: center; color: var(--appliance-text-2, #8e8e93);">
            <ha-icon icon="mdi:fan" style="--mdc-icon-size: 40px; margin-bottom: 8px; opacity: 0.6;"></ha-icon>
            <div style="font-weight: 500; font-size: 15px; color: var(--appliance-text-1, var(--primary-text-color, inherit));">BLDC Fan Card</div>
            <div style="font-size: 13px; margin-top: 4px;">
              ${t?B`Entity not found: <code>${t}</code>`:"Please select a BLDC fan entity in the card editor."}
            </div>
          </div>
        </ha-card>
      `;const s=this._config.name||e.attributes.friendly_name||"Fan",i=t.replace(/^fan\./,""),o=this._config.control_source_sensor?this.hass.states[this._config.control_source_sensor]:this.hass.states[`sensor.${i}_last_controlled_via`]||Object.values(this.hass.states).find(t=>t.entity_id.startsWith("sensor.")&&t.entity_id.includes(i)&&t.entity_id.includes("last_controlled_via")),r=this._config.ir_blaster_sensor?this.hass.states[this._config.ir_blaster_sensor]:this.hass.states[`binary_sensor.${i}_ir_blaster_available`]||Object.values(this.hass.states).find(t=>t.entity_id.startsWith("binary_sensor.")&&t.entity_id.includes(i)&&t.entity_id.includes("ir_blaster_available")),n=!r||"on"===r.state,a="unavailable"!==e.state&&"unknown"!==e.state&&n,c="on"===e.state&&a,l=e.attributes.percentage||0,d=e.attributes.preset_mode,h=e.attributes.preset_modes||[],p=e.attributes.percentage_step||100,u=Math.round(100/p),f=o?o.state:null,g=h.filter(t=>!t.toLowerCase().includes("timer")&&!t.toLowerCase().includes("hr")&&!t.toLowerCase().includes("hour")),m=h.filter(t=>t.toLowerCase().includes("timer")||t.toLowerCase().includes("hr")||t.toLowerCase().includes("hour"));let b="";if(this._config.accent_color)if(Array.isArray(this._config.accent_color))b=`rgb(${this._config.accent_color.join(",")})`;else if("string"==typeof this._config.accent_color){const t=this._config.accent_color.toLowerCase();b="primary"===t?"var(--primary-color)":"accent"===t?"var(--accent-color)":/^[a-z-]+$/.test(t)?`var(--${t}-color, ${t})`:t}let v="";if(this._config.main_color)if(Array.isArray(this._config.main_color))v=`rgb(${this._config.main_color.join(",")})`;else if("string"==typeof this._config.main_color){const t=this._config.main_color.toLowerCase();v="primary"===t?"var(--primary-color)":"accent"===t?"var(--accent-color)":/^[a-z-]+$/.test(t)?`var(--${t}-color, ${t})`:t}const _=`${b?`--sf-accent: ${b}; `:""}${v?`--sf-bg: ${v}; `:""}`;return"compact"!==this._config.layout||this._expanded?"google_home"===this._config.full_layout?this._renderGoogleHomeFull(e,s,c,a,l,d,u,g,m,_,o,r):B`
      <ha-card style="${_}">
        <div class="header">
          <div class="header-left">
            <div class="title-row">
              <ha-icon class="header-icon" icon="mdi:fan"></ha-icon>
              <div class="title">${s}</div>
            </div>
            <div class="subtitle">Fan: ${c?d?this._formatPresetName(d):`${l}%`:a?"Off":"Offline"}</div>
          </div>
          <div class="header-right">
            ${"compact"===this._config.layout?B`
              <button
                class="collapse-btn"
                title="Collapse card"
                @click=${()=>this._expanded=!1}
              >
                <ha-icon icon="mdi:chevron-up"></ha-icon>
              </button>
            `:""}
            <button
              class="power-btn ${c?"on":""} ${a?"":"disabled"}"
              title="${a?"Toggle Power":"Device is offline"}"
              @click=${()=>{a?this._toggle():this._showToast("Device is offline")}}
            >
              <ha-icon icon="mdi:power"></ha-icon>
            </button>
          </div>
        </div>

        <div class="body-container">
          <!-- Left Column: Speed Selector -->
          <div class="vertical-selector">
            ${(()=>{const t=this._getSpeedSteps(u),e=c&&!d&&l>0?this._findNearestStepIndex(t,l):-1;return[...t].reverse().map((s,i)=>{const o=t.length-1-i,r=o===e,n=3===u?0===o?"mdi:fan-speed-1":1===o?"mdi:fan-speed-2":"mdi:fan-speed-3":"mdi:fan",c=3===u&&"Med"===s.label?"Medium":s.label,l=3===u?`${c} Speed (${s.pct}%)`:`Speed ${s.label} (${s.pct}%)`;return B`
                  <button
                    class="speed-btn ${r?"active":""} ${a?"":"disabled"}"
                    title="${a?l:"Device is offline"}"
                    @click=${()=>{a?this._setSpeed(s.pct):this._showToast("Device is offline")}}
                  >
                    <ha-icon icon="${n}"></ha-icon>
                    <span>${c}</span>
                  </button>
                `})})()}
          </div>

          <!-- Right Column: Presets -->
          <div class="presets-container">
            ${g.length>0?B`
              <div class="section-label">Modes</div>
              <div class="pill-grid">
                ${g.map(t=>{const e=this._formatPresetLabel(t,"mode"),s=t.toLowerCase().includes("speed adjust"),i=Boolean(d&&"none"!==d&&!d.toLowerCase().includes("speed adjust")),o=gt[e]||gt[t]||"";let r=e;o&&(r+=` — ${o}`),a?c?s&&i&&(r="Deactivate current preset to adjust speed"):r="Turn on fan to activate preset":r="Device is offline";const n=o||r;return B`
                    <button
                      class="pill-btn ${d===t&&c?"active":""} ${!a||!c||s&&i?"disabled":""}"
                      title="${r}"
                      @touchstart=${()=>this._handleTouchStart(n)}
                      @touchend=${()=>this._handleTouchEnd()}
                      @touchcancel=${()=>this._handleTouchEnd()}
                      @click=${e=>{if(this._isLongPress)return this._isLongPress=!1,e.preventDefault(),void e.stopPropagation();a?c?s&&i?this._showToast("Deactivate current preset to adjust speed"):this._setPreset(t):this._showToast("Turn on fan to activate preset"):this._showToast("Device is offline")}}
                    >
                      <ha-icon icon="${this._getPresetIcon(t)}"></ha-icon>
                      <span>${e}</span>
                    </button>
                  `})}
              </div>
            `:""}

            ${m.length>0?B`
              <div class="section-label" style="margin-top: 4px;">Timers</div>
              <div class="pill-grid">
                ${m.map(t=>{const e=this._formatPresetLabel(t,"timer"),s=gt[t]||gt[e]||`Automatically turns off after ${e}`;let i=e;s&&(i+=` — ${s}`),a?c||(i="Turn on fan to set timer"):i="Device is offline";const o=s||i;return B`
                    <button
                      class="pill-btn ${d===t&&c?"active":""} ${a&&c?"":"disabled"}"
                      title="${i}"
                      @touchstart=${()=>this._handleTouchStart(o)}
                      @touchend=${()=>this._handleTouchEnd()}
                      @touchcancel=${()=>this._handleTouchEnd()}
                      @click=${e=>{if(this._isLongPress)return this._isLongPress=!1,e.preventDefault(),void e.stopPropagation();a?c?this._setPreset(t):this._showToast("Turn on fan to set timer"):this._showToast("Device is offline")}}
                    >
                      <ha-icon icon="mdi:timer-outline"></ha-icon>
                      <span>${e}</span>
                    </button>
                  `})}
              </div>
            `:""}

            ${0===h.length?B`
              <div class="section-label">No Presets Available</div>
            `:""}
          </div>
        </div>

        <!-- Telemetry & Connection Footer -->
        ${r||f?B`
          <div class="footer-telemetry-row">
            ${r?B`
              <div class="connection-status-pill">
                <div class="status-dot ${n?"online":""}"></div>
                <span>IR Blaster</span>
              </div>
            `:""}
            ${f?B`
              <div class="connection-status-pill">
                <ha-icon icon="${"IR Remote"===f?"mdi:remote":"Mains Switch"===f?"mdi:toggle-switch":"mdi:remote-desktop"}" style="--mdc-icon-size: 14px;"></ha-icon>
                <span>Last controlled by: ${f}</span>
              </div>
            `:""}
          </div>
        `:""}
      </ha-card>
    `:this._renderCompact(e,s,c,a,l,d,u,_)}_getSpeedSteps(t){if(3===t)return[{label:"Low",pct:33},{label:"Med",pct:66},{label:"High",pct:100}];if(5===t)return[{label:"1",pct:20},{label:"2",pct:40},{label:"3",pct:60},{label:"4",pct:80},{label:"5",pct:100}];if(6===t)return[{label:"1",pct:16},{label:"2",pct:33},{label:"3",pct:50},{label:"4",pct:66},{label:"5",pct:83},{label:"6",pct:100}];if(t>10)return[{label:"20%",pct:20},{label:"40%",pct:40},{label:"60%",pct:60},{label:"80%",pct:80},{label:"100%",pct:100}];const e=t>0?t:3,s=100/e,i=[];for(let t=1;t<=e;t++)i.push({label:`${t}`,pct:Math.floor(t*s)});return i}_renderGoogleHomeFull(t,e,s,i,o,r,n,a,c,l,d,h){const p=s?r?this._formatPresetName(r):`${o}%`:i?"Off":"Offline",u=this._getSpeedSteps(n),f=s&&o>0?this._findNearestStepIndex(u,o):-1,g=f>=0?u[f].label:`${o}%`,m=c.find(t=>r===t),b=r&&!m?r:null,v=h?"on"===h.state:i,_=d?d.state:null;return B`
      <ha-card style="${l}" class="gh-full-card" @click=${()=>this._ghDropdown=null}>
        <!-- Header -->
        <div class="gh-header">
          <div class="gh-header-left">
            <ha-icon class="gh-icon" icon="mdi:fan"></ha-icon>
            <div class="gh-title">${e}</div>
          </div>
          <div style="display: flex; gap: 8px;">
            ${"compact"===this._config.layout?B`
                  <button
                    class="gh-power-btn"
                    title="Collapse card"
                    @click=${t=>{t.stopPropagation(),this._expanded=!1}}
                  >
                    <ha-icon icon="mdi:chevron-up"></ha-icon>
                  </button>
                `:""}
            <button
              class="gh-power-btn ${s?"on":""} ${i?"":"disabled"}"
              title="${i?"Toggle Power":"Device is offline"}"
              @click=${t=>{t.stopPropagation(),i?this._toggle():this._showToast("Device is offline")}}
            >
              <ha-icon icon="mdi:power"></ha-icon>
            </button>
          </div>
        </div>

        <!-- Hero Value -->
        <div class="gh-center">
          <div
            class="gh-value-large"
            style="${p.length>5?"font-size: 2.4rem; padding: 0 8px;":""}"
          >
            ${p}
          </div>
          <div class="gh-subtitle-large">${r?"Active Preset":"Fan Speed"}</div>
        </div>

        <!-- Google Home Dual Stepper Action Row -->
        <div class="gh-action-row">
          <button
            class="gh-circular-btn ${s&&i?"":"disabled"}"
            title="${i?s?f<=0?"Turn fan off":"Decrease speed":"Turn on the fan to decrease speed":"Device is offline"}"
            @click=${t=>{t.stopPropagation(),i?s?f<=0?this._toggle():this._setSpeed(u[f-1].pct):this._showToast("Turn on the fan to decrease speed"):this._showToast("Device is offline")}}
          >
            <ha-icon icon="mdi:minus"></ha-icon>
          </button>
          <button
            class="gh-circular-btn ${!i||s&&f>=u.length-1?"disabled":""}"
            title="${i?s?f>=u.length-1?"Maximum speed reached":"Increase speed":"Turn on fan at low speed":"Device is offline"}"
            @click=${t=>{t.stopPropagation(),i?s?f>=u.length-1?this._showToast("Maximum speed reached"):this._setSpeed(u[f+1].pct):this._setSpeed(u[0].pct):this._showToast("Device is offline")}}
          >
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>

        <!-- Dropdowns Container: Speed, Preset, Timer -->
        <div class="gh-select-container">
          <!-- Speed Dropdown -->
          <div class="gh-select-wrapper ${"speed"===this._ghDropdown?"active":""}">
            <button
              class="gh-custom-select ${i?"":"disabled"}"
              title="${i?"Select Speed":"Device is offline"}"
              @click=${t=>{t.stopPropagation(),i?(this._haptic("selection"),this._ghDropdown="speed"===this._ghDropdown?null:"speed"):this._showToast("Device is offline")}}
            >
              <span>Speed: ${s?g:"Off"}</span>
              <ha-icon icon="mdi:chevron-down"></ha-icon>
            </button>
            ${"speed"===this._ghDropdown?B`
              <div class="gh-dropdown-menu">
                ${u.map((t,e)=>B`
                  <button
                    class="gh-dropdown-item ${s&&f===e?"active":""}"
                    @click=${e=>{e.stopPropagation(),this._ghDropdown=null,this._setSpeed(t.pct)}}
                  >
                    Speed ${t.label} (${t.pct}%)
                  </button>
                `)}
              </div>
            `:""}
          </div>

          <!-- Preset Dropdown -->
          ${a.length>0?B`
            <div class="gh-select-wrapper ${"preset"===this._ghDropdown?"active":""}">
              <button
                class="gh-custom-select ${i?"":"disabled"}"
                title="${i?"Select Preset Mode":"Device is offline"}"
                @click=${t=>{t.stopPropagation(),i?(this._haptic("selection"),this._ghDropdown="preset"===this._ghDropdown?null:"preset"):this._showToast("Device is offline")}}
              >
                <span>Preset: ${b?this._formatPresetName(b):"None"}</span>
                <ha-icon icon="mdi:chevron-down"></ha-icon>
              </button>
              ${"preset"===this._ghDropdown?B`
                <div class="gh-dropdown-menu">
                  <button
                    class="gh-dropdown-item ${b?"":"active"}"
                    @click=${t=>{t.stopPropagation(),this._ghDropdown=null,this._setSpeed(o||u[0].pct)}}
                  >
                    None
                  </button>
                  ${a.map(t=>B`
                    <button
                      class="gh-dropdown-item ${r===t?"active":""}"
                      @click=${e=>{e.stopPropagation(),this._ghDropdown=null,this._setPreset(t)}}
                    >
                      ${this._formatPresetName(t)}
                    </button>
                  `)}
                </div>
              `:""}
            </div>
          `:""}

          <!-- Timer Dropdown -->
          ${c.length>0?B`
            <div class="gh-select-wrapper ${"timer"===this._ghDropdown?"active":""}">
              <button
                class="gh-custom-select ${i?"":"disabled"}"
                title="${i?"Select Timer":"Device is offline"}"
                @click=${t=>{t.stopPropagation(),i?(this._haptic("selection"),this._ghDropdown="timer"===this._ghDropdown?null:"timer"):this._showToast("Device is offline")}}
              >
                <span>Timer: ${m?this._formatPresetName(m):"None"}</span>
                <ha-icon icon="mdi:chevron-down"></ha-icon>
              </button>
              ${"timer"===this._ghDropdown?B`
                <div class="gh-dropdown-menu">
                  <button
                    class="gh-dropdown-item ${m?"":"active"}"
                    @click=${t=>{t.stopPropagation(),this._ghDropdown=null,this._setSpeed(o||u[0].pct)}}
                  >
                    None (Off)
                  </button>
                  ${c.map(t=>B`
                    <button
                      class="gh-dropdown-item ${r===t?"active":""}"
                      @click=${e=>{e.stopPropagation(),this._ghDropdown=null,this._setPreset(t)}}
                    >
                      ${this._formatPresetName(t)}
                    </button>
                  `)}
                </div>
              `:""}
            </div>
          `:""}
        </div>

        <!-- Auxiliary Action Chips (LED Light if present) -->
        ${a.filter(t=>t.toLowerCase().includes("light")||t.toLowerCase().includes("led")).length>0?B`
              <div class="gh-extra-chips">
                ${a.filter(t=>t.toLowerCase().includes("light")||t.toLowerCase().includes("led")).map(t=>B`
                      <button
                        class="gh-chip ${r===t&&s?"active":""} ${i?"":"disabled"}"
                        title="${i?t:"Device is offline"}"
                        @click=${e=>{e.stopPropagation(),i?this._setPreset(t):this._showToast("Device is offline")}}
                      >
                        <ha-icon icon="mdi:lightbulb-outline"></ha-icon>
                        <span>${this._formatPresetName(t)}</span>
                      </button>
                    `)}
              </div>
            `:""}

        <!-- Footer Telemetry Status Row -->
        ${h||_?B`
              <div class="footer-telemetry-row">
                ${h?B`
                      <div class="connection-status-pill">
                        <div class="status-dot ${v?"online":""}"></div>
                        <span>IR Blaster</span>
                      </div>
                    `:""}
                ${_?B`
                      <div class="connection-status-pill">
                        <ha-icon
                          icon="${this._sourceIcon(_)}"
                          style="--mdc-icon-size: 14px;"
                        ></ha-icon>
                        <span>Last controlled by: ${_}</span>
                      </div>
                    `:""}
              </div>
            `:""}
      </ha-card>
    `}_renderCompact(t,e,s,i,o,r,n,a){const c=s?r?this._formatPresetName(r):`${o}%`:i?"Off":"Offline",l="google_home"===this._config.full_layout;return B`
      <ha-card
        style="${a}"
        class="compact-card ${l?"google-home":"classic"}"
        title="Click to expand Superfan controls"
        @click=${()=>{this._haptic("selection"),this._expanded=!0}}
      >
        <div class="compact-header">
          <button
            class="compact-icon-btn ${s?"on":""} ${i?"":"disabled"}"
            title="${i?"Toggle Power":"Device is offline"}"
            @click=${t=>{t.stopPropagation(),i?this._toggle():this._showToast("Device is offline")}}
          >
            <ha-icon icon="mdi:power"></ha-icon>
          </button>
          <div class="compact-title">${e}</div>
          <ha-icon class="compact-chevron" icon="mdi:chevron-right"></ha-icon>
        </div>

        <div class="compact-center">
          <div
            class="compact-value"
            style="${c.length>4?"font-size: 1.8rem;":""}"
          >
            ${c}
          </div>
        </div>

        <div class="compact-footer">
          <button
            class="compact-action-btn ${s&&i?"":"disabled"}"
            title="${i?s?o<=1?"Turn fan off":"Decrease Speed":"Turn on the fan to adjust speed":"Device is offline"}"
            @click=${t=>{t.stopPropagation(),i?s?o<=1?this._toggle():this._cycleSpeed(o,n,-1):this._showToast("Turn on the fan to adjust speed"):this._showToast("Device is offline")}}
          >
            <ha-icon icon="mdi:minus"></ha-icon>
          </button>
          <div class="compact-subtitle">Speed</div>
          <button
            class="compact-action-btn ${!i||s&&o>=100?"disabled":""}"
            title="${i?s?o>=100?"Maximum speed reached":"Increase Speed":"Turn on fan at low speed":"Device is offline"}"
            @click=${t=>{t.stopPropagation(),i?s?o>=100?this._showToast("Maximum speed reached"):this._cycleSpeed(o,n,1):this._setSpeed(o>0?o:3===n?33:6===n?16:20):this._showToast("Device is offline")}}
          >
            <ha-icon icon="mdi:plus"></ha-icon>
          </button>
        </div>
      </ha-card>
    `}_findNearestStepIndex(t,e){return 0===t.length?-1:t.reduce((s,i,o)=>{const r=Math.abs(t[s].pct-e);return Math.abs(i.pct-e)<r?o:s},0)}_cycleSpeed(t,e,s){if(this._haptic("light"),3===e){const e=[0,33,66,100];let i=e.findIndex(e=>Math.abs(e-t)<=2);-1===i&&(i=0);let o=i+s;return o>3&&(o=3),o<0&&(o=0),void this._setSpeed(e[o])}if(5===e){const e=[0,20,40,60,80,100];let i=e.findIndex(e=>Math.abs(e-t)<=2);-1===i&&(i=0);let o=i+s;return o>5&&(o=5),o<0&&(o=0),void this._setSpeed(e[o])}if(6===e){const e=[0,16,33,50,66,83,100];let i=e.findIndex(e=>Math.abs(e-t)<=2);-1===i&&(i=0);let o=i+s;return o>6&&(o=6),o<0&&(o=0),void this._setSpeed(e[o])}let i=t+100/e*s;i>100&&(i=100),i<0&&(i=0),this._setSpeed(Math.round(i))}};t([dt({attribute:!1})],mt.prototype,"hass",void 0),t([ht()],mt.prototype,"_config",void 0),t([ht()],mt.prototype,"_expanded",void 0),t([ht()],mt.prototype,"_ghDropdown",void 0),mt=t([(t=>(e,s)=>{void 0!==s?s.addInitializer(()=>{customElements.define(t,e)}):customElements.define(t,e)})("superfan-card")],mt);export{mt as SuperfanCard};
