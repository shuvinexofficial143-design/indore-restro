"use server";
import {requireArea} from "@/lib/session";
import {audit} from "@/lib/audit";
import {database} from "@/lib/db";
import {websiteContent} from "@/lib/db/schema";
import {mediaKeys} from "@/lib/domain/media";
import {z} from "zod";
import {revalidatePath} from "next/cache";
const input=z.object({headline:z.string().trim().min(2).max(65),headlineAccent:z.string().trim().min(2).max(65),intro:z.string().trim().min(2).max(350),offerTitle:z.string().trim().min(2).max(100),offerText:z.string().trim().max(350),openingHours:z.string().trim().min(2).max(100),cityLabel:z.string().trim().min(2).max(100),accentColor:z.enum(["#d5b578","#e9c46a","#d6a09a","#a9c8a1"]),showOffer:z.boolean(),heroMedia:z.enum(mediaKeys),ambienceMedia:z.enum(mediaKeys),galleryOne:z.enum(mediaKeys),galleryTwo:z.enum(mediaKeys),galleryThree:z.enum(mediaKeys),showGallery:z.boolean(),brandName:z.string().trim().min(2).max(40),brandTagline:z.string().trim().max(60),contactNote:z.string().trim().max(200),showExperience:z.boolean(),showSignature:z.boolean()});
export async function saveWebsite(_state:string,form:FormData){const s=await requireArea("admin");try{const p=input.parse({...Object.fromEntries(form),showOffer:form.get("showOffer")==="on",showGallery:form.get("showGallery")==="on",showExperience:form.get("showExperience")==="on",showSignature:form.get("showSignature")==="on"});await database().transaction(async tx=>{await tx.insert(websiteContent).values({restaurantId:s.restaurantId,...p}).onConflictDoUpdate({target:websiteContent.restaurantId,set:{...p,updatedAt:new Date()}});await audit(tx,s.restaurantId,s.userId,"website.updated",s.restaurantId,"Homepage settings changed")});revalidatePath("/","layout");return "Website content saved."}catch{return "Unable to save. Check all text limits."}}
