/**
 * GAME_PACKS — Add, edit, or reorder your trivia packs here!
 * Every question and image across all packs is unique (zero duplicates).
 *
 * Each pack:
 *   id:          Unique key (letters/numbers/underscores/dashes, no spaces)
 *   title:       Shown in the Host game picker and Player waiting room
 *   audience:    Short tag ("Adults", "Kids 10+", "All Ages", etc.)
 *   badgeColor:  Tailwind classes for the audience pill
 *   emoji:       Icon shown on cards
 *   description: 1-line summary
 *   timeLimit:   Seconds for the countdown & speed bonus (default 20)
 *
 * Each round's `correct` is the index into its own `options` list. The app shuffles the options
 * on screen every round, so write them in whatever order reads best.
 */
const GAME_PACKS = {
  tollywood: {
    id: "tollywood",
    title: "Tollywood & Telugu Cinema",
    audience: "Adults",
    badgeColor: "bg-amber-100 text-amber-800",
    emoji: "🎬",
    description: "Iconic Telugu movies, songs, dialogues & visual clues from classics to pan-India blockbusters.",
    timeLimit: 20,
    rounds: [
      {
        category: "Oscars & Music",
        question: "Who composed the Oscar-winning song \"Naatu Naatu\" from RRR?",
        options: ["M. M. Keeravani", "Devi Sri Prasad", "S. Thaman", "Mani Sharma"],
        correct: 0,
        funFact: "M. M. Keeravani and lyricist Chandrabose won the 2023 Academy Award for Best Original Song!"
      },
      {
        category: "Epic Blockbuster",
        question: "In Baahubali, what is the name of the kingdom ruled by Amarendra Baahubali and Bhallaladeva?",
        options: ["Kuntala", "Mahishmati", "Kalakeya", "Magadha"],
        correct: 1,
        funFact: "Sivagami's iconic line: \"Idhi naa maata, naa maate saasanam!\" echoed across Mahishmati."
      },
      {
        category: "Movie Clue",
        image: "images/clue-eega.svg",
        question: "Decode the visual clue! Which S. S. Rajamouli blockbuster is this?",
        options: ["Magadheera", "Eega", "Chatrapathi", "Vikramarkudu"],
        correct: 1,
        funFact: "In Eega (2012), Nani reincarnates as a housefly to protect Bindu and stop Sudeep!"
      },
      {
        category: "Golden Classic",
        question: "In the 1957 classic Mayabazar, who played the legendary role of Ghatotkacha?",
        options: ["N. T. Rama Rao", "Akkineni Nageswara Rao", "S. V. Ranga Rao", "Gummadi"],
        correct: 2,
        funFact: "S. V. Ranga Rao's Ghatotkacha devouring the wedding feast in the song \"Vivaha Bhojanambu\" is one of Telugu cinema's most loved scenes!"
      },
      {
        category: "2000s Favorite",
        question: "In Trivikram's Athadu, what is the real name of Mahesh Babu's character before he assumes Pardhu's identity?",
        options: ["Nanda Gopal (Nandu)", "Pardhasaradhi (Pardhu)", "Seenu", "Pandu"],
        correct: 0,
        funFact: "Nandu and Malli's bond—plus Brahmi's comedy scenes—made Athadu an evergreen TV favorite!"
      },
      {
        category: "Iconic Dialogue",
        question: "Which movie gave us the famous dialogue: \"Okkasari commit ayithe naa maata nene vinanu\"?",
        options: ["Okkadu", "Dookudu", "Pokiri", "Businessman"],
        correct: 2,
        funFact: "Puri Jagannadh's Pokiri (2006) ran in theaters for well over a year and became an industry hit."
      },
      {
        category: "Movie Clue",
        image: "images/clue-pushpa.svg",
        question: "Decode the visual clue! Name this pan-India Telugu hit.",
        options: ["Rangasthalam", "Pushpa: The Rise", "Dasara", "Akhanda"],
        correct: 1,
        funFact: "Pushpa Raj smuggles Red Sanders (Erra Chandanam) — and \"Flower anukunnava? Fire-u!\""
      },
      {
        category: "Flashback Action",
        question: "In Magadheera, how many warriors does Kala Bhairava (Ram Charan) famously fight alone in the flashback battle?",
        options: ["50 warriors", "100 warriors", "500 warriors", "1,000 warriors"],
        correct: 1,
        funFact: "\"Okkokkadini kaadu Sher Khan, vanda mandini okesaari pampu!\""
      },
      {
        category: "Feel-Good Classic",
        question: "Who played the bubbly character Hasini in Bommarillu (2006)?",
        options: ["Trisha Krishnan", "Ileana D'Cruz", "Genelia D'Souza", "Samantha Ruth Prabhu"],
        correct: 2,
        funFact: "Genelia won widespread acclaim for Hasini — \"Ha ha Hasini\" is still a crowd favorite!"
      },
      {
        category: "Musical Masterpiece",
        question: "Who directed the landmark 1980 Telugu musical classic Sankarabharanam?",
        options: ["Jandhyala", "Bapu", "Dasari Narayana Rao", "K. Viswanath"],
        correct: 3,
        funFact: "K. Viswanath's masterpiece won the National Film Award and introduced classical music to generations."
      },
      {
        category: "Biopic Brilliance",
        question: "Who won the National Film Award for Best Actress for portraying Savitri in Mahanati (2018)?",
        options: ["Keerthy Suresh", "Samantha Ruth Prabhu", "Anushka Shetty", "Sai Pallavi"],
        correct: 0,
        funFact: "Keerthy Suresh transformed into Mahanati Savitri across multiple decades of Telugu cinema history."
      },
      {
        category: "Period Drama",
        question: "In Sukumar's Rangasthalam, what condition does Ram Charan's character Chitti Babu have?",
        options: ["Color blindness", "Partial deafness", "Cannot speak", "Night blindness"],
        correct: 1,
        funFact: "Chitti Babu proudly calls himself \"Sound Engineer\" despite his hearing impairment!"
      },
      {
        category: "Comedy Gold",
        question: "Which Pawan Kalyan blockbuster features the hilarious police-station \"Antakshari\" scene?",
        options: ["Gabbar Singh", "Attarintiki Daredi", "Khushi", "Jalsa"],
        correct: 0,
        funFact: "The Gabbar Singh Antakshari scene is one of the most rewatched comedy sequences in Telugu cinema."
      },
      {
        category: "Movie Clue",
        image: "images/clue-rrr.svg",
        question: "Water + Fire + Brotherhood — which movie is this?",
        options: ["Baahubali 2", "Kalki 2898 AD", "RRR", "Salaar"],
        correct: 2,
        funFact: "Komaram Bheem (water) and Alluri Sitarama Raju (fire) teamed up in S. S. Rajamouli's RRR."
      },
      {
        category: "Sci-Fi Myth",
        question: "In Nag Ashwin's Kalki 2898 AD, which legendary actor portrays the immortal warrior Ashwatthama?",
        options: ["Kamal Haasan", "Amitabh Bachchan", "Rana Daggubati", "Prabhas"],
        correct: 1,
        funFact: "Amitabh Bachchan played the towering, 8-foot-tall Ashwatthama protecting Sumathi."
      },
      {
        category: "Viral Chartbuster",
        question: "Which Ala Vaikunthapurramuloo song sparked a massive global viral dance trend with Allu Arjun and Pooja Hegde?",
        options: ["Butta Bomma", "Samajavaragamana", "Ramuloo Ramulaa", "OMG Daddy"],
        correct: 0,
        funFact: "Armaan Malik sang \"Butta Bomma\" for Thaman's tune — even international cricketers danced to it!"
      }
    ]
  },

  teens: {
    id: "teens",
    title: "Teens & Tweens Challenge",
    audience: "Kids 10+",
    badgeColor: "bg-sky-100 text-sky-800",
    emoji: "🎧",
    description: "Gaming, Spider-Verse, space, brain teasers, optical illusions & fast trivia for ages 10+.",
    timeLimit: 20,
    rounds: [
      {
        category: "Gaming",
        image: "images/puzzle-minecraft.svg",
        question: "Which sandbox video game features this iconic green mob?",
        options: ["Roblox", "Minecraft", "Terraria", "Fortnite"],
        correct: 1,
        funFact: "The Creeper was actually created by accident in 2009 when a pig model had its height and length swapped!"
      },
      {
        category: "Brain Teaser",
        image: "images/puzzle-math-shapes.svg",
        question: "Watch the × sign! What number replaces the question mark?",
        options: ["18", "28", "16", "24"],
        correct: 0,
        funFact: "Circle = 10, Square = 4, Triangle = 2. Multiply first: 10 + (4 × 2) = 18!"
      },
      {
        category: "Movies & Animation",
        question: "Who is the main teenage Spider-Man at the center of Spider-Man: Across the Spider-Verse?",
        options: ["Peter B. Parker", "Miles Morales", "Miguel O'Hara", "Hobie Brown"],
        correct: 1,
        funFact: "Miles Morales is from Earth-1610 in Brooklyn — and his story blends six different animation styles!"
      },
      {
        category: "Space",
        image: "images/puzzle-solar.svg",
        question: "Which giant planet in our solar system is home to the Great Red Spot?",
        options: ["Mars", "Saturn", "Jupiter", "Neptune"],
        correct: 2,
        funFact: "Jupiter's Great Red Spot is a giant storm larger than Earth that has raged for centuries!"
      },
      {
        category: "Chemistry",
        question: "On the periodic table, which element has the chemical symbol Au?",
        options: ["Silver", "Aluminum", "Gold", "Argon"],
        correct: 2,
        funFact: "\"Au\" comes from \"aurum\", the Latin word for gold."
      },
      {
        category: "Pattern Puzzle",
        image: "images/puzzle-sequence.svg",
        question: "What number comes next in the sequence: 2, 6, 12, 20, ?",
        options: ["28", "30", "32", "36"],
        correct: 1,
        funFact: "Each step adds +4, +6, +8, +10 — so 20 + 10 = 30 (also 5 × 6 = 30)!"
      },
      {
        category: "Video Games",
        question: "In Pokémon, which of these is NOT an evolution of Eevee?",
        options: ["Umbreon", "Sylveon", "Jolteon", "Pikachu"],
        correct: 3,
        funFact: "Eevee has 8 evolutions (\"Eeveelutions\"), while Pikachu evolves from Pichu into Raichu!"
      },
      {
        category: "Gaming Legends",
        question: "Which company created the Switch console, Mario, and The Legend of Zelda?",
        options: ["Sony", "Nintendo", "Sega", "Capcom"],
        correct: 1,
        funFact: "Nintendo was actually founded in 1889 in Kyoto, Japan — originally making playing cards!"
      },
      {
        category: "Optical Illusion",
        image: "images/puzzle-optical-lines.svg",
        question: "Look closely at the two dark horizontal lines. Which one is longer?",
        options: [
          "Top line is longer",
          "Bottom line is longer",
          "Both are the exact same length",
          "Depends on your screen"
        ],
        correct: 2,
        funFact: "It's the Müller-Lyer illusion! Both dark lines are drawn at the exact same 340-unit length."
      },
      {
        category: "Tech & Web",
        question: "What does HTTP stand for in a website address?",
        options: [
          "HyperText Transfer Protocol",
          "High Tech Transmission Path",
          "Host Terminal Text Process",
          "Hyperlink Tracking Tool"
        ],
        correct: 0,
        funFact: "Tim Berners-Lee and his team invented HTTP around 1989–1991 to power the World Wide Web."
      },
      {
        category: "Sports",
        question: "How many players from one team are on the field at the same time in a standard soccer match?",
        options: ["9", "10", "11", "12"],
        correct: 2,
        funFact: "Each team has 11 players on the pitch: 10 outfield players plus 1 goalkeeper."
      },
      {
        category: "Animation",
        question: "In Avatar: The Last Airbender, what is Aang's original bending element?",
        options: ["Water", "Earth", "Fire", "Air"],
        correct: 3,
        funFact: "Aang grew up at the Southern Air Temple before mastering all four elements."
      },
      {
        category: "Human Body",
        question: "Which organ in the human body produces insulin to regulate blood sugar?",
        options: ["Liver", "Pancreas", "Kidney", "Spleen"],
        correct: 1,
        funFact: "Special beta cells inside the pancreas release insulin right after you eat!"
      },
      {
        category: "Geography",
        question: "Which is the largest and deepest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
        correct: 2,
        funFact: "The Pacific Ocean covers about one-third of Earth's entire surface!"
      },
      {
        category: "Animals",
        question: "What is the fastest land animal in the world?",
        options: ["Cheetah", "Pronghorn", "Peregrine Falcon", "Greyhound"],
        correct: 0,
        funFact: "Cheetahs can sprint up to ~60–70 mph (100+ km/h) in short bursts!"
      }
    ]
  },

  family: {
    id: "family",
    title: "Family Mix: Kids vs. Adults",
    audience: "All Ages",
    badgeColor: "bg-emerald-100 text-emerald-800",
    emoji: "🌟",
    description: "A level playing field mixing Indian culture, Pixar, cricket, Tollywood & world facts!",
    timeLimit: 20,
    rounds: [
      {
        category: "Indian Landmarks",
        image: "images/landmark-charminar.svg",
        question: "Name this iconic Indian monument!",
        options: [
          "Taj Mahal (Agra)",
          "Charminar (Hyderabad)",
          "India Gate (Delhi)",
          "Hawa Mahal (Jaipur)"
        ],
        correct: 1,
        funFact: "Built in 1591 by Muhammad Quli Qutb Shah, Charminar sits at the heart of Hyderabad's Old City!"
      },
      {
        category: "Cricket",
        image: "images/puzzle-cricket.svg",
        question: "In a standard game of cricket, how many legal deliveries (balls) are in one over?",
        options: ["4 balls", "5 balls", "6 balls", "8 balls"],
        correct: 2,
        funFact: "Since 1979–80, a standard 6-ball over has been the universal rule worldwide."
      },
      {
        category: "Movie Clue",
        image: "images/clue-baahubali.svg",
        question: "Kids & adults both know this epic! Name the movie from the clues.",
        options: ["Magadheera", "Baahubali", "Bimbisara", "Devara"],
        correct: 1,
        funFact: "The cliff waterfall climb and \"Why did Kattappa kill Baahubali?\" kept everyone guessing for 2 years!"
      },
      {
        category: "Pixar Hits",
        question: "Which Disney/Pixar movie features emotions named Joy, Sadness, Anger, and Anxiety?",
        options: ["Soul", "Inside Out 2", "Coco", "Up"],
        correct: 1,
        funFact: "Inside Out 2 introduced Anxiety, Envy, Ennui, and Embarrassment when Riley became a teenager!"
      },
      {
        category: "Telugu Culture",
        question: "Which vibrant January harvest festival features Bhogi bonfires, rangoli (muggulu), and kites?",
        options: ["Ugadi", "Sankranti", "Bathukamma", "Deepavali"],
        correct: 1,
        funFact: "Pedda Panduga (Makar Sankranti) is celebrated across 3–4 days: Bhogi, Sankranti, and Kanuma!"
      },
      {
        category: "South Indian Food",
        question: "Which popular South Indian breakfast is steamed in round molds and served with sambar and chutney?",
        options: ["Dosa", "Medu Vada", "Idli", "Pesarattu"],
        correct: 2,
        funFact: "Soft, fluffy idlis are fermented overnight using rice and urad dal — zero oil needed!"
      },
      {
        category: "Animal Kingdom",
        question: "What is the ONLY mammal capable of true, powered flight?",
        options: ["Flying squirrel", "Bat", "Sugar glider", "Ostrich"],
        correct: 1,
        funFact: "Flying squirrels and sugar gliders only glide — bats actually flap wings to fly!"
      },
      {
        category: "Animated Classics",
        question: "In the Toy Story movies, what is the name of Woody and Buzz's original owner?",
        options: ["Sid", "Andy", "Bonnie", "Al"],
        correct: 1,
        funFact: "Andy wrote his name on the bottom of Woody's boot before passing his toys to Bonnie in Toy Story 3."
      },
      {
        category: "Geography",
        question: "Which Indian city is known as the \"City of Pearls\" and is the capital of Telangana?",
        options: ["Vijayawada", "Visakhapatnam", "Hyderabad", "Warangal"],
        correct: 2,
        funFact: "Hyderabad is famous for pearls, biryani, Charminar, and HITEC City!"
      },
      {
        category: "Festivals",
        question: "Which Telugu New Year festival is famous for a special pachadi combining six tastes (sweet, sour, bitter, tangy, salty, spicy)?",
        options: ["Sankranti", "Ugadi", "Vinayaka Chavithi", "Dasara"],
        correct: 1,
        funFact: "Ugadi Pachadi reminds us that life brings a mix of all six emotions throughout the year!"
      },
      {
        category: "Spices & Food",
        question: "Which spice, harvested from crocus flower stigmas, is the most expensive spice in the world by weight?",
        options: ["Cardamom", "Saffron", "Vanilla", "Cinnamon"],
        correct: 1,
        funFact: "It takes tens of thousands of hand-picked crocus flowers to make just one pound of saffron!"
      },
      {
        category: "Pixar Magic",
        question: "In Pixar's Coco, which traditional Mexican holiday is Miguel's family celebrating?",
        options: ["Cinco de Mayo", "Día de los Muertos", "Las Posadas", "Carnaval"],
        correct: 1,
        funFact: "Marigold petals (cempasúchil) bridge the Land of the Living and the Land of the Dead."
      },
      {
        category: "Human Body",
        question: "How many bones does a typical adult human skeleton have?",
        options: ["156", "186", "206", "246"],
        correct: 2,
        funFact: "Babies are born with around 270–300 soft bones that gradually fuse into 206 as you grow!"
      },
      {
        category: "World Geography",
        question: "Which country is home to both kangaroos and the Great Barrier Reef?",
        options: ["New Zealand", "Australia", "South Africa", "Indonesia"],
        correct: 1,
        funFact: "The Great Barrier Reef stretches over 2,300 kilometers off the northeast coast of Australia!"
      }
    ]
  },

  visual: {
    id: "visual",
    title: "Picture & Puzzle Blitz",
    audience: "Visual Round",
    badgeColor: "bg-purple-100 text-purple-800",
    emoji: "🖼️",
    description: "Every round is a brand-new visual puzzle, world wonder, emoji clue, or brain trick!",
    timeLimit: 18,
    rounds: [
      {
        category: "World Wonders",
        image: "images/vis-tajmahal.svg",
        question: "Which iconic monument is shown in this sunset silhouette?",
        options: ["Humayun's Tomb", "Taj Mahal", "Victoria Memorial", "Gol Gumbaz"],
        correct: 1,
        funFact: "Built in Agra in the 1600s, the Taj Mahal's white marble changes hue from pink at dawn to milky white at night."
      },
      {
        category: "Movie Clue",
        image: "images/vis-rebus-lionking.svg",
        question: "Decode the three clues! Which animated classic is this?",
        options: ["Madagascar", "The Jungle Book", "The Lion King", "Kung Fu Panda"],
        correct: 2,
        funFact: "Hakuna Matata! Simba's story at Pride Rock first roared into theaters in 1994."
      },
      {
        category: "Geometry",
        image: "images/vis-triangles.svg",
        question: "Count carefully — how many total triangles can you find in this figure?",
        options: ["3", "4", "5", "6"],
        correct: 3,
        funFact: "3 small triangles + 2 medium (two-part) triangles + 1 large outer triangle = 6!"
      },
      {
        category: "European Landmarks",
        image: "images/vis-eiffel.svg",
        question: "Which city is famous for this iron tower?",
        options: ["London", "Paris", "Rome", "Berlin"],
        correct: 1,
        funFact: "The Eiffel Tower grows about 15 cm taller in summer because heat expands its iron!"
      },
      {
        category: "Stroop Test",
        image: "images/vis-color-stroop.svg",
        question: "Don't read the word — what COLOR is the ink drawn in?",
        options: ["Blue", "Green", "Red", "Yellow"],
        correct: 1,
        funFact: "Reading words is automatic for our brains, which makes naming conflicting ink colors tricky!"
      },
      {
        category: "Movie Clue",
        image: "images/vis-rebus-frozen.svg",
        question: "Ice magic + royal sisters + a talking snowman — name this blockbuster!",
        options: ["Tangled", "Moana", "Frozen", "Brave"],
        correct: 2,
        funFact: "\"Let It Go\" won the Academy Award for Best Original Song!"
      },
      {
        category: "Clock Math",
        image: "images/vis-clock-angle.svg",
        question: "At 3:00 sharp, what angle is formed between the hour and minute hands?",
        options: ["45 degrees", "60 degrees", "90 degrees", "120 degrees"],
        correct: 2,
        funFact: "A full circle is 360°, and 3 hours is one-quarter of the 12-hour clock: 360 ÷ 4 = 90°!"
      },
      {
        category: "Dice Logic",
        image: "images/vis-dice-opposite.svg",
        question: "Opposite faces on a standard die add up to 7. What number is opposite 4?",
        options: ["2", "3", "5", "6"],
        correct: 1,
        funFact: "Standard six-sided dice always pair 1–6, 2–5, and 3–4 on opposite sides."
      },
      {
        category: "Superhero Clue",
        image: "images/vis-rebus-spiderman.svg",
        question: "Which Marvel hero matches all three clues?",
        options: ["Ant-Man", "Spider-Man", "Iron Man", "Doctor Strange"],
        correct: 1,
        funFact: "Whether it's Peter Parker or Miles Morales, New York's rooftops belong to Spider-Man!"
      },
      {
        category: "Space Alignment",
        image: "images/vis-solar-eclipse.svg",
        question: "When the Moon lines up directly between the Sun and Earth, what event occurs?",
        options: ["Lunar Eclipse", "Solar Eclipse", "Meteor Shower", "Aurora Borealis"],
        correct: 1,
        funFact: "Even though the Sun is ~400x wider than the Moon, it's also ~400x farther away — making total eclipses possible!"
      }
    ]
  },

  indian_culture: {
    id: "indian_culture",
    title: "Indian Food, Cricket & Culture",
    audience: "All Ages",
    badgeColor: "bg-orange-100 text-orange-800",
    emoji: "🍛",
    description: "Telugu & Indian dishes, iconic cricket moments, ISRO milestones & heritage!",
    timeLimit: 20,
    rounds: [
      {
        category: "Telugu Breakfast",
        question: "Crispy Telugu Pesarattu is traditionally made primarily from which lentil/bean?",
        options: ["Urad dal (black gram)", "Green gram (moong dal)", "Chana dal", "Toor dal"],
        correct: 1,
        funFact: "Pesarattu is packed with protein and is often served with ginger chutney (allam pachadi) or upma!"
      },
      {
        category: "Andhra & Telangana",
        question: "Which tangy leafy green (sorrel leaves) is famous in Andhra/Telangana pachadi and curries?",
        options: ["Methi", "Gongura", "Palak", "Curry leaves"],
        correct: 1,
        funFact: "Gongura (Hibiscus sabdariffa) has such a beloved tang that it's sometimes called the queen of Andhra greens!"
      },
      {
        category: "Sweet Mangoes",
        question: "Which famous GI-tagged mango variety (often called Benishan) originated in Kurnool district, Andhra Pradesh?",
        options: ["Alphonso", "Banganapalli", "Langra", "Kesar"],
        correct: 1,
        funFact: "Banganapalli mangoes are prized for being sweet, golden-yellow, and completely fiberless!"
      },
      {
        category: "Street Food",
        question: "What is crispy, hollow \"Pani Puri\" called in Kolkata and across West Bengal?",
        options: ["Gupchup", "Puchka", "Batasha", "Chaat"],
        correct: 1,
        funFact: "In North India it's Golgappa, in Odisha it's Gupchup, and in Kolkata it's Puchka!"
      },
      {
        category: "Classical Dance",
        question: "Which classical Indian dance form originated in a village of the same name in Andhra Pradesh?",
        options: ["Bharatanatyam", "Kuchipudi", "Kathakali", "Odissi"],
        correct: 1,
        funFact: "Kuchipudi blends graceful footwork, expressive storytelling, and sometimes balancing on a brass plate!"
      },
      {
        category: "ISRO Milestone",
        question: "In August 2023, India's Chandrayaan-3 became the first mission in history to land softly near which region of the Moon?",
        options: ["Sea of Tranquility", "Lunar North Pole", "Lunar South Pole", "Ocean of Storms"],
        correct: 2,
        funFact: "Lander Vikram and rover Pragyan touched down at a spot now named Shiv Shakti Point!"
      },
      {
        category: "Board Games",
        question: "Modern chess evolved from the ancient 6th-century strategy game \"Chaturanga\". Where did it originate?",
        options: ["Greece", "Persia", "India", "China"],
        correct: 2,
        funFact: "Chaturanga meant \"four divisions of the military\" — infantry, cavalry, elephants, and chariots!"
      },
      {
        category: "Currency",
        question: "Who designed India's official Rupee symbol (₹), adopted in 2010?",
        options: ["D. Udaya Kumar", "R. K. Laxman", "Nandan Nilekani", "Raghuram Rajan"],
        correct: 0,
        funFact: "The symbol blends the Devanagari letter 'Ra' (र) with the Roman capital 'R'!"
      },
      {
        category: "Cricket History",
        question: "At which iconic stadium did MS Dhoni hit the winning six in the 2011 Cricket World Cup Final?",
        options: ["Eden Gardens, Kolkata", "Wankhede Stadium, Mumbai", "M. Chinnaswamy, Bengaluru", "Chepauk, Chennai"],
        correct: 1,
        funFact: "India chased down 275 against Sri Lanka at Wankhede on April 2, 2011!"
      },
      {
        category: "Cricket Legends",
        question: "How many total international centuries (Tests + ODIs combined) did Sachin Tendulkar score in his career?",
        options: ["71", "85", "100", "112"],
        correct: 2,
        funFact: "Sachin scored 51 Test centuries and 49 ODI centuries — the famous \"Hundred of Hundreds\"!"
      },
      {
        category: "Traditional Sports",
        question: "In which contact team sport must a raider hold their breath or chant the sport's name while tagging opponents?",
        options: ["Kho-Kho", "Kabaddi", "Mallakhamb", "Sepak Takraw"],
        correct: 1,
        funFact: "Pro Kabaddi League turned this ancient Indian sport into a primetime TV sensation!"
      },
      {
        category: "Space HQ",
        question: "In which Indian city is the headquarters of ISRO (Indian Space Research Organisation) located?",
        options: ["Hyderabad", "Sriharikota", "Bengaluru", "Thiruvananthapuram"],
        correct: 2,
        funFact: "ISRO's headquarters is in Bengaluru, while rockets famously launch from Sriharikota in Andhra Pradesh!"
      },
      {
        category: "Beverages",
        question: "Traditional South Indian Filter Coffee is famously served frothy in which two-piece metal set?",
        options: ["Kulhad & saucer", "Davara & tumbler", "Samovar & cup", "Kettle & mug"],
        correct: 1,
        funFact: "Pouring back and forth between the steel davara and tumbler cools it slightly and builds that rich foam!"
      },
      {
        category: "Festivals",
        question: "Which festival of lights celebrates the triumph of light over darkness with clay lamps (diyas) and sweets?",
        options: ["Holi", "Deepavali (Diwali)", "Onam", "Baisakhi"],
        correct: 1,
        funFact: "Deepavali literally means \"row of lighted lamps\" — deepa (lamp) + avali (row)!"
      }
    ]
  },

  music: {
    id: "music",
    title: "Telugu & Indian Music Beats",
    audience: "Adults",
    badgeColor: "bg-pink-100 text-pink-800",
    emoji: "🎵",
    description: "Singers, composers, iconic soundtracks & chartbusters across generations.",
    timeLimit: 20,
    rounds: [
      {
        category: "Legendary Voice",
        question: "Which iconic playback singer recorded over 40,000 songs across 16 Indian languages and was fondly called \"Balu\"?",
        options: ["Ghantasala", "S. P. Balasubrahmanyam", "K. J. Yesudas", "Mano"],
        correct: 1,
        funFact: "SPB's voice fit seamlessly across generations—from NTR and ANR to Chiranjeevi, Kamal Haasan, and Salman Khan!"
      },
      {
        category: "Romantic Hit",
        question: "Who sang the viral chartbuster \"Inkem Inkem Inkem Kaavaale\" from Geetha Govindam (2018)?",
        options: ["Armaan Malik", "Sid Sriram", "Anurag Kulkarni", "Karthik"],
        correct: 1,
        funFact: "Composed by Gopi Sundar, Sid Sriram's soulful vocals made it one of Tollywood's most-streamed songs!"
      },
      {
        category: "Rockstar Composer",
        question: "Which hit Telugu music director (Arya, Bommarillu, Pushpa) is popularly known as \"DSP\"?",
        options: ["Devi Sri Prasad", "Deepak Dev", "D. Imman", "Darshan Raval"],
        correct: 0,
        funFact: "Devi Sri Prasad won the National Film Award for Best Music Direction for Pushpa: The Rise!"
      },
      {
        category: "Maestro",
        question: "Which legendary composer known as \"Isaignani\" scored evergreen Telugu classics like Swathi Muthyam and Geethanjali?",
        options: ["M. S. Viswanathan", "Ilaiyaraaja", "K. V. Mahadevan", "Ramesh Naidu"],
        correct: 1,
        funFact: "Ilaiyaraaja has composed over 7,000 songs across more than 1,000 films!"
      },
      {
        category: "Global Oscars",
        question: "Who won two Academy Awards in 2009 for Slumdog Millionaire (Best Original Score & \"Jai Ho\")?",
        options: ["A. R. Rahman", "Ilaiyaraaja", "Amit Trivedi", "Shankar-Ehsaan-Loy"],
        correct: 0,
        funFact: "A. R. Rahman also scored Telugu films like Komaram Puli, and his debut film Roja was a smash hit in Telugu too!"
      },
      {
        category: "Viral Sensation",
        question: "Who composed the worldwide viral song \"Why This Kolaveri Di\" at just 21 years old?",
        options: ["Yuvan Shankar Raja", "Anirudh Ravichander", "Harris Jayaraj", "S. Thaman"],
        correct: 1,
        funFact: "It was Anirudh's debut film soundtrack (for 3, sung by Dhanush) and became India's first YouTube viral megahit!"
      },
      {
        category: "Nightingale",
        question: "Which celebrated playback singer is called the \"Nightingale of South India\" and has won 6 National Film Awards?",
        options: ["S. Janaki", "P. Susheela", "K. S. Chithra", "Shreya Ghoshal"],
        correct: 2,
        funFact: "K. S. Chithra has sung in many Indian languages and was awarded the Padma Bhushan in 2021!"
      },
      {
        category: "Mass & Melody",
        question: "Who composed the chart-topping albums for Dookudu, Race Gurram, and Guntur Kaaram?",
        options: ["S. Thaman", "Mani Sharma", "Mickey J. Meyer", "R. P. Patnaik"],
        correct: 0,
        funFact: "Thaman started his career as a drummer and actor (Boys) before becoming one of Tollywood's biggest hitmakers!"
      },
      {
        category: "Pushpa Soundtrack",
        question: "Which romantic song from Pushpa: The Rise features Allu Arjun's famous slipper-drop hook step?",
        options: ["Saami Saami", "Srivalli", "Eyy Bidda Idhi Naa Adda", "Dakko Dakko Meka"],
        correct: 1,
        funFact: "Sung by Sid Sriram in Telugu, \"Srivalli\" crossed hundreds of millions of views worldwide!"
      },
      {
        category: "Wedding & Party Hit",
        question: "Which catchy Fidaa (2017) wedding song made Sai Pallavi's energetic Telangana folk dance go viral?",
        options: ["Vachinde", "Hey Pillagaada", "Oosupodu", "Edo Jarugutondi"],
        correct: 0,
        funFact: "Madhu Priya's spirited vocals and Shaktikanth Karthick's beat made \"Vachinde\" a staple at every party!"
      },
      {
        category: "Dance Classic",
        question: "Which K. Viswanath classic stars Kamal Haasan as Balu, a struggling classical dancer, with unforgettable songs like \"Thakita Thadhimi\"?",
        options: ["Swathi Kiranam", "Sagara Sangamam", "Sirivennela", "Swayamkrushi"],
        correct: 1,
        funFact: "Sagara Sangamam (1983) won two National Film Awards for Ilaiyaraaja's music and SPB's singing!"
      },
      {
        category: "Cult Romance",
        question: "Who composed the dreamy soundtrack for Gautham Menon's Ye Maaya Chesave (2010)?",
        options: ["Harris Jayaraj", "A. R. Rahman", "Mickey J. Meyer", "Yuvan Shankar Raja"],
        correct: 1,
        funFact: "Tracks like \"Ee Hridayam\" and \"Vintunnava\" made Ye Maaya Chesave an instant romantic classic!"
      }
    ]
  },

  science: {
    id: "science",
    title: "Science, Space & Tech",
    audience: "Kids 10+ & Adults",
    badgeColor: "bg-indigo-100 text-indigo-800",
    emoji: "🚀",
    description: "Mind-bending space facts, human biology, physics & tech fundamentals.",
    timeLimit: 20,
    rounds: [
      {
        category: "Planetary Science",
        question: "Even though Mercury is closest to the Sun, which is the HOTTEST planet in our solar system?",
        options: ["Mercury", "Venus", "Mars", "Jupiter"],
        correct: 1,
        funFact: "Venus has a thick carbon dioxide atmosphere that traps heat in a runaway greenhouse effect (~465°C)!"
      },
      {
        category: "Speed of Light",
        question: "Roughly how long does it take sunlight to travel from the Sun to Earth?",
        options: ["8 seconds", "8 minutes", "8 hours", "8 days"],
        correct: 1,
        funFact: "At ~300,000 km/s, sunlight takes about 8 minutes and 20 seconds to reach us!"
      },
      {
        category: "Anatomy",
        question: "What is the largest organ of the human body by both surface area and weight?",
        options: ["Liver", "Lungs", "Skin", "Small Intestine"],
        correct: 2,
        funFact: "Adult skin covers roughly 2 square meters and acts as your body's first shield!"
      },
      {
        category: "Physics",
        question: "Why can't sound travel through the vacuum of outer space?",
        options: [
          "Space is too cold",
          "Sound needs particles (a medium) to vibrate through",
          "Gravity absorbs all sound waves",
          "Space is too dark"
        ],
        correct: 1,
        funFact: "Unlike light, sound is a mechanical wave — no air or matter means no sound!"
      },
      {
        category: "Chemistry",
        question: "At standard sea-level pressure, at what temperature does pure water boil?",
        options: ["90°C (194°F)", "100°C (212°F)", "120°C (248°F)", "212°C (413°F)"],
        correct: 1,
        funFact: "High up on mountains where air pressure is lower, water actually boils below 100°C!"
      },
      {
        category: "Computing",
        question: "Computers store and process all data at the lowest level using binary — which uses which two digits?",
        options: ["1 and 2", "0 and 1", "0 and 9", "A and B"],
        correct: 1,
        funFact: "Each 0 or 1 is one \"bit\", and 8 bits together make 1 byte!"
      },
      {
        category: "Hardware",
        question: "In computer hardware, what does \"CPU\" stand for?",
        options: [
          "Central Processing Unit",
          "Computer Power Utility",
          "Core Program Updater",
          "Control Panel Unit"
        ],
        correct: 0,
        funFact: "Often called the \"brain\" of a computer, modern CPUs execute billions of instructions per second!"
      },
      {
        category: "Biology",
        question: "During photosynthesis, plants take in sunlight, water, and carbon dioxide to produce sugar and which gas?",
        options: ["Nitrogen", "Oxygen", "Helium", "Methane"],
        correct: 1,
        funFact: "Chlorophyll gives leaves their green color and powers the reaction that makes the oxygen we breathe!"
      },
      {
        category: "Genetics",
        question: "What famous twisted-ladder shape describes the structure of DNA?",
        options: ["Triple triangle", "Double helix", "Single spiral", "Mobius ring"],
        correct: 1,
        funFact: "If you uncoiled all the DNA inside a single human cell, it would stretch about 2 meters long!"
      },
      {
        category: "Astronomy",
        question: "What gives Mars its famous reddish-orange color?",
        options: ["Lava lakes", "Iron oxide (rust) in its soil", "Red clouds", "Copper oceans"],
        correct: 1,
        funFact: "Mars is covered in fine iron-oxide dust — literally rust!"
      },
      {
        category: "Cosmology",
        question: "What does a \"light-year\" actually measure?",
        options: ["Time", "Distance", "Brightness", "Gravity"],
        correct: 1,
        funFact: "One light-year is the distance light travels in a single year — about 9.46 trillion kilometers!"
      },
      {
        category: "Gravity",
        question: "Gravity on the Moon is roughly what fraction of Earth's gravity?",
        options: ["1/2 (half)", "1/6th", "1/20th", "Equal to Earth"],
        correct: 1,
        funFact: "If you weigh 60 kg on Earth, you'd feel like only 10 kg on the Moon and could jump 6 times higher!"
      },
      {
        category: "Deep Space",
        question: "Launched in 1977, which NASA probe is the farthest human-made object from Earth?",
        options: ["Hubble", "Voyager 1", "James Webb", "Curiosity"],
        correct: 1,
        funFact: "Voyager 1 has entered interstellar space and carries the Golden Record with greetings in 55 languages!"
      },
      {
        category: "Electricity",
        question: "Which famous inventor championed Alternating Current (AC), which powers our wall outlets today?",
        options: ["Nikola Tesla", "Thomas Edison", "Isaac Newton", "Alexander Graham Bell"],
        correct: 0,
        funFact: "AC electricity can easily step voltage up and down with transformers to travel long distances!"
      }
    ]
  },

  riddles: {
    id: "riddles",
    title: "Riddles & Wordplay",
    audience: "All Ages",
    badgeColor: "bg-violet-100 text-violet-800",
    emoji: "🧩",
    description: "Clever lateral-thinking riddles and trick questions for kids & adults alike!",
    timeLimit: 22,
    rounds: [
      {
        category: "Tech Riddle",
        question: "I have keys that open no locks, space with no room, and you can enter without going inside. What am I?",
        options: ["A piano", "A keyboard", "A map", "A safe"],
        correct: 1,
        funFact: "Spacebar, Enter key, and lots of keys that don't unlock any doors!"
      },
      {
        category: "Classic Riddle",
        question: "The more of this there is, the less you can see. What is it?",
        options: ["Candles", "Darkness", "Mirrors", "Windows"],
        correct: 1,
        funFact: "Complete darkness means zero light — nothing to see at all!"
      },
      {
        category: "Everyday Object",
        question: "What has a face and two hands, yet has no arms, legs, or smile?",
        options: ["A statue", "A clock", "A robot", "A coin"],
        correct: 1,
        funFact: "An analog clock has a clock face plus hour and minute hands!"
      },
      {
        category: "Brain Teaser",
        question: "What gets wetter and wetter the more it dries?",
        options: ["An umbrella", "A towel", "Raincloud", "Soap"],
        correct: 1,
        funFact: "Every time a towel dries you off, it soaks up more water!"
      },
      {
        category: "Trick Question",
        question: "If you drop a bright yellow hat into the Red Sea, what does it become?",
        options: ["Orange", "Pink", "Wet", "Invisible"],
        correct: 2,
        funFact: "Despite its name, the Red Sea is regular seawater — so the hat just gets wet!"
      },
      {
        category: "Calendar Trick",
        question: "How many months of the year have 28 days?",
        options: ["1 month", "2 months", "6 months", "All 12 months"],
        correct: 3,
        funFact: "February has ONLY 28 (or 29), while every single month has at least 28 days!"
      },
      {
        category: "Travel Riddle",
        question: "What can travel all around the world while staying stuck in a corner?",
        options: ["A compass", "A postage stamp", "A spider", "A suitcase"],
        correct: 1,
        funFact: "Stamps sit in the corner of an envelope and travel across continents!"
      },
      {
        category: "Nature Riddle",
        question: "I speak without a mouth and hear without ears. I have no body, but come alive with wind. What am I?",
        options: ["A shadow", "An echo", "A whistle", "Thunder"],
        correct: 1,
        funFact: "Shout across a valley or canyon and your echo answers right back!"
      },
      {
        category: "Barnyard Trick",
        question: "A rooster lays an egg right on the pointed peak of a steep barn roof. Which side does the egg roll down?",
        options: ["The left side", "The right side", "It stays balanced", "Neither — roosters don't lay eggs!"],
        correct: 3,
        funFact: "Only hens lay eggs — roosters just wake everyone up at sunrise!"
      },
      {
        category: "Object Riddle",
        question: "What has one eye, yet cannot see a single thing?",
        options: ["A cyclops", "A needle", "A potato", "A pirate"],
        correct: 1,
        funFact: "Thread goes through the eye of a sewing needle! A cyclops and a pirate can both see, and a potato has lots of eyes."
      },
      {
        category: "Math Trick",
        question: "If there are 3 apples in a bowl and you take away 2, how many apples do YOU have?",
        options: ["1 apple", "2 apples", "3 apples", "0 apples"],
        correct: 1,
        funFact: "There's 1 left in the bowl, and YOU hold the 2 apples you took!"
      },
      {
        category: "Wordplay",
        question: "Which English word is spelled \"incorrectly\" in almost every dictionary?",
        options: ["Misspelled", "Incorrectly", "Awkward", "Weird"],
        correct: 1,
        funFact: "Literally I-N-C-O-R-R-E-C-T-L-Y!"
      }
    ]
  }
};
