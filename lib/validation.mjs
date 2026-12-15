export const fieldLimits={name:100,company:150,email:254,phone:50,originCity:120,originRegion:120,destinationCity:120,destinationRegion:120,pickupDate:10,freightType:100,equipment:100,weight:100,dimensions:150,pallets:20,details:2500,subject:100,website:200};
export function validateInquiry(input){
 if(!input||typeof input!=='object'||Array.isArray(input))return {error:'Invalid request.'};
 if(input.kind!=='quote'&&input.kind!=='contact')return {error:'Select a valid inquiry type.'};
 if(typeof input.website==='string'&&input.website.trim())return {error:'Unable to submit this request.'};
 /** @type {{kind: 'quote'|'contact', email: string, [key: string]: string}} */
 const data={kind:input.kind,email:''};
 for(const [key,max] of Object.entries(fieldLimits)){
  if(input[key]!=null&&typeof input[key]!=='string')return {error:'Invalid field format.'};
  const val=(input[key]||'').trim();
  if(val.length>max||val.includes('\u0000'))return {error:'One or more fields are too long or invalid.'};
  if(val&&key!=='website')data[key]=val;
 }
 const required=input.kind==='quote'?['name','company','email','originCity','originRegion','destinationCity','destinationRegion','freightType']:['name','company','email','subject','details'];
 if(required.some(k=>!data[k]))return {error:'Please complete all required fields.'};
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)||/[\r\n]/.test(data.email))return {error:'Enter a valid business email.'};
 if(data.pickupDate){if(!/^\d{4}-\d{2}-\d{2}$/.test(data.pickupDate)||Number.isNaN(Date.parse(data.pickupDate))||new Date(data.pickupDate).toISOString().slice(0,10)!==data.pickupDate)return {error:'Enter a valid pickup date.'};}
 if(data.pallets&&!/^\d{1,8}$/.test(data.pallets))return {error:'Pallet count must be a whole number.'};
 if(input.consent!==true)return {error:'Please confirm that we may use your details to respond to your inquiry.'};
 return {data};
}
