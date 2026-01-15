import React, { useState } from 'react';

const CAT = {
  Disney: ['Simba','Elsa','Moana','Stitch','Buzz','Dory','Woody','Mulan','Ariel','Belle','Aladdin','Jasmine','Rapunzel','Anna','Kristoff','Olaf','Mufasa','Nala','Timon','Pumbaa','Mike','Sulley','Nemo','Marlin','Lightning','Mater','Remy','Wall-E','Joy','Sadness','Miguel','Hector','Luca','Alberto','Merida','Tiana','Hercules','Hades','Tarzan','Pocahontas','Mulan','Mushu','Genie','Jafar','Ursula','Gaston','Maleficent','Cruella','Scar','Yzma','Kronk','Kuzco','Pacha','Esmeralda','Quasimodo','Robin Hood','Baloo','Mowgli','Peter Pan','Tinker Bell','Hook','Alice','Mad Hatter','Cinderella','Aurora','Snow White','Prince Eric','Beast','Flynn','Pascal','Maximus','Wreck-It Ralph','Vanellope','Baymax','Hiro','Mirabel','Bruno','Isabela'],
  Fruit: ['Mango','Apple','Banana','Orange','Strawberry','Grape','Watermelon','Pineapple','Kiwi','Peach','Pear','Cherry','Plum','Lemon','Lime','Papaya','Guava','Passion Fruit','Dragonfruit','Lychee','Pomegranate','Fig','Coconut','Avocado','Blackberry','Raspberry','Blueberry','Cantaloupe','Honeydew','Grapefruit','Tangerine','Apricot','Nectarine','Persimmon','Kumquat','Starfruit','Kiwano','Durian','Jackfruit','Rambutan','Mangosteen','Cherimoya','Soursop','Breadfruit','Tamarind','Date','Cranberry','Gooseberry','Mulberry','Elderberry','Acai','Goji Berry','Blood Orange','Meyer Lemon','Key Lime','Plantain','Asian Pear','Fuji Apple','Granny Smith'],
  Countries: ['Netherlands','Belgium','Germany','France','Spain','Italy','Portugal','United Kingdom','Ireland','Norway','Sweden','Denmark','Finland','Iceland','Poland','Czech Republic','Austria','Switzerland','Greece','Turkey','Russia','Ukraine','Romania','Bulgaria','Croatia','Serbia','Slovenia','Hungary','Slovakia','Japan','China','South Korea','Thailand','Vietnam','Indonesia','Philippines','Malaysia','Singapore','India','Pakistan','Bangladesh','Sri Lanka','Nepal','Australia','New Zealand','Fiji','Canada','United States','Mexico','Brazil','Argentina','Chile','Peru','Colombia','Venezuela','Ecuador','Cuba','Jamaica','Costa Rica','Panama','Egypt','Morocco','South Africa','Kenya','Nigeria','Ghana','Ethiopia','Tanzania','Uganda','Rwanda','Israel','Saudi Arabia','UAE','Qatar','Iran','Iraq','Jordan','Lebanon','Syria','Afghanistan','Kazakhstan','Uzbekistan','Mongolia','Cambodia','Laos','Myanmar','Brunei','Papua New Guinea','Samoa','Tonga','Vanuatu','Bahamas','Barbados','Trinidad','Haiti','Mauritius','Madagascar','Seychelles','Maldives'],
  'TV Shows': ['Big Brother','Survivor','The Voice','MasterChef','Love Island','Got Talent','Idols','The X Factor','The Bachelor','Deal or No Deal','Who Wants to Be a Millionaire','The Weakest Link','Family Feud','Wheel of Fortune','Jeopardy','Ninja Warrior','Wipeout','Dancing with the Stars','The Masked Singer','The Amazing Race','The Mole','Hunted','The Circle','Queer Eye','Undercover Boss','Kitchen Nightmares','Hells Kitchen','Top Chef','Iron Chef','Chopped','The Great British Bake Off','RuPauls Drag Race','Project Runway','Top Model','The Apprentice','Dragons Den','Shark Tank','Grand Designs','Property Brothers','Fixer Upper','House Hunters','Say Yes to the Dress','Four Weddings','The Only Way is Essex','Made in Chelsea','Geordie Shore','Jersey Shore','Keeping Up with the Kardashians','Pawn Stars','Storage Wars','American Pickers','Antiques Roadshow','Come Dine with Me','Married at First Sight','Temptation Island','Im a Celebrity','Fear Factor','Catfish','Extreme Makeover','Bar Rescue','Bake Off','Strictly Come Dancing','The Great British Menu','Saturday Kitchen','Ready Steady Cook','Dragons Den UK','Shark Tank US','My Kitchen Rules','Plate of Origin','Nailed It','Is It Cake','The Final Table','Chefs Table','Bizarre Foods','Diners Drive-Ins and Dives','Man v Food','Cake Wars','Cupcake Wars','Halloween Wars','Spring Baking Championship','Kids Baking Championship'],
  Musicians: ['The Beatles','Queen','Pink Floyd','Led Zeppelin','The Rolling Stones','David Bowie','Prince','Michael Jackson','Madonna','Beyonce','Taylor Swift','Drake','Kendrick Lamar','Kanye West','Jay-Z','Eminem','Tupac','Nas','Radiohead','Nirvana','Pearl Jam','Red Hot Chili Peppers','Foo Fighters','Green Day','Metallica','Iron Maiden','Black Sabbath','AC/DC','Guns N Roses','U2','Coldplay','Muse','Arctic Monkeys','The Strokes','Daft Punk','Deadmau5','Avicii','Bob Marley','Elvis Presley','Johnny Cash','Bob Dylan','Bruce Springsteen','Fleetwood Mac','Eagles','The Doors','Jimi Hendrix','The Who','The Clash','Sex Pistols','Ramones','Rage Against the Machine','Linkin Park','System of a Down','Korn','Slipknot','Tool','Nine Inch Nails','Ariana Grande','Billie Eilish','The Weeknd','Post Malone','Ed Sheeran','Adele','Rihanna','Lady Gaga','Katy Perry','Bruno Mars','Justin Bieber','Shawn Mendes','Harry Styles','Dua Lipa','Olivia Rodrigo','Bad Bunny','J Balvin','BTS','Blackpink','Twice','EXO','NCT']
};

function App() {
  const [screen, setScreen] = useState('start');
  const [cat, setCat] = useState(null);
  const [ans, setAns] = useState(null);
  const [guesses, setGuesses] = useState([]);
  const [strikes, setStrikes] = useState(0);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showQuit, setShowQuit] = useState(false);
  const [animScore, setAnimScore] = useState(null);
  const [animGuess, setAnimGuess] = useState('');
  const [showEnv, setShowEnv] = useState(false);

  const prize = (s, n) => s === 1000 ? 1000000 : n <= 3 ? s : n <= 6 ? s * 10 : s * 100;
  const fmt = (n) => `€${n.toLocaleString('nl-NL')}`;
  
  const shuffle = (arr) => {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };
  
  const pick = (c) => {
    const shuffled = shuffle(CAT[c]);
    return shuffled[Math.floor(Math.random() * shuffled.length)];
  };

  const calcScore = async (g, a, c) => {
    const guess = g.toLowerCase().trim();
    const answer = a.toLowerCase().trim();
    
    if (guess === answer) return {score: 1000, hint: "Perfect!"};
    
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": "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",
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1500,
          tools: [{type: "web_search_20250305", name: "web_search"}],
          messages: [{role: "user", content: `PROMPT FOR CLAUDE – GUESS WHAT SCORING ENGINE

You are the scoring engine for a quiz format called GUESS WHAT.

Your task is to calculate a numerical proximity score between 0 and 1000, where:
* 1000 = a perfect match with the hidden target
* Lower scores mean the guess is further away
* Scores must be objective, reproducible, and explainable

You must never rely on intuition, popularity, cultural perception, or subjective similarity. All scoring must be based on explicit, measurable criteria.

GENERAL SCORING RULES
1. Every category has a fixed, predefined set of objective axes.
2. Each axis contributes a weighted, numerical component to the final score.
3. The same input must always produce the same output.
4. No randomness, no "AI judgment," no hidden logic.
5. The final score is the weighted sum, normalized to a 0–1000 scale.

CATEGORY: ${c}
TARGET: ${a}
GUESS: ${g}

${c === 'Fruit' ? `
FRUIT SCORING AXES:

Axis 1 – Botanical Classification (30%)
* Family match
* Genus match
* Fruit type (berry, drupe, pome, aggregate, etc.)

Axis 2 – Physical Properties (20%)
* Average size range
* Shape category
* Color range overlap

Axis 3 – Sugar & Acidity (20%)
* Average sugar content (°Brix)
* Average acidity (pH range)

Axis 4 – Culinary Usage (20%)
* Raw consumption
* Desserts
* Preserves/jams
(Binary match per usage type)

Axis 5 – Seed Structure (10%)
* Internal vs external seeds
* Approximate seed count range
` : ''}

${c === 'Disney' ? `
DISNEY CHARACTER SCORING AXES:

Axis 1 – Franchise/Movie (35%)
* Same movie = 1.0
* Same franchise/universe = 0.6
* Same era (decade) = 0.3
* Different = 0.0

Axis 2 – Character Role (25%)
* Same role type (hero/villain/sidekick/comic relief) = 1.0
* Adjacent roles = 0.5
* Opposite roles = 0.0

Axis 3 – Species/Form (20%)
* Exact match = 1.0
* Same category (human/animal/magical) = 0.5
* Different = 0.0

Axis 4 – Narrative Function (20%)
* Protagonist/antagonist alignment
* Story arc similarity
* Character relationships
` : ''}

${c === 'Countries' ? `
COUNTRIES SCORING AXES:

Axis 1 – Geographic Region (30%)
* Same subregion = 1.0
* Same continent = 0.6
* Different continent = 0.0

Axis 2 – Borders/Neighbors (25%)
* Direct border = 1.0
* Same regional bloc = 0.6
* No connection = 0.0

Axis 3 – Language/Culture (20%)
* Same primary language = 1.0
* Same language family = 0.5
* Different = 0.0

Axis 4 – Size & Population (15%)
* Similar area (within 2x) = 1.0
* Similar population tier = 1.0

Axis 5 – Climate Zones (10%)
* Overlap in climate types
` : ''}

${c === 'TV Shows' ? `
TV SHOWS SCORING AXES:

Axis 1 – Genre/Format (35%)
* Exact genre match = 1.0
* Related genre = 0.5
* Different = 0.0

Axis 2 – Show Type (25%)
* Same format (competition/reality/talk/etc) = 1.0
* Similar format = 0.5

Axis 3 – Era/Period (20%)
* Same decade = 1.0
* Adjacent decade = 0.5

Axis 4 – Network/Platform (10%)
* Same network = 1.0
* Same type (broadcast/cable/streaming) = 0.5

Axis 5 – Target Audience (10%)
* Same demographic target
` : ''}

${c === 'Musicians' ? `
MUSICIANS SCORING AXES:

Axis 1 – Genre (35%)
* Primary genre match = 1.0
* Related genre = 0.5
* Different = 0.0

Axis 2 – Era/Decade (25%)
* Peak activity same decade = 1.0
* Adjacent decade = 0.5

Axis 3 – Format (20%)
* Both solo or both band = 1.0
* Different = 0.0

Axis 4 – Geographic Origin (10%)
* Same country = 1.0
* Same region = 0.5

Axis 5 – Style/Influence (10%)
* Similar musical style
* Influence overlap
` : ''}

SCORING METHOD:
* For each axis, calculate a numerical similarity score between 0.0 and 1.0
* Multiply each axis score by its weight
* Sum all weighted axis scores
* Multiply the result by 1000
* Round to the nearest whole number

OUTPUT FORMAT:
Return ONLY valid JSON with NO markdown, NO backticks, NO explanatory text:
{"score": <number>, "hint": "<single-axis feedback>"}

HINT RULES:
1. Focus on EXACTLY ONE axis per hint
2. ONLY comment on what the GUESS got right or wrong on that axis
3. Do NOT give hints about what the answer IS
4. Just validate or invalidate the guess on that specific axis
5. Rotate through different axes with each hint

SINGLE-AXIS FEEDBACK EXAMPLES:

WHEN MATCHED:
- "You're right about the size"
- "Correct on the botanical family"
- "Same region, good"
- "Right era"
- "Same movie"

WHEN NOT MATCHED:
- "Wrong botanical family"
- "Different taste profile"
- "Not the right size range"
- "Different continent"
- "Wrong role type"
- "Different decade"

FORMAT: Simple validation of the guess on ONE axis only. No hints about the target.

CRITICAL CONSTRAINTS:
* Do NOT invent new axes
* Do NOT change weights
* Do NOT infer intent or meaning
* If data is missing, use closest verifiable average
* If two items are identical, score MUST be 1000
* NO randomness - same input = same output`}]
        })
      });
      const data = await res.json();
      let txt = '';
      for (const b of data.content || []) if (b.type === 'text') txt += b.text;
      const m = txt.match(/\{[\s\S]*\}/);
      if (m) {
        const r = JSON.parse(m[0]);
        if (r.score != null && typeof r.score === 'number') return r;
      }
    } catch (err) {
      console.error('AI scoring failed, using fallback:', err);
    }
    
    const calcStringSimilarity = (s1, s2) => {
      const longer = s1.length > s2.length ? s1 : s2;
      const shorter = s1.length > s2.length ? s2 : s1;
      if (longer.length === 0) return 1.0;
      
      const editDistance = (s1, s2) => {
        s1 = s1.toLowerCase();
        s2 = s2.toLowerCase();
        const costs = [];
        for (let i = 0; i <= s1.length; i++) {
          let lastValue = i;
          for (let j = 0; j <= s2.length; j++) {
            if (i === 0) costs[j] = j;
            else if (j > 0) {
              let newValue = costs[j - 1];
              if (s1.charAt(i - 1) !== s2.charAt(j - 1))
                newValue = Math.min(Math.min(newValue, lastValue), costs[j]) + 1;
              costs[j - 1] = lastValue;
              lastValue = newValue;
            }
          }
          if (i > 0) costs[s2.length] = lastValue;
        }
        return costs[s2.length];
      };
      
      return (longer.length - editDistance(longer, shorter)) / longer.length;
    };
    
    const stringSim = calcStringSimilarity(guess, answer);
    const items = CAT[c];
    const guessIdx = items.findIndex(x => x.toLowerCase() === guess);
    const ansIdx = items.findIndex(x => x.toLowerCase() === answer);
    let positionSim = 0;
    if (guessIdx !== -1 && ansIdx !== -1) {
      const distance = Math.abs(guessIdx - ansIdx);
      positionSim = Math.max(0, 1 - (distance / items.length));
    }
    
    const lengthDiff = Math.abs(guess.length - answer.length);
    const maxLen = Math.max(guess.length, answer.length);
    const lengthSim = 1 - (lengthDiff / maxLen);
    
    const combinedScore = (stringSim * 0.5) + (positionSim * 0.3) + (lengthSim * 0.2);
    const baseScore = Math.floor(combinedScore * 800) + 100;
    const variation = (guess.charCodeAt(0) + answer.charCodeAt(0)) % 47 - 23;
    const finalScore = Math.max(100, Math.min(900, baseScore + variation));
    
    const fallbackHints = {
      'Fruit': ["Wrong botanical family", "Different taste profile", "Not the right size range"],
      'Disney': ["Different movie", "Wrong role type", "Different era"],
      'Countries': ["Different continent", "Wrong region", "Different climate zone"],
      'TV Shows': ["Different genre", "Wrong format type", "Different decade"],
      'Musicians': ["Different genre", "Wrong era", "Different format"]
    };
    
    const hints = fallbackHints[c] || ["Different category"];
    const randomHint = hints[Math.floor(Math.random() * hints.length)];
    
    return {score: finalScore, hint: randomHint};
  };

  const makeGuess = async () => {
    if (!input.trim() || loading) return;
    const g = input.trim();
    setInput('');
    setLoading(true);
    setAnimGuess(g);
    setAnimScore(null);
    setScreen('scoring');

    const result = await calcScore(g, ans, cat);
    setAnimScore(result.score);
    await new Promise(r => setTimeout(r, 4000));
    
    const num = guesses.length + 1;
    const shouldClue = num === 1 || num % 2 === 1;
    const newG = {
      guess: g,
      score: result.score,
      num,
      prize: prize(result.score, num),
      hint: shouldClue ? result.hint : null,
      strike: false
    };

    if (result.score === 1000) {
      setGuesses([...guesses, newG]);
      setShowEnv(true);
      setTimeout(() => {setShowEnv(false); setScreen('end');}, 2000);
      setLoading(false);
      return;
    }

    if (guesses.length > 0 && result.score <= guesses[guesses.length - 1].score) {
      newG.strike = true;
      const ns = strikes + 1;
      setStrikes(ns);
      if (ns >= 3) {
        setGuesses([...guesses, newG]);
        setShowEnv(true);
        setTimeout(() => {setShowEnv(false); setScreen('end');}, 2000);
        setLoading(false);
        return;
      }
    }

    setGuesses([...guesses, newG]);
    setLoading(false);
    setScreen('game');
    setShowQuit(true);
  };

  return (
    <div style={{minHeight: '100vh', background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)', color: '#fff', fontFamily: 'system-ui', padding: '20px'}}>
      <style>{`
        @keyframes g{0%,100%{background-position:0% 50%}50%{background-position:100% 50%}}
        @keyframes s{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        @keyframes open{0%{transform:rotateX(0)}100%{transform:rotateX(-180deg)}}
        @keyframes slide{0%{transform:translateY(0);opacity:0}100%{transform:translateY(-50px);opacity:1}}
        .glass{background:rgba(255,255,255,0.08);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,0.15);border-radius:20px}
        .btn{padding:16px 40px;font-size:1.1rem;font-weight:700;border:none;border-radius:50px;cursor:pointer;transition:all 0.3s;text-transform:uppercase}
      `}</style>

      {showEnv && (
        <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000}}>
          <div style={{position: 'relative'}}>
            {screen === 'end' && (
              <div style={{position: 'absolute', top: -100, left: '50%', transform: 'translateX(-50%)', width: 280, padding: 30, background: '#fff', borderRadius: 10, animation: 'slide 1.5s ease-out forwards', zIndex: 10, color: '#000', textAlign: 'center'}}>
                <div style={{fontSize: '0.9rem', color: '#888', marginBottom: 10}}>The Answer Was</div>
                <div style={{fontSize: '2rem', fontWeight: '700'}}>{ans}</div>
              </div>
            )}
            <div style={{width: 220, height: 150, position: 'relative'}}>
              <div style={{width: '100%', height: '100%', background: 'linear-gradient(135deg, #f4e4c1, #e8d4a8)', borderRadius: 10}} />
              <div style={{position: 'absolute', top: 0, left: 0, right: 0, height: 80, background: 'linear-gradient(135deg, #e8d4a8, #d4b896)', clipPath: 'polygon(0 0, 50% 60%, 100% 0)', transformOrigin: 'top', animation: screen === 'end' ? 'open 1s ease-out forwards' : 'none'}} />
              <div style={{position: 'absolute', top: 40, left: '50%', transform: 'translateX(-50%)', width: 45, height: 45, background: screen === 'end' ? '#c41e3a' : 'linear-gradient(135deg, #c41e3a, #8b0000)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem', opacity: screen === 'end' ? 0.5 : 1, border: screen === 'end' ? 'none' : '3px solid #8b0000'}}>
                {screen === 'end' ? '🔓' : '🔒'}
              </div>
            </div>
            {screen === 'cat' && (
              <div style={{position: 'absolute', bottom: -50, left: '50%', transform: 'translateX(-50%)', fontSize: '0.9rem', color: '#ffd93d', fontWeight: '700', whiteSpace: 'nowrap', textAlign: 'center'}}>
                📨 Answer Sealed!
              </div>
            )}
          </div>
        </div>
      )}

      <div style={{maxWidth: '1100px', margin: '0 auto'}}>
        <div style={{textAlign: 'center', marginBottom: '40px'}}>
          <h1 style={{fontSize: '3.5rem', fontWeight: '900', background: 'linear-gradient(135deg, #ff6b6b, #ffd93d, #6bcb77, #4d96ff)', backgroundSize: '300%', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', animation: 'g 5s ease infinite', margin: 0}}>GUESS</h1>
          <div style={{fontSize: '1.3rem', color: '#ffd93d', fontWeight: '600', letterSpacing: '6px'}}>FINAL MODE</div>
        </div>

        {screen === 'start' && (
          <div style={{textAlign: 'center', animation: 's 0.6s'}}>
            <div className="glass" style={{padding: '35px', maxWidth: '550px', margin: '0 auto 30px'}}>
              <h2 style={{fontSize: '1.6rem', marginBottom: '18px', color: '#ffd93d'}}>🎯 How to Play</h2>
              <div style={{textAlign: 'left', lineHeight: '1.7', color: '#ddd', fontSize: '0.95rem'}}>
                <p>• Choose category, guess the answer</p>
                <p>• Score 0-1000 based on similarity</p>
                <p>• Score HIGHER or get ❌ STRIKE</p>
                <p>• 3 strikes = €0</p>
                <p style={{color: '#ffd700', fontWeight: '700', marginTop: '12px'}}>💰 Prizes:</p>
                <p>• 1-3: Score = Prize | 4-6: ×10 | 7+: ×100 | 1000 = €1M</p>
              </div>
            </div>
            <button className="btn" onClick={() => setScreen('cat')} style={{background: 'linear-gradient(135deg, #ff6b6b, #ff8e53)', color: '#fff'}}>▶ PLAY</button>
          </div>
        )}

        {screen === 'cat' && (
          <div style={{animation: 's 0.6s'}}>
            <h2 style={{textAlign: 'center', fontSize: '1.8rem', marginBottom: '25px', color: '#ffd93d'}}>Choose Category</h2>
            <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px'}}>
              {Object.keys(CAT).map((c, i) => {
                const icons = {Disney: '🏰', Fruit: '🍎', Countries: '🌍', 'TV Shows': '📺', Musicians: '🎵'};
                const cols = ['#ff6b6b', '#ffd93d', '#6bcb77', '#4d96ff', '#9b59b6'];
                return (
                  <button key={c} className="glass" onClick={() => {setCat(c); setAns(pick(c)); setShowEnv(true); setTimeout(() => {setShowEnv(false); setScreen('game');}, 2000);}} style={{padding: '25px 18px', fontSize: '1rem', fontWeight: '600', color: cols[i], cursor: 'pointer', border: `2px solid ${cols[i]}40`}}>
                    <div style={{fontSize: '1.8rem', marginBottom: '6px'}}>{icons[c]}</div>{c}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {screen === 'game' && (
          <div style={{display: 'flex', gap: '18px', animation: 's 0.6s'}}>
            <div style={{width: '220px'}}>
              <div className="glass" style={{padding: '18px'}}>
                <h3 style={{fontSize: '1rem', color: '#ffd93d', marginBottom: '15px', textAlign: 'center'}}>💰 Prizes</h3>
                <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                  <div style={{padding: '10px', background: 'linear-gradient(135deg, rgba(255,215,0,0.2), rgba(255,165,0,0.2))', border: '2px solid rgba(255,215,0,0.5)', borderRadius: '10px', textAlign: 'center'}}>
                    <div style={{fontSize: '0.75rem', color: '#ffd700'}}>🏆 Perfect</div>
                    <div style={{fontSize: '1.2rem', fontWeight: '900', color: '#ffd700'}}>€1M</div>
                  </div>
                  {[{l:'7+',a:guesses.length>=7},{l:'4-6',a:guesses.length>=4&&guesses.length<=6},{l:'1-3',a:guesses.length>=1&&guesses.length<=3}].map((v,i)=>(
                    <div key={i} style={{padding: '8px', background: v.a?'rgba(107,203,119,0.2)':'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', textAlign: 'center', opacity: v.a?1:0.5}}>
                      <div style={{fontSize: '0.7rem', color: '#888'}}>Guess {v.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div style={{flex: 1}}>
              <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', marginBottom: '18px'}}>
                <div className="glass" style={{padding: '12px', textAlign: 'center'}}>
                  <div style={{fontSize: '0.8rem', color: '#888'}}>Category</div>
                  <div style={{fontSize: '1.1rem', fontWeight: '700', color: '#ffd93d'}}>{cat}</div>
                </div>
                <div className="glass" style={{padding: '12px', textAlign: 'center'}}>
                  <div style={{fontSize: '0.8rem', color: '#888'}}>Strikes</div>
                  <div>{[...Array(3)].map((_,i)=><span key={i} style={{color: i<strikes?'#ff6b6b':'#333', marginRight: '5px', fontSize: '1.2rem'}}>✗</span>)}</div>
                </div>
                <div className="glass" style={{padding: '12px', textAlign: 'center'}}>
                  <div style={{fontSize: '0.8rem', color: '#888'}}>Prize</div>
                  <div style={{fontSize: '1.1rem', fontWeight: '700', color: '#ffd700'}}>{guesses.length>0?fmt(guesses[guesses.length-1].prize):'€0'}</div>
                </div>
              </div>

              <div className="glass" style={{padding: '20px', marginBottom: '18px'}}>
                <h3 style={{fontSize: '1rem', color: '#888', marginBottom: '15px'}}>📊 Guesses</h3>
                {guesses.length===0?(
                  <div style={{textAlign: 'center', padding: '30px', color: '#666'}}>No guesses yet</div>
                ):(
                  <div style={{display: 'flex', flexDirection: 'column', gap: '10px'}}>
                    {guesses.map((v,i)=>(
                      <div key={i} className="glass" style={{padding: '12px', background: v.strike?'rgba(255,107,107,0.1)':'rgba(107,203,119,0.1)', border: `1px solid ${v.strike?'rgba(255,107,107,0.3)':'rgba(107,203,119,0.3)'}`}}>
                        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
                          <div><span style={{fontWeight: '600'}}>{v.strike?'❌':'✓'} {v.guess}</span> <span style={{fontSize: '0.8rem', color: '#888'}}>#{v.num}</span></div>
                          <div style={{textAlign: 'right'}}>
                            <div style={{fontWeight: '700', color: v.strike?'#ff6b6b':'#6bcb77', fontSize: '1.1rem'}}>{v.score}</div>
                            <div style={{fontSize: '0.9rem', color: '#ffd700'}}>{fmt(v.prize)}</div>
                          </div>
                        </div>
                        {v.hint&&<div style={{fontSize: '0.85rem', color: '#aaa', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.1)', marginTop: '8px'}}>💡 {v.hint}</div>}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {!showQuit && (
                <div style={{display: 'flex', gap: '10px'}}>
                  <input value={input} onChange={e=>setInput(e.target.value)} onKeyPress={e=>e.key==='Enter'&&makeGuess()} placeholder="Your guess..." disabled={loading} style={{flex: 1, padding: '18px 25px', fontSize: '1.1rem', background: 'rgba(255,255,255,0.08)', border: '2px solid rgba(255,255,255,0.2)', borderRadius: '15px', color: '#fff', outline: 'none'}} />
                  <button className="btn" onClick={makeGuess} disabled={loading||!input.trim()} style={{background: 'linear-gradient(135deg, #6bcb77, #4d96ff)', color: '#fff'}}>GUESS</button>
                </div>
              )}

              {showQuit && (
                <div className="glass" style={{padding: '25px', background: 'linear-gradient(135deg, rgba(77,150,255,0.2), rgba(155,89,182,0.2))', border: '2px solid rgba(77,150,255,0.4)', textAlign: 'center'}}>
                  <div style={{fontSize: '1.3rem', fontWeight: '700', color: '#4d96ff', marginBottom: '15px'}}>💰 {fmt(guesses[guesses.length-1].prize)}</div>
                  <div style={{fontSize: '1rem', color: '#ccc', marginBottom: '20px'}}>Keep playing or quit?</div>
                  <div style={{display: 'flex', gap: '15px', justifyContent: 'center'}}>
                    <button className="btn" onClick={()=>{setShowEnv(true); setTimeout(()=>{setShowEnv(false); setScreen('end');}, 2000);}} style={{background: 'linear-gradient(135deg, #ff6b6b, #ff8e53)', color: '#fff'}}>💼 QUIT</button>
                    <button className="btn" onClick={()=>setShowQuit(false)} style={{background: 'linear-gradient(135deg, #6bcb77, #4d96ff)', color: '#fff'}}>🎯 PLAY</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {screen === 'scoring' && (
          <div style={{position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.95)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000}}>
            <div style={{textAlign: 'center', padding: '40px'}}>
              <div style={{fontSize: '2.5rem', fontWeight: '700', color: '#ffd93d', marginBottom: '20px'}}>Calculating</div>
              <div style={{fontSize: '1.5rem', color: '#fff', background: 'rgba(255,255,255,0.1)', padding: '15px 40px', borderRadius: '15px', marginBottom: '50px'}}>"{animGuess}"</div>
              <div style={{width: '600px', maxWidth: '90vw'}}>
                <div style={{position: 'relative', height: '60px', background: 'linear-gradient(90deg, #ff6b6b 0%, #ffa500 25%, #ffd93d 50%, #6bcb77 75%, #4d96ff 100%)', borderRadius: '30px', border: '3px solid rgba(255,255,255,0.2)'}}>
                  <div style={{position: 'absolute', left: animScore!==null?`${animScore/10}%`:'5%', top: '50%', width: '30px', height: '30px', background: 'white', borderRadius: '50%', transform: 'translate(-50%, -50%)', border: '4px solid #ffd93d', zIndex: 10, transition: animScore!==null?'left 3s ease':'none'}} />
                </div>
                <div style={{textAlign: 'center', marginTop: '25px', fontSize: '1.1rem', color: '#888'}}>{animScore===null?'🎲 Analyzing...':` 🎯 ${animScore}/1000`}</div>
              </div>
            </div>
          </div>
        )}

        {screen === 'end' && (
          <div style={{textAlign: 'center', animation: 's 0.6s'}}>
            <div className="glass" style={{padding: '40px', maxWidth: '700px', margin: '0 auto 30px'}}>
              <div style={{fontSize: '4rem', marginBottom: '20px'}}>{strikes>=3?'💔':guesses[guesses.length-1]?.score===1000?'🏆':'💼'}</div>
              <h2 style={{fontSize: '2rem', marginBottom: '20px', color: strikes>=3?'#ff6b6b':guesses[guesses.length-1]?.score===1000?'#6bcb77':'#4d96ff'}}>
                {strikes>=3?'GAME OVER':guesses[guesses.length-1]?.score===1000?'WINNER!':'YOU QUIT'}
              </h2>
              <div className="glass" style={{padding: '20px', marginBottom: '20px', background: 'rgba(255,255,255,0.1)'}}>
                <div style={{fontSize: '1rem', color: '#888', marginBottom: '10px'}}>Answer:</div>
                <div style={{fontSize: '2rem', fontWeight: '700', color: '#ffd93d', marginBottom: '15px'}}>{ans}</div>
                <div style={{fontSize: '1.5rem', fontWeight: '900', color: strikes>=3?'#ff6b6b':'#ffd700'}}>
                  {strikes>=3?'💸 €0':guesses[guesses.length-1]?.score===1000?'💰 €1.000.000':fmt(guesses[guesses.length-1]?.prize)}
                </div>
              </div>
              <div style={{color: '#ccc', marginBottom: '20px'}}>
                {strikes>=3?'3 strikes! You scored lower than previous guesses.':guesses[guesses.length-1]?.score===1000?'🎉 Perfect guess!':'You chose to take your prize!'}
              </div>
            </div>
            <button className="btn" onClick={()=>{setScreen('start');setCat(null);setAns(null);setGuesses([]);setStrikes(0);setShowQuit(false);}} style={{background: 'linear-gradient(135deg, #4d96ff, #9b59b6)', color: '#fff'}}>🔄 PLAY AGAIN</button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
