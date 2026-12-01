export type RetryAttempt={key:string;fingerprint:string};
export function parseRetry(raw:string|null):RetryAttempt|null{
 try{const p=JSON.parse(raw??"null");return p&&/^[a-f0-9]{64}$/.test(p.key)&&/^[a-f0-9]{64}$/.test(p.fingerprint)?{key:p.key,fingerprint:p.fingerprint}:null}catch{return null}
}
