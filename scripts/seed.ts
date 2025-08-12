import { createClient } from "@supabase/supabase-js";

const url = process.env.SUPABASE_URL as string;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY as string;
const supabase = createClient(url, key);

async function main() {
  const grades = [1,2,3,4,5,6];
  for (const g of grades) {
    await supabase.from("Skill").insert({
      domaine: "math",
      sous_competence: g >= 3 ? "fractions_equivalentes" : "additions_simples",
      grade: g
    });
  }
  console.log("Seed OK");
}

main().catch((e)=>{ console.error(e); process.exit(1); });