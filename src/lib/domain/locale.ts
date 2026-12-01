export type Locale="en"|"hi";
export const normalizeLocale=(v:unknown):Locale=>v==="hi"?"hi":"en";
export function tr(locale:Locale,en:string,hi:string){return locale==="hi"?hi:en}

const occasions:Record<string,string>={"Casual dining":"सामान्य भोजन","Birthday":"जन्मदिन","Anniversary":"सालगिरह","Family gathering":"पारिवारिक समारोह","Corporate party":"कॉर्पोरेट पार्टी","Private dining":"निजी भोजन","Other":"अन्य"};
export function occasionLabel(locale:Locale,value:string){return locale==="hi"?occasions[value]??value:value}
