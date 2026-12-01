"use server";
import {requireArea} from "@/lib/session";
import {saveMedia} from "@/lib/media-store";
import {validMediaSlot} from "@/lib/domain/media-slot";
import {revalidatePath} from "next/cache";
export async function uploadMedia(_state:string,form:FormData){const s=await requireArea("admin");try{const slot=form.get("slot"),file=form.get("image");if(typeof slot!=="string"||!validMediaSlot(slot)||!(file instanceof File)||form.get("consent")!=="on")return "Select a slot, image and confirm you own the rights.";await saveMedia(s.restaurantId,s.userId,slot,file);revalidatePath("/","layout");return "Image saved."}catch{return "Upload rejected. Use a valid non-animated JPEG/PNG/WebP under 750 KB and an available slot."}}
