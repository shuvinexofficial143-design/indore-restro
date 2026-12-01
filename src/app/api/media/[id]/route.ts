import {eq} from "drizzle-orm";
import {database} from "@/lib/db";
import {demoMedia} from "@/lib/db/schema";
import {mediaReadable} from "@/lib/media-store";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){
 const {id}=await params;if(!/^[0-9a-f-]{36}$/.test(id)||!process.env.DATABASE_URL)return new Response("Not found",{status:404});
 try{const [r]=await database().select().from(demoMedia).where(eq(demoMedia.id,id)).limit(1);if(!r||!await mediaReadable(r.restaurantId))return new Response("Not found",{status:404});
 return new Response(Uint8Array.from(Buffer.from(r.payload,"base64")),{headers:{"Content-Type":"image/webp","Cache-Control":"private, no-store","X-Content-Type-Options":"nosniff","Content-Security-Policy":"default-src 'none'; sandbox"}})}catch{return new Response("Not found",{status:404})}
}
