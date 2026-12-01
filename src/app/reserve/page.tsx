import {getLocale} from "@/lib/locale";
import {tr} from "@/lib/domain/locale";
import {orderingRestaurant} from "@/lib/demo-context";
import type { Metadata } from "next";
import DemoBookingRequest from "@/components/demo-booking-request";
export const dynamic="force-dynamic";
import BookingPreview from "@/components/booking-preview";
import {Photo} from "@/components/site";
import {photos} from "@/lib/demo-menu";
export const metadata:Metadata={title:"Reservation Preview"};
export default async function Reserve(){const [restaurant,locale]=await Promise.all([orderingRestaurant(),getLocale()]);const enabled=Boolean(restaurant);const t=(en:string,hi:string)=>tr(locale,en,hi);return <main lang={locale} id="main" className="shell section inner booking-layout"><div><p className="eyebrow">{t("RESERVATIONS · DEMO","टेबल बुकिंग · डेमो")}</p><h1>{t("A table","आपके लिए")} <em>{t("for you.","एक टेबल।")}</em></h1><p className="intro">{t("Plan an evening with your favourite people. Explore the booking experience below.","अपनों के साथ एक खूबसूरत शाम की योजना बनाएं। नीचे बुकिंग का डेमो देखें।")}</p>{enabled?<DemoBookingRequest event={false} locale={locale}/>:<BookingPreview locale={locale}/>}</div><div className="booking-image"><Photo src={photos.interior} alt="Illustrative restaurant dining room" sizes="(max-width: 750px) 100vw, 40vw"/></div></main>}
