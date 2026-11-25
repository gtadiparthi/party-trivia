/**
 * GAME_PACKS — Add, edit, or reorder your trivia packs here!
 *
 * Each pack:
 *   id:          Unique key (letters/numbers/dashes, no spaces)
 *   title:       Shown in the Host game picker and Player waiting room
 *   audience:    Short tag ("Adults", "Kids 10+", "All Ages", etc.)
 *   badgeColor:  Tailwind classes for the audience pill
 *   emoji:       Icon shown on cards
 *   description: 1-line summary
 *   timeLimit:   Seconds for the countdown & speed bonus (default 20)
 *   rounds: [
 *     {
 *       question: "Your question text?",
 *       category: "Optional category pill",
 *       image:    "images/optional-pic.jpg", // omit for text-only questions
 *       options:  ["Option A", "Option B", "Option C", "Option D"],
 *       correct:  0, // index (0-3) of the right answer
 *       funFact:  "Optional 1-liner shown after reveal!"
 *     }
 *   ]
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
        funFact: "\"Aha naa pelliyanta!\" — S. V. Ranga Rao's portrayal of Ghatotkacha remains unforgettable."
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
        question: "Which movie gave us the famous dialogue: \"Okkasari commit ayithe naa maata nene vinalenu\"?",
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
    description: "Gaming, Spider-Verse, space, brain teasers, optical illusions & fast science trivia for ages 10+.",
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
        category: "Science",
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
    description: "A level playing field mixing Indian culture, Pixar, cricket, Tollywood hits & visual puzzles!",
    timeLimit: 20,
    rounds: [
      {
        category: "Indian Landmarks",
        image: "images/landmark-charminar.svg",
        question: "Name this iconic four-minaret monument!",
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
        category: "Brain Teaser",
        image: "images/puzzle-math-shapes.svg",
        question: "Can the kids beat the adults on PEMDAS? Solve for ?",
        options: ["18", "28", "16", "24"],
        correct: 0,
        funFact: "10 + 4 × 2 = 10 + 8 = 18! Multiplication comes before addition."
      },
      {
        category: "South Indian Food",
        question: "Which popular South Indian breakfast is steamed in round molds and served with sambar and chutney?",
        options: ["Dosa", "Medu Vada", "Idli", "Pesarattu"],
        correct: 2,
        funFact: "Soft, fluffy idlis are fermented overnight using rice and urad dal — zero oil needed!"
      },
      {
        category: "Space",
        image: "images/puzzle-solar.svg",
        question: "Which planet has the famous Great Red Spot storm?",
        options: ["Mars", "Saturn", "Jupiter", "Neptune"],
        correct: 2,
        funFact: "Jupiter is the largest planet in our solar system — over 1,300 Earths could fit inside it!"
      },
      {
        category: "Animal Kingdom",
        question: "What is the ONLY mammal capable of true, powered flight?",
        options: ["Flying squirrel", "Bat", "Sugar glider", "Ostrich"],
        correct: 1,
        funFact: "Flying squirrels and sugar gliders only glide — bats actually flap wings to fly!"
      },
      {
        category: "World Stage",
        question: "RRR's \"Naatu Naatu\" made history by winning an Oscar in which category?",
        options: [
          "Best International Feature",
          "Best Original Song",
          "Best Original Score",
          "Best Visual Effects"
        ],
        correct: 1,
        funFact: "It was the first song from an Indian feature film to win the Academy Award for Best Original Song!"
      },
      {
        category: "Pattern Puzzle",
        image: "images/puzzle-sequence.svg",
        question: "Find the missing number: 2, 6, 12, 20, ?",
        options: ["28", "30", "32", "36"],
        correct: 1,
        funFact: "Pattern: 1×2, 2×3, 3×4, 4×5, 5×6 = 30!"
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
        category: "Optical Illusion",
        image: "images/puzzle-optical-lines.svg",
        question: "Which horizontal dark line is actually longer?",
        options: [
          "Top line is longer",
          "Bottom line is longer",
          "Both are the exact same length",
          "Top is 20% shorter"
        ],
        correct: 2,
        funFact: "Your brain gets tricked by the inward vs. outward arrow fins — they are 100% equal!"
      }
    ]
  },

  visual: {
    id: "visual",
    title: "Picture & Puzzle Blitz",
    audience: "Visual Round",
    badgeColor: "bg-purple-100 text-purple-800",
    emoji: "🖼️",
    description: "Every single round is a visual puzzle, movie clue, landmark, or brain teaser!",
    timeLimit: 18,
    rounds: [
      {
        category: "Movie Clue",
        image: "images/clue-rrr.svg",
        question: "Guess the blockbuster from these three clues!",
        options: ["Baahubali 2", "Kalki 2898 AD", "RRR", "Salaar"],
        correct: 2,
        funFact: "Water (NTR) + Fire (Ram Charan) = RRR!"
      },
      {
        category: "Gaming",
        image: "images/puzzle-minecraft.svg",
        question: "Which mega-hit game features this green pixel face?",
        options: ["Roblox", "Minecraft", "Terraria", "Fortnite"],
        correct: 1,
        funFact: "Tsss... watch out before it explodes!"
      },
      {
        category: "Landmarks",
        image: "images/landmark-charminar.svg",
        question: "Which famous Indian landmark is shown in silhouette?",
        options: ["Taj Mahal", "Charminar", "India Gate", "Qutub Minar"],
        correct: 1,
        funFact: "\"Char\" (four) + \"Minar\" (towers) = Charminar!"
      },
      {
        category: "Brain Teaser",
        image: "images/puzzle-math-shapes.svg",
        question: "Don't fall for the trap — what equals ?",
        options: ["18", "28", "16", "24"],
        correct: 0,
        funFact: "Circle=10, Square=4, Triangle=2 -> 10 + 4×2 = 18."
      },
      {
        category: "Movie Clue",
        image: "images/clue-eega.svg",
        question: "Tiny hero, big revenge — name the Telugu movie!",
        options: ["Magadheera", "Eega", "Maryada Ramanna", "Vikramarkudu"],
        correct: 1,
        funFact: "Eega won two National Film Awards including Best Special Effects!"
      },
      {
        category: "Space",
        image: "images/puzzle-solar.svg",
        question: "Name the planet pointed to by the blue arrow!",
        options: ["Mars", "Saturn", "Jupiter", "Neptune"],
        correct: 2,
        funFact: "Jupiter is the 5th planet from the Sun, right after the asteroid belt."
      },
      {
        category: "Movie Clue",
        image: "images/clue-pushpa.svg",
        question: "Forest + Axe + Fire — which movie is this?",
        options: ["Rangasthalam", "Pushpa: The Rise", "Dasara", "Kantara"],
        correct: 1,
        funFact: "Allu Arjun won the National Film Award for Best Actor for Pushpa!"
      },
      {
        category: "Pattern",
        image: "images/puzzle-sequence.svg",
        question: "What number goes in the orange box?",
        options: ["28", "30", "32", "36"],
        correct: 1,
        funFact: "Differences grow by +2 each step: +4, +6, +8, +10 -> 30."
      },
      {
        category: "Sports",
        image: "images/puzzle-cricket.svg",
        question: "How many legal balls make up one cricket over?",
        options: ["4 balls", "5 balls", "6 balls", "8 balls"],
        correct: 2,
        funFact: "Six balls per over — and six runs if you clear the boundary on the full!"
      },
      {
        category: "Illusion",
        image: "images/puzzle-optical-lines.svg",
        question: "Trust your eyes or your ruler? Which line is longer?",
        options: ["Top line", "Bottom line", "Exact same length", "Bottom is 2x longer"],
        correct: 2,
        funFact: "Both lines are identical — outward fins stretch our perception!"
      }
    ]
  }
};

