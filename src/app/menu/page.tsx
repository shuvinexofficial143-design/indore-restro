import type {Metadata} from "next";
import Link from "next/link";
import MenuExplorer from "@/components/menu-explorer";
import {getLocale} from "@/lib/locale";
import {tr} from "@/lib/domain/locale";
import {getCatalog} from "@/lib/ordering";
export const dynamic="force-dynamic";
export const metadata:Metadata={title:"Sample Menu"};
export default async function Menu(){const [catalog,locale]=await Promise.all([getCatalog(),getLocale()]);const t=(en:string,hi:string)=>tr(locale,en,hi);const dishes=catalog.enabled?catalog.items.map(d=>({id:d.id,name:d.name,category:d.category,price:d.pricePaise/100,veg:d.veg,description:d.description,image:d.image??undefined,available:d.available})):undefined;return <main lang={locale} id="main" className="shell section inner"><p className="eyebrow">{t("THE ROYAL TABLE · SAMPLE MENU","द रॉयल टेबल · नमूना मेनू")}</p><h1>{t("Made to","स्वाद का")} <em>{t("savour.","आनंद लें।")}</em></h1><p className="intro">{t("Browse our concept dishes and illustrative prices.","नमूना व्यंजन और उनके मूल्य देखें।")} {catalog.enabled?t("This menu reflects the current demo restaurant catalog.","यह डेमो रेस्टोरेंट का वर्तमान मेनू है।"):t("Ordering is disabled in this preview.","इस पूर्वावलोकन में ऑर्डर बंद हैं।")}</p><Link className="btn outline" href="/app">{t("Open order app","ऑर्डर ऐप खोलें")}</Link><MenuExplorer dishes={dishes} locale={locale}/></main>}
