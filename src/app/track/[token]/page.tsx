import {getLocale} from "@/lib/locale";
import Tracker from "@/components/order-tracker";
import {notFound} from "next/navigation";
export const dynamic="force-dynamic";
export default async function Track({params}:{params:Promise<{token:string}>}){const {token}=await params;const locale=await getLocale();if(!/^[a-f0-9]{64}$/.test(token))notFound();return <main lang={locale} id="main" className="shell section inner"><Tracker token={token} locale={locale}/></main>}
