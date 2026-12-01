export const websiteSlots=["logo","hero","ambience","gallery1","gallery2","gallery3"] as const;
export function validMediaSlot(slot:string){return websiteSlots.some(s=>slot==="website:"+s)||/^menu:[A-Za-z0-9-]{1,80}$/.test(slot)}
export function mediaPath(id:string){if(!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(id))throw new Error("Invalid media id");return "/api/media/"+id}
