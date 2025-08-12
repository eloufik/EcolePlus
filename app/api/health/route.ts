import { NextResponse } from "next/server";

export async function GET() {
  const required = [
    "OPENAI_API_KEY",
    "SUPABASE_URL",
    "SUPABASE_ANON_KEY",
    "ZOHO_CLIENT_ID",
    "ZOHO_CLIENT_SECRET",
    "ZOHO_REFRESH_TOKEN",
    "ZEPTO_API_KEY",
  ];

  const branding = [
    "NEXT_PUBLIC_APP_NAME",
    "NEXT_PUBLIC_LOGO_URL",
    "NEXT_PUBLIC_PRIMARY_0",
    "NEXT_PUBLIC_PRIMARY_1",
    "NEXT_PUBLIC_PRIMARY_2",
    "NEXT_PUBLIC_ACCENT_0",
    "NEXT_PUBLIC_ACCENT_1",
    "NEXT_PUBLIC_TRANSVERSAUX",
  ];

  const missing = required.filter((k) => !process.env[k]);
  const missingBranding = branding.filter((k) => !process.env[k]);

  return NextResponse.json({
    ok: missing.length === 0,
    missing,
    missingBranding,
    region: process.env.ZOHO_REGION || "com",
    note: "Cette route ne révèle aucune valeur secrète — elle vérifie seulement la présence."
  });
}