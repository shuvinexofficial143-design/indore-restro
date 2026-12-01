import {cookies} from "next/headers";
import {normalizeLocale} from "@/lib/domain/locale";
export async function getLocale(){return normalizeLocale((await cookies()).get("royal_locale")?.value)}
