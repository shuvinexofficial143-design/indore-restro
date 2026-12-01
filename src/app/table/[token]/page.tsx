import {tokenHash} from "@/lib/domain/auth";
import {getLocale} from "@/lib/locale";
import {tr} from "@/lib/domain/locale";
import {notFound} from "next/navigation";
import {getTable} from "@/lib/tables";
import {getCatalog} from "@/lib/ordering";
import CustomerApp from "@/components/customer-app";
import TableRequests from "@/components/table-requests";
export const dynamic="force-dynamic";
export default async function Table({params}:{params:Promise<{token:string}>}){const {token}=await params;const locale=await getLocale();const table=await getTable(token);if(!table)notFound();const catalog=await getCatalog(table.restaurantId);return <main lang={locale} id="main" className="shell section customer-shell"><div className="booking-card"><h2>{table.label}</h2><p className="muted">{tr(locale,"Active dine-in demo session. Additional orders are linked to this table.","सक्रिय टेबल डेमो। अतिरिक्त ऑर्डर इसी टेबल से जुड़ेंगे।")}</p><TableRequests token={token} locale={locale}/></div><CustomerApp key={tokenHash(token)} cartScope={"table:"+tokenHash(token)} locale={locale} items={catalog.items} enabled={catalog.enabled} tableToken={token}/></main>}
