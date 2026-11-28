import{c as i}from"./createLucideIcon-BojQmLD8.js";import{R as e}from"./index-C5e9SFkp.js";import{B as p,V as g}from"./volume-2-XGKdIePi.js";import{L as E}from"./LightPowerSwitch-BNOqZVNh.js";import{P as h}from"./play-BZ0OpoED.js";/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const N=i("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const P=i("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const C=i("Pause",[["rect",{x:"14",y:"4",width:"4",height:"16",rx:"1",key:"zuxfzm"}],["rect",{x:"6",y:"4",width:"4",height:"16",rx:"1",key:"1okwgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const R=i("Radio",[["path",{d:"M4.9 19.1C1 15.2 1 8.8 4.9 4.9",key:"1vaf9d"}],["path",{d:"M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5",key:"u1ii0m"}],["circle",{cx:"12",cy:"12",r:"2",key:"1c9p78"}],["path",{d:"M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5",key:"1j5fej"}],["path",{d:"M19.1 4.9C23 8.8 23 15.1 19.1 19",key:"10b0cb"}]]);function f({value:l,onChange:o,title:c="Cortinas",onOpen:r}){return e.createElement("section",{className:"detail-card",onClick:r,role:r?"button":void 0,tabIndex:r?0:void 0,onKeyDown:t=>{r&&t.target===t.currentTarget&&(t.key==="Enter"||t.key===" ")&&(t.preventDefault(),r())}},e.createElement("div",{className:"control-row"},e.createElement("b",null,e.createElement(p,null)," ",c),e.createElement("span",null,l,"%")),e.createElement("input",{onClick:t=>t.stopPropagation(),type:"range",min:"0",max:"100",step:"5",value:l,onChange:t=>o(+t.target.value)}),e.createElement("div",{className:"button-row",onClick:t=>t.stopPropagation()},[["Cerrar",0],["50%",50],["Abrir",100]].map(([t,n])=>e.createElement("button",{key:t,onClick:()=>o(n)},t))))}f.__docgenInfo={description:"",methods:[],displayName:"CurtainControl",props:{title:{defaultValue:{value:"'Cortinas'",computed:!1},required:!1}}};function k({label:l,enabled:o,volume:c,onToggle:r,onVolumeChange:t,onOpen:n,device:s,track:u,playing:d,onPlay:m}){return e.createElement("section",{className:"detail-card",onClick:n,role:n?"button":void 0,tabIndex:n?0:void 0,onKeyDown:a=>{n&&a.target===a.currentTarget&&["Enter"," "].includes(a.key)&&(a.preventDefault(),n())}},e.createElement("div",{className:"control-row"},e.createElement("b",null,e.createElement(g,null)," ",l||"Audio"),e.createElement("span",{onClick:a=>a.stopPropagation()},e.createElement(E,{isOn:o,onToggle:r}))),s&&e.createElement("div",{className:"sub-row"},e.createElement("span",null,s),e.createElement("span",null,o?u||"Sin reproducción":"Apagado")),e.createElement("div",{className:"sub-row"},e.createElement("span",null,"Volumen"),e.createElement("span",null,c,"%")),e.createElement("input",{type:"range",min:"0",max:"100",step:"5",value:c,onClick:a=>a.stopPropagation(),onChange:a=>t(+a.target.value)}),o&&m&&e.createElement("button",{className:"small-toggle",onClick:a=>{a.stopPropagation(),m()}},d?e.createElement(C,{size:16}):e.createElement(h,{size:16})))}k.__docgenInfo={description:"",methods:[],displayName:"AudioZoneControl"};export{k as A,f as C,R,P as a,N as b};
