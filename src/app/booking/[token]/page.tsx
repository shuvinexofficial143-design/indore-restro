import {notFound} from "next/navigation";
import {getLocale} from "@/lib/locale";
import BookingTracker from "@/components/booking-tracker";
export const dynamic="force-dynamic";
export default async function Page({params}:{params:Promise<{token:string}>}){const {token}=await params;if(!/^[a-f0-9]{64}$/.test(token))notFound();const locale=await getLocale();return <main id="main" lang={locale} className="shell section inner"><BookingTracker token={token} locale={locale}/></main>}
