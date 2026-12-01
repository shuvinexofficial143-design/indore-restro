import {chromium} from "playwright";
import postgres from "postgres";
import {randomBytes} from "node:crypto";
import assert from "node:assert/strict";
import {hashPassword,tokenHash} from "../src/lib/domain/auth.ts";
const origin="http://127.0.0.1:3000",db=postgres(process.env.DATABASE_URL_UNPOOLED,{max:1}),browser=await chromium.launch();
const token=()=>randomBytes(32).toString("hex");
try{
 const [r]=await db`select id from restaurants where slug='royal-table'`;
 const [waiter]=await db`select id from users where email='waiter@example.invalid'`;
 await db`update staff set active=true where restaurant_id=${r.id} and user_id=${waiter.id}`;
 const [kitchen]=await db`insert into users(email,name,password_hash) values('kitchen@example.invalid','Test Kitchen',${await hashPassword(process.env.BOOTSTRAP_OWNER_PASSWORD)}) returning id`;
 await db`insert into staff(restaurant_id,user_id,role) values(${r.id},${kitchen.id},'kitchen')`;
 const [table]=await db`insert into restaurant_tables(restaurant_id,label,capacity) values(${r.id},'Test Table 01',4) returning id`;
 const tableToken=token();
 const [session]=await db`insert into table_sessions(restaurant_id,table_id,token_hash,waiter_user_id,expires_at) values(${r.id},${table.id},${tokenHash(tableToken)},${waiter.id},now()+interval '1 hour') returning id`;
 const guest=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:"block"});
 await guest.goto(origin+"/table/"+tableToken);
 await guest.getByRole("heading",{name:"Test Table 01"}).waitFor();
 await guest.getByLabel("Search food").fill("Paneer Butter Masala");
 await guest.getByRole("button",{name:"Add",exact:true}).click();
 await guest.getByRole("button",{name:"View cart"}).click();
 await guest.getByRole("button",{name:"Continue to checkout"}).click();
 // Commit the first request on the server, then simulate a lost network response.
 let firstKey="",firstStatus=0;
 await guest.route("**/api/orders",async route=>{firstKey=route.request().postDataJSON().token;const result=await route.fetch();firstStatus=result.status();await route.abort("failed")},{times:1});
 await guest.getByRole("button",{name:"Place demo order"}).click();
 await guest.getByRole("link",{name:"Check previous order attempt"}).waitFor();assert.equal(firstStatus,201);assert.match(firstKey,/^[a-f0-9]{64}$/);
 await guest.goto(origin+"/table/"+tableToken);await guest.getByRole("button",{name:"View cart"}).click();await guest.getByRole("button",{name:"Continue to checkout"}).click();
 const submission=guest.waitForResponse(r=>r.url().endsWith("/api/orders")&&r.request().method()==="POST");
 await guest.getByRole("button",{name:"Place demo order"}).click();
 const response=await submission;assert.equal(response.status(),200,"Lost response retry must reuse order");assert.equal(response.request().postDataJSON().token,firstKey);
 await guest.waitForURL("**/track/**");
 await guest.getByRole("heading",{name:"pending",exact:true}).waitFor();
 const tracking=guest.url().split("/").pop();
 const [order]=await db`select id,total_paise,table_session_id from orders where tracking_hash=${tokenHash(tracking)}`;
 const [orderCount]=await db`select count(*)::int as n from orders where table_session_id=${session.id}`;assert.equal(orderCount.n,1);assert.equal(order.total_paise,28900);assert.equal(order.table_session_id,session.id);
 const body={token:tracking,kind:"dine_in",tableToken,instructions:"",lines:[{id:"paneer",variant:"full",addon:false,quantity:1}]};
 async function post(path,body){return guest.request.post(origin+path,{headers:{origin,"content-type":"application/json"},data:body})}
 assert.equal((await post("/api/orders",body)).status(),200);
 assert.equal((await post("/api/orders",{...body,lines:[{...body.lines[0],quantity:2}]})).status(),409);
 await db`update menu_items set available=false where restaurant_id=${r.id} and id='paneer'`;
 assert.equal((await post("/api/orders",{...body,token:token()})).status(),409);
 await db`update menu_items set available=true where restaurant_id=${r.id} and id='paneer'`;
 assert.equal((await post("/api/orders",{...body,token:token(),tableToken:token()})).status(),409);
 assert.equal((await post("/api/table-requests",{token:tableToken,kind:"waiter"})).status(),200);
 assert.equal((await post("/api/table-requests",{token:tableToken,kind:"waiter"})).status(),200);
 const [requests]=await db`select count(*)::int as n from waiter_requests where session_id=${session.id}`;assert.equal(requests.n,1);
 async function staff(email){const p=await browser.newPage();await p.goto(origin+"/login");await p.getByLabel("Staff email").fill(email);await p.getByLabel("Password",{exact:true}).fill(process.env.BOOTSTRAP_OWNER_PASSWORD);await p.getByRole("button",{name:"Sign in",exact:true}).click();await p.waitForURL(/\/(admin|staff)$/);return p}
 const [ingredient]=await db`insert into inventory_items(restaurant_id,name,unit,stock,reorder_level) values(${r.id},'Test Paneer','g',1000,100) returning id`;
 await db`insert into recipes(restaurant_id,menu_id,inventory_id,full_amount,half_amount,addon_amount) values(${r.id},'paneer',${ingredient.id},150,75,0)`;
 const owner=await staff(process.env.BOOTSTRAP_OWNER_EMAIL);await owner.goto(origin+"/admin/orders");await owner.getByRole("button",{name:"accepted",exact:true}).click();
 const k=await staff("kitchen@example.invalid");await k.goto(origin+"/kitchen");await k.getByRole("button",{name:"preparing",exact:true}).click();await k.getByRole("button",{name:"Mark Paneer Butter Masala ready"}).click();await k.getByRole("button",{name:"Mark Paneer Butter Masala ready"}).waitFor({state:"hidden"});const [line]=await db`select ready_at from order_items where restaurant_id=${r.id} and order_id=${order.id}`;assert.ok(line.ready_at);await k.getByRole("button",{name:"ready",exact:true}).click();
 const w=await staff("waiter@example.invalid");await w.goto(origin+"/waiter");await w.getByRole("button",{name:"Mark request complete"}).click();await w.getByRole("button",{name:"served",exact:true}).click();
 await guest.getByRole("heading",{name:"served",exact:true}).waitFor({timeout:15000});
 await owner.reload();await owner.getByRole("button",{name:"completed",exact:true}).click();
 await owner.getByRole("button",{name:"completed",exact:true}).waitFor({state:"hidden"});
 const [final]=await db`select status from orders where id=${order.id}`;assert.equal(final.status,"completed");
 const [stock]=await db`select stock from inventory_items where restaurant_id=${r.id} and id=${ingredient.id}`;assert.equal(stock.stock,850);
 const [movement]=await db`select count(*)::int as n from inventory_transactions where order_id=${order.id}`;assert.equal(movement.n,1);
 console.log("PASS QR table customer cart, server price, idempotency, out-of-stock, invalid table, duplicate waiter request, owner→kitchen→waiter→tracking");
}finally{await browser.close();await db.end()}

