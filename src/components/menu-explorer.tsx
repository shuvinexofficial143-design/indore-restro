"use client";
import { useState } from "react";
import { Search } from "lucide-react";
import { DishCard } from "@/components/site";
import { demoMenu,type Dish } from "@/lib/demo-menu";
import {tr,type Locale} from "@/lib/domain/locale";
export default function MenuExplorer({dishes=demoMenu,locale="en"}:{dishes?:readonly Dish[];locale?:Locale}){
 const t=(en:string,hi:string)=>tr(locale,en,hi);
 const categories=["All",...new Set(dishes.map(d=>d.category))];
 const [category,setCategory]=useState("All"),[query,setQuery]=useState(""),[veg,setVeg]=useState(false);
 const visible=dishes.filter(d=>(category==="All"||d.category===category)&&(!veg||d.veg)&&(d.name+" "+d.description).toLowerCase().includes(query.trim().toLowerCase()));
 return <><div className="menu-controls"><label className="search"><Search size={20}/><input placeholder={t("Search dishes…","व्यंजन खोजें…")} value={query} onChange={e=>setQuery(e.target.value)} aria-label={t("Search dishes","व्यंजन खोजें")}/></label><label className="veg-filter"><input type="checkbox" checked={veg} onChange={e=>setVeg(e.target.checked)}/> {t("Vegetarian only","केवल शाकाहारी")}</label></div><div className="chips" aria-label="Menu categories">{categories.map(c=><button type="button" key={c} aria-pressed={c===category} onClick={()=>setCategory(c)}>{c==="All"?t("All","सभी"):c}</button>)}</div><p role="status" className="muted small">{visible.length} {t("sample dishes","नमूना व्यंजन")}</p>{visible.length?<div className="dish-grid">{visible.map(d=><DishCard key={d.id} dish={d} locale={locale}/>)}</div>:<div className="empty"><h2>{t("No dishes found","कोई व्यंजन नहीं मिला")}</h2><p>{t("Try a different search or category.","दूसरा नाम या श्रेणी चुनें।")}</p><button className="btn outline" onClick={()=>{setCategory("All");setQuery("");setVeg(false)}}>{t("Reset filters","फ़िल्टर हटाएं")}</button></div>}</>
}
