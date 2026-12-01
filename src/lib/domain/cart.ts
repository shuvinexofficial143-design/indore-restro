import type {CatalogItem} from "../catalog";
export type CartLine={id:string;variant:"full"|"half";addon:boolean;quantity:number};
export function unitPrice(item:CatalogItem,variant:CartLine["variant"],addon:boolean){
 const base=variant==="half"?item.halfPaise:item.pricePaise;
 if(base===null||(addon&&item.addonPaise===null))throw new Error("Invalid option");
 return base+(addon?(item.addonPaise??0):0);
}
export function cartTotal(lines:CartLine[],items:CatalogItem[]){
 return lines.reduce((total,line)=>{const item=items.find(i=>i.id===line.id);if(!item||!item.available||!Number.isInteger(line.quantity)||line.quantity<1||line.quantity>20)throw new Error("Invalid cart");return total+unitPrice(item,line.variant,line.addon)*line.quantity;},0);
}

export function restoreCart(raw:unknown,items:CatalogItem[]):CartLine[]{
 if(!Array.isArray(raw))return [];
 const result:CartLine[]=[];
 for(const value of raw.slice(0,30)){
 if(!value||typeof value!=="object")continue;
 const {id,variant,addon,quantity}=value;
 if(typeof id!=="string"||(variant!=="full"&&variant!=="half")||typeof addon!=="boolean"||!Number.isInteger(quantity)||quantity<1||quantity>20)continue;
 const item=items.find(i=>i.id===id);
 if(!item?.available||(variant==="half"&&item.halfPaise===null)||(addon&&item.addonPaise===null))continue;
 const prior=result.find(l=>l.id===id&&l.variant===variant&&l.addon===addon);
 if(prior)prior.quantity=Math.min(20,prior.quantity+quantity);else result.push({id,variant,addon,quantity});
 }
 return result;
}
