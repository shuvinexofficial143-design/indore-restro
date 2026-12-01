"use client";
import {useEffect,useState} from "react";
import Link from "next/link";
import {tr,statusLabel,occasionLabel,type Locale} from "@/lib/domain/locale";
type Booking={id:string;event:boolean;startsAt:string;guests:number;occasion:string;status:string};
export default function BookingTracker({token,locale}:{token:string;locale:Locale}){
 const [data,setData]=useState<Booking|null>(null),[error,setError]=useState(false);
 useEffect(()=>{let active=true,timer:ReturnType<typeof setTimeout>;async function poll(){try{const r=await fetch("/api/bookings/"+token,{cache:"no-store"});if(!r.ok)throw new Error();const v=await r.json();if(active){setData(v);setError(false)}}catch{if(active){setData(null);setError(true)}}finally{if(active)timer=setTimeout(poll,8000)}}void poll();return()=>{active=false;clearTimeout(timer)}},[token]);
 const t=(en:string,hi:string)=>tr(locale,en,hi);
 return <><p className="eyebrow">{t("PRIVATE DEMO BOOKING STATUS","निजी डेमो बुकिंग स्थिति")}</p><h1>{t("Booking","बुकिंग की")} <em>{t("status.","स्थिति।")}</em></h1><p className="intro">{t("Fictional booking. Keep this tracking link private. No real booking or payment.","काल्पनिक बुकिंग। यह लिंक निजी रखें। वास्तविक बुकिंग या भुगतान नहीं है।")}</p>{error?<p role="alert">{t("Booking unavailable or demo expired.","बुकिंग उपलब्ध नहीं या डेमो समाप्त।")}</p>:!data?<p role="status">{t("Loading booking…","बुकिंग लोड हो रही है…")}</p>:<article className="booking-card"><p>#{data.id.slice(0,8)} · {data.event?t("Event","समारोह"):t("Table reservation","टेबल बुकिंग")}</p><h2 aria-live="polite">{statusLabel(locale,data.status)}</h2><p>{new Date(data.startsAt).toLocaleString(locale==="hi"?"hi-IN":"en-IN",{timeZone:"Asia/Kolkata"})} IST</p><p>{data.guests} {t("guests","मेहमान")} · {occasionLabel(locale,data.occasion)}</p></article>}<Link className="btn outline" href="/reserve">{t("New reservation request","नया बुकिंग अनुरोध")}</Link></>
}
