(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,52683,e=>{"use strict";var t=e.i(43476),a=e.i(71645);let r=(...e)=>e.filter((e,t,a)=>!!e&&""!==e.trim()&&a.indexOf(e)===t).join(" ").trim(),i=e=>{let t=e.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,t,a)=>a?a.toUpperCase():t.toLowerCase());return t.charAt(0).toUpperCase()+t.slice(1)};var s={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};let n=(0,a.forwardRef)(({color:e="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:n,className:o="",children:d,iconNode:l,...c},p)=>(0,a.createElement)("svg",{ref:p,...s,width:t,height:t,stroke:e,strokeWidth:n?24*Number(i)/Number(t):i,className:r("lucide",o),...!d&&!(e=>{for(let t in e)if(t.startsWith("aria-")||"role"===t||"title"===t)return!0;return!1})(c)&&{"aria-hidden":"true"},...c},[...l.map(([e,t])=>(0,a.createElement)(e,t)),...Array.isArray(d)?d:[d]])),o=(e,t)=>{let s=(0,a.forwardRef)(({className:s,...o},d)=>(0,a.createElement)(n,{ref:d,iconNode:t,className:r(`lucide-${i(e).replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase()}`,`lucide-${e}`,s),...o}));return s.displayName=i(e),s},d=o("grid-3x3",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M3 15h18",key:"5xshup"}],["path",{d:"M9 3v18",key:"fh3hqa"}],["path",{d:"M15 3v18",key:"14nvp0"}]]),l=o("list",[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]]),c=o("calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]),p=o("plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);var g=e.i(97053);let m=g.keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,h="rgba(18, 18, 18, 0.6)",u={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},f="rgba(255, 255, 255, 0.08)",x="4px",y="8px",b=g.default.div.withConfig({displayName:"Header.styles__HeaderRow",componentId:"sc-eb98df62-0"})`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 50px;
  gap: 24px;
  flex-wrap: wrap;
  animation: ${m} 0.6s ease-out;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: center;
    gap: 20px;
    margin-bottom: 30px;
  }
`,w=g.default.h1.withConfig({displayName:"Header.styles__Title",componentId:"sc-eb98df62-1"})`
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
`,j=g.default.div.withConfig({displayName:"Header.styles__ControlsContainer",componentId:"sc-eb98df62-2"})`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
`,k=g.default.div.withConfig({displayName:"Header.styles__ViewToggle",componentId:"sc-eb98df62-3"})`
  display: flex;
  gap: 4px;
  background: ${h};
  padding: 4px;
  border-radius: ${y};
  border: 1px solid ${f};
  ${"backdrop-filter: blur(12px);"}
`,v=g.default.button.withConfig({displayName:"Header.styles__ToggleButton",componentId:"sc-eb98df62-4"})`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 18px;
  border: none;
  border-radius: ${x};
  background: ${e=>e.active?"rgba(255, 255, 255, 0.1)":"transparent"};
  color: ${e=>e.active?u.primary:u.secondary};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  font-size: 0.9rem;
  
  &:hover {
    color: ${u.primary};
    background: ${e=>e.active?"rgba(255, 255, 255, 0.15)":"rgba(255, 255, 255, 0.05)"};
  }
`,C=g.default.button.withConfig({displayName:"Header.styles__AddJournalButton",componentId:"sc-eb98df62-5"})`
  padding: 12px 24px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: ${y};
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
`,_=({viewMode:e,setViewMode:a,openDialog:r})=>(0,t.jsxs)(b,{children:[(0,t.jsx)(w,{onClick:()=>a("table"),children:"Trading Journal"}),(0,t.jsxs)(j,{children:[(0,t.jsxs)(k,{children:[(0,t.jsxs)(v,{active:"table"===e,onClick:()=>a("table"),children:[(0,t.jsx)(d,{size:18}),(0,t.jsx)("span",{children:"Dashboard"})]}),(0,t.jsxs)(v,{active:"post"===e,onClick:()=>a("post"),children:[(0,t.jsx)(l,{size:18}),(0,t.jsx)("span",{children:"Journal"})]}),(0,t.jsxs)(v,{active:"calendar"===e,onClick:()=>a("calendar"),children:[(0,t.jsx)(c,{size:18}),(0,t.jsx)("span",{children:"PnL Calendar"})]})]}),(0,t.jsxs)(C,{onClick:r,children:[(0,t.jsx)(p,{size:20}),(0,t.jsx)("span",{children:"Add Entry"})]})]})]}),$=o("zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),I="rgba(18, 18, 18, 0.6)",N="#22C55E",S="#EF4444",D={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},F="rgba(255, 255, 255, 0.08)",z="4px",T="16px",A="24px",M="backdrop-filter: blur(12px);",L=g.default.div.withConfig({displayName:"View.styles__Table",componentId:"sc-b44f9e10-0"})`
  background: ${I};
  border-radius: ${A};
  border: 1px solid ${F};
  overflow: hidden;
  ${M}
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  
  @media (max-width: 768px) {
    border-radius: ${T};
  }
`,P=g.default.div.withConfig({displayName:"View.styles__TableRow",componentId:"sc-b44f9e10-1"})`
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
`,B=g.default.div.withConfig({displayName:"View.styles__DateCell",componentId:"sc-b44f9e10-2"})`
  font-weight: 600;
  color: ${D.primary};
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 0.95rem;
  
  svg {
    color: ${D.tertiary};
  }

  @media (max-width: 768px) {
    grid-area: date;
  }
`,E=g.default.div.withConfig({displayName:"View.styles__BubblesContainer",componentId:"sc-b44f9e10-3"})`
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    grid-area: bubbles;
  }
`,V=g.default.div.withConfig({displayName:"View.styles__TradeCount",componentId:"sc-b44f9e10-4"})`
  text-align: right;
  font-size: 1rem;
  color: #94a3b8;
  font-weight: 600;

  @media (max-width: 768px) {
    grid-area: count;
  }
`,O=g.default.div.withConfig({displayName:"View.styles__BubbleWrapper",componentId:"sc-b44f9e10-5"})`
  position: relative;
  display: inline-block;
`,U=g.default.div.withConfig({displayName:"View.styles__Bubble",componentId:"sc-b44f9e10-6"})`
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
  
  background: ${e=>{switch(e.status){case"win":return"rgba(34, 197, 94, 0.15)";case"loss":return"rgba(239, 68, 68, 0.15)";default:return"rgba(255, 255, 255, 0.03)"}}};
  
  color: ${e=>{switch(e.status){case"win":return N;case"loss":return S;default:return D.tertiary}}};
  
  border-color: ${e=>{switch(e.status){case"win":return"rgba(34, 197, 94, 0.2)";case"loss":return"rgba(239, 68, 68, 0.2)";default:return"transparent"}}};
  
  &:hover {
    transform: translateY(-2px);
    background: ${e=>{switch(e.status){case"win":return"rgba(34, 197, 94, 0.25)";case"loss":return"rgba(239, 68, 68, 0.25)";default:return"rgba(255, 255, 255, 0.08)"}}};
  }
`,R=g.default.div.withConfig({displayName:"View.styles__PostsContainer",componentId:"sc-b44f9e10-7"})`
  display: grid;
  grid-template-columns: 1fr;
  gap: 32px;
  margin-bottom: 60px;
`,H=g.default.div.withConfig({displayName:"View.styles__PostCard",componentId:"sc-b44f9e10-8"})`
  background: rgba(18, 18, 18, 0.6);
  border-radius: ${A};
  padding: 0;
  border: 1px solid ${F};
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
  ${M}

  &:hover {
    border-color: rgba(255, 255, 255, 0.2);
    transform: translateY(-4px);
    box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.5);
  }
`,W=g.default.div.withConfig({displayName:"View.styles__PostHeader",componentId:"sc-b44f9e10-9"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid ${F};
  background: rgba(255, 255, 255, 0.02);
`,Y=g.default.div.withConfig({displayName:"View.styles__StatusIndicator",componentId:"sc-b44f9e10-10"})`
  display: flex;
  align-items: center;
  gap: 8px;
  
  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${e=>"win"===e.status?N:"loss"===e.status?S:D.primary};
    box-shadow: 0 0 10px ${e=>"win"===e.status?N:"loss"===e.status?S:D.primary};
  }

  .status-text {
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: ${D.primary};
  }
`,J=g.default.div.withConfig({displayName:"View.styles__PostContent",componentId:"sc-b44f9e10-11"})`
  display: flex;
  flex-direction: column;
  gap: 24px;
  padding: 24px;
  
  @media (max-width: 768px) {
    padding: 16px;
    gap: 16px;
  }
`,q=g.default.div.withConfig({displayName:"View.styles__ImageSection",componentId:"sc-b44f9e10-12"})`
  position: relative;
  border-radius: ${T};
  overflow: hidden;
  cursor: pointer;
  border: 1px solid ${F};
  transition: border-color 0.2s ease;
  width: 100%;
  
  &:hover {
    border-color: rgba(255, 255, 255, 0.3);
  }
`,G=g.default.div.withConfig({displayName:"View.styles__ImageOverlay",componentId:"sc-b44f9e10-13"})`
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
  
  ${q}:hover & {
    opacity: 1;
  }
`,K=g.default.div.withConfig({displayName:"View.styles__NotesSection",componentId:"sc-b44f9e10-14"})`
  margin-top: 8px;
  ${e=>!e.hasImage&&`
    margin-top: 0;
  `}
`,Z=g.default.div.withConfig({displayName:"View.styles__NotesHeader",componentId:"sc-b44f9e10-15"})`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  color: ${D.tertiary};
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
`,Q=g.default.div.withConfig({displayName:"View.styles__NotesContent",componentId:"sc-b44f9e10-16"})`
  color: ${D.secondary};
  font-size: 1rem;
  line-height: 1.6;
  white-space: pre-wrap;
`,X=g.default.img.withConfig({displayName:"View.styles__PostImage",componentId:"sc-b44f9e10-17"})`
  width: 100%;
  height: auto;
  display: block;
`,ee=g.default.button.withConfig({displayName:"View.styles__PostDeleteButton",componentId:"sc-b44f9e10-18"})`
  background: transparent;
  color: ${D.tertiary};
  border: none;
  padding: 8px 12px;
  border-radius: ${z};
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  font-size: 0.85rem;
  
  &:hover {
    background: rgba(239, 68, 68, 0.1);
    color: ${S};
  }
`,et=({recentDates:e,getTradesForDate:a})=>(0,t.jsx)(L,{children:e.map(e=>{let r=new Date(e),i=r.getDate(),s=r.toLocaleString("default",{month:"short"}),n=e===new Date().toISOString().split("T")[0],o=a(e),d=10-o.length;return(0,t.jsxs)(P,{children:[(0,t.jsxs)(B,{children:[n?(0,t.jsx)($,{size:18}):(0,t.jsx)(c,{size:18}),i," ",s]}),(0,t.jsxs)(E,{children:[o.map(e=>(0,t.jsx)(O,{children:(0,t.jsx)(U,{status:e.status,children:"win"===e.status?"W":"loss"===e.status?"L":"-"})},e.id)),Array.from({length:d}).map((e,a)=>(0,t.jsx)(O,{children:(0,t.jsx)(U,{status:"none"})},`empty-${a}`))]}),(0,t.jsxs)(V,{children:[o.length,"/10"]})]},e)})}),ea=o("trash-2",[["path",{d:"M10 11v6",key:"nco0om"}],["path",{d:"M14 11v6",key:"outv1u"}],["path",{d:"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",key:"miytrc"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",key:"e791ji"}]]),er=o("zoom-in",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["line",{x1:"21",x2:"16.65",y1:"21",y2:"16.65",key:"13gj7c"}],["line",{x1:"11",x2:"11",y1:"8",y2:"14",key:"1vmskp"}],["line",{x1:"8",x2:"14",y1:"11",y2:"11",key:"durymu"}]]),ei=o("file-text",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]),es=({journalTradesByDate:e,imageUrls:a,deleteTrade:r,handleImageClick:i,formatDateHeader:s})=>(0,t.jsxs)("div",{style:{width:"100%",maxWidth:"800px",margin:"0 auto"},children:[e.map(e=>(0,t.jsxs)("div",{style:{marginBottom:"60px"},children:[(0,t.jsx)("h3",{style:{fontSize:"1.5rem",fontWeight:"700",marginBottom:"24px",color:"white",paddingLeft:"16px",borderLeft:"4px solid #fff"},children:s(e.date)}),(0,t.jsx)(R,{children:e.trades.map(e=>(0,t.jsxs)(H,{children:[(0,t.jsxs)(W,{children:[(0,t.jsxs)(Y,{status:e.status,children:[(0,t.jsx)("div",{className:"status-dot"}),(0,t.jsx)("span",{className:"status-text",children:"win"===e.status?"Profitable Trade":"loss"===e.status?"Learning Experience":"No Trade"})]}),(0,t.jsxs)(ee,{onClick:()=>r(e.id),children:[(0,t.jsx)(ea,{size:16}),"Delete"]})]}),(0,t.jsxs)(J,{children:[e.imageId&&a[e.imageId]&&(0,t.jsxs)(q,{onClick:()=>i(a[e.imageId]),children:[(0,t.jsx)(X,{src:a[e.imageId],alt:"Trade chart"}),(0,t.jsx)(G,{children:(0,t.jsxs)("div",{className:"zoom-hint",children:[(0,t.jsx)(er,{size:18}),"View Full Screen"]})})]}),e.notes&&(0,t.jsxs)(K,{hasImage:!!e.imageId,children:[(0,t.jsxs)(Z,{children:[(0,t.jsx)(ei,{size:16}),"Trade Notes"]}),(0,t.jsx)(Q,{children:e.notes})]})]})]},e.id))})]},e.date)),0===e.length&&(0,t.jsxs)("div",{style:{textAlign:"center",padding:"80px 20px",background:"rgba(255, 255, 255, 0.03)",borderRadius:"24px",border:"1px solid rgba(255, 255, 255, 0.08)"},children:[(0,t.jsx)($,{size:64,style:{marginBottom:"24px",opacity:.3}}),(0,t.jsx)("h3",{style:{color:"white",marginBottom:"8px",fontSize:"1.5rem",fontWeight:"700"},children:"No Journal Entries"}),(0,t.jsx)("p",{style:{color:"#A1A1AA"},children:"Add your first journal entry to get started!"})]})]}),en=o("chevron-left",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]),eo=o("chevron-right",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]),ed=o("save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]),el="rgba(18, 18, 18, 0.6)",ec="rgba(30, 30, 30, 0.6)",ep="#FFFFFF",eg="#22C55E",em="#EF4444",eh={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},eu="rgba(255, 255, 255, 0.08)",ef="rgba(255, 255, 255, 0.15)",ex="8px",ey="16px",eb="backdrop-filter: blur(12px);",ew=g.default.div.withConfig({displayName:"Calendar.styles__CalendarWrapper",componentId:"sc-254f1d7-0"})`
  display: flex;
  flex-direction: column;
  gap: 24px;
  width: 100%;
  color: ${eh.primary};
`,ej=g.default.div.withConfig({displayName:"Calendar.styles__CalendarHeader",componentId:"sc-254f1d7-1"})`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 16px;
`,ek=g.default.h2.withConfig({displayName:"Calendar.styles__MonthYearTitle",componentId:"sc-254f1d7-2"})`
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  min-width: 200px;
  text-align: center;
`,ev=g.default.button.withConfig({displayName:"Calendar.styles__NavButton",componentId:"sc-254f1d7-3"})`
  background: ${el};
  border: 1px solid ${eu};
  color: ${eh.primary};
  padding: 8px;
  border-radius: ${ex};
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  ${eb}

  &:hover {
    background: ${ec};
    border-color: ${ef};
  }
`,eC=g.default.div.withConfig({displayName:"Calendar.styles__CalendarGrid",componentId:"sc-254f1d7-4"})`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1px;
  background: ${eu};
  border: 1px solid ${eu};
  border-radius: ${ey};
  overflow: hidden;
  ${eb}
`,e_=g.default.div.withConfig({displayName:"Calendar.styles__DayHeader",componentId:"sc-254f1d7-5"})`
  background: rgba(255, 255, 255, 0.03);
  padding: 12px;
  text-align: center;
  font-size: 0.8rem;
  font-weight: 600;
  color: ${eh.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`,e$=g.default.div.withConfig({displayName:"Calendar.styles__DayCell",componentId:"sc-254f1d7-6"})`
  background: ${e=>e.isToday?"rgba(255, 255, 255, 0.08)":"rgba(18, 18, 18, 0.6)"};
  min-height: 100px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  cursor: pointer;
  transition: all 0.2s ease;
  border: ${e=>e.isToday?"1px solid rgba(255, 255, 255, 0.2)":"1px solid transparent"};

  &:hover {
    background: rgba(255, 255, 255, 0.05);
  }

  @media (max-width: 768px) {
    min-height: 80px;
    padding: 8px;
  }
`,eI=g.default.span.withConfig({displayName:"Calendar.styles__DayNumber",componentId:"sc-254f1d7-7"})`
  font-size: 1rem;
  font-weight: ${e=>e.isToday?"700":"500"};
  color: ${e=>e.isToday?ep:eh.secondary};
`,eN=g.default.div.withConfig({displayName:"Calendar.styles__PnLAmount",componentId:"sc-254f1d7-8"})`
  font-size: 0.9rem;
  font-weight: 700;
  text-align: right;
  color: ${e=>e.isProfit?eg:em};
`,eS=g.default.div.withConfig({displayName:"Calendar.styles__StatsContainer",componentId:"sc-254f1d7-9"})`
  display: flex;
  gap: 16px;
  background: ${el};
  padding: 12px 20px;
  border-radius: ${ex};
  border: 1px solid ${eu};
  ${eb}
`,eD=g.default.div.withConfig({displayName:"Calendar.styles__StatItem",componentId:"sc-254f1d7-10"})`
  display: flex;
  flex-direction: column;
  gap: 4px;
`,eF=g.default.span.withConfig({displayName:"Calendar.styles__StatLabel",componentId:"sc-254f1d7-11"})`
  font-size: 0.75rem;
  color: ${eh.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
`,ez=g.default.span.withConfig({displayName:"Calendar.styles__StatValue",componentId:"sc-254f1d7-12"})`
  font-size: 1rem;
  font-weight: 700;
  color: ${e=>void 0===e.isPositive?eh.primary:e.isPositive?eg:em};
`,eT=g.keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,eA="#FFFFFF",eM={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},eL="rgba(255, 255, 255, 0.08)",eP="rgba(255, 255, 255, 0.15)",eB="8px",eE="24px",eV="backdrop-filter: blur(12px);",eO=g.default.div.withConfig({displayName:"TradeDialog.styles__DialogOverlay",componentId:"sc-f9e3884c-0"})`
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
  animation: ${eT} 0.2s ease-out;
`,eU=g.default.div.withConfig({displayName:"TradeDialog.styles__Dialog",componentId:"sc-f9e3884c-1"})`
  background: rgba(18, 18, 18, 0.85);
  border: 1px solid ${eL};
  border-radius: ${eE};
  padding: 40px;
  width: 100%;
  max-width: 520px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  ${eV}
  animation: ${eT} 0.3s ease-out;

  @media (max-width: 768px) {
    padding: 24px;
    max-width: 90%;
  }
`,eR=g.default.h2.withConfig({displayName:"TradeDialog.styles__DialogTitle",componentId:"sc-f9e3884c-2"})`
  color: ${eM.primary};
  margin: 0 0 32px 0;
  font-size: 1.75rem;
  font-weight: 700;
  text-align: center;
  letter-spacing: -0.02em;
`,eH=g.default.div.withConfig({displayName:"TradeDialog.styles__FormGroup",componentId:"sc-f9e3884c-3"})`
  margin-bottom: 24px;
`,eW=g.default.label.withConfig({displayName:"TradeDialog.styles__Label",componentId:"sc-f9e3884c-4"})`
  display: block;
  color: ${eM.secondary};
  margin-bottom: 10px;
  font-weight: 500;
  font-size: 0.9rem;
`,eY=g.default.div.withConfig({displayName:"TradeDialog.styles__StatusToggle",componentId:"sc-f9e3884c-5"})`
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 32px;
`,eJ=g.default.button.withConfig({displayName:"TradeDialog.styles__StatusButton",componentId:"sc-f9e3884c-6"})`
  padding: 16px;
  border: 1px solid ${e=>e.active?"rgba(255,255,255,0.2)":eL};
  border-radius: ${eB};
  background: ${e=>e.active?"rgba(255, 255, 255, 0.1)":"rgba(255, 255, 255, 0.02)"};
  color: ${e=>e.active?eM.primary:eM.secondary};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.9rem;
  ${eV}

  &:hover {
    background: ${e=>e.active?"rgba(255, 255, 255, 0.15)":"rgba(255, 255, 255, 0.05)"};
    border-color: ${e=>e.active?"rgba(255,255,255,0.3)":eP};
  }
`,eq=g.default.textarea.withConfig({displayName:"TradeDialog.styles__TextArea",componentId:"sc-f9e3884c-7"})`
  width: 100%;
  padding: 16px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid ${eL};
  border-radius: ${eB};
  color: ${eM.primary};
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
    color: ${eM.tertiary};
  }
`,eG=g.default.div.withConfig({displayName:"TradeDialog.styles__ImagePreview",componentId:"sc-f9e3884c-8"})`
  width: 100%;
  max-height: 300px;
  background: rgba(0, 0, 0, 0.3);
  border: 1px dashed ${eL};
  border-radius: ${eB};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${eM.tertiary};
  margin-bottom: 20px;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    border-color: ${eM.secondary};
    background: rgba(255, 255, 255, 0.05);
  }
`,eK=g.default.img.withConfig({displayName:"TradeDialog.styles__PreviewImage",componentId:"sc-f9e3884c-9"})`
  width: 100%;
  height: auto;
  max-height: 300px;
  object-fit: contain;
`,eZ=g.default.input.withConfig({displayName:"TradeDialog.styles__FileInput",componentId:"sc-f9e3884c-10"})`
  display: none;
`,eQ=g.default.label.withConfig({displayName:"TradeDialog.styles__UploadButton",componentId:"sc-f9e3884c-11"})`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 16px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid ${eL};
  border-radius: ${eB};
  color: ${eM.secondary};
  cursor: pointer;
  transition: all 0.2s ease;
  font-weight: 500;
  margin-bottom: 20px;

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: ${eM.secondary};
    color: ${eM.primary};
  }
`,eX=g.default.div.withConfig({displayName:"TradeDialog.styles__DialogActions",componentId:"sc-f9e3884c-12"})`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 32px;
`,e0=g.default.button.withConfig({displayName:"TradeDialog.styles__Button",componentId:"sc-f9e3884c-13"})`
  padding: 14px;
  border: none;
  border-radius: ${eB};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.95rem;

  &.primary {
    background: ${eA};
    color: black;
    
    &:hover {
      background: #E4E4E7;
      transform: translateY(-1px);
    }
  }

  &.secondary {
    background: transparent;
    color: ${eM.secondary};
    border: 1px solid ${eL};
    
    &:hover {
      background: rgba(255, 255, 255, 0.05);
      color: ${eM.primary};
    }
  }
`,e1=({pnlData:e,setPnlData:r})=>{let[i,s]=(0,a.useState)(new Date),[n,o]=(0,a.useState)(null),[d,l]=(0,a.useState)(!1),[c,p]=(0,a.useState)(""),g=i.getFullYear(),m=i.getMonth(),h=e=>{let t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${r}`},u=new Date(g,m+1,0).getDate(),f=new Date(g,m,1).getDay(),x=[];for(let e=0;e<f;e++)x.push(null);for(let e=1;e<=u;e++)x.push(new Date(g,m,e));let y=h(new Date),b=(()=>{let t=0,a=0;for(let r=1;r<=u;r++){let i=h(new Date(g,m,r));void 0!==e[i]&&(t+=e[i],a++)}return{total:t,daysCount:a}})();return(0,t.jsxs)(ew,{children:[(0,t.jsxs)(ej,{children:[(0,t.jsxs)("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[(0,t.jsx)(ev,{onClick:()=>s(new Date(g,m-1,1)),children:(0,t.jsx)(en,{size:20})}),(0,t.jsx)(ek,{children:i.toLocaleDateString("en-US",{month:"long",year:"numeric"})}),(0,t.jsx)(ev,{onClick:()=>s(new Date(g,m+1,1)),children:(0,t.jsx)(eo,{size:20})}),(0,t.jsx)(ev,{onClick:()=>s(new Date),style:{marginLeft:"8px",padding:"8px 16px",fontSize:"0.9rem",fontWeight:"600"},children:"Today"})]}),(0,t.jsxs)(eS,{children:[(0,t.jsxs)(eD,{children:[(0,t.jsx)(eF,{children:"Total PnL"}),(0,t.jsxs)(ez,{isPositive:b.total>=0,children:[b.total>=0?"+":"","$",Math.abs(b.total).toFixed(2)]})]}),(0,t.jsx)("div",{style:{width:"1px",background:"rgba(255,255,255,0.1)",height:"100%"}}),(0,t.jsxs)(eD,{children:[(0,t.jsx)(eF,{children:"Traded Days"}),(0,t.jsx)(ez,{children:b.daysCount})]})]})]}),(0,t.jsxs)(eC,{children:[["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(e=>(0,t.jsx)(e_,{children:e},e)),x.map((a,r)=>{if(!a)return(0,t.jsx)("div",{style:{background:"rgba(0,0,0,0.2)"}},`empty-${r}`);let i=h(a),s=e[i],n=i===y;return(0,t.jsxs)(e$,{isToday:n,onClick:()=>(t=>{if(!t)return;let a=h(t);o(a),p(e[a]?e[a].toString():""),l(!0)})(a),children:[(0,t.jsx)(eI,{isToday:n,children:a.getDate()}),void 0!==s&&(0,t.jsxs)(eN,{isProfit:s>=0,children:[s>=0?"+":"",s.toFixed(2)]})]},r)})]}),d&&(0,t.jsx)(eO,{onClick:()=>l(!1),children:(0,t.jsxs)(eU,{onClick:e=>e.stopPropagation(),children:[(0,t.jsxs)(eR,{children:["PnL for ",n]}),(0,t.jsxs)("form",{onSubmit:e=>{if(e.preventDefault(),n){let e=parseFloat(c);r(t=>{let a={...t};return isNaN(e)&&""===c.trim()?delete a[n]:a[n]=e,a}),l(!1)}},children:[(0,t.jsxs)(eH,{children:[(0,t.jsx)(eW,{children:"Profit / Loss Amount ($)"}),(0,t.jsx)(eq,{as:"input",type:"number",step:"0.01",placeholder:"Enter amount (e.g. 100 or -50)",value:c,onChange:e=>p(e.target.value),autoFocus:!0,style:{minHeight:"auto"}})]}),(0,t.jsxs)(eX,{children:[(0,t.jsx)(e0,{type:"button",className:"secondary",onClick:()=>l(!1),children:"Cancel"}),(0,t.jsxs)(e0,{type:"submit",className:"primary",children:[(0,t.jsx)(ed,{size:18}),"Save PnL"]})]})]})]})})]})},e2=o("upload",[["path",{d:"M12 3v12",key:"1x0j5s"}],["path",{d:"m17 8-5-5-5 5",key:"7q97r8"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}]]),e5=o("trending-up",[["path",{d:"M16 7h6v6",key:"box55l"}],["path",{d:"m22 7-8.5 8.5-5-5L2 17",key:"1t1m79"}]]),e8=o("trending-down",[["path",{d:"M16 17h6v-6",key:"t6n2it"}],["path",{d:"m22 17-8.5-8.5-5 5L2 7",key:"x473p"}]]),e4=({formData:e,handleInputChange:r,handleImageUpload:i,handleFormSubmit:s,closeDialog:n,setSelectedFile:o})=>{let d=(0,a.useRef)(null);return(0,t.jsx)(eO,{onClick:n,children:(0,t.jsxs)(eU,{onClick:e=>e.stopPropagation(),children:[(0,t.jsx)(eR,{children:"Add Journal Entry"}),(0,t.jsxs)("form",{onSubmit:s,children:[(0,t.jsxs)(eH,{children:[(0,t.jsx)(eW,{children:"Trade Status"}),(0,t.jsxs)(eY,{children:[(0,t.jsxs)(eJ,{type:"button",active:"win"===e.status,onClick:()=>r("status","win"),children:[(0,t.jsx)(e5,{size:20,color:"#22C55E"}),"Win"]}),(0,t.jsxs)(eJ,{type:"button",active:"loss"===e.status,onClick:()=>r("status","loss"),children:[(0,t.jsx)(e8,{size:20,color:"#EF4444"}),"Loss"]}),(0,t.jsxs)(eJ,{type:"button",active:"none"===e.status,onClick:()=>r("status","none"),children:[(0,t.jsx)(c,{size:20,color:"#A1A1AA"}),"No Trade"]})]})]}),(0,t.jsxs)(eH,{children:[(0,t.jsx)(eW,{children:"Chart Screenshot (Optional)"}),e.image?(0,t.jsx)(eG,{onClick:()=>{r("image",""),o(null),e.image.startsWith("blob:")&&URL.revokeObjectURL(e.image)},children:(0,t.jsx)(eK,{src:e.image,alt:"Preview"})}):(0,t.jsxs)(t.Fragment,{children:[(0,t.jsxs)(eQ,{htmlFor:"file-input",children:[(0,t.jsx)(e2,{size:20}),"Choose Screenshot"]}),(0,t.jsx)(eZ,{id:"file-input",type:"file",accept:"image/*",ref:d,onChange:i})]})]}),(0,t.jsxs)(eH,{children:[(0,t.jsx)(eW,{children:"Trade Notes (Optional)"}),(0,t.jsx)(eq,{placeholder:"How did you feel? What was the setup?...",value:e.notes,onChange:e=>r("notes",e.target.value)})]}),(0,t.jsxs)(eX,{children:[(0,t.jsx)(e0,{type:"button",className:"secondary",onClick:n,children:"Cancel"}),(0,t.jsxs)(e0,{type:"submit",className:"primary",children:[(0,t.jsx)(ed,{size:18}),"Save Entry"]})]})]})]})})},e6=()=>(0,t.jsx)("footer",{className:"mt-12 py-10 border-t border-white/10 flex flex-col items-center justify-center gap-4 animate-in fade-in duration-1000 w-full text-center px-4",children:(0,t.jsxs)("div",{className:"flex flex-col items-center gap-2",children:[(0,t.jsxs)("p",{className:"text-slate-500 text-sm font-medium tracking-wide",children:["Trading Journal © ",new Date().getFullYear()]}),(0,t.jsx)("p",{className:"text-slate-400/80 italic text-xs max-w-sm mt-2",children:'"The goal of a successful trader is to make the best trades. Money is secondary."'})]})}),e3=()=>new Promise((e,t)=>{let a=indexedDB.open("TradingJournalDB",1);a.onerror=()=>t(a.error),a.onsuccess=()=>e(a.result),a.onupgradeneeded=e=>{let t=e.target.result;t.objectStoreNames.contains("images")||t.createObjectStore("images",{keyPath:"id"})}}),e9=async(e,t)=>{let a=await e3();return new Promise((r,i)=>{let s=a.transaction(["images"],"readwrite").objectStore("images").put({id:e,file:t,timestamp:Date.now()});s.onerror=()=>i(s.error),s.onsuccess=()=>r()})},e7=async e=>{let t=await e3();return new Promise((a,r)=>{let i=t.transaction(["images"],"readonly").objectStore("images").get(e);i.onerror=()=>r(i.error),i.onsuccess=()=>{i.result?a(i.result.file):a(null)}})},te=async e=>{let t=await e3();return new Promise((a,r)=>{let i=t.transaction(["images"],"readwrite").objectStore("images").delete(e);i.onerror=()=>r(i.error),i.onsuccess=()=>a()})},tt=o("x",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),ta=g.keyframes`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,tr="#000000",ti={primary:"#FFFFFF",secondary:"#A1A1AA",tertiary:"#52525B"},ts=g.default.div.withConfig({displayName:"page.styles__AppContainer",componentId:"sc-cd69d76-0"})`
  min-height: 100vh;
  background-color: ${tr};
  background-image: 
    radial-gradient(circle at 15% 50%, rgba(76, 29, 149, 0.4), transparent 40%), 
    radial-gradient(circle at 85% 30%, rgba(56, 189, 248, 0.25), transparent 40%),
    radial-gradient(circle at 50% 0%, rgba(99, 102, 241, 0.2), transparent 50%);
  padding: 40px 20px;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  color: ${ti.primary};
  -webkit-font-smoothing: antialiased;
  display: flex;
  flex-direction: column;
  
  @media (max-width: 768px) {
    padding: 20px 16px;
  }
`,tn=g.default.div.withConfig({displayName:"page.styles__Container",componentId:"sc-cd69d76-1"})`
  max-width: 1100px;
  margin: 0 auto;
  width: 100%;
  flex: 1;
`,to=g.default.div.withConfig({displayName:"page.styles__FullScreenOverlay",componentId:"sc-cd69d76-2"})`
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
  animation: ${ta} 0.3s cubic-bezier(0.4, 0, 0.2, 1);
`,td=g.default.img.withConfig({displayName:"page.styles__FullScreenImage",componentId:"sc-cd69d76-3"})`
  max-width: 90%;
  max-height: 90%;
  border-radius: ${"16px"};
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.1);
  object-fit: contain;
  transform: scale(1);
  animation: ${ta} 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
`,tl=g.default.button.withConfig({displayName:"page.styles__CloseButton",componentId:"sc-cd69d76-4"})`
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
`;function tc(){let[e,r]=(0,a.useState)([]),[i,s]=(0,a.useState)({}),[n,o]=(0,a.useState)("table"),[d,l]=(0,a.useState)(!1),[c,p]=(0,a.useState)(null),[g,m]=(0,a.useState)(null),[h,u]=(0,a.useState)({}),[f,x]=(0,a.useState)({status:"none",image:"",notes:""}),[y,b]=(0,a.useState)(!1);(0,a.useEffect)(()=>{b(!0);let e=localStorage.getItem("tradingJournal"),t=localStorage.getItem("tradingPnL");e&&r(JSON.parse(e)),t&&s(JSON.parse(t))},[]),(0,a.useEffect)(()=>{y&&localStorage.setItem("tradingJournal",JSON.stringify(e))},[e,y]),(0,a.useEffect)(()=>{y&&localStorage.setItem("tradingPnL",JSON.stringify(i))},[i,y]),(0,a.useEffect)(()=>{let t=async()=>{let t={};for(let a of e)if(a.imageId)try{let e=await e7(a.imageId);if(e){let r=URL.createObjectURL(e);t[a.imageId]=r}}catch(e){console.error("Error loading image from DB:",e)}u(t)};e.length>0&&t()},[e]),(0,a.useEffect)(()=>()=>{Object.values(h).forEach(e=>{e.startsWith("blob:")&&URL.revokeObjectURL(e)})},[h]);let w=()=>{l(!1),f.image&&f.image.startsWith("blob:")&&URL.revokeObjectURL(f.image)},j=(e,t)=>{x(a=>({...a,[e]:t}))},k=async t=>{t.preventDefault();let a=new Date().toISOString().split("T")[0];if("none"!==f.status&&e.filter(e=>e.date===a&&"none"!==e.status).length>=10)return void alert("Daily limit of 10 trades reached!");if("none"===f.status&&!g&&!f.notes.trim())return void alert('Please add an image or notes for "No Trade" entries.');let i=Math.random().toString(36).substring(2,11),s=null;if(g){s=`img_${i}`;try{await e9(s,g)}catch(e){console.error("Error saving image to DB:",e),alert("Error saving image. Please try again.");return}}let n={id:i,date:a,status:f.status,imageId:s,notes:f.notes,timestamp:new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),createdAt:Date.now()};if(r(e=>[...e,n]),g){let e=URL.createObjectURL(g);u(t=>({...t,[s]:e}))}w()},v=async t=>{let a=e.find(e=>e.id===t);if(a&&a.imageId)try{await te(a.imageId),h[a.imageId]&&URL.revokeObjectURL(h[a.imageId]),u(e=>{let t={...e};return delete t[a.imageId],t})}catch(e){console.error("Error deleting image from DB:",e)}r(e=>e.filter(e=>e.id!==t))},C=(()=>{let e=[];for(let t=0;t<7;t++){let a=new Date;a.setDate(a.getDate()-t),e.push(a.toISOString().split("T")[0])}return e})(),$=C.map(t=>({date:t,trades:e.filter(e=>e.date===t).filter(e=>e.imageId||e.notes).sort((e,t)=>t.createdAt-e.createdAt)})).filter(e=>e.trades.length>0);return y?(0,t.jsxs)(ts,{children:[(0,t.jsxs)(tn,{children:[(0,t.jsx)(_,{viewMode:n,setViewMode:o,openDialog:()=>{x({status:"none",image:"",notes:""}),m(null),l(!0)}}),"table"===n?(0,t.jsx)(et,{recentDates:C,getTradesForDate:t=>e.filter(e=>e.date===t&&"none"!==e.status).sort((e,t)=>t.createdAt-e.createdAt)}):"post"===n?(0,t.jsx)(es,{journalTradesByDate:$,imageUrls:h,deleteTrade:v,handleImageClick:p,formatDateHeader:e=>e===new Date().toISOString().split("T")[0]?"Today":new Date(e).toLocaleDateString("en-US",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}):(0,t.jsx)(e1,{pnlData:i,setPnlData:s}),d&&(0,t.jsx)(e4,{formData:f,handleInputChange:j,handleImageUpload:e=>{let t=e.target.files?.[0];t&&(m(t),j("image",URL.createObjectURL(t)))},handleFormSubmit:k,closeDialog:w,setSelectedFile:m}),c&&(0,t.jsxs)(to,{onClick:()=>p(null),children:[(0,t.jsx)(td,{src:c,alt:"Full screen trade chart",onClick:e=>e.stopPropagation()}),(0,t.jsx)(tl,{onClick:()=>p(null),children:(0,t.jsx)(tt,{size:24})})]})]}),(0,t.jsx)(e6,{})]}):null}e.s(["default",()=>tc],52683)}]);