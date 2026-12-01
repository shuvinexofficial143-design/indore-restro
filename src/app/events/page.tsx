import {getLocale} from "@/lib/locale";
import {tr} from "@/lib/domain/locale";
import {orderingRestaurant} from "@/lib/demo-context";
import type { Metadata } from "next";
import DemoBookingRequest from "@/components/demo-booking-request";
export const dynamic="force-dynamic";
import BookingPreview from "@/components/booking-preview";
import {Photo} from "@/components/site";
import {photos} from "@/lib/demo-menu";
export const metadata:Metadata={title:"Private Dining"};
export default async function Events(){const [restaurant,locale]=await Promise.all([orderingRestaurant(),getLocale()]);const enabled=Boolean(restaurant);const t=(en:string,hi:string)=>tr(locale,en,hi);return <main lang={locale} id="main" className="shell section inner booking-layout"><div><p className="eyebrow">{t("PRIVATE DINING · DEMO","निजी समारोह · डेमो")}</p><h1>{t("Celebrate","मिलकर")} <em>{t("together.","जश्न मनाएं।")}</em></h1><p className="intro">{t("Birthdays, anniversaries, family gatherings and corporate occasions. Explore a sample event enquiry.","जन्मदिन, सालगिरह, पारिवारिक और कॉर्पोरेट समारोह के लिए नमूना पूछताछ देखें।")}</p>{enabled?<DemoBookingRequest event locale={locale}/>:<BookingPreview event locale={locale}/>}</div><div className="booking-image"><Photo src={photos.interior} alt="Illustrative private dining space" sizes="(max-width: 750px) 100vw, 40vw"/></div></main>}
