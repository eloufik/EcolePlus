import { NextRequest, NextResponse } from "next/server";

function regionHost() {
  const region = (process.env.ZOHO_REGION || "com").toLowerCase();
  return {
    accounts: `https://accounts.zoho.${region}`,
    apis: `https://www.zohoapis.${region}`
  };
}

async function getZohoAccessToken() {
  const { accounts } = regionHost();
  const res = await fetch(`${accounts}/oauth/v2/token`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      client_id: process.env.ZOHO_CLIENT_ID!,
      client_secret: process.env.ZOHO_CLIENT_SECRET!,
      refresh_token: process.env.ZOHO_REFRESH_TOKEN!,
    })
  });
  const json = await res.json();
  if (!("access_token" in json)) throw new Error("Impossible d'obtenir un access_token Zoho.");
  return json.access_token as string;
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const token = await getZohoAccessToken();
    const { apis } = regionHost();
    const payload = {
      data: [{
        Last_Name: body.last_name || "Parent",
        First_Name: body.first_name || "Inconnu",
        Email: body.email,
        Description: "Créé depuis " + (process.env.NEXT_PUBLIC_APP_NAME || "app"),
      }]
    };
    const crmRes = await fetch(`${apis}/crm/v2/Contacts`, {
      method: "POST",
      headers: {
        "Authorization": `Zoho-oauthtoken ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const crmJson = await crmRes.json();
    return NextResponse.json({ ok: true, crm: crmJson });
  } catch (e: any) {
    return NextResponse.json({ error: e.message || "Erreur Zoho" }, { status: 400 });
  }
}