// CSV parser for November26CardEloGain.csv
let eloDataCache = null; // Reset cache

export function getCardEloData() {
    if (eloDataCache) {
        return eloDataCache;
    }

    // Parse the CSV and create a lookup map
    const csvData = parseEloCSV();
    eloDataCache = new Map();

    csvData.forEach((row, index) => {
        const cardName = row[0]; // "Card (MW)" column
        const eloPlayed = row[1]; // "Elo Δ (Played)" column
                
        if (cardName && eloPlayed) {
            // Clean up the elo value - remove "+" and spaces
            const cleanElo = eloPlayed.replace(/^\+\s*/, '').trim();
            eloDataCache.set(cardName, cleanElo);
        }
    });

    return eloDataCache;
}

export function getCardEloDelta(cardName) {
    const eloData = getCardEloData();
    const result = eloData.get(cardName);
    return result || undefined;
}

function parseEloCSV() {
    // CSV content as string - in a real extension this would be fetched
    const csvContent = `Card,Delta
Science Library,1.11
Aquarium,1.4
Federal Grants,0.77
Science Museum,1.45
Gorilla Field Research,1.35
Geologist,0.7
Explorer,0.72
Sun Bear,0.73
Amazon House,1.38
Side Entrance,0.74
Hydrologist,0.73
Golden Eagle,0.83
Tasmanian Devil,0.65
Diversity Researcher,0.75
Zoo School,0.54
Asian Elephant,1.32
Technology Institute,0.53
Sumatran Tiger,0.88
Blackside Hawkfish,0.48
Savanna,1.07
Polar Bear Exhibit,0.84
Medical Breakthrough,1.32
Bald Eagle,0.66
Field Research Type D Orcas,1.04
Blackbar Triggerfish,0.61
Cable Car,0.69
Science Lab,0.57
Baboon Rock,0.79
Red Panda,0.79
Talented Communicator,0.53
Giant Panda,1.17
Meerkat Den,0.6
Expert On The Americas,0.49
Foreign Institute,0.44
Guided School Tours,0.42
Excavation Site,0.68
African Bush Elephant,1.06
Sea Animal Management Plan,0.84
Snowy Owl,0.74
Veterinarian,0.44
Expert On Asia,0.49
Pygmy Hippopotamus,0.78
Orange Clownfish,0.41
Senegal Bushbaby,0.48
Southern Blue-ringed Octopus,0.36
Indian Cobra,0.28
Low Mountain Range,0.61
Cotton-top Tamarin,0.59
South American Coati,0.34
Penguin Pool,0.57
Spokesperson,0.57
Devil Firefish,0.39
Longhorn Cowfish,0.37
Arcade,0.31
Landscape Gardener,0.55
King Vulture,1
Long-billed Vulture,0.55
Red Kangaroo,0.32
Horsfield's Tarsier,0.27
Chinese Water Dragon,0.1
Expert In Small Animals,0.2
Engineer,0.9
Mountain Tapir,0.36
Bird Management Plan,0.34
Guineafowl Puffer,0.5
Primate Management Plan,0.47
Herbivore Breeding Program,0.53
Expert On Africa,0.28
Yosemite National Park,0.41
Koala,0.41
Scarlet Macaw,0.35
Indian Peafowl,0.26
Mandrill,0.92
Research,0.64
Aquatic,0.6
Expansion Area,0.38
Lesser Flamingo,0.27
Small Animals,0.1
Andean Condor,0.66
Horse,0.42
Donkey,0.22
Bavarian Forest National Park,0.61
Bennett's Wallaby,0.4
Victory Column,0.35
Boa Constrictor,0.26
Eurasian Brown Bear,0.64
Primate Breeding Program,0.55
Mangalica,0.39
Magnificent Sea Anemone,0.12
Adventure Playground,0.11
Galapagos Giant Tortoise,0.45
Dugong,0.32
Golden Snub-nosed Monkey,0.3
Bluespotted Ribbontail Ray,0.14
Water Playground,0.14
Anaconda,0.18
American Alligator,0.05
Loggerhead Sea Turtle,-0.06
Publications,0.23
Underwater Tunnel,0.51
Jungle,0.57
Serengeti National Park,0.41
Barbary Macaque,0.39
Great Hornbill,0.01
Yellow-throated Marten,-0.01
Archaeologist,0.72
WAZA Special Assignment,0.27
Siberian Tiger,0.68
Coastal Manta Ray,0.63
Science Institute,0.25
Australian Pelican,0.7
Reptile Breeding Program,0.58
African Penguin,0.49
American Whitespotted Filefish,-0.01
Sponsorship: Primates,0.03
Bird Breeding Program,0.59
Proboscis Monkey,0.23
Lesser Bird-of-Paradise,0.12
Malayan Tapir,± 0.00
Predator Management Plan,-0.01
Common Wall Lizard,-0.05
Conference On Australia,-0.08
Quarantine Lab,0.31
Australian Sea Lion,0.35
Laughing Kookaburra,0.15
Jaguar,-0.02
Caribbean Reef Shark,0.32
Wolf,0.17
Ring-tailed Lemur,0.08
Coquerel's Sifaka,-0.03
Sea Turtle Tank,0.09
Northern Muriqui,0.44
Bamboo Forest,0.29
Raccoon,0.23
White Rhinoceros,0.18
Basic Research,0.2
Nile Crocodile,0.78
Shoebill,0.4
Brown Spider Monkey,0.29
Coconut Lorikeet,0.21
Golden Lion Tamarin,-0.11
Mantled Guereza,-0.26
Conference On Europe,-0.12
Expert On Europe,-0.14
American Bison,0.73
Moose,0.66
Angthong National Park,0.53
Predator Breeding Program,0.33
Red-shanked Douc,0.3
Palette Surgeonfish,0.21
Ecuadorian Squirrel Monkey,-0.11
Barn Owl,-0.12
Indian Rhinoceros,0.15
Native Farm Animals,0.3
Ornithologist,0.12
Tambaqui,-0.2
WAZA Large Animal Program,0.1
Grevy's Zebra,0.54
Large Animals,0.35
Brahminy Kite,0.22
Secretary Bird,0.2
Inland Taipan,-0.01
Spotted Hyena Compound,0.04
Panamanian White-faced Capuchin,0.23
Alpaca,0.06
Expert In Herbivores,0.03
Short-snouted Seahorse,-0.23
Common European Adder,-0.57
Rhesus Monkey Park,-0.14
Sharknose Goby,0.06
Sand Tiger Shark,0.05
Common Wombat,0.02
Okapi Stable,-0.27
Herpetologist,-0.03
Geological,0.44
Northern Plains Gray Langur,0.1
New Zealand Sea Lion,-0.28
Marine Biologist,-0.28
Alpine Ibex,0.03
Sea Cave,0.01
New Zealand Fur Seal,-0.07
European Grass Snake,-0.14
Fennec Fox,-0.17
Thorny Devil,-0.28
Longcomb Sawfish,0.44
Japanese Macaque,-0.12
Reindeer,-0.17
Indian Rock Python,-0.21
Expert In Predators,-0.05
Lion,0.32
Domestic Rabbit,0.19
Horse Whisperer,0.03
Sponsorship: Elephants,-0.1
Sponsorship: Lions,-0.11
Cinereous Vulture,-0.16
Common Agama,-0.27
Guinea Pig,-0.07
Greater Rhea,-0.13
Cheetah,-0.22
Collared Mangabey,-0.3
Expert In Large Animals,-0.21
Primatologist,0.05
Grizzly Bear,0.17
Leopard,0.08
Greater Flamingo,-0.08
Australian Dingo,-0.09
Muskox,-0.15
African Ostrich,-0.18
Dusky-leaf Monkey,-0.19
Migration Recording,-0.16
Free-range New World Monkeys,-0.44
Stoat,0.05
Saltwater Crocodile,-0.24
Barred Owl Hut,-0.21
Breeding Program,-0.14
Breeding Cooperation,-0.15
Herbivore Management Plan,0.08
Rock Monitor,-0.22
Komodo Dragon,0.06
Compass Jellyfish,-0.01
Red Deer,-0.11
Eurasian Lynx,-0.42
(Domestic) Goat,-0.44
Marine Research Expedition,-0.31
Native Lizards,-0.33
Blue Mountains National Park,0.18
Mediterranean Rainbow Wrasse,-0.02
Reptile Management Plan,-0.19
Llama,-0.29
Sponsorship: Reptiles,-0.36
White Stork,± 0.00
Wolverine,-0.13
Slow Worm,-0.14
Western Green Mamba,-0.22
Farm Cat,-0.5
Reconstruction,0.76
Northern Cassowary,-0.14
European Badger,-0.33
Expert On Australia,-0.17
Northern Giraffe,-0.43
Sloth Bear,-0.37
Broad-snouted Caiman,-0.4
Common Octopus,-0.43
Bolivian Red Howler,-0.47
Humphead Wrasse,0.05
Eurasian Eagle-owl,0.04
Cougar,-0.12
Caracal,-0.36
Green Sea Turtle,-0.47
Release Of Patents,-0.48
European Bison,-0.27
Native Seabirds,-0.31
Platypus,-0.34
Veiled Chameleon,-0.38
Sheep,± 0.00
Frilled Lizard,-0.28
African Spurred Tortoise,-0.54
Sponsorship: Vultures,-0.02
Franchise Business,-0.47
Crested Porcupine,-0.44
European Pond Turtle,-0.4
Emu,-0.98
Zooplankton,-0.75
Vietnamese Pot-bellied Pig,0.02
Marabou,-0.44
Gould's Monitor,-0.55
WAZA Small Animal Program,-0.38`;

    // Parse CSV
    const lines = csvContent.trim().split('\n');
    const data = [];
    
    // Skip header row
    for (let i = 1; i < lines.length; i++) {
        const line = lines[i];
        const columns = parseCSVLine(line);
        data.push(columns);
    }
    
    return data;
}

function parseCSVLine(line) {
    const result = [];
    let current = '';
    let inQuotes = false;
    
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        
        if (char === '"') {
            inQuotes = !inQuotes;
        } else if (char === ',' && !inQuotes) {
            result.push(current.trim());
            current = '';
        } else {
            current += char;
        }
    }
    
    result.push(current.trim());
    return result;
}