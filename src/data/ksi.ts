export const timelineData = [
  { year: "2009", title: "YouTube Channel Launched", desc: "Starts posting FIFA gaming videos, rapidly building one of YouTube's biggest channels from his bedroom in Watford." },
  { year: "2012", title: "Sidemen Founded", desc: "Co-founds the Sidemen — the UK's most iconic YouTube group. Grew into a full media empire." },
  { year: "2018", title: "Boxing Debut", desc: "Amateur fight vs Joe Weller. KSI wins — igniting the entire influencer boxing revolution." },
  { year: "2019", title: "Logan Paul (Pro Debut)", desc: "Wins via split decision in his pro debut at the Staples Center. 1.3M+ PPV buys." },
  { year: "2020", title: "Album: Dissimulation", desc: "Debut studio album featuring Lil Wayne, Rick Ross. Charted worldwide." },
  { year: "2021", title: "UK #1 Album", desc: "All Over the Place debuts at Number One on the UK Albums Chart — cementing him as a serious music artist." },
  { year: "2022", title: "Prime Hydration Launch", desc: "Co-founds Prime Hydration with Logan Paul — a global beverage phenomenon hitting $1.2B in retail sales." },
  { year: "2024", title: "Thick of It – Viral Hit", desc: "Returns to music with Thick of It feat. Trippie Redd. Reaches UK #6 and explodes online." },
  { year: "2025", title: "Britain's Got Talent Judge", desc: "Joins as a judge on Britain's Got Talent, cementing mainstream UK celebrity status." },
];

export const albums = [
  {
    year: "2020",
    title: "Dissimulation",
    desc: "Debut studio album. Features collaborations with Lil Wayne, Rick Ross, Trippie Redd and more. Charted in the UK Top 3.",
    badge: "Studio Album",
    featured: false,
    icon: "🎵",
  },
  {
    year: "2021",
    title: "All Over the Place",
    desc: "Second studio album. Debuted at #1 on the UK Albums Chart, becoming one of the year's biggest releases.",
    badge: "UK #1",
    featured: true,
    icon: "🏆",
  },
];

export const singles = [
  { num: "01", title: "Thick of It", info: "feat. Trippie Redd · 2024 · UK #6 · 100M+ streams" },
  { num: "02", title: "Thick of It (Remix)", info: "feat. Trippie Redd & NLE Choppa · 2024" },
  { num: "03", title: "Dirty", info: "2024 · Solo return single · Viral reaction" },
  { num: "04", title: "Patience", info: "feat. YUNGBLUD · UK Top 5 · Anthemic crossover" },
  { num: "05", title: "Holiday", info: "feat. Anne-Marie & Tom Grennan · UK #1 certified" },
  { num: "06", title: "Daily Duppy", info: "Iconic grime freestyle · GRM Daily · Viral hit" },
  { num: "07", title: "Don't Play", info: "feat. Anne-Marie & Digital Farm Animals · UK Top 20" },
  { num: "08", title: "Lighter", info: "feat. National — emotional banger" },
];

export const collabs = [
  "Lil Wayne", "Rick Ross", "Anne-Marie", "Craig David",
  "Trippie Redd", "NLE Choppa", "YUNGBLUD", "Tom Grennan",
  "Digital Farm Animals", "S-X", "Randolph", "Lil Durk",
];

export const fights = [
  { year: "2018", vs: "vs Joe Weller", result: "WIN", note: "Amateur. KO in round 3. The fight that ignited influencer boxing worldwide.", type: "win" },
  { year: "2018", vs: "vs Logan Paul I", result: "DRAW", note: "Amateur. Split draw. 1.3M+ pay-per-view buys. Cultural moment.", type: "draw" },
  { year: "2019", vs: "vs Logan Paul II", result: "WIN", note: "Professional debut. Split decision. Sold out Staples Center, Los Angeles.", type: "win", featured: true },
  { year: "2022", vs: "vs Swarmz & Pineda", result: "WIN x2", note: "Double header on the same night — emphatic stoppage wins.", type: "win" },
  { year: "2023", vs: "vs FaZe Temperrr", result: "WIN", note: "Dominant stoppage victory, called it early in the fight.", type: "win" },
  { year: "2023", vs: "vs Tommy Fury", result: "LOSS", note: "Split decision against Tommy Fury — a trained professional boxer.", type: "loss" },
  { year: "2024", vs: "vs Logan Paul III", result: "WIN", note: "Exhibition rematch. KSI closes the rivalry with authority.", type: "win" },
];

export const businesses = [
  { icon: "💧", name: "Prime Hydration", desc: "Co-founded with Logan Paul in January 2022. Over $1.2 billion in global retail sales in Year 1 alone. Fastest-growing sports drink in history.", tag: "Beverage Brand" },
  { icon: "🍔", name: "Sides Restaurant", desc: "A premium fast-food chain backed by KSI and the Sidemen. Grew from delivery-only beginnings to a major UK brick-and-mortar food empire.", tag: "Food & Dining" },
  { icon: "🥊", name: "Misfits Boxing", desc: "Co-founder of the premium influencer boxing promotion. Transformed celebrity bouts into global mainstream sporting events watched by millions.", tag: "Sports Promotion" },
  { icon: "🍸", name: "XIX Vodka", desc: "A premium luxury vodka brand launched by KSI. Represents sophistication, lifestyle, and his growing entrepreneurial identity.", tag: "Spirits Brand" },
  { icon: "🥪", name: "Lunchly", desc: "A disruptive, healthy creator-backed lunch brand co-founded with MrBeast and Logan Paul. Targeting kids and families across the US.", tag: "Food Brand" },
  { icon: "👥", name: "Sidemen", desc: "Co-founder of the Sidemen — UK's largest YouTube group with 20M+ subscribers, charity matches, and a full media production company.", tag: "Content Empire" },
];

export const stats = [
  { value: 40, suffix: "M+", label: "YouTube Subscribers", icon: "▶" },
  { value: 24, suffix: "B+", label: "YouTube Views", icon: "👁" },
  { value: 1.2, suffix: "B", label: "Prime Sales ($)", icon: "💧" },
  { value: 1, suffix: "#", label: "UK Albums Peak", icon: "🎵" },
  { value: 7, suffix: "+", label: "Boxing Fights", icon: "🥊" },
  { value: 6, suffix: "+", label: "Business Ventures", icon: "💼" },
];

export const socials = [
  { id: "yt", label: "YouTube", icon: "▶", href: "https://www.youtube.com/@KSI", color: "#ff0000" },
  { id: "ig", label: "Instagram", icon: "📸", href: "https://www.instagram.com/ksi/", color: "#e1306c" },
  { id: "tw", label: "Twitter / X", icon: "𝕏", href: "https://twitter.com/KSI", color: "#ffffff" },
  { id: "tt", label: "TikTok", icon: "♪", href: "https://www.tiktok.com/@ksi", color: "#69c9d0" },
];

export const quotes = [
  { text: "I was told I couldn't do it. That I wasn't a real artist, a real boxer, a real businessman. I did all three.", source: "KSI" },
  { text: "The beauty of what I've built is that nothing is off limits. If I want to try something, I try it.", source: "KSI" },
  { text: "Every L I take makes me want the next W even more. Failure isn't the end — it's the fuel.", source: "KSI" },
  { text: "Prime didn't just sell drinks. It changed the whole game of what a creator can build.", source: "KSI" },
  { text: "I never cared about being the most talented in the room. I just outwork everyone.", source: "KSI" },
  { text: "Boxing taught me discipline. Music taught me expression. YouTube taught me resilience.", source: "KSI" },
];

export const ytMilestones = [
  { icon: "🔴", val: "40M+", label: "Main Channel Subs" },
  { icon: "⚡", val: "24B+", label: "Total Views" },
  { icon: "🏆", val: "2009", label: "Year Started" },
  { icon: "👥", val: "100M+", label: "Sidemen Channel" },
];
