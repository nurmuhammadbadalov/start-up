import { useState, useEffect, useMemo } from "react";
import { CheckCircle2, Cpu, Crown, Gamepad2, Globe, Monitor, Moon, Pencil, Plus, Sun, Trash2, Zap, X } from "lucide-react";

const T={
uz:{home:"Bosh sahifa",pcs:"Kompyuterlar",zones:"Zonalar",admin:"Admin",sub:"Kiber-sport darajasidagi geyming markaz. Eng kuchli kompyuterlar, premium zonalar.",slogan:"KIRING O‘YINGA. HUKMRON BO‘LING.",bookNow:"Hozir band qilish",all:"Barchasi",available:"Bo‘sh",occupied:"Band",reserved:"Bron qilingan",standard:"Standart",vip:"VIP",pro:"Pro VIP",perHour:"soat",free:"bo‘sh joy",from:"dan",pcsTitle:"Kompyuterlar holati",zonesTitle:"Geyming zonalar",std_d:"Qulay kompyuterlar, zamonaviy jihozlar va hamyonbop narxlar.",vip_d:"Premium kompyuterlar, qulay kreslolar va sifatli monitorlar.",pro_d:"Eng kuchli PC, yuqori darajadagi videokartalar, yuqori chastotali monitorlar va eksklyuziv muhit.",date:"Sana",time:"Vaqt",dur:"Davomiyligi (soat)",total:"Jami narx",name:"Ismingiz",phone:"Telefon raqami",confirm:"Tasdiqlash",cancel:"Bekor qilish",eName:"Ism kamida 2 ta belgi bo‘lsin",ePhone:"Telefon raqami noto‘g‘ri",ePast:"O‘tgan vaqtni tanlab bo‘lmaydi",eBusy:"Bu vaqtda kompyuter band",eUnavail:"Bu kompyuter hozir band qilinmaydi",ok:"Bron tasdiqlandi! (demo: faqat shu brauzerda saqlandi)",demo:"Demo rejim: ma’lumotlar faqat shu brauzerda saqlanadi, serverga yuborilmaydi.",specs:"Xususiyatlar",addPc:"Kompyuter qo‘shish",save:"Saqlash",del:"O‘chirish",edit:"Tahrirlash",status:"Holat",zone:"Zona",price:"Soatlik narx",bookings:"Bronlar",totalB:"Jami bronlar",availPc:"Bo‘sh PC",noB:"Bronlar yo‘q",cancelB:"Bronni bekor qilish",zPrices:"Zona narxlari",apply:"Qo‘llash",saved:"Saqlandi",deleted:"O‘chirildi",cancelled:"Bron bekor qilindi",model:"Model",monitor:"Monitor",nothing:"Hech narsa topilmadi"},
ru:{home:"Главная",pcs:"Компьютеры",zones:"Зоны",admin:"Админ",sub:"Гейминг-центр киберспортивного уровня. Мощные ПК, премиальные зоны.",slogan:"ВОЙДИ В ИГРУ. ПРАВЬ МИРОМ.",bookNow:"Забронировать",all:"Все",available:"Свободен",occupied:"Занят",reserved:"Забронирован",standard:"Стандарт",vip:"VIP",pro:"Pro VIP",perHour:"час",free:"свободно",from:"от",pcsTitle:"Состояние компьютеров",zonesTitle:"Игровые зоны",std_d:"Удобные компьютеры, современное оборудование и доступные цены.",vip_d:"Премиальные ПК, удобные кресла и качественные мониторы.",pro_d:"Топовые ПК, мощные видеокарты, мониторы с высокой частотой и эксклюзивная атмосфера.",date:"Дата",time:"Время",dur:"Длительность (часы)",total:"Итого",name:"Ваше имя",phone:"Телефон",confirm:"Подтвердить",cancel:"Отмена",eName:"Имя минимум 2 символа",ePhone:"Неверный номер телефона",ePast:"Нельзя выбрать прошедшее время",eBusy:"Компьютер занят в это время",eUnavail:"Этот компьютер сейчас недоступен",ok:"Бронь подтверждена! (демо: сохранено только в этом браузере)",demo:"Демо-режим: данные хранятся только в этом браузере и не отправляются на сервер.",specs:"Характеристики",addPc:"Добавить ПК",save:"Сохранить",del:"Удалить",edit:"Изменить",status:"Статус",zone:"Зона",price:"Цена в час",bookings:"Брони",totalB:"Всего броней",availPc:"Свободных ПК",noB:"Броней нет",cancelB:"Отменить бронь",zPrices:"Цены зон",apply:"Применить",saved:"Сохранено",deleted:"Удалено",cancelled:"Бронь отменена",model:"Модель",monitor:"Монитор",nothing:"Ничего не найдено"},
en:{home:"Home",pcs:"Computers",zones:"Zones",admin:"Admin",sub:"An esports-grade gaming center. Powerful rigs, premium zones.",slogan:"ENTER THE GAME. RULE THE WORLD.",bookNow:"Book Now",all:"All",available:"Available",occupied:"Occupied",reserved:"Reserved",standard:"Standard",vip:"VIP",pro:"Pro VIP",perHour:"hour",free:"free seats",from:"from",pcsTitle:"Computer Availability",zonesTitle:"Gaming Zones",std_d:"Comfortable gaming computers, modern equipment and affordable hourly prices.",vip_d:"Premium gaming PCs, comfortable chairs and high-quality monitors.",pro_d:"Top-tier PCs, high-end graphics cards, high-refresh monitors and an exclusive atmosphere.",date:"Date",time:"Time",dur:"Duration (hours)",total:"Total price",name:"Your name",phone:"Phone number",confirm:"Confirm",cancel:"Cancel",eName:"Name must be at least 2 characters",ePhone:"Invalid phone number",ePast:"Cannot book a time in the past",eBusy:"This PC is already booked at that time",eUnavail:"This PC cannot be booked right now",ok:"Booking confirmed! (demo: saved in this browser only)",demo:"Demo mode: data is stored in this browser only and is not sent to any server.",specs:"Specifications",addPc:"Add computer",save:"Save",del:"Delete",edit:"Edit",status:"Status",zone:"Zone",price:"Hourly price",bookings:"Reservations",totalB:"Total bookings",availPc:"Available PCs",noB:"No reservations",cancelB:"Cancel booking",zPrices:"Zone prices",apply:"Apply",saved:"Saved",deleted:"Deleted",cancelled:"Booking cancelled",model:"Model",monitor:"Monitor",nothing:"Nothing found"}
};
const ZK={standard:"standard",vip:"vip",pro:"pro"};
const ZC={standard:["#2563eb","#0ea5e9"],vip:["#7c3aed","#c026d3"],pro:["#a855f7","#22d3ee"]};
const mk=(z,n,model,cpu,gpu,ram,mon,price,st)=>({id:"PC-"+String(n).padStart(2,"0"),zone:z,model,cpu,gpu,ram,monitor:mon,price,status:st});
const SEED=[
mk("standard",1,"EMPRIE Core S1","Ryzen 5 5600","RTX 3060 12GB","16GB DDR4","24″ 144Hz IPS",15000,"available"),
mk("standard",2,"EMPRIE Core S1","Ryzen 5 5600","RTX 3060 12GB","16GB DDR4","24″ 144Hz IPS",15000,"occupied"),
mk("standard",3,"EMPRIE Core S2","Core i5-12400F","RTX 3060 Ti","16GB DDR4","24″ 165Hz IPS",16000,"available"),
mk("standard",4,"EMPRIE Core S2","Core i5-12400F","RTX 3060 Ti","16GB DDR4","24″ 165Hz IPS",16000,"reserved"),
mk("standard",5,"EMPRIE Core S2","Core i5-12400F","RTX 3060 Ti","16GB DDR4","24″ 165Hz IPS",16000,"available"),
mk("standard",6,"EMPRIE Core S1","Ryzen 5 5600","RTX 3060 12GB","16GB DDR4","24″ 144Hz IPS",15000,"occupied"),
mk("vip",7,"EMPRIE Elite V1","Core i7-13700F","RTX 4070 Super","32GB DDR5","27″ 2K 165Hz",28000,"available"),
mk("vip",8,"EMPRIE Elite V1","Core i7-13700F","RTX 4070 Super","32GB DDR5","27″ 2K 165Hz",28000,"occupied"),
mk("vip",9,"EMPRIE Elite V2","Ryzen 7 7700X","RTX 4070 Ti Super","32GB DDR5","27″ 2K 180Hz",32000,"available"),
mk("vip",10,"EMPRIE Elite V2","Ryzen 7 7700X","RTX 4070 Ti Super","32GB DDR5","27″ 2K 180Hz",32000,"reserved"),
mk("vip",11,"EMPRIE Elite V1","Core i7-13700F","RTX 4070 Super","32GB DDR5","27″ 2K 165Hz",28000,"available"),
mk("pro",12,"EMPRIE Titan P1","Core i9-14900K","RTX 4090 24GB","64GB DDR5","27″ 360Hz OLED",50000,"available"),
mk("pro",13,"EMPRIE Titan P1","Core i9-14900K","RTX 4090 24GB","64GB DDR5","27″ 360Hz OLED",50000,"occupied"),
mk("pro",14,"EMPRIE Titan P2","Ryzen 9 7950X3D","RTX 4080 Super","64GB DDR5","27″ 280Hz OLED",45000,"available"),
mk("pro",15,"EMPRIE Titan P2","Ryzen 9 7950X3D","RTX 4080 Super","64GB DDR5","27″ 280Hz OLED",45000,"reserved")];
const ld=(k,d)=>{try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}};
const sv=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const fmt=n=>n.toLocaleString("ru-RU")+" UZS";
const SC={available:"#22c55e",occupied:"#ef4444",reserved:"#eab308"};

function PcArt({zone}){const[a,b]=ZC[zone];return(
<svg viewBox="0 0 200 110" className="w-full h-full"><defs><linearGradient id={"g"+zone} x1="0" x2="1"><stop offset="0" stopColor={a}/><stop offset="1" stopColor={b}/></linearGradient></defs>
<rect width="200" height="110" fill="#0b0818"/><circle cx="160" cy="20" r="50" fill={a} opacity=".25" className="glow"/>
<rect x="45" y="14" width="110" height="62" rx="5" fill="#120e24" stroke={"url(#g"+zone+")"} strokeWidth="2.5"/>
<rect x="52" y="21" width="96" height="48" rx="2" fill={"url(#g"+zone+")"} opacity=".55"/>
<path d="M52 62l22-20 18 14 20-24 36 30v7H52z" fill="#0b0818" opacity=".5"/>
<rect x="94" y="76" width="12" height="12" fill="#2a2347"/><rect x="76" y="88" width="48" height="5" rx="2" fill="#2a2347"/>
<rect x="160" y="40" width="22" height="50" rx="3" fill="#120e24" stroke={b} strokeWidth="1.5"/><circle cx="171" cy="55" r="5" fill="none" stroke={a} strokeWidth="2"/><circle cx="171" cy="73" r="5" fill="none" stroke={b} strokeWidth="2"/></svg>)}

function Pill({s,t}){return <span className="text-xs font-semibold px-2 py-1 rounded-full inline-flex items-center gap-1" style={{background:SC[s]+"22",color:SC[s]}}><span className="w-2 h-2 rounded-full" style={{background:SC[s]}}/>{t[s]}</span>}

function PcCard({pc,t,onBook}){const ok=pc.status==="available";return(
<div className="glass overflow-hidden lift up transition-all">
<div className="h-32"><PcArt zone={pc.zone}/></div>
<div className="p-4 space-y-2">
<div className="flex justify-between items-center"><b className="text-lg">{pc.id}</b><Pill s={pc.status} t={t}/></div>
<div className="text-sm font-semibold grad">{pc.model} · {t[pc.zone]}</div>
<div className="text-xs space-y-1" style={{color:"var(--mut)"}}>
<div className="flex gap-2"><Cpu size={14}/>{pc.cpu}</div><div className="flex gap-2"><Zap size={14}/>{pc.gpu} · {pc.ram}</div><div className="flex gap-2"><Monitor size={14}/>{pc.monitor}</div></div>
<div className="flex justify-between items-center pt-1"><b>{fmt(pc.price)}<span className="text-xs font-normal" style={{color:"var(--mut)"}}>/{t.perHour}</span></b>
<button className="btn text-sm" disabled={!ok} onClick={()=>onBook(pc)}>{t.bookNow}</button></div></div></div>)}

function Modal({children,onClose}){return(
<div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60" onClick={onClose}>
<div className="glass w-full max-w-md max-h-[90vh] overflow-auto p-5 up" style={{background:"var(--bg)"}} onClick={e=>e.stopPropagation()}>{children}</div></div>)}

function BookModal({pc,t,res,onClose,onSave,pcs}){
const now=new Date();const d0=now.toISOString().slice(0,10);
const[f,setF]=useState({date:d0,time:String(now.getHours()+1).padStart(2,"0")+":00",dur:1,name:"",phone:""});
const[err,setErr]=useState({});const[done,setDone]=useState(false);
const set=(k,v)=>setF({...f,[k]:v});
const submit=e=>{e.preventDefault();const er={};
if(f.name.trim().length<2)er.name=t.eName;
if(!/^\+?[0-9\s-]{9,15}$/.test(f.phone.trim()))er.phone=t.ePhone;
const s=new Date(f.date+"T"+f.time).getTime(),en=s+f.dur*36e5;
if(isNaN(s)||s<Date.now()-6e4)er.time=t.ePast;
else if(res.some(r=>r.pc===pc.id&&s<r.end&&en>r.start))er.time=t.eBusy;
const cur=pcs.find(p=>p.id===pc.id);if(!cur||cur.status!=="available")er.time=t.eUnavail;
setErr(er);if(Object.keys(er).length)return;
onSave({id:Date.now(),pc:pc.id,zone:pc.zone,name:f.name.trim(),phone:f.phone.trim(),start:s,end:en,total:pc.price*f.dur});setDone(true)};
return(<Modal onClose={onClose}>
<div className="flex justify-between mb-3"><h3 className="text-xl font-bold grad">{pc.id} · {pc.model}</h3><button onClick={onClose}><X/></button></div>
<div className="h-28 rounded-lg overflow-hidden mb-3"><PcArt zone={pc.zone}/></div>
<p className="text-xs mb-3" style={{color:"var(--mut)"}}>{pc.cpu} · {pc.gpu} · {pc.ram} · {pc.monitor} · {t[pc.zone]} · {fmt(pc.price)}/{t.perHour}</p>
{done?<div className="text-center py-6 space-y-3"><CheckCircle2 size={48} className="mx-auto" color="#22c55e"/><p className="font-semibold">{t.ok}</p><button className="btn" onClick={onClose}>OK</button></div>:
<form onSubmit={submit} className="space-y-3" noValidate>
<div className="grid grid-cols-2 gap-3"><label className="text-sm">{t.date}<input type="date" min={d0} className="inp" value={f.date} onChange={e=>set("date",e.target.value)}/></label>
<label className="text-sm">{t.time}<input type="time" className="inp" value={f.time} onChange={e=>set("time",e.target.value)}/></label></div>
{err.time&&<p className="text-red-500 text-xs">{err.time}</p>}
<label className="text-sm block">{t.dur}<select className="inp" value={f.dur} onChange={e=>set("dur",+e.target.value)}>{[1,2,3,4,5,6,8,10,12].map(h=><option key={h} value={h}>{h}</option>)}</select></label>
<label className="text-sm block">{t.name}<input className="inp" value={f.name} onChange={e=>set("name",e.target.value)}/></label>{err.name&&<p className="text-red-500 text-xs">{err.name}</p>}
<label className="text-sm block">{t.phone}<input className="inp" placeholder="+998 90 123 45 67" value={f.phone} onChange={e=>set("phone",e.target.value)}/></label>{err.phone&&<p className="text-red-500 text-xs">{err.phone}</p>}
<div className="flex justify-between items-center glass p-3"><span>{t.total}</span><b className="text-lg grad">{fmt(pc.price*f.dur)}</b></div>
<div className="flex gap-2"><button type="button" className="ghost flex-1" onClick={onClose}>{t.cancel}</button><button className="btn flex-1">{t.confirm}</button></div></form>}
</Modal>)}

function Admin({t,pcs,setPcs,res,setRes,toast}){
const blank={id:"",zone:"standard",model:"",cpu:"",gpu:"",ram:"",monitor:"",price:15000,status:"available"};
const[ed,setEd]=useState(null);const[zp,setZp]=useState({standard:15000,vip:28000,pro:50000});
const save=e=>{e.preventDefault();if(!ed.model.trim()||!ed.cpu.trim()||!ed.gpu.trim()||ed.price<=0){toast(t.nothing);return}
if(ed._new){const n=pcs.length?Math.max(...pcs.map(p=>+p.id.slice(3)))+1:1;setPcs([...pcs,{...ed,_new:undefined,id:"PC-"+String(n).padStart(2,"0")}])}
else setPcs(pcs.map(p=>p.id===ed.id?ed:p));setEd(null);toast(t.saved)};
const F=(k,l,type="text")=><label className="text-xs block">{l}<input type={type} className="inp" value={ed[k]} onChange={e=>setEd({...ed,[k]:type==="number"?+e.target.value:e.target.value})}/></label>;
return(<section className="max-w-6xl mx-auto px-4 py-10 space-y-8">
<h2 className="text-3xl font-bold grad">{t.admin}</h2>
<div className="grid grid-cols-3 gap-3">{[[t.totalB,res.length],[t.availPc,pcs.filter(p=>p.status==="available").length],[t.pcs,pcs.length]].map(([a,b])=><div key={a} className="glass p-4"><div className="text-xs" style={{color:"var(--mut)"}}>{a}</div><div className="text-3xl font-bold grad">{b}</div></div>)}</div>
<div className="glass p-4"><h3 className="font-semibold mb-2">{t.zPrices}</h3><div className="flex flex-wrap gap-3 items-end">
{["standard","vip","pro"].map(z=><label key={z} className="text-xs">{t[z]}<input type="number" className="inp" value={zp[z]} onChange={e=>setZp({...zp,[z]:+e.target.value})}/></label>)}
<button className="btn" onClick={()=>{if(Object.values(zp).some(v=>!(v>0)))return;setPcs(pcs.map(p=>({...p,price:zp[p.zone]})));toast(t.saved)}}>{t.apply}</button></div></div>
<div className="glass p-4 overflow-x-auto"><div className="flex justify-between mb-3"><h3 className="font-semibold">{t.pcs}</h3><button className="btn flex items-center gap-1" onClick={()=>setEd({...blank,_new:true})}><Plus size={16}/>{t.addPc}</button></div>
<table className="w-full text-sm"><tbody>{pcs.map(p=><tr key={p.id} className="border-t" style={{borderColor:"var(--bd)"}}>
<td className="py-2 font-semibold">{p.id}</td><td>{p.model}</td><td>{t[p.zone]}</td><td>{fmt(p.price)}</td>
<td><select className="inp" value={p.status} onChange={e=>{setPcs(pcs.map(x=>x.id===p.id?{...x,status:e.target.value}:x));toast(t.saved)}}>{["available","occupied","reserved"].map(s=><option key={s} value={s}>{t[s]}</option>)}</select></td>
<td className="text-right whitespace-nowrap"><button className="ghost mr-1" title={t.edit} onClick={()=>setEd(p)}><Pencil size={14}/></button><button className="ghost" title={t.del} onClick={()=>{setPcs(pcs.filter(x=>x.id!==p.id));toast(t.deleted)}}><Trash2 size={14} color="#ef4444"/></button></td></tr>)}</tbody></table></div>
<div className="glass p-4 overflow-x-auto"><h3 className="font-semibold mb-2">{t.bookings}</h3>
{res.length===0?<p style={{color:"var(--mut)"}}>{t.noB}</p>:<table className="w-full text-sm"><tbody>{res.map(r=><tr key={r.id} className="border-t" style={{borderColor:"var(--bd)"}}>
<td className="py-2 font-semibold">{r.pc}</td><td>{r.name}</td><td>{r.phone}</td><td>{new Date(r.start).toLocaleString()}</td><td>{(r.end-r.start)/36e5}h</td><td>{fmt(r.total)}</td>
<td className="text-right"><button className="ghost" title={t.cancelB} onClick={()=>{setRes(res.filter(x=>x.id!==r.id));toast(t.cancelled)}}><Trash2 size={14} color="#ef4444"/></button></td></tr>)}</tbody></table>}</div>
{ed&&<Modal onClose={()=>setEd(null)}><form onSubmit={save} className="space-y-2" noValidate>
<h3 className="font-bold grad">{ed._new?t.addPc:ed.id}</h3>{F("model",t.model)}{F("cpu","CPU")}{F("gpu","GPU")}{F("ram","RAM")}{F("monitor",t.monitor)}{F("price",t.price,"number")}
<label className="text-xs block">{t.zone}<select className="inp" value={ed.zone} onChange={e=>setEd({...ed,zone:e.target.value})}>{["standard","vip","pro"].map(z=><option key={z} value={z}>{t[z]}</option>)}</select></label>
<label className="text-xs block">{t.status}<select className="inp" value={ed.status} onChange={e=>setEd({...ed,status:e.target.value})}>{["available","occupied","reserved"].map(s=><option key={s} value={s}>{t[s]}</option>)}</select></label>
<div className="flex gap-2 pt-2"><button type="button" className="ghost flex-1" onClick={()=>setEd(null)}>{t.cancel}</button><button className="btn flex-1">{t.save}</button></div></form></Modal>}
</section>)}

function App(){
const[lang,setLang]=useState(()=>ld("emp_lang","uz"));
const[theme,setTheme]=useState(()=>ld("emp_theme","dark"));
const[pcs,setPcs]=useState(()=>ld("emp_pcs",SEED));
const[res,setRes]=useState(()=>ld("emp_res",[]));
const[page,setPage]=useState("home");
const[flt,setFlt]=useState("all");const[bk,setBk]=useState(null);const[msg,setMsg]=useState("");
const t=T[lang];
useEffect(()=>{sv("emp_lang",lang);document.documentElement.lang=lang},[lang]);
useEffect(()=>{sv("emp_theme",theme);document.documentElement.dataset.theme=theme},[theme]);
useEffect(()=>sv("emp_pcs",pcs),[pcs]);useEffect(()=>sv("emp_res",res),[res]);
useEffect(()=>{if(msg){const i=setTimeout(()=>setMsg(""),2600);return()=>clearTimeout(i)}},[msg]);
const shown=useMemo(()=>pcs.filter(p=>flt==="all"||p.status===flt||p.zone===flt),[pcs,flt]);
const go=p=>{setPage(p);window.scrollTo({top:0,behavior:"smooth"})};
const nav=[["home",t.home],["pcs",t.pcs],["zones",t.zones],["admin",t.admin]];
const filters=["all","available","occupied","reserved","standard","vip","pro"];
return(<div>
<header className="sticky top-0 z-40 glass !rounded-none border-x-0 border-t-0"><div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-3 flex-wrap">
<button onClick={()=>go("home")} className="flex items-center gap-2 text-2xl font-black tracking-widest"><Gamepad2 color="var(--p)"/><span className="grad">EMPRIE</span></button>
<nav className="flex gap-1 ml-auto flex-wrap">{nav.map(([k,l])=><button key={k} onClick={()=>go(k)} className="ghost text-sm" style={page===k?{borderColor:"var(--p)",color:"var(--p)"}:{}}>{l}</button>)}</nav>
<div className="flex gap-2 items-center"><Globe size={16}/>{["uz","ru","en"].map(l=><button key={l} onClick={()=>setLang(l)} className="ghost text-xs uppercase" style={lang===l?{borderColor:"var(--p)",color:"var(--p)",fontWeight:700}:{}}>{l}</button>)}
<button className="ghost" aria-label="theme" onClick={()=>setTheme(theme==="dark"?"light":"dark")}>{theme==="dark"?<Sun size={16}/>:<Moon size={16}/>}</button></div></div></header>
<div className="text-center text-xs py-1" style={{background:"#eab30822",color:"#ca8a04"}}>{t.demo}</div>
{page==="home"&&<>
<section className="relative text-center px-4 py-20 sm:py-28 overflow-hidden"><div className="absolute inset-0 -z-10 glow" style={{background:"radial-gradient(circle at 30% 20%,var(--p),transparent 45%),radial-gradient(circle at 75% 60%,var(--b),transparent 40%)",opacity:.25}}/>
<h1 className="text-5xl sm:text-8xl font-black tracking-widest grad up">EMPRIE</h1>
<p className="mt-4 text-lg sm:text-2xl font-bold tracking-wider up">{t.slogan}</p><p className="mt-3 max-w-xl mx-auto up" style={{color:"var(--mut)"}}>{t.sub}</p>
<div className="mt-8 flex gap-3 justify-center"><button className="btn" onClick={()=>go("pcs")}>{t.bookNow}</button><button className="ghost" onClick={()=>go("zones")}>{t.zones}</button></div></section>
<ZonesSec t={t} pcs={pcs} go={go} setFlt={setFlt}/></>}
{page==="zones"&&<ZonesSec t={t} pcs={pcs} go={go} setFlt={setFlt}/>}
{page==="pcs"&&<section className="max-w-6xl mx-auto px-4 py-10"><h2 className="text-3xl font-bold grad mb-4">{t.pcsTitle}</h2>
<div className="flex gap-2 flex-wrap mb-6">{filters.map(f=><button key={f} onClick={()=>setFlt(f)} className="ghost text-sm" style={flt===f?{background:"var(--p)",color:"#fff"}:{}}>{t[f]}</button>)}</div>
{shown.length?<div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{shown.map(p=><PcCard key={p.id} pc={p} t={t} onBook={setBk}/>)}</div>:<p style={{color:"var(--mut)"}}>{t.nothing}</p>}</section>}
{page==="admin"&&<Admin t={t} pcs={pcs} setPcs={setPcs} res={res} setRes={setRes} toast={setMsg}/>}
{bk&&<BookModal pc={bk} t={t} res={res} pcs={pcs} onClose={()=>setBk(null)} onSave={r=>setRes([...res,r])}/>}
{msg&&<div className="fixed bottom-6 left-1/2 -translate-x-1/2 glass px-4 py-2 z-50 up">{msg}</div>}
<footer className="text-center text-xs py-8" style={{color:"var(--mut)"}}>© 2026 EMPRIE · {t.slogan}</footer></div>)}

function ZonesSec({t,pcs,go,setFlt}){return(
<section className="max-w-6xl mx-auto px-4 py-10"><h2 className="text-3xl font-bold grad mb-6">{t.zonesTitle}</h2>
<div className="grid gap-5 md:grid-cols-3">{["standard","vip","pro"].map(z=>{const l=pcs.filter(p=>p.zone===z);const av=l.filter(p=>p.status==="available").length;const min=l.length?Math.min(...l.map(p=>p.price)):0;const ex=l[0];
return(<div key={z} id={z} className="glass overflow-hidden lift transition-all up"><div className="h-40"><PcArt zone={z}/></div>
<div className="p-5 space-y-3"><div className="flex justify-between items-center"><h3 className="text-xl font-bold flex items-center gap-2">{z!=="standard"&&<Crown size={18} color={ZC[z][0]}/>}{t[z]}</h3><span className="text-sm font-semibold" style={{color:"#22c55e"}}>{av}/{l.length} {t.free}</span></div>
<p className="text-sm" style={{color:"var(--mut)"}}>{t[z+"_d"]}</p>
{ex&&<p className="text-xs" style={{color:"var(--mut)"}}>{t.specs}: {ex.cpu} · {ex.gpu} · {ex.ram} · {ex.monitor}</p>}
<div className="flex justify-between items-center"><b>{t.from} {fmt(min)}/{t.perHour}</b><button className="btn text-sm" onClick={()=>{setFlt(z);go("pcs")}}>{t.bookNow}</button></div></div></div>)})}</div></section>)}

export default App;