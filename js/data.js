/* =========================================================
   WHERE IS BRYSA MELBEY?  —  Game data
   All questions: [witness line, question, [CORRECT, wrong, wrong, wrong], fun fact]
   (answers are shuffled at runtime; the first option is always the correct one here)
   ========================================================= */

const AGENCY = { short: 'C.L.U.E.', long: 'Central League of Undercover Experts' };

const DETECTIVES = [
  { id:'ruby',  name:'Ruby Sleuthington', tag:'Never misses a footprint.',       g:'f', img:'det_ruby',  color:'#e2384d' },
  { id:'max',   name:'Max Magnifico',     tag:'Hat tipped, case cracked.',       g:'m', img:'det_max',   color:'#3a6fd8' },
  { id:'nova',  name:'Nova Knight',       tag:'Gadget genius of the night.',     g:'f', img:'det_nova',  color:'#9b5cff' },
  { id:'kai',   name:'Kai Clueman',       tag:'Writes down everything. Twice.',  g:'m', img:'det_kai',   color:'#1fb3a5' },
  { id:'penny', name:'Penny Pinpoint',    tag:'Has never met a map she didn\u2019t love.', g:'f', img:'det_penny', color:'#f0b429' },
  { id:'ace',   name:'Ace Ramirez',       tag:'Fastest flyer in the agency.',    g:'m', img:'det_ace',   color:'#c8742c' },
];

const RANKS = [
  { name:'Rookie',        need:0,  deadline:168, badge:'I'   }, // Mon 9am -> next Mon 9am
  { name:'Gumshoe',       need:1,  deadline:160, badge:'II' },
  { name:'Sleuth',        need:2,  deadline:152, badge:'III' },
  { name:'Private Eye',   need:3,  deadline:146, badge:'IV'  },
  { name:'Investigator',  need:5,  deadline:140, badge:'V'   },
  { name:'Ace Detective', need:7,  deadline:134, badge:'VI'  },
  { name:'Super Sleuth',  need:10, deadline:128,  badge:'VII' },
];

const REGIONS = {
  egypt:  { name:'Egypt',        color:'#f2b84b', music:'egypt',  fx:'dust'    },
  china:  { name:'China',        color:'#ff5a4e', music:'china',  fx:'lantern' },
  india:  { name:'India',        color:'#ff8a1f', music:'india',  fx:'petal'   },
  greece: { name:'Greece',       color:'#4fb3ff', music:'greece', fx:'sparkle' },
  mideast:{ name:'Middle East',  color:'#2fd0b5', music:'mideast',fx:'dust'    },
  usa:    { name:'U.S.A.',       color:'#7c8cff', music:'usa',    fx:'sparkle' },
};

const WITNESSES = {
  amira:  { name:'Amira',            role:'Museum Guide',          img:'w_amira',  hi:['Ahlan! Welcome, detective!', 'Oh! A real detective? How exciting!'] },
  yusuf:  { name:'Yusuf',            role:'Spice Stall Helper',    img:'w_yusuf',  hi:['Want some cumin? No? Okay, detective stuff!', 'My cat Mishmish saw everything. Mostly fish.'] },
  karim:  { name:'Captain Karim',    role:'Felucca Captain',       img:'w_karim',  hi:['Ha-ha! Climb aboard, friend!', 'Forty years on this river, and I never forget a coat!'] },
  mei:    { name:'Mei',              role:'Tea House Owner',       img:'w_mei',    hi:['Ni hao, detective. Tea while we talk?', 'Sit, sit! The jasmine tea is fresh.'] },
  wei:    { name:'Grandpa Wei',      role:'Kite Maker',            img:'w_wei',    hi:['Ho ho! A young detective! Like a kite in a storm!', 'My dragon kite sees everything from up high.'] },
  jun:    { name:'Jun',              role:'Train Conductor',       img:'w_jun',    hi:['All aboard the clue express, detective!', 'Right on schedule! What do you need?'] },
  priya:  { name:'Priya',            role:'Fabric Shop Owner',     img:'w_priya',  hi:['Namaste! Feel this silk \u2014 so soft, na?', 'A detective in my shop? What fun!'] },
  arjun:  { name:'Arjun',            role:'Auto-Rickshaw Driver',  img:'w_arjun',  hi:['Namaste! Hop in, I know every shortcut!', 'Beep beep! Arjun at your service!'] },
  kavya:  { name:'Dr. Kavya',        role:'Astronomer & Guide',    img:'w_kavya',  hi:['Ah, a fellow seeker of answers!', 'The stars and the clues both point somewhere\u2026'] },
  eleni:  { name:'Eleni',            role:'Archaeologist',         img:'w_eleni',  hi:['Yassou! Careful \u2014 that rock is 2,500 years old!', 'A detective? We\u2019re both digging for the truth!'] },
  nikos:  { name:'Captain Nikos',    role:'Ferry Captain',         img:'w_nikos',  hi:['HA! Welcome aboard, little detective!', 'The sea tells me everything, my friend!'] },
  sophia: { name:'Yiayia Sophia',    role:'Bakery Owner',          img:'w_sophia', hi:['Eat first, then detective work, agapi mou!', 'So skinny! Here, take a pastry.'] },
  hassan: { name:'Professor Hassan', role:'Museum Curator',        img:'w_hassan', hi:['Marhaba. History is full of mysteries, no?', 'Ah, a detective. Please, mind the artifacts.'] },
  layla:  { name:'Layla',            role:'Sweets Seller',         img:'w_layla',  hi:['Marhaba! Try a date \u2014 the sweetest in town!', 'Ooh, a detective! I LOVE mysteries!'] },
  tariq:  { name:'Tariq',            role:'Desert Guide',          img:'w_tariq',  hi:['Marhaba, detective. My camel Noor says hello.', 'The sand remembers every footstep, friend.'] },
  grace:  { name:'Ms. Grace Kim',    role:'Librarian',             img:'w_grace',  hi:['Shhh\u2026 detectives may whisper. What do you need?', 'Ah, a reader of clues. My favorite kind of patron.'] },
  tony:   { name:'Tony',             role:'Hot Dog Vendor',        img:'w_tony',   hi:['Ayyy, detective! Want mustard with that clue?', 'Best dogs in town, and I see EVERYBODY.'] },
  jasmine:{ name:'Ranger Jasmine',   role:'Park Ranger',           img:'w_jasmine',hi:['Hi there! Ranger Jasmine, National Park Service!', 'Welcome! Stay on the trail \u2014 especially a thief\u2019s trail!'] },
};

/* ---------------- CITIES ---------------- */
const CITIES = [
 /* ===== EGYPT ===== */
 { id:'cairo', name:'Cairo', country:'Egypt', region:'egypt', lat:30.04, lon:31.24, img:'city_cairo',
   desc:'Cairo, the capital of Egypt, sprawls along the River Nile. Just outside the city rise the Great Pyramids of Giza and the mysterious Sphinx, built more than 4,500 years ago.',
   info:['Language: Arabic','Money: Egyptian pound','Famous for: Pyramids of Giza, the Sphinx, the Nile'],
   museum:'Egyptian Museum of Cairo',
   locs:[{n:'Egyptian Museum',w:'amira',i:'museum'},{n:'Khan el-Khalili Bazaar',w:'yusuf',i:'market'},{n:'Nile Riverboat Dock',w:'karim',i:'boat'}],
   clues:[
    ['Melbey asked me for directions to the ONLY one of the Seven Wonders of the Ancient World that is still standing.','Which wonder was Melbey looking for?',['Great Pyramid of Giza','Hanging Gardens of Babylon','Colossus of Rhodes','Lighthouse of Alexandria'],'The Great Pyramid of Giza was built around 2560 BCE for Pharaoh Khufu. It is the last ancient wonder still standing!'],
    ['Melbey wanted to take a selfie with a giant statue that has the body of a lion and the head of a human.','What is that famous statue?',['The Great Sphinx','The Terracotta Army','The Statue of Liberty','The Statue of Zeus'],'The Great Sphinx of Giza is about 73 meters (240 feet) long and guards the pyramids near Cairo.'],
    ['Melbey was reading about the longest river in Africa, which flows north right through a giant desert capital.','Which river was Melbey reading about?',['The Nile','The Yangtze','The Ganges','The Mississippi'],'The Nile flows north about 6,650 km (4,130 miles) and passes right through Cairo on its way to the Mediterranean.'],
    ['Melbey changed money into Egyptian pounds and asked about the biggest city in the Arab world.','Which city was Melbey asking about?',['Cairo','Mumbai','Athens','Shanghai'],'Cairo, Egypt\u2019s capital, is home to over 20 million people in its metro area.'],
    ['Melbey was practicing reading the picture-writing that ancient pharaohs\u2019 scribes carved on temple walls.','What is this ancient picture-writing called?',['Hieroglyphs','Cuneiform','Sanskrit','The Greek alphabet'],'Egyptian hieroglyphs used hundreds of picture signs. The Rosetta Stone helped scholars crack the code in 1822.'],
   ]},
 { id:'luxor', name:'Luxor', country:'Egypt', region:'egypt', lat:25.69, lon:32.64, img:'city_luxor',
   desc:'Luxor was once Thebes, the glittering capital of ancient Egypt. Its temples of Karnak and Luxor are giant forests of stone columns, and across the Nile lies the Valley of the Kings.',
   info:['Language: Arabic','Money: Egyptian pound','Famous for: Karnak Temple, Valley of the Kings, hot-air balloons'],
   museum:'Luxor Museum',
   locs:[{n:'Karnak Temple',w:'amira',i:'temple'},{n:'Luxor Souk',w:'yusuf',i:'market'},{n:'Felucca Harbor',w:'karim',i:'boat'}],
   clues:[
    ['Melbey asked how to find the valley where the tomb of the boy king Tutankhamun was discovered in 1922.','Where is King Tut\u2019s tomb?',['The Valley of the Kings','The Forbidden City','The Acropolis','The Grand Canyon'],'Howard Carter discovered Tutankhamun\u2019s tomb in the Valley of the Kings, across the Nile from Luxor, in 1922.'],
    ['Melbey wanted a sunrise balloon ride over the city that the ancient Egyptians called Thebes.','What is ancient Thebes called today?',['Luxor','Istanbul','Xi\u2019an','Delhi'],'Ancient Thebes is modern Luxor. It\u2019s sometimes called "the world\u2019s greatest open-air museum."'],
    ['Melbey was sketching a giant temple with an avenue of ram-headed sphinxes and 134 enormous columns.','Which temple was Melbey sketching?',['Karnak Temple','The Parthenon','Hagia Sophia','The Lincoln Memorial'],'Karnak\u2019s Great Hypostyle Hall has 134 massive columns. Some are 21 meters (69 feet) tall!'],
    ['Melbey bought a scroll and asked how ancient Egyptians made paper from a reed that grows by the river.','What plant did the ancient Egyptians make paper from?',['Papyrus','Bamboo','Cotton','Olive branches'],'Papyrus reeds grow along the Nile. Our word "paper" comes from "papyrus"!'],
    ['Melbey was asking about mummies and the jackal-headed god who protected tombs.','Which ancient god has the head of a jackal?',['Anubis','Zeus','Ganesha','Athena'],'Anubis was the Egyptian god of mummification who guided souls in the afterlife.'],
   ]},
 { id:'alexandria', name:'Alexandria', country:'Egypt', region:'egypt', lat:31.20, lon:29.92, img:'city_alexandria',
   desc:'Alexandria, the "Pearl of the Mediterranean," was founded by Alexander the Great. Its ancient Lighthouse and Great Library were famous across the ancient world.',
   info:['Language: Arabic','Money: Egyptian pound','Famous for: Ancient Lighthouse (Pharos), Bibliotheca Alexandrina'],
   museum:'Alexandria National Museum',
   locs:[{n:'Bibliotheca Alexandrina',w:'amira',i:'library'},{n:'Seaside Fish Market',w:'yusuf',i:'market'},{n:'Qaitbay Harbor',w:'karim',i:'boat'}],
   clues:[
    ['Melbey asked about a city founded in 331 BCE by a young Macedonian conqueror who named it after himself.','Who founded the city Melbey was asking about?',['Alexander the Great','Julius Caesar','Genghis Khan','George Washington'],'Alexander the Great founded Alexandria on Egypt\u2019s Mediterranean coast. It became a center of learning for centuries.'],
    ['Melbey wanted to see where a 100-meter-tall lighthouse \u2014 one of the Seven Wonders \u2014 once stood.','Which city had the famous ancient Lighthouse (Pharos)?',['Alexandria','Athens','Shanghai','Mumbai'],'The Pharos Lighthouse guided ships for over 1,000 years. The Citadel of Qaitbay now stands on its site.'],
    ['Melbey was curious about the greatest library of the ancient world, which held thousands of scrolls.','Where was that famous ancient library?',['Alexandria','Washington, D.C.','Beijing','Delhi'],'The ancient Library of Alexandria was legendary. A modern library, the Bibliotheca Alexandrina, opened in 2002.'],
    ['Melbey asked to see the capital city of Cleopatra, the last pharaoh of Egypt.','Which city was Cleopatra\u2019s capital?',['Alexandria','Athens','Petra','Xi\u2019an'],'Cleopatra VII ruled Egypt from Alexandria until 30 BCE.'],
    ['Melbey asked about an ancient librarian who measured the size of the Earth using shadows and geometry.','Who measured Earth\u2019s size over 2,000 years ago?',['Eratosthenes','Isaac Newton','Galileo','Thomas Edison'],'Eratosthenes, head of the Library of Alexandria, estimated Earth\u2019s circumference amazingly close to the real number!'],
   ]},

 /* ===== CHINA ===== */
 { id:'beijing', name:'Beijing', country:'China', region:'china', lat:39.90, lon:116.40, img:'city_beijing', img2:'city_greatwall',
   desc:'Beijing is the capital of China. At its heart lies the Forbidden City, home of emperors for nearly 500 years, and just north of the city the Great Wall snakes across the mountains.',
   info:['Language: Mandarin Chinese','Money: Yuan (renminbi)','Famous for: Forbidden City, Great Wall, Peking duck'],
   museum:'Palace Museum',
   locs:[{n:'Great Wall at Mutianyu',w:'wei',i:'wall',bg:'city_greatwall'},{n:'Hutong Tea House',w:'mei',i:'tea'},{n:'Beijing South Station',w:'jun',i:'train'}],
   clues:[
    ['Melbey wanted to sneak into a palace with about 9,000 rooms where emperors lived for nearly 500 years.','What is that palace called?',['The Forbidden City','The Taj Mahal','The White House','The Parthenon'],'The Forbidden City in Beijing was home to 24 emperors of the Ming and Qing dynasties.'],
    ['Melbey asked about hiking the longest wall on Earth, built to protect an empire from northern invaders.','Which wall was Melbey talking about?',['The Great Wall','Hadrian\u2019s Wall','The Walls of Troy','The Berlin Wall'],'Counting all its branches, the Great Wall stretches over 21,000 km (13,000 miles)!'],
    ['Melbey changed money into yuan and asked for a map of China\u2019s capital city.','What is the capital of China?',['Beijing','Shanghai','Hong Kong','Tokyo'],'Beijing has been China\u2019s capital for most of the last 800 years and hosted both the Summer (2008) and Winter (2022) Olympics.'],
    ['Melbey wanted to try a famous crispy roast duck dish named after this capital city\u2019s old English name.','What is that famous dish?',['Peking duck','Pad Thai','Fish and chips','Gyros'],'"Peking" is an older English spelling of Beijing. Peking duck has been served since imperial times!'],
    ['Melbey asked where to see giant pandas munching bamboo.','Which country is the only home of wild giant pandas?',['China','India','Egypt','Greece'],'Wild giant pandas live only in the mountains of central China. They eat up to 14 kg (30 lbs) of bamboo a day!'],
   ]},
 { id:'xian', name:'Xi\u2019an', country:'China', region:'china', lat:34.34, lon:108.94, img:'city_xian',
   desc:'Xi\u2019an was China\u2019s capital for 13 dynasties and the eastern start of the Silk Road. Nearby, thousands of life-size clay soldiers guard the tomb of China\u2019s first emperor.',
   info:['Language: Mandarin Chinese','Money: Yuan (renminbi)','Famous for: Terracotta Army, ancient city wall, Silk Road'],
   museum:'Shaanxi History Museum',
   locs:[{n:'Terracotta Army Museum',w:'wei',i:'museum'},{n:'Drum Tower Tea House',w:'mei',i:'tea'},{n:'Xi\u2019an North Station',w:'jun',i:'train'}],
   clues:[
    ['Melbey wanted to see an army of over 8,000 life-size clay soldiers buried with China\u2019s first emperor.','What is this famous army called?',['The Terracotta Army','The Tin Soldiers','The Spartans','The Minutemen'],'Farmers digging a well near Xi\u2019an discovered the Terracotta Army in 1974. Every soldier has a different face!'],
    ['Melbey asked about the city at the eastern start of the ancient trade route that carried silk all the way to Europe.','What was that famous trade route called?',['The Silk Road','Route 66','The Appian Way','The Oregon Trail'],'Xi\u2019an (once called Chang\u2019an) was the eastern starting point of the Silk Road.'],
    ['Melbey was reading about Qin Shi Huang, who united China in 221 BCE.','What title did Qin Shi Huang give himself?',['First Emperor of China','Pharaoh of Egypt','King of Athens','Sultan of Istanbul'],'Qin Shi Huang standardized coins, writing, and measurements and began linking walls into the Great Wall.'],
    ['Melbey wanted to ride a bike on top of an ancient city wall almost 14 km around.','In which country is this ancient walled city?',['China','Greece','U.S.A.','Egypt'],'Xi\u2019an\u2019s Ming dynasty city wall is about 13.7 km long and wide enough to bike on top!'],
    ['Melbey asked which city was China\u2019s capital during the famous Tang dynasty.','Which city was it?',['Xi\u2019an','Dubai','Olympia','San Francisco'],'Under the Tang dynasty (618\u2013907), Xi\u2019an was one of the largest cities on Earth.'],
   ]},
 { id:'shanghai', name:'Shanghai', country:'China', region:'china', lat:31.23, lon:121.47, img:'city_shanghai',
   desc:'Shanghai is China\u2019s biggest city, where the mighty Yangtze River meets the sea. Its glowing skyline, led by the Oriental Pearl Tower, lights up the night along the Huangpu River.',
   info:['Language: Mandarin Chinese (and Shanghainese)','Money: Yuan (renminbi)','Famous for: The Bund, Oriental Pearl Tower, maglev train'],
   museum:'Shanghai Museum',
   locs:[{n:'Yu Garden',w:'wei',i:'garden'},{n:'Bund Tea Terrace',w:'mei',i:'tea'},{n:'Maglev Terminal',w:'jun',i:'train'}],
   clues:[
    ['Melbey wanted to go up a pink TV tower with giant shiny spheres beside the Huangpu River.','What is that tower called?',['Oriental Pearl Tower','Eiffel Tower','Space Needle','Burj Khalifa'],'Shanghai\u2019s Oriental Pearl Tower is 468 meters tall and has 11 spheres.'],
    ['Melbey asked about the biggest city in China, at the mouth of Asia\u2019s longest river.','Which city was Melbey asking about?',['Shanghai','Cairo','Mumbai','New York City'],'Shanghai has about 25 million people and one of the busiest container ports in the world.'],
    ['Melbey wanted to stroll along a famous riverfront called "the Bund" and gaze at the skyline.','Which city is the Bund in?',['Shanghai','Athens','Dubai','Washington, D.C.'],'The Bund\u2019s historic buildings face the futuristic skyscrapers of Pudong across the river.'],
    ['Melbey asked about the longest river in Asia, which reaches the sea near this city.','Which river is it?',['The Yangtze','The Nile','The Ganges','The Amazon'],'The Yangtze River is about 6,300 km long \u2014 the third-longest river in the world.'],
    ['Melbey said the next stop has a magnet-powered train that floats above the track at 431 km/h (268 mph)!','Which country runs this super-fast maglev train?',['China','U.S.A.','Greece','Egypt'],'The Shanghai Maglev zooms 30 km to the airport in about 8 minutes!'],
   ]},

 /* ===== INDIA ===== */
 { id:'delhi', name:'Delhi', country:'India', region:'india', lat:28.61, lon:77.21, img:'city_delhi',
   desc:'Delhi is home to New Delhi, India\u2019s capital. Mighty forts, busy bazaars, and buzzing auto-rickshaws fill a city that has been an important capital for centuries.',
   info:['Languages: Hindi, English (and many more!)','Money: Indian rupee','Famous for: Red Fort, Qutub Minar, India Gate'],
   museum:'National Museum, New Delhi',
   locs:[{n:'Jantar Mantar Observatory',w:'kavya',i:'observatory'},{n:'Chandni Chowk Market',w:'priya',i:'market'},{n:'Auto-Rickshaw Stand',w:'arjun',i:'rickshaw'}],
   clues:[
    ['Melbey asked for a tour of a huge red sandstone fort where India\u2019s Prime Minister gives a speech every Independence Day.','Which fort was Melbey asking about?',['The Red Fort','Fort Knox','The Alamo','The Citadel of Qaitbay'],'Every August 15, India\u2019s Prime Minister raises the flag at Delhi\u2019s Red Fort.'],
    ['Melbey wanted to see a tall brick victory tower called the Qutub Minar.','In which city is the Qutub Minar?',['Delhi','Beijing','Athens','Petra'],'The Qutub Minar is about 73 meters tall. Construction began in 1199!'],
    ['Melbey asked about the capital of the world\u2019s largest democracy.','What is the capital of India?',['New Delhi','Mumbai','Kolkata','Kathmandu'],'New Delhi is India\u2019s capital. India has more voters than any other country on Earth.'],
    ['Melbey was reading about Mahatma Gandhi, who led a peaceful movement for his country\u2019s independence.','In what year did India gain independence?',['1947','1776','1066','1999'],'India became independent from British rule on August 15, 1947.'],
    ['Melbey was practicing saying "Namaste" and asked about the most widely spoken language in northern India.','Which language was it?',['Hindi','Mandarin','Greek','Arabic'],'Hindi is one of India\u2019s official languages. India has 22 officially recognized languages!'],
   ]},
 { id:'agra', name:'Agra', country:'India', region:'india', lat:27.18, lon:78.01, img:'city_agra',
   desc:'Agra sits on the Yamuna River and was a capital of the Mughal Empire. It is home to the Taj Mahal, a dazzling white marble tomb that many call the most beautiful building in the world.',
   info:['Languages: Hindi, English','Money: Indian rupee','Famous for: Taj Mahal, Agra Fort, petha sweets'],
   museum:'Taj Museum',
   locs:[{n:'Taj Mahal Gardens',w:'kavya',i:'temple'},{n:'Kinari Bazaar',w:'priya',i:'market'},{n:'Yamuna Riverside Road',w:'arjun',i:'rickshaw'}],
   clues:[
    ['Melbey asked where to find a white marble tomb that an emperor built for his beloved wife.','Which famous monument was Melbey asking about?',['The Taj Mahal','The Parthenon','The Forbidden City','The Lincoln Memorial'],'Emperor Shah Jahan built the Taj Mahal in memory of his wife Mumtaz Mahal. It took about 20,000 workers!'],
    ['Melbey asked which Mughal emperor built the Taj Mahal.','Who built the Taj Mahal?',['Shah Jahan','Ramses II','Alexander the Great','Qin Shi Huang'],'Shah Jahan began the Taj Mahal in 1632. It took about 22 years to finish.'],
    ['Melbey wanted to see a monument that looks pink at dawn, white at noon, and golden under the moon.','Which monument changes color with the light?',['The Taj Mahal','The Statue of Liberty','The Sphinx','The Burj Khalifa'],'The Taj Mahal\u2019s white marble glows different colors through the day.'],
    ['Melbey asked for a ride along the Yamuna River to the mighty Agra Fort.','In which country is the Agra Fort?',['India','China','Greece','Egypt'],'Agra Fort is a UNESCO World Heritage Site made of red sandstone, just 2.5 km from the Taj Mahal.'],
    ['Melbey wanted to taste petha, a sweet candy made from pumpkin, famous in the city of the Taj.','Which city is famous for the Taj Mahal and petha?',['Agra','Alexandria','Athens','Shanghai'],'Agra\u2019s petha is a translucent sweet made from ash gourd (a kind of pumpkin).'],
   ]},
 { id:'mumbai', name:'Mumbai', country:'India', region:'india', lat:19.08, lon:72.88, img:'city_mumbai',
   desc:'Mumbai is India\u2019s biggest city, a bustling port on the Arabian Sea. It\u2019s the home of Bollywood movies and the grand Gateway of India arch.',
   info:['Languages: Marathi, Hindi, English','Money: Indian rupee','Famous for: Gateway of India, Bollywood, Marine Drive'],
   museum:'Chhatrapati Shivaji Maharaj Vastu Sangrahalaya',
   locs:[{n:'Chhatrapati Shivaji Museum',w:'kavya',i:'museum'},{n:'Colaba Causeway Shops',w:'priya',i:'market'},{n:'Marine Drive Taxi Rank',w:'arjun',i:'rickshaw'}],
   clues:[
    ['Melbey wanted to see a big stone arch built on the waterfront in 1924 to welcome visitors arriving by sea.','What is this famous arch called?',['The Gateway of India','The Arc de Triomphe','The Gateway Arch','The Brandenburg Gate'],'The Gateway of India in Mumbai faces the Arabian Sea.'],
    ['Melbey asked about the home of "Bollywood," one of the busiest movie industries in the world.','Which city is the home of Bollywood?',['Mumbai','Los Angeles','Cairo','Beijing'],'"Bollywood" combines "Bombay" (Mumbai\u2019s old name) and "Hollywood." It makes hundreds of movies a year!'],
    ['Melbey was watching the dabbawalas, who deliver about 200,000 home-cooked lunches every day by bike and train.','In which city do the dabbawalas work?',['Mumbai','Dubai','Athens','Washington, D.C.'],'Mumbai\u2019s dabbawalas use a clever color-code system and almost never make a mistake.'],
    ['Melbey asked about the sea along India\u2019s west coast.','Which sea is it?',['The Arabian Sea','The Caribbean Sea','The Yellow Sea','The Baltic Sea'],'Mumbai sits on the Arabian Sea, part of the Indian Ocean.'],
    ['Melbey wanted tickets to watch India\u2019s favorite bat-and-ball sport at Wankhede Stadium.','What is the most popular sport in India?',['Cricket','Baseball','Ice hockey','Sumo wrestling'],'Cricket is wildly popular in India. A cricket match can last up to five days!'],
   ]},

 /* ===== GREECE ===== */
 { id:'athens', name:'Athens', country:'Greece', region:'greece', lat:37.98, lon:23.73, img:'city_athens',
   desc:'Athens, the capital of Greece, is one of the oldest cities in the world. High on the Acropolis stands the Parthenon, a marble temple built for the goddess Athena about 2,500 years ago.',
   info:['Language: Greek','Money: Euro','Famous for: Acropolis, Parthenon, birthplace of democracy'],
   museum:'Acropolis Museum',
   locs:[{n:'Acropolis Museum',w:'eleni',i:'museum'},{n:'Plaka Bakery',w:'sophia',i:'bakery'},{n:'Port of Piraeus',w:'nikos',i:'boat'}],
   clues:[
    ['Melbey asked about a marble temple on a rocky hill built for the goddess Athena.','Which temple was Melbey asking about?',['The Parthenon','Karnak Temple','Hagia Sophia','The Lincoln Memorial'],'The Parthenon was finished in 438 BCE and sits on the Acropolis in Athens.'],
    ['Melbey wanted to learn about the city where democracy \u2014 "rule by the people" \u2014 began 2,500 years ago.','Where did democracy begin?',['Athens','Beijing','Cairo','Dubai'],'Around 508 BCE, citizens of Athens began voting on their own laws.'],
    ['Melbey asked which city hosted the very first modern Olympic Games in 1896.','Which city was it?',['Athens','Paris','Los Angeles','Beijing'],'The 1896 Olympics were held in Athens\u2019 marble Panathenaic Stadium.'],
    ['Melbey was reading about Socrates and Plato, famous thinkers from long ago.','Who were Socrates and Plato?',['Greek philosophers','Egyptian pharaohs','Chinese emperors','American presidents'],'Socrates, Plato, and Aristotle lived in ancient Greece. Their ideas still shape the way we think today.'],
    ['Melbey changed money into euros and asked about a capital city named after the goddess of wisdom.','Which goddess is the city named after?',['Athena','Isis','Hera','Aphrodite'],'Legend says Athena won the city by giving its people the very first olive tree.'],
   ]},
 { id:'olympia', name:'Olympia', country:'Greece', region:'greece', lat:37.64, lon:21.63, img:'city_olympia',
   desc:'Olympia, in a green valley of southern Greece, is where the ancient Olympic Games began in 776 BCE. The Olympic flame is still lit here before every modern Games.',
   info:['Language: Greek','Money: Euro','Famous for: Ancient Olympic stadium, Temple of Zeus, Olympic flame'],
   museum:'Archaeological Museum of Olympia',
   locs:[{n:'Ancient Stadium',w:'eleni',i:'temple'},{n:'Village Bakery',w:'sophia',i:'bakery'},{n:'Katakolo Harbor',w:'nikos',i:'boat'}],
   clues:[
    ['Melbey wanted to sprint through the ancient stadium where the Olympic Games began in 776 BCE.','Where did the ancient Olympic Games begin?',['Olympia','Rome','Alexandria','Xi\u2019an'],'The first recorded Olympic event was a footrace of about 192 meters at Olympia.'],
    ['Melbey asked where the Olympic flame is lit using a curved mirror and the sun\u2019s rays.','Where is the Olympic flame lit?',['Olympia, Greece','Los Angeles, U.S.A.','Beijing, China','Cairo, Egypt'],'The flame is lit at Olympia\u2019s Temple of Hera, then carried by torch relay to the host city.'],
    ['Melbey wanted to see where a giant gold-and-ivory statue \u2014 one of the Seven Wonders \u2014 once sat.','Which Wonder of the Ancient World stood at Olympia?',['The Statue of Zeus','The Great Pyramid','The Hanging Gardens','The Lighthouse of Alexandria'],'The Statue of Zeus at Olympia was about 12 meters (40 feet) tall!'],
    ['Melbey asked what prize ancient Olympic champions won.','What did ancient Olympic winners receive?',['A crown of olive leaves','A gold medal','A silver trophy cup','A new chariot'],'Winners got an olive wreath called a kotinos \u2014 and became heroes back home.'],
    ['Melbey asked about the king of the Greek gods, who ruled from Mount Olympus.','Who was the king of the Greek gods?',['Zeus','Ra','Odin','Vishnu'],'Zeus was king of the Olympian gods, and the Olympic Games were held in his honor.'],
   ]},
 { id:'santorini', name:'Santorini', country:'Greece', region:'greece', lat:36.39, lon:25.46, img:'city_santorini',
   desc:'Santorini is a Greek island in the Aegean Sea, shaped by an ancient volcano. White houses and blue-domed churches cling to its cliffs above a giant flooded crater.',
   info:['Language: Greek','Money: Euro','Famous for: Blue domes, volcanic caldera, sunsets of Oia'],
   museum:'Museum of Prehistoric Thera',
   locs:[{n:'Akrotiri Ruins',w:'eleni',i:'temple'},{n:'Oia Bakery',w:'sophia',i:'bakery'},{n:'Old Port of Fira',w:'nikos',i:'boat'}],
   clues:[
    ['Melbey wanted to see white houses and blue-domed churches on a cliff above the Aegean Sea.','Which island was Melbey describing?',['Santorini','Hawaii','Manhattan','Madagascar'],'Santorini\u2019s white-and-blue villages are some of the most photographed places in the world.'],
    ['Melbey asked about a huge eruption around 1600 BCE that left a giant flooded crater called a caldera.','What formed Santorini\u2019s caldera?',['A volcano','A glacier','A meteorite','A river'],'Santorini\u2019s volcanic eruption was one of the biggest in human history.'],
    ['Melbey was reading the legend of the lost city of Atlantis, which some people think was inspired by this island.','Which island is linked to the legend of Atlantis?',['Santorini','Long Island','Hainan','Bahrain'],'The Greek writer Plato told the story of Atlantis. Some think Santorini\u2019s eruption inspired it.'],
    ['Melbey asked about riding a donkey up nearly 600 steps from the old port to the clifftop town of Fira.','On which Greek island is Fira?',['Santorini','Sicily','Cuba','Sri Lanka'],'Fira is Santorini\u2019s main town, perched 260 meters above the sea.'],
    ['Melbey wanted to watch the famous sunset in the village of Oia.','Which country is Santorini part of?',['Greece','Italy','Egypt','India'],'Greece has around 6,000 islands, but only about 227 have people living on them.'],
   ]},

 /* ===== MIDDLE EAST ===== */
 { id:'petra', name:'Petra', country:'Jordan', region:'mideast', lat:30.33, lon:35.44, img:'city_petra',
   desc:'Petra is an ancient city in Jordan, carved straight into rose-red sandstone cliffs by the Nabataean people about 2,000 years ago. Visitors enter through a narrow canyon called the Siq.',
   info:['Language: Arabic','Money: Jordanian dinar','Famous for: The Treasury (Al-Khazneh), the Siq, the Monastery'],
   museum:'Petra Museum',
   locs:[{n:'Petra Museum',w:'hassan',i:'museum'},{n:'Wadi Musa Sweet Shop',w:'layla',i:'market'},{n:'Siq Camel Stand',w:'tariq',i:'camel'}],
   clues:[
    ['Melbey wanted to see the "rose-red city" carved right into sandstone cliffs.','Which ancient city was Melbey describing?',['Petra','Pompeii','Machu Picchu','Angkor Wat'],'Petra is called the "Rose City" because of the color of its stone. It\u2019s one of the New Seven Wonders of the World.'],
    ['Melbey asked about a narrow canyon called the Siq that leads to a carved building called the Treasury.','In which country is Petra?',['Jordan','Egypt','Greece','India'],'The Siq is about 1.2 km long and in places only 3 meters wide!'],
    ['Melbey was reading about the Nabataeans, ancient traders who carved a city into rock.','Which city did the Nabataeans build?',['Petra','Athens','Xi\u2019an','Washington, D.C.'],'The Nabataeans built clever channels and cisterns to collect rare desert rainwater.'],
    ['Melbey wanted to float in the super-salty sea a short drive from this ancient city.','What is special about the Dead Sea?',['It\u2019s so salty that you float','It\u2019s frozen all year','It\u2019s the deepest ocean','It\u2019s fresh drinking water'],'The Dead Sea\u2019s shore is the lowest place on land on Earth, about 430 meters below sea level.'],
    ['Melbey practiced saying "marhaba" (hello) in Arabic and asked about a kingdom whose capital is Amman.','Which country has Amman as its capital?',['Jordan','Egypt','India','China'],'Jordan is a small kingdom in the Middle East, home to Petra and Wadi Rum desert.'],
   ]},
 { id:'dubai', name:'Dubai', country:'United Arab Emirates', region:'mideast', lat:25.20, lon:55.27, img:'city_dubai',
   desc:'Dubai, in the United Arab Emirates, grew from a small pearl-diving town into a dazzling desert city. The Burj Khalifa, the tallest building on Earth, towers above it.',
   info:['Language: Arabic (English widely spoken)','Money: UAE dirham','Famous for: Burj Khalifa, Palm Jumeirah, gold souk'],
   museum:'Dubai Museum',
   locs:[{n:'Al Fahidi Fort Museum',w:'hassan',i:'museum'},{n:'Gold Souk',w:'layla',i:'market'},{n:'Desert Safari Camp',w:'tariq',i:'camel'}],
   clues:[
    ['Melbey wanted to ride the elevator to the top of the tallest building in the world.','What is the tallest building in the world?',['Burj Khalifa','Empire State Building','Shanghai Tower','Oriental Pearl Tower'],'The Burj Khalifa in Dubai is 828 meters (2,717 feet) tall!'],
    ['Melbey asked about man-made islands shaped like a giant palm tree, built from sand in the sea.','Which city built the Palm Jumeirah?',['Dubai','Mumbai','Athens','San Francisco'],'The Palm Jumeirah is so big you can see it from space!'],
    ['Melbey asked which country Dubai belongs to \u2014 seven emirates that joined together in 1971.','Which country is Dubai in?',['United Arab Emirates','Saudi Arabia','Egypt','Jordan'],'The UAE is made of seven emirates. Abu Dhabi is the capital; Dubai is the biggest city.'],
    ['Melbey wanted to go dune-bashing in the desert in the morning and skiing on indoor snow in the afternoon!','Which desert city has an indoor ski slope in a shopping mall?',['Dubai','Delhi','Athens','Beijing'],'Ski Dubai keeps real snow at about \u22122\u00b0C even when it\u2019s 45\u00b0C outside!'],
    ['Melbey was admiring the wooden dhow boats once used by divers who searched the Gulf for treasures in oysters.','What did divers in the Persian Gulf search for?',['Pearls','Gold coins','Silk','Tea leaves'],'Before oil was discovered, pearl diving was the main job in Dubai.'],
   ]},
 { id:'istanbul', name:'Istanbul', country:'Turkey', region:'mideast', lat:41.01, lon:28.98, img:'city_istanbul',
   desc:'Istanbul, Turkey\u2019s largest city, sits on two continents \u2014 Europe and Asia \u2014 divided by the Bosphorus strait. It is a crossroads between Europe and the Middle East, crowned by the great dome of Hagia Sophia.',
   info:['Language: Turkish','Money: Turkish lira','Famous for: Hagia Sophia, Grand Bazaar, the Bosphorus'],
   museum:'Topkap\u0131 Palace Museum',
   locs:[{n:'Hagia Sophia',w:'hassan',i:'temple'},{n:'Grand Bazaar',w:'layla',i:'market'},{n:'Bosphorus Ferry Pier',w:'tariq',i:'boat'}],
   clues:[
    ['Melbey wanted to visit the only giant city that sits on two continents, Europe and Asia.','Which city is it?',['Istanbul','Cairo','Athens','Mumbai'],'Istanbul is split by the Bosphorus strait. You can take a ferry from Europe to Asia in 20 minutes!'],
    ['Melbey asked about a building with a gigantic dome built in the year 537.','What is this famous building?',['Hagia Sophia','The Parthenon','The Taj Mahal','The U.S. Capitol'],'Hagia Sophia\u2019s dome was an engineering wonder for nearly 1,000 years.'],
    ['Melbey went shopping in one of the world\u2019s oldest covered markets, with over 4,000 shops.','What is this market called?',['The Grand Bazaar','Times Square','The Silk Market','Pike Place Market'],'Istanbul\u2019s Grand Bazaar opened in 1461 and has about 60 covered streets!'],
    ['Melbey asked about the narrow strait that splits this city, linking the Black Sea to the Sea of Marmara.','What is this strait called?',['The Bosphorus','The Strait of Gibraltar','The Panama Canal','The English Channel'],'Ships have sailed the Bosphorus for thousands of years. Two continents face each other across it.'],
    ['Melbey was reading that this city was once called Byzantium and later Constantinople.','What is the city called today?',['Istanbul','Alexandria','Xi\u2019an','Athens'],'Constantinople was the capital of the Byzantine and then the Ottoman Empire.'],
   ]},

 /* ===== U.S.A. ===== */
 { id:'newyork', name:'New York City', country:'U.S.A.', region:'usa', lat:40.71, lon:-74.00, img:'city_newyork',
   desc:'New York City is the biggest city in the United States. The Statue of Liberty greets ships in the harbor, and the skyscrapers of Manhattan reach for the clouds.',
   info:['Language: English (and over 200 others!)','Money: U.S. dollar','Famous for: Statue of Liberty, Empire State Building, Central Park'],
   museum:'Metropolitan Museum of Art',
   locs:[{n:'New York Public Library',w:'grace',i:'library'},{n:'Central Park Hot Dog Cart',w:'tony',i:'food'},{n:'Statue of Liberty Ferry',w:'jasmine',i:'boat'}],
   clues:[
    ['Melbey bought a ferry ticket to see a copper statue holding a torch \u2014 a gift from France in 1886.','Which statue was Melbey going to see?',['The Statue of Liberty','The Colossus of Rhodes','The Great Sphinx','The Statue of Zeus'],'The Statue of Liberty is 93 meters (305 feet) tall from the ground to the torch.'],
    ['Melbey wanted to walk through Central Park and then see the bright lights of Times Square.','Which city was Melbey heading to?',['New York City','Shanghai','Dubai','Athens'],'Central Park is bigger than the entire country of Monaco!'],
    ['Melbey asked about a famous 102-story skyscraper finished in 1931, the Empire State Building.','In which U.S. city is it?',['New York City','Chicago','Los Angeles','Houston'],'The Empire State Building was the tallest building in the world for nearly 40 years.'],
    ['Melbey was reading about Ellis Island, where about 12 million immigrants first arrived in America.','In which harbor is Ellis Island?',['New York Harbor','Sydney Harbour','Hong Kong Harbour','Pearl Harbor'],'From 1892 to 1954, Ellis Island was the main gateway for immigrants to the U.S.'],
    ['Melbey asked about the city nicknamed "the Big Apple," the most populous city in the U.S.','Which city is "the Big Apple"?',['New York City','Washington, D.C.','San Francisco','Boston'],'Over 8 million people live in New York City, more than in most U.S. states!'],
   ]},
 { id:'washington', name:'Washington, D.C.', country:'U.S.A.', region:'usa', lat:38.90, lon:-77.04, img:'city_washington',
   desc:'Washington, D.C., is the capital of the United States. Along the National Mall stand the U.S. Capitol, the Washington Monument, and free museums of the Smithsonian.',
   info:['Language: English','Money: U.S. dollar','Famous for: White House, U.S. Capitol, cherry blossoms'],
   museum:'Smithsonian National Museum of Natural History',
   locs:[{n:'Library of Congress',w:'grace',i:'library'},{n:'National Mall Food Cart',w:'tony',i:'food'},{n:'Lincoln Memorial',w:'jasmine',i:'temple'}],
   clues:[
    ['Melbey wanted a tour of the white mansion at 1600 Pennsylvania Avenue.','What is this famous building?',['The White House','Buckingham Palace','The Forbidden City','The Red Fort'],'The White House has 132 rooms and has been home to every U.S. president since John Adams.'],
    ['Melbey asked about the tall marble obelisk honoring the first president of the United States.','What is this monument called?',['The Washington Monument','Cleopatra\u2019s Needle','The Qutub Minar','The Eiffel Tower'],'The Washington Monument is about 169 meters (555 feet) tall.'],
    ['Melbey wanted to see the cherry blossom trees that the city of Tokyo gave as a gift in 1912.','Where are these famous cherry trees?',['Washington, D.C.','Athens','Cairo','Delhi'],'Every spring, the National Cherry Blossom Festival celebrates the friendship gift from Japan.'],
    ['Melbey asked about the domed building where the U.S. Congress meets to make laws.','What is this building called?',['The U.S. Capitol','The Parthenon','Hagia Sophia','The Taj Mahal'],'The Capitol\u2019s dome is topped by the bronze Statue of Freedom.'],
    ['Melbey seemed VERY interested in the famous Hope Diamond at the Smithsonian museums in the nation\u2019s capital.','What is the capital of the United States?',['Washington, D.C.','New York City','Philadelphia','Los Angeles'],'The Smithsonian\u2019s museums are free to visit, and the Hope Diamond is one of its most famous treasures.'],
   ]},
 { id:'sanfrancisco', name:'San Francisco', country:'U.S.A.', region:'usa', lat:37.77, lon:-122.42, img:'city_sanfrancisco',
   desc:'San Francisco sits on hills beside a foggy bay in California. Cable cars clang up its steep streets, and the Golden Gate Bridge glows red-orange over the water.',
   info:['Language: English','Money: U.S. dollar','Famous for: Golden Gate Bridge, cable cars, Alcatraz'],
   museum:'California Academy of Sciences',
   locs:[{n:'Public Library Main Branch',w:'grace',i:'library'},{n:'Fisherman\u2019s Wharf Cart',w:'tony',i:'food'},{n:'Alcatraz Ferry Dock',w:'jasmine',i:'boat'}],
   clues:[
    ['Melbey wanted to see a famous orange-red suspension bridge that is often wrapped in fog.','Which bridge was Melbey describing?',['The Golden Gate Bridge','Tower Bridge','The Brooklyn Bridge','The Rialto Bridge'],'The Golden Gate Bridge\u2019s official color is called "International Orange."'],
    ['Melbey asked about riding the last hand-operated cable cars in the world up very steep hills.','Which city has these famous cable cars?',['San Francisco','Mumbai','Athens','Cairo'],'San Francisco\u2019s cable cars have been running since 1873.'],
    ['Melbey asked about a famous island prison in a foggy bay that closed in 1963.','What is this island prison called?',['Alcatraz','Ellis Island','Robben Island','Devil\u2019s Island'],'Alcatraz is now a national park site. Melbey probably didn\u2019t want to stay long!'],
    ['Melbey was reading about the Gold Rush of 1849, which turned a tiny town into a booming city.','Which state had the famous 1849 Gold Rush?',['California','Texas','Alaska','Florida'],'About 300,000 people rushed to California hoping to strike gold.'],
    ['Melbey asked about the oldest Chinatown in North America.','Which U.S. city has it?',['San Francisco','Boston','Miami','Denver'],'San Francisco\u2019s Chinatown was founded in 1848.'],
   ]},
];

/* ---------------- MELBEY'S COVER IDENTITIES & TRAITS ---------------- */
const TRAIT_CATS = [
  { id:'coat',   label:'Coat Color',     vals:['Crimson','Teal','Gold','Violet'] },
  { id:'hobby',  label:'Hobby',          vals:['Chess','Kite Flying','Skateboarding','Marathon Running'] },
  { id:'snack',  label:'Favorite Snack', vals:['Dumplings','Samosas','Baklava','Hot Dogs'] },
  { id:'ride',   label:'Getaway Ride',   vals:['Camel','Felucca Sailboat','Tuk-Tuk','Hot-Air Balloon'] },
  { id:'item',   label:'Signature Item', vals:['Silk Scarf','Brass Compass','Pocket Watch','Paper Fan'] },
];
const COAT_HEX = { Crimson:'#c8102e', Teal:'#1aa39a', Gold:'#e0a526', Violet:'#7b3fc6' };

// codes: [coat, hobby, snack, ride, item] — any two identities differ in at least 3 traits
const ALIASES = [
  { id:'velvet',  name:'The Velvet Comet',   code:[0,2,2,2,3], quip:'Arrives in a flash, leaves in a sparkle.' },
  { id:'dusk',    name:'Doctor Dusk',        code:[3,0,3,1,0], quip:'Only operates between sunset and dessert.' },
  { id:'crane',   name:'The Paper Crane',    code:[3,0,0,0,3], quip:'Folds into crowds and disappears.' },
  { id:'saffron', name:'Saffron Shadow',     code:[2,3,2,3,2], quip:'Smells faintly of spices and mischief.' },
  { id:'jade',    name:'The Jade Echo',      code:[1,0,0,2,1], quip:'You hear the footsteps after it\u2019s gone.' },
  { id:'quick',   name:'Captain Quicksand',  code:[2,1,1,0,2], quip:'The harder you chase, the deeper you sink.' },
  { id:'copper',  name:'The Copper Kite',    code:[1,3,3,3,0], quip:'Rides the wind, never the rules.' },
  { id:'fog',     name:'Professor Fog',      code:[1,3,1,1,1], quip:'Lectures on vanishing. Never stays for questions.' },
];

// trait clue questions: TRAIT_CLUES[cat][valueIndex] = [ [say, q, fact], ... ]  (answer = the value; options = the category's 4 values)
const TRAIT_CLUES = {
  coat: [
    [['Melbey\u2019s long coat was the same color as the red sandstone of Delhi\u2019s famous fort.','What color was Melbey\u2019s coat?','The Red Fort is made of red sandstone \u2014 that\u2019s where the name comes from!'],
     ['Melbey wore a coat the color of the lucky lanterns hung everywhere during Chinese New Year.','What color was Melbey\u2019s coat?','In China, red stands for luck and happiness, so red lanterns are everywhere at New Year.']],
    [['Melbey\u2019s coat was the exact blue-green of the copper Statue of Liberty.','What color was Melbey\u2019s coat?','The Statue of Liberty is copper. It turned blue-green over about 30 years as the copper reacted with air and water.'],
     ['Melbey wore a coat the color of turquoise, the blue-green gemstone ancient Egyptians loved.','What color was Melbey\u2019s coat?','Ancient Egyptians mined turquoise in the Sinai Peninsula over 5,000 years ago.']],
    [['Melbey\u2019s coat shimmered like the famous burial mask of King Tutankhamun.','What color was Melbey\u2019s coat?','King Tut\u2019s mask is made of over 10 kg of solid gold!'],
     ['Melbey\u2019s coat matched the yellow roof tiles of the Forbidden City \u2014 a color once only emperors could use.','What color was Melbey\u2019s coat?','Imperial yellow-gold was reserved for the emperor in old China.']],
    [['Melbey\u2019s coat was the royal color made from sea snails by the ancient Phoenicians \u2014 so rare only emperors could afford it.','What color was Melbey\u2019s coat?','"Tyrian purple" dye took thousands of sea snails to make just one gram!'],
     ['Melbey wore a coat the color you get when you mix red and blue \u2014 the color of royalty in ancient Rome and Byzantium.','What color was Melbey\u2019s coat?','Purple was so special that only Byzantine emperors\u2019 children were "born in the purple."']],
  ],
  hobby: [
    [['Melbey was playing a strategy board game that began in India about 1,500 years ago as "chaturanga."','What is Melbey\u2019s hobby?','Chaturanga traveled from India to Persia and Europe and became modern chess.'],
     ['Melbey was studying a game where a little pawn can become a queen if it reaches the other side.','What is Melbey\u2019s hobby?','In chess, pawn promotion can turn the weakest piece into the strongest!']],
    [['Melbey was flying a toy made of silk and bamboo, first invented in China over 2,000 years ago.','What is Melbey\u2019s hobby?','Early Chinese kites were used to send signals and measure distances.'],
     ['Melbey joined the crowds on rooftops during India\u2019s Makar Sankranti festival, when the sky fills with colorful paper shapes on strings.','What is Melbey\u2019s hobby?','During Makar Sankranti and Uttarayan, millions of kites fill the skies of India.']],
    [['Melbey was doing tricks on a wooden board with four wheels \u2014 a sport invented by California surfers in the 1950s.','What is Melbey\u2019s hobby?','Surfers invented "sidewalk surfing" for days when the ocean waves were flat.'],
     ['Melbey was practicing an extreme sport that became an Olympic event for the first time at Tokyo 2020.','What is Melbey\u2019s hobby?','Skateboarding debuted at the Tokyo 2020 Olympics (held in 2021).']],
    [['Melbey was training for a 42-km race named after a Greek messenger\u2019s run to Athens.','What is Melbey\u2019s hobby?','Legend says the messenger Pheidippides ran from Marathon to Athens to announce a victory.'],
     ['Melbey was out for a very, very long run \u2014 26.2 miles \u2014 and wasn\u2019t even tired.','What is Melbey\u2019s hobby?','A marathon is 26.2 miles (42.195 km). The race was part of the first modern Olympics in 1896.']],
  ],
  snack: [
    [['Melbey ordered a plate of jiaozi \u2014 little pockets of dough that Chinese families make together at New Year.','What is Melbey\u2019s favorite snack?','Jiaozi dumplings are shaped like ancient Chinese gold ingots, so they stand for good fortune.'],
     ['Melbey gobbled down a steamer basket of little filled dough pockets at a dim sum restaurant.','What is Melbey\u2019s favorite snack?','Dim sum means "touch the heart" in Cantonese.']],
    [['Melbey munched crispy fried triangle pastries filled with spiced potatoes and peas \u2014 a favorite street snack in India.','What is Melbey\u2019s favorite snack?','Samosas are thought to have traveled to India from Central Asia hundreds of years ago.'],
     ['Melbey bought a bag of golden triangles stuffed with potato and served with tamarind chutney.','What is Melbey\u2019s favorite snack?','Samosas are often enjoyed with a cup of hot masala chai.']],
    [['Melbey ate a sticky pastry made of paper-thin filo layers, chopped nuts, and honey syrup.','What is Melbey\u2019s favorite snack?','Baklava is loved in Greece, Turkey, and across the Middle East.'],
     ['Melbey bought a whole tray of a honey-and-pistachio pastry that was once served in Ottoman palaces.','What is Melbey\u2019s favorite snack?','The Ottoman sultans in Istanbul served baklava to soldiers during Ramadan.']],
    [['Melbey ordered a sausage in a bun with mustard \u2014 a classic at baseball games and Coney Island.','What is Melbey\u2019s favorite snack?','Americans eat about 7 billion hot dogs every summer!'],
     ['Melbey bought a "frank" with sauerkraut from a street cart in a big American city.','What is Melbey\u2019s favorite snack?','Hot dog carts have been a New York City tradition since the 1870s.']],
  ],
  ride: [
    [['Melbey rented the "ship of the desert" \u2014 an animal that can go a week or more without drinking water.','What is Melbey\u2019s getaway ride?','Camels store fat (not water!) in their humps.'],
     ['Melbey rode away on a tall animal with one hump, swaying across the sand dunes.','What is Melbey\u2019s getaway ride?','One-hump camels are called dromedaries; two-hump camels are Bactrian camels.']],
    [['Melbey sailed off in a wooden boat with one big triangle sail, the kind used on the Nile for thousands of years.','What is Melbey\u2019s getaway ride?','Feluccas use the wind to go south and the Nile\u2019s current to float north.'],
     ['Melbey hired a traditional Egyptian sailboat with a tall slanted sail to slip away down the river.','What is Melbey\u2019s getaway ride?','Ancient Egyptians were among the first people in the world to use sails.']],
    [['Melbey zipped off in a little three-wheeled motor taxi, called an auto-rickshaw in India.','What is Melbey\u2019s getaway ride?','Tuk-tuks got their nickname from the "tuk-tuk" sound of their small engines.'],
     ['Melbey squeezed into a noisy green-and-yellow three-wheeler and buzzed through traffic.','What is Melbey\u2019s getaway ride?','India has millions of auto-rickshaws, and many run on clean natural gas.']],
    [['Melbey floated away in a flying machine that rises because hot air is lighter than cool air.','What is Melbey\u2019s getaway ride?','The first people to fly in a hot-air balloon took off in Paris in 1783.'],
     ['Melbey drifted off in a big striped bag of air with a wicker basket underneath.','What is Melbey\u2019s getaway ride?','Hot-air balloons float over Luxor\u2019s temples every morning at sunrise.']],
  ],
  item: [
    [['Melbey wore a scarf made from the cocoons of tiny worms \u2014 a secret China kept for thousands of years.','What is Melbey\u2019s signature item?','China kept silk-making a secret for about 3,000 years. Silk gave the Silk Road its name!'],
     ['Melbey was wearing a smooth, shiny scarf of the fabric that traders carried along the Silk Road.','What is Melbey\u2019s signature item?','A single silkworm cocoon can be unwound into a thread over 900 meters long!']],
    [['Melbey checked a direction-finding gadget with a magnetic needle \u2014 an invention from ancient China.','What is Melbey\u2019s signature item?','The first compasses were spoons made of magnetic lodestone, used in China over 2,000 years ago.'],
     ['Melbey kept glancing at a shiny brass gadget whose needle always points north.','What is Melbey\u2019s signature item?','Sailors used compasses to cross oceans long before GPS existed.']],
    [['Melbey kept checking the time on a little clock that hangs on a chain.','What is Melbey\u2019s signature item?','Pocket watches became popular in the 1600s, long before wristwatches.'],
     ['Melbey flipped open a round golden case that ticks, then said, "I\u2019m late!" and ran off.','What is Melbey\u2019s signature item?','Railroad workers used pocket watches to keep trains on schedule.']],
    [['Melbey was cooling off with a folding paper fan painted with cherry blossoms.','What is Melbey\u2019s signature item?','Folding fans became popular in East Asia over 1,000 years ago.'],
     ['Melbey snapped open a pleated fan and hid behind it like a mystery movie villain.','What is Melbey\u2019s signature item?','In some countries, the way you held a fan could send secret messages!']],
  ],
};

/* ---------------- FLAVOR TEXT ---------------- */
const WRONG_CITY_LINES = [
  'Sorry, detective. Nobody like that has come through here.',
  'A thief in a long coat? Here? Hmm\u2026 no. Only tourists and pigeons.',
  'I see a hundred faces a day, but nobody matching that description.',
  'Nope! The most suspicious thing I\u2019ve seen today was a squirrel with a sandwich.',
  'Never heard of this Melbey. Are you sure you\u2019re in the right city?',
  'Quiet day here, detective. Maybe you took a wrong turn?',
  'Hmm, nobody asked me anything strange today. Well\u2026 except you!',
];
const FINAL_WARN_LINES = [
  'Be careful, detective! A figure in a long coat and a wide hat was sneaking around here!',
  'Shh! I think the thief is close. Someone was watching this street all morning!',
  'Watch your step! A shadowy stranger was asking about secret exits!',
];
const GAGS = [
  { t:'A cart of oranges comes rolling down the street toward you! You leap aside just in time!', ico:'\ud83c\udf4a' },
  { t:'A parrot on a balcony squawks: "GO HOME, DETECTIVE! GO HOME!" Very suspicious.', ico:'\ud83e\udd9c' },
  { t:'POOF! A smoke bomb bursts into a cloud of red and green glitter! Melbey was HERE!', ico:'\ud83d\udca8' },
  { t:'Someone greased the stairs with olive oil! You slip, slide\u2026 and land on your feet. Nice!', ico:'\ud83e\uded2' },
  { t:'A rubber chicken drops from the rooftop and bonks your hat. Melbey\u2019s sense of humor, no doubt.', ico:'\ud83d\udc14' },
  { t:'A note is pinned to the wall: "Too slow, detective! \u2014 B.M., M.D." The ink is still wet!', ico:'\ud83d\udcdc' },
];
const SIGHT_LINES = [
  'Wait \u2014 was that a long coat disappearing around the corner?',
  'A shadow in a wide-brimmed hat flickers across the rooftops\u2026',
  'You catch a red-and-green glint in the distance. The Garnet Emerald?!',
];
const MELBEY_ARREST_QUOTES = [
  '"Well played, detective. Even a genius needs a vacation." \u2014 Brysa Melbey, M.D.',
  '"Diagnosis: caught red- and green-handed." \u2014 Brysa Melbey, M.D.',
  '"Fine, fine. But you\u2019ll never see my face!" \u2014 Brysa Melbey, M.D.',
];
const MELBEY_ESCAPE_QUOTES = [
  '"Ta-ta, detective! Better luck next time!" \u2014 Brysa Melbey, M.D.',
  '"Doctor\u2019s orders: get more sleep, detective!" \u2014 Brysa Melbey, M.D.',
];
