import{R as o,r as c}from"./index-C5e9SFkp.js";import{Q as be}from"./QuickScenes-Bhi4VaeD.js";import{R as Ae}from"./RoomCard-C7VYSMA2.js";import{H as he}from"./HomeRooms-BHgkchtp.js";import{H as Oe}from"./HomeAccessCards-Dx5QAxOX.js";import{C as fe,H as Ce,S as ve,A as Ee,a as Te,b as He,D as Pe,O as Re,c as ke}from"./HuePickerActions-BILiZztX.js";import{R as Be}from"./AudioZoneControl-CeJ9qRSk.js";import{r as H,l as je}from"./mockRooms-ABoDo6kd.js";import{L as Le}from"./lightbulb-B8hy_FmS.js";import{B as Ve,V as Ne}from"./volume-2-XGKdIePi.js";import"./createLucideIcon-BojQmLD8.js";import"./sun-wVtsRykT.js";import"./play-BZ0OpoED.js";import"./LightPowerSwitch-BNOqZVNh.js";function Se({enabled:n,source:e,onToggle:t}){return o.createElement("section",{className:"detail-card"},o.createElement("div",{className:"control-row"},o.createElement("b",null,o.createElement(Be,null)," AVR Denon"),o.createElement("button",{className:"small-toggle "+(n?"on":""),onClick:t},n?"ON":"OFF")),o.createElement("p",{className:"muted"},"Fuente principal: ",e))}Se.__docgenInfo={description:"",methods:[],displayName:"AvrControl"};const Me={title:"V18 / Componentes adicionales",parameters:{layout:"fullscreen"}},P=[{id:"principal-techo-1",name:"Techo 1",room:"principal",cap:"cct",on:!0},{id:"principal-ambiente-1",name:"Ambiente 1",room:"principal",cap:"rgb",on:!1}],d={render:()=>{const[n,e]=c.useState("cine");return o.createElement(be,{activeScene:n,onRunScene:e})}},m={render:()=>{const[n,e]=c.useState(!0),[t,a]=c.useState(!1);return o.createElement("div",{style:{width:190}},o.createElement(Ae,{id:"principal",name:"Principal",lightsOn:n,audioOn:t,onOpen:()=>{},onToggleLights:()=>e(s=>!s),onToggleAudio:()=>a(s=>!s)}))}},p={render:()=>{const[n,e]=c.useState({principal:!0,sala:!0}),[t,a]=c.useState({});return o.createElement(he,{rooms:H,lights:n,isAudioOn:s=>!!t[s],onOpenRoom:()=>{},onToggleLights:s=>e(i=>({...i,[s]:!i[s]})),onToggleAudio:s=>a(i=>({...i,[s]:!i[s]}))})}},g={render:()=>{const[n,e]=c.useState(!0);return o.createElement(Oe,{locked:n,robot:"En base",onOpenLock:()=>e(t=>!t),onOpenRobot:()=>{}})}},S={render:()=>o.createElement(fe,{onOpenAll:()=>{},onCloseAll:()=>{}})},b={render:()=>{const[n,e]=c.useState({principal:40,oficina:70,sala:10});return o.createElement(He,{curtains:n,rooms:H,onChange:(t,a)=>e(s=>({...s,[t]:a})),onOpenAll:()=>e(t=>Object.fromEntries(Object.keys(t).map(a=>[a,100]))),onCloseAll:()=>e(t=>Object.fromEntries(Object.keys(t).map(a=>[a,0])))})}},A={render:()=>{const[n,e]=c.useState(!0);return o.createElement(Se,{enabled:n,source:"Apple TV",onToggle:()=>e(t=>!t)})}},h={render:()=>{const[n,e]=c.useState(!0),[t,a]=c.useState({sala:!0,cocina:!1,balcon:!1}),[s,i]=c.useState({sala:55,cocina:30,balcon:25});return o.createElement(Ee,{avr:n,source:"Apple TV",sound:t,volumes:s,onToggleAvr:()=>e(r=>!r),onToggleZone:r=>a(l=>({...l,[r]:!l[r]})),onVolumeChange:(r,l)=>i(u=>({...u,[r]:l}))})}},O={render:()=>o.createElement(Te,{roomId:"principal",roomName:"Principal",groupName:"Ambiente",onClose:()=>{}})},f={render:()=>{const[n,e]=c.useState(P),[t,a]=c.useState([P[0].id]);return o.createElement(ke,{variant:"list",bulbs:n,selectedIds:t,onToggleSelection:s=>a(i=>i.includes(s)?i.filter(r=>r!==s):[...i,s]),onToggleBulb:s=>e(i=>i.map(r=>r.id===s?{...r,on:!r.on}:r))})}},C={render:()=>{const[n,e]=c.useState(!0),[t,a]=c.useState(!0);return o.createElement(Ce,{hasSelection:n,onSelectAll:()=>e(!0),onClearSelection:()=>e(!1),onTurnOffSelected:()=>a(!1),onTurnOnSelected:()=>a(!0)})}},v={render:()=>o.createElement(ve,{onChangePhoto:()=>{},onResetPhoto:()=>{},onNavigate:()=>{},onOpenAlerts:()=>{},onToggleFault:()=>{}})},E={render:()=>o.createElement(Re,{rooms:H,groupCounts:Object.fromEntries(Object.entries(je).map(([n,e])=>[n,e.length])),onOpenRoom:()=>{}})},T={render:()=>{const[n,e]=c.useState("todos"),[t,a]=c.useState(""),[s,i]=c.useState(Object.fromEntries(P.map(r=>[r.id,r])));return o.createElement(Pe,{categories:[["Iluminación",2,Le],["Cortinas",3,Ve],["Audio",3,Ne]],filter:n,search:t,bulbs:s,rooms:H,fault:!1,onFilterChange:e,onSearchChange:a,onToggleBulb:(r,l)=>i(u=>({...u,[r]:{...u[r],on:l}}))})}};var R,k,B;d.parameters={...d.parameters,docs:{...(R=d.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => {
    const [scene, setScene] = useState('cine');
    return <QuickScenes activeScene={scene} onRunScene={setScene} />;
  }
}`,...(B=(k=d.parameters)==null?void 0:k.docs)==null?void 0:B.source}}};var j,L,V;m.parameters={...m.parameters,docs:{...(j=m.parameters)==null?void 0:j.docs,source:{originalSource:`{
  render: () => {
    const [lights, setLights] = useState(true),
      [audio, setAudio] = useState(false);
    return <div style={{
      width: 190
    }}><RoomCard id="principal" name="Principal" lightsOn={lights} audioOn={audio} onOpen={() => {}} onToggleLights={() => setLights(v => !v)} onToggleAudio={() => setAudio(v => !v)} /></div>;
  }
}`,...(V=(L=m.parameters)==null?void 0:L.docs)==null?void 0:V.source}}};var N,x,F;p.parameters={...p.parameters,docs:{...(N=p.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => {
    const [lights, setLights] = useState({
        principal: true,
        sala: true
      }),
      [audio, setAudio] = useState({});
    return <HomeRooms rooms={rooms} lights={lights} isAudioOn={id => !!audio[id]} onOpenRoom={() => {}} onToggleLights={id => setLights(s => ({
      ...s,
      [id]: !s[id]
    }))} onToggleAudio={id => setAudio(s => ({
      ...s,
      [id]: !s[id]
    }))} />;
  }
}`,...(F=(x=p.parameters)==null?void 0:x.docs)==null?void 0:F.source}}};var I,y,D;g.parameters={...g.parameters,docs:{...(I=g.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => {
    const [locked, setLocked] = useState(true);
    return <HomeAccessCards locked={locked} robot="En base" onOpenLock={() => setLocked(v => !v)} onOpenRobot={() => {}} />;
  }
}`,...(D=(y=g.parameters)==null?void 0:y.docs)==null?void 0:D.source}}};var _,z,G;S.parameters={...S.parameters,docs:{...(_=S.parameters)==null?void 0:_.docs,source:{originalSource:`{
  render: () => <CurtainGlobalActions onOpenAll={() => {}} onCloseAll={() => {}} />
}`,...(G=(z=S.parameters)==null?void 0:z.docs)==null?void 0:G.source}}};var Z,w,Q;b.parameters={...b.parameters,docs:{...(Z=b.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  render: () => {
    const [curtains, setCurtains] = useState({
      principal: 40,
      oficina: 70,
      sala: 10
    });
    return <CurtainsPage curtains={curtains} rooms={rooms} onChange={(id, value) => setCurtains(x => ({
      ...x,
      [id]: value
    }))} onOpenAll={() => setCurtains(x => Object.fromEntries(Object.keys(x).map(k => [k, 100])))} onCloseAll={() => setCurtains(x => Object.fromEntries(Object.keys(x).map(k => [k, 0])))} />;
  }
}`,...(Q=(w=b.parameters)==null?void 0:w.docs)==null?void 0:Q.source}}};var q,J,K;A.parameters={...A.parameters,docs:{...(q=A.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => {
    const [enabled, setEnabled] = useState(true);
    return <AvrControl enabled={enabled} source="Apple TV" onToggle={() => setEnabled(v => !v)} />;
  }
}`,...(K=(J=A.parameters)==null?void 0:J.docs)==null?void 0:K.source}}};var M,U,W;h.parameters={...h.parameters,docs:{...(M=h.parameters)==null?void 0:M.docs,source:{originalSource:`{
  render: () => {
    const [avr, setAvr] = useState(true),
      [sound, setSound] = useState({
        sala: true,
        cocina: false,
        balcon: false
      }),
      [volumes, setVolumes] = useState({
        sala: 55,
        cocina: 30,
        balcon: 25
      });
    return <AudioPage avr={avr} source="Apple TV" sound={sound} volumes={volumes} onToggleAvr={() => setAvr(v => !v)} onToggleZone={id => setSound(s => ({
      ...s,
      [id]: !s[id]
    }))} onVolumeChange={(id, v) => setVolumes(s => ({
      ...s,
      [id]: v
    }))} />;
  }
}`,...(W=(U=h.parameters)==null?void 0:U.docs)==null?void 0:W.source}}};var X,Y,$;O.parameters={...O.parameters,docs:{...(X=O.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => <HuePickerHeader roomId="principal" roomName="Principal" groupName="Ambiente" onClose={() => {}} />
}`,...($=(Y=O.parameters)==null?void 0:Y.docs)==null?void 0:$.source}}};var ee,ne,se;f.parameters={...f.parameters,docs:{...(ee=f.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => {
    const [bulbs, setBulbs] = useState(demoBulbs),
      [selected, setSelected] = useState([demoBulbs[0].id]);
    return <HueBulbSelection variant="list" bulbs={bulbs} selectedIds={selected} onToggleSelection={id => setSelected(s => s.includes(id) ? s.filter(x => x !== id) : [...s, id])} onToggleBulb={id => setBulbs(s => s.map(b => b.id === id ? {
      ...b,
      on: !b.on
    } : b))} />;
  }
}`,...(se=(ne=f.parameters)==null?void 0:ne.docs)==null?void 0:se.source}}};var te,oe,re;C.parameters={...C.parameters,docs:{...(te=C.parameters)==null?void 0:te.docs,source:{originalSource:`{
  render: () => {
    const [selected, setSelected] = useState(true),
      [on, setOn] = useState(true);
    return <HuePickerActions hasSelection={selected} onSelectAll={() => setSelected(true)} onClearSelection={() => setSelected(false)} onTurnOffSelected={() => setOn(false)} onTurnOnSelected={() => setOn(true)} />;
  }
}`,...(re=(oe=C.parameters)==null?void 0:oe.docs)==null?void 0:re.source}}};var ae,ce,ie;v.parameters={...v.parameters,docs:{...(ae=v.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  render: () => <SettingsPage onChangePhoto={() => {}} onResetPhoto={() => {}} onNavigate={() => {}} onOpenAlerts={() => {}} onToggleFault={() => {}} />
}`,...(ie=(ce=v.parameters)==null?void 0:ce.docs)==null?void 0:ie.source}}};var le,ue,de;E.parameters={...E.parameters,docs:{...(le=E.parameters)==null?void 0:le.docs,source:{originalSource:`{
  render: () => <OrganizationPage rooms={rooms} groupCounts={Object.fromEntries(Object.entries(lightingGroups).map(([id, groups]) => [id, groups.length]))} onOpenRoom={() => {}} />
}`,...(de=(ue=E.parameters)==null?void 0:ue.docs)==null?void 0:de.source}}};var me,pe,ge;T.parameters={...T.parameters,docs:{...(me=T.parameters)==null?void 0:me.docs,source:{originalSource:`{
  render: () => {
    const [filter, setFilter] = useState('todos'),
      [search, setSearch] = useState(''),
      [bulbs, setBulbs] = useState(Object.fromEntries(demoBulbs.map(b => [b.id, b])));
    return <DevicesPage categories={[['Iluminación', 2, Lightbulb], ['Cortinas', 3, Blinds], ['Audio', 3, Volume2]]} filter={filter} search={search} bulbs={bulbs} rooms={rooms} fault={false} onFilterChange={setFilter} onSearchChange={setSearch} onToggleBulb={(id, on) => setBulbs(s => ({
      ...s,
      [id]: {
        ...s[id],
        on
      }
    }))} />;
  }
}`,...(ge=(pe=T.parameters)==null?void 0:pe.docs)==null?void 0:ge.source}}};const Ue=["EscenasRapidas","TarjetaHabitacion","CuadriculaHabitaciones","AccesosRapidos","AccionesCortinas","CortinasPorHabitacion","ReceptorDenon","AudioPorZonas","CabeceraHue","SeleccionBombillosHue","AccionesHue","Ajustes","Organizacion","InventarioDispositivos"];export{g as AccesosRapidos,S as AccionesCortinas,C as AccionesHue,v as Ajustes,h as AudioPorZonas,O as CabeceraHue,b as CortinasPorHabitacion,p as CuadriculaHabitaciones,d as EscenasRapidas,T as InventarioDispositivos,E as Organizacion,A as ReceptorDenon,f as SeleccionBombillosHue,m as TarjetaHabitacion,Ue as __namedExportsOrder,Me as default};
