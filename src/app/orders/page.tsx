import Link from "next/link";
import {getLocale} from "@/lib/locale";
import {tr} from "@/lib/domain/locale";
import OrderHistory from "@/components/order-history";
export default async function Orders(){const locale=await getLocale(),t=(en:string,hi:string)=>tr(locale,en,hi);return <main id="main" lang={locale} className="shell section inner"><p className="eyebrow">{t("CUSTOMER · DEMO","ग्राहक · डेमो")}</p><h1>{t("Your","आपके")} <em>{t("orders.","ऑर्डर।")}</em></h1><OrderHistory locale={locale}/><Link className="btn outline" href="/account">{t("Account order history","खाते के पुराने ऑर्डर")}</Link></main>}
