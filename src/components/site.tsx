import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Crown, Clock3, MapPin, UtensilsCrossed } from "lucide-react";
import type {defaultContent} from "@/lib/site-content";
import {tr,type Locale} from "@/lib/domain/locale";
import LanguageSwitch from "@/components/language-switch";
import type { Dish } from "@/lib/demo-menu";

export function Brand({content}:{content?:typeof defaultContent}={}) {
  return <Link className="brand" href="/" aria-label={(content?.brandName??"The Royal Table")+" home"}><span className="brand-icon">{content?.uploads.logo?<Image src={content.uploads.logo} alt="" width={32} height={32} unoptimized style={{objectFit:"contain",borderRadius:4}}/>:<Crown size={23} strokeWidth={1.3}/>}</span><span>{content?.brandName??"THE ROYAL TABLE"}<small>{content?.brandTagline??"INDORE · EST. CONCEPT"}</small></span></Link>;
}
export function Header({locale="en",content}:{locale?:Locale;content?:typeof defaultContent}) {
  return <><div className="demo-strip" lang={locale}>SHUVI 360 SHOWCASE <span>· {tr(locale,"Fictional restaurant · Sample menu & prices","काल्पनिक रेस्टोरेंट · नमूना मेनू और मूल्य")}</span><LanguageSwitch locale={locale}/></div><header className="site-header" lang={locale}><div className="nav-wrap"><Brand content={content}/><nav aria-label="Main navigation"><Link href="/menu">{tr(locale,"Menu","मेनू")}</Link><Link href="/app">{tr(locale,"Order app","ऑर्डर ऐप")}</Link><Link href="/#experience">{tr(locale,"Experience","अनुभव")}</Link><Link href="/events">{tr(locale,"Events","समारोह")}</Link></nav><Link className="btn gold nav-cta" href="/reserve">{tr(locale,"Reserve","बुक करें")} <ArrowUpRight size={16}/></Link></div></header><nav lang={locale} className="mobile-nav" aria-label="Mobile navigation"><Link href="/">{tr(locale,"Home","होम")}</Link><Link href="/menu">{tr(locale,"Menu","मेनू")}</Link><Link href="/app">{tr(locale,"Order","ऑर्डर")}</Link><Link href="/events">{tr(locale,"Events","समारोह")}</Link><Link href="/reserve">{tr(locale,"Book","बुकिंग")}</Link></nav></>;
}
export function Photo({src,alt,priority=false,sizes="(max-width: 700px) 100vw, 35vw"}:{src:string;alt:string;priority?:boolean;sizes?:string}) {
  return <Image src={src} alt={alt} fill unoptimized={src.startsWith("/api/media/")} sizes={sizes} preload={priority} className="photo"/>;
}
export function DishCard({dish,locale="en"}:{dish:Dish;locale?:Locale}) {
  return <article className="dish-card">{ dish.image ? <div className="dish-image"><Photo src={dish.image} alt={dish.name}/><span className="image-label">{dish.category}</span></div> : <div className="dish-symbol"><UtensilsCrossed size={27} strokeWidth={1.3}/><span>{dish.category}</span></div>}<div className="dish-body"><div className="dish-title"><h3>{dish.name}</h3><span>₹{dish.price}</span></div><p>{dish.description}</p><span className="diet"><i className={dish.veg?"veg":"nonveg"}/>{dish.veg?tr(locale,"Vegetarian","शाकाहारी"):tr(locale,"Non-vegetarian","मांसाहारी")}</span>{dish.available===false&&<p className="muted small">{tr(locale,"Currently unavailable","अभी उपलब्ध नहीं")}</p>}</div></article>;
}
export function Footer({content,locale="en"}:{content:typeof defaultContent;locale?:Locale}){
 return <footer lang={locale} id="contact" className="site-footer"><div className="shell footer-grid"><div><Brand content={content}/><p>Indian flavours, thoughtful hospitality and memorable moments. A fictional restaurant concept created by Shuvi 360.</p></div><div><h3>{tr(locale,"Explore","देखें")}</h3><Link href="/menu">{tr(locale,"Sample menu","नमूना मेनू")}</Link><Link href="/reserve">{tr(locale,"Reservation preview","बुकिंग का पूर्वावलोकन")}</Link><Link href="/events">{tr(locale,"Private events","निजी समारोह")}</Link><Link href="/demo">{tr(locale,"Explore demo","डेमो देखें")}</Link><Link href="/account">{tr(locale,"Customer account","ग्राहक खाता")}</Link><Link href="/assistant">{tr(locale,"Menu assistant","मेनू सहायक")}</Link></div><div><h3>{tr(locale,"Visit concept","स्थान और समय")}</h3><p><MapPin size={16}/> {content.cityLabel}</p><p><Clock3 size={16}/> {tr(locale,"Sample hours","नमूना समय")}: {content.openingHours}</p><p>{content.contactNote||"Phone, WhatsApp, Instagram and exact location will be configured by the restaurant owner."}</p></div></div><div className="shell footer-bottom"><span>© 2026 {content.brandName} · Demo only</span><Link href="/credits">Photography credits</Link><span>Designed by Shuvi 360</span></div></footer>
}
