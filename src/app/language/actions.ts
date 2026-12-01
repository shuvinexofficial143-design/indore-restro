"use server";
import {cookies} from "next/headers";
import {revalidatePath} from "next/cache";
import {normalizeLocale} from "@/lib/domain/locale";
export async function changeLanguage(form:FormData){const locale=normalizeLocale(form.get("locale"));(await cookies()).set("royal_locale",locale,{httpOnly:true,sameSite:"lax",secure:process.env.NODE_ENV==="production",path:"/",maxAge:31536000});revalidatePath("/","layout")}
