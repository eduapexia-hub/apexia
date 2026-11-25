"use client";
import React, {useCallback,useEffect,useState} from "react";
import {getSupabase} from "@/lib/supabase";
// Interface gate only. Database and API permissions remain the security boundary.
export default function OwnerGate({children}:{children:React.ReactNode}) {
 const [state,setState]=useState<"checking"|"owner"|"denied">("checking");const [email,setEmail]=useState("");const [message,setMessage]=useState("");
 const check=useCallback(async()=>{try{const sb=getSupabase();if(!sb){setState("denied");return;}const {data,error}=await sb.auth.getUser();if(error||!data.user){setState("denied");return;}const p=await sb.from("profiles").select("role").eq("id",data.user.id).maybeSingle();setState(!p.error&&p.data?.role==="owner"?"owner":"denied");}catch{setState("denied")}},[]);
 useEffect(()=>{void check();const sb=getSupabase();const sub=sb?.auth.onAuthStateChange(()=>{setState("checking");setTimeout(()=>void check(),0)}).data.subscription;return()=>sub?.unsubscribe()},[check]);
 if(state==="checking")return <main className="mx-auto max-w-md p-6">Checking owner session…</main>;
 if(state!=="owner")return <main className="mx-auto max-w-md p-6"><h1 className="text-2xl font-black">Owner sign-in required</h1><p className="mt-3">Only the owner account can open this interface. Database security rules independently protect privileged operations.</p><label className="mt-4 block">Owner email<input className="mt-2 w-full rounded-xl border p-3" type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></label><button className="btn-gold mt-4" onClick={async()=>{const sb=getSupabase();if(!sb||!email.trim()){setMessage("Enter your owner email.");return}const {error}=await sb.auth.signInWithOtp({email:email.trim(),options:{emailRedirectTo:`${window.location.origin}/admin`,shouldCreateUser:false}});setMessage(error?"Unable to send sign-in link. Check the account and try again.":"If this account can sign in, check its email for a link.")}}>Send sign-in link</button><p role="status" className="mt-3">{message}</p></main>;
 return <>{children}</>;
}
