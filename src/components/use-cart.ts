"use client";
import {useCallback,useSyncExternalStore} from "react";
import {restoreCart,type CartLine} from "@/lib/domain/cart";
import type {CatalogItem} from "@/lib/catalog";
const fallback=new Map<string,string>();
const serverSnapshot=()=>"[]";
export function useCart(scope:string,items:CatalogItem[]){
 const key="royal-cart-v1:"+scope;
 const snapshot=useCallback(()=>{try{return sessionStorage.getItem(key)??"[]"}catch{return fallback.get(key)??"[]"}},[key]);
 const subscribe=useCallback((notify:()=>void)=>{const fn=()=>notify();window.addEventListener("royal-cart-change",fn);window.addEventListener("storage",fn);return()=>{window.removeEventListener("royal-cart-change",fn);window.removeEventListener("storage",fn)}},[]);
 const raw=useSyncExternalStore(subscribe,snapshot,serverSnapshot);
 function parse(value:string){try{return restoreCart(JSON.parse(value),items)}catch{return []}}
 const cart=parse(raw);
 function update(fn:(old:CartLine[])=>CartLine[]){const next=JSON.stringify(restoreCart(fn(parse(snapshot())),items));try{sessionStorage.setItem(key,next)}catch{fallback.set(key,next)}window.dispatchEvent(new Event("royal-cart-change"))}
 return [cart,update] as const;
}
