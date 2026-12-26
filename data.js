/* Debnath Studio: the projects of this site, one block each.
   s: address, t: title, ty: type, l: place, c: country, y: year, sz: size, sum: one line, ch: challenge, ap: approach, ou: outcome, m: three figures, tl: timeline */
const DISC={L:{n:"Landscape planning",col:"#6FD0A0",blurb:"Parks, coastlines, campuses and gardens. Water, soil and climate come first, so the land cools the city, takes in floods and grows richer with time.",stat:[["20", "Landscapes to walk through"]]}};
const P=[
{"s": "ribbon-park", "t": "Ribbon Park", "d": "L", "ty": "Public park · Rail reuse", "l": "Utrecht", "c": "Netherlands", "y": 2024, "st": "Study project", "cl": "", "sz": "7.5 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A 2.4-kilometre linear park built on a decommissioned rail line.",
 "ch": "A fenced rail corridor dividing four neighbourhoods, in the hottest, least green part of the city.",
 "ap": "We kept the ballast and rails as planting beds, cut openings every 200 metres and threaded a stormwater channel through the length of the park so rain becomes a feature.",
 "ou": "Summer street temperatures along the park fell by about three degrees, and the park is used by around 6,000 people a day.",
 "m": [["7.5 ha", "Park area"], ["1,900", "Trees planted"], ["−3 °C", "Summer street temperature"]], "tl": [["2019", "Community workshops"], ["2020", "Design"], ["2022–23", "Construction"], ["2024", "Opening"]], "sc": ["Landscape design", "Stormwater design", "Community engagement"], "aw": null, "h": 1532015812, "del": ["Ecology report", "Path and access plan", "Landscape strategy", "Detail drawings 1:10", "Planting schedule", "Seasonal palette", "Planting plan 1:200", "Visualisations ×10", "Hydrology study"]},

{"s": "saltmarsh-coastal-park", "t": "Saltmarsh Coastal Park", "d": "L", "ty": "Coastal landscape · Flood defence", "l": "Esbjerg", "c": "Denmark", "y": 2025, "st": "Study project", "cl": "", "sz": "120 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A 120-hectare coastal park that protects a town and lets the marsh migrate inland.",
 "ch": "Rising seas and storm surges threatened the town, and a hard sea wall would have destroyed the marsh.",
 "ap": "A soft landscape of dunes, raised paths and tidal lagoons absorbs surge energy. The marsh is allowed to migrate inland over time, and boardwalks keep people close to the birds.",
 "ou": "The park protects 3,400 homes and has become a regional bird-watching destination.",
 "m": [["120 ha", "Landscape delivered"], ["3,400", "Homes protected"], ["210", "Bird species recorded"]], "tl": [["2020", "Coastal study"], ["2021", "Design"], ["2022–24", "Construction"], ["2025", "Opening"]], "sc": ["Landscape design", "Flood strategy", "Ecology"], "aw": null, "h": 4107096605, "del": ["Seasonal palette", "Planting schedule", "Planting plan 1:200", "Ecology report", "Visualisations ×10", "Hydrology study", "Detail drawings 1:10", "Path and access plan", "Sections 1:100"]},

{"s": "tagus-promenade", "t": "Tagus Promenade", "d": "L", "ty": "Waterfront · Promenade", "l": "Lisbon", "c": "Portugal", "y": 2023, "st": "Study project", "cl": "", "sz": "3.2 km", "tm": "S. Debnath", "sh": 10,
 "sum": "A 3.2-kilometre waterfront promenade with a slender cable-stayed footbridge.",
 "ch": "A working port edge with no public access and a flood plain that is under water several times a year.",
 "ap": "We raised the promenade in two levels. The lower level floods safely, the upper stays dry, and a footbridge carries people over the last rail crossing.",
 "ou": "The promenade attracts about 12,000 visitors on a summer weekend.",
 "m": [["3.2 km", "New public waterfront"], ["2", "Flood-adaptive levels"], ["12,000", "Weekend visitors"]], "tl": [["2019", "Concept"], ["2020", "Design"], ["2021–23", "Construction"], ["2023", "Opening"]], "sc": ["Landscape design", "Bridge design", "Flood strategy"], "aw": null, "h": 3323315925, "del": ["Detail drawings 1:10", "Visualisations ×10", "Ecology report", "Landscape strategy", "Seasonal palette", "Maintenance plan", "Path and access plan", "Hydrology study", "Planting schedule"]},

{"s": "birchwood-campus", "t": "Birchwood Campus Landscape", "d": "L", "ty": "Campus landscape · University", "l": "Lund", "c": "Sweden", "y": 2023, "st": "Study project", "cl": "", "sz": "18 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A walkable campus landscape that replaced surface car parks with birch groves and rain gardens.",
 "ch": "Three car parks and no shared open space across eighteen hectares.",
 "ap": "We moved parking to the edge, planted birch groves along new paths and built a chain of rain gardens that clean and store stormwater.",
 "ou": "The campus gained twenty new meeting places, and rain-garden storage handles a one-in-fifty-year storm.",
 "m": [["18 ha", "Campus landscape"], ["2,300", "Birch and native trees"], ["−90%", "Surface parking"]], "tl": [["2020", "Landscape framework"], ["2021", "Design"], ["2022", "Construction"], ["2023", "Completed"]], "sc": ["Landscape design", "Stormwater design", "Wayfinding"], "aw": null, "h": 36558014, "del": ["Planting schedule", "Seasonal palette", "Planting plan 1:200", "Detail drawings 1:10", "Topography model", "Visualisations ×10", "Hydrology study", "Sections 1:100", "Maintenance plan"]},

{"s": "zealand-wetlands", "t": "Zealand Wetlands", "d": "L", "ty": "Ecological restoration plan", "l": "Zealand", "c": "Denmark", "y": 2026, "st": "Study project", "cl": "", "sz": "640 ha", "tm": "S. Debnath", "sh": 7,
 "sum": "A restoration plan returning 640 hectares of drained farmland to wetland.",
 "ch": "Drained peat soils were releasing carbon and nothing was left of the original marsh.",
 "ap": "We re-wetted the soil in stages, rebuilt meandering channels and designed visitor routes that stay out of the nesting areas.",
 "ou": "The first 220 hectares are re-wetted and already hold more than 90 species of breeding birds.",
 "m": [["640 ha", "Wetland restored"], ["220 ha", "Already re-wetted"], ["−18,000 t", "CO₂e a year when complete"]], "tl": [["2024", "Baseline survey"], ["2025", "Restoration plan"], ["2026", "Phase 1 delivery"], ["2030", "Completion"]], "sc": ["Ecological planning", "Hydrology", "Public access"], "aw": null, "h": 4247097431, "del": ["Visualisations ×10", "Path and access plan", "Planting plan 1:200", "Hydrology study", "Detail drawings 1:10", "Sections 1:100", "Planting schedule", "Maintenance plan", "Seasonal palette"]},

{"s": "hillside-terraces", "t": "Hillside Terraces Park", "d": "L", "ty": "Terraced park · Public garden", "l": "Porto", "c": "Portugal", "y": 2022, "st": "Study project", "cl": "", "sz": "4 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A terraced public garden that turns a steep derelict hillside into a stair of rooms.",
 "ch": "A forty-metre slope above the river that was fenced off, eroding and unsafe.",
 "ap": "We stabilised the slope with stone terraces, planted each as a different garden and added a lift and zigzag path so the hill is open to everyone.",
 "ou": "The park is among the most visited green spaces in the city and is fully step-free.",
 "m": [["4 ha", "Park area"], ["11", "Garden terraces"], ["100%", "Step-free access"]], "tl": [["2018", "Slope survey"], ["2019", "Design"], ["2020–22", "Construction"], ["2022", "Opening"]], "sc": ["Landscape design", "Slope engineering", "Planting"], "aw": null, "h": 3942365411, "del": ["Visualisations ×10", "Planting plan 1:200", "Landscape strategy", "Ecology report", "Planting schedule", "Topography model", "Seasonal palette", "Hydrology study", "Detail drawings 1:10"]},

{"s": "river-meadows", "t": "River Meadows", "d": "L", "ty": "Floodplain park", "l": "Zealand", "c": "Denmark", "y": 2023, "st": "Study project", "cl": "", "sz": "85 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A floodplain park that stores flood water and doubles as a nature reserve.",
 "ch": "A river that flooded the town every few years.",
 "ap": "We lowered meadow terraces, reconnected old channels and built raised paths.",
 "ou": "The park stores 400,000 cubic metres of flood water and protects 1,100 homes.",
 "m": [["400,000 m³", "Flood storage"], ["85 ha", "Park"], ["1,100", "Homes protected"]], "tl": [[2019, "Brief and feasibility"], [2020, "Design"], ["2021–2022", "Delivery"], [2023, "Completion"]], "sc": ["Maintenance planning", "Community engagement", "Stormwater design"], "aw": null, "h": 3107295522, "del": ["Hydrology study", "Landscape strategy", "Sections 1:100", "Seasonal palette", "Path and access plan", "Maintenance plan", "Planting plan 1:200", "Planting schedule", "Ecology report"]},

{"s": "pine-coast-trail", "t": "Pine Coast Trail", "d": "L", "ty": "Coastal trail", "l": "Skåne", "c": "Sweden", "y": 2024, "st": "Study project", "cl": "", "sz": "48 km", "tm": "S. Debnath", "sh": 10,
 "sum": "A 48-kilometre coastal trail through dunes and pine forest.",
 "ch": "Erosion and trampling threatened the dunes.",
 "ap": "We raised boardwalks over fragile sections and rerouted the trail inland where dunes are shifting.",
 "ou": "Dune loss stopped and visitors rose by thirty percent.",
 "m": [["48 km", "Trail"], ["+30%", "Visitors"], ["0", "New dune erosion"]], "tl": [[2020, "Brief and feasibility"], [2021, "Design"], ["2022–2023", "Delivery"], [2024, "Completion"]], "sc": ["Public access", "Community engagement", "Landscape design"], "aw": null, "h": 2332287949, "del": ["Topography model", "Seasonal palette", "Visualisations ×10", "Landscape strategy", "Maintenance plan", "Detail drawings 1:10", "Planting schedule", "Planting plan 1:200", "Sections 1:100"]},

{"s": "courtyard-gardens", "t": "Courtyard Gardens", "d": "L", "ty": "Housing landscapes", "l": "Copenhagen", "c": "Denmark", "y": 2022, "st": "Study project", "cl": "", "sz": "3.4 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "Shared gardens for 600 homes that handle their own rain.",
 "ch": "Paved courtyards that flooded in every storm.",
 "ap": "We replaced asphalt with planted swales, play terraces and communal growing beds.",
 "ou": "Courtyards no longer flood and residents run their own gardening club.",
 "m": [["600", "Homes served"], ["−70%", "Paved area"], ["1,200 m²", "Growing beds"]], "tl": [[2018, "Brief and feasibility"], [2019, "Design"], ["2020–2021", "Delivery"], [2022, "Completion"]], "sc": ["Hydrology", "Stormwater design", "Public access"], "aw": null, "h": 3047708131, "del": ["Maintenance plan", "Ecology report", "Detail drawings 1:10", "Hydrology study", "Landscape strategy", "Visualisations ×10", "Planting plan 1:200", "Topography model", "Seasonal palette"]},

{"s": "school-forest", "t": "School Forest", "d": "L", "ty": "Schoolyard rewilding", "l": "Malmö", "c": "Sweden", "y": 2023, "st": "Study project", "cl": "", "sz": "1.8 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A rewilded schoolyard that became a small forest.",
 "ch": "A tarmac yard with no shade or play value.",
 "ap": "We broke up the asphalt, planted native trees and built log and boulder play.",
 "ou": "Pupils spend more time outdoors and summer yard temperatures fell by six degrees.",
 "m": [["1.8 ha", "Yard"], ["−6 °C", "Summer temperature"], ["420", "Trees planted"]], "tl": [[2019, "Brief and feasibility"], [2020, "Design"], ["2021–2022", "Delivery"], [2023, "Completion"]], "sc": ["Community engagement", "Public access", "Stormwater design"], "aw": null, "h": 3166215333, "del": ["Landscape strategy", "Topography model", "Detail drawings 1:10", "Planting plan 1:200", "Sections 1:100", "Planting schedule", "Visualisations ×10", "Maintenance plan", "Hydrology study"]},

{"s": "tagus-saltpans", "t": "Tagus Saltpans", "d": "L", "ty": "Salt pan restoration", "l": "Lisbon", "c": "Portugal", "y": 2025, "st": "Study project", "cl": "", "sz": "210 ha", "tm": "S. Debnath", "sh": 7,
 "sum": "A restoration plan for historic salt pans and their birdlife.",
 "ch": "Abandoned pans silting up and losing their wetland birds.",
 "ap": "We re-opened sluices, rebuilt dykes and designed low-impact visitor routes.",
 "ou": "Flamingos returned and the salt harvest restarted.",
 "m": [["210 ha", "Restored"], ["16,000", "Birds counted"], ["1", "Salt harvest restarted"]], "tl": [[2021, "Brief and feasibility"], [2022, "Design"], ["2023–2024", "Delivery"], [2025, "Completion"]], "sc": ["Maintenance planning", "Hydrology", "Public access"], "aw": null, "h": 1336261650, "del": ["Planting schedule", "Sections 1:100", "Planting plan 1:200", "Landscape strategy", "Detail drawings 1:10", "Visualisations ×10", "Seasonal palette", "Hydrology study", "Maintenance plan"]},

{"s": "urban-orchard", "t": "Urban Orchard", "d": "L", "ty": "Community orchard", "l": "Rotterdam", "c": "Netherlands", "y": 2021, "st": "Study project", "cl": "", "sz": "1.2 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A community orchard on a former car park.",
 "ch": "A neglected car park in a dense district.",
 "ap": "We lifted the asphalt, planted 300 fruit trees and built a shared kitchen pavilion.",
 "ou": "The orchard supplies a weekly food market run by residents.",
 "m": [["300", "Fruit trees"], ["1.2 ha", "Site"], ["120", "Volunteer gardeners"]], "tl": [[2017, "Brief and feasibility"], [2018, "Design"], ["2019–2020", "Delivery"], [2021, "Completion"]], "sc": ["Public access", "Ecology", "Maintenance planning"], "aw": null, "h": 4026657241, "del": ["Topography model", "Landscape strategy", "Ecology report", "Sections 1:100", "Detail drawings 1:10", "Visualisations ×10", "Maintenance plan", "Planting schedule", "Path and access plan"]},

{"s": "quarry-garden", "t": "Quarry Garden", "d": "L", "ty": "Quarry reclamation", "l": "Braga", "c": "Portugal", "y": 2024, "st": "Study project", "cl": "", "sz": "14 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A public garden in a former granite quarry.",
 "ch": "Sheer pits, no soil and unsafe edges.",
 "ap": "We made terraces of salvaged stone, filled soil pockets for planting and secured walkable edges.",
 "ou": "The quarry opened as a public garden with 70,000 visitors a year.",
 "m": [["14 ha", "Garden"], ["70,000", "Visitors a year"], ["100%", "Local stone reused"]], "tl": [[2020, "Brief and feasibility"], [2021, "Design"], ["2022–2023", "Delivery"], [2024, "Completion"]], "sc": ["Public access", "Ecology", "Landscape design"], "aw": null, "h": 534502557, "del": ["Path and access plan", "Topography model", "Visualisations ×10", "Ecology report", "Detail drawings 1:10", "Planting plan 1:200", "Seasonal palette", "Sections 1:100", "Landscape strategy"]},

{"s": "cloister-garden", "t": "Cloister Garden", "d": "L", "ty": "Heritage garden", "l": "Porto", "c": "Portugal", "y": 2022, "st": "Study project", "cl": "", "sz": "0.6 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A restored cloister garden with water rills and medicinal planting.",
 "ch": "A forgotten garden behind a convent.",
 "ap": "We reinstated the water rills, replanted medicinal herbs from archive plans and made the garden step-free.",
 "ou": "The garden is open to the public three days a week.",
 "m": [["0.6 ha", "Garden"], ["64", "Medicinal species"], ["3", "Public days a week"]], "tl": [[2018, "Brief and feasibility"], [2019, "Design"], ["2020–2021", "Delivery"], [2022, "Completion"]], "sc": ["Public access", "Hydrology", "Planting design"], "aw": null, "h": 468265568, "del": ["Path and access plan", "Sections 1:100", "Planting schedule", "Hydrology study", "Topography model", "Planting plan 1:200", "Ecology report", "Visualisations ×10", "Seasonal palette"]},

{"s": "canal-promenade", "t": "Canal Promenade", "d": "L", "ty": "Canal edge", "l": "Amsterdam", "c": "Netherlands", "y": 2023, "st": "Study project", "cl": "", "sz": "2.4 km", "tm": "S. Debnath", "sh": 10,
 "sum": "A planted promenade along a working canal.",
 "ch": "A concrete quay with no access to the water.",
 "ap": "We cut steps into the quay, added floating planted islands and a continuous cycle path.",
 "ou": "The canal is cleaner and swimming is now permitted in summer.",
 "m": [["2.4 km", "Promenade"], ["14", "Floating islands"], ["Yes", "Swimming permitted"]], "tl": [[2019, "Brief and feasibility"], [2020, "Design"], ["2021–2022", "Delivery"], [2023, "Completion"]], "sc": ["Community engagement", "Public access", "Planting design"], "aw": null, "h": 1276867002, "del": ["Landscape strategy", "Visualisations ×10", "Sections 1:100", "Planting schedule", "Hydrology study", "Seasonal palette", "Path and access plan", "Planting plan 1:200", "Detail drawings 1:10"]},

{"s": "dune-heath", "t": "Dune Heath", "d": "L", "ty": "Dune heath restoration", "l": "Esbjerg", "c": "Denmark", "y": 2024, "st": "Study project", "cl": "", "sz": "180 ha", "tm": "S. Debnath", "sh": 7,
 "sum": "A restoration of coastal heath after decades of plantation forestry.",
 "ch": "Pine plantations had replaced rare dune heath.",
 "ap": "We removed non-native pines, re-exposed sand and introduced grazing.",
 "ou": "Rare heath plants and sand lizards have returned.",
 "m": [["180 ha", "Heath restored"], ["12", "Rare species returned"], ["85%", "Pine removed"]], "tl": [[2020, "Brief and feasibility"], [2021, "Design"], ["2022–2023", "Delivery"], [2024, "Completion"]], "sc": ["Stormwater design", "Community engagement", "Maintenance planning"], "aw": null, "h": 757955060, "del": ["Path and access plan", "Planting schedule", "Visualisations ×10", "Planting plan 1:200", "Seasonal palette", "Ecology report", "Sections 1:100", "Landscape strategy", "Topography model"]},

{"s": "rooftop-meadow", "t": "Rooftop Meadow", "d": "L", "ty": "Rooftop landscapes", "l": "Gothenburg", "c": "Sweden", "y": 2022, "st": "Study project", "cl": "", "sz": "2.6 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A network of rooftop meadows over a new city district.",
 "ch": "Dense blocks with no ground-level green space.",
 "ap": "We designed shallow meadow roofs, stitched by bridges, with beehives and rainwater storage.",
 "ou": "The roofs absorb sixty percent of rainfall and host forty species of pollinators.",
 "m": [["2.6 ha", "Green roofs"], ["60%", "Rainfall absorbed"], ["40", "Pollinator species"]], "tl": [[2018, "Brief and feasibility"], [2019, "Design"], ["2020–2021", "Delivery"], [2022, "Completion"]], "sc": ["Maintenance planning", "Stormwater design", "Hydrology"], "aw": null, "h": 1914629660, "del": ["Hydrology study", "Planting schedule", "Ecology report", "Detail drawings 1:10", "Path and access plan", "Landscape strategy", "Seasonal palette", "Planting plan 1:200", "Topography model"]},

{"s": "cemetery-park", "t": "Cemetery Park", "d": "L", "ty": "Cemetery landscape", "l": "Aarhus", "c": "Denmark", "y": 2025, "st": "Study project", "cl": "", "sz": "9 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A cemetery redesigned as a quiet public park.",
 "ch": "A rigid layout with few visitors.",
 "ap": "We softened the grid with meadow, birch groves and benches, and opened new gates to the street.",
 "ou": "Daily visitors doubled and the park is a refuge in the city.",
 "m": [["9 ha", "Park"], ["2×", "Daily visitors"], ["5", "New gates"]], "tl": [[2021, "Brief and feasibility"], [2022, "Design"], ["2023–2024", "Delivery"], [2025, "Completion"]], "sc": ["Planting design", "Public access", "Ecology"], "aw": null, "h": 1178196828, "del": ["Planting plan 1:200", "Path and access plan", "Detail drawings 1:10", "Seasonal palette", "Topography model", "Planting schedule", "Landscape strategy", "Maintenance plan", "Hydrology study"]},

{"s": "lake-ring", "t": "Lake Ring", "d": "L", "ty": "Lakeside park", "l": "Lund", "c": "Sweden", "y": 2021, "st": "Study project", "cl": "", "sz": "22 ha", "tm": "S. Debnath", "sh": 9,
 "sum": "A ring of paths and wetlands around an urban lake.",
 "ch": "Polluted water and a lake that nobody used.",
 "ap": "We built reed beds, a boardwalk ring and swimming platforms.",
 "ou": "The lake is now clean enough to swim in.",
 "m": [["22 ha", "Park"], ["4.2 km", "Ring path"], ["Bathing", "Water quality"]], "tl": [[2017, "Brief and feasibility"], [2018, "Design"], ["2019–2020", "Delivery"], [2021, "Completion"]], "sc": ["Landscape design", "Stormwater design", "Community engagement"], "aw": null, "h": 4144209759, "del": ["Sections 1:100", "Path and access plan", "Seasonal palette", "Planting schedule", "Topography model", "Maintenance plan", "Landscape strategy", "Hydrology study", "Planting plan 1:200"]},

{"s": "green-corridors", "t": "Skåne Green Network", "d": "L", "ty": "Ecological network plan", "l": "Skåne", "c": "Sweden", "y": 2026, "st": "Study project", "cl": "", "sz": "3,400 ha", "tm": "S. Debnath", "sh": 7,
 "sum": "A regional ecological network of green corridors linking forests, coast and farmland.",
 "ch": "Fragmented habitats and nowhere for species to move.",
 "ap": "We mapped species routes, designed 26 corridors and negotiated partnerships with farmers.",
 "ou": "The first twelve corridors are funded.",
 "m": [["26", "Corridors"], ["3,400 ha", "Network"], ["12", "Funded"]], "tl": [[2023, "Brief and study"], [2024, "Design"], [2026, "First phase"], [2029, "Completion"]], "sc": ["Stormwater design", "Community engagement", "Landscape design"], "aw": null, "h": 326769682, "del": ["Detail drawings 1:10", "Hydrology study", "Seasonal palette", "Ecology report", "Path and access plan", "Planting schedule", "Visualisations ×10", "Maintenance plan", "Topography model"]}
];
const BY=Object.fromEntries(P.map(p=>[p.s,p]));
const FEAT=["ribbon-park", "saltmarsh-coastal-park", "hillside-terraces", "tagus-promenade", "cemetery-park", "ribbon-park"];
const TEAM=[{id:'founder',k:'S. Debnath',i:AL_SITE.founder.name[0],n:AL_SITE.founder.name,r:AL_SITE.founder.role,focus:AL_SITE.founder.focus,bio:AL_SITE.founder.bio}];
const ARTS=[
 {
  "id": "site",
  "cat": "Site notes",
  "date": "04 Oct 2026",
  "min": 4,
  "t": "A month on the ground before the first sketch",
  "ex": "Our site-first method, and the small observation that decided the plan for Fold House.",
  "body": [
   "We spend a month on every site before designing. We walk it at dawn and dusk, note where water collects, where people cut corners and where the wind turns.",
   "At Fold House the observation that decided the plan was a sun patch that crossed the clearing at eleven.",
   "Those small things are free to notice and expensive to discover late. They are also why a building can seem to belong where it is."
  ],
  "rel": [
   "ribbon-park",
   "saltmarsh-coastal-park"
  ]
 }
];
const PROCESS=[
 [
  "01",
  "Site and brief",
  "A month on the ground: sun, water, wind, walking routes. We set a carbon baseline before the first sketch."
 ],
 [
  "02",
  "Concept and model",
  "Physical models at 1:200, daylight and energy studies. We test five ideas and keep the one that survives."
 ],
 [
  "03",
  "Detail and code",
  "Full-scale mock-ups, material samples and, for plans, a design code that protects the idea after we leave."
 ],
 [
  "04",
  "Build and return",
  "We supervise on site and come back after the first winter to see how the place actually behaves."
 ]
];
