// node update.mjs   reads the public career feeds of the companies in sources.json and writes data.json
import fs from "node:fs";
const S = JSON.parse(fs.readFileSync("sources.json", "utf8")), DAY = 864e5, now = Date.now();
const NAMES = { andurilindustries: "Anduril", spacex: "SpaceX", lucidmotors: "Lucid Motors", rocketlab: "Rocket Lab", sambanovasystems: "SambaNova", optiverus: "Optiver", imc: "IMC", towerresearchcapital: "Tower Research", riotgames: "Riot Games", figureai: "Figure AI", hellofresh: "HelloFresh", jumptrading: "Jump Trading", drweng: "DRW", mongodb: "MongoDB", akunacapital: "Akuna Capital", epicgames: "Epic Games", psiquantum: "PsiQuantum", scaleai: "Scale AI", ginkgobioworks: "Ginkgo Bioworks", sumup: "SumUp", wildlifestudios: "Wildlife Studios", purestorage: "Pure Storage", gitlab: "GitLab", redwoodmaterials: "Redwood Materials", hackerrank: "HackerRank", inmobi: "InMobi", razorpaysoftwareprivatelimited: "Razorpay", hubspotjobs: "HubSpot", janestreet: "Jane Street", newrelic: "New Relic", sofi: "SoFi", sumologic: "Sumo Logic", khanacademy: "Khan Academy", bitgo: "BitGo", okx: "OKX", agilityrobotics: "Agility Robotics", ionq: "IonQ", observeai: "Observe.AI", highradius: "HighRadius", wizinc: "Wiz", tri: "Toyota Research Institute", ninjavan: "Ninja Van", matchgroup: "Match Group", certik: "CertiK", fampay: "FamPay", blablacar: "BlaBlaCar", pocketfm: "Pocket FM", lyrahealth: "Lyra Health", cred: "CRED", mindtickle: "Mindtickle", jumpcloud: "JumpCloud", hevodata: "Hevo Data", langchain: "LangChain", physicalintelligence: "Physical Intelligence", elevenlabs: "ElevenLabs", openai: "OpenAI", "1password": "1Password", BoschGroup: "Bosch", AECOM2: "AECOM", Wabtec: "Wabtec", WesternDigital: "Western Digital", Averydennison: "Avery Dennison", Nagarro1: "Nagarro", Ubisoft2: "Ubisoft", LinkedIn3: "LinkedIn", DeliveryHero: "Delivery Hero", Deloitte6: "Deloitte", HitachiSolutions: "Hitachi Solutions", asteralabs: "Astera Labs", ripple: "Ripple", datadog: "Datadog" };
const nice = (s) => NAMES[s] || s[0].toUpperCase() + s.slice(1);
const INTERN = /\b(interns?|internships?|co-?op|working student|werkstudent\w*|\w*praktik\w*|stage(?!\s+(manager|\d))|stagiaire|estagi[aá]ri[oa]|est[aá]gio|becari[oa]|pr[aá]cticas|tirocin\w*|apprentice(ship)?|alternan(t|ce)\w*|trainee ?ship)\b/i;
const GRAD = /\b(graduates?|new ?grads?|university grad\w*|fresh(er|ers| grad\w*)|trainees?|entry[- ]level|early career|campus|junior|jr\.?|absolvent\w*|associate (software|data|systems?|hardware|electrical|mechanical|civil|process|quality|test|product sustenance|devops|cloud|network|product|ml|machine learning|embedded)\b.*(engineer|developer|analyst|scientist|manager)?|assistant engineer|graduate engineer|deputy engineer|(engineer|developer|sde|swe|analyst|scientist|technologist)[ -]*(i|1)|sde ?-? ?1)\b(?!\+)/i;
const NOT = /\b(senior|sr\.?|staff|principal|lead|director|head of|vice president|vp|recruit\w*|talent|mentor|professor|(ii|iii|iv)|experienced|postdoc\w*|program manager|campus (manager|ambassador))\b/i;
const STREAMS = [
  ["cs", /software|developer|full[- ]?stack|front[- ]?end|back[- ]?end|\bsde|\bswe|devops|cloud|\bdata\b|machine learning|\bml\b|\bai\b|cyber|security eng|information (tech|sec)|\bit\b|network eng|programm|web |mobile|android|ios\b|\bqa\b|site reliability|\bsre\b|computer|platform eng|informatik|entwickl|d[ée]velopp|\bsap\b|technology|quant|algorithm|robotics soft|autonomy/i],
  ["ece", /electric|electron|embedded|firmware|\basic\b|\bfpga\b|vlsi|\brf\b|hardware|semiconductor|silicon|chip|circuit|avionics|power sys|signal|photonic|optical|telecom|instrumentation|control(s)? eng|automation|elektro|\bpcb\b|antenna|photolith|wafer/i],
  ["mech", /mechanic|manufactur|automotive|vehicle|aero|propulsion|thermal|\bcad\b|\bcae\b|robot|mechatron|industrial eng|production (eng|tech)|maschinen|structures|launch|machin|weld|hvac|tooling|turbo|flight|engine\b|supply chain eng|maintenance|m[ée]canique|assembly|test engineer|quality eng/i],
  ["civil", /civil|structural|geotech|transport|highway|bridge|construction|water|rail|architect(ure|ural)?\b(?!.*(software|solution|cloud|data))|survey|urban|environment|\bbim\b|building|tunnel|landscape|planner|traffic|b[âa]timent|chantier|bau\b/i],
  ["chem", /chemi|materials?\b|polymer|process eng|metallurg|petro|batter|coating|refin|corrosion|verfahrenstech|nuclear|nucl[ée]aire|energy|[ée]nergie/i],
  ["bio", /\bbio|pharma|\blab(orator|\b)|clinical|medical|genom|food|microbio|analyst.*(chem|micro)|life science|healthcare/i],
];
const stream = (s) => STREAMS.find(([, r]) => r.test(s))?.[0] || (/engineer|ing[ée]ni|technician|technologist|scien|research|r&d/i.test(s) ? "any" : "biz");
const CC = { india: "IN", "united states": "US", usa: "US", "u.s.": "US", canada: "CA", "united kingdom": "GB", uk: "GB", england: "GB", scotland: "GB", ireland: "IE", germany: "DE", deutschland: "DE", france: "FR", spain: "ES", italy: "IT", netherlands: "NL", belgium: "BE", poland: "PL", portugal: "PT", romania: "RO", sweden: "SE", denmark: "DK", norway: "NO", finland: "FI", switzerland: "CH", austria: "AT", czechia: "CZ", "czech republic": "CZ", hungary: "HU", greece: "GR", turkey: "TR", "türkiye": "TR", ukraine: "UA", serbia: "RS", bulgaria: "BG", croatia: "HR", lithuania: "LT", latvia: "LV", estonia: "EE", singapore: "SG", malaysia: "MY", indonesia: "ID", thailand: "TH", vietnam: "VN", philippines: "PH", japan: "JP", "south korea": "KR", korea: "KR", china: "CN", taiwan: "TW", "hong kong": "HK", australia: "AU", "new zealand": "NZ", brazil: "BR", brasil: "BR", mexico: "MX", argentina: "AR", colombia: "CO", chile: "CL", peru: "PE", "south africa": "ZA", nigeria: "NG", kenya: "KE", egypt: "EG", "united arab emirates": "AE", uae: "AE", dubai: "AE", "saudi arabia": "SA", israel: "IL", pakistan: "PK", bangladesh: "BD", "sri lanka": "LK",
  bengaluru: "IN", bangalore: "IN", hyderabad: "IN", mumbai: "IN", pune: "IN", chennai: "IN", gurugram: "IN", gurgaon: "IN", noida: "IN", delhi: "IN", kolkata: "IN", ahmedabad: "IN", london: "GB", dublin: "IE", berlin: "DE", munich: "DE", paris: "FR", amsterdam: "NL", madrid: "ES", barcelona: "ES", warsaw: "PL", toronto: "CA", vancouver: "CA", montreal: "CA", sydney: "AU", melbourne: "AU", tokyo: "JP", seoul: "KR", shanghai: "CN", beijing: "CN", shenzhen: "CN", "tel aviv": "IL", "são paulo": "BR", "sao paulo": "BR", zurich: "CH", stockholm: "SE", taipei: "TW", "new york": "US", "san francisco": "US", chicago: "US", austin: "US", seattle: "US", boston: "US", "los angeles": "US" };
const CR = new RegExp(`(?<![\\p{L}])(${Object.keys(CC).sort((a, b) => b.length - a.length).map((x) => x.replace(/\./g, "\\.")).join("|")})(?![\\p{L}])`, "giu");
const codes = (s) => { const c = [...new Set([...s.matchAll(CR)].map((m) => CC[m[1].toLowerCase()]))]; if (/\bUS\b/.test(s) && !c.includes("US")) c.push("US"); if (!c.length && /,\s*(A[KLRZ]|C[AOT]|DE|FL|GA|HI|I[ADLN]|K[SY]|LA|M[ADEINOST]|N[CDEHJMVY]|O[HKR]|PA|RI|S[CD]|T[NX]|UT|V[AT]|W[AIVY]|DC)\b/.test(s)) c.push("US"); return c; };
async function get(url, tries = 3) {
  for (let i = 1; ; i++) try { const r = await fetch(url, { signal: AbortSignal.timeout(25000), headers: { accept: "application/json" } }); if (r.ok) return await r.json(); if (r.status < 500 && r.status !== 429) throw Object.assign(new Error(`${r.status}`), { stop: true }); throw new Error(`${r.status}`); } catch (e) { if (e.stop || i >= tries) throw e; await new Promise((ok) => setTimeout(ok, 1500 * i)); }
}
const READ = {
  gh: async (s) => (await get(`https://boards-api.greenhouse.io/v1/boards/${s}/jobs`)).jobs.map((j) => ({ t: j.title, p: j.location?.name || "", u: j.absolute_url, d: j.first_published || j.updated_at })),
  lv: async (s) => (await get(`https://api.lever.co/v0/postings/${s}?mode=json`)).map((j) => ({ t: j.text, p: j.categories?.location || "", cc: j.country, u: j.hostedUrl, d: j.createdAt, k: `${j.categories?.commitment || ""}` })),
  as: async (s) => (await get(`https://api.ashbyhq.com/posting-api/job-board/${s}`)).jobs.filter((j) => j.isListed !== false).map((j) => ({ t: j.title, p: [j.location, j.address?.postalAddress?.addressCountry].filter(Boolean).join(", "), u: j.jobUrl, d: j.publishedAt, k: j.employmentType === "Intern" ? "intern" : "" })),
  sr: async (s) => {
    const all = new Map();
    for (const q of ["q=intern", "q=trainee", "q=graduate", "q=junior", "q=apprentice", "country=in"]) for (let o = 0; o < 300; o += 100) {
      const r = await get(`https://api.smartrecruiters.com/v1/companies/${s}/postings?limit=100&offset=${o}&${q}`);
      for (const j of r.content) all.set(j.id, { t: j.name, p: [j.location?.city, j.location?.country?.toUpperCase()].filter(Boolean).join(", "), cc: j.location?.country?.toUpperCase(), u: `https://jobs.smartrecruiters.com/${s}/${j.id}`, d: j.releasedDate, k: j.experienceLevel?.id === "internship" ? "intern" : j.experienceLevel?.id === "entry_level" ? "entry" : "", x: j.function?.label || "" });
      if (r.offset + r.content.length >= r.totalFound) break;
    }
    return [...all.values()];
  },
};
const old = fs.existsSync("data.json") ? JSON.parse(fs.readFileSync("data.json", "utf8")) : { jobs: [] }, out = [], bad = [], seen = new Set();
const q = Object.entries(S).flatMap(([k, v]) => v.split(" ").map((s) => [k, s]));
const total = q.length;
await Promise.all(Array.from({ length: 10 }, async () => {
  while (q.length) {
    const [k, s] = q.shift(), name = nice(s);
    try {
      for (const j of await READ[k](s)) {
        const t = (j.t || "").replace(/\s+/g, " ").trim(), d = new Date(j.d).getTime();
        if (!t || !/^https:\/\//.test(j.u || "") || !(now - d < 120 * DAY)) continue;
        const intern = INTERN.test(t) || (/intern/i.test(j.k || "") && !NOT.test(t)), grad = GRAD.test(t) || (j.k === "entry" && stream(t) !== "biz" && !/manager|executive|specialist|supervisor/i.test(t));
        if ((!intern && !grad) || NOT.test(t)) continue;
        const cc = j.cc ? [j.cc] : codes(j.p), key = `${name}|${t}|${j.p}`;
        if (seen.has(key)) continue; seen.add(key);
        out.push([t.slice(0, 120), name, j.p.replace(/\s+/g, " ").slice(0, 70), cc.join(" ") || (/^\W*(fully )?(remote|anywhere|global(ly)?|worldwide)\W*$/i.test(j.p) ? "*" : ""), intern ? "i" : "g", stream(t) === "biz" && j.x ? stream(j.x) : stream(t), j.u, Math.floor(d / DAY)]);
      }
    } catch (e) { bad.push(`${s} ${e.message}`); out.push(...old.jobs.filter((x) => x[1] === name)); } // keep yesterday's when a feed is down
  }
}));
out.sort((a, b) => b[7] - a[7] || a[1].localeCompare(b[1]));
// Never replace a good list with a broken one.
if (out.length < 200 || bad.length > total / 3) { console.error("Too little came back:", out.length, "jobs,", bad.length, "feeds failed"); process.exit(1); }
fs.writeFileSync("data.json", `{"at":"${new Date().toISOString()}","jobs":[\n${out.map((x) => JSON.stringify(x)).join(",\n")}\n]}\n`);
const count = (i) => Object.entries(out.reduce((o, x) => { for (const v of String(x[i]).split(" ")) o[v] = (o[v] || 0) + 1; return o; }, {})).sort((a, b) => b[1] - a[1]).slice(0, 16).map((x) => x.join(" ")).join(", ");
console.log(out.length, "jobs from", new Set(out.map((x) => x[1])).size, "companies\nfailed:", bad.join("; ") || "none", "\nkind", count(4), "\nstream", count(5), "\ncountry", count(3));
