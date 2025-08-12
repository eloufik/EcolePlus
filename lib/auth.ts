"use server";
import { cookies } from "next/headers";
import { createClient } from "@supabase/supabase-js";

export function serverSupabase() {
  const cookieStore = cookies();
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_ANON_KEY!,
    { global: { headers: { "x-client-info": "ecole-plus-quebec" } } }
  );
}

export async function getSession() {
  return null; // À implémenter selon votre stratégie (RLS + cookies)
}