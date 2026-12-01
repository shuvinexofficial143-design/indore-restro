"use client";
import {useEffect,useState,useRef} from "react";
import {tr,type Locale} from "@/lib/domain/locale";
type InstallPrompt=Event&{prompt:()=>Promise<void>;userChoice:Promise<{outcome:"accepted"|"dismissed"}>};
export default function PwaRegister({locale="en"}:{locale?:Locale}){
 const [install,setInstall]=useState<InstallPrompt|null>(null),[update,setUpdate]=useState(false),[offline,setOffline]=useState(false),[installing,setInstalling]=useState(false);
 const registration=useRef<ServiceWorkerRegistration|null>(null),reload=useRef(false);
 useEffect(()=>{
 if(process.env.NODE_ENV!=="production"||!("serviceWorker" in navigator))return;
 let active=true;const sync=()=>{if(active)setOffline(!navigator.onLine)};const init=setTimeout(sync,0);window.addEventListener("online",sync);window.addEventListener("offline",sync);
 const prompt=(event:Event)=>{event.preventDefault();if(active)setInstall(event as InstallPrompt)};const installed=()=>{if(active)setInstall(null)};
 window.addEventListener("beforeinstallprompt",prompt);window.addEventListener("appinstalled",installed);
 const controller=()=>{if(reload.current)window.location.reload()};navigator.serviceWorker.addEventListener("controllerchange",controller);
 let registered:ServiceWorkerRegistration|null=null,worker:ServiceWorker|null=null;
 const onState=()=>{if(active&&worker?.state==="installed"&&navigator.serviceWorker.controller)setUpdate(true)};
 const onFound=()=>{worker?.removeEventListener("statechange",onState);worker=registered?.installing??null;worker?.addEventListener("statechange",onState)};
 navigator.serviceWorker.register("/sw.js",{scope:"/"}).then(r=>{if(!active)return;registered=r;registration.current=r;if(r.waiting&&navigator.serviceWorker.controller)setUpdate(true);r.addEventListener("updatefound",onFound);onFound()}).catch(()=>{});
 return()=>{active=false;clearTimeout(init);window.removeEventListener("online",sync);window.removeEventListener("offline",sync);window.removeEventListener("beforeinstallprompt",prompt);window.removeEventListener("appinstalled",installed);navigator.serviceWorker.removeEventListener("controllerchange",controller);registered?.removeEventListener("updatefound",onFound);worker?.removeEventListener("statechange",onState)};
 },[]);
 const t=(en:string,hi:string)=>tr(locale,en,hi);
 async function installApp(){if(!install||installing)return;setInstalling(true);try{await install.prompt();await install.userChoice}catch{}finally{setInstall(null);setInstalling(false)}}
 if(!offline&&!update&&!install)return null;
 return <aside className="pwa-banner" aria-label={t("App status","ऐप स्थिति")}>{offline&&<p role="status">{t("Offline. Reconnect before submitting orders or bookings.","ऑफलाइन हैं। ऑर्डर या बुकिंग भेजने से पहले इंटरनेट जोड़ें।")}</p>}{update&&<button className="btn outline" onClick={()=>{if(!window.confirm(t("Refresh the app now? Unsaved form text may be lost.","ऐप रीफ्रेश करें? अधूरा फॉर्म मिट सकता है।")))return;const waiting=registration.current?.waiting;if(waiting){reload.current=true;waiting.postMessage("ACTIVATE_UPDATE")}else setUpdate(false)}}>{t("Update app","ऐप अपडेट करें")}</button>}{install&&<button className="btn outline" disabled={installing} onClick={installApp}>{t("Install app","ऐप इंस्टॉल करें")}</button>}</aside>
}
