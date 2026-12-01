import {getLocale} from "@/lib/locale";
import {getCatalog} from "@/lib/ordering";
import {currentCustomer,savedAddresses} from "@/lib/customer-session";
import {customerExperience} from "@/lib/customer-crm";
import CustomerApp from "@/components/customer-app";
export const dynamic="force-dynamic";
export default async function Page({searchParams}:{searchParams:Promise<{view?:string}>}){const locale=await getLocale(),q=await searchParams;const {items,enabled,restaurantId}=await getCatalog(),c=await currentCustomer(),addresses=c?await savedAddresses(c.restaurantId,c.id):[];const experience=c?await customerExperience(c.restaurantId,c.id):null;return <main lang={locale} id="main" className="shell section customer-shell"><CustomerApp key={(restaurantId??"preview")+":"+(c?.id??"guest")} cartScope={(restaurantId??"preview")+":"+(c?.id??"guest")} locale={locale} initialView={q.view==="cart"?"cart":q.view==="checkout"?"checkout":"menu"} items={items} enabled={enabled} addresses={addresses} customerName={c?.name} favorites={experience?.favorites.map(f=>f.id)??[]}/></main>}
