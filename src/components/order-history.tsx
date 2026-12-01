"use client";
import {useSyncExternalStore} from "react";
import {tr,type Locale} from "@/lib/domain/locale";
import Link from "next/link";
const subscribe=(callback:()=>void)=>{window.addEventListener("storage",callback);return()=>window.removeEventListener("storage",callback)};
function snapshot(){try{return sessionStorage.getItem("royal-orders")??"[]"}catch{return "[]"}}
export default function OrderHistory({locale="en"}:{locale?:Locale}){const t=(en:string,hi:string)=>tr(locale,en,hi);const raw=useSyncExternalStore(subscribe,snapshot,()=>"[]");let tokens:string[]=[];try{const parsed=JSON.parse(raw);if(Array.isArray(parsed))tokens=parsed.filter((x:unknown)=>typeof x==="string"&&/^[a-f0-9]{64}$/.test(x)).slice(0,20)}catch{}return <div className="booking-card"><p className="muted">{t("Private tracking links saved in this browser tab session only. No customer account is required.","निजी ट्रैकिंग लिंक केवल इस ब्राउज़र टैब में सहेजे जाते हैं। खाते की आवश्यकता नहीं है।")}</p>{tokens.length?tokens.map((token,i)=><p key={token}><Link className="text-link" href={"/track/"+token}>{t("Demo order","डेमो ऑर्डर")} {i+1} · {t("Open tracking","स्थिति देखें")} →</Link></p>):<p>{t("No saved orders in this session.","इस सत्र में कोई ऑर्डर नहीं है।")}</p>}<Link href="/app" className="btn gold">{t("Browse menu","मेनू देखें")}</Link></div>}
