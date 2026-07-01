import { supabase } from "./config/database";

async function testConnection() {
  try {
    const { data, error } = await supabase.from("users").select("id").limit(1);
    if (error) {
      console.log("Konekcija uspesna ali tabela users ne postoji jos:");
      console.log(error.message);
      return;
    }
    console.log("Konekcija sa bazom USPESNA!");
    console.log("Podaci:", data);
  } catch (err) {
    console.log("Greska pri konekciji:", err);
  }
}

testConnection();
