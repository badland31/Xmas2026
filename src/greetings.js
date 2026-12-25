/** Original Tinsel Incident lines. Refresh picks a fresh set; no network call. */

export const TONES = ["funny", "warm", "chaotic", "sincere"];
export const AUDIENCES = ["family", "friends"];

const HEADLINES = {
  funny: {
    family: [
      "I meant to send this last Tuesday.",
      "The cat filed a noise complaint about the tree.",
      "Our official Christmas photo is a hostage situation.",
      "Tinsel: 1. Dignity: still missing.",
      "Please enjoy this card. The cat did not.",
      "Holiday cheer, slightly electrocuted.",
      "We wrapped the gifts. The cat wrapped itself.",
      "Merry Christmas from the scene of the incident.",
      "The lights blinked. The cat took it personally.",
      "This card survived the tree. Barely.",
      "Family update: nobody is allowed near the ornaments.",
      "We asked for peace on earth. We got a cat in the lights.",
    ],
    friends: [
      "I meant to send this last Tuesday.",
      "The cat is still in the tree. Send snacks.",
      "Friendship is showing up after the tinsel incident.",
      "This greeting has more knots than my last group chat.",
      "Merry Christmas. The cat has notes.",
      "I wrote this while untangling a very small criminal.",
      "Your card arrived. The tree lights did not survive.",
      "Consider this a wellness check from the living room.",
      "We put the star on. The cat put itself in the wires.",
      "Holiday plans: cookies, chaos, one guilty tabby.",
      "If this card is late, blame the indoor jungle gym.",
      "Sending cheer, plus photographic evidence of the cat.",
    ],
  },
  warm: {
    family: [
      "Come sit by the fire. The cat already did.",
      "Home is loud, lit, and a little tangled.",
      "Merry Christmas to the people who keep the lights on.",
      "The tree is crooked. The love is not.",
      "Saving you a seat, a cookie, and a quiet minute.",
      "Wherever you are, there is a warm spot with your name on it.",
      "Thank you for making this house feel like a holiday.",
      "The fire is going. The kettle is on. We miss you.",
      "May your night be soft, bright, and only slightly messy.",
      "Family is the part of Christmas that does not tangle.",
      "A little light, a little warmth, all of it for you.",
      "Hold this card like a mug: both hands, no rush.",
    ],
    friends: [
      "You are the good part of a loud year.",
      "Merry Christmas, friend. The fire is saved for you.",
      "Glad you exist, even on the messy nights.",
      "A warm wish from a room that still smells like pine.",
      "Thank you for being easy to love and hard to replace.",
      "May your holidays feel like a blanket, not a to-do list.",
      "Sending light from our slightly chaotic living room.",
      "You make ordinary Tuesdays feel like a small feast.",
      "Here is a quiet wish, wrapped in tinsel and gratitude.",
      "Wherever you land tonight, I hope it feels like home.",
      "Friends like you are the ornaments that never break.",
      "Merry Christmas. Come by if the world gets too bright.",
    ],
  },
  chaotic: {
    family: [
      "CODE TINSEL. THE CAT HAS THE TREE.",
      "Do not open the oven. Do not trust the ornaments.",
      "The stockings are fine. The electrical situation is not.",
      "Family meeting cancelled. Cat is conducting the choir.",
      "We lost a bulb, a bow, and most of our composure.",
      "If you hear jingling, that is not Santa. That is the cat.",
      "The rug is a crime scene. Please wipe your paws.",
      "Merry Christmas from the emergency ornament ward.",
      "Nobody panic. Everybody panic a little. Bring scissors.",
      "The star is on. The cat is in. The plan is gone.",
      "This household is 40% cookies and 60% incident reports.",
      "We lit the tree. The tree lit the cat. Send help and pie.",
    ],
    friends: [
      "EMERGENCY: CAT. LIGHTS. NO SURVIVORS OF DIGNITY.",
      "I tried to be festive. The furniture disagreed.",
      "Please accept this card and ignore the sirens.",
      "The group chat cannot prepare you for this tree.",
      "Merry Christmas. I am currently negotiating with a tabby.",
      "If I go missing, check the lower branches.",
      "This greeting was written during a live rescue.",
      "Tinsel everywhere. Plans nowhere. Love intact.",
      "Do not shake the globe unless you enjoy weather.",
      "The cat declared the tree a personal jungle gym.",
      "I brought cookies. The cat brought a subplot.",
      "Holiday status: sparkly, loud, and slightly on fire. Metaphorically.",
    ],
  },
  sincere: {
    family: [
      "Merry Christmas. I am glad we get another one together.",
      "Thank you for the ordinary days that made this year kind.",
      "I love you in the quiet ways and the loud ones.",
      "May this season give you rest you do not have to earn.",
      "You are the reason the house feels finished.",
      "I hope tonight is gentle with you.",
      "Grateful for every table we have crowded around.",
      "Wishing you health, warmth, and time that is actually yours.",
      "The year was long. You made it worth keeping.",
      "Merry Christmas. I mean that plainly, and completely.",
      "May your heart feel as held as this little globe.",
      "For everything you carried, I hope this night sets some of it down.",
    ],
    friends: [
      "Merry Christmas. I am lucky our paths stayed crossed.",
      "Thank you for the check-ins, the jokes, and the real talks.",
      "I hope this season is kind to you in specific ways.",
      "You matter to me more than a late card can say.",
      "Wishing you rest, good food, and people who see you.",
      "May the new year meet you gently.",
      "Grateful for your steadiness when things got loud.",
      "I hope you feel celebrated, not just scheduled.",
      "Merry Christmas, friend. I mean the glad part most.",
      "Wherever you spend tonight, I hope it feels chosen.",
      "Thank you for being someone I can tell the truth to.",
      "A sincere wish: more ease, more laughter, more you.",
    ],
  },
};

const BODIES = {
  funny: {
    family: [
      "Then Thursday. Then the cat declared the Christmas tree a personal jungle gym. You still get the good wishes, the slightly rumpled affection, and a promise that I will reply to the meme you sent in March.",
      "We followed the assembly instructions. The cat followed the lights. Please accept this card as proof that our household remains festive, supervised, and only mildly conductive.",
      "I had a speech prepared. Then a tail hit the lower branches and the speech became interpretive dance. Merry Christmas anyway, with extra cookies for witnesses.",
      "The official family photo is delayed until someone locates the cat, the star, and my remaining patience. Until then, please enjoy this slightly sparkly apology.",
      "Nobody was harmed except a string of lights and one very proud criminal. We saved you a seat by the fire and a front-row view of the cleanup.",
      "If the card looks late, it is because I was negotiating a hostage exchange involving tinsel. The hostage was a plastic candy cane. The negotiator was the cat.",
      "Holiday rule in this house: admire the tree from a respectful distance. The cat did not read the rule. We still love you more than we love matching ornaments.",
      "I wrapped your gift twice. The cat wrapped itself once. Guess which package is harder to open. Merry Christmas, you magnificent relatives.",
    ],
    friends: [
      "Then Thursday. Then the cat declared the Christmas tree a personal jungle gym. You still get the good wishes, the slightly rumpled affection, and a promise that I will reply to the meme you sent in March.",
      "I meant to write something cool. Then the living room became a snow globe with legal problems. You get honesty, jokes, and an invitation to laugh at us.",
      "The cat is fine. The lights are unionizing. I am sending this before anyone asks me to explain the glitter on the ceiling.",
      "Consider this your annual reminder that I like you, even when my timing is seasonal at best. The tree is a mess. The friendship is not.",
      "I shook the globe for inspiration. It snowed on the cat. The cat filed a complaint. You still get the good version of me, rumpled and sincere-ish.",
      "If this arrives after the cookies are gone, know that I saved you the joke, if not the frosting. Merry Christmas, you excellent human.",
      "Our tree is doing interpretive dance. Our cat is the choreographer. Please RSVP to nothing and enjoy the chaos from a safe distance.",
      "I cannot promise a tidy holiday. I can promise you are one of my favorite people, and that the cat is currently wearing half the decorations.",
    ],
  },
  warm: {
    family: [
      "The fire is going, the window is dark, and there is a little snow that belongs only to us. I hope this finds you fed, loved, and allowed to sit down.",
      "This year asked a lot. You gave more than it asked. Tonight I just want you warm, unhurried, and close enough to hear the kettle.",
      "May the lights stay soft, the jokes stay kind, and the people you love find their way to the same table, even if the cat is under it.",
      "I tucked a wish into this card: that you feel at home in your own life, and welcome in ours, messy tree and all.",
      "Thank you for the rides, the leftovers, the patience, and the way you show up. Christmas is better because you are in it.",
      "If the night gets busy, steal one quiet minute. I am sending you that minute, plus the smell of pine and a ridiculous amount of affection.",
      "The globe is small. The wish is not. Stay warm, stay close, and let someone else do the dishes for once.",
      "Wherever the year scattered us, this card is a little porch light. Come in. There is room.",
    ],
    friends: [
      "I hope your holidays have a soft chair, a good snack, and at least one person who is happy you walked in.",
      "Thank you for the laughs that arrived on time even when I did not. You make the year feel less like weather and more like a room with a fire.",
      "May you get rest that actually restores you, and joy that does not need a filter. I am cheering for you from this slightly tangled living room.",
      "Friendship like yours is the decoration I would keep even if the tree came down. Merry Christmas, and thank you for staying.",
      "I hope tonight is easy. If it is not, I hope you have somewhere warm to put the hard parts down.",
      "Sending you light from our window, heat from our fire, and a reminder that you are wanted here.",
      "May your days off feel like days off. May your people be gentle. May the cookies be the good kind.",
      "You have been a bright spot in a loud year. This card is just me saying that out loud, with tinsel on it.",
    ],
  },
  chaotic: {
    family: [
      "Status report: tree upright, star crooked, cat wearing three colors of lights and zero remorse. Please gather in the kitchen. We have pie and a developing situation.",
      "I tried to write a calm card. Then the globe got shaken, the fireplace popped, and someone yelled about a missing cookie. This is the remaining draft.",
      "If you need me, I am under the tree with a flashlight and a treaty. The cat has not signed. Merry Christmas. Bring extra napkins.",
      "The stockings survived. The playlist did not. Someone put the gravy boat on the mantel. We are calling it decor. Please come home anyway.",
      "Emergency contacts: the neighbor, the fire extinguisher, and whoever still knows where the spare fuses live. Also, I love you. That part is not an emergency.",
      "We opened one gift early. It was the cat, self-wrapped. The rest of the evening is classified. There will be dessert.",
      "Do not sit on the red rug until we finish the sweep. Glitter is not a personality, but tonight it is trying. See you at the table.",
      "The moon is out, the fire is loud, and the cat has declared independence. Family photo in five, if we can find everyone, including the star.",
    ],
    friends: [
      "I had a plan. The plan met a cat. The cat met the lights. Please enjoy this card, which is the only thing that left the house on schedule.",
      "If I sound breathless, I am. Rescue mission in aisle Christmas. You are still invited to the afterparty, which is just cookies and retelling.",
      "This greeting was typed with one hand. The other hand is holding a very offended tabby. Merry Christmas. Do not ask about the tree.",
      "I shook the globe for luck. The living room is now a weather event. You remain my favorite person to text from a disaster.",
      "Please reply with a photo of your calm holiday. I need evidence that such a thing exists. Meanwhile, our cat is a chandelier.",
      "The card is late because I was untangling a crime. The crime is festive. The criminal is small. I miss you. Send jokes.",
      "Warning: opening this card may cause secondhand chaos. Side effects include laughter and a sudden urge to check your own tree.",
      "I cannot come to the phone. I am in the branches. Mentally I am with you, eating something irresponsible. Merry Christmas.",
    ],
  },
  sincere: {
    family: [
      "I do not always say it well, so I am putting it here: thank you for being my people. I hope this Christmas gives you back some of the care you give everyone else.",
      "The year had sharp corners. You softened them. I am grateful for your patience, your humor, and the way you keep choosing each other.",
      "May you feel proud of how far you came, and safe enough to rest. I love you, and I am glad we get this night.",
      "If I could give you one gift, it would be time that belongs to you. Until then, please take this wish, and a long hug when we are together.",
      "I see the work you do when nobody is clapping. Merry Christmas. You are appreciated in the plain, lasting way.",
      "Wherever we gather, I hope the room feels like relief. You deserve a holiday that is kind to your body and your heart.",
      "Thank you for the meals, the rides, the listening, and the staying. I carry that with me, even on the ordinary days.",
      "This card is small. My gratitude is not. I hope you feel loved tonight, without having to earn it.",
    ],
    friends: [
      "I am grateful you are in my life. Not in a greeting-card way only. In the real way, where your name on my phone still makes the day better.",
      "Thank you for telling me the truth, laughing at the right moments, and staying when things were unglamorous. Merry Christmas. I mean it.",
      "I hope this season treats you with the same care you give other people. You deserve softness, good food, and time that is not spoken for.",
      "If the year was heavy, I hope tonight is a place to set it down. I am here, even from a distance, and I am glad you exist.",
      "You have been a steady light. I do not say that enough. Please take this as me saying it, clearly, and with affection.",
      "May you be surrounded by people who notice you, not just your usefulness. Merry Christmas, friend. I am lucky.",
      "I hope the new year brings you work that respects you, rest that finds you, and joy that does not have to be scheduled.",
      "This is a simple wish from a messy living room: be well, be loved, and know that you matter to me.",
    ],
  },
};

const SMS_LINES = {
  funny: [
    "{from} made {to} a Christmas card. The cat is still in the tree. Open before the cookie files a complaint:",
    "{from} sent {to} a slightly tangled Christmas card. The lights blinked. The cat did not apologize:",
    "A Christmas card from {from} for {to}. Please open it. The cat is supervising:",
  ],
  warm: [
    "{from} made {to} a Christmas card, warm from the living room. Open when you have a quiet minute:",
    "{from} sent {to} a little holiday light. The fire is on. The card is here:",
    "A Christmas card from {from} for {to}. Come in from the cold:",
  ],
  chaotic: [
    "{from} made {to} a Christmas card during a live tinsel incident. Open at your own sparkle:",
    "URGENT-ISH: {from} sent {to} a Christmas card. The cat has the tree. Details inside:",
    "{from} escaped the lights long enough to send {to} this card. Open before the sequel:",
  ],
  sincere: [
    "{from} made {to} a Christmas card, and meant every word. Open when you can:",
    "A Christmas card from {from} for {to}. Short version: you matter. Longer version inside:",
    "{from} sent {to} a Christmas card with the quiet part written down:",
  ],
};

const LEFT_CAPTIONS = {
  funny: "The cat has declined to comment.",
  warm: "Saved you a warm spot by the fire.",
  chaotic: "Exhibit A is still blinking.",
  sincere: "A little light, kept for you.",
};

function pick(list, rng) {
  return list[Math.floor(rng() * list.length)];
}

function hashSeed(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function mulberry32(seed) {
  let t = seed >>> 0;
  return function rng() {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

export function greetingCount() {
  let n = 0;
  for (const tone of TONES) {
    for (const audience of AUDIENCES) {
      n += HEADLINES[tone][audience].length * BODIES[tone][audience].length;
    }
  }
  return n;
}

export function writeGreeting({
  audience = "friends",
  tone = "funny",
  recipient = "",
  sender = "",
  previousHeadline = "",
  previousBody = "",
  seed,
} = {}) {
  const aud = AUDIENCES.includes(audience) ? audience : "friends";
  const tn = TONES.includes(tone) ? tone : "funny";
  const headlines = HEADLINES[tn][aud];
  const bodies = BODIES[tn][aud];
  const usedSeed =
    typeof seed === "number" ? seed >>> 0 : (Math.random() * 0xffffffff) >>> 0;
  const rng = mulberry32(usedSeed);

  let headline = pick(headlines, rng);
  let body = pick(bodies, rng);
  if (typeof seed !== "number") {
    let guard = 0;
    while (
      guard < 24 &&
      headline === previousHeadline &&
      body === previousBody &&
      headlines.length * bodies.length > 1
    ) {
      headline = pick(headlines, rng);
      body = pick(bodies, rng);
      guard += 1;
    }
    if (headline === previousHeadline && headlines.length > 1) {
      headline = headlines[(headlines.indexOf(headline) + 1) % headlines.length];
    }
  }

  const who = recipient.trim() || (aud === "family" ? "family" : "friend");
  const from = sender.trim() || "someone who likes you";

  return {
    headline,
    body,
    leftCaption: LEFT_CAPTIONS[tn],
    sms: pick(SMS_LINES[tn], rng)
      .replaceAll("{from}", from)
      .replaceAll("{to}", who),
    seed: usedSeed,
    seedHint: hashSeed(`${tn}|${aud}|${headline}|${body}`),
  };
}

export function defaultCard() {
  const greeting = writeGreeting({
    audience: "friends",
    tone: "funny",
    recipient: "the person who still answers my texts",
    sender: "your slightly late correspondent",
    seed: 20261225,
  });
  return {
    recipient: "the person who still answers my texts",
    sender: "your slightly late correspondent",
    audience: "friends",
    tone: "funny",
    note: "If I still owe you a reply from March, this is me waving from December.",
    headline: greeting.headline,
    body: greeting.body,
    leftCaption: greeting.leftCaption,
    seed: greeting.seed,
  };
}
