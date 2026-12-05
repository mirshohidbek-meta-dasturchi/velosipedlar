export default async function handler(req,res){
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({ok:false,error:'Faqat POST so‘rovi ruxsat etilgan.'});}
 const token=process.env.TELEGRAM_BOT_TOKEN,chat=process.env.TELEGRAM_CHAT_ID;
 if(!token||!chat)return res.status(503).json({ok:false,error:'Buyurtma xizmati hali sozlanmagan.'});
 const {name,phone,items,address='',note=''}=req.body||{};
 if(typeof name!=='string'||!name.trim()||typeof phone!=='string'||!phone.trim()||!Array.isArray(items)||!items.length)
  return res.status(400).json({ok:false,error:'Ism, telefon va mahsulotlar majburiy.'});
 // Server-side price verification: PRODUCT_CATALOG_JSON must be configured in Vercel.
 let catalog;try{catalog=JSON.parse(process.env.PRODUCT_CATALOG_JSON||'{}');}catch{return res.status(500).json({ok:false,error:'Server katalog sozlamasi noto‘g‘ri.'});}
 if(!Object.keys(catalog).length)return res.status(503).json({ok:false,error:'Server mahsulot katalogi sozlanmagan.'});
 let lines=[],total=0;
 for(const item of items){const id=String(item.id),qty=Number(item.qty),p=catalog[id];
  if(!p||!Number.isInteger(qty)||qty<1||qty>20)return res.status(400).json({ok:false,error:'Buyurtma tarkibida noto‘g‘ri mahsulot yoki miqdor bor.'});
  const line=p.price*qty;total+=line;lines.push(`${p.name} — ${qty} dona × ${p.price.toLocaleString('uz-UZ')} so‘m`);
 }
 const orderId='VO-'+Date.now().toString().slice(-8);
 const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 const message=`<b>🚴 YANGI VELOOLAM BUYURTMASI</b>\n<b>Raqam:</b> ${orderId}\n<b>Mijoz:</b> ${esc(name)}\n<b>Telefon:</b> ${esc(phone)}\n<b>Manzil:</b> ${esc(address)}\n<b>Buyurtma:</b>\n${lines.map(esc).join('\n')}\n<b>Jami:</b> ${total.toLocaleString('uz-UZ')} so‘m\n<b>Izoh:</b> ${esc(note)}`;
 try{const r=await fetch(`https://api.telegram.org/bot${token}/sendMessage`,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({chat_id:chat,text:message,parse_mode:'HTML'})});
  const data=await r.json();if(!r.ok||!data.ok)return res.status(502).json({ok:false,error:'Telegramga yuborishda xatolik yuz berdi.'});
  return res.status(200).json({ok:true,orderId});
 }catch{return res.status(502).json({ok:false,error:'Telegram xizmati bilan bog‘lanib bo‘lmadi.'});}
}