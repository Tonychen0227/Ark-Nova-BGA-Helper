(()=>{var C=class{constructor(){this.state={playerNames:{yourName:null,opponentName:null},opponentTrackedCards:[]},this.callbacks=[]}onStateChange(t){this.callbacks.push(t)}notifyStateChange(){this.callbacks.forEach(t=>t(this))}async loadState(){return new Promise(t=>{chrome.storage.local.get("trackerState",r=>{r.trackerState&&(this.state=r.trackerState),t(this.state),this.notifyStateChange()})})}saveState(){chrome.storage.local.set({trackerState:this.state},()=>{this.notifyStateChange()})}updatePlayerNames(t,r){this.state.playerNames={yourName:t,opponentName:r},this.saveState()}addOpponentTrackedCard(t){this.state.opponentTrackedCards.includes(t)||(this.state.opponentTrackedCards.push(t),this.saveState())}removeOpponentTrackedCard(t){let r=this.state.opponentTrackedCards.indexOf(t);r!==-1&&(this.state.opponentTrackedCards.splice(r,1),this.saveState())}clearOpponentTrackedCards(){this.state.opponentTrackedCards=[],this.saveState()}getState(){return this.state}getOpponentName(){return this.state.playerNames.opponentName}getYourName(){return this.state.playerNames.yourName}getOpponentTrackedCards(){return this.state.opponentTrackedCards}},i=new C;function T(){let e=document.createElement("div");e.id="card-tracker-container",e.style.position="fixed",e.style.top="50%",e.style.right="10px",e.style.transform="translateY(65%)",e.style.backgroundColor="#f9f9f9",e.style.border="1px solid #ddd",e.style.borderRadius="10px",e.style.padding="15px",e.style.zIndex="10000",e.style.width="280px",e.style.boxShadow="0 4px 8px rgba(0, 0, 0, 0.2)",e.style.fontFamily="Arial, sans-serif",e.style.fontSize="14px";let t=document.createElement("div");t.style.cursor="move",t.style.backgroundColor="#ddd",t.style.padding="10px",t.style.textAlign="center",t.style.borderBottom="1px solid #ccc",t.style.borderRadius="10px",t.textContent="Card Tracker",e.appendChild(t);let r=document.createElement("div");r.innerHTML=`
    <div id="tracker-list" style="max-height: 250px; overflow-y: auto; border: 1px solid #ddd; border-radius: 8px; padding: 10px; background-color: #fff;">
      <p style="text-align: center; color: #999;">No cards tracked yet.</p>
    </div>
    <div style="margin-top: 15px; display: flex; justify-content: space-between;">
      <button id="add-card-btn" style="
        background-color: #4CAF50;
        color: white;
        border: none;
        border-radius: 5px;
        padding: 8px 12px;
        cursor: pointer;
        font-size: 14px;
      ">
        Add Card
      </button>
      <button id="clear-cards-btn" style="
        background-color: #f44336;
        color: white;
        border: none;
        border-radius: 5px;
        padding: 8px 12px;
        cursor: pointer;
        font-size: 14px;
      ">
        Clear All
      </button>
    </div>
  `,e.appendChild(r),document.body.appendChild(e),Z(e,t);let o=e.querySelector("#add-card-btn"),a=e.querySelector("#tracker-list");o.addEventListener("click",()=>{let s=prompt("Enter card name:");s&&i.addOpponentTrackedCard(s)}),e.querySelector("#clear-cards-btn").addEventListener("click",()=>{i.clearOpponentTrackedCards()})}function R(){let e=i.getOpponentTrackedCards(),t=document.querySelector("#tracker-list");t&&(t.innerHTML="",e.length>0?e.forEach(r=>{let o=document.createElement("div");o.style.display="flex",o.style.justifyContent="space-between",o.style.alignItems="center",o.style.border="1px solid #ddd",o.style.borderRadius="4px",o.style.padding="5px",o.style.marginBottom="5px",o.style.backgroundColor="#f9f9f9";let a=document.createElement("span");a.textContent=r;let n=$();n.addEventListener("click",()=>{i.removeOpponentTrackedCard(r)}),o.appendChild(a),o.appendChild(n),t.appendChild(o)}):t.innerHTML='<p style="text-align: center; color: #666;">No cards tracked yet.</p>')}function Z(e,t){let r=!1,o=0,a=0;t.addEventListener("mousedown",n=>{r=!0;let s=e.getBoundingClientRect();o=n.clientX-s.left,a=n.clientY-s.top,document.body.style.cursor="grabbing"}),document.addEventListener("mousemove",n=>{if(!r)return;let s=n.clientX-o,c=n.clientY-a;e.style.left=`${s}px`,e.style.top=`${c}px`,e.style.transform=""}),document.addEventListener("mouseup",()=>{r&&(r=!1,document.body.style.cursor="default")})}function $(){let e=document.createElement("button");return e.textContent="\xD7",e.style.backgroundColor="white",e.style.color="#f44336",e.style.border="none",e.style.borderRadius="50%",e.style.width="24px",e.style.height="24px",e.style.cursor="pointer",e.style.display="flex",e.style.alignItems="center",e.style.justifyContent="center",e.style.fontWeight="bold",e.style.fontSize="16px",e.style.boxShadow="0 2px 4px rgba(0, 0, 0, 0.2)",e.style.transition="transform 0.2s ease, background-color 0.2s ease",e.addEventListener("mouseenter",()=>{e.style.transform="scale(1.2)",e.style.backgroundColor="#fddcdc"}),e.addEventListener("mouseleave",()=>{e.style.transform="scale(1)",e.style.backgroundColor="transparent"}),e}var S=class{constructor(){this.events={}}subscribe(t,r){this.events[t]||(this.events[t]=[]),this.events[t].push(r)}unsubscribe(t,r){this.events[t]&&(this.events[t]=this.events[t].filter(o=>o!==r))}publish(t,r){console.log("publishing event ",t,r),this.events[t]&&this.events[t].forEach(o=>o(r))}},p=new S;var B="Rock",L="Water",N="Herbivore",w="Bird",M="Primate";var l="DRAW",m="PLAY",x="SKIP",g="START",h="END",E="RESISTANCE";var J=[{regex:/^(.*) is now/,action:x},{regex:/^You draw (.*) from the deck \(scoring cards\)/,action:g},{regex:/^The end of the game: (.*) wins!/,action:h},{regex:/^(.*) takes (.*) in reputation range from the display/,action:l},{regex:/^(.*) snaps (.*) from the display/,action:l},{regex:/^(.*) draws (.*) sponsor/,action:l},{regex:/^(.*) draws 1 .*: (.*)/,action:l},{regex:/keeps 1 scoring card and discard 1 scoring card for resistance effect/,action:E},{regex:/^(.*) keeps (.*?) card/,action:l},{regex:/^(.*) takes (.*?) from the display/,action:l},{regex:/^(.*) plays (.*) for/,action:m},{regex:/^(.*) plays a new conservation project: (.*)/,action:m},{regex:/^(.*) plays (.*)/,action:m}];function Q(e){for(let{regex:t,action:r}of J){let o=e.match(t);if(o){if(r===x)return;if(r===g){p.publish(g);return}if(r===h){p.publish(h);return}if(r===E)return;let a=o[1]?o[1].trim():void 0;(o[2]?o[2].trim():void 0).split(",").forEach(s=>{s=s.trim(),isNaN(s)&&(r===l&&p.publish(l,{playerName:a,cardName:s}),r===m&&p.publish(m,{playerName:a,cardName:s}))});return}}}function O(){let e=document.querySelector("#logs");if(!e)return;new MutationObserver(r=>{r.forEach(o=>{o.addedNodes.length>0&&o.addedNodes.forEach(a=>{if(a.nodeType===Node.ELEMENT_NODE){a.querySelectorAll(".timestamp").forEach(s=>s.remove());let n=a.textContent.trim().replace(/\n|\r/g,"");console.log(n),Q(n)}})})}).observe(e,{childList:!0,subtree:!1})}function I(){let e=document.querySelectorAll(".player-name"),t=e?e[0]:null,r=e?e[1]:null,o=t?t.textContent.trim():null,a=r?r.textContent.trim():null;i.updatePlayerNames(o,a)}function D(e,t=300){let r;return function(...o){clearTimeout(r),r=setTimeout(()=>e.apply(this,o),t)}}function q(){let e=[];document.querySelectorAll("#base-projects-holder .project-holder").forEach(s=>{let c=s.querySelector(".badge-icon");if(c){let d=c.getAttribute("data-type");d&&e.push({type:"BASE",projectType:d})}});function r(s){let c=s.querySelector(".badge-icon"),d=s.querySelector(".icon-partner-zoo"),y=s.querySelector(".icon-release-animal");if(c){let u=c.getAttribute("data-type");u&&(d&&e.push({type:"PROG",projectType:u}),y&&e.push({type:"RELEASE",projectType:u}))}}return document.querySelectorAll("#projects-holder .project-holder").forEach(r),document.querySelectorAll("#cards-pool .project-card").forEach(r),document.querySelectorAll(".player-board-hand .project-card").forEach(r),e}var k={Aquarium:[L],CableCar:[B],Vetenarian:[],MeerkatDen:[N],PenguinPool:[w],BaboonRock:[M]};function G(){let e=document.querySelectorAll(".player-board-inPlay-sponsors"),t=e[0],r=e[1];return{yourBoard:t,opponentBoard:r}}function W(){let{yourBoard:e,opponentBoard:t}=G(),r=e.querySelectorAll(".sponsor-card"),o=[];return r.forEach(a=>{let n=A(a);o.push(n)}),o}function F(){let{yourBoard:e,opponentBoard:t}=G(),r=t.querySelectorAll(".sponsor-card"),o=[];return r.forEach(n=>{let s=A(n);o.push(s)}),e.querySelectorAll(".sponsor-card").forEach(n=>{let s=A(n);o.push(s)}),o}function A(e){let r=(e.id||"").match(/^card-[^_]+_(.+)$/);return r?r[1]:null}function j(){let e=[];return F().forEach(r=>{r in k&&(e=[...e,...k[r]])}),e}function v(e){console.log(e);let t=e.querySelector(".ark-card-top-right");if(!t)return[];let r=t.querySelectorAll(".badge-icon"),o=new Set(Array.from(r).map(n=>n.getAttribute("data-type"))),a=e.querySelector(".ark-card-top-left");if(a){let n=a.querySelector(".icon-enclosure-regular-water, .icon-enclosure-regular-water-water, .icon-enclosure-regular-rock, .icon-enclosure-regular-rock-rock");n&&(n.classList.contains("icon-enclosure-regular-water")&&o.add("Water"),n.classList.contains("icon-enclosure-regular-water-water")&&o.add("Water"),n.classList.contains("icon-enclosure-regular-rock")&&o.add("Rock"),n.classList.contains("icon-enclosure-regular-rock-rock")&&o.add("Rock"))}return Array.from(o)}var f=null;function X(){if(f)return f;let e=_();return f=new Map,e.forEach((t,r)=>{let o=t[0],a=t[1];if(o&&a){let n=a.replace(/^\+\s*/,"").trim();f.set(o,n)}}),f}function H(e){return X().get(e)||void 0}function _(){let t=`Card,Delta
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
Malayan Tapir,\xB1 0.00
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
White Stork,\xB1 0.00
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
Sheep,\xB1 0.00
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
WAZA Small Animal Program,-0.38`.trim().split(`
`),r=[];for(let o=1;o<t.length;o++){let a=t[o],n=ee(a);r.push(n)}return r}function ee(e){let t=[],r="",o=!1;for(let a=0;a<e.length;a++){let n=e[a];n==='"'?o=!o:n===","&&!o?(t.push(r.trim()),r=""):r+=n}return t.push(r.trim()),t}function te(e,t){let r=v(e),o=[];for(let a of t)r.includes(a.projectType)&&o.push(a);return o}function re(e,t){let r=v(e),o=[];for(let a of t)r.includes(a)&&o.push({type:"SPONSOR"});return o}function oe(e,t){[".card-pool-folder .ark-card",".player-board-hand .ark-card"].forEach(o=>{document.querySelectorAll(o).forEach(n=>{if(n.getAttribute("data-unmarked")==="true")return;let s=te(n,e),c=re(n,t),d=[...s,...c],y=n.querySelector(".ark-card-title")?.textContent?.trim()||"Unknown Card",u=H(y);console.log(`Card: ${y} with ELO Delta ${u?`${u}`:" (No Elo data)"}`),ne(n,d,u)})})}function ne(e,t,r){let o=e.querySelector(".tag-container");if(o&&o.remove(),ie(e),le(e),o=document.createElement("div"),o.className="tag-container",o.style.position="absolute",o.style.top="50%",o.style.left="50%",o.style.transform="translate(-50%, -50%)",o.style.display="flex",o.style.flexDirection="column",o.style.alignItems="center",e.style.position="relative",e.appendChild(o),t.forEach(a=>{let n=ae(a.type,a.type);o.appendChild(n)}),r!==void 0){let a=se(r);o.appendChild(a)}}var z={DEFAULT:"#9E9E9E",BASE:"#4CAF50",RELEASE:"#FF0000",PROG:"#FFA500",SPONSOR:"#0000FF"};function ae(e,t){let r=z[t]||z.DEFAULT,o=document.createElement("div");return o.textContent=e,o.className="tag-container-badge-matching-project",o.style.backgroundColor=r,o.style.color="white",o.style.borderRadius="12px",o.style.padding="5px 10px",o.style.marginBottom="4px",o.style.fontSize="14px",o.style.fontWeight="bold",o.style.boxShadow="0 2px 4px rgba(0, 0, 0, 0.2)",o.style.pointerEvents="none",o}function se(e){let t="#9E9E9E";e>0?t="#4CAF50":e<0?t="#FF0000":t="#9E9E9E";let r=document.createElement("div");return r.textContent=`${e>0?"+":""}${e}`,r.className="tag-container-card-elo",r.style.backgroundColor=t,r.style.color="white",r.style.borderRadius="12px",r.style.padding="5px 10px",r.style.marginBottom="4px",r.style.fontSize="10px",r.style.fontWeight="bold",r.style.boxShadow="0 2px 4px rgba(0, 0, 0, 0.2)",r.style.pointerEvents="none",r}function P(){let e=q(),t=j();oe(e,t)}function V(){["#cards-pool",".player-board-hand"].forEach(r=>{let o=document.querySelector(r);if(o){let a=D(()=>{n.disconnect(),P(),setTimeout(()=>{n.observe(o,{childList:!0,subtree:!0})},300)}),n=new MutationObserver(s=>{s.filter(d=>{let y=d.target.classList.contains("card-overlay"),u=d.target.classList.contains("tag-container"),U=d.target.classList.contains("tag-container-badge");return!(y||u||U)}).length>0&&a()});n.observe(o,{childList:!0,subtree:!0})}}),[".player-board-cards"].forEach(r=>{let o=document.querySelector(r);o&&new MutationObserver(n=>{n.forEach(s=>{s.addedNodes.length>0&&s.addedNodes.forEach(c=>{c.classList&&c.classList.contains("ark-card")&&Y(c)})})}).observe(o,{childList:!0,subtree:!0})})}function ie(e){if(e.querySelector(".card-overlay"))return;e.style.position="relative";let t=document.createElement("div");t.className="card-overlay",t.style.position="absolute",t.style.top="0",t.style.left="0",t.style.right="0",t.style.bottom="0",t.style.border="3px solid yellow",t.style.pointerEvents="none",t.style.borderRadius="inherit",t.style.boxSizing="border-box",e.appendChild(t)}function ce(e){let t=e.querySelector(".card-overlay");if(t)t.remove();else return}function le(e){let t=e.querySelector(".unmark-button");t||(t=document.createElement("button"),t.textContent="\xD7",t.className="unmark-button",t.style.position="absolute",t.style.top="30%",t.style.right="10px",t.style.transform="translateY(-50%)",t.style.backgroundColor="Orange",t.style.color="white",t.style.border="none",t.style.borderRadius="50%",t.style.width="20px",t.style.height="20px",t.style.display="flex",t.style.alignItems="center",t.style.justifyContent="center",t.style.fontSize="16px",t.style.cursor="pointer",t.style.boxShadow="0 2px 4px rgba(0, 0, 0, 0.2)",t.style.zIndex="1000",t.addEventListener("click",r=>{r.stopPropagation(),pe(e)}),e.appendChild(t))}function de(e){let t=e.querySelector(".unmark-button");if(t)t.remove();else return}function pe(e){Y(e),e.setAttribute("data-unmarked","true")}function Y(e){let t=e.querySelector(".tag-container");t&&t.remove(),ce(e),de(e)}var b=class{constructor(){p.subscribe(l,this.handleCardDrawn.bind(this)),p.subscribe(m,this.handleCardPlayed.bind(this)),p.subscribe(g,this.handleGameStart.bind(this)),p.subscribe(h,this.handleGameEnd.bind(this))}handleCardDrawn({playerName:t,cardName:r}){t===i.getOpponentName()&&i.addOpponentTrackedCard(r)}handleCardPlayed({playerName:t,cardName:r}){t===i.getOpponentName()&&i.removeOpponentTrackedCard(r)}handleGameStart(){i.clearOpponentTrackedCards()}handleGameEnd(){i.clearOpponentTrackedCards()}};function K(){i.loadState(),i.onStateChange(R),cardTracker=new b,T(),setTimeout(()=>{I(),console.log("Hello world2!"),P(),O(),V(),W()},1e3)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>{K(i)}):K(i);})();
//# sourceMappingURL=bundledContent.js.map
