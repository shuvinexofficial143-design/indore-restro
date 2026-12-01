"use client";
import {parseRetry,type RetryAttempt} from "@/lib/domain/retry";
const key=(scope:string)=>"royal-order-attempt-v1:"+scope;
export function readAttempt(scope:string){try{return parseRetry(sessionStorage.getItem(key(scope)))}catch{return null}}
export function writeAttempt(scope:string,attempt:RetryAttempt|null){try{if(attempt)sessionStorage.setItem(key(scope),JSON.stringify(attempt));else sessionStorage.removeItem(key(scope))}catch{}}
export async function fingerprint(value:unknown){const buffer=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(value)));return Array.from(new Uint8Array(buffer),b=>b.toString(16).padStart(2,"0")).join("")}
