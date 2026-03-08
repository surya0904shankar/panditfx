module.exports=[40777,a=>{"use strict";var b=a.i(87924),c=a.i(72131);let d=(...a)=>a.filter((a,b,c)=>!!a&&""!==a.trim()&&c.indexOf(a)===b).join(" ").trim(),e=a=>{let b=a.replace(/^([A-Z])|[\s-_]+(\w)/g,(a,b,c)=>c?c.toUpperCase():b.toLowerCase());return b.charAt(0).toUpperCase()+b.slice(1)};var f={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let g=(0,c.forwardRef)(({color:a="currentColor",size:b=24,strokeWidth:e=2,absoluteStrokeWidth:g,className:h="",children:i,iconNode:j,...k},l)=>(0,c.createElement)("svg",{ref:l,...f,width:b,height:b,stroke:a,strokeWidth:g?24*Number(e)/Number(b):e,className:d("lucide",h),...!i&&!(a=>{for(let b in a)if(b.startsWith("aria-")||"role"===b||"title"===b)return!0;return!1})(k)&&{"aria-hidden":"true"},...k},[...j.map(([a,b])=>(0,c.createElement)(a,b)),...Array.isArray(i)?i:[i]])),h=(a,b)=>{let f=(0,c.forwardRef)(({className:f,...h},i)=>(0,c.createElement)(g,{ref:i,iconNode:b,className:d(`lucide-${e(a).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${a}`,f),...h}));return f.displayName=e(a),f},i=h("grid-3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]),j=h("list",[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]]),k=h("calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]),l=h("plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var m=a.i(75716);let n=m.keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,o="rgba(18, 18, 18, 0.6)",p={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},q="rgba(255, 255, 255, 0.08)",r="4px",s="8px",t=m.default.div.withConfig({displayName:"Header.styles__HeaderRow",componentId:"sc-eb98df62-0"})`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 50px;
  gap: 24px;
  flex-wrap: wrap;
  animation: ${n} 0.6s ease-out;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 20px;
    margin-bottom: 30px;
  }
`,u=m.default.h1.withConfig({displayName:"Header.styles__Title",componentId:"sc-eb98df62-1"})`
  font-size: 2.5rem;
  font-weight: 800;
  background: linear-gradient(to right, #fff, #94a3b8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0;
  letter-spacing: -0.03em;
  cursor: pointer;
  transition: opacity 0.2s ease;
  
  &:hover {
    opacity: 0.8;
  }
  
  @media (max-width: 768px) {
    text-align: center;
    font-size: 2rem;
  }
`,v=m.default.div.withConfig({displayName:"Header.styles__ControlsContainer",componentId:"sc-eb98df62-2"})`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
`,w=m.default.div.withConfig({displayName:"Header.styles__ViewToggle",componentId:"sc-eb98df62-3"})`
  display: flex;
  gap: 4px;
  background: ${o};
  padding: 4px;
  border-radius: ${s};
  border: 1px solid ${q};
  ${"backdrop-filter: blur(12px);"}
`,x=m.default.button.withConfig({displayName:"Header.styles__ToggleButton",componentId:"sc-eb98df62-4"})`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: ${r};
  background: ${a=>a.active?"rgba(255, 255, 255, 0.1)":"transparent"};
  color: ${a=>a.active?p.primary:p.secondary};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9rem;
  
  &:hover {
    color: ${p.primary};
    background: ${a=>a.active?"rgba(255, 255, 255, 0.15)":"rgba(255, 255, 255, 0.05)"};
  }
`,y=m.default.button.withConfig({displayName:"Header.styles__AddJournalButton",componentId:"sc-eb98df62-5"})`
  padding: 12px 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: ${s};
  font-size: 0.95rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0.1);
  color: white;
  backdrop-filter: blur(4px);
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: translateY(-1px);
    box-shadow: 0 0 15px rgba(255, 255, 255, 0.1);
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`,z=({viewMode:a,setViewMode:c,openDialog:d})=>(0,b.jsxs)(t,{children:[(0,b.jsx)(u,{onClick:()=>c("table"),children:"Trading Journal"}),(0,b.jsxs)(v,{children:[(0,b.jsxs)(w,{children:[(0,b.jsxs)(x,{active:"table"===a,onClick:()=>c("table"),children:[(0,b.jsx)(i,{size:18}),(0,b.jsx)("span",{children:"Dashboard"})]}),(0,b.jsxs)(x,{active:"post"===a,onClick:()=>c("post"),children:[(0,b.jsx)(j,{size:18}),(0,b.jsx)("span",{children:"Journal"})]}),(0,b.jsxs)(x,{active:"calendar"===a,onClick:()=>c("calendar"),children:[(0,b.jsx)(k,{size:18}),(0,b.jsx)("span",{children:"PnL Calendar"})]})]}),(0,b.jsxs)(y,{onClick:d,children:[(0,b.jsx)(l,{size:20}),(0,b.jsx)("span",{children:"Add Entry"})]})]})]}),A=h("zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),B="rgba(18, 18, 18, 0.6)",C="#22C55E",D="#EF4444",E={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},F="rgba(255, 255, 255, 0.08)",G="4px",H="16px",I="24px",J="backdrop-filter: blur(12px);",K=m.default.div.withConfig({displayName:"View.styles__Table",componentId:"sc-b44f9e10-0"})`
  background: ${B};
  border-radius: ${I};
  border: 1px solid ${F};
  overflow: hidden;
  ${J}
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  
  @media (max-width: 768px) {
    border-radius: ${H};
  }
`,L=m.default.div.withConfig({displayName:"View.styles__TableRow",componentId:"sc-b44f9e10-1"})`
  display: grid;
  grid-template-columns: 140px 1fr 100px;
  align-items: center;
  padding: 20px 32px;
  border-bottom: 1px solid ${F};
  transition: background 0.2s ease;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:hover {
    background: rgba(255, 255, 255, 0.03);
  }

  @media (max-width: 768px) {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas:
      "date count"
      "bubbles bubbles";
    gap: 16px;
    padding: 16px 20px;
    width: 100%;
  }
`,M=m.default.div.withConfig({displayName:"View.styles__DateCell",componentId:"sc-b44f9e10-2"})`
  font-weight: 600;
  color: ${E.primary};
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.95rem;
  
  svg {
    color: ${E.tertiary};
  }

  @media (max-width: 768px) {
    grid-area: date;
  }
`,N=m.default.div.withConfig({displayName:"View.styles__BubblesContainer",componentId:"sc-b44f9e10-3"})`
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    grid-area: bubbles;
  }
`,O=m.default.div.withConfig({displayName:"View.styles__TradeCount",componentId:"sc-b44f9e10-4"})`
  text-align: right;
  font-size: 1rem;
  color: #94a3b8;
  font-weight: 600;

  @media (max-width: 768px) {
    grid-area: count;
  }
`,P=m.default.div.withConfig({displayName:"View.styles__BubbleWrapper",componentId:"sc-b44f9e10-5"})`
  position: relative;
  display: inline-block;
`,Q=m.default.div.withConfig({displayName:"View.styles__Bubble",componentId:"sc-b44f9e10-6"})`
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 0.8rem;
  cursor: pointer;
  transition: all 0.2s ease;
  border: 1px solid transparent;
  
  background: ${a=>{switch(a.status){case"win":return"rgba(34, 197, 94, 0.15)";case"loss":return"rgba(239, 68, 68, 0.15)";default:return"rgba(255, 255, 255, 0.03)"}}};
  
  color: ${a=>{switch(a.status){case"win":return C;case"loss":return D;default:return E.tertiary}}};
  
  border-color: ${a=>{switch(a.status){case"win":return"rgba(34, 197, 94, 0.2)";case"loss":return"rgba(239, 68, 68, 0.2)";default:return"transparent"}}};
  
  &:hover {
    transform: translateY(-2px);
    background: ${a=>{switch(a.status){case"win":return"rgba(34, 197, 94, 0.25)";case"loss":return"rgba(239, 68, 68, 0.25)";default:return"rgba(255, 255, 255, 0.08)"}}};
  }
`,R=m.default.div.withConfig({displayName:"View.styles__PostsContainer",componentId:"sc-b44f9e10-7"})`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-bottom: 60px;
`,S=m.default.div.withConfig({displayName:"View.styles__PostCard",componentId:"sc-b44f9e10-8"})`
  background: rgba(18, 18, 18, 0.6);
  border-radius: ${I};
  padding: 0;
  border: 1px solid ${F};
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  ${J}

  &:hover {
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-4px);
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
  }
`,T=m.default.div.withConfig({displayName:"View.styles__PostHeader",componentId:"sc-b44f9e10-9"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid ${F};
  background: rgba(255, 255, 255, 0.02);
`,U=m.default.div.withConfig({displayName:"View.styles__StatusIndicator",componentId:"sc-b44f9e10-10"})`
  display: flex;
  align-items: center;
  gap: 8px;
  
  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${a=>"win"===a.status?C:"loss"===a.status?D:E.primary};
    box-shadow: 0 0 10px ${a=>"win"===a.status?C:"loss"===a.status?D:E.primary};
  }

  .status-text {
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: ${E.primary};
  }
`,V=m.default.div.withConfig({displayName:"View.styles__PostContent",componentId:"sc-b44f9e10-11"})`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px;
  
  @media (max-width: 768px) {
    padding: 16px;
    gap: 16px;
  }
`,W=m.default.div.withConfig({displayName:"View.styles__ImageSection",componentId:"sc-b44f9e10-12"})`
  position: relative;
  border-radius: ${H};
  overflow: hidden;
  cursor: pointer;
  border: 1px solid ${F};
  transition: border-color 0.2s ease;
  width: 100%;
  
  &:hover {
    border-color: rgba(255, 255, 255, 0.3);
  }
`,X=m.default.div.withConfig({displayName:"View.styles__ImageOverlay",componentId:"sc-b44f9e10-13"})`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.2s ease;
  backdrop-filter: blur(2px);
  
  ${W}:hover & {
    opacity: 1;
  }
`,Y=m.default.div.withConfig({displayName:"View.styles__NotesSection",componentId:"sc-b44f9e10-14"})`
  margin-top: 8px;
  ${a=>!a.hasImage&&`
    margin-top: 0;
  `}
`,Z=m.default.div.withConfig({displayName:"View.styles__NotesHeader",componentId:"sc-b44f9e10-15"})`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  color: ${E.tertiary};
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`,$=m.default.div.withConfig({displayName:"View.styles__NotesContent",componentId:"sc-b44f9e10-16"})`
  color: ${E.secondary};
  font-size: 1rem;
  line-height: 1.6;
  white-space: pre-wrap;
`,_=m.default.img.withConfig({displayName:"View.styles__PostImage",componentId:"sc-b44f9e10-17"})`
  width: 100%;
  height: auto;
  display: block;
`,aa=m.default.button.withConfig({displayName:"View.styles__PostDeleteButton",componentId:"sc-b44f9e10-18"})`
  background: transparent;
  color: ${E.tertiary};
  border: none;
  padding: 8px 12px;
  border-radius: ${G};
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  font-size: 0.85rem;
  
  &:hover {
    background: rgba(239, 68, 68, 0.1);
    color: ${D};
  }
`,ab=({recentDates:a,getTradesForDate:c})=>(0,b.jsx)(K,{children:a.map(a=>{let d=new Date(a),e=d.getDate(),f=d.toLocaleString("default",{month:"short"}),g=a===new Date().toISOString().split("T")[0],h=c(a),i=10-h.length;return(0,b.jsxs)(L,{children:[(0,b.jsxs)(M,{children:[g?(0,b.jsx)(A,{size:18}):(0,b.jsx)(k,{size:18}),e," ",f]}),(0,b.jsxs)(N,{children:[h.map(a=>(0,b.jsx)(P,{children:(0,b.jsx)(Q,{status:a.status,children:"win"===a.status?"W":"loss"===a.status?"L":"-"})},a.id)),Array.from({length:i}).map((a,c)=>(0,b.jsx)(P,{children:(0,b.jsx)(Q,{status:"none"})},`empty-${c}`))]}),(0,b.jsxs)(O,{children:[h.length,"/10"]})]},a)})}),ac=h("trash-2",[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]]),ad=h("zoom-in",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),ae=h("file-text",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]),af=({journalTradesByDate:a,imageUrls:c,deleteTrade:d,handleImageClick:e,formatDateHeader:f})=>(0,b.jsxs)("div",{style:{width:"100%",maxWidth:"800px",margin:"0 auto"},children:[a.map(a=>(0,b.jsxs)("div",{style:{marginBottom:"60px"},children:[(0,b.jsx)("h3",{style:{fontSize:"1.5rem",fontWeight:"700",marginBottom:"24px",color:"white",paddingLeft:"16px",borderLeft:"4px solid #fff"},children:f(a.date)}),(0,b.jsx)(R,{children:a.trades.map(a=>(0,b.jsxs)(S,{children:[(0,b.jsxs)(T,{children:[(0,b.jsxs)(U,{status:a.status,children:[(0,b.jsx)("div",{className:"status-dot"}),(0,b.jsx)("span",{className:"status-text",children:"win"===a.status?"Profitable Trade":"loss"===a.status?"Learning Experience":"No Trade"})]}),(0,b.jsxs)(aa,{onClick:()=>d(a.id),children:[(0,b.jsx)(ac,{size:16}),"Delete"]})]}),(0,b.jsxs)(V,{children:[a.imageId&&c[a.imageId]&&(0,b.jsxs)(W,{onClick:()=>e(c[a.imageId]),children:[(0,b.jsx)(_,{src:c[a.imageId],alt:"Trade chart"}),(0,b.jsx)(X,{children:(0,b.jsxs)("div",{className:"zoom-hint",children:[(0,b.jsx)(ad,{size:18}),"View Full Screen"]})})]}),a.notes&&(0,b.jsxs)(Y,{hasImage:!!a.imageId,children:[(0,b.jsxs)(Z,{children:[(0,b.jsx)(ae,{size:16}),"Trade Notes"]}),(0,b.jsx)($,{children:a.notes})]})]})]},a.id))})]},a.date)),0===a.length&&(0,b.jsxs)("div",{style:{textAlign:"center",padding:"80px 20px",background:"rgba(255, 255, 255, 0.03)",borderRadius:"24px",border:"1px solid rgba(255, 255, 255, 0.08)"},children:[(0,b.jsx)(A,{size:64,style:{marginBottom:"24px",opacity:.3}}),(0,b.jsx)("h3",{style:{color:"white",marginBottom:"8px",fontSize:"1.5rem",fontWeight:"700"},children:"No Journal Entries"}),(0,b.jsx)("p",{style:{color:"#A1A1AA"},children:"Add your first journal entry to get started!"})]})]}),ag=h("chevron-left",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]),ah=h("chevron-right",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]),ai=h("save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]),aj="rgba(18, 18, 18, 0.6)",ak="rgba(30, 30, 30, 0.6)",al="#FFFFFF",am="#22C55E",an="#EF4444",ao={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},ap="rgba(255, 255, 255, 0.08)",aq="rgba(255, 255, 255, 0.15)",ar="8px",as="16px",at="backdrop-filter: blur(12px);",au=m.default.div.withConfig({displayName:"Calendar.styles__CalendarWrapper",componentId:"sc-254f1d7-0"})`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  color: ${ao.primary};
`,av=m.default.div.withConfig({displayName:"Calendar.styles__CalendarHeader",componentId:"sc-254f1d7-1"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`,aw=m.default.h2.withConfig({displayName:"Calendar.styles__MonthYearTitle",componentId:"sc-254f1d7-2"})`
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  min-width: 200px;
  text-align: center;
`,ax=m.default.button.withConfig({displayName:"Calendar.styles__NavButton",componentId:"sc-254f1d7-3"})`
  background: ${aj};
  border: 1px solid ${ap};
  color: ${ao.primary};
  padding: 8px;
  border-radius: ${ar};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  ${at}

  &:hover {
    background: ${ak};
    border-color: ${aq};
  }
`,ay=m.default.div.withConfig({displayName:"Calendar.styles__CalendarGrid",componentId:"sc-254f1d7-4"})`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  background: ${ap};
  border: 1px solid ${ap};
  border-radius: ${as};
  overflow: hidden;
  ${at}
`,az=m.default.div.withConfig({displayName:"Calendar.styles__DayHeader",componentId:"sc-254f1d7-5"})`
  background: rgba(255, 255, 255, 0.03);
  padding: 12px;
  text-align: center;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${ao.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`,aA=m.default.div.withConfig({displayName:"Calendar.styles__DayCell",componentId:"sc-254f1d7-6"})`
  background: ${a=>a.isToday?"rgba(255, 255, 255, 0.08)":"rgba(18, 18, 18, 0.6)"};
  min-height: 100px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.2s ease;
  border: ${a=>a.isToday?"1px solid rgba(255, 255, 255, 0.2)":"1px solid transparent"};

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }

  @media (max-width: 768px) {
    min-height: 80px;
    padding: 8px;
  }
`,aB=m.default.span.withConfig({displayName:"Calendar.styles__DayNumber",componentId:"sc-254f1d7-7"})`
  font-size: 1rem;
  font-weight: ${a=>a.isToday?"700":"500"};
  color: ${a=>a.isToday?al:ao.secondary};
`,aC=m.default.div.withConfig({displayName:"Calendar.styles__PnLAmount",componentId:"sc-254f1d7-8"})`
  font-size: 0.9rem;
  font-weight: 700;
  text-align: right;
  color: ${a=>a.isProfit?am:an};
`,aD=m.default.div.withConfig({displayName:"Calendar.styles__StatsContainer",componentId:"sc-254f1d7-9"})`
  display: flex;
  gap: 16px;
  background: ${aj};
  padding: 12px 20px;
  border-radius: ${ar};
  border: 1px solid ${ap};
  ${at}
`,aE=m.default.div.withConfig({displayName:"Calendar.styles__StatItem",componentId:"sc-254f1d7-10"})`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,aF=m.default.span.withConfig({displayName:"Calendar.styles__StatLabel",componentId:"sc-254f1d7-11"})`
  font-size: 0.75rem;
  color: ${ao.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`,aG=m.default.span.withConfig({displayName:"Calendar.styles__StatValue",componentId:"sc-254f1d7-12"})`
  font-size: 1rem;
  font-weight: 700;
  color: ${a=>void 0===a.isPositive?ao.primary:a.isPositive?am:an};
`,aH=m.keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,aI="#FFFFFF",aJ={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},aK="rgba(255, 255, 255, 0.08)",aL="rgba(255, 255, 255, 0.15)",aM="8px",aN="24px",aO="backdrop-filter: blur(12px);",aP=m.default.div.withConfig({displayName:"TradeDialog.styles__DialogOverlay",componentId:"sc-f9e3884c-0"})`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2000;
  padding: 20px;
  animation: ${aH} 0.2s ease-out;
`,aQ=m.default.div.withConfig({displayName:"TradeDialog.styles__Dialog",componentId:"sc-f9e3884c-1"})`
  background: rgba(18, 18, 18, 0.85);
  border: 1px solid ${aK};
  border-radius: ${aN};
  padding: 40px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  ${aO}
  animation: ${aH} 0.3s ease-out;

  @media (max-width: 768px) {
    padding: 24px;
    max-width: 90%;
  }
`,aR=m.default.h2.withConfig({displayName:"TradeDialog.styles__DialogTitle",componentId:"sc-f9e3884c-2"})`
  color: ${aJ.primary};
  margin: 0 0 32px 0;
  font-size: 1.75rem;
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.02em;
`,aS=m.default.div.withConfig({displayName:"TradeDialog.styles__FormGroup",componentId:"sc-f9e3884c-3"})`
  margin-bottom: 24px;
`,aT=m.default.label.withConfig({displayName:"TradeDialog.styles__Label",componentId:"sc-f9e3884c-4"})`
  display: block;
  color: ${aJ.secondary};
  margin-bottom: 10px;
  font-weight: 500;
  font-size: 0.9rem;
`,aU=m.default.div.withConfig({displayName:"TradeDialog.styles__StatusToggle",componentId:"sc-f9e3884c-5"})`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 32px;
`,aV=m.default.button.withConfig({displayName:"TradeDialog.styles__StatusButton",componentId:"sc-f9e3884c-6"})`
  padding: 16px;
  border: 1px solid ${a=>a.active?"rgba(255,255,255,0.2)":aK};
  border-radius: ${aM};
  background: ${a=>a.active?"rgba(255, 255, 255, 0.1)":"rgba(255, 255, 255, 0.02)"};
  color: ${a=>a.active?aJ.primary:aJ.secondary};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.9rem;
  ${aO}

  &:hover {
    background: ${a=>a.active?"rgba(255, 255, 255, 0.15)":"rgba(255, 255, 255, 0.05)"};
    border-color: ${a=>a.active?"rgba(255,255,255,0.3)":aL};
  }
`,aW=m.default.textarea.withConfig({displayName:"TradeDialog.styles__TextArea",componentId:"sc-f9e3884c-7"})`
  width: 100%;
  padding: 16px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid ${aK};
  border-radius: ${aM};
  color: ${aJ.primary};
  font-size: 1rem;
  resize: vertical;
  min-height: 120px;
  transition: all 0.2s ease;
  font-family: inherit;
  line-height: 1.6;

  &:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.3);
    background: rgba(0, 0, 0, 0.5);
  }

  &::placeholder {
    color: ${aJ.tertiary};
  }
`,aX=m.default.div.withConfig({displayName:"TradeDialog.styles__ImagePreview",componentId:"sc-f9e3884c-8"})`
  width: 100%;
  max-height: 300px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px dashed ${aK};
  border-radius: ${aM};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${aJ.tertiary};
  margin-bottom: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    border-color: ${aJ.secondary};
    background: rgba(255, 255, 255, 0.05);
  }
`,aY=m.default.img.withConfig({displayName:"TradeDialog.styles__PreviewImage",componentId:"sc-f9e3884c-9"})`
  width: 100%;
  height: auto;
  max-height: 300px;
  object-fit: contain;
`,aZ=m.default.input.withConfig({displayName:"TradeDialog.styles__FileInput",componentId:"sc-f9e3884c-10"})`
  display: none;
`,a$=m.default.label.withConfig({displayName:"TradeDialog.styles__UploadButton",componentId:"sc-f9e3884c-11"})`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid ${aK};
  border-radius: ${aM};
  color: ${aJ.secondary};
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  margin-bottom: 20px;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: ${aJ.secondary};
    color: ${aJ.primary};
  }
`,a_=m.default.div.withConfig({displayName:"TradeDialog.styles__DialogActions",componentId:"sc-f9e3884c-12"})`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 32px;
`,a0=m.default.button.withConfig({displayName:"TradeDialog.styles__Button",componentId:"sc-f9e3884c-13"})`
  padding: 14px;
  border: none;
  border-radius: ${aM};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.95rem;

  &.primary {
    background: ${aI};
    color: black;
    
    &:hover {
      background: #E4E4E7;
      transform: translateY(-1px);
    }
  }

  &.secondary {
    background: transparent;
    color: ${aJ.secondary};
    border: 1px solid ${aK};
    
    &:hover {
      background: rgba(255, 255, 255, 0.05);
      color: ${aJ.primary};
    }
  }
`,a1=({pnlData:a,setPnlData:d})=>{let[e,f]=(0,c.useState)(new Date),[g,h]=(0,c.useState)(null),[i,j]=(0,c.useState)(!1),[k,l]=(0,c.useState)(""),m=e.getFullYear(),n=e.getMonth(),o=a=>{let b=a.getFullYear(),c=String(a.getMonth()+1).padStart(2,"0"),d=String(a.getDate()).padStart(2,"0");return`${b}-${c}-${d}`},p=new Date(m,n+1,0).getDate(),q=new Date(m,n,1).getDay(),r=[];for(let a=0;a<q;a++)r.push(null);for(let a=1;a<=p;a++)r.push(new Date(m,n,a));let s=o(new Date),t=(()=>{let b=0,c=0;for(let d=1;d<=p;d++){let e=o(new Date(m,n,d));void 0!==a[e]&&(b+=a[e],c++)}return{total:b,daysCount:c}})();return(0,b.jsxs)(au,{children:[(0,b.jsxs)(av,{children:[(0,b.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[(0,b.jsx)(ax,{onClick:()=>f(new Date(m,n-1,1)),children:(0,b.jsx)(ag,{size:20})}),(0,b.jsx)(aw,{children:e.toLocaleDateString("en-US",{month:"long",year:"numeric"})}),(0,b.jsx)(ax,{onClick:()=>f(new Date(m,n+1,1)),children:(0,b.jsx)(ah,{size:20})}),(0,b.jsx)(ax,{onClick:()=>f(new Date),style:{marginLeft:"8px",padding:"8px 16px",fontSize:"0.9rem",fontWeight:"600"},children:"Today"})]}),(0,b.jsxs)(aD,{children:[(0,b.jsxs)(aE,{children:[(0,b.jsx)(aF,{children:"Total PnL"}),(0,b.jsxs)(aG,{isPositive:t.total>=0,children:[t.total>=0?"+":"","$",Math.abs(t.total).toFixed(2)]})]}),(0,b.jsx)("div",{style:{width:"1px",background:"rgba(255,255,255,0.1)",height:"100%"}}),(0,b.jsxs)(aE,{children:[(0,b.jsx)(aF,{children:"Traded Days"}),(0,b.jsx)(aG,{children:t.daysCount})]})]})]}),(0,b.jsxs)(ay,{children:[["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(a=>(0,b.jsx)(az,{children:a},a)),r.map((c,d)=>{if(!c)return(0,b.jsx)("div",{style:{background:"rgba(0,0,0,0.2)"}},`empty-${d}`);let e=o(c),f=a[e],g=e===s;return(0,b.jsxs)(aA,{isToday:g,onClick:()=>(b=>{if(!b)return;let c=o(b);h(c),l(a[c]?a[c].toString():""),j(!0)})(c),children:[(0,b.jsx)(aB,{isToday:g,children:c.getDate()}),void 0!==f&&(0,b.jsxs)(aC,{isProfit:f>=0,children:[f>=0?"+":"",f.toFixed(2)]})]},d)})]}),i&&(0,b.jsx)(aP,{onClick:()=>j(!1),children:(0,b.jsxs)(aQ,{onClick:a=>a.stopPropagation(),children:[(0,b.jsxs)(aR,{children:["PnL for ",g]}),(0,b.jsxs)("form",{onSubmit:a=>{if(a.preventDefault(),g){let a=parseFloat(k);d(b=>{let c={...b};return isNaN(a)&&""===k.trim()?delete c[g]:c[g]=a,c}),j(!1)}},children:[(0,b.jsxs)(aS,{children:[(0,b.jsx)(aT,{children:"Profit / Loss Amount ($)"}),(0,b.jsx)(aW,{as:"input",type:"number",step:"0.01",placeholder:"Enter amount (e.g. 100 or -50)",value:k,onChange:a=>l(a.target.value),autoFocus:!0,style:{minHeight:"auto"}})]}),(0,b.jsxs)(a_,{children:[(0,b.jsx)(a0,{type:"button",className:"secondary",onClick:()=>j(!1),children:"Cancel"}),(0,b.jsxs)(a0,{type:"submit",className:"primary",children:[(0,b.jsx)(ai,{size:18}),"Save PnL"]})]})]})]})})]})},a2=h("upload",[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]),a3=h("trending-up",[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]]),a4=h("trending-down",[["path",{d:"M16 17h6v-6",key:"t6n2it"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7",key:"x473p"}]]),a5=({formData:a,handleInputChange:d,handleImageUpload:e,handleFormSubmit:f,closeDialog:g,setSelectedFile:h})=>{let i=(0,c.useRef)(null);return(0,b.jsx)(aP,{onClick:g,children:(0,b.jsxs)(aQ,{onClick:a=>a.stopPropagation(),children:[(0,b.jsx)(aR,{children:"Add Journal Entry"}),(0,b.jsxs)("form",{onSubmit:f,children:[(0,b.jsxs)(aS,{children:[(0,b.jsx)(aT,{children:"Trade Status"}),(0,b.jsxs)(aU,{children:[(0,b.jsxs)(aV,{type:"button",active:"win"===a.status,onClick:()=>d("status","win"),children:[(0,b.jsx)(a3,{size:20,color:"#22C55E"}),"Win"]}),(0,b.jsxs)(aV,{type:"button",active:"loss"===a.status,onClick:()=>d("status","loss"),children:[(0,b.jsx)(a4,{size:20,color:"#EF4444"}),"Loss"]}),(0,b.jsxs)(aV,{type:"button",active:"none"===a.status,onClick:()=>d("status","none"),children:[(0,b.jsx)(k,{size:20,color:"#A1A1AA"}),"No Trade"]})]})]}),(0,b.jsxs)(aS,{children:[(0,b.jsx)(aT,{children:"Chart Screenshot (Optional)"}),a.image?(0,b.jsx)(aX,{onClick:()=>{d("image",""),h(null),a.image.startsWith("blob:")&&URL.revokeObjectURL(a.image)},children:(0,b.jsx)(aY,{src:a.image,alt:"Preview"})}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)(a$,{htmlFor:"file-input",children:[(0,b.jsx)(a2,{size:20}),"Choose Screenshot"]}),(0,b.jsx)(aZ,{id:"file-input",type:"file",accept:"image/*",ref:i,onChange:e})]})]}),(0,b.jsxs)(aS,{children:[(0,b.jsx)(aT,{children:"Trade Notes (Optional)"}),(0,b.jsx)(aW,{placeholder:"How did you feel? What was the setup?...",value:a.notes,onChange:a=>d("notes",a.target.value)})]}),(0,b.jsxs)(a_,{children:[(0,b.jsx)(a0,{type:"button",className:"secondary",onClick:g,children:"Cancel"}),(0,b.jsxs)(a0,{type:"submit",className:"primary",children:[(0,b.jsx)(ai,{size:18}),"Save Entry"]})]})]})]})})},a6=()=>(0,b.jsx)("footer",{className:"mt-12 py-10 border-t border-white/10 flex flex-col items-center justify-center gap-4 animate-in fade-in duration-1000 w-full text-center px-4",children:(0,b.jsxs)("div",{className:"flex flex-col items-center gap-2",children:[(0,b.jsxs)("p",{className:"text-slate-500 text-sm font-medium tracking-wide",children:["Trading Journal © ",new Date().getFullYear()]}),(0,b.jsx)("p",{className:"text-slate-400/80 italic text-xs max-w-sm mt-2",children:'"The goal of a successful trader is to make the best trades. Money is secondary."'})]})}),a7=()=>new Promise((a,b)=>{let c=indexedDB.open("TradingJournalDB",1);c.onerror=()=>b(c.error),c.onsuccess=()=>a(c.result),c.onupgradeneeded=a=>{let b=a.target.result;b.objectStoreNames.contains("images")||b.createObjectStore("images",{keyPath:"id"})}}),a8=async(a,b)=>{let c=await a7();return new Promise((d,e)=>{let f=c.transaction(["images"],"readwrite").objectStore("images").put({id:a,file:b,timestamp:Date.now()});f.onerror=()=>e(f.error),f.onsuccess=()=>d()})},a9=async a=>{let b=await a7();return new Promise((c,d)=>{let e=b.transaction(["images"],"readonly").objectStore("images").get(a);e.onerror=()=>d(e.error),e.onsuccess=()=>{e.result?c(e.result.file):c(null)}})},ba=async a=>{let b=await a7();return new Promise((c,d)=>{let e=b.transaction(["images"],"readwrite").objectStore("images").delete(a);e.onerror=()=>d(e.error),e.onsuccess=()=>c()})},bb=h("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),bc=m.keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,bd="#000000",be={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},bf=m.default.div.withConfig({displayName:"page.styles__AppContainer",componentId:"sc-cd69d76-0"})`
  min-height: 100vh;
  background-color: ${bd};
  background-image: 
    radial-gradient(circle at 15% 50%, rgba(76, 29, 149, 0.4), transparent 40%), 
    radial-gradient(circle at 85% 30%, rgba(56, 189, 248, 0.25), transparent 40%),
    radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.2), transparent 50%);
  padding: 40px 20px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: ${be.primary};
  -webkit-font-smoothing: antialiased;
  display: flex;
  flex-direction: column;
  
  @media (max-width: 768px) {
    padding: 20px 16px;
  }
`,bg=m.default.div.withConfig({displayName:"page.styles__Container",componentId:"sc-cd69d76-1"})`
  max-width: 1100px;
  margin: 0 auto;
  width: 100%;
  flex: 1;
`,bh=m.default.div.withConfig({displayName:"page.styles__FullScreenOverlay",componentId:"sc-cd69d76-2"})`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 3000;
  padding: 40px;
  animation: ${bc} 0.3s cubic-bezier(0.4, 0, 0.2, 1);
`,bi=m.default.img.withConfig({displayName:"page.styles__FullScreenImage",componentId:"sc-cd69d76-3"})`
  max-width: 90%;
  max-height: 90%;
  border-radius: ${"16px"};
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  object-fit: contain;
  transform: scale(1);
  animation: ${bc} 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
`,bj=m.default.button.withConfig({displayName:"page.styles__CloseButton",componentId:"sc-cd69d76-4"})`
  position: absolute;
  top: 30px;
  right: 30px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.1);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);
  z-index: 3001;
  
  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: rotate(90deg);
  }
`;function bk(){let[a,d]=(0,c.useState)([]),[e,f]=(0,c.useState)({}),[g,h]=(0,c.useState)("table"),[i,j]=(0,c.useState)(!1),[k,l]=(0,c.useState)(null),[m,n]=(0,c.useState)(null),[o,p]=(0,c.useState)({}),[q,r]=(0,c.useState)({status:"none",image:"",notes:""}),[s,t]=(0,c.useState)(!1);(0,c.useEffect)(()=>{t(!0);let a=localStorage.getItem("tradingJournal"),b=localStorage.getItem("tradingPnL");a&&d(JSON.parse(a)),b&&f(JSON.parse(b))},[]),(0,c.useEffect)(()=>{s&&localStorage.setItem("tradingJournal",JSON.stringify(a))},[a,s]),(0,c.useEffect)(()=>{s&&localStorage.setItem("tradingPnL",JSON.stringify(e))},[e,s]),(0,c.useEffect)(()=>{let b=async()=>{let b={};for(let c of a)if(c.imageId)try{let a=await a9(c.imageId);if(a){let d=URL.createObjectURL(a);b[c.imageId]=d}}catch(a){console.error("Error loading image from DB:",a)}p(b)};a.length>0&&b()},[a]),(0,c.useEffect)(()=>()=>{Object.values(o).forEach(a=>{a.startsWith("blob:")&&URL.revokeObjectURL(a)})},[o]);let u=()=>{j(!1),q.image&&q.image.startsWith("blob:")&&URL.revokeObjectURL(q.image)},v=(a,b)=>{r(c=>({...c,[a]:b}))},w=async b=>{b.preventDefault();let c=new Date().toISOString().split("T")[0];if("none"!==q.status&&a.filter(a=>a.date===c&&"none"!==a.status).length>=10)return void alert("Daily limit of 10 trades reached!");if("none"===q.status&&!m&&!q.notes.trim())return void alert('Please add an image or notes for "No Trade" entries.');let e=Math.random().toString(36).substring(2,11),f=null;if(m){f=`img_${e}`;try{await a8(f,m)}catch(a){console.error("Error saving image to DB:",a),alert("Error saving image. Please try again.");return}}let g={id:e,date:c,status:q.status,imageId:f,notes:q.notes,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),createdAt:Date.now()};if(d(a=>[...a,g]),m){let a=URL.createObjectURL(m);p(b=>({...b,[f]:a}))}u()},x=async b=>{let c=a.find(a=>a.id===b);if(c&&c.imageId)try{await ba(c.imageId),o[c.imageId]&&URL.revokeObjectURL(o[c.imageId]),p(a=>{let b={...a};return delete b[c.imageId],b})}catch(a){console.error("Error deleting image from DB:",a)}d(a=>a.filter(a=>a.id!==b))},y=(()=>{let a=[];for(let b=0;b<7;b++){let c=new Date;c.setDate(c.getDate()-b),a.push(c.toISOString().split("T")[0])}return a})(),A=y.map(b=>({date:b,trades:a.filter(a=>a.date===b).filter(a=>a.imageId||a.notes).sort((a,b)=>b.createdAt-a.createdAt)})).filter(a=>a.trades.length>0);return s?(0,b.jsxs)(bf,{children:[(0,b.jsxs)(bg,{children:[(0,b.jsx)(z,{viewMode:g,setViewMode:h,openDialog:()=>{r({status:"none",image:"",notes:""}),n(null),j(!0)}}),"table"===g?(0,b.jsx)(ab,{recentDates:y,getTradesForDate:b=>a.filter(a=>a.date===b&&"none"!==a.status).sort((a,b)=>b.createdAt-a.createdAt)}):"post"===g?(0,b.jsx)(af,{journalTradesByDate:A,imageUrls:o,deleteTrade:x,handleImageClick:l,formatDateHeader:a=>a===new Date().toISOString().split("T")[0]?"Today":new Date(a).toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}):(0,b.jsx)(a1,{pnlData:e,setPnlData:f}),i&&(0,b.jsx)(a5,{formData:q,handleInputChange:v,handleImageUpload:a=>{let b=a.target.files?.[0];b&&(n(b),v("image",URL.createObjectURL(b)))},handleFormSubmit:w,closeDialog:u,setSelectedFile:n}),k&&(0,b.jsxs)(bh,{onClick:()=>l(null),children:[(0,b.jsx)(bi,{src:k,alt:"Full screen trade chart",onClick:a=>a.stopPropagation()}),(0,b.jsx)(bj,{onClick:()=>l(null),children:(0,b.jsx)(bb,{size:24})})]})]}),(0,b.jsx)(a6,{})]}):null}a.s(["default",()=>bk],40777)}];

//# sourceMappingURL=src_app_page_tsx_a7111f3e._.js.map