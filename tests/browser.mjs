import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser=await chromium.launch({headless:true});
try {
 for(const width of [375,390,430,768,1440]){
  const page=await browser.newPage({viewport:{width,height:900}});
  const errors=[];
  page.on("pageerror",error=>errors.push(error.message));
  for(const path of ["/","/menu","/reserve","/events","/credits","/app","/demo","/assistant","/orders"]){
   const result=await page.goto("http://127.0.0.1:3000"+path,{waitUntil:"domcontentloaded"});
   assert.equal(result.status(),200,path);
   await page.locator("h1").waitFor();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),width+"px overflow on "+path);
  }
  await page.goto("http://127.0.0.1:3000/menu");
  await page.getByRole("textbox",{name:"Search dishes"}).fill("Paneer Butter Masala");
  await page.getByRole("status").getByText("1 sample dishes").waitFor();
  await page.getByRole("textbox",{name:"Search dishes"}).fill("");
  await page.getByRole("checkbox",{name:"Vegetarian only"}).check();
  await page.getByRole("status").getByText("8 sample dishes").waitFor();
  assert.equal(await page.getByRole("heading",{name:"Chicken Tikka Masala"}).count(),0);
  await page.getByRole("button",{name:"Desserts",exact:true}).click();
  await page.getByRole("status").getByText("2 sample dishes").waitFor();
  await page.goto("http://127.0.0.1:3000/reserve");
  await page.getByLabel("Date",{exact:true}).fill("2099-01-01");
  await page.getByLabel("Time",{exact:true}).selectOption("18:00");
  await page.getByRole("button",{name:"Preview reservation"}).click();
  await page.getByRole("heading",{name:"Preview details — not booked"}).waitFor();
  await page.getByRole("button",{name:"Clear preview"}).click();
  assert.equal(await page.getByRole("heading",{name:"Preview details — not booked"}).count(),0);
  await page.goto("http://127.0.0.1:3000/");await page.getByRole("button",{name:"Switch to Hindi"}).click();await page.getByRole("heading",{name:/बेहतरीन स्वाद/}).waitFor();await page.goto("http://127.0.0.1:3000/menu");await page.getByRole("textbox",{name:"व्यंजन खोजें"}).waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),"Hindi menu overflow");await page.goto("http://127.0.0.1:3000/app");await page.getByRole("textbox",{name:"खाना खोजें"}).fill("Paneer Butter Masala");await page.getByRole("button",{name:"जोड़ें",exact:true}).click();await page.getByRole("button",{name:"कार्ट देखें"}).click();await page.getByRole("heading",{name:"आपका कार्ट"}).waitFor();await page.goto("http://127.0.0.1:3000/cart");await page.getByRole("heading",{name:"आपका कार्ट"}).waitFor();await page.getByText("Paneer Butter Masala",{exact:true}).waitFor();await page.getByRole("button",{name:"चेकआउट पर जाएं"}).click();await page.getByRole("heading",{name:"डेमो चेकआउट"}).waitFor();await page.goto("http://127.0.0.1:3000/checkout");await page.getByRole("heading",{name:"डेमो चेकआउट"}).waitFor();await page.getByText("₹289",{exact:true}).waitFor();await page.goto("http://127.0.0.1:3000/account");await page.getByRole("heading",{name:"आपका खाता।"}).waitFor();await page.goto("http://127.0.0.1:3000/orders");await page.getByRole("heading",{name:"आपके ऑर्डर।"}).waitFor();await page.goto("http://127.0.0.1:3000/reserve");await page.getByLabel("तारीख",{exact:true}).fill("2099-01-01");await page.getByLabel("समय",{exact:true}).selectOption("18:00");await page.getByRole("button",{name:"बुकिंग का पूर्वावलोकन",exact:true}).click();await page.getByRole("heading",{name:"पूर्वावलोकन — बुकिंग नहीं हुई"}).waitFor();await page.getByRole("button",{name:"Switch to English"}).click();await page.getByLabel("Date",{exact:true}).waitFor();
  assert.deepEqual(errors,[],width+"px browser errors");
  await page.close();
  console.log("PASS viewport "+width+": routes, overflow, menu filtering and reservation preview");
 }
}finally{await browser.close();}
