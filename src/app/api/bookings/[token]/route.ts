import {getBookingStatus} from "@/lib/bookings";
export const dynamic="force-dynamic";
export async function GET(_request:Request,{params}:{params:Promise<{token:string}>}){try{const {token}=await params,result=await getBookingStatus(token);return Response.json(result??{error:"Booking not found"},{status:result?200:404,headers:{"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer"}})}catch{return Response.json({error:"Booking status unavailable"},{status:503,headers:{"Cache-Control":"no-store"}})}}
