const lenses = ["All", "UX Design", "Technology", "User", "Business"];
const stages = ["Observe", "Reflect", "Make"];
const processStates = [
  { id: "planned", label: "Gepland" },
  { id: "adjustment", label: "Bijsturing" },
];

const flagColors = ["#9d4edd", "#ff70a6", "#06d6a0", "#339af0"];

const defaultActivityConnections = {
  strategy: [
    { from: { type: "hill", id: "strategy-hill-2" }, to: { id: "strategy-act-1", stage: "Reflect" } },
    { from: { id: "strategy-act-1", stage: "Reflect" }, to: { id: "strategy-artifact-team-canvas", stage: "Make" } },
    { from: { id: "strategy-act-1", stage: "Reflect" }, to: { id: "strategy-act-3", stage: "Observe" } },
    { from: { id: "strategy-act-3", stage: "Observe" }, to: { id: "strategy-artifact-literatuurstudie", stage: "Make" } },
    { from: { id: "strategy-artifact-literatuurstudie", stage: "Make" }, to: { id: "strategy-act-9", stage: "Reflect" } },
    { from: { id: "strategy-act-6", stage: "Observe" }, to: { id: "strategy-act-4", stage: "Observe" } },
    { from: { id: "strategy-act-4", stage: "Observe" }, to: { id: "strategy-act-7", stage: "Observe" } },
    { from: { id: "strategy-act-4", stage: "Observe" }, to: { id: "strategy-act-5", stage: "Reflect" } },
    { from: { id: "strategy-act-5", stage: "Reflect" }, to: { id: "strategy-artifact-empathy-maps", stage: "Make" } },
    { from: { id: "strategy-act-2", stage: "Reflect" }, to: { id: "strategy-act-8", stage: "Reflect" } },
    { from: { id: "strategy-act-2", stage: "Reflect" }, to: { id: "strategy-artifact-ucdc", stage: "Make" } },
    { from: { id: "strategy-act-8", stage: "Reflect" }, to: { id: "strategy-artifact-product-definition", stage: "Make" } },
    { from: { id: "strategy-act-9", stage: "Reflect" }, to: { type: "playback" } },
    { from: { id: "strategy-act-3", stage: "Observe" }, to: { type: "playback" } },
    { from: { id: "strategy-act-8", stage: "Reflect" }, to: { type: "playback" } }
  ],
  concept: [
    { from: { type: "hill", id: "concept-hill-1" }, to: { id: "concept-act-1a", stage: "Observe" } },
    { from: { type: "hill", id: "concept-hill-2" }, to: { id: "concept-act-1b", stage: "Observe" } },
    { from: { type: "hill", id: "concept-hill-3" }, to: { id: "concept-act-1c", stage: "Observe" } },
    { from: { id: "concept-act-1a", stage: "Observe" }, to: { id: "concept-act-2a", stage: "Reflect" } },
    { from: { id: "concept-act-1b", stage: "Observe" }, to: { id: "concept-act-2b", stage: "Reflect" } },
    { from: { id: "concept-act-1c", stage: "Observe" }, to: { id: "concept-act-2c", stage: "Reflect" } },
    { from: { id: "concept-act-2a", stage: "Reflect" }, to: { id: "concept-artifact-ideeen-1", stage: "Make" } },
    { from: { id: "concept-act-2b", stage: "Reflect" }, to: { id: "concept-artifact-ideeen-2", stage: "Make" } },
    { from: { id: "concept-act-2c", stage: "Reflect" }, to: { id: "concept-artifact-ideeen-3", stage: "Make" } },
    { from: { id: "concept-act-2a", stage: "Reflect" }, to: { id: "concept-artifact-poster-speelse-blokkade", stage: "Make" } },
    { from: { id: "concept-act-2b", stage: "Reflect" }, to: { id: "concept-artifact-poster-cognitieve-coupe", stage: "Make" } },
    { from: { id: "concept-act-2c", stage: "Reflect" }, to: { id: "concept-artifact-poster-bouw-eerst", stage: "Make" } },
    { from: { id: "concept-artifact-poster-speelse-blokkade", stage: "Make" }, to: { id: "concept-act-3", stage: "Reflect" } },
    { from: { id: "concept-artifact-poster-cognitieve-coupe", stage: "Make" }, to: { id: "concept-act-3", stage: "Reflect" } },
    { from: { id: "concept-artifact-poster-bouw-eerst", stage: "Make" }, to: { id: "concept-act-3", stage: "Reflect" } },
    { from: { id: "concept-act-3", stage: "Reflect" }, to: { id: "concept-act-5", stage: "Reflect" } },
    { from: { id: "concept-act-5", stage: "Reflect" }, to: { type: "playback" } }
  ],
  structure: [
    { from: { type: "hill", id: "structure-hill-1" }, to: { id: "structure-act-2", stage: "Reflect" } },
    { from: { type: "hill", id: "structure-hill-2" }, to: { id: "structure-act-2", stage: "Reflect" } },
    { from: { id: "structure-act-1", stage: "Make" }, to: { id: "structure-artifact-content-inventory", stage: "Make" } },
    { from: { id: "structure-act-1", stage: "Make" }, to: { id: "structure-act-2", stage: "Reflect" } },
    { from: { id: "structure-act-2", stage: "Reflect" }, to: { id: "structure-act-3", stage: "Make" } },
    { from: { id: "structure-act-3", stage: "Make" }, to: { id: "structure-artifact-user-flow", stage: "Make" } },
    { from: { id: "structure-act-3", stage: "Make" }, to: { id: "structure-act-5", stage: "Reflect" } },
    { from: { id: "structure-act-5", stage: "Reflect" }, to: { id: "structure-act-6", stage: "Observe" } },
    { from: { id: "structure-act-6", stage: "Observe" }, to: { id: "structure-act-7", stage: "Reflect" } },
    { from: { id: "structure-act-7", stage: "Reflect" }, to: { type: "playback" } }
  ],
  detail: [
    { from: { id: "detail-act-1", stage: "Make" }, to: { id: "detail-act-3", stage: "Observe" } },
    { from: { id: "detail-act-3", stage: "Observe" }, to: { id: "detail-act-2", stage: "Make" } },
    { from: { id: "detail-act-4", stage: "Reflect" }, to: { id: "detail-act-2", stage: "Make" } },
    { from: { id: "detail-act-2", stage: "Make" }, to: { id: "detail-act-6", stage: "Observe" } },
    { from: { id: "detail-act-6", stage: "Observe" }, to: { id: "detail-act-7", stage: "Reflect" } },
    { from: { id: "detail-act-7", stage: "Reflect" }, to: { id: "detail-act-5", stage: "Make" } },
    { from: { id: "detail-act-5", stage: "Make" }, to: { id: "detail-act-9", stage: "Reflect" } },
    { from: { id: "detail-act-5", stage: "Make" }, to: { id: "detail-act-8", stage: "Make" } },
    { from: { id: "detail-act-5", stage: "Make" }, to: { id: "detail-act-10", stage: "Make" } },
    { from: { id: "detail-act-11", stage: "Make" }, to: { id: "detail-act-12", stage: "Make" } },
    { from: { id: "detail-act-8", stage: "Make" }, to: { type: "playback" } },
    { from: { type: "hill", id: "detail-hill-2" }, to: { id: "detail-act-3", stage: "Observe" } }
  ]
};

const connectionsStorageKey = "bc73-activity-connections-v17";
function loadConnections() {
  const stored = localStorage.getItem(connectionsStorageKey);
  if (!stored) return structuredClone(defaultActivityConnections);
  try {
    return JSON.parse(stored);
  } catch (e) {
    console.error("Error in loadConnections:", e);
    return structuredClone(defaultActivityConnections);
  }
}

function saveConnections() {
  localStorage.setItem(connectionsStorageKey, JSON.stringify(activityConnections));
}

let activityConnections = loadConnections();

const seedPhases = [
  {
    id: "strategy",
    title: "Strategy",
    subtitle: "Richting kiezen en aannames expliciet maken.",
    period: "23 feb → 23 mrt 2026",
    status: "Voltooid",
    focusLabel: "Strategische focus",
    focusText: "In deze fase organiseerden we het proces rond de vraag wat MOBUS moet betekenen voor gebruikers, organisatie, technologie en ervaring.",
    playback: {
      title: "Product definition toetsen en conceptthema’s kiezen",
      goal: "Product definition toetsen en conceptthema’s kiezen",
      evidence: "De product definition werd aangescherpt: MOBUS moet gebruikers niet fysiek verplaatsen, maar mentaal in beweging brengen.",
      decision: "Van mobiliteitspronkstuk → mentale mobiliteit. Thema's: sociale inspiratie, zintuiglijke prikkels en flexibele ruimte.",
      steering: "Focus naar gastvrijheid, echte ontmoeting, creativiteit en scenario’s zoals brainstorms en onderzoeksgesprekken.",
      fullEvidence: "De product definition werd aangescherpt: MOBUS moet gebruikers niet fysiek verplaatsen, maar mentaal in beweging brengen. De richting “mobiliteitspronkstuk” bleek te vaag en moeilijk concreet te maken.",
      fullDecision: "Besluit: MOBUS wordt niet georganiseerd als mobiliteitspronkstuk, maar als interactieve creatieve ruimte voor mentale beweging. De Concept-fase wordt georganiseerd rond drie thema’s: sociale inspiratie, zintuiglijke prikkels en flexibele/modulaire ruimte.",
      fullSteering: "Vervolg/Bijsturing: Focus verschuift naar gastvrijheid, echte ontmoeting, creativiteit en scenario’s zoals brainstorms, innovatiesessies en onderzoeksgesprekken."
    },
    hills: [
      {
        id: "strategy-hill-1",
        title: "Hill 1: Nieuw perspectief",
        focus: "Who: Gebruikers die vastzitten in een standaard denkpatroon. What: Ervaren een creatieve MOBUS-ruimte die hen uit hun routine haalt. Wow: Zodat ze nieuwe perspectieven ontdekken.",
        activities: [
          {
            id: "strategy-act-1",
            title: "Team Canvas",
            lens: "Business",
            state: "planned",
            stages: ["Reflect"],
            duration: 2,
            principle: "Diverse Empowered Teams",
            goal: "Teamrollen organiseren rond MOBUS als creatieve ruimte",
            why: "Een groot ingewikkeld project vraagt om efficiente samenwerking. Daarom moest eerst duidelijk worden hoe het team samenwerkt, wie welke rol pakt en hoe beslissingen worden genomen.",
            withWhom: "Intern team + Tugba als team captain",
            how: "We hebben het team canvas template ingevuld. We zijn begonnen vanuit de purpose, en hebben vervolgens rolverdeling, common goals, personal goals, values, needs, rules. strengths en weaknesses ingevuld.",
            insight: "Dit is vooral het eerste moment waar we met het team op een lijn kwamen over de purpose binnen onze casus. ''Wij willen structuurgerichte professionals fysiek en mentaal in beweging brengen, zodat zij hun dagelijkse automatische piloot kunnen uitschakelen en tot fundamenteel nieuwe perspectieven komen.''",
            steering: "Het als team bepalen van de purpose heeft geholpen om de thema's van onze individuele literatuurstudies te bepalen. Het deel ''nieuwe perspectieven (creativiteit)'' werd hierin mijn onderdeel.",
            evidence: "Team Canvas, teamrollen, afspraken, risico’s en eerste purpose.",
            miniLoop: {
              defaultStage: "Make",
              Observe: "Een groot ingewikkeld project vraagt om efficiente samenwerking. Daarom moest eerst duidelijk worden hoe het team samenwerkt, wie welke rol pakt en hoe beslissingen worden genomen.",
              Reflect: "Dit is vooral het eerste moment waar we met het team op een lijn kwamen over de purpose binnen onze casus. ''Wij willen structuurgerichte professionals fysiek en mentaal in beweging brengen, zodat zij hun dagelijkse automatische piloot kunnen uitschakelen en tot fundamenteel nieuwe perspectieven komen.''",
              Make: "Het ingevulde team canvas."
            }
          },
          {
            id: "strategy-act-2",
            title: "UCDC (Product thinking)",
            lens: "Business",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Focus on User Outcomes",
            goal: "Business, gebruikers en context rondom MOBUS in kaart brengen.",
            why: "Met het UCDC brachten we business, gebruikers, context, problemen, alternatieven en waardepropositie samen om scherper te bepalen welke belofte MOBUS moet waarmaken.",
            withWhom: "Binnen het ontwerpteam, aangevuld met input vanuit team captain Tugba",
            how: "We hebben het UCDC stap voor stap ingevuld: organisatiecontext, gebruikers, gebruikssituaties, problemen, motivaties, angsten, alternatieven, onderscheidend vermogen en de belofte van MOBUS. Daarna bespraken we welke aannames nog onderzocht of aangescherpt moesten worden.",
            insight: "Het UCDC liet zien dat MOBUS vooral een ruimtelijke ervaring is. Door bestaande oplossingen te vergelijken kwamen we op het spoor van spatial design en besloten we docent Bram te spreken als expert in creative spaces.",
            steering: "We plannen een expertgesprek met Bram in een latere fase om te onderzoeken welke ruimtelijke principes, sfeerkeuzes en interactievormen helpen om creativiteit in MOBUS te stimuleren.",
            miniLoop: {
              defaultStage: "Make",
              Make: "Het invullen van het UCDC geeft ons het artefact."
            },
            evidence: "User Centered Design Canvas (UCDC)",
          },
          {
            id: "strategy-act-8",
            title: "Product definition (Product thinking)",
            lens: "User",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Focus on User Outcomes",
            goal: "Bepalen welk gebruikersprobleem MOBUS echt moet oplossen.",
            why: "Om te voorkomen dat we te snel dachten in concrete oplossingen (zoals VR, schermen, flexibel meubilair). We moesten bepalen wat MOBUS als product moet betekenen voor gebruiker, organisatie, techniek en ervaring.",
            withWhom: "Volledige MOBUS-projectteam.",
            how: "Op basis van het UCDC hebben we de problem-solution fit geanalyseerd. We stelden de problem space (passieve werkhouding en routine) en de solution space (verplaatsbare, interactieve creatieve omgeving) scherp en formuleerden de core UX.",
            insight: "Kernresultaat: MOBUS werd gedefinieerd als interactieve creatieve ruimte voor mentale beweging, niet als technologische showcase. Before: MOBUS als zichtbare showcase voor mobiliteit, innovatie en energietransitie. After: MOBUS als interactieve creatieve ruimte die gebruikers fysiek en mentaal in beweging brengt.",
            steering: "Consequentie voor proces: De vervolgactiviteiten gingen minder over uitstraling en positionering, en meer over gebruikersbehoeften, mentale modellen, creatief gedrag, ruimtebeleving en core user experience.",
            evidence: "Product definition en core UX-formulering.",
          },
          {
            id: "strategy-act-9",
            title: "Affinity mapping",
            lens: "UX Design + User",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Focus on User Outcomes",
            goal: "Onderzoeksinzichten vertalen naar gezamenlijke ontwerprichtingen voor MOBUS.",
            why: "Na de individuele literatuurstudies hadden we veel losse inzichten over ruimte, prikkels, beweging, sociale veiligheid en creativiteit. Met affinity mapping wilden we deze inzichten samenbrengen, patronen ontdekken en bepalen welke thema's richtinggevend moesten worden voor het ontwerp van MOBUS.",
            withWhom: "Binnen het ontwerpteam, op basis van de individuele literatuurstudies en bijbehorende onderzoeksinzichten.",
            how: "We clusteren literatuurinzichten met affinity mapping in relevante thema's en kozen via dot voting drie hoofdthema's als basis voor de hills van de volgende fase.",
            insight: "MOBUS moet gebruikers prikkelen zonder te overvragen, vrijheid bieden zonder richting te verliezen en beweging stimuleren zonder onrust te creeren. Ook moet de sociale veiligheid hoog zijn; wanneer dit goed zit staan de deuren open voor creativiteit.",
            steering: "De drie gekozen thema's zijn vertaald naar eerste hills die richting geven aan de volgende ontwerpfase.\n\n• Intuitief uit routine\n• Frictieloze modulaire ruimte\n• Sociaal veilig creeren",
            miniLoop: {
              defaultStage: "Make",
              Observe: "Na de individuele literatuurstudies hadden we veel losse inzichten over ruimte, prikkels, beweging, sociale veiligheid en creativiteit. Met affinity mapping wilden we deze inzichten samenbrengen, patronen ontdekken en bepalen welke thema's richtinggevend moesten worden voor het ontwerp van MOBUS.",
              Reflect: "MOBUS moet gebruikers prikkelen zonder te overvragen, vrijheid bieden zonder richting te verliezen en beweging stimuleren zonder onrust te creeren. Ook moet de sociale veiligheid hoog zijn; wanneer dit goed zit staan de deuren open voor creativiteit.",
              Make: "We maakten een affinity map en vertaalden de clusters naar concrete How Might We-vragen."
            },
            evidence: "Affinity map met onderzoeksclusters en gekozen hoofdthema's.",
          },
          {
            id: "strategy-act-3",
            title: "Literatuurstudie creativiteit",
            lens: "UX Design + User",
            state: "planned",
            stages: ["Observe"],
            duration: 5,
            principle: "Restless Reinvention",
            goal: "Ruimtekennis vertalen naar ontwerpprincipes voor mentale beweging.",
            why: "MOBUS moet ervoor zorgen dat gebruikers nieuwe perspectieven vinden en uit vaste denkpatronen worden gehaald. Daarom moet ik begrijpen hoe creativiteit wordt gestimuleerd.",
            withWhom: "Individueel uitgevoerd, daarna ingebracht in het team tijdens een reflectiemoment.",
            how: "Het zoeken en analyseren van academische artikelen en ontwerprichtlijnen over de psychologische impact van omgevingsfactoren (zoals kleur, licht, opstelling en geluid) op creativiteit.",
            insight: "• MOBUS moet speels en creatief gedrag veilig laten voelen.\n• Groene prikkels helpen gebruikers herstellen van cognitieve vermoeidheid.\n• MOBUS moet gebruikers uit hun automatische piloot halen.\n• Een kneedbare ruimte stimuleert beweging, samenwerking en nieuw denken.\n• Plezier en nieuwsgierigheid maken deelname spontaner en minder verplicht.",
            steering: "De inzichten zijn meegenomen naar een reflectiemoment met het team waar we d.m.v. een affinity map hebben gekozen welke inzichten het belangrijkst zijn om in de volgende fase (Concept) op te focussen.",
            miniLoop: {
              defaultStage: "Reflect",
              Observe: "Ik onderzocht waarom MOBUS gebruikers uit vaste denkpatronen moet halen en welke rol ruimte speelt bij creatief gedrag.",
              Reflect: "De inzichten zijn meegenomen naar een reflectiemoment met het team waar we d.m.v. een affinity map hebben gekozen welke inzichten het belangrijkst zijn om in de volgende fase (Concept) op te focussen.",
              Make: "De belangrijkste inzichten worden gebruikt als ontwerpprincipes voor de conceptfase: veiligheid, groene prikkels, beweging, samenwerking en nieuwsgierigheid."
            },
            evidence: "Literatuurstudie_Ruimte_Cognitie_v1.pdf",
          },
          {
            id: "strategy-act-6",
            title: "Creatieve associatiesessie bij Connectr",
            lens: "Business",
            state: "adjustment",
            stages: ["Observe"],
            duration: 2,
            principle: "Restless Reinvention",
            goal: "Business-taal ophalen rond anders denken, prikkels en autonomie.",
            why: "Tijdens Connectr waren vooral stakeholders aanwezig vanuit de businesskant. Omdat MOBUS ook vanuit dit punt begrepen moet worden hebben we deze groep actief betrokken in ons onderzoek",
            withWhom: "Business-stakeholders, aanwezigen vanuit HAN leidings posities zoals het college van bestuur.",
            how: "Oorspronkelijk hadden we ruim 15 minuten om onze casus te presenteren, tijdens de worksop werd dit ingekort naar 5 minuten. Daarom hebben we bijgestuurd en gekozen voor een korte associatie oefening rond 3 relevante begrippen: anders denken, prikkels en autonoom. We verzochten de deelnemers alles op te schrijven waar ze aan dachten.",
            insight: "• Autonomie wordt interessant wanneer MOBUS onverwachte momenten creëert, maar zonder dat gebruikers volledig de controle kwijtraken.\n• Prikkels worden niet alleen als inspiratie gezien, maar ook als iets dat kan schuren of prikken.\n• Technologie kan de ervaring koud of eenzaam maken als er geen sociale interactie tegenover staat.\n• Anders denken wordt gekoppeld aan vrijheid, maar kan snel te vaag worden zonder richting.",
            steering: "De inzichten zijn meegenomen naar de playback, waar ze besproken werden en mede de hills van de concept fase bepaald hebben.",
            shortSteeringTitle: "Presenteren\nwerd input ophalen",
            shortSteeringMeta: "Niveau: activiteit\nAanleiding: tijdsdruk",
            evidence: "Gedigitaliseerde associaties rond anders denken, prikkels en autonoom.",
            miniLoop: {
              defaultStage: "Make",
              Observe: "Tijdens Connectr waren vooral stakeholders aanwezig vanuit de businesskant. Omdat MOBUS ook vanuit dit punt begrepen moet worden hebben we deze groep actief betrokken in ons onderzoek",
              Reflect: "• Autonomie wordt interessant wanneer MOBUS onverwachte momenten creëert, maar zonder dat gebruikers volledig de controle kwijtraken.\n• Prikkels worden niet alleen als inspiratie gezien, maar ook als iets dat kan schuren of prikken.\n• Technologie kan de ervaring koud of eenzaam maken als er geen sociale interactie tegenover staat.\n• Anders denken wordt gekoppeld aan vrijheid, maar kan snel te vaag worden zonder richting.",
              Make: "Een tabel met de meest opvallende uitspraken per besproken term."
            }
          }
        ],
      },
      {
        id: "strategy-hill-2",
        title: "Hill 2: Rustige HAN-ruimte",
        focus: "Who: Het bestuur en HAN-stakeholders. What: Krijgen een rustige ruimte voor overleg en activiteiten. Wow: Zodat MOBUS aansluit bij de visie en werkomgeving van de HAN.",
        activities: [
          {
            id: "strategy-act-4",
            title: "Interviews",
            lens: "Business",
            state: "planned",
            stages: ["Observe"],
            duration: 5,
            principle: "Diverse Empowered Teams",
            goal: "Achterhalen hoe MOBUS waarde en draagvlak krijgt binnen de HAN.",
            why: "Naast dat het belangrijk is om te focussen op de ervaring voor de gebruiker, is het voor levensvatbaarheid ook belangrijk dat de MOBUS past binnen de HAN. Daarom moesten we zicht krijgen op eigenaarschap, regelgeving en onderhoud.",
            withWhom: "Diverse HAN medewerkers vanuit organisatie, duurzaamheid, mobiliteit en onderzoek",
            how: "Door goed te kijken naar de achtergronden en expertises van de mensen die we interviewden, konden we gericht vragen stellen.",
            insight: "• MOBUS moet prikkelen zonder te overprikkelen. Opdringerige techniek zorgt juist voor afstand.\n• MOBUS draait om mentale mobiliteit, niet om fysieke verplaatsing.\n• Technologie moet sociale ontmoeting versterken.\n• MOBUS moet duurzaamheid tastbaar en toekomstgericht maken. Zodat duurzaamheid niet \"geitenwollensokken\" overkomt.\n• Zonder eigenaarschap en beheer wordt MOBUS een dood project.\n• De MOBUS moet als innovatief pronkstuk ingezet kunnen worden.",
            steering: "De inzichten zijn vervolgens verwerkt in Empathy maps. voor elk persoon is een empathy map ingevuld. De empathy maps zijn vervolgens gebruikt tijdens de playback om te kijken wat de meest waardevolle inzichten zijn om mee te nemen naar de conceptfase.",
            evidence: "Interviewnotities, stakeholderinzichten, businessperspectieven en input voor empathy maps.",
            miniLoop: {
              defaultStage: "Make",
              Observe: "Naast dat het belangrijk is om te focussen op de ervaring voor de gebruiker, is het voor levensvatbaarheid ook belangrijk dat de MOBUS past binnen de HAN. Daarom moesten we zicht krijgen op eigenaarschap, regelgeving en onderhoud.",
              Reflect: "• MOBUS moet prikkelen zonder te overprikkelen. Opdringerige techniek zorgt juist voor afstand.\n• MOBUS draait om mentale mobiliteit, niet om fysieke verplaatsing.\n• Technologie moet sociale ontmoeting versterken.\n• MOBUS moet duurzaamheid tastbaar en toekomstgericht maken. Zodat duurzaamheid niet \"geitenwollensokken\" overkomt.\n• Zonder eigenaarschap en beheer wordt MOBUS een dood project.\n• De MOBUS moet als innovatief pronkstuk ingezet kunnen worden.",
              Make: "Het invullen van de empathy maps op basis van de meningen, normen en waarden van de belanghebbenden."
            }
          },
          {
            id: "strategy-act-7",
            title: "Co-creatiesessie",
            lens: "Business + User",
            state: "planned",
            stages: ["Observe"],
            duration: 3,
            principle: "Diverse Empowered Teams",
            goal: "Met een 3D MOBUS prototype latente behoefte van belanghebbenen achterhalen.",
            why: "We wilden toetsen of onze probleemstelling klopt met de businesscontext en stakeholderverwachtingen. Het 3D prototype maakte hun latente behoeften, praktische beperkingen en beeld van de MOBUS tastbaar.",
            withWhom: "Diverse HAN medewerkers vanuit organisatie, duurzaamheid, mobiliteit en onderzoek",
            how: "We hebben stakeholders met een 3D MOBUS prototype de ruimte laten inrichten. Tijdens het maken stelden we verdiepende vragen over hun keuzes, waarna we samen reflecteerden of onze probleemstelling nog klopte.",
            insight: "Tijdens een van de sessies werd de MOBUS ingericht als een soort rustgevende treinreis, waarbij natuur werd benadrukt als essentieel hulpmiddel. Dit concept past bij onze litertuurstudie en nemen we dus mee naar de conceptfase",
            steering: "Het inzicht wordt meegenomen naar de conceptfase, waar we natuur, rust en subtiele prikkels vertalen naar concrete MOBUS-interacties.",
            evidence: "Draaiboek co-creatiesessie and 3D-model werkplaten.",
            miniLoop: {
              defaultStage: "Make",
              Observe: "We wilden toetsen of onze probleemstelling klopt met de businesscontext en stakeholderverwachtingen. Het 3D prototype maakte hun latente behoeften, praktische beperkingen en beeld van de MOBUS tastbaar.",
              Reflect: "Tijdens een van de sessies werd de MOBUS ingericht als een soort rustgevende treinreis, waarbij natuur werd benadrukt als essentieel hulpmiddel. Dit concept past bij onze litertuurstudie en nemen we dus mee naar de conceptfase",
              Make: "In dit geval maakt de gebruiker ons artefact. we hebben zo inspiratie op kunnen doen over verschillende concepten en thema's voor in de MOBUS"
            }
          },
        ],
      },
      {
        id: "strategy-hill-3",
        title: "Hill 3: Modulaire creatieve werkplek",
        focus: "Who: Studenten die een creatieve sessie uitvoeren. What: Gebruiken een modulaire werkplek die interactie uitlokt. Wow: Zodat creativiteit makkelijker op gang komt.",
        activities: [
          {
            id: "strategy-act-5",
            title: "Empathy maps",
            lens: "User + Business",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Focus on User Outcomes",
            goal: "Stakeholderinzichten vertalen naar verwachtingen rond MOBUS.",
            why: "MOBUS raakt meerdere belangen: creativiteit, mobiliteit, duurzaamheid, vergaderen, innovatie, regelgeving, eigenaarschap en uitstraling. De empathy maps hielpen om deze belangen zichtbaar naast elkaar te zetten.",
            withWhom: "Intern team, op basis van interviews met stakeholders zoals logistieke medewerkers, onderzoekers, programmaleiders en HAN-medewerkers.",
            how: "We ordenden uitspraken en observaties in empathy maps. We keken naar wat stakeholders zeggen, denken, voelen, doen, zien en horen. Ook benoemden we pains en gains.",
            insight: "Stakeholders zien MOBUS niet alleen als creatieve ruimte, maar als iets dat pas werkt als prikkeling, sociale ontmoeting, duurzaamheid en eigenaarschap in balans zijn.",
            steering: "De spanningen uit de empathy maps worden vertaald naar ontwerpcriteria voor prikkels, ontmoeting, duurzaamheid, eigenaarschap en positionering.",
            evidence: "Meerdere empathy maps voor verschillende stakeholderperspectieven.",
          },
          {
            id: "strategy-artifact-product-definition",
            title: "Product definition (Product thinking)",
            lens: "User",
            state: "planned",
            stages: ["Make"],
            duration: 1,
            goal: "Product definition (Product thinking)",
            artifactOnly: true,
            artifactLabel: "Product definition (Product thinking)",
            image: "images/strategy/Product definition.jpg",
          },
          {
            id: "strategy-artifact-ucdc",
            title: "UCDC (Product thinking)",
            lens: "Business",
            state: "planned",
            stages: ["Make"],
            duration: 1,
            goal: "UCDC (Product thinking)",
            artifactOnly: true,
            artifactLabel: "UCDC (Product thinking)",
            image: "images/strategy/UCDC-web.jpg",
          },
          {
            id: "strategy-artifact-team-canvas",
            title: "Team Canvas",
            lens: "Business",
            state: "planned",
            stages: ["Make"],
            duration: 1,
            goal: "Team Canvas",
            artifactOnly: true,
            artifactLabel: "Team Canvas",
            image: "images/strategy/Team-canvas.jpg",
          },
          {
            id: "strategy-artifact-empathy-maps",
            title: "Empathy maps",
            lens: "User + Business",
            state: "planned",
            stages: ["Make"],
            duration: 1,
            goal: "Empathy maps",
            artifactOnly: true,
            artifactLabel: "Empathy maps",
            image: "images/strategy/empathy-map-1.jpg",
          },
          {
            id: "strategy-artifact-literatuurstudie",
            title: "Literatuurstudie creativiteit",
            lens: "UX Design + User",
            state: "planned",
            stages: ["Make"],
            duration: 1,
            goal: "Literatuurstudie creativiteit",
            artifactOnly: true,
            artifactLabel: "Literatuurstudie creativiteit",
            image: "images/strategy/literatuurstudie.jpg",
          },
        ],
      },
    ],
  },
  {
    id: "concept",
    title: "Concept",
    subtitle: "Ideeën verkennen, vergelijken en onderbouwen.",
    period: "23 mrt → 13 apr 2026",
    status: "Voltooid",
    focusLabel: "Conceptuele focus",
    focusText: "In deze fase vertaalden we de strategische richting naar meerdere conceptmogelijkheden voor MOBUS, zodat we konden onderzoeken welke ervaring mentale beweging het sterkst oproept.",
    playback: {
      title: "Conceptrichting kiezen voor uitwerking in Structure",
      goal: "Eén maakbare conceptrichting kiezen voor de Structure-fase.",
      evidence: "De Ademendr Wagon was interessant, maar te individueel voor een MOBUS-ervaring waarin samenwerking centraal staat. De Denk-Doe Bus sluit beter aan op fysieke input, digitale verwerking en subtiele ondersteuning vanuit de bus.",
      decision: "De Denk-Doe Bus wordt geselecteerd als de richting voor verdere uitwerking. De Ademende Wagon valt af wegens te individueel karakter.",
      steering: "Twee concepten worden samengevoegd tot één maakbare richting. De Denk-Doe Bus wordt in de Structure-fase verder in detail uitgewerkt.",
      fullEvidence: "Evaluatie: De Ademendr Wagon was interessant, maar te individueel voor een MOBUS-ervaring waarin samenwerking centraal staat. De Denk-Doe Bus sluit beter aan op fysieke input, digitale verwerking en subtiele ondersteuning vanuit de bus.",
      fullDecision: "Besluit: De Denk-Doe Bus wordt geselecteerd als de maakbare conceptrichting. De Ademende Wagon valt af omdat het te individueel is en samenwerking onvoldoende ondersteunt.",
      fullSteering: "Bijsturing: Twee concepten → één maakbare richting voor Structure. De Denk-Doe Bus wordt in de Structure-fase verder in detail uitgewerkt.",
      image: "images/concept_denk_doe_bus.jpg"
    },
    hills: [
      {
        id: "concept-hill-1",
        title: "Hill 1: Uit vaste denkpatronen komen",
        focus: "Who: Vastgeroeste werkers. What: Worden intuïtief uit hun vaste denkpatroon gehaald. Wow: Zodat ze direct nieuwe perspectieven genereren.",
        activities: [
          {
            id: "concept-act-1a",
            title: "Conceptkader scherpstellen (Conceptstudie)",
            lens: "User",
            state: "planned",
            stages: ["Observe"],
            duration: 2,
            principle: "Focus on User Outcomes",
            goal: "Kaders bepalen voor een MOBUS-ervaring die gebruikers intuïtief uit vaste denkpatronen haalt.",
            why: "We wilden voorkomen dat “anders denken” te abstract bleef. Daarom hebben we onderzocht welke voorwaarden nodig zijn om structuurgerichte gebruikers zonder te veel weerstand uit hun normale werkhouding te halen.",
            withWhom: "Binnen het ontwerpteam, op basis van de gekozen hill, literatuurinzichten en eerder opgehaalde stakeholderinzichten.",
            how: "We hebben per conceptrichting doel, context, key insight en relevante theorie uitgewerkt om duidelijke ontwerpcriteria voor de conceptfase te bepalen.",
            insight: "Gebruikers willen wel nieuwe perspectieven ontwikkelen, maar stappen niet vanzelf uit hun routine. MOBUS moet anders gedrag niet uitleggen, maar intuïtief uitlokken.",
            steering: "Deze kaders gebruiken we om te divergeren. De focus is niet om direct één perfect idee te bedenken, maar om een breed scala aan mogelijkheden te genereren en deze tastbaar te maken.",
            miniLoop: {
              defaultStage: "Make",
              Observe: "We onderzochten welke voorwaarden nodig zijn om structuurgerichte gebruikers zonder te veel weerstand uit hun normale werkhouding te halen.",
              Reflect: "Gebruikers willen wel nieuwe perspectieven ontwikkelen, maar stappen niet vanzelf uit hun routine. MOBUS moet anders gedrag niet uitleggen, maar intuïtief uitlokken.",
              Make: "We maakten drie conceptkaders die richting geven aan de ideevorming in de conceptfase."
            },
            evidence: "Conceptkader scherpstellen (Conceptstudie).",
          },
          {
            id: "concept-act-2a",
            title: "Ideeen genereren (Conceptstudie)",
            lens: "User",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Restless Reinvention",
            goal: "Vaste denkpatronen doorbreken met speelse frictie",
            why: "We wilden “anders denken” concreet maken. Niet door gebruikers te vertellen dat ze creatief moeten zijn, maar door te onderzoeken hoe de MOBUS routinegedrag speels kan verstoren.",
            withWhom: "Individueel, gebaseerd op de hill rond routine doorbreken en nieuwe perspectieven ontwikkelen.",
            how: "Divergent modifiers zoals wat als we iets essentieels weglaten, wat als we frictie overdrijven en wat als de ruimte actief tegenwerkt. Daaruit ontstonden schetsen waarin de bus reageert op passiviteit, telefoongebruik, stilte, lichtgebrek of standaard vergadergedrag.",
            insight: "Frictie kan helpen om routine te doorbreken, maar alleen als het tijdelijk, speels en betekenisvol voelt. Zodra het als straf of storing voelt, werkt het averechts.",
            steering: "Sterkste ideeën uitwerken naar conceptposters voor die makkelijk feedback op kunnen halen en goed overdraagbaar zijn",
            miniLoop: {
              defaultStage: "Make",
              Observe: "We wilden “anders denken” concreet maken door te onderzoeken hoe de MOBUS routinegedrag speels kan verstoren.",
              Reflect: "Frictie kan helpen om routine te doorbreken, maar alleen als het tijdelijk, speels en betekenisvol voelt.",
              Make: "Sterkste ideeën uitwerken naar conceptposters voor die makkelijk feedback op kunnen halen en goed overdraagbaar zijn."
            },
            evidence: "Ideeen genereren (Conceptstudie).",
          },
          {
            id: "concept-artifact-ideeen-1",
            title: "Ideeen genereren (Conceptstudie)",
            lens: "User",
            state: "planned",
            stages: ["Make"],
            duration: 0,
            principle: "Restless Reinvention",
            goal: "Ideeen genereren (conceptstudie).",
            artifactOnly: true,
            artifactLabel: "Ideeen genereren (conceptstudie).",
            image: "images/concept/ideeen-genereren-conceptstudie-1.jpg",
          },
          {
            id: "concept-artifact-poster-speelse-blokkade",
            title: "Conceptposter Speelse blokkade",
            lens: "UX Design + User",
            state: "planned",
            stages: ["Make"],
            duration: 0,
            principle: "Restless Reinvention",
            goal: "Conceptposter Speelse blokkade",
            artifactOnly: true,
            artifactLabel: "Conceptposter: Speelse blokkade",
            image: "images/concept_speelse_blokkade.jpg",
          },
          {
            id: "concept-act-3",
            title: "Design Panel met SQUACK",
            lens: "UX Design",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Diverse Empowered Teams",
            goal: "Conceptposters toetsen op begrijpelijkheid, structuur en ontwerplogica.",
            why: "De concepten waren gebaseerd op mentale beweging, metaforen en theorie. Daardoor bestond het risico dat ze voor buitenstaanders te abstract of moeilijk te volgen waren. Voor ik ze aan externe stakeholders presenteerde, wilde ik eerst toetsen of ontwerpers the conceptlogica konden begrijpen.",
            withWhom: "Medestudenten Product Design/CMD met ervaring vanuit onder andere Jumbo en Erfgoed Gelderland (belanghebbenden die met een kritische ontwerpersbril kijken naar bruikbaarheid, communicatie en ontwerplogica).",
            how: "Ik organiseerde een Design Panel waarin peers via de SQUACK-methode feedback gaven op mijn conceptposters. Het legde de basis voor een scherper resultaat.",
            insight: "Kernresultaat: Peers hielpen om concepten scherper te maken voordat externe stakeholders ze zagen. Resultaat: De feedback hielp om te zien welke concepten begrijpelijk waren, welke toelichting nodig hadden en welke richtingen sterker of zwakker overkwamen.",
            steering: "Consequentie voor proces: De concepten werden aangescherpt voordat ik ze aan bredere stakeholders voorlegde. Hierdoor werd de volgende playback gerichter en minder afhankelijk van mijn eigen uitleg.",
            evidence: "Feedback op conceptposters, verbeterpunten voor communicatie, structuur en conceptuitleg.",
          },
        ],
      },
      {
        id: "concept-hill-2",
        title: "Hill 2: Ruimte die meebeweegt",
        focus: "Who: Creatieve teams. What: Passen de ruimte frictieloos aan hun actuele doel aan. Wow: Zodat de omgeving hun werk altijd optimaal ondersteunt.",
        activities: [
          {
            id: "concept-act-1b",
            title: "Conceptkader scherpstellen (Conceptstudie)",
            lens: "User",
            state: "planned",
            stages: ["Observe"],
            duration: 2,
            principle: "Focus on User Outcomes",
            goal: "Kaders bepalen voor een MOBUS-ruimte die meebeweegt met verschillende creatieve doelen.",
            why: "We wilden onderzoeken hoe MOBUS breed inzetbaar kan zijn zonder dat de ruimte ingewikkeld of zwaar aanpasbaar wordt. De ruimte moet niet als extra taak voelen, maar direct helpen bij de activiteit.",
            withWhom: "Binnen het ontwerpteam, op basis van de hill, literatuur over creative spaces en inzichten uit de UCDC en affinity mapping.",
            how: "We hebben per conceptrichting doel, context, key insight en relevante theorie uitgewerkt om duidelijke ontwerpcriteria voor de conceptfase te bepalen.",
            insight: "Modulariteit is alleen waardevol als aanpassen weinig moeite kost. Als de gebruiker te veel moet nadenken over de inrichting, wordt flexibiliteit juist een drempel.",
            steering: "Deze kaders gebruiken we om te divergeren. De focus is niet om direct één perfect idee te bedenken, maar om een breed scala aan mogelijkheden te genereren en deze tastbaar te maken.",
            miniLoop: {
              defaultStage: "Make",
              Observe: "We onderzochten hoe MOBUS breed inzetbaar kan zijn zonder dat de ruimte ingewikkeld of zwaar aanpasbaar wordt.",
              Reflect: "Modulariteit is alleen waardevol als aanpassen weinig moeite kost. Als de gebruiker te veel moet nadenken over de inrichting, wordt flexibiliteit juist een drempel.",
              Make: "We maakten drie conceptkaders die richting geven aan de ideevorming in de conceptfase."
            },
            evidence: "Conceptkader scherpstellen (Conceptstudie).",
          },
          {
            id: "concept-act-2b",
            title: "Ideeen genereren (Conceptstudie)",
            lens: "User",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Restless Reinvention",
            goal: "De ruimte laten meebewegen met rust, focus en energie",
            why: "We wilden onderzoeken hoe de MOBUS als “levende ruimte” kan aanvoelen zonder dat technologie dominant of gimmicky wordt. De ruimte moet gebruikers ondersteunen zonder hun creatieve proces te verstoren.",
            withWhom: "Individueel, gebaseerd op de hill rond een breed inzetbare, meebewegende ruimte.",
            how: "Divergent modifiers om extreme scenario’s te schetsen, zoals een zachte cocon, een ruimte die ademt, licht dat reageert op gedrag, geluid dat verandert door beweging en projecties die nieuwe associaties oproepen.",
            insight: "Een meebewegende ruimte moet niet letterlijk de controle overnemen, maar subtiel de overgang ondersteunen tussen rust, focus en nieuwe ideeën.",
            steering: "Sterkste ideeën uitwerken naar conceptposters voor die makkelijk feedback op kunnen halen en goed overdraagbaar zijn",
            miniLoop: {
              defaultStage: "Make",
              Observe: "We onderzochten hoe de MOBUS als levende ruimte kan aanvoelen zonder dat technologie dominant of gimmicky wordt.",
              Reflect: "Een meebewegende ruimte moet niet letterlijk de controle overnemen, maar subtiel de overgang ondersteunen tussen rust, focus en nieuwe ideeën.",
              Make: "Sterkste ideeën uitwerken naar conceptposters voor die makkelijk feedback op kunnen halen en goed overdraagbaar zijn."
            },
            evidence: "Ideeen genereren (Conceptstudie).",
          },
          {
            id: "concept-artifact-ideeen-2",
            title: "Ideeen genereren (Conceptstudie)",
            lens: "User",
            state: "planned",
            stages: ["Make"],
            duration: 0,
            principle: "Restless Reinvention",
            goal: "Ideeen genereren (conceptstudie).",
            artifactOnly: true,
            artifactLabel: "Ideeen genereren (conceptstudie).",
            image: "images/concept/ideeen-genereren-conceptstudie-2.jpg",
          },
          {
            id: "concept-artifact-poster-cognitieve-coupe",
            title: "Conceptposter Cognitieve coupe",
            lens: "UX Design + User",
            state: "planned",
            stages: ["Make"],
            duration: 0,
            principle: "Restless Reinvention",
            goal: "Conceptposter Cognitieve coupe",
            artifactOnly: true,
            artifactLabel: "Conceptposter: Cognitieve coupe",
            image: "images/concept_cognitieve_coupe.jpg",
          },
          {
            id: "concept-act-5",
            title: "Playback met conceptposters",
            lens: "Business + Technology + User",
            state: "adjustment",
            stages: ["Reflect"],
            duration: 3,
            principle: "Focus on User Outcomes",
            goal: "Concepten filteren richting een haalbare keuze voor fysiek prototypen.",
            why: "Waar eerdere sessies vooral gingen over dromen, gebruikerswaarde en gewenste ervaring, had ik hier de praktische realiteit nodig. MOBUS moet uiteindelijk fysiek geprototypeerd kunnen worden. Daarom waren perspectieven vanuit projectmanagement, technologie, duurzaam materiaalgebruik, prototyping en digital storytelling belangrijk.",
            withWhom: "Toin Peters, Ruben Wiltink, Iwan van Bochove, Tugba Gökdemir Ozdes, medestudenten Automotive & Embedded Systems en betrokken technische studenten.",
            how: "Eerst lichtte ik de concepten kort toe. Daarna werden op post-its opmerkingen geschreven en vragen gesteld. Vervolgens ging ik gericht in gesprek met de deelnemers over de concepten.",
            insight: "Resultaat: De sessie maakte duidelijk dat de concepten inhoudelijk en technisch nog te abstract waren. Ook merkte ik dat ik te veel presenteerde en dat feedback via post-its niet voor iedereen goed werkte. Belangrijkste feedback: Activatie via prikkels werkt, maar moet goed gedoseerd worden. Er zijn sterke concepten, maar niet alles is even concreet of uitvoerbaar. MOBUS moet niet te veel ideeën tegelijk dragen. Maak het technisch en praktisch beter voorstelbaar. Denk scherper na over wat er fysiek gebouwd of getest kan worden.",
            steering: "Mijn eigen bijsturing: Ik besloot de concepten niet verder als brede posterreeks te blijven presenteren, maar terug te brengen naar minder richtingen die technisch, inhoudelijk en ruimtelijk beter toetsbaar zijn. Before: Een brede set conceptposters met veel verschillende richtingen. After: Terugbrengen naar twee concrete concepten en doorpakken naar een gerichte 1-op-1 met de projectmanager. Consequentie: De Concept-fase verschoof van breed verkennen naar gericht selecteren.",
            shortSteeringTitle: "Conceptset naar\ntwee concrete richtingen",
            shortSteeringMeta: "Niveau: activiteit\nAanleiding: complexiteit & haalbaarheid",
            evidence: "Twee geselecteerde conceptrichtingen en feedbacknotities.",
          },
        ],
      },
      {
        id: "concept-hill-3",
        title: "Hill 3: Modulaire creatieve werkplek",
        focus: "Who: Studenten die een creatieve sessie uitvoeren. What: Gebruiken een modulaire werkplek die interactie uitlokt. Wow: Zodat creativiteit makkelijker op gang komt.",
        activities: [
          {
            id: "concept-act-1c",
            title: "Conceptkader scherpstellen (Conceptstudie)",
            lens: "User",
            state: "planned",
            stages: ["Observe"],
            duration: 2,
            principle: "Focus on User Outcomes",
            goal: "Kaders bepalen voor een MOBUS-context waarin gebruikers veilig durven samenwerken en experimenteren.",
            why: "We wilden begrijpen waarom creatief gedrag in een formele setting ongemakkelijk kan voelen. Vooral bij groepssessies is niet alleen de ruimte belangrijk, maar ook de sociale norm die de ruimte oproept.",
            withWhom: "Binnen het ontwerpteam, op basis van de gekozen hill, literatuurinzichten en eerder opgehaalde stakeholderinzichten.",
            how: "We hebben per conceptrichting doel, context, key insight en relevante theorie uitgewerkt om duidelijke ontwerpcriteria voor de conceptfase te bepalen.",
            insight: "Gebruikers durven pas te experimenteren als de omgeving duidelijk maakt dat creatief, speels of afwijkend gedrag normaal en veilig is.",
            steering: "Deze kaders gebruiken we om te divergeren. De focus is niet om direct één perfect idee te bedenken, maar om een breed scala aan mogelijkheden te genereren en deze tastbaar te maken.",
            miniLoop: {
              defaultStage: "Make",
              Observe: "We onderzochten waarom creatief gedrag in een formele setting ongemakkelijk kan voelen en welke sociale norm de ruimte moet oproepen.",
              Reflect: "Gebruikers durven pas te experimenteren als de omgeving duidelijk maakt dat creatief, speels of afwijkend gedrag normaal en veilig is.",
              Make: "We maakten drie conceptkaders die richting geven aan de ideevorming in de conceptfase."
            },
            evidence: "Conceptkader scherpstellen (Conceptstudie).",
          },
          {
            id: "concept-act-2c",
            title: "Ideeen genereren (Conceptstudie)",
            lens: "User",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Restless Reinvention",
            goal: "Creatieve werkvormen vertalen naar een modulaire werkplek",
            why: "We wilden voorkomen dat de MOBUS alsnog een standaard vergaderruimte met losse meubels wordt. Daarom onderzochten we hoe modulariteit zelf onderdeel kan worden van de creatieve ervaring.",
            withWhom: "Individueel, gebaseerd op de hill rond modulariteit en eerdere inzichten over flexibiliteit.",
            how: "Divergent modifiers zoals weglaten, overdrijven en tot het uiterste pushen. Vragen als: wat als de ruimte eerst gebouwd moet worden, wat als de opstelling als Tetris werkt, of wat als gebruikers de indeling spelenderwijs moeten samenstellen?",
            insight: "Modulariteit is pas waardevol als het aanpassen van de ruimte geen voorbereidingstaak is, maar de eerste creatieve handeling van de sessie wordt.",
            steering: "Sterkste ideeën uitwerken naar conceptposters voor die makkelijk feedback op kunnen halen en goed overdraagbaar zijn",
            miniLoop: {
              defaultStage: "Make",
              Observe: "We onderzochten hoe modulariteit zelf onderdeel kan worden van de creatieve ervaring.",
              Reflect: "Modulariteit is pas waardevol als het aanpassen van de ruimte geen voorbereidingstaak is, maar de eerste creatieve handeling van de sessie wordt.",
              Make: "Sterkste ideeën uitwerken naar conceptposters voor die makkelijk feedback op kunnen halen en goed overdraagbaar zijn."
            },
            evidence: "Ideeen genereren (Conceptstudie).",
          },
          {
            id: "concept-artifact-ideeen-3",
            title: "Ideeen genereren (Conceptstudie)",
            lens: "User",
            state: "planned",
            stages: ["Make"],
            duration: 0,
            principle: "Restless Reinvention",
            goal: "Ideeen genereren (conceptstudie).",
            artifactOnly: true,
            artifactLabel: "Ideeen genereren (conceptstudie).",
            image: "images/concept/ideeen-genereren-conceptstudie-3.jpg",
          },
          {
            id: "concept-artifact-poster-bouw-eerst",
            title: "Conceptposter Bouw eerst, praat later",
            lens: "UX Design + User",
            state: "planned",
            stages: ["Make"],
            duration: 0,
            principle: "Restless Reinvention",
            goal: "Conceptposter Bouw eerst, praat later",
            artifactOnly: true,
            artifactLabel: "Conceptposter: Bouw eerst, praat later",
            image: "images/concept_bouw_eerst_praat_later.jpg",
          },
        ],
      },
    ],
  },
  {
    id: "structure",
    title: "Structure",
    subtitle: "Ordening, flow en systeemopbouw concreet maken.",
    period: "13 apr → 27 apr 2026",
    status: "Voltooid",
    focusLabel: "Structuurfocus",
    focusText: "In deze fase vertaalden we het gekozen concept naar een concreet systeem: flows, tokens, schermrollen en de logica achter MOBUS als interactieve ruimte.",
    playback: {
      title: "Evalueren of fysieke tokens geschikt waren als hoofdinteractie",
      goal: "Met stakeholders evalueren of fysieke tokens geschikt waren als hoofdinteractie voor MOBUS, voordat we deze richting verder zouden uitwerken in Detail.",
      evidence: "Fysieke tokens maken ideeën tastbaar, maar beperken de hoeveelheid informatie en schaalbaarheid.",
      decision: "De hoofdinteractie wordt digitaal uitgewerkt, zodat functies zoals bewerken, clusteren, archiveren en AI-suggesties goed getest kunnen worden.",
      steering: "Fysieke tokens → digitale tokens.",
      fullEvidence: "Evaluatie: Fysieke tokens maken ideeën tastbaar, maar beperken de hoeveelheid informatie en schaalbaarheid.",
      fullDecision: "Besluit: De hoofdinteractie wordt digitaal uitgewerkt, zodat functies zoals bewerken, clusteren, archiveren en AI-suggesties goed getest kunnen worden.",
      fullSteering: "Bijsturing: Fysieke tokens → digitale tokens.",
    },
    hills: [
      {
        id: "structure-hill-1",
        title: "Rust door fysieke ordening",
        focus: "Who: De gebruikers. What: Schuiven en stapelen fysieke tokens om ideeën visueel te groeperen. Wow: Zodat chaos verandert in een helder gezamenlijk overzicht.",
        activities: [
          {
            id: "structure-act-1",
            title: "Content inventory maken",
            lens: "UX Design + Technology",
            state: "planned",
            stages: ["Make"],
            duration: 3,
            principle: null,
            goal: "Vastleggen wat fysiek, digitaal en achter de schermen nodig is om rust te creëren met tokens.",
            why: "MOBUS bestaat uit meerdere lagen: fysieke tokens, tafelinteractie, wandfeedback en systeemlogica. Zonder content inventory bleef onduidelijk welke informatie waar hoort en wat achter de schermen nodig is.",
            withWhom: "Intern team",
            how: "We beschreven wat de gebruiker fysiek doet, welke digitale feedback zichtbaar moet zijn en welke systeemstappen nodig zijn om ideeën te ordenen, clusteren en terug te koppelen.",
            insight: "Kernresultaat: De losse onderdelen van token, tafel, wand en systeem werden concreet gemaakt. Beide Hills passen bij de content inventory.",
            steering: "Consequentie voor proces: Deze inventory vormde de basis voor de user flow en de low-fi prototypetest.",
            evidence: "Inventory van fysieke elementen, digitale content, systeemacties en feedbackmomenten.",
          },
          {
            id: "structure-artifact-content-inventory",
            title: "Content inventory",
            lens: "UX Design + Technology",
            state: "planned",
            stages: ["Make"],
            duration: 0,
            principle: null,
            goal: "Content inventory",
            artifactOnly: true,
            artifactLabel: "Content inventory",
            image: "images/structure/content-inventory.jpg",
          },
          {
            id: "structure-act-2",
            title: "Ontologie en taxonomie afstemmen",
            lens: "Technology + UX Design",
            state: "planned",
            stages: ["Reflect"],
            duration: 2,
            principle: "Diverse Empowered Teams",
            goal: "Individuele inventories samenbrengen tot één gedeelde structuur voor MOBUS.",
            why: "MOBUS moet ideeën herkennen, ordenen en terugkoppelen. Daarvoor moest duidelijk worden welke typen input, clusters, patronen en systeemreacties bestaan.",
            withWhom: "Intern team",
            how: "We brachten de individuele inventories samen en stemden af welke termen, categorieën en relaties belangrijk zijn voor de MOBUS-interactie.",
            insight: "Kernresultaat: De systeemtaal werd afgestemd voordat de user flow werd uitgewerkt. Beide Hills passen bij deze activiteit.",
            steering: "Consequentie voor proces: De user flow kon daarna niet alleen vanuit schermen worden ontworpen, maar vanuit de logica van ideeën, clusters en systeemreacties.",
            evidence: "Gedeelde taxonomie en ontologie als basis voor de user flow.",
          },
          {
            id: "structure-act-3",
            title: "User flow uitwerken",
            lens: "User + UX Design",
            state: "planned",
            stages: ["Make"],
            duration: 4,
            principle: "Focus on User Outcomes",
            goal: "De interacties bepalen waarmee we testen of tokens chaos omzetten in overzicht.",
            why: "De MOBUS-ervaring bestaat uit fysieke en digitale stappen. De user flow was nodig om te bepalen wat de gebruiker doet, wanneer het systeem reageert en hoe het gezamenlijke resultaat ontstaat.",
            withWhom: "Intern team",
            how: "We tekenden de flow uit vanaf het moment dat gebruikers de MOBUS binnenkomen tot het moment waarop zij ideeën clusteren, het systeem patronen toont en de groep een keuze maakt.",
            insight: "Kernresultaat: De kerninteractie werd vertaald naar een testbare flow van input, schuiven, clusteren en beslissen. Kan ook geplaatst worden als artifact.",
            steering: "Consequentie voor proces: De flow maakte duidelijk welke interacties in de low-fi prototypetest moesten worden getest.",
            evidence: "User flow met gebruikersacties, systeemkeuzes, alternatieve flow en observatiepunten.",
          },
          {
            id: "structure-artifact-user-flow",
            title: "User flow",
            lens: "User + UX Design",
            state: "planned",
            stages: ["Make"],
            duration: 0,
            principle: "Focus on User Outcomes",
            goal: "User flow",
            artifactOnly: true,
            artifactLabel: "User flow",
            image: "images/structure/user-flow.jpg",
          },
          {
            id: "structure-act-6",
            title: "Low-fi tokentest",
            lens: "User",
            state: "planned",
            stages: ["Observe"],
            duration: 4,
            principle: "Focus on User Outcomes",
            goal: "Testen of schuiven en stapelen van tokens rust en overzicht creëert.",
            why: "De eerste Hill draait om fysieke ordening. Daarom moest ik testen of tokens daadwerkelijk helpen om chaos in een brainstorm om te zetten naar een helder gezamenlijk resultaat.",
            withWhom: "Jessey (testleider), Raoul (Wizard of Oz / AI op scherm), Stijn (ondersteuning Wizard of Oz), Luca (observator en notulist), en HAN studenten",
            how: "We voerden een low-fi test uit met studenten van de HAN. De deelnemers kregen een herkenbare opdracht: als ontwerpers voor een Coca-Cola-campagne moesten zij individuele inzichten clusteren in richtlijnen en patronen. De tokens stonden voor ideeën en konden worden geschoven, gegroepeerd en gestapeld.",
            insight: "Kernresultaat: De kerninteractie werd getest op begrijpelijkheid, rust en samenwerking.",
            steering: "Consequentie voor proces: De test liet zien welke onderdelen van de fysieke tokeninteractie frictieloos werkten en welke onderdelen onduidelijkheid of risico op informatieverlies veroorzaakten.",
            evidence: "Observaties, testnotities, reacties van deelnemers en input voor affinity analyse.",
          },
        ],
      },
      {
        id: "structure-hill-2",
        title: "Autonome prikkel",
        focus: "Who: De gebruikers. What: Ervaren dat MOBUS patronen analyseert en ideeën, combinaties of tegenstellingen projecteert. Wow: Zodat ze worden verrast en op nieuwe perspectieven komen.",
        activities: [

          {
            id: "structure-act-5",
            title: "Technische expert review",
            lens: "Technology + UX Design",
            state: "planned",
            stages: ["Reflect"],
            duration: 2,
            principle: "Diverse Empowered Teams",
            goal: "Bepalen hoe de interacties haalbaar getest kunnen worden met Wizard of Oz.",
            why: "De autonome werking van MOBUS is technisch complex. Voor Structure was het nog niet nodig om alles echt te bouwen, maar wel om realistisch te testen hoe gebruikers reageren.",
            withWhom: "Ruben als expert prototyping / digital storytelling",
            how: "Met Ruben bepaalden we hoe we de interacties kunnen simuleren via Wizard of Oz. Daarbij speelt het systeem alsof het autonoom reageert, terwijl het achter de schermen wordt aangestuurd.",
            insight: "Kernresultaat: De test werd technisch haalbaar gemaakt zonder het systeem al volledig te bouwen. Beide Hills passen bij deze review.",
            steering: "Consequentie voor proces: We konden de ervaring testen.",
            evidence: "Technische testopzet voor Wizard of Oz, rolverdeling en haalbare prototype-aanpak.",
          },
          {
            id: "structure-act-7",
            title: "Bijsturing: Van fysiek naar digitaal",
            lens: "UX Design + Technology",
            state: "adjustment",
            stages: ["Reflect"],
            duration: 3,
            principle: "Restless Reinvention",
            goal: "De interactie heroverwegen na evaluatie met stakeholders.",
            why: "Om te bepalen hoe we omgaan met schaalbaarheid en informatieverlies op tafel.",
            withWhom: "Opdrachtgever + Ontwerpteam",
            how: "We evalueerden de resultaten en besloten de fysieke tokens digitaal te gaan ondersteunen/uitwerken.",
            insight: "Kernresultaat: Keuze voor digitale uitwerking van de tokens interactie.",
            steering: "Bijsturing: Fysieke tokens → digitale tokens.",
            evidence: "Testresultaten evaluatie en bijgestuurde interactie-opzet.",
          }
        ],
      },
    ],
  },
  {
    id: "detail",
    title: "Detail",
    subtitle: "Afwerking, bewijsvoering en overdraagbaarheid aanscherpen.",
    period: "4 mei → 18 jun 2026",
    status: "Afronding",
    focusLabel: "Detailfocus",
    focusText: "In deze fase werkten we de MOBUS-flow uit tot een duidelijk prototype met micro-interacties, system states en schermrollen voor telefoon, tafel en wand.",
    playback: {
      eyebrow: "Presentatie",
      title: "Creatieve groeisessie presenteren en demonstreren aan belanghebbenden",
      goal: "Creatieve groeisessie presenteren en demonstreren aan belanghebbenden",
      labelEvidence: "Evaluatie",
      labelDecision: "Besluit",
      evidence: "De creatieve groeisessie werd positief ontvangen, maar de drukke hal zorgde voor afleiding en minder focus.",
      decision: "De omgeving heeft veel invloed op de ervaring. Voor creativiteit is rust, aandacht en een passende sfeer nodig.",
      steering: "Bij volgende demo's bewuster kiezen voor een rustige setting, zodat de MOBUS-ervaring beter overkomt.",
      fullEvidence: "Evaluatie: De creatieve groeisessie werd positief ontvangen, maar de drukke hal zorgde voor afleiding en minder focus.",
      fullDecision: "Besluit: De omgeving heeft veel invloed op de ervaring. Voor creativiteit is rust, aandacht en een passende sfeer nodig.",
      fullSteering: "Bijsturing: Bij volgende demo's bewuster kiezen voor een rustige setting, zodat de MOBUS-ervaring beter overkomt.",
      fullConsequence: null,
    },
    hills: [
      {
        id: "detail-hill-1",
        title: "Hill 1: Vloeiende fysieke-digitale reactie",
        focus: "Who: De gebruikers. What: Zien hun fysieke tokenhandelingen direct terug in tafel, telefoon en wand. Wow: Zodat MOBUS voelt als één levend systeem in plaats van losse schermen.",
        activities: [
          {
            id: "detail-act-1",
            title: "Content mapping uitvoeren",
            lens: "Technology",
            state: "planned",
            stages: ["Make"],
            duration: 3,
            principle: "Focus on User Outcomes",
            goal: "User flow spiegelen aan backendcontent om technische frictie zichtbaar te maken.",
            why: "MOBUS bestaat uit een fysieke tafel, telefooninput, wandoutput en een achterliggend systeem dat ideeën moet herkennen, clusteren en teruggeven. Daarom moest ik toetsen of de bedachte choreografie technisch ondersteund kon worden door de ontologie, taxonomie en interface states.",
            withWhom: "Intern team + UX/UI designer + Backend developer",
            how: "Ik spiegelde de visuele user flow aan de backend content inventory. Per stap keek ik naar input, verwerking en output. Daarbij verbond ik gebruikersacties aan systeemonderdelen zoals Input Events, Token Data, Taxonomy, Ontology, Cluster Data, AI Suggestions, Interface States, Wall Output en Archive.",
            insight: "De flow bleek haalbaar, maar kwetsbaar door verwerkingstijd, metadata en visuele drukte. Before: De flow was vooral ontworpen vanuit de ideale gebruikerservaring. After: De flow werd aangescherpt vanuit technische randvoorwaarden en systeemstates.",
            steering: "Ik moest niet alleen schermen ontwerpen, maar ook loading states, partial states, empty states, tokenstatussen en regels voor archiveren/verplaatsen van content.",
            evidence: "Content mapping-matrix met user flow-stappen, input, verwerking, output en te testen knelpunten."
          },
          {
            id: "detail-act-3",
            title: "Taxonomie en metadata toetsen",
            lens: "Technology",
            state: "planned",
            stages: ["Observe"],
            duration: 3,
            principle: "Focus on User Outcomes",
            goal: "Controleren of ruwe input betrouwbaar naar tokens en clusters wordt vertaald.",
            why: "MOBUS kan alleen zinvolle clusters of AI-prikkels geven als ideeën goed geclassificeerd worden. Als metadata ontbreekt, toont een token weinig betekenis en worden verbanden onbetrouwbaar.",
            withWhom: "Intern team + Backend developer",
            how: "Ik keek in de content mapping naar de relatie tussen Input Events, Taxonomy, Token Data, Ontology, Cluster Data en AI Suggestions. Daarbij onderzocht ik waar classificatie of metadata kon ontbreken.",
            insight: "Datakwaliteit werd randvoorwaarde voor betekenisvolle AI-suggesties. De taxonomie en inspiratie-database moeten verrijkt worden voordat AI-suggesties betrouwbaar genoeg zijn.",
            steering: "In het prototype moest ik extra duidelijk maken welke input gebruikers geven en hoe die input als betekenisvolle token terugkomt.",
            evidence: "Technische knelpunten rond taxonomie, metadata en inspiratie-database."
          },
          {
            id: "detail-act-5",
            title: "Prototype detailleren",
            lens: "UX Design + Technology",
            state: "planned",
            stages: ["Make"],
            duration: 4,
            principle: "Restless Reinvention",
            goal: "Telefoon, tafel en wand samenbrengen tot één vloeiende MOBUS-flow.",
            why: "De MOBUS-ervaring bestaat niet uit één scherm, maar uit een ecosysteem. Gebruikers voeren ideeën in via hun telefoon, manipuleren tokens op tafel en ontvangen overzicht of AI-input via de wand.",
            withWhom: "Intern team + UX/UI + Technical team",
            how: "Ik werkte de belangrijkste flow uit: sessie start, telefoon koppelen, idee toevoegen, token verplaatsen, cluster vormen, AI-nudge tonen, wandoutput updaten, idee schalen, sessie opslaan en sessieoverzicht tonen.",
            insight: "De interactie werd uitgewerkt van idee-invoer tot clusters, AI-nudges en sessie-output.",
            steering: "De usability test kon zich richten op de vraag of gebruikers de interactie begrepen zonder constante uitleg.",
            evidence: "Gedetailleerd prototype met telefoonflow, tafelflow, wandfeedback, AI-nudges en sessie-output."
          },
          {
            id: "detail-act-9",
            title: "Expert review met Bram",
            lens: "UX Design + User",
            state: "adjustment",
            stages: ["Reflect"],
            duration: 3,
            principle: "Restless Reinvention",
            goal: "Toetsen of het gedetailleerde prototype de juiste balans heeft tussen digitale functionaliteit en fysieke interactie.",
            why: "In Structure hadden we fysieke tokens losgelaten als hoofdinteractie, omdat ze beperkingen hadden in informatieruimte, schaalbaarheid en het uitwerken van functies zoals bewerken, clusteren en AI-suggesties. In Detail wilden we daarom toetsen of de digitale uitwerking nog steeds de kracht van MOBUS vasthield: een fysieke, ervaringsgerichte ruimte die gebruikers mentaal in beweging brengt.",
            withWhom: "Bram, UX/UI-expert",
            how: "We presenteerden ons huidige gedetailleerde prototype aan Bram. Daarbij lag de focus op de interactie tussen telefoon, tafel, digitale tokens, AI-nudges en wandoutput. Het doel was om te beoordelen of de flow logisch en bruikbaar was, maar ook of de ervaring nog onderscheidend genoeg voelde voor MOBUS als fysieke creatieve ruimte.",
            insight: "Bram gaf aan dat fysieke tokens juist een sterk idee zijn. Volgens hem maken fysieke tokens de interactie onderscheidender, omdat gebruikers letterlijk met hun ideeën kunnen handelen. Dit sluit sterk aan op mentale modellen: een idee wordt een tastbaar object dat je kunt verplaatsen, groeperen en betekenis geven. Daardoor voelt MOBUS minder als een standaard digitaal brainstormscherm en meer als een unieke fysieke-digital experience.",
            steering: "Bijsturing: Van volledig digitale tokens naar een hybride interactie: fysieke tokens als USP, digitale lagen voor informatie en functionaliteit.",
            shortSteeringTitle: "Fysieke tokens\nterug als USP",
            shortSteeringMeta: "Niveau: concept\nAanleiding: expert review",
            evidence: "Feedback Bram, Hybride interactie-ontwerp."
          },
          {
            id: "detail-act-10",
            title: "Bijsturing",
            lens: "Business",
            state: "adjustment",
            stages: ["Make"],
            duration: 2,
            principle: "Diverse Empowered Teams",
            goal: "Raoul en Stijn namen samen meer verantwoordelijkheid voor de technische vertaling van het detailontwerp.",
            why: "Tijdens het detailleren werd duidelijk dat de technische vertaling van het ontwerp scherper verdeeld moest worden om het prototype inhoudelijk en technisch geloofwaardig te maken.",
            withWhom: "Raoul en Stijn.",
            how: "We namen samen meer verantwoordelijkheid voor het vertalen van ontwerpkeuzes naar technische logica, states en prototypegedrag.",
            insight: "Het detailontwerp werd sterker doordat ontwerpkeuzes directer gekoppeld werden aan technische haalbaarheid en concrete prototypewerking.",
            steering: "Bijsturing: De technische vertaling van het detailontwerp werd explicieter belegd bij Raoul en Stijn.",
            shortSteeringTitle: "Technische vertaling\nsamen opgepakt",
            shortSteeringMeta: "Niveau: activiteit\nAanleiding: detailontwerp",
            evidence: "Bijsturing in technische uitwerking van het detailontwerp.",
            miniLoop: {
              defaultStage: "Make",
              Make: "Raoul en Stijn namen samen meer verantwoordelijkheid voor de technische vertaling van het detailontwerp."
            }
          },
          {
            id: "detail-act-11",
            title: "Detailontwerp verder uitwerken",
            lens: "UX Design + Technology",
            state: "planned",
            stages: ["Make"],
            duration: 3,
            principle: "Restless Reinvention",
            goal: "Ontwerpkeuzes rond tokenbewerking, geluid en natuurthema concreter maken.",
            why: "Uit de feedback op BC 7.2.2 bleek dat het detailontwerp nog sterker onderbouwd moest worden. Vooral bij het bewerken van tokens, de geluidsservaring en het natuurthema moest duidelijker worden welke keuzes zijn gemaakt en hoe deze bijdragen aan de MOBUS-ervaring.",
            withWhom: "Individueel.",
            how: "Door eerst de ontwerpstudie opnieuw te doen en uit te zoomen, kreeg ik een beter beeld van hoe de ervaring verbeterd en misschien wel in sommige opzichten veranderd moet worden.",
            insight: "Het detailontwerp moet vooral beter laten zien waarom bepaalde interacties en zintuiglijke elementen waarde toevoegen aan de MOBUS. Tokenbewerking, geluid en natuur moeten samen een duidelijke creatieve ervaring vormen.",
            steering: "De aangescherpte ontwerpkeuzes worden verwerkt in het prototype en gebruikt als onderbouwing voor BC 7.2.2, zodat zichtbaar wordt hoe het detailontwerp inhoudelijk is verbeterd.",
            evidence: "Tokenbewerking, geluidservaring en natuurthema verder uitgewerkt in het detailontwerp.",
            miniLoop: {
              defaultStage: "Make",
              Make: "Tokenbewerking, geluidservaring en natuurthema verder uitgewerkt in het detailontwerp."
            }
          },
          {
            id: "detail-act-12",
            title: "Ontwerpstudie verbreden",
            lens: "UX Design + User",
            state: "planned",
            stages: ["Make"],
            duration: 3,
            principle: "Restless Reinvention",
            goal: "Ontwerpkeuzes sterker onderbouwen met theorie, alternatieven en zichtbare stappen van schets naar high fidelity.",
            why: "Uit de feedback op BC 7.2.3 bleek dat de ontwerpstudie nog te weinig liet zien hoe ontwerpkeuzes tot stand zijn gekomen. Er moesten meer passende theorieen, meer divergente alternatieven en duidelijkere ontwerpstappen zichtbaar worden, zodat het eindontwerp beter te herleiden en sterker onderbouwd is.",
            withWhom: "Individueel.",
            how: "Ik heb de ontwerpstudie verdiept door extra theorie te koppelen aan ontwerpkeuzes, meer alternatieven te ontwerpen en de stappen tussen schetsen, mid-fi en high-fi zichtbaar te maken. Daarbij heb ik ook de keuzes rond het telefoonscherm uitgewerkt en het natuurthema sterker meegenomen om het ontwerp origineler en minder statisch te maken.",
            insight: "In de ontwerpstudie moet ik niet alleen het eindontwerp tonen, maar vooral het denkproces ernaartoe. Door alternatieven, theorie en tussenstappen zichtbaar te maken, wordt duidelijk waarom bepaalde keuzes beter passen bij de MOBUS-ervaring.",
            steering: "De aanvullende theorie, alternatieven en ontwerpstappen worden verwerkt in de ontwerpstudie, zodat BC 7.2.3 sterker aantoont hoe het ontwerp is onderzocht, vergeleken en onderbouwd.",
            evidence: "Extra alternatieven, onderbouwing en iteratiestappen toegevoegd aan de ontwerpstudie.",
            miniLoop: {
              defaultStage: "Make",
              Make: "Extra alternatieven, onderbouwing en iteratiestappen toegevoegd aan de ontwerpstudie."
            }
          },
          {
            id: "detail-act-8",
            title: "Opleverpakket samenstellen",
            lens: "UX Design + Technology + Business",
            state: "planned",
            stages: ["Make"],
            duration: 3,
            principle: "Diverse Empowered Teams",
            goal: "De complete documentatie en het prototype overdraagbaar opleveren.",
            why: "Om de overdracht naar ontwikkelaars en stakeholders frictieloos te laten verlopen.",
            withWhom: "Ontwerpteam + Opdrachtgever",
            how: "Bundelen van specificaties, code, assets en user flow in een opleverpakket.",
            insight: "Kernresultaat: Volledig overdraagbaar opleverpakket gereed.",
            steering: "Consequentie: Eindoplevering en afsluiting van het project.",
            evidence: "Opleverpakket_MOBUS_v1.zip"
          }
        ]
      },
      {
        id: "detail-hill-2",
        title: "Hill 2: Rust door duidelijke system states",
        focus: "Who: De gebruikers. What: Krijgen bij elke input subtiele feedback, status en bevestiging. Wow: Zodat ze minder hoeven te gokken en cognitieve belasting laag blijft.",
        activities: [
          {
            id: "detail-act-2",
            title: "System states ontwerpen",
            lens: "UX Design",
            state: "planned",
            stages: ["Make"],
            duration: 3,
            principle: "Restless Reinvention",
            goal: "Verwerkingstijd maskeren zonder de flow van gebruikers te breken.",
            why: "De backend heeft tijd nodig om relaties te berekenen via de ontologie en AI-suggesties te genereren. Als gebruikers niets zien gebeuren, voelt MOBUS traag of kapot. Daarom moest de interface tussentoestanden tonen.",
            withWhom: "UX/UI + Technical team",
            how: "Ik ontwierp loading states en partial states binnen de interface states. Hierdoor kan de tafel of wand alvast laten zien dat MOBUS verbanden zoekt, voordat de definitieve AI-suggestie verschijnt.",
            insight: "AI-vertraging werd vertaald naar loading states and partial states.",
            steering: "De ervaring werd niet alleen technisch haalbaarder, maar ook rustiger en betrouwbaarder voor de gebruiker.",
            evidence: "Ontwerpregels voor loading states, partial states en AI-feedbackmomenten."
          },
          {
            id: "detail-act-4",
            title: "UX-regels voor visuele rust",
            lens: "UX Design",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Focus on User Outcomes",
            goal: "Voorkomen dat tokens, lijnen en AI-acties de tafel te druk maken.",
            why: "MOBUS moet rust brengen in een chaotische brainstorm. Als de tafel te veel informatie toont, veroorzaakt het prototype juist cognitieve overbelasting.",
            withWhom: "Intern team + UX/UI designer",
            how: "Ik stelde ontwerpregels op voor tokenstatussen, archiveren, wall output, empty state en informatielagen. De token moet vooral herkenbaar object blijven; extra details verschijnen via previews, pop-ups, telefoon of wand.",
            insight: "De tafel werd interactielaag; details en overzicht verschoven naar wand en telefoon.",
            steering: "De prototypefocus verschoof van “meer informatie tonen” naar “informatie op het juiste moment en op de juiste plek tonen.”",
            evidence: "UX-regels voor tokenstatussen, archiveren, empty state, wandoutput and informatielagen."
          },
          {
            id: "detail-act-6",
            title: "Usability test uitvoeren",
            lens: "User + UX Design",
            state: "planned",
            stages: ["Observe"],
            duration: 4,
            principle: "Focus on User Outcomes",
            goal: "Testen of gebruikers de MOBUS-flow begrijpen zonder te veel uitleg.",
            why: "Detail vraagt om toetsing van functionaliteit, interactie en gebruikervaring. Daarom moest ik testen of de uitgewerkte micro-interacties, tokenlogica and AI-nudges voor gebruikers logisch genoeg waren.",
            withWhom: "Doelgroepgebruikers + UX/UI team",
            how: "Gebruikers doorliepen de MOBUS-flow met telefoon, tokens, tafel en AI-acties. Ik observeerde waar zij vastliepen, welke functies uitleg nodig hadden en waar de overgang tussen app, token en tafel onduidelijk werd.",
            insight: "Gebruikers snapten de richting, maar misten uitleg, zichtbaarheid en samenhang tussen app, token en tafel. Beide Hills passen bij deze usability test.",
            steering: "De Detail-fase moest zich richten op microcopy, tooltips, tokenstatussen, visuele feedback, uitleg van AI-acties en een duidelijkere taakverdeling tussen telefoon, tafel en wand.",
            evidence: "Usability testdata, observaties en verbeterpunten."
          },
          {
            id: "detail-act-7",
            title: "Testinzichten verwerken",
            lens: "UX Design",
            state: "planned",
            stages: ["Reflect"],
            duration: 3,
            principle: "Restless Reinvention",
            goal: "Usabilityproblemen vertalen naar concrete prototypeverbeteringen.",
            why: "De test liet zien dat het concept waardevol was, maar dat gebruikers nog te veel moesten raden. Omdat MOBUS juist rust moet brengen, moesten onduidelijke interacties worden opgelost.",
            withWhom: "User + UX/UI team",
            how: "Ik zette per verbeterpunt op een rij wat er misging en welke concrete verbetering nodig was. Daarna koppelde ik deze verbeteringen aan onderdelen van het prototype.",
            insight: "De interface werd aangescherpt met microcopy, tooltips, previews en duidelijkere systeemfeedback. Voorbeelden van verbeteringen:\n- Placeholdertekst toevoegen bij titel en beschrijving.\n- Beschrijvingen tonen als previews, pop-ups of uitklapbare kaarten.\n- Tokens laten functioneren als herkenbaar object in plaats van informatiekaart.\n- Tooltips en korte labels toevoegen bij functies.\n- Verwijderen visueel herkenbaar maken.\n- Systeemacties en gebruikersacties visueel onderscheiden.\n- AI-nudge gerichter inzetten bij vastlopen of onduidelijke clusters.\n- Een aparte inspiratie-/strategieënlaag toevoegen.\n- Telefoon een vaste plek geven in de flow.\n- App, token en tafel sterker met elkaar verbinden.",
            steering: "De verbeteringen vormen input voor de laatste detailiteratie van het prototype.",
            evidence: "Verbeterpuntenmatrix met probleem, oorzaak en concrete verbetering."
          }
        ]
      },
      {
        id: "detail-hill-3",
        title: "Hill 3: Precieze AI-prikkel",
        focus: "Who: De gebruikers. What: Ontvangen pas bij stagnatie een gerichte AI-nudge of tegenstelling. Wow: Zodat ze uit hun denkpatroon komen zonder dat AI de regie overneemt.",
        activities: []
      }
    ]
  }
]

const storageKey = "bc73-process-map-v26";
let state = {
  activePhase: "strategy",
  activeLens: "All",
  visibleStates: ["planned"],
  phases: loadPhases(),
};

// Position mapping for each activity card to place them around the loop
const activityPositions = {
  // Strategy phase — positions locked to match approved layout (screenshot 2026-06-01)
  "strategy-act-1": {
    "Reflect": { top: "48%", left: "54%", tilt: "-0.5deg" }
  },
  "strategy-act-2": {
    "Reflect": { top: "43%", left: "36%", tilt: "-1deg" }
  },
  "strategy-act-8": {
    "Reflect": { top: "28%", left: "47%", tilt: "0.6deg" }
  },
  "strategy-act-9": {
    "Reflect": { top: "54%", left: "45%", tilt: "-0.4deg" }
  },
  "strategy-act-3": {
    "Observe": { top: "36%", left: "16%", tilt: "-1deg" }
  },
  "strategy-act-4": {
    "Observe": { top: "68%", left: "23%", tilt: "0.5deg" }
  },
  "strategy-act-5": {
    "Reflect": { top: "66%", left: "52%", tilt: "-0.8deg" }
  },
  "strategy-act-6": {
    "Observe": { top: "55%", left: "12%", tilt: "0.8deg" }
  },
  "strategy-act-7": {
    "Observe": { top: "65%", left: "38%", tilt: "0.7deg" }
  },
  "strategy-artifact-product-definition": {
    "Make": { top: "32%", left: "75%", tilt: "0.4deg" }
  },
  "strategy-artifact-ucdc": {
    "Make": { top: "45%", left: "66%", tilt: "-0.6deg" }
  },
  "strategy-artifact-team-canvas": {
    "Make": { top: "55%", left: "81%", tilt: "0.8deg" }
  },
  "strategy-artifact-empathy-maps": {
    "Make": { top: "72%", left: "70%", tilt: "-0.5deg" }
  },
  "strategy-artifact-literatuurstudie": {
    "Make": { top: "72%", left: "83%", tilt: "0.6deg" }
  },
  // Concept phase
  "concept-act-1a": {
    "Observe": { top: "26%", left: "13%", tilt: "-1.5deg" }
  },
  "concept-act-1b": {
    "Observe": { top: "45%", left: "16%", tilt: "0.8deg" }
  },
  "concept-act-1c": {
    "Observe": { top: "64%", left: "13%", tilt: "-0.8deg" }
  },
  "concept-act-2a": {
    "Reflect": { top: "24%", left: "42%", tilt: "1.1deg" }
  },
  "concept-act-2b": {
    "Reflect": { top: "42%", left: "51%", tilt: "-1deg" }
  },
  "concept-act-2c": {
    "Reflect": { top: "60%", left: "42%", tilt: "0.8deg" }
  },
  "concept-artifact-ideeen-1": {
    "Make": { top: "22%", left: "68%", tilt: "0.4deg" }
  },
  "concept-artifact-poster-speelse-blokkade": {
    "Make": { top: "30%", left: "82%", tilt: "-0.6deg" }
  },
  "concept-artifact-ideeen-2": {
    "Make": { top: "42%", left: "80%", tilt: "-0.8deg" }
  },
  "concept-artifact-poster-cognitieve-coupe": {
    "Make": { top: "50%", left: "68%", tilt: "0.8deg" }
  },
  "concept-artifact-ideeen-3": {
    "Make": { top: "62%", left: "68%", tilt: "0.7deg" }
  },
  "concept-artifact-poster-bouw-eerst": {
    "Make": { top: "70%", left: "82%", tilt: "-0.7deg" }
  },
  "concept-act-3": {
    "Reflect": { top: "72%", left: "50%", tilt: "1.2deg" }
  },
  "concept-act-5": {
    "Reflect": { top: "68%", left: "42%", tilt: "-2deg" }
  },
  // Structure phase — positions locked to match approved layout (screenshot 2026-06-01)
  "structure-act-1": {
    "Make": { top: "20%", left: "76%", tilt: "-2deg" }
  },
  "structure-artifact-content-inventory": {
    "Make": { top: "20%", left: "87%", tilt: "1deg" }
  },
  "structure-act-2": {
    "Reflect": { top: "28%", left: "42%", tilt: "1.5deg" }
  },
  "structure-act-3": {
    "Make": { top: "35%", left: "70%", tilt: "-2deg" }
  },
  "structure-artifact-user-flow": {
    "Make": { top: "40%", left: "84%", tilt: "-1deg" }
  },

  "structure-act-5": {
    "Reflect": { top: "55%", left: "43%", tilt: "-1.5deg" }
  },
  "structure-act-6": {
    "Observe": { top: "57%", left: "14%", tilt: "2deg" }
  },
  "structure-act-7": {
    "Reflect": { top: "68%", left: "45%", tilt: "-2deg" }
  },
  // Detail phase
  "detail-act-1": {
    "Make": { top: "20%", left: "76%", tilt: "2deg" }
  },
  "detail-act-2": {
    "Make": { top: "30%", left: "76%", tilt: "-2deg" }
  },
  "detail-act-3": {
    "Observe": { top: "50%", left: "12%", tilt: "-1deg" }
  },
  "detail-act-4": {
    "Reflect": { top: "25%", left: "42%", tilt: "1.5deg" }
  },
  "detail-act-5": {
    "Make": { top: "65%", left: "78%", tilt: "2deg" }
  },
  "detail-act-6": {
    "Observe": { top: "78%", left: "7%", tilt: "1deg" }
  },
  "detail-act-7": {
    "Reflect": { top: "60%", left: "45%", tilt: "-1.8deg" }
  },
  "detail-act-8": {
    "Make": { top: "80%", left: "76%", tilt: "-1.5deg" }
  },
  "detail-act-9": {
    "Reflect": { top: "80%", left: "45%", tilt: "1.5deg" }
  },
  "detail-act-10": {
    "Make": { top: "61%", left: "88%", tilt: "-1deg" }
  },
  "detail-act-11": {
    "Make": { top: "43%", left: "67%", tilt: "-1deg" }
  },
  "detail-act-12": {
    "Make": { top: "43%", left: "88%", tilt: "1deg" }
  }
};

// Target DOM Elements
const phaseTabs = document.querySelector("#phaseTabs");
const lensFilters = document.querySelector("#lensFilters");
const stateFilters = document.querySelector("#stateFilters");
const hillRail = document.querySelector("#hillRail");
const whiteboardActivities = document.querySelector("#whiteboardActivities");
const playbackCardContainer = document.querySelector("#playbackCardContainer");
const canvasPhaseTitle = document.querySelector("#canvasPhaseTitle");

const boardCanvas = document.querySelector("#boardCanvas");
const canvasContent = document.querySelector("#canvasContent");
const zoomLevelLabel = document.querySelector("#zoomLevel");
const zoomInBtn = document.querySelector("#zoomIn");
const zoomOutBtn = document.querySelector("#zoomOut");
const zoomResetBtn = document.querySelector("#zoomReset");

// Zoom constants and limits
const MIN_ZOOM = 0.55;
const MAX_ZOOM = 2.5;
const DEFAULT_ZOOM = 0.85;

// Zoom and Pan state variables
let zoom = DEFAULT_ZOOM;
let panX = 0;
let panY = 0;

let isDragging = false;
let startX = 0;
let startY = 0;

let isTouching = false;
let touchStartX = 0;
let touchStartY = 0;

let rafPending = false;
let connectionsRafPending = false;

function scheduleDrawConnections() {
  if (connectionsRafPending) return;
  connectionsRafPending = true;
  requestAnimationFrame(() => {
    connectionsRafPending = false;
    drawConnections();
  });
}

// Performance optimizations for Zoom and Pan
let boardCanvasRect = null;
function updateCanvasRect() {
  if (boardCanvas) {
    boardCanvasRect = boardCanvas.getBoundingClientRect();
  }
}

// Initial cache on load
updateCanvasRect();
if (boardCanvas) {
  boardCanvas.addEventListener("mouseenter", updateCanvasRect);
}

// Interaction state management to toggle filters during drag/zoom/pan
let interactionTimeout = null;
function startInteracting() {
  document.body.classList.add("is-interacting");
  if (interactionTimeout) clearTimeout(interactionTimeout);
}

function stopInteracting(delay = 150) {
  if (interactionTimeout) clearTimeout(interactionTimeout);
  interactionTimeout = setTimeout(() => {
    document.body.classList.remove("is-interacting");
  }, delay);
}

function applyTransform() {
  if (!canvasContent) return;
  if (window.innerWidth <= 1024) {
    canvasContent.style.transform = "";
    return;
  }
  canvasContent.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
  if (zoomLevelLabel) {
    zoomLevelLabel.textContent = `${Math.round(zoom * 100)}%`;
  }
}

// Throttled Wheel zoom variables
let wheelAccumulatedDelta = 0;
let wheelMouseX = 0;
let wheelMouseY = 0;
let wheelRafPending = false;

// Wheel zoom
if (boardCanvas) {
  boardCanvas.addEventListener("wheel", (e) => {
    if (window.innerWidth <= 1024) return;
    e.preventDefault();
    
    startInteracting();
    
    wheelAccumulatedDelta += e.deltaY;
    if (!boardCanvasRect) updateCanvasRect();
    const rect = boardCanvasRect || boardCanvas.getBoundingClientRect();
    wheelMouseX = e.clientX - rect.left;
    wheelMouseY = e.clientY - rect.top;
    
    if (!wheelRafPending) {
      wheelRafPending = true;
      requestAnimationFrame(() => {
        const zoomIntensity = 0.08;
        const worldX = (wheelMouseX - panX) / zoom;
        const worldY = (wheelMouseY - panY) / zoom;
        
        let newZoom;
        if (wheelAccumulatedDelta < 0) {
          newZoom = zoom * (1 + zoomIntensity);
        } else {
          newZoom = zoom / (1 + zoomIntensity);
        }
        
        newZoom = Math.min(Math.max(newZoom, MIN_ZOOM), MAX_ZOOM);
        
        panX = wheelMouseX - worldX * newZoom;
        panY = wheelMouseY - worldY * newZoom;
        zoom = newZoom;
        
        applyTransform();
        
        wheelAccumulatedDelta = 0;
        wheelRafPending = false;
        stopInteracting(150);
      });
    }
  }, { passive: false });

  // Mouse pan
  boardCanvas.addEventListener("mousedown", (e) => {
    if (window.innerWidth <= 1024) return;
    if (e.button !== 0) return; // Left click only
    if (e.target.closest("button, a, input, select, textarea, .activity-card")) return;
    
    startInteracting();
    
    isDragging = true;
    boardCanvas.classList.add("grabbing");
    if (canvasContent) canvasContent.classList.add("panning");
    startX = e.clientX - panX;
    startY = e.clientY - panY;
  });

  // Touch pan
  boardCanvas.addEventListener("touchstart", (e) => {
    if (window.innerWidth <= 1024) return;
    if (e.touches.length !== 1) return;
    if (e.target.closest("button, a, input, select, textarea, .activity-card")) return;
    
    startInteracting();
    
    isTouching = true;
    if (canvasContent) canvasContent.classList.add("panning");
    touchStartX = e.touches[0].clientX - panX;
    touchStartY = e.touches[0].clientY - panY;
  }, { passive: true });

  boardCanvas.addEventListener("touchmove", (e) => {
    if (!isTouching || e.touches.length !== 1) return;
    panX = e.touches[0].clientX - touchStartX;
    panY = e.touches[0].clientY - touchStartY;
    
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(() => {
        applyTransform();
        rafPending = false;
      });
    }
  }, { passive: true });

  boardCanvas.addEventListener("touchend", () => {
    isTouching = false;
    if (canvasContent) canvasContent.classList.remove("panning");
    stopInteracting(50);
  });
}

window.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  panX = e.clientX - startX;
  panY = e.clientY - startY;
  
  if (!rafPending) {
    rafPending = true;
    requestAnimationFrame(() => {
      applyTransform();
      rafPending = false;
    });
  }
});

window.addEventListener("mouseup", () => {
  if (isDragging) {
    isDragging = false;
    if (boardCanvas) {
      boardCanvas.classList.remove("grabbing");
    }
    if (canvasContent) {
      canvasContent.classList.remove("panning");
    }
    stopInteracting(50);
  }
});

window.addEventListener("resize", () => {
  updateCanvasRect();
  resetToDefault();
  drawConnections();
});

function zoomAtCenter(factor) {
  if (window.innerWidth <= 1024 || !boardCanvas) return;
  
  startInteracting();
  
  if (!boardCanvasRect) updateCanvasRect();
  const rect = boardCanvasRect || boardCanvas.getBoundingClientRect();
  const centerX = rect.width / 2;
  const centerY = rect.height / 2;
  
  const worldX = (centerX - panX) / zoom;
  const worldY = (centerY - panY) / zoom;
  
  let newZoom = zoom * factor;
  newZoom = Math.min(Math.max(newZoom, MIN_ZOOM), MAX_ZOOM);
  
  panX = centerX - worldX * newZoom;
  panY = centerY - worldY * newZoom;
  zoom = newZoom;
  
  applyTransform();
  
  stopInteracting(200);
}

function resetToDefault() {
  if (window.innerWidth <= 1024 || !boardCanvas) {
    zoom = 1;
    panX = 0;
    panY = 0;
    applyTransform();
    return;
  }
  if (!boardCanvasRect) updateCanvasRect();
  const rect = boardCanvasRect || boardCanvas.getBoundingClientRect();
  const canvasWidth = 2200;
  const canvasHeight = 2200;
  
  // Calculate zoom to fit canvas in viewport with some padding (50px)
  const padding = 50;
  const zoomX = (rect.width - padding * 2) / canvasWidth;
  const zoomY = (rect.height - padding * 2) / canvasHeight;
  
  // Choose the smaller zoom factor to ensure both width and height fit
  zoom = Math.min(zoomX, zoomY);
  // Clamp zoom to sensible bounds
  zoom = Math.min(Math.max(zoom, MIN_ZOOM), MAX_ZOOM);
  
  // Center the canvas content in the viewport
  panX = (rect.width - canvasWidth * zoom) / 2;
  panY = (rect.height - canvasHeight * zoom) / 2;
  
  applyTransform();
}

if (zoomInBtn) zoomInBtn.addEventListener("click", () => zoomAtCenter(1.2));
if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => zoomAtCenter(1 / 1.2));
if (zoomResetBtn) {
  zoomResetBtn.addEventListener("click", resetToDefault);
}

// Templates
const activityTemplate = document.querySelector("#activityTemplate");
const hillTemplate = document.querySelector("#hillTemplate");
const playbackTemplate = document.querySelector("#playbackTemplate");

const resetDemoBtn = document.querySelector("#resetDemo");
if (resetDemoBtn) resetDemoBtn.addEventListener("click", resetDemo);

resetToDefault();
render();

function loadPhases() {
  const stored = localStorage.getItem(storageKey);
  if (!stored) return structuredClone(seedPhases);
  try {
    const parsed = JSON.parse(stored);
    parsed.forEach((phase) => {
      const seedP = seedPhases.find(p => p.id === phase.id);
      if (seedP) {
        phase.period = seedP.period;
        phase.status = seedP.status;
        phase.focusLabel = seedP.focusLabel;
        phase.focusText = seedP.focusText;
      }
      if (phase.playback) {
        const seedPlayback = seedP?.playback;
        if (seedPlayback) {
          phase.playback.eyebrow      = seedPlayback.eyebrow;
          phase.playback.title        = seedPlayback.title;
          phase.playback.goal         = seedPlayback.goal;
          phase.playback.labelEvidence = seedPlayback.labelEvidence;
          phase.playback.labelDecision = seedPlayback.labelDecision;
          phase.playback.evidence     = seedPlayback.evidence;
          phase.playback.decision     = seedPlayback.decision;
          phase.playback.steering     = seedPlayback.steering;
          phase.playback.fullEvidence = seedPlayback.fullEvidence;
          phase.playback.fullDecision = seedPlayback.fullDecision;
          phase.playback.fullSteering = seedPlayback.fullSteering;
          phase.playback.fullConsequence = seedPlayback.fullConsequence ?? null;
          phase.playback.image        = seedPlayback.image ?? null;
        }
      }
      if (phase.hills) {
        phase.hills.forEach((hill) => {
          // Sync case-specific Hill titles and focus descriptions
          const seedPhase = seedPhases.find(p => p.id === phase.id);
          const seedHill = seedPhase ? seedPhase.hills.find(h => h.id === hill.id) : null;
          if (seedHill) {
            hill.title = seedHill.title;
            hill.focus = seedHill.focus;
          }

          if (hill.activities) {
            hill.activities = hill.activities.filter(activity => {
              return seedPhases.some(sp => 
                sp.hills.some(sh => 
                  sh.activities.some(sa => sa.id === activity.id)
                )
              );
            });

            if (seedHill && seedHill.activities) {
              seedHill.activities.forEach(sa => {
                if (!hill.activities.some(a => a.id === sa.id)) {
                  hill.activities.push(structuredClone(sa));
                }
              });
            }

            hill.activities.forEach((activity) => {
              if (activity.state === "actual") {
                activity.state = "planned";
              }
              
              // Find matching seed activity to copy new fields
              let seedAct = null;
              if (seedHill) {
                seedAct = seedHill.activities.find(a => a.id === activity.id);
              }
              if (!seedAct) {
                for (const sp of seedPhases) {
                  for (const sh of sp.hills) {
                    const sa = sh.activities.find(a => a.id === activity.id);
                    if (sa) {
                      seedAct = sa;
                      break;
                    }
                  }
                  if (seedAct) break;
                }
              }
              
              if (seedAct) {
                if (activity.duration === undefined) {
                  activity.duration = seedAct.duration;
                }
                activity.title = seedAct.title; // always sync case-specific method/title
                activity.why = seedAct.why;
                activity.withWhom = seedAct.withWhom;
                activity.how = seedAct.how;
                activity.insight = seedAct.insight;
                activity.goal = seedAct.goal; // always sync the simplified goal statement
                activity.steering = seedAct.steering; // sync steering
                activity.shortSteering = seedAct.shortSteering; // sync shortSteering
                activity.shortSteeringTitle = seedAct.shortSteeringTitle; // sync shortSteeringTitle
                activity.shortSteeringMeta = seedAct.shortSteeringMeta; // sync shortSteeringMeta
                activity.miniLoop = seedAct.miniLoop;
                
                // Sync new schema/fields from seed phases
                activity.lens = seedAct.lens;
                activity.stages = seedAct.stages;
                activity.state = seedAct.state;
                activity.principle = seedAct.principle;
                activity.image = seedAct.image;
                activity.images = seedAct.images;
                activity.artifactOnly = seedAct.artifactOnly;
                activity.artifactLabel = seedAct.artifactLabel;
              } else if (activity.duration === undefined) {
                activity.duration = 3;
              }
            });
          }
        });
      }
    });
    return parsed;
  } catch (e) {
    console.error("Error in loadPhases:", e);
    return structuredClone(seedPhases);
  }
}

function savePhases() {
  localStorage.setItem(storageKey, JSON.stringify(state.phases));
}

function activePhase() {
  return state.phases.find((phase) => phase.id === state.activePhase);
}

function render() {
  renderPhaseTabs();
  renderFilters();
  renderHeadings();
  renderHills();
  renderLoop();
  renderPlayback();
  renderAnchorCard();
  renderTimeBudget();
  applyTransform();
}

function renderPhaseTabs() {
  phaseTabs.innerHTML = "";
  state.phases.forEach((phase) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `phase-tab${phase.id === state.activePhase ? " active" : ""}`;
    button.innerHTML = `<strong>${phase.title}</strong>`;
    button.addEventListener("click", () => {
      state.activePhase = phase.id;
      render();
    });
    phaseTabs.append(button);
  });
}

function renderFilters() {
  state.activeLens = "All";

  if (lensFilters) {
    lensFilters.innerHTML = "";
  }

  if (!stateFilters) return;
  stateFilters.innerHTML = "";
  processStates.forEach((processState) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = `state-toggle${state.visibleStates.includes(processState.id) ? " active" : ""}`;
    button.textContent = processState.label;
    button.addEventListener("click", () => {
      toggleProcessState(processState.id);
      render();
    });
    stateFilters.append(button);
  });
}

function renderHeadings() {
  const phase = activePhase();
  document.body.dataset.phase = phase.id;
  if (canvasPhaseTitle) {
    canvasPhaseTitle.textContent = phase.title;
  }
}

function renderHills() {
  if (!hillRail) return;
  const phase = activePhase();
  hillRail.innerHTML = "";
  
  const tilts = ["-1.8deg", "1.2deg", "-0.8deg", "1.5deg"];
  
  phase.hills.forEach((hill, idx) => {
    const card = hillTemplate.content.firstElementChild.cloneNode(true);
    const flagColor = flagColors[idx % flagColors.length];
    
    card.id = `hill-${hill.id}`;
    card.style.setProperty("--flag-color", flagColor);
    card.style.setProperty("--tilt", tilts[idx % tilts.length]);
    
    // Remove "Hill X: " prefix from title
    card.querySelector("h2").textContent = hill.title.replace(/^Hill \d+:\s*/i, "");
    
    // Bold "Who:", "What:", "Wow:" in focus description
    const formattedFocus = hill.focus
      .replace(/Who:/gi, "<strong>Who:</strong>")
      .replace(/What:/gi, "<strong>What:</strong>")
      .replace(/Wow:/gi, "<strong>Wow:</strong>");
    card.querySelector("p").innerHTML = formattedFocus;
    
    const activeActs = filteredActivities(hill.activities);
    card.querySelector(".hill-meta span").textContent = `${activeActs.length} actief`;
    
    hillRail.append(card);
  });
}

function getLensColorVar(lens) {
  switch (lens) {
    case "UX Design": return "var(--ux)";
    case "Technology": return "var(--tech)";
    case "User": return "var(--user)";
    case "Business": return "var(--business)";
    default: return "#ffffff";
  }
}

function getPosition(activityId, stage, index) {
  // Check if we have custom saved positions in active phase state
  const phase = activePhase();
  let customPos = null;
  if (phase && phase.hills) {
    phase.hills.forEach((hill) => {
      if (hill.activities) {
        const act = hill.activities.find((a) => a.id === activityId);
        if (act && act.positions && act.positions[stage]) {
          customPos = act.positions[stage];
        }
      }
    });
  }
  if (customPos) return customPos;

  // Check if we have mapped coordinates
  if (activityPositions[activityId] && activityPositions[activityId][stage]) {
    return activityPositions[activityId][stage];
  }
  
  // Fallback layout math for dynamically added cards
  const tilts = ["-2.5deg", "1.8deg", "-1.2deg", "2deg"];
  const tilt = tilts[index % tilts.length];
  
  if (stage === "Observe") {
    const top = index === 0 ? "25%" : (index === 1 ? "60%" : `${80 + (index - 2) * 16}%`);
    const left = index % 2 === 0 ? "10%" : "6%";
    return { top, left, tilt };
  } else if (stage === "Reflect") {
    const lefts = ["38%", "54%", "45%"];
    const left = lefts[index % lefts.length];
    const top = index < 3 ? "34%" : `${50 + (index - 3) * 14}%`;
    return { top, left, tilt };
  } else if (stage === "Make") {
    const top = index === 0 ? "25%" : (index === 1 ? "60%" : `${80 + (index - 2) * 16}%`);
    const left = index % 2 === 0 ? "76%" : "80%";
    return { top, left, tilt };
  }
  
  return { top: "50%", left: "50%", tilt: "0deg" };
}

function bindCardDrag(card, activityId, stage, onOpen) {
  let hasDragged = false;
  let dragStartX = 0;
  let dragStartY = 0;

  // Click handler for mobile and desktop click/taps
  card.addEventListener("click", (e) => {
    if (e.target.closest("button, a, input, select, textarea")) return;
    if (hasDragged) {
      hasDragged = false;
      return;
    }
    
    if (document.body.classList.contains("edit-connections-mode")) {
      handleConnectionCardClick(activityId, stage, card);
      return;
    }
    
    if (typeof onOpen === "function") {
      onOpen();
      return;
    }

    openActivityModal(activityId, stage);
  });

  // Mouse drag
  card.addEventListener("mousedown", (e) => {
    if (window.innerWidth <= 1024) return;
    if (e.button !== 0) return; // Left click only
    if (e.target.closest("button, a, input, select, textarea")) return;
    
    startInteracting();
    
    e.preventDefault();
    e.stopPropagation();
    
    const rect = card.getBoundingClientRect();
    const parentRect = canvasContent.getBoundingClientRect();
    
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;
    
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    hasDragged = false;
    
    card.classList.add("dragging");
    
    function onMouseMove(moveEvent) {
      const dist = Math.hypot(moveEvent.clientX - dragStartX, moveEvent.clientY - dragStartY);
      if (dist > 5) {
        hasDragged = true;
      }
      
      const newLeftPx = (moveEvent.clientX - parentRect.left - offsetX * zoom) / zoom;
      const newTopPx = (moveEvent.clientY - parentRect.top - offsetY * zoom) / zoom;
      
      const leftPercent = (newLeftPx / (parentRect.width / zoom)) * 100;
      const topPercent = (newTopPx / (parentRect.height / zoom)) * 100;
      
      const boundedLeft = Math.max(0, Math.min(leftPercent, 95));
      const boundedTop = Math.max(0, Math.min(topPercent, 95));
      
      card.style.left = `${boundedLeft}%`;
      card.style.top = `${boundedTop}%`;
      scheduleDrawConnections();
    }
    
    function onMouseUp() {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      
      card.classList.remove("dragging");
      
      // Keep hasDragged flag slightly longer to prevent click event
      if (hasDragged) {
        setTimeout(() => { hasDragged = false; }, 50);
      }
      
      const finalLeft = card.style.left;
      const finalTop = card.style.top;
      
      const phase = activePhase();
      if (phase && phase.hills) {
        phase.hills.forEach((hill) => {
          if (hill.activities) {
            const act = hill.activities.find((a) => a.id === activityId);
            if (act) {
              if (!act.positions) act.positions = {};
              act.positions[stage] = { top: finalTop, left: finalLeft, tilt: card.style.getPropertyValue("--tilt") || "0deg" };
            }
          }
        });
      }
      
      savePhases();
      stopInteracting(50);
    }
    
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  });

  // Touch drag
  card.addEventListener("touchstart", (e) => {
    if (window.innerWidth <= 1024) return;
    if (e.touches.length !== 1) return;
    if (e.target.closest("button, a, input, select, textarea")) return;
    
    e.stopPropagation();
    
    startInteracting();
    
    const rect = card.getBoundingClientRect();
    const parentRect = canvasContent.getBoundingClientRect();
    
    const offsetX = e.touches[0].clientX - rect.left;
    const offsetY = e.touches[0].clientY - rect.top;
    
    dragStartX = e.touches[0].clientX;
    dragStartY = e.touches[0].clientY;
    hasDragged = false;
    
    card.classList.add("dragging");
    
    function onTouchMove(moveEvent) {
      if (moveEvent.touches.length !== 1) return;
      
      const dist = Math.hypot(moveEvent.touches[0].clientX - dragStartX, moveEvent.touches[0].clientY - dragStartY);
      if (dist > 5) {
        hasDragged = true;
      }
      
      const newLeftPx = (moveEvent.touches[0].clientX - parentRect.left - offsetX * zoom) / zoom;
      const newTopPx = (moveEvent.touches[0].clientY - parentRect.top - offsetY * zoom) / zoom;
      
      const leftPercent = (newLeftPx / (parentRect.width / zoom)) * 100;
      const topPercent = (newTopPx / (parentRect.height / zoom)) * 100;
      
      const boundedLeft = Math.max(0, Math.min(leftPercent, 95));
      const boundedTop = Math.max(0, Math.min(topPercent, 95));
      
      card.style.left = `${boundedLeft}%`;
      card.style.top = `${boundedTop}%`;
      scheduleDrawConnections();
    }
    
    function onTouchEnd() {
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      
      card.classList.remove("dragging");
      
      if (hasDragged) {
        setTimeout(() => { hasDragged = false; }, 50);
      }
      
      const finalLeft = card.style.left;
      const finalTop = card.style.top;
      
      const phase = activePhase();
      if (phase && phase.hills) {
        phase.hills.forEach((hill) => {
          if (hill.activities) {
            const act = hill.activities.find((a) => a.id === activityId);
            if (act) {
              if (!act.positions) act.positions = {};
              act.positions[stage] = { top: finalTop, left: finalLeft, tilt: card.style.getPropertyValue("--tilt") || "0deg" };
            }
          }
        });
      }
      
      savePhases();
      stopInteracting(50);
    }
    
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
  }, { passive: true });
}

function getPrincipleIconSvg(principle) {
  if (!principle) return "";
  const lower = principle.toLowerCase();
  
  // Restless Reinvention (uses path from loop.svg, thickened with stroke)
  if (lower.includes("reinvention") || lower.includes("reinvent")) {
    return `<svg class="icon-svg" viewBox="0 0 32 32"><path d="M23.625,22.5875a6.1287,6.1287,0,0,1-4.5-1.9l-3.1-3.2-3.1,3.2a6.4582,6.4582,0,0,1-9.1,0,7.028,7.028,0,0,1-1.8-4.7,6.6547,6.6547,0,0,1,1.9-4.7,6.3375,6.3375,0,0,1,9,0l3.1,3.2,3.1-3.2a6.3375,6.3375,0,0,1,9,0,6.8282,6.8282,0,0,1,0,9.4A6.5418,6.5418,0,0,1,23.625,22.5875Zm-6.2-6.6,3.1,3.3a4.4061,4.4061,0,0,0,6.2,0,4.9077,4.9077,0,0,0,0-6.6,4.4061,4.4061,0,0,0-6.2,0Zm-9-4.6a4.1582,4.1582,0,0,0-3.1,1.3,4.8385,4.8385,0,0,0,0,6.6,4.4061,4.4061,0,0,0,6.2,0l3.1-3.3-3.1-3.3A4.7706,4.7706,0,0,0,8.425,11.3875Z" fill="currentColor" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;
  }
  
  // Diverse Empowered Teams (custom three dots matching uploaded image)
  if (lower.includes("diverse") || lower.includes("empowered") || lower.includes("team")) {
    return `<svg class="icon-svg" viewBox="0 0 32 32"><circle cx="10" cy="22" r="5" fill="currentColor" /><circle cx="22" cy="22" r="5" fill="currentColor" /><circle cx="22" cy="10" r="5" fill="currentColor" /></svg>`;
  }
  
  // Focus on User Outcomes (solid circle)
  if (lower.includes("user outcome") || lower.includes("outcome")) {
    return `<svg class="icon-svg" viewBox="0 0 32 32"><circle cx="16" cy="16" r="8" fill="currentColor" /></svg>`;
  }
  
  // Default / Other
  return `<svg class="icon-svg" viewBox="0 0 32 32"><path d="M16 4 L19 13 L28 16 L19 19 L16 28 L13 19 L4 16 L13 13 Z" fill="currentColor" /></svg>`;
}

function getFirstSentence(text) {
  if (!text) return "";
  // Strip leading "Kernresultaat:", "Kernbijsturing:", "Resultaat:", "Consequentie:" etc.
  let cleaned = text.replace(/^(Kernresultaat|Kernbijsturing|Resultaat|Consequentie voor proces|Consequentie|Evaluatie)\s*:\s*/i, "");
  // Find first period followed by whitespace or end of string
  const match = cleaned.match(/^([^.!?]+[.!?])(?=\s|$)/);
  if (match) {
    return match[1].trim();
  }
  return cleaned.trim();
}

function renderLoop() {
  if (!whiteboardActivities) return;
  whiteboardActivities.innerHTML = "";
  
  let totalRendered = 0;
  
  stages.forEach((stage) => {
    const stageActs = activitiesForStage(stage);
    
    stageActs.forEach(({ activity, hill }, idx) => {
      const card = activityTemplate.content.firstElementChild.cloneNode(true);
      card.id = `card-${activity.id}-${stage}`;
      card.classList.add(`${activity.state}-card`);

      if (activity.artifactOnly) {
        card.classList.add("artifact-card");
        card.innerHTML = `
          <div class="artifact-image-frame">
            <img src="${activity.image}" alt="${activity.artifactLabel || activity.title}" loading="lazy" decoding="async" />
          </div>
          <p class="artifact-label">${activity.artifactLabel || activity.title}</p>
        `;

        const pos = getPosition(activity.id, stage, idx);
        card.style.top = pos.top;
        if (pos.left) card.style.left = pos.left;
        if (pos.right) card.style.right = pos.right;
        card.style.setProperty("--tilt", pos.tilt);
        bindCardDrag(card, activity.id, stage, () => openImageLightbox(activity.image, activity.artifactLabel || activity.title));
        whiteboardActivities.append(card);
        totalRendered++;
        return;
      }
      
      const showAdjustment = activity.state === "adjustment" && state.visibleStates.includes("adjustment");
      const isBijsturingCard = ["detail-act-10", "structure-act-7"].includes(activity.id);
      if (activity.state === "adjustment" && isBijsturingCard) {
        card.classList.add("adjustment-card");
      } else {
        card.classList.remove("adjustment-card");
      }
      
      // 1. Goal (Doel) is main text at the top
      card.querySelector(".activity-goal-text").textContent = getFirstSentence(activity.goal);
      
      // 2. Method (Titel) is small subtitle below it
      card.querySelector(".activity-method-text").textContent = activity.title;
      
      // 3. Perspectief (badge, UX Design -> UX/UI)
      // Render multiple lens badges if present (e.g. UX Design + User)
      const lensBadgeContainer = card.querySelector(".activity-meta-badges");
      if (lensBadgeContainer) {
        lensBadgeContainer.innerHTML = "";
        const lensesList = activity.lens.split(/[+,]/).map(s => s.trim());
        lensesList.forEach(lens => {
          let lensText = lens;
          if (lensText === "UX Design") {
            lensText = "UX/UI";
          }
          const badge = document.createElement("span");
          badge.className = `tag tag-lens lens-${lensClass(lens)}`;
          badge.textContent = lensText;
          lensBadgeContainer.appendChild(badge);
        });
      }
      
      // 4. Hill (badge with ▲ prefix, stripped from 'Hill X:')
      const cleanHillTitle = "▲ " + hill.title.replace(/^Hill \d+:\s*/i, "");
      const hillTag = card.querySelector(".tag-hill");
      hillTag.textContent = cleanHillTitle;
      
      const hillIndex = activePhase().hills.findIndex(h => h.id === hill.id);
      const hillColor = flagColors[hillIndex % flagColors.length];
      hillTag.style.borderColor = "var(--ink)";
      hillTag.style.backgroundColor = hillColor;
      
      // Determine contrast color: white for purple (#9d4edd) and blue (#339af0)
      const textColor = (hillColor === "#9d4edd" || hillColor === "#339af0") ? "#ffffff" : "var(--ink)";
      hillTag.style.color = textColor;
      
      // 5. Principe (badge with SVG icon)
      const principleTag = card.querySelector(".tag-principle");
      if (activity.principle) {
        principleTag.style.display = "inline-flex";
        principleTag.innerHTML = getPrincipleIconSvg(activity.principle) + "<span>" + activity.principle + "</span>";
      } else {
        principleTag.style.display = "none";
        principleTag.innerHTML = "";
      }
      
      // 6. Bijsturing highlight strip (if state is adjustment and adjustment is active)
      const steeringSection = card.querySelector(".activity-result-section.type-bijsturing");
      if (showAdjustment && (activity.steering || activity.shortSteering || activity.shortSteeringTitle)) {
        steeringSection.style.display = "block";
        const titleEl = steeringSection.querySelector(".activity-result-title");
        const metaEl = steeringSection.querySelector(".activity-result-meta");
        
        if (activity.shortSteeringTitle) {
          titleEl.textContent = activity.shortSteeringTitle;
          if (activity.shortSteeringMeta) {
            const htmlLines = activity.shortSteeringMeta.split('\n').map(line => {
              const colonIndex = line.indexOf(':');
              if (colonIndex !== -1) {
                const label = line.substring(0, colonIndex).trim();
                const value = line.substring(colonIndex + 1).trim();
                return `<div class="meta-row"><span class="meta-label">${label}</span><span class="meta-value">${value}</span></div>`;
              }
              return `<div class="meta-row-fallback">${line}</div>`;
            });
            metaEl.innerHTML = htmlLines.join('');
            metaEl.style.display = "block";
          } else {
            metaEl.innerHTML = "";
            metaEl.style.display = "none";
          }
        } else {
          titleEl.textContent = activity.shortSteering || getFirstSentence(activity.steering);
          metaEl.style.display = "none";
        }
      } else {
        steeringSection.style.display = "none";
      }

      // 7. Image preview on the card itself
      const imagePreview = card.querySelector(".activity-image-preview");
      if (imagePreview) {
        if (activity.images && activity.images.length > 0) {
          imagePreview.className = "activity-image-preview multi-preview";
          imagePreview.style.display = "flex";
          imagePreview.innerHTML = activity.images.map(imgSrc => 
            `<div class="card-thumb">
              <img src="${imgSrc}" loading="lazy" decoding="async" />
             </div>`
          ).join('');
          
          const thumbs = imagePreview.querySelectorAll(".card-thumb");
          thumbs.forEach((thumb, idx) => {
            thumb.onclick = (e) => {
              e.stopPropagation();
              let label = "Concept Poster";
              const imgSrc = activity.images[idx];
              if (imgSrc.includes("blokkade")) label = "Concept: De Speelse Blokkade";
              else if (imgSrc.includes("coupe")) label = "Concept: De Cognitieve Coupé";
              else if (imgSrc.includes("bouw")) label = "Concept: Bouw eerst, Praat later";
              openImageLightbox(imgSrc, label);
            };
          });
        } else if (activity.image) {
          imagePreview.className = "activity-image-preview";
          imagePreview.style.display = "block";
          imagePreview.innerHTML = `<img src="${activity.image}" alt="Voorbeeld" loading="lazy" decoding="async" />`;
          imagePreview.onclick = (e) => {
            e.stopPropagation(); // prevent opening the main activity modal
            openImageLightbox(activity.image, activity.title);
          };
        } else {
          imagePreview.className = "activity-image-preview";
          imagePreview.style.display = "none";
          imagePreview.innerHTML = "";
          imagePreview.onclick = null;
        }
      }

      // Position the card absolutely
      const pos = getPosition(activity.id, stage, idx);
      card.style.top = pos.top;
      if (pos.left) card.style.left = pos.left;
      if (pos.right) card.style.right = pos.right;
      card.style.setProperty("--tilt", pos.tilt);
      
      bindCardDrag(card, activity.id, stage);
      whiteboardActivities.append(card);
      totalRendered++;
    });
  });

  // Render connection paths between cards
  drawConnections();
}

function openActivityModal(activityId, stage) {
  const phase = activePhase();
  let activity = null;
  let hill = null;
  let hillIndex = -1;
  
  if (phase && phase.hills) {
    for (let i = 0; i < phase.hills.length; i++) {
      const h = phase.hills[i];
      const act = h.activities.find(a => a.id === activityId);
      if (act) {
        activity = act;
        hill = h;
        hillIndex = i;
        break;
      }
    }
  }
  
  if (!activity || !hill) return;
  
  const modal = document.querySelector("#activityModal");
  if (!modal) return;
  
  // Lens flags (supporting multiple lenses)
  const lensContainer = modal.querySelector("#modalLensIndicators");
  if (lensContainer) {
    lensContainer.innerHTML = "";
    const lensesList = activity.lens.split(/[+,]/).map(s => s.trim());
    lensesList.forEach(lens => {
      const flag = document.createElement("div");
      flag.className = "lens-flag";
      flag.style.setProperty("--flag-color", getLensColorVar(lens));
      flag.title = lens;
      lensContainer.appendChild(flag);
    });
  }
  
  // Meta badges
  const stageBadge = modal.querySelector("#modalStageBadge");
  if (stageBadge) {
    stageBadge.textContent = stage;
  }
  
  const hillBadge = modal.querySelector("#modalHillBadge");
  if (hillBadge) {
    const hillNum = hillIndex !== -1 ? hillIndex + 1 : 1;
    const hillColor = flagColors[hillIndex % flagColors.length];
    hillBadge.innerHTML = `▲ Hill ${hillNum}`;
    hillBadge.title = hill.title;
    hillBadge.style.backgroundColor = hillColor;
    hillBadge.style.borderColor = hillColor;
    hillBadge.style.color = "#ffffff";
  }
  
  // Title and Goal
  modal.querySelector("#modalTitle").textContent = activity.title;
  modal.querySelector("#modalGoal").textContent = activity.goal;
  
  // Section contents
  modal.querySelector("#modalSectionWhy p").textContent = activity.why || activity.relevance || "Geen details beschikbaar.";
  modal.querySelector("#modalSectionWithWhom p").textContent = activity.withWhom || "Niet gespecificeerd.";
  modal.querySelector("#modalSectionHow p").textContent = activity.how || "Niet gespecificeerd.";
  modal.querySelector("#modalSectionInsight p").textContent = activity.insight || "Niet gespecificeerd.";
  modal.querySelector("#modalSectionSteering p").textContent = activity.steering || "Geen bijsturing bekend.";
  
  const steeringHeading = modal.querySelector("#modalSectionSteering h2");
  if (steeringHeading) steeringHeading.textContent = "Vervolgstap";
  
  // Evidence/output is intentionally hidden in all expanded activity modals.
  const modalGallery = modal.querySelector(".modal-image-gallery");
  if (modalGallery) {
    modalGallery.remove();
  }

  renderActivityMiniLoop(modal, activity, stage);
  
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
  scheduleMiniLoopConnectorSync(modal);
}

function miniLoopEntriesForActivity(activity) {
  const fallback = {
    Observe: activity.why || activity.relevance || "Geen details beschikbaar.",
    Reflect: activity.insight || "Geen reflectie vastgelegd.",
    Make: activity.steering || "Geen vervolgstap vastgelegd.",
  };

  const custom = activity.miniLoop || {};
  return {
    defaultStage: custom.defaultStage || null,
    phases: {
      Observe: custom.Observe || fallback.Observe,
      Reflect: custom.Reflect || fallback.Reflect,
      Make: custom.Make || fallback.Make,
    },
  };
}

function renderActivityMiniLoop(modal, activity, stage) {
  const miniLoop = modal.querySelector("#modalMiniLoop");
  if (!miniLoop) return;

  const entries = miniLoopEntriesForActivity(activity);
  const titleEl = miniLoop.querySelector("#miniLoopDetailTitle");
  const textEl = miniLoop.querySelector("#miniLoopDetailText");
  const radios = Array.from(miniLoop.querySelectorAll('input[name="activityMiniLoopPhase"]'));
  const defaultStage = entries.defaultStage || (entries.phases[stage] ? stage : "Observe");

  function activePhaseValue() {
    return radios.find((radio) => radio.checked)?.value || defaultStage;
  }

  function updateConnectorPosition(activePhase) {
    const activeRadio = radios.find((radio) => radio.value === activePhase);
    const radioDot = activeRadio?.parentElement?.querySelector("i");
    if (!radioDot) {
      miniLoop.style.setProperty("--mini-loop-connector-left", "50%");
      return;
    }

    const miniRect = miniLoop.getBoundingClientRect();
    const miniStyles = getComputedStyle(miniLoop);
    const dotRect = radioDot.getBoundingClientRect();
    const dotCenter = dotRect.left + dotRect.width / 2 - miniRect.left - (parseFloat(miniStyles.paddingLeft) || 0);
    miniLoop.style.setProperty("--mini-loop-connector-left", `${dotCenter}px`);
  }

  function setPhase(phase) {
    const activePhase = entries.phases[phase] ? phase : "Observe";
    if (titleEl) titleEl.textContent = activePhase;
    if (textEl) textEl.textContent = entries.phases[activePhase] || "";
    radios.forEach((radio) => {
      radio.checked = radio.value === activePhase;
    });
    updateConnectorPosition(activePhase);
  }

  radios.forEach((radio) => {
    radio.onchange = () => setPhase(radio.value);
  });

  setPhase(defaultStage);
  modal.syncMiniLoopConnector = () => updateConnectorPosition(activePhaseValue());
}

function scheduleMiniLoopConnectorSync(modal) {
  if (typeof modal.syncMiniLoopConnector !== "function") return;

  const sync = () => modal.syncMiniLoopConnector();
  sync();
  requestAnimationFrame(sync);
  requestAnimationFrame(() => requestAnimationFrame(sync));
  window.setTimeout(sync, 150);
  window.setTimeout(sync, 500);

  if (document.fonts?.ready) {
    document.fonts.ready.then(sync).catch(() => {});
  }
}

function closeActivityModal() {
  const modal = document.querySelector("#activityModal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

// Bind close events
const modalCloseBtn = document.querySelector("#modalCloseBtn");
const activityModal = document.querySelector("#activityModal");

if (modalCloseBtn) {
  modalCloseBtn.addEventListener("click", closeActivityModal);
}
if (activityModal) {
  activityModal.addEventListener("click", (e) => {
    if (e.target === activityModal) {
      closeActivityModal();
    }
  });
}

// Playback Modal functions & close bindings
function openPlaybackModal() {
  const modal = document.querySelector("#playbackModal");
  if (!modal) return;
  
  const phase = activePhase();
  modal.querySelector("#playbackModalTitle").textContent = phase.playback.title || `${phase.title} playback`;
  
  modal.querySelector("#playbackModalSectionEvidence p").textContent = phase.playback.fullEvidence || phase.playback.evidence || "Geen details.";
  modal.querySelector("#playbackModalSectionDecision p").textContent = phase.playback.fullDecision || phase.playback.decision || "Geen details.";
  modal.querySelector("#playbackModalSectionSteering p").textContent = phase.playback.fullSteering || phase.playback.steering || "Geen details.";
  
  const consequenceSec = modal.querySelector("#playbackModalSectionConsequence");
  if (phase.playback.fullConsequence) {
    consequenceSec.style.display = "block";
    consequenceSec.querySelector("p").textContent = phase.playback.fullConsequence;
  } else {
    consequenceSec.style.display = "none";
  }
  
  // Remove existing image in playback modal if any
  let modalImg = modal.querySelector(".playback-modal-image-container");
  if (modalImg) modalImg.remove();
  
  if (phase.playback.image) {
    const imgSec = document.createElement("section");
    imgSec.className = "modal-section-full playback-modal-image-container";
    imgSec.innerHTML = `
      <h2>Gekozen Concept</h2>
      <div style="border: 2.5px solid var(--ink); border-radius: 4px; overflow: hidden; cursor: pointer; max-height: 250px; max-width: 400px; background: white; box-shadow: 4px 4px 0 rgba(17, 17, 15, 0.15); margin-top: 10px; transition: transform 0.2s;">
        <img src="${phase.playback.image}" alt="Concept visualisering" loading="lazy" decoding="async" style="width: 100%; display: block; object-fit: contain;" />
      </div>
    `;
    const innerContainer = imgSec.querySelector("div");
    innerContainer.onmouseenter = () => { innerContainer.style.transform = "scale(1.02)"; };
    innerContainer.onmouseleave = () => { innerContainer.style.transform = "none"; };
    innerContainer.onclick = () => {
      openImageLightbox(phase.playback.image, "Concept: De Denk-Doe Bus");
    };
    modal.querySelector(".modal-body-grid").appendChild(imgSec);
  }
  
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
}

function closePlaybackModal() {
  const modal = document.querySelector("#playbackModal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

const playbackModalCloseBtn = document.querySelector("#playbackModalCloseBtn");
const playbackModal = document.querySelector("#playbackModal");

if (playbackModalCloseBtn) {
  playbackModalCloseBtn.addEventListener("click", closePlaybackModal);
}
if (playbackModal) {
  playbackModal.addEventListener("click", (e) => {
    if (e.target === playbackModal) {
      closePlaybackModal();
    }
  });
}

// Lightbox Modal functions
function openImageLightbox(imageSrc, title) {
  const modal = document.querySelector("#imageLightboxModal");
  if (!modal) return;
  const img = modal.querySelector("#lightboxImage");
  if (img) {
    img.src = imageSrc;
    img.alt = title || "Conceptposter";
  }
  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");
}

function closeImageLightbox() {
  const modal = document.querySelector("#imageLightboxModal");
  if (!modal) return;
  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");
}

const lightboxCloseBtn = document.querySelector("#lightboxCloseBtn");
const imageLightboxModal = document.querySelector("#imageLightboxModal");

if (lightboxCloseBtn) {
  lightboxCloseBtn.addEventListener("click", closeImageLightbox);
}
if (imageLightboxModal) {
  imageLightboxModal.addEventListener("click", (e) => {
    if (e.target === imageLightboxModal) {
      closeImageLightbox();
    }
  });
}


window.addEventListener("keydown", (e) => {
  if (e.target.closest("input, textarea, select, [contenteditable='true']")) return;

  if (e.key === "Escape") {
    closeActivityModal();
    closePlaybackModal();
  }

  if (e.key === "+" || e.key === "=") {
    e.preventDefault();
    zoomAtCenter(1.2);
  } else if (e.key === "-") {
    e.preventDefault();
    zoomAtCenter(1 / 1.2);
  } else if (e.key === "0") {
    e.preventDefault();
    resetToDefault();
  }
});


function renderAnchorCard() {
  const phase = activePhase();
  const card = document.querySelector("#strategyAnchorCard");
  if (!card) return;
  const eyebrow = card.querySelector(".anchor-eyebrow");
  const desc = card.querySelector(".anchor-desc");
  if (eyebrow) eyebrow.textContent = phase.focusLabel || `${phase.title} focus`;
  if (desc) desc.textContent = phase.focusText || phase.subtitle || "";
}

function renderPlayback() {
  if (!playbackCardContainer) return;
  const phase = activePhase();
  playbackCardContainer.innerHTML = "";
  
  const card = playbackTemplate.content.firstElementChild.cloneNode(true);
  card.id = "playback-card";
  const eyebrow = card.querySelector(".playback-eyebrow");
  if (eyebrow) eyebrow.textContent = phase.playback.eyebrow || "Playback";
  
  if (phase.playback.goal) {
    card.querySelector("h2").textContent = phase.playback.goal;
  } else {
    card.querySelector("h2").textContent = phase.playback.title || `${phase.title} playback`;
  }
  
  // Apply custom section labels if defined, otherwise use defaults
  const labelEvidence = phase.playback.labelEvidence || "Evaluatie";
  const labelDecision = phase.playback.labelDecision || "Besluit";
  card.querySelector('[data-field="evidence"]').closest(".playback-item").querySelector("strong").textContent = labelEvidence;
  card.querySelector('[data-field="decision"]').closest(".playback-item").querySelector("strong").textContent = labelDecision;
  
  card.querySelector('[data-field="evidence"]').textContent = phase.playback.evidence || "";
  card.querySelector('[data-field="decision"]').textContent = phase.playback.decision || "";
  
  // Hide Bijsturing section when steering is null/empty
  const bijsturingItem = card.querySelector(".playback-item-bijsturing");
  if (bijsturingItem) {
    if (phase.playback.steering) {
      bijsturingItem.style.display = "";
      card.querySelector('[data-field="steering"]').textContent = phase.playback.steering;
    } else {
      bijsturingItem.style.display = "none";
    }
  }
  
  card.addEventListener("click", openPlaybackModal);
  
  playbackCardContainer.append(card);
  
  if (phase.playback.image) {
    const imgWrapper = document.createElement("div");
    imgWrapper.className = "playback-image-preview";
    imgWrapper.style.marginTop = "20px";
    imgWrapper.style.border = "3px solid var(--ink)";
    imgWrapper.style.borderRadius = "4px";
    imgWrapper.style.overflow = "hidden";
    imgWrapper.style.background = "white";
    imgWrapper.style.cursor = "pointer";
    imgWrapper.style.boxShadow = "6px 6px 0 rgba(17, 17, 15, 0.15)";
    imgWrapper.style.transform = "rotate(-0.3deg)";
    imgWrapper.style.transition = "transform 0.2s, box-shadow 0.2s";
    
    imgWrapper.innerHTML = `
      <img src="${phase.playback.image}" alt="Playback visualisering" loading="lazy" decoding="async" style="width: 100%; display: block; object-fit: contain; max-height: 380px;" />
    `;
    
    imgWrapper.onmouseenter = () => {
      imgWrapper.style.transform = "translateY(-3px) scale(1.01) rotate(0deg)";
      imgWrapper.style.boxShadow = "8px 8px 0 rgba(17, 17, 15, 0.18)";
    };
    imgWrapper.onmouseleave = () => {
      imgWrapper.style.transform = "rotate(-0.3deg)";
      imgWrapper.style.boxShadow = "6px 6px 0 rgba(17, 17, 15, 0.15)";
    };
    
    imgWrapper.onclick = () => {
      openImageLightbox(phase.playback.image, "Concept: De Denk-Doe Bus");
    };
    
    playbackCardContainer.append(imgWrapper);
  }
}

function renderTimeBudget() {
  const timePeriodLabel = document.querySelector("#timePeriodLabel");
  const timePeriodValue = document.querySelector("#timePeriodValue");
  const timeStatusLabel = document.querySelector("#timeStatusLabel");
  const plannedDaysValue = document.querySelector("#plannedDaysValue");
  const timeProgressFill = document.querySelector("#timeProgressFill");
  if (!plannedDaysValue) return;

  const phase = activePhase();

  if (phase.period && phase.status) {
    if (timePeriodLabel) timePeriodLabel.textContent = "Periode:";
    if (timePeriodValue) timePeriodValue.innerHTML = phase.period;
    if (timeStatusLabel) timeStatusLabel.textContent = "Status:";
    plannedDaysValue.textContent = phase.status;
    if (phase.status === "Voltooid") {
      plannedDaysValue.style.color = "var(--planned)";
    } else {
      plannedDaysValue.style.color = "var(--adjustment)";
    }
    plannedDaysValue.style.fontWeight = "bold";
    if (timeProgressFill) timeProgressFill.style.width = "100%";
  } else {
    if (timePeriodLabel) timePeriodLabel.textContent = "Duur:";
    if (timePeriodValue) timePeriodValue.textContent = "3 weken (15 dagen)";
    if (timeStatusLabel) timeStatusLabel.textContent = "Gepland:";
    plannedDaysValue.style.color = "";
    plannedDaysValue.style.fontWeight = "";
    
    let totalDays = 0;
    phase.hills.forEach((hill) => {
      const activeActs = filteredActivities(hill.activities);
      activeActs.forEach((act) => {
        totalDays += act.duration || 0;
      });
    });

    plannedDaysValue.textContent = `${totalDays} ${totalDays === 1 ? 'dag' : 'dagen'}`;
    if (timeProgressFill) {
      const percentage = Math.min((totalDays / 15) * 100, 100);
      timeProgressFill.style.width = `${percentage}%`;
    }
  }
}

function resetDemo() {
  state.phases = structuredClone(seedPhases);
  savePhases();
  activityConnections = structuredClone(defaultActivityConnections);
  saveConnections();
  resetToDefault();
  render();
}

function toggleProcessState(processState) {
  if (state.visibleStates.includes(processState)) {
    state.visibleStates = state.visibleStates.filter((item) => item !== processState);
  } else {
    state.visibleStates = [...state.visibleStates, processState];
  }
}

function filteredActivities(activities) {
  return activities.filter((activity) => {
    const matchesLens = state.activeLens === "All" || 
                        activity.lens.split(/[+,]/).map(s => s.trim()).includes(state.activeLens);
    const matchesState = state.visibleStates.includes(activity.state) || 
                         (activity.state === "adjustment" && state.visibleStates.includes("planned"));
    return matchesLens && matchesState;
  });
}

function activitiesForStage(stage) {
  return activePhase().hills.flatMap((hill) =>
    filteredActivities(hill.activities)
      .filter((activity) => activity.stages.includes(stage))
      .map((activity) => ({ activity, hill })),
  );
}

function stateLabel(processState) {
  return processStates.find((item) => item.id === processState)?.label ?? processState;
}

function lensClass(lens) {
  return lens.toLowerCase().replace(/\s+/g, "-");
}

function drawConnections() {
  const svg = document.querySelector("#canvasConnections");
  if (!svg) return;
  
  // Clear previous paths
  const paths = svg.querySelectorAll("path.connection-line");
  paths.forEach(p => p.remove());
  
  // Clear connected class on cards
  const cards = Array.from(document.querySelectorAll(".activity-card"));
  cards.forEach(c => c.classList.remove("connected"));
  
  // Do not draw lines on mobile stacked layout
  if (window.innerWidth <= 1024) return;
  
  const currentPhaseId = state.activePhase;
  const connections = activityConnections[currentPhaseId] || [];
  if (!connections.length || !canvasContent) return;

  const parentRect = canvasContent.getBoundingClientRect();
  const cardRects = new Map();

  function endpointDomId(endpoint) {
    if (endpoint.type === "hill") return `hill-${endpoint.id}`;
    if (endpoint.type === "playback") return "playback-card";
    return `card-${endpoint.id}-${endpoint.stage}`;
  }

  function readCard(id) {
    if (cardRects.has(id)) return cardRects.get(id);

    const el = document.getElementById(id);
    if (!el || el.style.display === "none") {
      cardRects.set(id, null);
      return null;
    }

    const rect = el.getBoundingClientRect();
    const value = rect.width > 0 && rect.height > 0
      ? {
          el,
          rect,
          centerX: rect.left + rect.width / 2,
        }
      : null;
    cardRects.set(id, value);
    return value;
  }

  const visibleConnections = connections
    .map((conn) => {
      const fromId = endpointDomId(conn.from);
      const toId = endpointDomId(conn.to);
      const from = readCard(fromId);
      const to = readCard(toId);

      if (!from || !to) return null;

      const isForward = to.centerX >= from.centerX;
      const sourceSide = conn.from.type === "hill" ? "bottom" : (isForward ? "right" : "left");
      let targetSide = conn.from.type === "hill" ? "top" : (isForward ? "left" : "right");
      if (conn.to.type === "playback" && from.rect.bottom < to.rect.top) {
        targetSide = "top";
      }

      return {
        conn,
        fromId,
        toId,
        fromEl: from.el,
        toEl: to.el,
        rectFrom: from.rect,
        rectTo: to.rect,
        isForward,
        sourceSide,
        targetSide,
      };
    })
    .filter(Boolean);
  
  // Pre-calculate all connection contact points per card side to avoid overlapping arrowheads/lines
  const sideMap = {};
  function addContact(key, conn) {
    if (!sideMap[key]) {
      sideMap[key] = [];
    }
    if (!sideMap[key].includes(conn)) {
      sideMap[key].push(conn);
    }
  }
  
  visibleConnections.forEach(({ conn, fromId, toId, sourceSide, targetSide }) => {
    addContact(`${fromId}-${sourceSide}`, conn);
    addContact(`${toId}-${targetSide}`, conn);
  });

  const fragment = document.createDocumentFragment();

  visibleConnections.forEach(({ conn, fromId, toId, fromEl, toEl, rectFrom, rectTo, isForward, sourceSide, targetSide }) => {
    const sourceKey = `${fromId}-${sourceSide}`;
    const sourceConns = sideMap[sourceKey] || [];
    const sourceIndex = sourceConns.indexOf(conn);
    const totalSourceConns = sourceConns.length;
    
    const targetKey = `${toId}-${targetSide}`;
    const targetConns = sideMap[targetKey] || [];
    const targetIndex = targetConns.indexOf(conn);
    const totalTargetConns = targetConns.length;
    
    function pointForSide(rect, side, index, total) {
      const horizontalStep = rect.width / (total + 1);
      const verticalStep = rect.height / (total + 1);
      const horizontalOffset = total <= 1 ? rect.width / 2 : horizontalStep * (index + 1);
      const verticalOffset = total <= 1 ? rect.height / 2 : verticalStep * (index + 1);

      if (side === "left") {
        return {
          x: (rect.left - parentRect.left) / zoom,
          y: (rect.top - parentRect.top + verticalOffset) / zoom,
        };
      }

      if (side === "right") {
        return {
          x: (rect.left - parentRect.left + rect.width) / zoom,
          y: (rect.top - parentRect.top + verticalOffset) / zoom,
        };
      }

      if (side === "top") {
        return {
          x: (rect.left - parentRect.left + horizontalOffset) / zoom,
          y: (rect.top - parentRect.top) / zoom,
        };
      }

      return {
        x: (rect.left - parentRect.left + horizontalOffset) / zoom,
        y: (rect.top - parentRect.top + rect.height) / zoom,
      };
    }

    function controlPoint(point, side, distance) {
      const offset = Math.max(35, Math.min(130, distance * 0.35));
      if (side === "left") return { x: point.x - offset, y: point.y };
      if (side === "right") return { x: point.x + offset, y: point.y };
      if (side === "top") return { x: point.x, y: point.y - offset };
      return { x: point.x, y: point.y + offset };
    }

    const fromPoint = pointForSide(rectFrom, sourceSide, sourceIndex, totalSourceConns);
    const toPoint = pointForSide(rectTo, targetSide, targetIndex, totalTargetConns);
    const distance = Math.hypot(toPoint.x - fromPoint.x, toPoint.y - fromPoint.y);
    const fromControl = controlPoint(fromPoint, sourceSide, distance);
    const toControl = controlPoint(toPoint, targetSide, distance);
    const fromX = fromPoint.x;
    const fromY = fromPoint.y;
    const toX = toPoint.x;
    const toY = toPoint.y;
    const cp1x = fromControl.x;
    const cp1y = fromControl.y;
    const cp2x = toControl.x;
    const cp2y = toControl.y;
    
    // Add visual connected class to trigger node boxes opacity
    fromEl.classList.add("connected");
    toEl.classList.add("connected");
    
    const d = `M ${fromX} ${fromY} C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${toX} ${toY}`;
    
    // Create foreground path (dashed line)
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.classList.add("connection-line");
    path.setAttribute("d", d);
    path.setAttribute("fill", "none");
    path.setAttribute("stroke", "var(--ink)");
    path.setAttribute("stroke-width", "3");
    path.setAttribute("marker-end", "url(#arrow)");
    path.setAttribute("filter", "url(#sketchy-filter-large)");
    path.setAttribute("stroke-dasharray", "8, 6");
    
    fragment.appendChild(path);
  });

  svg.appendChild(fragment);
}

// Connections redrawn via unified resize listener

let selectedSourceCard = null;

function handleConnectionCardClick(id, stage, cardEl) {
  if (!selectedSourceCard) {
    selectedSourceCard = { id, stage, el: cardEl };
    cardEl.classList.add("connection-source-selected");
  } else {
    if (selectedSourceCard.id === id && selectedSourceCard.stage === stage) {
      // Clicked same card -> deselect
      cardEl.classList.remove("connection-source-selected");
      selectedSourceCard = null;
    } else {
      // Clicked different card -> toggle connection
      toggleConnection(selectedSourceCard, { id, stage });
      selectedSourceCard.el.classList.remove("connection-source-selected");
      selectedSourceCard = null;
    }
  }
}

function toggleConnection(from, to) {
  const currentPhaseId = state.activePhase;
  if (!activityConnections[currentPhaseId]) {
    activityConnections[currentPhaseId] = [];
  }
  const list = activityConnections[currentPhaseId];
  
  // Find if there is already a connection in either direction
  const existingIndex = list.findIndex(c => 
    (c.from.id === from.id && c.from.stage === from.stage && c.to.id === to.id && c.to.stage === to.stage)
  );
  
  const oppositeIndex = list.findIndex(c =>
    (c.from.id === to.id && c.from.stage === to.stage && c.to.id === from.id && c.to.stage === from.stage)
  );

  if (existingIndex !== -1) {
    // Remove existing forward connection
    list.splice(existingIndex, 1);
  } else if (oppositeIndex !== -1) {
    // Remove existing opposite connection
    list.splice(oppositeIndex, 1);
  } else {
    // Add new connection from -> to
    list.push({
      from: { id: from.id, stage: from.stage },
      to: { id: to.id, stage: to.stage }
    });
  }
  
  saveConnections();
  drawConnections();
}

// Setup floating toolbar connection editing buttons
const btnEditConnections = document.querySelector("#btnEditConnections");
const btnResetConnections = document.querySelector("#btnResetConnections");

if (btnEditConnections) {
  btnEditConnections.addEventListener("click", () => {
    const isActive = document.body.classList.toggle("edit-connections-mode");
    btnEditConnections.classList.toggle("active", isActive);
    
    if (btnResetConnections) {
      btnResetConnections.style.display = isActive ? "block" : "none";
    }
    
    // Clear selection if switching off
    if (!isActive && selectedSourceCard) {
      selectedSourceCard.el.classList.remove("connection-source-selected");
      selectedSourceCard = null;
    }
  });
}

if (btnResetConnections) {
  btnResetConnections.addEventListener("click", () => {
    if (confirm("Weet je zeker dat je alle verbindingen voor deze fase wilt herstellen naar de standaardwaarden?")) {
      const currentPhaseId = state.activePhase;
      activityConnections[currentPhaseId] = structuredClone(defaultActivityConnections[currentPhaseId] || []);
      saveConnections();
      drawConnections();
      
      // Clear selection
      if (selectedSourceCard) {
        selectedSourceCard.el.classList.remove("connection-source-selected");
        selectedSourceCard = null;
      }
    }
  });
}

