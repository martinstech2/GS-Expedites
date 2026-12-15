import {NextResponse} from 'next/server';import {validateInquiry} from '@/lib/validation.mjs';import {contactConfigured} from '@/config/company';
const response=(error:string,status:number)=>NextResponse.json({error},{status,headers:{'Cache-Control':'no-store'}});
export async function POST(req:Request){
 const origin=req.headers.get('origin');if(origin&&origin!==new URL(req.url).origin&&origin!==process.env.NEXT_PUBLIC_SITE_URL)return response('Invalid request origin.',403);
 if(!req.headers.get('content-type')?.includes('application/json'))return response('Invalid request type.',415);
 const raw=await req.text();if(raw.length>12000)return response('Request is too large.',413);
 let input;try{input=JSON.parse(raw)}catch{return response('Invalid request.',400)}
 const result=validateInquiry(input);if(result.error||!result.data)return response(result.error||'Invalid request.',400);
 if(!contactConfigured())return response('Online inquiry delivery has not been configured yet. Your inquiry has not been sent.',503);
 const data=result.data;const text=Object.entries(data).map(([key,value])=>key+': '+value).join('\n');
 try{const res=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.INQUIRY_FROM_EMAIL,to:[process.env.INQUIRY_TO_EMAIL],reply_to:data.email,subject:data.kind==='quote'?'New freight quote inquiry':'New GS Expedites contact inquiry',text}),signal:AbortSignal.timeout(12000)});if(!res.ok)return response('We could not send your inquiry. Please try again later.',502);const sent=await res.json();if(typeof sent.id!=='string'||!sent.id)return response('Delivery could not be confirmed. Please try again later.',502);return NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store'}})}catch{return response('We could not send your inquiry. Please try again later.',502)}
}
