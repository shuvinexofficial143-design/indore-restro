import {and,eq,sql} from "drizzle-orm";
import {database} from "@/lib/db";
import {demoMedia,menuItems,restaurants,demoSessions} from "@/lib/db/schema";
import {allowedRestaurant} from "@/lib/demo-context";
import {validMediaSlot,mediaPath} from "@/lib/domain/media-slot";
import {randomUUID} from "node:crypto";
import {audit} from "@/lib/audit";
import {normalizeImage} from "@/lib/media-processing";
export async function listMedia(restaurantId:string){return database().select({id:demoMedia.id,slot:demoMedia.slot,width:demoMedia.width,height:demoMedia.height}).from(demoMedia).where(eq(demoMedia.restaurantId,restaurantId));}
export async function mediaReadable(restaurantId:string){
 const [r]=await database().select({slug:restaurants.slug,demo:restaurants.demo}).from(restaurants).where(eq(restaurants.id,restaurantId)).limit(1);
 return Boolean(r?.demo&&(r.slug==="royal-table"||await allowedRestaurant(restaurantId)));
}
export async function saveMedia(restaurantId:string,actorId:string,slot:string,file:File){
 if(!validMediaSlot(slot)||!await mediaReadable(restaurantId))throw new Error("Demo unavailable.");
 const normalized=await normalizeImage(file),db=database(),id=randomUUID();
 await db.transaction(async tx=>{
 const [r]=await tx.select({id:restaurants.id,slug:restaurants.slug,demo:restaurants.demo}).from(restaurants).where(eq(restaurants.id,restaurantId)).for("update");if(!r?.demo)throw new Error("Demo only");
 if(r.slug!=="royal-table"){const [d]=await tx.select().from(demoSessions).where(eq(demoSessions.restaurantId,restaurantId)).for("share");if(!d||d.revokedAt||d.expiresAt<=new Date())throw new Error("Demo expired");}
 const [old]=await tx.select({id:demoMedia.id}).from(demoMedia).where(and(eq(demoMedia.restaurantId,restaurantId),eq(demoMedia.slot,slot)));
 if(!old){const [count]=await tx.select({n:sql<number>`count(*)::int`}).from(demoMedia).where(eq(demoMedia.restaurantId,restaurantId));if(count.n>=32)throw new Error("Media library limit: 32 slots.");}
 if(slot.startsWith("menu:")){const dish=slot.slice(5);const [m]=await tx.update(menuItems).set({image:mediaPath(id)}).where(and(eq(menuItems.restaurantId,restaurantId),eq(menuItems.id,dish))).returning({id:menuItems.id});if(!m)throw new Error("Dish unavailable.");}
 await tx.insert(demoMedia).values({id,restaurantId,slot,...normalized}).onConflictDoUpdate({target:[demoMedia.restaurantId,demoMedia.slot],set:{id,...normalized,updatedAt:new Date()}});
 await audit(tx,restaurantId,actorId,"media.updated",slot,"Public demo image replaced");
 });return id;
}
