import sharp from "sharp";
export async function normalizeImage(file:File){
 if(file.size<1||file.size>750000||!["image/png","image/jpeg","image/webp"].includes(file.type))throw new Error("Use a PNG, JPEG or WebP under 750 KB.");
 const image=sharp(Buffer.from(await file.arrayBuffer()),{limitInputPixels:12000000,failOn:"error",animated:false});
 const meta=await image.metadata();
 if(!meta.format||!["png","jpeg","webp"].includes(meta.format)||(meta.pages??1)>1||!meta.width||!meta.height)throw new Error("Invalid or animated image.");
 const result=await image.rotate().resize({width:1200,height:1200,fit:"inside",withoutEnlargement:true}).webp({quality:75}).toBuffer({resolveWithObject:true});
 if(result.data.length>250000)throw new Error("Compressed image too large. Choose a simpler image.");
 return {payload:result.data.toString("base64"),width:result.info.width,height:result.info.height};
}
