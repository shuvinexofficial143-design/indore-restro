import {changeLanguage} from "@/app/language/actions";
import type {Locale} from "@/lib/domain/locale";
export default function LanguageSwitch({locale}:{locale:Locale}){return <form action={changeLanguage} className="language-switch"><input type="hidden" name="locale" value={locale==="en"?"hi":"en"}/><button type="submit" aria-label={locale==="en"?"Switch to Hindi":"Switch to English"} lang={locale==="en"?"hi":"en"}>{locale==="en"?"हिन्दी":"English"}</button></form>}
