export type Locale="en"|"hi";
export const normalizeLocale=(v:unknown):Locale=>v==="hi"?"hi":"en";
export function tr(locale:Locale,en:string,hi:string){return locale==="hi"?hi:en}

const occasions:Record<string,string>={"Casual dining":"सामान्य भोजन","Birthday":"जन्मदिन","Anniversary":"सालगिरह","Family gathering":"पारिवारिक समारोह","Corporate party":"कॉर्पोरेट पार्टी","Private dining":"निजी भोजन","Other":"अन्य"};
export function occasionLabel(locale:Locale,value:string){return locale==="hi"?occasions[value]??value:value}

const statuses:Record<string,string>={pending:"लंबित",accepted:"स्वीकृत",preparing:"तैयार हो रहा है",ready:"तैयार",served:"परोसा गया",out_for_delivery:"डिलीवरी के लिए निकला",completed:"पूरा",cancelled:"रद्द",requested:"अनुरोध भेजा",confirmed:"पुष्टि हुई",rejected:"अस्वीकृत",checked_in:"आगमन दर्ज",no_show:"नहीं आए",dine_in:"रेस्टोरेंट में भोजन",takeaway:"पैक करवाएं",delivery:"डिलीवरी"};
export function statusLabel(locale:Locale,value:string){return locale==="hi"?statuses[value]??value.replaceAll("_"," "):value.replaceAll("_"," ")}
