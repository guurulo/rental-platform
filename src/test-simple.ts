const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_KEY;

async function test() {
  console.log("URL:", url ? url.substring(0, 30) + "..." : "NEMA");
  console.log("KEY:", key ? key.substring(0, 15) + "..." : "NEMA");
  console.log("KEY length:", key ? key.length : 0);

  try {
    const res = await fetch(url + "/rest/v1/users?select=id&limit=1", {
      headers: {
        "apikey": key,
        "Authorization": "Bearer " + key
      }
    });
    console.log("Status:", res.status);
    const data = await res.json();
    console.log("Odgovor:", JSON.stringify(data));
  } catch (err) {
    console.log("Greska:", err);
  }
}

test();
