import{j as L}from"./jsx-runtime.D_zvdyIk.js";import{r as s}from"./index.DLkBFFtG.js";import{M as q,w as M,e as $,u as T,q as j,P as _,A as G,L as O}from"./proxy.B8aNntms.js";function D(t,e){if(typeof t=="function")return t(e);t!=null&&(t.current=e)}function V(...t){return e=>{let o=!1;const n=t.map(u=>{const c=D(u,e);return!o&&typeof c=="function"&&(o=!0),c});if(o)return()=>{for(let u=0;u<n.length;u++){const c=n[u];typeof c=="function"?c():D(t[u],null)}}}}function X(...t){return s.useCallback(V(...t),t)}const F=t=>{const{width:e,height:o}=t?.getBoundingClientRect()||{};return[e/t?.offsetWidth||1,o/t?.offsetHeight||1]},U=t=>{let{left:e,top:o}=t.getBoundingClientRect(),n=t;for(;n=n.parentElement||n.parentNode?.host;){const{scrollLeft:f,scrollTop:r}=n;if(f||r){const[w,g]=F(n);e+=f*w,o+=r*g}if(getComputedStyle(n).position==="fixed")break}const[u,c]=F(t.offsetParent);return[e/u,o/c]};class Y extends s.Component{getSnapshotBeforeUpdate(e){const o=this.props.getElement();if($(o)&&e.isPresent&&!this.props.isPresent&&this.props.pop!==!1){const n=o.offsetParent,u=$(n)&&n.offsetWidth||0,c=$(n)&&n.offsetHeight||0,f=getComputedStyle(o),r=this.props.sizeRef.current;r.height=parseFloat(f.height),r.width=parseFloat(f.width),r.top=o.offsetTop,r.left=o.offsetLeft,r.right=u-r.width-r.left,r.bottom=c-r.height-r.top,r.direction=f.direction,r.point=U(o)}return null}componentDidUpdate(){}render(){return this.props.children}}function Z({children:t,isPresent:e,anchorX:o,anchorY:n,root:u,pop:c,popNode:f}){const r=s.useId(),w=s.useRef(null),g=s.useRef({width:0,height:0,top:0,left:0,right:0,bottom:0,direction:"ltr"}),{nonce:d}=s.useContext(q),R=c!==!1?t.props?.ref??t?.ref:void 0,i=X(w,R),h=()=>w.current||f?.current?.current,k=p=>{const{width:b,height:m,top:C,left:a,right:v,bottom:E,direction:y}=g.current,S=y==="rtl",l=o==="left"?S?`right:${v}`:`left:${a}`:S?`left:${a}`:`right:${v}`,x=n==="bottom"?`bottom:${E}`:`top:${C}`;p?.insertRule(`[data-motion-pop-id="${r}"]{position:absolute!important;width:${b}px!important;height:${m}px!important;${l}px!important;${x}px!important}`)};return s.useInsertionEffect(()=>{const{width:p,height:b}=g.current,m=h();if(e||c===!1||!m||!p||!b)return;m.dataset.motionPopId=r;const C=m.ownerDocument,a=C.createElement("style");d&&(a.nonce=d);const v=u??C.head;v.appendChild(a),k(a.sheet);let E=0,y=0;return M.setup(()=>{const[S,l]=U(m);E=g.current.point[0]-S,y=g.current.point[1]-l}),M.read(()=>{const{sheet:S}=a;if(!S||!E&&!y)return;const l=g.current;l.left+=E,l.right-=E,l.top+=y,l.bottom-=y,S.deleteRule(0),k(S)}),()=>{m.removeAttribute("data-motion-pop-id"),v.contains(a)&&v.removeChild(a)}},[e]),L.jsx(Y,{isPresent:e,getElement:h,sizeRef:g,pop:c,children:c===!1?t:s.cloneElement(t,{ref:i})})}const J=({children:t,initial:e,isPresent:o,onExitComplete:n,custom:u,presenceAffectsLayout:c,mode:f,anchorX:r,anchorY:w,root:g})=>{const d=T(Q),R=s.useId(),i=s.useRef(),h=s.useRef(o),k=s.useRef(n);j(()=>{h.current=o,k.current=n});let p=!0,b=s.useMemo(()=>(p=!1,{id:R,initial:e,isPresent:o,custom:u,onExitComplete:m=>{d.set(m,!0);for(const C of d.values())if(!C)return;n&&n()},register:(m,C)=>(d.set(m,!1),C&&C.parent?.presenceContext?.id!==R&&(i.current=C),()=>{d.delete(m),!h.current&&!d.size&&k.current?.()})}),[o,d,n]);return c&&p&&(b={...b}),s.useMemo(()=>{d.forEach((m,C)=>d.set(C,!1))},[o]),s.useEffect(()=>{!o&&!d.size&&n&&n()},[o]),t=L.jsx(Z,{pop:f==="popLayout",isPresent:o,anchorX:r,anchorY:w,root:g,popNode:i,children:t}),L.jsx(_.Provider,{value:b,children:t})};function Q(){return new Map}const A=t=>t.key||"";function H(t){const e=[];return s.Children.forEach(t,o=>{s.isValidElement(o)&&e.push(o)}),e}const he=({children:t,custom:e,initial:o=!0,onExitComplete:n,presenceAffectsLayout:u=!0,mode:c="sync",propagate:f=!1,anchorX:r="left",anchorY:w="top",root:g})=>{const[d,R]=G(f),i=s.useMemo(()=>H(t),[t]),h=f&&!d?[]:i.map(A),k=s.useRef(!0),p=T(()=>new Map),b=s.useRef(new Set),[m,C]=s.useState(i),[a,v]=s.useState(i);j(()=>{f&&!d&&!a.length&&R?.()},[d,f,a.length,R]);const E=s.useRef();s.useEffect(()=>()=>{const l=E.current;E.current=void 0,l?.()},[a]),j(()=>{k.current=!1;for(let l=0;l<a.length;l++){const x=A(a[l]);h.includes(x)?(p.delete(x),b.current.delete(x)):p.get(x)!==!0&&p.set(x,!1)}},[a,h.length,h.join("-")]);const y=[];if(i!==m){let l=[...i],x=0;for(const N of a){const P=h.indexOf(A(N));P===-1?(l.splice(x++,0,N),y.push(N)):x=P+y.length+1}return y.every(N=>p.get(A(N)))?l=i:c==="wait"&&(l=y),v(H(l)),C(i),null}const{forceRender:S}=s.useContext(O);return L.jsx(L.Fragment,{children:a.map(l=>{const x=A(l),N=f&&!d?!1:i===a||h.includes(x),P=()=>{if(b.current.has(x))return;if(p.has(x))b.current.add(x),p.set(x,!0);else return;let B=!0;p.forEach(K=>{K||(B=!1)}),B&&(S?.(),C([]),f&&R?.(),E.current=n)};return L.jsx(J,{isPresent:N,initial:!k.current||o?void 0:!1,custom:e,presenceAffectsLayout:u,mode:c,root:g,onExitComplete:N?void 0:P,anchorX:r,anchorY:w,children:l},x)})})};/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ee=t=>t?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function te(t,e,o=[]){if(e==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:ee(t),size:24,node:e,...o.length>0?{aliases:o}:{}}}/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ne=t=>{let e="",o=!1;for(const n of t){if(n==="-"||n==="_"||n<=" "){o=e.length>0;continue}e.length===0?e+=n.toLowerCase():e+=o?n.toUpperCase():n,o=!1}return e};/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=t=>{const e=ne(t);return e.charAt(0).toUpperCase()+e.slice(1)};/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const I=(...t)=>t.filter((e,o,n)=>!!e&&e.trim()!==""&&n.indexOf(e)===o).join(" ").trim();/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function W(t){return t!=null}function se(t,e={}){const o=e.attributeNames??{},n=i=>o[i]??i,u=t.size??t.width??z.width,c=t.size??t.height??z.height,f=t.aliases?.filter(i=>typeof i=="string"&&i.trim()!=="").map(i=>`lucide-${i}`)??[],r=[...t.name?[`lucide-${t.name}`]:[],...f],w=e.className?.split(" ").filter(Boolean)??[],g=e.includeDefaultClasses===!1?I(...w):I("lucide",...r,...w),d=e.absoluteStrokeWidth?Number(e.strokeWidth??z["stroke-width"])*Number(t.size??t.width??z.width)/Number(e.size??e.width??z.width):e.strokeWidth??z["stroke-width"];return["svg",{...Object.entries(z).reduce((i,[h,k])=>(i[n(h)]=k,i),{}),..."color"in e&&e.color&&{[n("stroke")]:e.color},..."size"in e&&W(e.size)&&{[n("width")]:e.size,[n("height")]:e.size},..."width"in e&&W(e.width)&&{[n("width")]:e.width},..."height"in e&&W(e.height)&&{[n("height")]:e.height},[n("stroke-width")]:d,...g&&{[n("class")]:g},[n("viewBox")]:`0 0 ${u} ${c}`,...e.hasA11yProp===!1?{[n("aria-hidden")]:"true"}:{},..."attributes"in e&&e.attributes},t.node.map(i=>{const[h,k,p]=i,b=e.nonScalingStroke?{[n("vector-effect")]:"non-scaling-stroke",...k}:k;return p?[h,b,p]:[h,b]})]}/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function re(t,e={}){return se(t,{...e,attributeNames:{...e.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ie=t=>{for(const e in t)if(e.startsWith("aria-")||e==="role"||e==="title")return!0;return!1},ce=s.createContext({}),le=()=>s.useContext(ce),ue=s.forwardRef(({color:t,size:e,width:o,height:n,strokeWidth:u,absoluteStrokeWidth:c,nonScalingStroke:f,className:r="",children:w,iconNode:g=[],icon:d={node:g,aliases:[],size:24},...R},i)=>{const{size:h=24,strokeWidth:k=2,absoluteStrokeWidth:p=!1,nonScalingStroke:b=!1,color:m="currentColor",className:C=""}=le()??{},a=!!w||ie(R),[v,E,y=[]]=re(d,{color:t??m,width:o??e??h,height:n??e??h,strokeWidth:u??k,absoluteStrokeWidth:c??p,nonScalingStroke:f??b,className:I(C,r),hasA11yProp:a,attributes:R});return s.createElement(v,{ref:i,...E},[...y.map(([S,l])=>s.createElement(S,l)),...Array.isArray(w)?w:[w]])});/**
 * @license lucide-react v1.67.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */function pe(t,e=[],o=[]){const n=typeof t=="string"?te(t,e,o):t,u=s.forwardRef(({className:c,...f},r)=>s.createElement(ue,{ref:r,icon:n,className:c,...f}));return n.name&&(u.displayName=oe(n.name)),u}export{he as A,pe as c};
