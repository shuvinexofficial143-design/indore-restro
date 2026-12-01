import Link from "next/link";
import Image from "next/image";
import {requireArea} from "@/lib/session";
import {database} from "@/lib/db";
import {menuItems} from "@/lib/db/schema";
import {eq} from "drizzle-orm";
import {listMedia} from "@/lib/media-store";
import {mediaPath,websiteSlots} from "@/lib/domain/media-slot";
import MediaUploader from "@/components/media-uploader";
export const dynamic="force-dynamic";
export default async function MediaPage(){const s=await requireArea("admin"),[assets,dishes]=await Promise.all([listMedia(s.restaurantId),database().select({id:menuItems.id,name:menuItems.name}).from(menuItems).where(eq(menuItems.restaurantId,s.restaurantId)).orderBy(menuItems.name)]);const slots=[...websiteSlots.map(slot=>({value:"website:"+slot,label:"Website: "+slot})),...dishes.map(d=>({value:"menu:"+d.id,label:"Dish: "+d.name}))];return <main id="main" className="shell section inner"><Link href="/admin/website" className="text-link">← Website editor</Link><p className="eyebrow">PUBLIC DEMO MEDIA</p><h1>Image <em>library.</em></h1><p className="intro">{assets.length}/32 slots. Upload your own licensed public photos or logo. Files are resized and converted to WebP, without source metadata. Replacing a slot invalidates its old image URL. No SVG or remote file imports.</p><MediaUploader slots={slots}/><div className="dish-grid">{assets.map(a=><article className="booking-card" key={a.id}><h3>{slots.find(s=>s.value===a.slot)?.label??a.slot}</h3><Image unoptimized src={mediaPath(a.id)} alt="Uploaded demo asset" width={a.width} height={a.height} style={{width:"100%",height:"auto",maxHeight:240,objectFit:"contain"}}/><p>{a.width} × {a.height} · WebP</p></article>)}</div></main>}
