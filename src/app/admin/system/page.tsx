import Link from "next/link";
import {sql} from "drizzle-orm";
import {requireArea} from "@/lib/session";
import {database} from "@/lib/db";
import {demoEnabled} from "@/lib/demo-context";
import {sandboxConfig} from "@/lib/cashfree-sandbox";
export const dynamic="force-dynamic";
export default async function System(){
 const s=await requireArea("admin");
 const checks=[{label:"Database connection",ok:false,note:"Not verified"},{label:"Schema migrations",ok:false,note:"Not verified"}];
 try{const result=await database().execute(sql`select count(*)::int as n from schema_migrations`);checks[0]={label:"Database connection",ok:true,note:"Query succeeded"};const n=Number(result[0]?.n);checks[1]={label:"Schema migrations",ok:n>=16,note:Number.isFinite(n)?n+" recorded; expected at least 16":"Unknown"};}catch{}
 const flags=[["Shared demo ordering",process.env.ENABLE_DEMO_ORDERS==="1"],["Invite-only isolated demo",demoEnabled()],["Cashfree sandbox configuration",Boolean(sandboxConfig())]] as const;
 return <main id="main" className="shell section inner"><Link href="/admin" className="text-link">← Dashboard</Link><p className="eyebrow">PRIVATE SYSTEM STATUS</p><h1>Deployment <em>readiness.</em></h1><p className="intro">{s.restaurantName} · this page reports runtime configuration and a database probe. It is not a production security certification.</p><div className="dish-grid">{checks.map(c=><article className="booking-card" key={c.label}><h3>{c.label}</h3><p>{c.ok?"PASS":"CHECK"} · {c.note}</p></article>)}{flags.map(([label,active])=><article className="booking-card" key={label}><h3>{label}</h3><p>{active?"Configured / enabled":"Disabled"}</p></article>)}</div><p className="notice">No database URLs, invitation codes or payment secrets are displayed. A configured payment sandbox is not proof that the provider works. Real payments and live fulfilment remain unsupported.</p></main>
}
