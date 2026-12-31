import type { Locale } from "../i18n";

export interface LocalizedOption {
  id: string;
  sv: string;
  en: string;
  correct?: boolean;
}

export interface CaseProsecutionOptions {
  culpritId: string;
  motivesBySuspect: Record<string, LocalizedOption[]>;
  weapons: LocalizedOption[];
  scenes: LocalizedOption[];
}

function stableHash(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministisk blandning per fall och misstänkt så att rätt alternativ inte ligger på samma plats. */
export function shuffleOptions<T extends { id: string }>(seed: string, items: readonly T[]): T[] {
  return [...items]
    .map((item) => ({ item, rank: stableHash(seed + "::" + item.id) }))
    .sort((a, b) => a.rank - b.rank || a.item.id.localeCompare(b.item.id))
    .map((entry) => entry.item);
}

export const CASE_PROSECUTION_OPTIONS: Record<string, CaseProsecutionOptions> = {
  "grisslehamn-pilot": {
    culpritId: "ingrid",
    motivesBySuspect: {
      ingrid: [
        { id: "ingrid-m1", sv: "Dölja mutor på 18 500 kr och den strukna båtplatsen B-14 innan Erik publicerade sin granskning", en: "Hide 18,500 SEK in bribes and the erased berth B-14 before Erik published his investigation", correct: true },
        { id: "ingrid-m2", sv: "Stoppa kommunens planer på att privatisera gästhamnen och ta över hennes tjänst som hamnfogde", en: "Stop the municipality's plan to privatize the guest harbor and replace her as harbormaster" },
        { id: "ingrid-m3", sv: "Hindra Erik från att avslöja gamla miljöutsläpp vid hamnens bränslebrygga", en: "Prevent Erik from exposing old fuel leaks at the harbor's refueling pier" },
        { id: "ingrid-m4", sv: "Täcka upp för obetalda vinteruppläggningsavgifter som saknades i hamnliggaren", en: "Cover up unpaid winter storage fees missing from the harbor ledger" },
      ],
      mats: [
        { id: "mats-m1", sv: "Hindra Erik från att avslöja odeklarerad last i förliga magasinet på M/S Väddöfjord", en: "Stop Erik from exposing undeclared cargo in the forward hold of M/S Väddöfjord" },
        { id: "mats-m2", sv: "Tysta Eriks kritik mot rederiets säkerhetsrutiner under kvällsturen mot Eckerö", en: "Silence Erik's criticism of the shipping line's safety routines on the evening crossing to Eckerö" },
        { id: "mats-m3", sv: "Hämnas efter att Erik hotat anmäla honom för en tidigare grundstötning i skärgården", en: "Retaliate after Erik threatened to report him over an earlier grounding in the archipelago" },
        { id: "mats-m4", sv: "Skydda sin tjänst som överstyrman efter en tvist om hamnavgifter med kommunen", en: "Protect his post as chief mate after a dispute over harbor fees with the municipality" },
      ],
      lena: [
        { id: "lena-m1", sv: "Stoppa Erik från att avslöja tveksam proveniens på marinmålningen hon sålt i våras", en: "Stop Erik from exposing questionable provenance on the marine painting she sold in spring" },
        { id: "lena-m2", sv: "Skydda Galleri Norrtälje Kajs rykte inför en planerad sommarutställning med kommunalt stöd", en: "Protect Galleri Norrtälje Kaj's reputation ahead of a municipal-backed summer exhibition" },
        { id: "lena-m3", sv: "Undvika återbetalning av köpesumman efter att Erik ifrågasatt målningens äkthet", en: "Avoid refunding the purchase price after Erik questioned the painting's authenticity" },
        { id: "lena-m4", sv: "Hindra att en artikel om konsthandeln i Roslagen skrämde bort hennes viktigaste köpare", en: "Prevent an article on art trading in Roslagen from driving away her key buyers" },
      ],
      oskar: [
        { id: "oskar-m1", sv: "Slippa betala tillbaka sin skuld till Erik och tysta granskningen av utsläppen vid varvet", en: "Avoid repaying his debt to Erik and silence the reporting on runoff at the boatyard" },
        { id: "oskar-m2", sv: "Skydda Väddö Varv & Marina från miljövite efter Eriks artikel om bottenfärg", en: "Protect Väddö Varv & Marina from environmental fines after Erik's article on hull paint" },
        { id: "oskar-m3", sv: "Dölja att han utfört oredovisade båtreparationer på södra piren utanför ordinarie arbetstid", en: "Hide that he performed off-the-books boat repairs on the south pier after hours" },
        { id: "oskar-m4", sv: "Hämnas efter att Erik fått en stor kund att dra tillbaka sitt vinteruppdrag från varvet", en: "Retaliate after Erik caused a major client to cancel a winter contract at the boatyard" },
      ],
      henrik: [
        { id: "henrik-m1", sv: "Stoppa Erik från att offentliggöra handlingar om Roslagen Kustutveckling AB och bostadsplanerna på södra piren", en: "Stop Erik from publishing records on Roslagen Kustutveckling AB and the south pier housing plans" },
        { id: "henrik-m2", sv: "Skydda sin politiska karriär i kommunen från en jävsgranskning före nästa fullmäktigemöte", en: "Protect his municipal political career from a conflict-of-interest inquiry before the next council vote" },
        { id: "henrik-m3", sv: "Dölja att bolaget haft tillgång till interna kommunala kalkyler inför markanvisningen", en: "Conceal that the company had access to internal municipal estimates ahead of the land allocation" },
        { id: "henrik-m4", sv: "Hindra Erik från att intervjua lokala fiskare som motsatte sig ombyggnaden av hamnen", en: "Prevent Erik from interviewing local fishermen opposing the harbor redevelopment" },
      ],
    },
    weapons: [
      { id: "w-krok", sv: "Mässingskrok / båtshake i mässing", en: "Brass boat hook", correct: true },
      { id: "w-skiftnyckel", sv: "Tung skiftnyckel från båtvarvet", en: "Heavy wrench from the boatyard" },
      { id: "w-fender", sv: "Järnschackel och förtöjningskätting", en: "Iron shackle and mooring chain" },
      { id: "w-kofot", sv: "Kofot ur hamnförrådet", en: "Crowbar from the harbor shed" },
    ],
    scenes: [
      { id: "s-piren", sv: "Södra piren / hamnpiren i Grisslehamn", en: "The south pier in Grisslehamn", correct: true },
      { id: "s-kontor", sv: "Hamnkontoret vid gästhamnen", en: "The harbor office by the guest marina" },
      { id: "s-farja", sv: "Färjeläget vid M/S Väddöfjord", en: "The ferry berth by M/S Väddöfjord" },
      { id: "s-varv", sv: "Väddö Varv & Marina i Älmsta", en: "Väddö Varv & Marina in Älmsta" },
    ],
  },

  "siljan-langbryggan": {
    culpritId: "astrid",
    motivesBySuspect: {
      astrid: [
        { id: "astrid-m1", sv: "Dölja att hon förfalskat målningen K-42 och behållit 64 000 kr innan Birger avslöjade bedrägeriet", en: "Hide that she forged painting K-42 and pocketed 64,000 SEK before Birger exposed the fraud", correct: true },
        { id: "astrid-m2", sv: "Förhindra att stiftelsen avbröt sitt långvariga restaureringsavtal med Dalabild Restaurering AB", en: "Prevent the foundation from terminating its long-term restoration contract with Dalabild Restaurering AB" },
        { id: "astrid-m3", sv: "Tysta Birgers kritik mot att hon använt moderna pigment vid tidigare renoveringar av allmogekonst", en: "Silence Birger's criticism that she used modern pigments in earlier folk-art restorations" },
        { id: "astrid-m4", sv: "Skydda sitt rykte som konservator efter en tvist om skadade ramar i båthusets arkiv", en: "Protect her reputation as a conservator after a dispute over damaged frames in the boathouse archive" },
      ],
      klas: [
        { id: "klas-m1", sv: "Stoppa stiftelsens nya bryggavgifter och kassakontroller som hotade M/S Siljans Stjärnas lönsamhet", en: "Stop the foundation's new pier fees and cash audits threatening M/S Siljans Stjärna's profitability" },
        { id: "klas-m2", sv: "Dölja att han bokat oredovisade kvällscharter från Rättviks brygga under höstsäsongen", en: "Hide that he booked unreported evening charters from Rättvik pier during the autumn season" },
        { id: "klas-m3", sv: "Hämnas efter att Birger hotat säga upp rederiets förtöjningsplats vid Långbryggan", en: "Retaliate after Birger threatened to revoke the shipping company's berth at Långbryggan" },
        { id: "klas-m4", sv: "Tvinga stiftelsen att skjuta upp renoveringen av ångbåtskajen tills efter höstlovet", en: "Force the foundation to postpone repairs to the steamboat quay until after the autumn break" },
      ],
      malin: [
        { id: "malin-m1", sv: "Stoppa Birger från att skänka sin privata konstsamling till stiftelsen i stället för att låta henne ärva den", en: "Stop Birger from donating his private art collection to the foundation instead of leaving it to her" },
        { id: "malin-m2", sv: "Säkra förmedlingsuppdraget för familjens dalmåleri åt Dala Auktionsverk AB i Leksand", en: "Secure the consignment of the family's Dalarna paintings for Dala Auktionsverk AB in Leksand" },
        { id: "malin-m3", sv: "Hindra att Birger ändrade testamentet efter deras skarpa arvstvist tidigare under hösten", en: "Prevent Birger from altering his will after their bitter inheritance dispute earlier in the autumn" },
        { id: "malin-m4", sv: "Dölja en för låg värdering hon tidigare lämnat på ett av Birgers kurbitsverk", en: "Cover up an undervalued appraisal she had previously given on one of Birger's kurbits paintings" },
      ],
      torsten: [
        { id: "torsten-m1", sv: "Hämnas efter att Birger sagt upp honom i september och ifrågasatt hans renoveringsfakturor", en: "Retaliate after Birger dismissed him in September and challenged his renovation invoices" },
        { id: "torsten-m2", sv: "Hindra att stiftelsen polisanmälde saknat byggmaterial och verktyg ur båthuset", en: "Prevent the foundation from reporting missing timber and tools from the boathouse" },
        { id: "torsten-m3", sv: "Tvinga fram en uppgörelse om innestående ersättning för tio års bryggunderhåll", en: "Force a settlement over unpaid compensation for ten years of pier maintenance" },
        { id: "torsten-m4", sv: "Dölja att han behållit en reservnyckel till stiftelsens båthus efter uppsägningen", en: "Hide that he had kept a spare key to the foundation's boathouse after his dismissal" },
      ],
      signe: [
        { id: "signe-m1", sv: "Komma över dokument om illegal handel med allmogekonst som Birger vägrade lämna ut", en: "Obtain records on illicit folk-art trading that Birger refused to hand over" },
        { id: "signe-m2", sv: "Stoppa Birger från att anmäla henne för olovlig fotografering i stiftelsens låsta arkiv", en: "Stop Birger from reporting her for unauthorized photography inside the foundation's locked archive" },
        { id: "signe-m3", sv: "Skydda en anonym källa inom stiftelsen som Birger var på väg att avslöja", en: "Protect an anonymous source inside the foundation whom Birger was about to expose" },
        { id: "signe-m4", sv: "Hindra att en konkurrenttidning fick ensamrätt på avslöjandet om konstsamlingen", en: "Prevent a rival newspaper from getting exclusive rights to the story on the art collection" },
      ],
    },
    weapons: [
      { id: "w-lykta", sv: "Gjutjärnslykta (3,4 kg från båthuset)", en: "Cast-iron lantern (3.4 kg from the boathouse)", correct: true },
      { id: "w-arblad", sv: "Järnskodd åra från roddbåten", en: "Iron-shod oar from the rowboat" },
      { id: "w-hammare", sv: "Snickarklubba ur verktygslådan", en: "Carpenter's mallet from the toolbox" },
      { id: "w-boj", sv: "Sänke i gjutjärn från bryggförrådet", en: "Cast-iron mooring weight from the pier shed" },
    ],
    scenes: [
      { id: "s-bryggan", sv: "Långbryggan / ångbåtskajen i Rättvik", en: "Långbryggan / steamboat quay in Rättvik", correct: true },
      { id: "s-bathuset", sv: "Inne i Siljans Båthus", en: "Inside Siljan Boathouse" },
      { id: "s-stranden", sv: "Vasskanten vid strandpromenaden", en: "The reed bank by the lakeside promenade" },
      { id: "s-mora", sv: "Redaktionen i Mora", en: "The newsroom in Mora" },
    ],
  },

  "visby-ringmur": {
    culpritId: "clara",
    motivesBySuspect: {
      clara: [
        { id: "clara-m1", sv: "Dölja att hon förfalskat provenienskortet för G-17 och tagit emot 85 000 kr i förskott innan Henrik anmälde henne", en: "Hide that she forged the provenance card for G-17 and took an 85,000 SEK advance before Henrik reported her", correct: true },
        { id: "clara-m2", sv: "Ta över fullt ägande av Gotlands Auktionskammare AB efter oenighet om bolagets framtid", en: "Take full ownership of Gotlands Auktionskammare AB after a disagreement over the firm's future" },
        { id: "clara-m3", sv: "Hindra Henrik från att dra tillbaka G-17 från auktionen och skada bolagets anseende", en: "Prevent Henrik from withdrawing G-17 from the auction and damaging the firm's reputation" },
        { id: "clara-m4", sv: "Täcka över förluster från en misslyckad medeltidsauktion i Stockholm tidigare under året", en: "Cover losses from an unsuccessful medieval auction in Stockholm earlier that year" },
      ],
      oskar: [
        { id: "oskar-m1", sv: "Komma över hansetida silverföremålet G-17 efter det högljudda bråket om utropspriset vid förhandsvisningen", en: "Seize the Hanseatic silver piece G-17 after the loud dispute over the reserve price at the preview" },
        { id: "oskar-m2", sv: "Hindra Henrik från att sälja G-17 till en utländsk köpare i stället för hans egen privatsamling", en: "Stop Henrik from selling G-17 to a foreign buyer instead of his own private collection" },
        { id: "oskar-m3", sv: "Hämnas efter att Henrik offentligt ifrågasatt hans expertis under kvällens visning", en: "Retaliate after Henrik publicly questioned his expertise during the evening preview" },
        { id: "oskar-m4", sv: "Dölja att han tidigare köpt föremål med oklar härkomst genom en mellanhand på Gotland", en: "Hide that he had previously bought items of unclear origin through a Gotland middleman" },
      ],
      sanna: [
        { id: "sanna-m1", sv: "Dölja brister i Visby Fastighetslarm AB:s säkerhetsinstallation innan Henrik reklamerade avtalet", en: "Hide flaws in Visby Fastighetslarm AB's security installation before Henrik disputed the contract" },
        { id: "sanna-m2", sv: "Stoppa Henrik från att anmäla att en extra reservbricka lämnats ut utan korrekt kvittens", en: "Stop Henrik from reporting that an extra spare key tag had been issued without proper sign-off" },
        { id: "sanna-m3", sv: "Skydda sin firma från skadeståndskrav efter återkommande fellarm i källarvalvet", en: "Protect her firm from liability claims after repeated false alarms in the cellar vault" },
        { id: "sanna-m4", sv: "Sälja källardörrens servicekod vidare för att lösa privata skulder", en: "Sell the cellar door service code to settle personal debts" },
      ],
      folke: [
        { id: "folke-m1", sv: "Hämnas efter den bittra augustitvisten om det medeltida processionskorset i hans smedja", en: "Retaliate over the bitter August dispute regarding the medieval processional cross in his workshop" },
        { id: "folke-m2", sv: "Stoppa Henrik från att offentligt avfärda hans silverkonservering som oprofessionell", en: "Stop Henrik from publicly dismissing his silver conservation work as unprofessional" },
        { id: "folke-m3", sv: "Återta ett silverföremål som han ansåg tillhörde hans familjs gamla smedja innanför ringmuren", en: "Reclaim a silver artifact he believed belonged to his family's old workshop inside the city wall" },
        { id: "folke-m4", sv: "Hindra Henrik från att lämna in en anmälan om förfalskade silversmedsstämplar", en: "Prevent Henrik from filing a complaint over forged silversmith hallmarks" },
      ],
      nadia: [
        { id: "nadia-m1", sv: "Säkra bevis och fotografier av G-17 till sin artikelserie om gråhandel på Gotland trots fotoförbudet", en: "Secure evidence and photographs of G-17 for her series on gray-market trade on Gotland despite the photo ban" },
        { id: "nadia-m2", sv: "Stoppa Henrik från att stämma henne för förtal inför publiceringen av granskningen", en: "Stop Henrik from suing her for defamation ahead of publishing her investigation" },
        { id: "nadia-m3", sv: "Hindra att hennes kamera beslagtogs efter att hon ertappats med att fotografera i valvet", en: "Prevent her camera from being confiscated after she was caught taking photos in the vault" },
        { id: "nadia-m4", sv: "Skydda en källa på fastlandet som tipsat henne om auktionskammarens katalog", en: "Protect a mainland source who tipped her off about the auction house's catalog" },
      ],
    },
    weapons: [
      { id: "w-sigillpress", sv: "Sigillpress i brons (2,9 kg från valvkammaren)", en: "Bronze seal press (2.9 kg from the vault chamber)", correct: true },
      { id: "w-ljusstake", sv: "Tung silverljusstake från visningsbordet", en: "Heavy silver candlestick from the display table" },
      { id: "w-hammare", sv: "Guldsmedshammare ur smedjan", en: "Goldsmith's hammer from the workshop" },
      { id: "w-kil", sv: "Mässingskil från källardörren", en: "Brass door wedge from the cellar door" },
    ],
    scenes: [
      { id: "s-valvet", sv: "Valvkammaren vid Stora Torget", en: "The vault chamber at Stora Torget", correct: true },
      { id: "s-granden", sv: "S:ta Karins gränd utanför källardörren", en: "S:ta Karins gränd outside the cellar door" },
      { id: "s-salongen", sv: "Visningssalongen på övre plan", en: "The upper-floor preview salon" },
      { id: "s-pensionat", sv: "Pensionat Norderport", en: "Pensionat Norderport" },
    ],
  },

  "marstrand-fastning": {
    culpritId: "viktor",
    motivesBySuspect: {
      viktor: [
        { id: "viktor-m1", sv: "Dölja kölfusket på båt #22 och skulden på 72 000 kr innan Göran avslöjade honom", en: "Hide the keel-weight tampering on boat #22 and his 72,000 SEK debt before Göran exposed him", correct: true },
        { id: "viktor-m2", sv: "Stoppa segelsällskapet från att flytta sina vinterreparationer bort från Skagerak Båtvarv AB", en: "Stop the yacht club from moving its winter repairs away from Skagerak Båtvarv AB" },
        { id: "viktor-m3", sv: "Hindra Göran från att besiktiga varvets nya lyftkran inför höstregattan", en: "Prevent Göran from inspecting the boatyard's new crane ahead of the autumn regatta" },
        { id: "viktor-m4", sv: "Täcka upp för en obetald leverans av epoxifärg och marinbrons till varvet på Koön", en: "Cover up an unpaid shipment of epoxy hull paint and marine bronze to the Koön boatyard" },
      ],
      helena: [
        { id: "helena-m1", sv: "Stoppa Görans nya handikappregel som hotade hennes chanser och sponsoravtal i höstregattan", en: "Stop Göran's new handicap rule threatening her race chances and sponsorship deals in the autumn regatta" },
        { id: "helena-m2", sv: "Hämnas efter den skarpa ordväxlingen under regattamiddagen vid Societetshuset", en: "Retaliate after the heated argument during the regatta dinner at Societetshuset" },
        { id: "helena-m3", sv: "Hindra att Göran diskvalificerade hennes besättning för ett regelbrott i kvalseglingen", en: "Prevent Göran from disqualifying her crew over a rules violation in the qualifier" },
        { id: "helena-m4", sv: "Skydda sin roll som sponsoransvarig efter oenighet om hur startavgifterna redovisats", en: "Protect her role as sponsorship lead after a dispute over how entry fees were accounted for" },
      ],
      marten: [
        { id: "marten-m1", sv: "Dölja att han släppt över fordon och material med färjan utanför ordinarie loggbok", en: "Hide that he ferried gear and passengers outside the official M/S Fjordpendeln logbook" },
        { id: "marten-m2", sv: "Hindra Göran från att rapportera honom till rederiet efter en konflikt vid kajen", en: "Prevent Göran from reporting him to the ferry operator after a confrontation at the quay" },
        { id: "marten-m3", sv: "Komma över sällskapets silverpokal för att lösa privata spelskulder", en: "Steal the club's silver trophy to settle personal gambling debts" },
        { id: "marten-m4", sv: "Stoppa ett klagomål som kunde kosta honom nattvaktsuppdraget i Marstrands hamn", en: "Stop a complaint that could cost him his night-watch assignment in Marstrand harbor" },
      ],
      lina: [
        { id: "lina-m1", sv: "Komma över 1912-loggboken till sin forskning efter att Göran nekat henne tillgång", en: "Obtain the 1912 logbook for her research after Göran denied her access" },
        { id: "lina-m2", sv: "Hindra Göran från att avslöja att hon citerat opublicerat arkivmaterial utan tillstånd", en: "Prevent Göran from exposing that she cited unpublished club archives without permission" },
        { id: "lina-m3", sv: "Skydda sitt gästföreläsningsuppdrag vid Carlstens fästning efter en konflikt om källmaterialet", en: "Protect her guest-lecturer post at Carlsten Fortress after a clash over source material" },
        { id: "lina-m4", sv: "Stoppa sällskapet från att låsa in 1912-loggboken i bankfack före digitaliseringen", en: "Stop the club from locking the 1912 logbook in a bank vault before digitization" },
      ],
      svenolof: [
        { id: "svenolof-m1", sv: "Dölja oegentligheter i segelsällskapets kassa inför årsmötets revision", en: "Conceal irregularities in the yacht club's treasury ahead of the annual audit" },
        { id: "svenolof-m2", sv: "Stoppa Görans kostsamma inköp av nya startbojar som spräckte sällskapets budget", en: "Stop Göran's expensive purchase of new starting buoys that blew the club's budget" },
        { id: "svenolof-m3", sv: "Hindra att Göran avslöjade en obehörig överföring ur kassaskåpet i september", en: "Prevent Göran from exposing an unauthorized withdrawal from the club safe in September" },
        { id: "svenolof-m4", sv: "Behålla kontrollen över kassörsposten efter det skarpa mejlbråket i september", en: "Keep control of the treasurer's post after the sharp email clash in September" },
      ],
    },
    weapons: [
      { id: "w-vinschvev", sv: "Bronsvinschvev #2 (2,6 kg från Skagerak Båtvarv)", en: "Bronze winch handle #2 (2.6 kg from Skagerak Båtvarv)", correct: true },
      { id: "w-pokal", sv: "Regattans silverpokal på marmorplint", en: "The regatta silver trophy on its marble base" },
      { id: "w-ankare", sv: "Draggankare från kajboden", en: "Grapnel anchor from the quay shed" },
      { id: "w-skiftnyckel", sv: "Kölbultnyckel från varvet", en: "Keel-bolt wrench from the boatyard" },
    ],
    scenes: [
      { id: "s-kajboden", sv: "Kajboden / mätstationen på Marstrandsön", en: "The quay shed / measurement station on Marstrandsön", correct: true },
      { id: "s-varvet", sv: "Skagerak Båtvarv AB på Koön", en: "Skagerak Båtvarv AB on Koön" },
      { id: "s-farjelaget", sv: "Färjeläget vid Marstrandsfjorden", en: "The ferry landing at Marstrandsfjorden" },
      { id: "s-fastningen", sv: "Carlstens fästning", en: "Carlsten Fortress" },
    ],
  },

  "abisko-fjallstation": {
    culpritId: "astrid",
    motivesBySuspect: {
      astrid: [
        { id: "astrid-m1", sv: "Dölja att hon manipulerat tungmetallkurvan i iskärnan T-44 mot ett arvode på 95 000 kr innan Sverker anmälde henne", en: "Hide that she falsified the heavy-metal curve for ice core T-44 for a 95,000 SEK fee before Sverker reported her", correct: true },
        { id: "astrid-m2", sv: "Säkra huvudförfattarskapet till Torneträsk-rapporten efter år av fältarbete i Sverkers skugga", en: "Secure lead authorship on the Torneträsk report after years of fieldwork in Sverker's shadow" },
        { id: "astrid-m3", sv: "Hindra Sverker från att kassera hennes kalibreringsserie och försena hennes docentur", en: "Stop Sverker from discarding her calibration series and delaying her professorship" },
        { id: "astrid-m4", sv: "Täcka upp för ett kylhaveri i fryslaboratoriet som skadat tidigare borrkärnor", en: "Cover up a freezer failure in the cold lab that damaged earlier ice cores" },
      ],
      henrik: [
        { id: "henrik-m1", sv: "Hämnas efter den högljudda tvisten om obetalda skotertransporter ute på Torneträsks is", en: "Retaliate after the loud dispute over unpaid snowmobile transports out on Lake Torneträsk" },
        { id: "henrik-m2", sv: "Stoppa Sverker från att anlita en konkurrerande fjällguide inför vårens expedition", en: "Stop Sverker from hiring a rival mountain guide for the spring expedition" },
        { id: "henrik-m3", sv: "Dölja att han kört skoter inom skyddat område vid Abiskojåkka utan tillstånd", en: "Hide that he drove a snowmobile inside a protected area near Abiskojåkka without a permit" },
        { id: "henrik-m4", sv: "Tvinga fram betalning för skadad borrutrustning som han lånat ut till forskargruppen", en: "Force payment for damaged drilling gear he had lent to the research team" },
      ],
      maja: [
        { id: "maja-m1", sv: "Hindra Sverker från att underkänna hennes avhandlingsdata och stoppa hennes doktorandtjänst", en: "Prevent Sverker from rejecting her thesis data and ending her doctoral position" },
        { id: "maja-m2", sv: "Komma över T-44-loggboken för att publicera resultaten under eget namn vid sitt universitet", en: "Seize the T-44 logbook to publish the findings under her own name at her university" },
        { id: "maja-m3", sv: "Dölja att hon slarvat bort gästnycklar och brutit mot säkerhetsrutinerna i annexet", en: "Hide that she misplaced guest keys and breached security protocols in the annex" },
        { id: "maja-m4", sv: "Stoppa ett brev till hennes handledare i Kiruna om påstått fusk i metodavsnittet", en: "Stop a letter to her supervisor in Kiruna alleging flaws in her methodology section" },
      ],
      torbjorn: [
        { id: "torbjorn-m1", sv: "Stoppa Sverker från att publicera höga tungmetallvärden som skulle fälla bolagets prospekteringsansökan", en: "Stop Sverker from publishing high heavy-metal readings that would sink his firm's prospecting permit" },
        { id: "torbjorn-m2", sv: "Komma över borrkärnan T-44 efter att Sverker vägrat sälja förhandsdata till Arktisk Resursanalys AB", en: "Seize ice core T-44 after Sverker refused to sell advance data to Arktisk Resursanalys AB" },
        { id: "torbjorn-m3", sv: "Dölja att hans bolag försökt påverka oberoende miljöforskare i fjällområdet", en: "Hide that his firm had tried to influence independent environmental researchers in the mountains" },
        { id: "torbjorn-m4", sv: "Fördröja Nordiska Isarkivets rapport tills efter investerarnas slutgiltiga beslut", en: "Delay Nordiska Isarkivet's report until after investors made their final decision" },
      ],
      ylva: [
        { id: "ylva-m1", sv: "Komma åt rådata ur T-44-loggboken efter att Sverker vägrat kommentera hennes anonyma tips", en: "Get hold of raw data from the T-44 logbook after Sverker refused to comment on her anonymous tip" },
        { id: "ylva-m2", sv: "Stoppa Sverker från att anmäla henne för intrång i fryslaboratoriet under kvällen", en: "Stop Sverker from reporting her for trespassing in the cold laboratory that evening" },
        { id: "ylva-m3", sv: "Skydda källan bakom tipset om manipulerade tungmetallvärden från att bli avslöjad", en: "Protect the source behind the tip on altered heavy-metal values from being exposed" },
        { id: "ylva-m4", sv: "Hindra att Sverker gav intervjun om forskningsfynden till en större rikstidning", en: "Prevent Sverker from giving the scoop on the research findings to a national newspaper" },
      ],
    },
    weapons: [
      { id: "w-borrhylsa", sv: "Borrhylsa / metallcylinder (2,42 kg från isborren)", en: "Drill sleeve / steel cylinder (2.42 kg from the ice auger)", correct: true },
      { id: "w-isyxa", sv: "Isyxa från skidboden", en: "Ice axe from the ski shed" },
      { id: "w-termos", sv: "Tung ståltermos med provcylinder", en: "Heavy steel thermos with sample cylinder" },
      { id: "w-skiftnyckel", sv: "Skoternyckel från fjällstationens garage", en: "Snowmobile wrench from the station garage" },
    ],
    scenes: [
      { id: "s-frysrum", sv: "Fryslaboratoriet i glaciologiannexet", en: "The cold laboratory in the glaciology annex", correct: true },
      { id: "s-skidbod", sv: "Skidboden utanför fjällstationen", en: "The ski shed outside the mountain station" },
      { id: "s-spangen", sv: "Abiskojåkka-spången", en: "The Abiskojåkka footbridge" },
      { id: "s-bastu", sv: "Bastuloungen på fjällstationen", en: "The sauna lounge at the mountain station" },
    ],
  },

  "kalmar-slottssund": {
    culpritId: "fredrik",
    motivesBySuspect: {
      fredrik: [
        { id: "fredrik-m1", sv: "Dölja det förfalskade gåvobrevet på släktgården och undvika konkurskravet på 140 000 kr innan Gustaf polisanmälde honom", en: "Hide the forged deed of gift for the family estate and avoid a 140,000 SEK bankruptcy claim before Gustaf called police", correct: true },
        { id: "fredrik-m2", sv: "Säkra förmedlingsprovisionen på en snabb försäljning av släktgården till en extern köpare", en: "Secure a brokerage commission on a quick sale of the family estate to an outside buyer" },
        { id: "fredrik-m3", sv: "Hindra Gustaf från att skänka renässanssigillringen K-09 till Kalmar läns museum", en: "Prevent Gustaf from donating Renaissance signet ring K-09 to the county museum" },
        { id: "fredrik-m4", sv: "Stoppa Gustaf från att skriva ut honom ur testamentet efter en långvarig familjekonflikt", en: "Stop Gustaf from cutting him out of the will after a long-running family dispute" },
      ],
      birgitta: [
        { id: "birgitta-m1", sv: "Säkra sin del av släktens konstsamling efter den kyliga konflikten med sin bror Gustaf", en: "Secure her share of the family art collection after the cold dispute with her brother Gustaf" },
        { id: "birgitta-m2", sv: "Hindra att Gustaf sålde konstverk ur dödsboet under marknadspris utan hennes samtycke", en: "Prevent Gustaf from selling family artworks below market value without her consent" },
        { id: "birgitta-m3", sv: "Dölja att hon sålt en tavla från släktgården i sitt galleri på Kvarnholmen utan fullmakt", en: "Hide that she sold a painting from the estate at her Kvarnholmen gallery without authorization" },
        { id: "birgitta-m4", sv: "Stoppa Gustaf från att ge hela släktgården till hennes brorson i stället för att dela arvet lika", en: "Stop Gustaf from leaving the whole estate to her nephew instead of splitting the inheritance equally" },
      ],
      johan: [
        { id: "johan-m1", sv: "Hämnas efter bråket med Gustaf om sin utlovade bonus och överta katalogiseringen av K-09", en: "Retaliate after arguing with Gustaf over his promised bonus and take over cataloging K-09" },
        { id: "johan-m2", sv: "Dölja felaktiga värderingar i Kalmarsunds Bouppteckning AB:s register före revisionen", en: "Conceal flawed appraisals in Kalmarsunds Bouppteckning AB's records before the audit" },
        { id: "johan-m3", sv: "Komma över renässanssigillringen K-09 innan bouppteckningen avslutades", en: "Steal Renaissance signet ring K-09 before the estate inventory closed" },
        { id: "johan-m4", sv: "Hindra att Gustaf avslutade samarbetet och rekommenderade en annan värderingsman", en: "Prevent Gustaf from ending their collaboration and recommending another appraiser" },
      ],
      karin: [
        { id: "karin-m1", sv: "Dölja ett tidigare felutlåtande om bläckanalysen av en annan släktakt från Kalmar", en: "Hide an earlier mistaken ink-analysis report on another Kalmar family document" },
        { id: "karin-m2", sv: "Stoppa Gustaf från att ifrågasätta hennes metoder inför uppdragsgivare i Växjö", en: "Stop Gustaf from questioning her methods in front of clients in Växjö" },
        { id: "karin-m3", sv: "Komma över en sällsynt 1500-talshandskrift i arkivrummet innan den registrerades", en: "Obtain a rare 16th-century manuscript in the archive room before it was logged" },
        { id: "karin-m4", sv: "Skydda en kund som anlitat henne privat för att granska släktens äldre sigillhandlingar", en: "Protect a private client who hired her to review the family's older sealed deeds" },
      ],
      perarne: [
        { id: "perarne-m1", sv: "Hindra Gustaf från att offentligt motbevisa hans släktforskning kring 1500-talets sigillring", en: "Prevent Gustaf from publicly disproving his genealogy research on the 16th-century signet ring" },
        { id: "perarne-m2", sv: "Komma åt originaltestamentet som innehöll uppgifter han ville hålla borta från arkiven", en: "Obtain the original will containing details he wanted kept out of the archives" },
        { id: "perarne-m3", sv: "Hämnas efter att Gustaf avbrutit deras samarbete om boken kring Kalmarsunds släkthistoria", en: "Retaliate after Gustaf ended their collaboration on the Kalmarsund family history book" },
        { id: "perarne-m4", sv: "Stoppa att sigillringen K-09 såldes privat i stället för att bevaras för lokalhistorien", en: "Stop signet ring K-09 from being sold privately instead of preserved for local history" },
      ],
    },
    weapons: [
      { id: "w-brevpress", sv: "Gjutjärnsbrevpress (2,7 kg)", en: "Cast-iron paperweight (2.7 kg)", correct: true },
      { id: "w-ljusstake", sv: "Mässingsljusstake från skrivbordet", en: "Brass candlestick from the desk" },
      { id: "w-uvlampa", sv: "Tung stativlampa från arkivbordet", en: "Heavy desk lamp from the archive table" },
      { id: "w-bokstod", sv: "Bokstöd i marmor från bokhyllan", en: "Marble bookend from the bookshelf" },
    ],
    scenes: [
      { id: "s-arkiv", sv: "Arkivrummet vid Slottsparken", en: "The archive room by Slottsparken", correct: true },
      { id: "s-parken", sv: "Buskaget ute i Slottsparken", en: "The bushes in Slottsparken" },
      { id: "s-centralen", sv: "Kalmar Centralstation", en: "Kalmar Central Station" },
      { id: "s-farjestaden", sv: "Hamnen i Färjestaden på Öland", en: "The harbor in Färjestaden on Öland" },
    ],
  },

  "are-kabinbana": {
    culpritId: "jonas",
    motivesBySuspect: {
      jonas: [
        { id: "jonas-m1", sv: "Dölja de tre luftfakturorna på 260 000 kr till Fjällteknik Jämtland HB som gått till hans egen skuld innan Henrik polisanmälde honom", en: "Hide the three fake invoices totaling 260,000 SEK to Fjällteknik Jämtland HB used to pay his own debt before Henrik called police", correct: true },
        { id: "jonas-m2", sv: "Stoppa Henrik från att offentliggöra brister i vinterbesiktningen av pistankarna i Tottbacken", en: "Stop Henrik from publishing flaws in the winter inspection of slope anchors on Tottbacken" },
        { id: "jonas-m3", sv: "Skydda sin tjänst som driftschef efter en konflikt om säkerhetsbudgeten i dalstationen", en: "Protect his job as operations manager after a conflict over the base-station safety budget" },
        { id: "jonas-m4", sv: "Hindra att en extern konsult tog över upphandlingen av nästa säsongs linbaneteknik", en: "Prevent an outside consultant from taking over procurement for next season's lift equipment" },
      ],
      astrid: [
        { id: "astrid-m1", sv: "Stoppa Henriks planerade omledning av Tottbacken som skulle skada Hotell Kutan Fjällgårds gästflöde", en: "Stop Henrik's planned rerouting of Tottbacken that would hurt Hotell Kutan Fjällgård's guest traffic" },
        { id: "astrid-m2", sv: "Hämnas efter den högljudda konflikten om snökanoner och nattlig pistning utanför hotellet", en: "Retaliate after the loud conflict over snow cannons and night grooming outside the hotel" },
        { id: "astrid-m3", sv: "Hindra att Fjällbanan Drift AB sade upp hotellets gemensamma liftkortsavtal", en: "Prevent Fjällbanan Drift AB from ending the hotel's joint lift-pass agreement" },
        { id: "astrid-m4", sv: "Tvinga fram en omförhandling av markarrendet längs nedfarten före högsäsongen", en: "Force a renegotiation of the land lease along the ski run before peak season" },
      ],
      viktor: [
        { id: "viktor-m1", sv: "Dölja att han slarvat med säkerhetsloggarna för pistmaskinerna inför besiktningen", en: "Hide that he had neglected the snowcat safety logs ahead of the inspection" },
        { id: "viktor-m2", sv: "Stoppa Henrik från att varna honom skriftligen efter att reservkort #44 kommit på avvägar", en: "Stop Henrik from issuing a formal warning after spare keycard #44 went missing" },
        { id: "viktor-m3", sv: "Hämnas efter oenighet om övertidsersättning och skiftscheman i verkstadsannexet", en: "Retaliate over a dispute regarding overtime pay and shift schedules in the workshop annex" },
        { id: "viktor-m4", sv: "Hindra att Henrik stängde ner en av pistmaskinerna mitt i förberedelserna för vintersäsongen", en: "Prevent Henrik from grounding one of the snowcats during winter-season preparations" },
      ],
      clara: [
        { id: "clara-m1", sv: "Stoppa Henrik från att avslöja övervärderade kassaflödesprognoser inför investerarnas styrelsemöte", en: "Stop Henrik from exposing inflated cash-flow forecasts before the investors' board meeting" },
        { id: "clara-m2", sv: "Tvinga igenom Jämtlands Alpinfond AB:s besparingskrav efter det spända mötet om anläggningsbudgeten", en: "Push through Jämtlands Alpinfond AB's cost cuts after the tense meeting on the facility budget" },
        { id: "clara-m3", sv: "Hindra att Henrik rapporterade intressekonflikter i fondens finansieringsupplägg", en: "Prevent Henrik from reporting conflicts of interest in the fund's financing structure" },
        { id: "clara-m4", sv: "Skydda nästa års finansieringsrunda genom att tysta kritiken mot skuldsättningen", en: "Protect next year's financing round by silencing criticism of the debt load" },
      ],
      torsten: [
        { id: "torsten-m1", sv: "Stoppa planerna på att automatisera dalstationen och skrota de äldre mekaniska systemen han byggt upp", en: "Stop plans to automate the base station and scrap the older mechanical systems he helped maintain" },
        { id: "torsten-m2", sv: "Hämnas efter att Henrik avfärdat hans kritiska insändare om säkerheten i Kabinbanan", en: "Retaliate after Henrik dismissed his critical op-eds on Kabinbanan safety" },
        { id: "torsten-m3", sv: "Hindra att hans tidigare underhållsprotokoll granskades av nya chefer efter pensioneringen", en: "Prevent his past maintenance logs from being audited by new managers after retirement" },
        { id: "torsten-m4", sv: "Tvinga ledningen att behålla bemanningen i dalstationens verkstadsannex", en: "Force management to keep staff stationed in the base station's workshop annex" },
      ],
    },
    weapons: [
      { id: "w-bultnyckel", sv: "46 mm bultnyckel / momentnyckel (3,1 kg)", en: "46 mm bolt wrench / torque wrench (3.1 kg)", correct: true },
      { id: "w-kofot", sv: "Kofot från pistmaskinsgaraget", en: "Crowbar from the snowcat garage" },
      { id: "w-hammare", sv: "Slägga ur liftverkstaden", en: "Sledgehammer from the lift workshop" },
      { id: "w-stang", sv: "Stålrör från snökanonsfästet", en: "Steel pipe from a snow-cannon mount" },
    ],
    scenes: [
      { id: "s-annex", sv: "Dalstationens verkstadsannex i Åre", en: "The base station workshop annex in Åre", correct: true },
      { id: "s-station", sv: "Skidskåpen vid Åre station", en: "The ski lockers at Åre station" },
      { id: "s-duved", sv: "Värdshuset Duvedsbron i Duved", en: "Värdshuset Duvedsbron in Duved" },
      { id: "s-tott", sv: "Tottbacken vid Hotell Kutan Fjällgård", en: "Tottbacken by Hotell Kutan Fjällgård" },
    ],
  },

  "ystad-sandskog": {
    culpritId: "martin",
    motivesBySuspect: {
      martin: [
        { id: "martin-m1", sv: "Dölja att han förskingrat 320 000 kr i klientmedel och beställt en förfalskad kopia av målningen innan Margareta avslöjade bedrägeriet", en: "Hide that he embezzled 320,000 SEK in client funds and commissioned a forged copy of the painting before Margareta exposed it", correct: true },
        { id: "martin-m2", sv: "Hindra Margareta från att bryta partnerskapet i Österlen Konst & Proveniens AB före höstauktionen", en: "Prevent Margareta from dissolving their partnership in Österlen Konst & Proveniens AB before the autumn auction" },
        { id: "martin-m3", sv: "Stoppa ett återköpskrav från en tysk samlare efter oenighet om målningens skick", en: "Stop a buyback demand from a German collector over the painting's condition" },
        { id: "martin-m4", sv: "Säkra ensamrätten till förmedlingsarvodet för 'Skymning vid Kåseberga'", en: "Secure exclusive rights to the brokerage commission on 'Skymning vid Kåseberga'" },
      ],
      louise: [
        { id: "louise-m1", sv: "Stoppa Margareta efter den skarpa dispyten om försäkringsvärdet på sommarens huvudnummer", en: "Stop Margareta after their sharp dispute over the insured value of the summer centerpiece" },
        { id: "louise-m2", sv: "Hindra att Margareta drog tillbaka verken ur Sandskogens Konstpaviljong mitt under säsongen", en: "Prevent Margareta from pulling the artworks out of Sandskogens Konstpaviljong mid-season" },
        { id: "louise-m3", sv: "Dölja brister i paviljongens klimatanläggning som hotade försäkringsskyddet", en: "Conceal flaws in the pavilion's climate control that threatened insurance coverage" },
        { id: "louise-m4", sv: "Skydda sitt rykte som paviljongchef efter oenighet om utställningens ekonomi", en: "Protect her reputation as pavilion director after a dispute over exhibition finances" },
      ],
      oskar: [
        { id: "oskar-m1", sv: "Dölja ett misstag i sin egen pigmentanalys innan Margareta upptäckte det", en: "Hide a mistake in his own pigment analysis before Margareta discovered it" },
        { id: "oskar-m2", sv: "Hindra Margareta från att ge konservatoruppdraget till en äldre kollega i Malmö", en: "Prevent Margareta from handing the conservation contract to a senior colleague in Malmö" },
        { id: "oskar-m3", sv: "Komma över originalduken för att lösa privata studielån och skulder i Simrishamn", en: "Steal the original canvas to settle personal debts in Simrishamn" },
        { id: "oskar-m4", sv: "Stoppa en konflikt om hur hans arbete krediterades i auktionskatalogen", en: "End a dispute over how his conservation work was credited in the auction catalog" },
      ],
      sofia: [
        { id: "sofia-m1", sv: "Komma över 'Skymning vid Kåseberga' efter att auktionen dröjt trots hennes högsta förhandsbud", en: "Seize 'Skymning vid Kåseberga' after the auction stalled despite her highest advance bid" },
        { id: "sofia-m2", sv: "Hindra Margareta från att sälja målningen direkt till en utländsk köpare förbi hennes galleri", en: "Stop Margareta from selling the painting directly to a foreign buyer past her gallery" },
        { id: "sofia-m3", sv: "Skydda Galleri Södra Kusten efter att hon lovat verket vidare till en viktig kund", en: "Protect Galleri Södra Kusten after she promised the work to an important client" },
        { id: "sofia-m4", sv: "Hämnas efter en offentlig ordväxling om prissättningen av 1800-talskonst på Österlen", en: "Retaliate after a public argument over pricing 19th-century art in Österlen" },
      ],
      bengt: [
        { id: "bengt-m1", sv: "Återförena målningen med systerverket han tidigare ägt efter att Margareta avvisat hans bud", en: "Reunite the painting with its companion piece he once owned after Margareta rejected his offer" },
        { id: "bengt-m2", sv: "Hindra Margareta från att avslöja oklar härkomst kring det systerverk han sålt tidigare", en: "Prevent Margareta from exposing murky provenance around the companion piece he previously sold" },
        { id: "bengt-m3", sv: "Stoppa en tvist om obetalda hyror och förvaring i hans sjöbodslänga vid Ystad marina", en: "End a dispute over unpaid rent and storage in his boathouse row at Ystad marina" },
        { id: "bengt-m4", sv: "Hämnas efter att Margareta ifrågasatt äktheten i hans privata konstsamling", en: "Retaliate after Margareta questioned the authenticity of his private art collection" },
      ],
    },
    weapons: [
      { id: "w-statyett", sv: "Bronsstatyett (2,4 kg ur ateljén)", en: "Bronze statuette (2.4 kg from the studio)", correct: true },
      { id: "w-staffli", sv: "Tungt metallbeslag från ateljéstaffliet", en: "Heavy metal bracket from the studio easel" },
      { id: "w-marmor", sv: "Marmorblock från skulptursockeln", en: "Marble block from a sculpture plinth" },
      { id: "w-lampa", sv: "Gjutjärnsfot från en ateljélampa", en: "Cast-iron base from a studio lamp" },
    ],
    scenes: [
      { id: "s-atelje", sv: "Konservatorieateljén i Ystad Sandskog", en: "The conservation studio in Ystad Sandskog", correct: true },
      { id: "s-paviljong", sv: "Sandskogens Konstpaviljong", en: "Sandskogens Konstpaviljong" },
      { id: "s-sjobod", sv: "Sjöbod #08 vid Ystad marina", en: "Boathouse #08 at Ystad marina" },
      { id: "s-simrishamn", sv: "Galleri Södra Kusten i Simrishamn", en: "Galleri Södra Kusten in Simrishamn" },
    ],
  },

  "hoga-kusten-bron": {
    culpritId: "henrik",
    motivesBySuspect: {
      henrik: [
        { id: "henrik-m1", sv: "Dölja försäkringsbedrägeriet på 480 000 kr och det falska 1974-servitutet innan Stig-Arne polisanmälde honom nästa morgon", en: "Hide the 480,000 SEK insurance fraud and forged 1974 easement deed before Stig-Arne reported him the next morning", correct: true },
        { id: "henrik-m2", sv: "Tvinga fram en försäljning av Rödbergets Träbåtsvarv för att bygga fritidshus vid viken", en: "Force a sale of Rödbergets Träbåtsvarv to build vacation homes along the cove" },
        { id: "henrik-m3", sv: "Slippa betala den omtvistade slutfakturan för renoveringen av Nordstjärnan II", en: "Avoid paying the disputed final invoice for restoring Nordstjärnan II" },
        { id: "henrik-m4", sv: "Hindra Stig-Arne från att dra in hans båtplats vid Rödbergsvikens allmänning", en: "Stop Stig-Arne from revoking his berth at the Rödbergsviken public dock" },
      ],
      astrid: [
        { id: "astrid-m1", sv: "Stoppa Stig-Arne från att driva igenom ombyggnader som bröt mot riksintresset runt sjöbodarna i Nordingrå", en: "Stop Stig-Arne from pushing renovations that violated the heritage protection around Nordingrå's boathouses" },
        { id: "astrid-m2", sv: "Dölja ett gammalt handläggningsfel i Kramfors fastighetsarkiv som Stig-Arne upptäckt", en: "Conceal an old administrative error in Kramfors's property archive that Stig-Arne had uncovered" },
        { id: "astrid-m3", sv: "Hindra att hennes skarpa konflikt med varvet hamnade i lokaltidningen före beslutet", en: "Prevent her sharp clash with the boatyard from reaching the local paper before the ruling" },
        { id: "astrid-m4", sv: "Säkra originalhandlingar om bryggplatsen innan varvet använde dem i sitt överklagande", en: "Seize original dock records before the boatyard used them in its appeal" },
      ],
      goran: [
        { id: "goran-m1", sv: "Ta över vinterförvaringen och träbåtskunderna från Rödbergets varv till sin egen båthall i Docksta", en: "Take over winter storage and wooden-boat clients from Rödberget's yard for his own boat hall in Docksta" },
        { id: "goran-m2", sv: "Stoppa Stig-Arne från att avslöja att han dumpat gammal bottenfärg vid sin anläggning", en: "Stop Stig-Arne from exposing that he dumped old hull paint at his facility" },
        { id: "goran-m3", sv: "Hämnas efter att Stig-Arne avrått flera träbåtsägare från att anlita Viken Marin & Båtplats", en: "Retaliate after Stig-Arne warned wooden-boat owners against hiring Viken Marin & Båtplats" },
        { id: "goran-m4", sv: "Hindra att Rödbergets varv vann ett stort kommunalt renoveringsuppdrag i Ådalen", en: "Prevent Rödberget's boatyard from winning a major municipal restoration contract in Ådalen" },
      ],
      camilla: [
        { id: "camilla-m1", sv: "Dölja att hon tidigare godkänt tveksamma värderingar för Nordkustens Sjöförsäkring i Ådalen", en: "Hide that she had previously approved questionable valuations for Nordkustens Sjöförsäkring in Ådalen" },
        { id: "camilla-m2", sv: "Stoppa Stig-Arne från att klaga till försäkringsbolagets ledning över hennes utredningsmetoder", en: "Stop Stig-Arne from complaining to insurance executives about her investigation methods" },
        { id: "camilla-m3", sv: "Komma åt varvets besiktningspärmar före morgonens möte för att täcka över en skadereglering", en: "Get hold of the yard's inspection binders before the morning meeting to cover a claim adjustment" },
        { id: "camilla-m4", sv: "Skydda en lokal kontakt vars försäkringsärende Stig-Arne hotat granska närmare", en: "Protect a local contact whose insurance claim Stig-Arne threatened to examine closely" },
      ],
      nils: [
        { id: "nils-m1", sv: "Dölja en kostsam skada han råkat orsaka på en kundbåt inne i varvshallen", en: "Hide costly damage he accidentally caused to a client's boat inside the boatyard hall" },
        { id: "nils-m2", sv: "Stoppa Stig-Arne från att avsluta hans lärlingsplats efter bråk om nyckelrutinerna", en: "Stop Stig-Arne from ending his apprenticeship after an argument over key routines" },
        { id: "nils-m3", sv: "Hämnas efter år av hårda krav och obetald övertid på Rödbergets Träbåtsvarv", en: "Retaliate after years of harsh demands and unpaid overtime at Rödbergets Träbåtsvarv" },
        { id: "nils-m4", sv: "Hindra att Stig-Arne anmälde saknade bronsbeslag och verktyg ur varvets förråd", en: "Prevent Stig-Arne from reporting missing bronze fittings and tools from the yard's storeroom" },
      ],
    },
    weapons: [
      { id: "w-drevklubba", sv: "Ekskaftad drevklubba i brons", en: "Oak-handled bronze caulking mallet", correct: true },
      { id: "w-hyvel", sv: "Tung järnhyvel från hyvelbänken", en: "Heavy iron plane from the workbench" },
      { id: "w-tving", sv: "Skruvtving i gjutjärn", en: "Cast-iron C-clamp" },
      { id: "w-bultsax", sv: "Bultsax från sjöbodens verktygsvägg", en: "Bolt cutters from the boathouse tool wall" },
    ],
    scenes: [
      { id: "s-varvshallen", sv: "Varvshallen vid Rödbergets Träbåtsvarv", en: "The boatyard hall at Rödbergets Träbåtsvarv", correct: true },
      { id: "s-sjobod11", sv: "Sjöbod #11 i Bönhamn", en: "Boathouse #11 in Bönhamn" },
      { id: "s-slipen", sv: "Träpollaren ute vid båtslipen", en: "The wooden bollard out by the slipway" },
      { id: "s-docksta", sv: "Viken Marin & Båtplats i Docksta", en: "Viken Marin & Båtplats in Docksta" },
    ],
  },

  "orebro-slott": {
    culpritId: "martin",
    motivesBySuspect: {
      martin: [
        { id: "martin-m1", sv: "Dölja att han bytt ut 1784-urverket i Hjälmar-kronometern och förfalskat proveniensen värd 380 000 kr innan Edvard avslöjade honom", en: "Hide that he swapped the 1784 movement in the Hjälmar chronometer and forged provenance worth 380,000 SEK before Edvard exposed him", correct: true },
        { id: "martin-m2", sv: "Stoppa Edvard från att bryta med Närke Antik & Auktionshus mitt under urmakarutställningen", en: "Stop Edvard from breaking with Närke Antik & Auktionshus in the middle of the watchmaking exhibition" },
        { id: "martin-m3", sv: "Säkra en högre provision på auktionen genom att pressa igenom utställningskatalogen", en: "Secure a higher auction commission by forcing through the exhibition catalog" },
        { id: "martin-m4", sv: "Täcka över obetalda lokalhyror för galleriet vid Svartån inför årets slut", en: "Cover unpaid rent for the gallery by Svartån before year-end" },
      ],
      birgitta: [
        { id: "birgitta-m1", sv: "Hämnas efter den högljudda dispyten med Edvard om akustiken och spelschemat för kammarensemblen", en: "Retaliate after the loud dispute with Edvard over acoustics and the chamber ensemble's schedule" },
        { id: "birgitta-m2", sv: "Stoppa Edvard från att avboka Slottsholmens Kammarensembles konserter i övre salen", en: "Stop Edvard from canceling Slottsholmens Kammarensemble's concerts in the upper hall" },
        { id: "birgitta-m3", sv: "Dölja en skada som hennes cellofodral orsakat på en monter under genrepet", en: "Hide damage her cello case caused to a display cabinet during dress rehearsal" },
        { id: "birgitta-m4", sv: "Tvinga galleriet att betala ut en omtvistad ersättning för kvällens konsertarrangemang", en: "Force the gallery to pay a disputed fee for the evening's concert arrangement" },
      ],
      klas: [
        { id: "klas-m1", sv: "Pressa fram ett snabbt slutintyg så att dödsboets auktion kunde genomföras före månadsskiftet", en: "Force a fast final certificate so the estate auction could close before month's end" },
        { id: "klas-m2", sv: "Dölja att han tagit ut för höga förvaltararvoden ur dödsboet kring Hjälmar-kronometern", en: "Hide that he had billed excessive trustee fees from the estate owning the Hjälmar chronometer" },
        { id: "klas-m3", sv: "Stoppa Edvard från att varna dödsbodelägarna om oklarheter i fullmakterna", en: "Stop Edvard from warning the heirs about irregularities in the powers of attorney" },
        { id: "klas-m4", sv: "Hindra en försening som skulle få hans viktigaste köpare i Kumla att dra sig ur", en: "Prevent a delay that would make his key buyer in Kumla pull out" },
      ],
      sanna: [
        { id: "sanna-m1", sv: "Dölja ett slarvfel under konserveringen av urverket innan Edvard märkte det", en: "Hide a careless mistake during movement conservation before Edvard noticed it" },
        { id: "sanna-m2", sv: "Hämnas efter år av hårda arbetspass och utebliven befordran på kammargalleriet", en: "Retaliate after years of exhausting shifts and a denied promotion at the gallery" },
        { id: "sanna-m3", sv: "Stoppa Edvard från att anmäla brister i passerkortsregistret som hon ansvarade för", en: "Stop Edvard from reporting lapses in the keycard log she maintained" },
        { id: "sanna-m4", sv: "Komma över reservdelar till 1700-talsur som hon lovat bort till en egen verkstad", en: "Take rare 18th-century clock parts she had promised to her own workshop" },
      ],
      olof: [
        { id: "olof-m1", sv: "Komma över Hjälmar-kronometern 1784 åt sin anonyme samlare efter att dödsboet nobbat hans förhandsbud", en: "Obtain the 1784 Hjälmar chronometer for his anonymous collector after the estate rejected his advance offer" },
        { id: "olof-m2", sv: "Stoppa Edvard från att offentliggöra hans skarpa SMS och utesluta honom från auktionen", en: "Stop Edvard from publishing his sharp text messages and barring him from the auction" },
        { id: "olof-m3", sv: "Dölja att han förmedlat ett tidigare 1700-talsur med ofullständig exportdokumentation", en: "Hide that he had brokered an earlier 18th-century clock without proper export papers" },
        { id: "olof-m4", sv: "Hindra att kronometern såldes öppet och drev upp priset bortom hans uppdragsgivares tak", en: "Prevent the chronometer from going to open bidding above his client's ceiling" },
      ],
    },
    weapons: [
      { id: "w-lod", sv: "Mässingslod från golvuret (lindat i bänkfilt)", en: "Brass grandfather-clock weight (wrapped in workbench felt)", correct: true },
      { id: "w-pendel", sv: "Tung urpendel i mässing", en: "Heavy brass clock pendulum" },
      { id: "w-stad", sv: "Urmakarstäd i gjutjärn", en: "Cast-iron watchmaker's anvil" },
      { id: "w-ljusstake", sv: "Tennljusstake från övre gallerisalen", en: "Pewter candlestick from the upper gallery hall" },
    ],
    scenes: [
      { id: "s-valvet", sv: "Värderingsvalvet vid Svartån", en: "The appraisal vault by Svartån", correct: true },
      { id: "s-ovre", sv: "Galleriets övre konsertsal", en: "The gallery's upper concert hall" },
      { id: "s-bod07", sv: "Förrådsbod #07 vid Wadköping", en: "Storage shed #07 near Wadköping" },
      { id: "s-kanslibron", sv: "Kanslibron över Svartån", en: "Kanslibron bridge over Svartån" },
    ],
  },

  "karlskrona-orlogsstad": {
    culpritId: "henrik",
    motivesBySuspect: {
      henrik: [
        { id: "henrik-m1", sv: "Dölja att han bytt ut Inloppets Karta 1689 mot en faksimil för att sälja originalet för 420 000 kr innan Evert larmade polisen", en: "Hide that he swapped Inloppets Karta 1689 for a facsimile to sell the original for 420,000 SEK before Evert alerted police", correct: true },
        { id: "henrik-m2", sv: "Stoppa Evert från att avbryta konserveringsavtalet med Blekinge Kustarv & Konservering AB", en: "Stop Evert from terminating the conservation contract with Blekinge Kustarv & Konservering AB" },
        { id: "henrik-m3", sv: "Täcka över en fuktskada som uppstått på sjökortet under arbetet i hans verkstad", en: "Cover up water damage that occurred to the sea chart in his workshop" },
        { id: "henrik-m4", sv: "Säkra rätten att ställa ut 1689-sjökortet i egen regi i Karlskrona i sommar", en: "Secure the right to exhibit the 1689 sea chart independently in Karlskrona this summer" },
      ],
      astrid: [
        { id: "astrid-m1", sv: "Driva igenom planerna på kommersiella kvällsevent i östra flygeln efter styrelsekonflikten med Evert", en: "Push through plans for commercial evening events in the east wing after her board clash with Evert" },
        { id: "astrid-m2", sv: "Stoppa Evert från att offentligt kritisera stiftelsens nya sponsoravtal inför årsmötet", en: "Stop Evert from publicly criticizing the foundation's new sponsorship deal before the annual meeting" },
        { id: "astrid-m3", sv: "Dölja att hon redan skrivit under ett preliminärt hyresavtal utan styrelsens godkännande", en: "Hide that she had already signed a preliminary lease without board approval" },
        { id: "astrid-m4", sv: "Behålla ordförandeposten i Stiftelsen Blekinge Sjöfartsarkiv efter Everts misstroendehot", en: "Keep her chair position at Stiftelsen Blekinge Sjöfartsarkiv after Evert's no-confidence threat" },
      ],
      oskar: [
        { id: "oskar-m1", sv: "Hämnas efter tvisten med Evert om en historisk ankringsplats och charterrutten förbi Stumholmen", en: "Retaliate after the dispute with Evert over a historic anchorage and charter route past Stumholmen" },
        { id: "oskar-m2", sv: "Stoppa stiftelsen från att begränsa kvällstrafiken förbi Kungsholms fort och arkivets kaj", en: "Stop the foundation from restricting evening boat traffic past the archive quay" },
        { id: "oskar-m3", sv: "Dölja att Skärgårdsfalken kört kvällsturer utan uppdaterat kajtillstånd", en: "Hide that Skärgårdsfalken had run evening charters without an updated quay permit" },
        { id: "oskar-m4", sv: "Komma över äldre skärgårdskartor som han ville använda i marknadsföringen av sina turer", en: "Obtain old archipelago charts he wanted to use to market his charter tours" },
      ],
      klara: [
        { id: "klara-m1", sv: "Dölja att hon lånat ut högupplösta skanningar av arkivets sjökort utan Everts tillstånd", en: "Hide that she had shared high-resolution scans of archive charts without Evert's permission" },
        { id: "klara-m2", sv: "Stoppa Evert från att tillrättavisa henne om bristande rutiner kring nyckelbrickorna", en: "Stop Evert from reprimanding her over lax key-tag lending routines" },
        { id: "klara-m3", sv: "Skydda sin anställning efter oenighet om digitaliseringsprojektets budget och tidsplan", en: "Protect her position after a clash over the digitization project's budget and timeline" },
        { id: "klara-m4", sv: "Hindra att Evert upptäckte saknade katalogkort i Sjökortsrummets arkivskåp", en: "Prevent Evert from discovering missing catalog cards in the Chart Room cabinet" },
      ],
      torsten: [
        { id: "torsten-m1", sv: "Komma över Inloppets Karta 1689 efter att stiftelsen nekat hans köpebud tidigare under våren", en: "Obtain Inloppets Karta 1689 after the foundation rejected his purchase offer earlier in spring" },
        { id: "torsten-m2", sv: "Dölja att ett av sjökorten han donerat till stiftelsen egentligen var ett senare nytryck", en: "Hide that one of the charts he donated to the foundation was actually a later reprint" },
        { id: "torsten-m3", sv: "Stoppa Evert från att granska skatteavdragen kring hans tidigare donationer från Trossö", en: "Stop Evert from scrutinizing tax deductions tied to his earlier donations from Trossö" },
        { id: "torsten-m4", sv: "Hämnas efter att Evert vägrat låta Karlskrona Marinantikvariat ställa ut i arkivets lokaler", en: "Retaliate after Evert refused to let Karlskrona Marinantikvariat exhibit in the archive" },
      ],
    },
    weapons: [
      { id: "w-signallykta", sv: "Signallykta i brons (2,1 kg lindad i segelduk)", en: "Cast-bronze signal lantern (2.1 kg wrapped in sailcloth)", correct: true },
      { id: "w-kompass", sv: "Mässingskompass från kartbordet", en: "Brass compass from the chart table" },
      { id: "w-kikare", sv: "Tung mässingskikare på stativ", en: "Heavy brass telescope on a stand" },
      { id: "w-lod", sv: "Blylod från sjömätningssamlingen", en: "Lead sounding weight from the hydrography collection" },
    ],
    scenes: [
      { id: "s-sjokortsrummet", sv: "Sjökortsrummet på Stumholmen", en: "The Chart Room on Stumholmen", correct: true },
      { id: "s-korridor", sv: "Entrékorridoren utanför nyckelskåpet", en: "The entrance corridor outside the key cabinet" },
      { id: "s-sjobod11", sv: "Sjöbod #11 vid Bryggudden", en: "Boathouse #11 at Bryggudden" },
      { id: "s-fisktorget", sv: "Fisktorget i Karlskrona", en: "Fisktorget in Karlskrona" },
    ],
  },

  "sigtuna-malaren": {
    culpritId: "martin",
    motivesBySuspect: {
      martin: [
        { id: "martin-m1", sv: "Dölja det förfalskade Skifte 4:18, de saknade 680 000 kr ur renoveringsfonden och den utbytta silverkronan innan Birgitta anmälde honom", en: "Hide the forged Parcel 4:18 deed, 680,000 SEK missing from the renovation fund, and the swapped silver crown before Birgitta reported him", correct: true },
        { id: "martin-m2", sv: "Stoppa stiftelsen från att säga upp förvaltningsavtalet med Uppland Egendom & Juridik AB", en: "Stop the foundation from ending its management contract with Uppland Egendom & Juridik AB" },
        { id: "martin-m3", sv: "Tvinga igenom en markförsäljning vid Strandudden mot Birgittas vilja", en: "Force through a land sale at Strandudden against Birgitta's wishes" },
        { id: "martin-m4", sv: "Dölja juridiska fel i stiftelsens nya stadgar inför länsstyrelsens granskning", en: "Hide legal flaws in the foundation's new bylaws ahead of county board review" },
      ],
      cecilia: [
        { id: "cecilia-m1", sv: "Driva igenom sina planer på sommarutställningar på Strandudden efter oenighet med Birgitta i styrelsen", en: "Push through her plans for summer exhibitions at Strandudden after disagreeing with Birgitta on the board" },
        { id: "cecilia-m2", sv: "Stoppa Birgitta från att stoppa finansieringen av hennes kulturhistoriska katalogprojekt", en: "Stop Birgitta from cutting funding for her cultural-history catalog project" },
        { id: "cecilia-m3", sv: "Dölja att hon lovat bort visningsrättigheter till herrgården utan styrelsens beslut", en: "Hide that she had promised exhibition rights to the manor without a board resolution" },
        { id: "cecilia-m4", sv: "Ta över ordförandeklubban i Stiftelsen Mälarkronan inför höstens omröstning", en: "Take over as chair of Stiftelsen Mälarkronan ahead of the autumn vote" },
      ],
      viktor: [
        { id: "viktor-m1", sv: "Säkra byggprojektet på strandskiftet 4:18 sedan Birgitta hotat stoppa styckningen", en: "Secure the construction project on waterfront Parcel 4:18 after Birgitta threatened to halt subdivision" },
        { id: "viktor-m2", sv: "Hindra att Mälardalen Trä & Brygga AB förlorade sin handpenning om affären föll", en: "Prevent Mälardalen Trä & Brygga AB from losing its deposit if the land deal collapsed" },
        { id: "viktor-m3", sv: "Dölja att hans bolag påbörjat markundersökningar vid Strandudden utan godkänt bygglov", en: "Hide that his firm had started ground surveys at Strandudden without an approved permit" },
        { id: "viktor-m4", sv: "Hämnas efter att Birgitta avvisat hans vårbud och kallat projektet för miljöförstöring", en: "Retaliate after Birgitta rejected his spring bid and called the project destructive" },
      ],
      hanna: [
        { id: "hanna-m1", sv: "Dölja att äldre fastighetsakter försvunnit ur herrgårdens arkiv under hennes ansvar", en: "Hide that older property files had gone missing from the manor archive under her watch" },
        { id: "hanna-m2", sv: "Stoppa Birgitta från att kritisera hennes nyckelrutiner i stora hallen inför styrelsen", en: "Stop Birgitta from criticizing her key routines in the main hall before the board" },
        { id: "hanna-m3", sv: "Skydda sin tjänst på Strandudden Herrgård efter oenighet om utställningens skötsel", en: "Protect her job at Strandudden Manor after a disagreement over exhibition management" },
        { id: "hanna-m4", sv: "Hindra att Birgitta upptäckte obehöriga kopior som tagits ur stiftelsens arkivpärmar", en: "Prevent Birgitta from discovering unauthorized copies made from the foundation's binders" },
      ],
      goran: [
        { id: "goran-m1", sv: "Stoppa planer på att bygga om Stranduddens brygga och ta ifrån honom ansvaret för båtskjulen", en: "Stop plans to rebuild Strandudden's pier and take away his oversight of the boathouses" },
        { id: "goran-m2", sv: "Dölja att han hyrt ut en båtplats vid Strandpromenaden privat utan att redovisa intäkten", en: "Hide that he had rented out a berth along Strandpromenaden privately without reporting the income" },
        { id: "goran-m3", sv: "Hämnas efter en tvist med Birgitta om underhållskostnaderna för stiftelsens bojar", en: "Retaliate after a dispute with Birgitta over maintenance costs for the foundation's buoys" },
        { id: "goran-m4", sv: "Hindra att stiftelsen sålde ut båtskjulen längs vattnet till privata exploatörer", en: "Prevent the foundation from selling off the waterfront boathouses to private developers" },
      ],
    },
    weapons: [
      { id: "w-skeppsklocka", sv: "Skeppsklocka i gjuten mässing (2,0 kg lindad i kapellväv)", en: "Cast-brass ship's bell (2.0 kg wrapped in boat canvas)", correct: true },
      { id: "w-krona", sv: "Silverreplikan Sigtunakronan", en: "The Sigtuna silver crown replica" },
      { id: "w-roder", sv: "Mässingsbeslag från rorkulten", en: "Brass tiller fitting" },
      { id: "w-stake", sv: "Malmljusstake från herrgårdens sal", en: "Heavy brass candlestick from the manor hall" },
    ],
    scenes: [
      { id: "s-paviljongen", sv: "Båthuspaviljongen vid Strandudden", en: "The Boathouse Pavilion at Strandudden", correct: true },
      { id: "s-hallen", sv: "Stora hallen på Strandudden Herrgård", en: "The main hall at Strandudden Manor" },
      { id: "s-batskjul09", sv: "Båtskjul #09 i Sigtuna hamn", en: "Boathouse #09 in Sigtuna harbor" },
      { id: "s-bryggan", sv: "Stranduddens brygga vid Mälaren", en: "Strandudden pier on Lake Mälaren" },
    ],
  },

  "smakprov-vaxholm": {
    culpritId: "henrik",
    motivesBySuspect: {
      henrik: [
        { id: "henrik-m1", sv: "Komma över Kastellatlasen för att täcka sin skatteskuld sedan Folke avbrutit det dolda förmedlingsavtalet", en: "Seize the Kastell Atlas to cover his tax debt after Folke canceled the secret brokerage deal", correct: true },
        { id: "henrik-m2", sv: "Stoppa Folke från att kritisera Skärgårdsantikvariatet Nord AB:s värderingsmetoder offentligt", en: "Stop Folke from publicly criticizing Skärgårdsantikvariatet Nord AB's appraisal methods" },
        { id: "henrik-m3", sv: "Säkra en privat visning av atlasen för en utländsk samlare utan Folkes kännedom", en: "Arrange a private showing of the atlas for a foreign collector without Folke's knowledge" },
        { id: "henrik-m4", sv: "Tvinga fram en lägre värdering på skärgårdskartorna inför en kommande auktion", en: "Force a lower valuation on the archipelago maps ahead of an upcoming auction" },
      ],
      astrid: [
        { id: "astrid-m1", sv: "Hämnas efter den högljudda ordväxlingen med Folke om nyckelrutinerna och hyran i Söderhamnen", en: "Retaliate after the loud argument with Folke over key routines and rent in Söderhamnen" },
        { id: "astrid-m2", sv: "Stoppa Folke från att säga upp Vaxholms Båthusgilles förrådsutrymme i Kajmagasin 4", en: "Stop Folke from terminating Vaxholms Båthusgille's storage space in Quay Warehouse 4" },
        { id: "astrid-m3", sv: "Dölja att båthusgillet lånat ut en reservnyckel till magasinet utan godkännande", en: "Hide that the boathouse guild had lent out a spare warehouse key without approval" },
        { id: "astrid-m4", sv: "Hindra en besiktning av träarbetena som gillet utfört längs kajen", en: "Prevent an inspection of carpentry work the guild carried out along the quay" },
      ],
      jonas: [
        { id: "jonas-m1", sv: "Tvinga fram betalning av den obetalda fakturan han skickade skarpt SMS om kl. 17:40", en: "Force payment of the overdue invoice he sent an angry text about at 17:40" },
        { id: "jonas-m2", sv: "Komma över Kastellatlasen för att slutföra sina digitala fotografier utan Folkes villkor", en: "Take the Kastell Atlas to finish his digital photographs without Folke's restrictions" },
        { id: "jonas-m3", sv: "Dölja att han redan sålt provbilder ur projektet Digitala Skärgårdskartor i förväg", en: "Hide that he had already sold preview images from Digitala Skärgårdskartor in advance" },
        { id: "jonas-m4", sv: "Hämnas efter att Folke hotat anlita en annan fotograf för resten av samlingen", en: "Retaliate after Folke threatened to hire another photographer for the rest of the collection" },
      ],
    },
    weapons: [
      { id: "w-vikt", sv: "Mässingsvikt", en: "Brass weight", correct: true },
      { id: "w-stativ", sv: "Kamerastativ i metall", en: "Metal camera tripod" },
      { id: "w-hyvel", sv: "Båtbyggarhyvel ur verkstadslådan", en: "Boatbuilder's plane from the toolbox" },
      { id: "w-nyckel", sv: "Tung järnregel från magasinsdörren", en: "Heavy iron bar from the warehouse door" },
    ],
    scenes: [
      { id: "s-magasin4", sv: "Kajmagasin 4 i Söderhamnen", en: "Quay Warehouse 4 in Söderhamnen", correct: true },
      { id: "s-radhus", sv: "Rådhustorget i Vaxholm", en: "Rådhustorget in Vaxholm" },
      { id: "s-farja", sv: "Rindöfärjans färjeläge", en: "The Rindö ferry landing" },
      { id: "s-hall", sv: "Nyckelhallen vid Vaxholms Båthusgille", en: "The key hallway at Vaxholms Båthusgille" },
    ],
  },
};

export function getCaseProsecutionOptionsView(caseId: string, locale: Locale) {
  const spec = CASE_PROSECUTION_OPTIONS[caseId];
  if (!spec) return null;
  const pickLabel = (opt: LocalizedOption) => ({ id: opt.id, label: locale === "en" ? opt.en : opt.sv });
  const motivesBySuspect: Record<string, { id: string; label: string }[]> = {};
  for (const [suspectId, opts] of Object.entries(spec.motivesBySuspect)) {
    motivesBySuspect[suspectId] = shuffleOptions(caseId + ":motive:" + suspectId, opts).map(pickLabel);
  }
  return {
    motivesBySuspect,
    weapons: shuffleOptions(caseId + ":weapons", spec.weapons).map(pickLabel),
    scenes: shuffleOptions(caseId + ":scenes", spec.scenes).map(pickLabel),
  };
}
