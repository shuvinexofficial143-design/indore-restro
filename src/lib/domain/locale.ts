export type Locale="en"|"hi";
export const normalizeLocale=(v:unknown):Locale=>v==="hi"?"hi":"en";
export function tr(locale:Locale,en:string,hi:string){return locale==="hi"?hi:en}
