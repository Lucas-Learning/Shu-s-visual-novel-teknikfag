export interface Character {
  name: string;
  image: string;
  color: string;
}

export interface Dialog {
  character?: Character;
  text: string;
}

export interface Choice {
  text: string;
  next: string;
}

export interface StoryNode {
  background: string;
  dialog: Dialog[];
  choices?: Choice[];
}

export interface StoryData {
  [key: string]: StoryNode;
}

// Import character images
import ChurchImage from '../../imports/Church.jpg';
import CasinoImage from '../../imports/Casino.jpg';
import NightImage from '../../imports/Night.jpg';
import CrimeImage from '../../imports/Crime.jpg';
import ShuImage from '../../imports/Shu.png';
import GumballImage from '../../imports/Gumball.png';
import LeLouchImage from '../../imports/LeLouch.png';
import KakeguruiImage from '../../imports/Kakegurui.png';
import SnorlaxImage from '../../imports/Snorlax.png';
import BigChungusImage from '../../imports/Big Chungus.png';
import LewisHamiltonImage from '../../imports/Lewis Hamilton Cars 2.png';

// Characters
const shu: Character = {
  name: 'Shu',
  image: ShuImage,
  color: '#ff8c42',
};

const gumball: Character = {
  name: 'Gumball',
  image: GumballImage,
  color: '#ff8c42',
};

const lelouch: Character = {
  name: 'LeLouch vi Britannia',
  image: LeLouchImage,
  color: '#5fb3f6',
};

const kakegurui: Character = {
  name: 'Kakegurui',
  image: KakeguruiImage,
  color: '#ff4757',
};

const snorlax: Character = {
  name: 'Snorlax',
  image: SnorlaxImage,
  color: '#ee5a6f',
};

const bigChungus: Character = {
  name: 'Big Chungus',
  image: BigChungusImage,
  color: '#ff6b6b',
};

const LewisHamilton: Character = {
  name: 'Lewis Hamilton',
  image: LewisHamiltonImage,
  color: '#ff6b6b',
};

// Backgrounds
const crime = CrimeImage;
const night = NightImage;
const casino = CasinoImage;
const church = ChurchImage;

// Story
export const storyData: StoryData = {
  start: {
    background: crime,
    dialog: [
      {
        text: 'Regnen dækkede Fuyuki City i et koldt mørke.',
      },
      {
        text: 'Klokken var 02:13 da Shu ankom til gerningsstedet.',
      },
      {
        character: gumball,
        text: 'Det her er det fjerde offer på to måneder... Jeg skulle have været hjemme og spille Roblox lige nu.',
      },
      {
        character: shu,
        text: 'Alle ofrene blev fundet uden synlige skader.',
      },
      {
        character: gumball,
        text: 'Men deres ansigter... de så skræmte ud.',
      },
      {
        text: 'Politiet havde allerede afspærret området omkring den gamle kirke.',
      },
      {
        character: shu,
        text: 'Vidnerne sagde de så en mand i lilla og gul forlade stedet.',
      },
      {
        character: gumball,
        text: 'Og hver gang dukker det samme symbol op.',
      },
      {
        text: 'Et gyldent kasino-chip lå ved siden af liget.',
      },
      {
        character: shu,
        text: 'Black Crown Casino...',
      },
      {
        character: gumball,
        text: 'Du tror vel ikke virkelig kasinoet har noget med mordene at gøre? ',
      },
      {
        character: shu,
        text: 'Jeg tror nogen vil have os til at tro det.',
      },
    ],
    choices: [
      { text: 'Undersøg kirken', next: 'church_scene' },
      { text: 'Tag direkte til kasinoet', next: 'casino_intro' },
    ],
  },

  church_scene: {
    background: church,
    dialog: [
      {
        text: 'Kirken var mørk og stille.',
      },
      {
        text: 'Kun lyden af regn mod vinduerne kunne høres.',
      },
      {
        character: shu,
        text: 'Der er ingen tegn på kamp.',
      },
      {
        character: gumball,
        text: 'Det føles som om nogen holder øje med os... og jeg HADER når horror games gør det der.',
      },
      {
        text: 'Shu opdagede mærkelige mærker skåret ind i gulvet.',
      },
      {
        character: shu,
        text: 'Det her symbol... jeg har set det før.',
      },
      {
        text: 'Pludseligt lød et højt brag ovenpå.',
      },
    ],
    choices: [
      { text: 'Løb ovenpå', next: 'shadow_figure' },
      { text: 'Bliv og undersøg symbolerne', next: 'symbol_discovery' },
    ],
  },

  shadow_figure: {
    background: church,
    dialog: [
      {
        text: 'Shu stormede op ad trapperne.',
      },
      {
        text: 'En mørk skikkelse stod ved vinduet.',
      },
      {
        character: shu,
        text: 'Stop!',
      },
      {
        text: 'Figuren sprang ud gennem vinduet uden tøven.',
      },
      {
        character: gumball,
        text: 'DET VAR JO TREDJE SAL?! Hvad er han lavet af? minecraft physics?!',
      },
      {
        text: 'Kun et enkelt kasino-chip var tilbage på gulvet.',
      },
      {
        character: shu,
        text: 'Han ville have vi skulle finde det.',
      },
    ],
    choices: [
      { text: 'Tag til kasinoet', next: 'casino_intro' },
    ],
  },

  symbol_discovery: {
    background: church,
    dialog: [
      {
        text: 'Shu tørrede støvet væk fra symbolerne.',
      },
      {
        character: shu,
        text: 'Det er ikke tilfældige mærker...',
      },
      {
        character: gumball,
        text: 'Vent... det er plantegninger? Bro hvem gemmer hemmelige tunneler under et kasino?!',
      },
      {
        text: 'Symbolerne lignede en skjult passage under byen.',
      },
      {
        character: shu,
        text: 'Passagen fører direkte under Black Crown Casino.',
      },
    ],
    choices: [
      { text: 'Tag til kasinoet', next: 'casino_intro' },
    ],
  },

  casino_intro: {
    background: casino,
    dialog: [
      {
        text: 'Black Crown Casino lyste op midt i nattens mørke.',
      },
      {
        text: 'Indenfor skjulte latter og musik en tung spænding.',
      },
      {
        character: kakegurui,
        text: 'Ara~ Nye gæster?',
      },
      {
        character: gumball,
        text: 'Okay... hun virker alt for glad. Ingen mennesker smiler sådan uden at være farlige.',
      },
      {
        character: shu,
        text: 'Vi undersøger nogle mord.',
      },
      {
        character: kakegurui,
        text: 'Mord? Hvor dramatisk~',
      },
      {
        character: shu,
        text: 'Alle spor fører hertil.',
      },
      {
        character: kakegurui,
        text: 'Så burde du måske spørge dig selv... hvem der efterlod sporene.',
      },
      {
        text: 'Hun smilede, men hendes øjne virkede nervøse.',
      },
    ],
    choices: [
      { text: 'Pres Kakegurui for information', next: 'interrogate_kakegurui' },
      { text: 'Undersøg kasinoet alene', next: 'casino_explore' },
    ],
  },

  interrogate_kakegurui: {
    background: casino,
    dialog: [
      {
        character: shu,
        text: 'Du ved mere end du siger.',
      },
      {
        character: kakegurui,
        text: 'Måske. Men sandheden herinde er dyr.',
      },
      {
        character: shu,
        text: 'Hvor er ejeren af kasinoet?',
      },
      {
        character: kakegurui,
        text: 'Ingen ser ham direkte.',
      },
      {
        character: gumball,
        text: 'Det er mega suspekt. Hun taler som en side character der snart forråder os.',
      },
      {
        character: kakegurui,
        text: 'Folk der leder efter ham... forsvinder.',
      },
      {
        text: 'For første gang forsvandt smilet fra hendes ansigt.',
      },
      {
        character: kakegurui,
        text: 'Hvis du vil leve, Shu... så gå hjem.',
      },
    ],
    choices: [
      { text: 'Ignorer advarslen', next: 'night_scene' },
      { text: 'Spørg hvorfor hun hjælper dig', next: 'kakegurui_truth' },
    ],
  },

  casino_explore: {
    background: casino,
    dialog: [
      {
        text: 'Shu bevægede sig gennem kasinoets baglokaler.',
      },
      {
        text: 'Jo længere han gik, desto mere stille blev det.',
      },
      {
        text: 'Han fandt en låst elevator markeret med et gyldent symbol.',
      },
      {
        character: gumball,
        text: 'Det her ligner noget fra en mafiafilm. Hvis nogen begynder at monologe, så løber jeg.',
      },
      {
        text: 'Pludseligt slukkede lyset.',
      },
    ],
    choices: [
      { text: 'Tag elevatoren ned', next: 'night_scene' },
    ],
  },

  night_scene: {
    background: night,
    dialog: [
      {
        text: 'Under kasinoet lå en skjult tunnel.',
      },
      {
        text: 'Kolde neonlamper blinkede svagt i mørket.',
      },
      {
        character: shu,
        text: 'Det her sted blev bygget med vilje.',
      },
      {
        text: 'En enorm skygge blokerede pludseligt vejen.',
      },
      {
        character: snorlax,
        text: 'Snorrrr...',
      },
      {
        character: gumball,
        text: 'Hvorfor er der en Snorlax i en hemmelig tunnel?! Han har ingen betydning i historiens sammenhæng!',
      },
      {
        text: 'Snorlax flyttede sig langsomt til siden.',
      },
      {
        character: shu,
        text: 'Den beskytter ikke tunnelen...',
      },
      {
        character: shu,
        text: 'Den beskytter os fra noget længere inde.',
      },
      {
        text: 'Motorlyde kunne høres i mørket.',
      },
      {
        character: LewisHamilton,
        text: 'I er sent på den.',
      },
    ],
    choices: [
      { text: 'Tag med Lewis Hamilton', next: 'hamilton_reveal' },
    ],
  },

  hamilton_reveal: {
    background: night,
    dialog: [
      {
        text: 'Bilen accelererede gennem de tomme gader.',
      },
      {
        character: LewisHamilton,
        text: 'Lelouch har manipuleret byen i årevis.',
      },
      {
        character: shu,
        text: 'Hvorfor hjælper du os?',
      },
      {
        character: LewisHamilton,
        text: 'Fordi jeg engang arbejdede for ham.',
      },
      {
        character: gumball,
        text: 'WHAT?! Bro casually dropped the biggest plot twist og fortsatte bare med at køre.',
      },
      {
        character: LewisHamilton,
        text: 'Jeg transporterede folk til kasinoet.',
      },
      {
        character: LewisHamilton,
        text: 'Ingen af dem kom tilbage.',
      },
      {
        text: 'Bilen stoppede foran et forladt højhus.',
      },
      {
        character: LewisHamilton,
        text: 'Han venter på toppen.',
      },
    ],
    choices: [
      { text: 'Gå op til toppen', next: 'lelouch_intro' },
    ],
  },

  lelouch_intro: {
    background: night,
    dialog: [
      {
        text: 'Taget var stille.',
      },
      {
        text: 'Kun vinden og byens lys omgav dem.',
      },
      {
        character: lelouch,
        text: 'Jeg forventede dig tidligere, Shu.',
      },
      {
        character: shu,
        text: 'Du står bag mordene.',
      },
      {
        character: lelouch,
        text: 'Nej.',
      },
      {
        character: lelouch,
        text: 'Jeg skabte blot et system hvor de svage blev fjernet.',
      },
      {
        character: gumball,
        text: 'Det er stadig mord?! Du kan ikke bare kalde det “et system” som om det er en flowchart.',
      },
      {
        character: lelouch,
        text: 'Denne by var rådden længe før mig.',
      },
      {
        character: shu,
        text: 'Så du besluttede at lege gud?',
      },
      {
        character: lelouch,
        text: 'Nogen måtte gøre det.',
      },
    ],
    choices: [
      { text: 'Kæmp imod Lelouch', next: 'final_battle' },
      { text: 'Lyt til hans plan', next: 'truth_reveal' },
    ],
  },
  kakegurui_truth: {
  background: casino,
  dialog: [
    {
      character: kakegurui,
      text: 'Jeg troede engang jeg kunne kontrollere spillet.',
    },
    {
      character: kakegurui,
      text: 'Men han kontrollerer alt.',
    },
    {
      character: shu,
      text: 'Ham?',
    },
    {
      character: kakegurui,
      text: 'Manden bag kasinoet... Lelouch vi Britannia.',
    },
    {
      character: gumball,
      text: 'Nah bro. Det navn skriger “Anime final boss”',
    },
    {
      character: kakegurui,
      text: 'Hvis han finder ud af jeg talte... er jeg færdig.',
    },
    {
      character: shu,
      text: 'Hvor finder vi ham?',
    },
    {
      character: kakegurui,
      text: 'Under kasinoet. Der er en skjult elevator.',
    },
    {
      character: gumball,
      text: 'Selvfølgelig er der det.',
    },
  ],
  choices: [
    { text: 'Tag til den skjulte passage', next: 'night_scene' },
  ],
},
truth_reveal: {
  background: night,
  dialog: [
    {
      character: lelouch,
      text: 'Kasinoet er ikke et sted for spil. Det er et filter.',
    },
    {
      character: lelouch,
      text: 'Jeg fjerner kun de korrupte.',
    },
    {
      character: shu,
      text: 'Du kalder det stadig mord.',
    },
    {
      character: gumball,
      text: 'Bro lavede bare “moral DLC” til virkeligheden uden patch notes.',
    },
    {
      character: lelouch,
      text: 'Du forstår ikke nødvendigheden.',
    },
  ],
  choices: [
    { text: 'Afvis Lelouch', next: 'final_battle' },
    { text: 'Tvivl', next: 'bad_ending' },
  ],
},

final_battle: {
  background: night,
  dialog: [
    {
      text: 'Regnen ramte taget hårdt.',
    },
    {
      character: shu,
      text: 'Det slutter her.',
    },
    {
      character: lelouch,
      text: 'Så bevis det.',
    },
    {
      character: gumball,
      text: 'Hvorfor siger alle villains altid “så bevis det” som om vi er i en matematik mundtlig eksamen?',
    },
    {
      text: 'Kampen begyndte.',
    },
    {
      character: kakegurui,
      text: 'Ara~ det her er bedre end gambling.',
    },
    {
      character: bigChungus,
      text: 'Big Chungus has arrived.',
    },
    {
      character: gumball,
      text: 'NEJ IKKE NU. VI HAR EN PLOT.',
    },
    {
      text: 'Lelouch bliver presset tilbage. ',
    },
    {
      character: lelouch,
      text: 'Dette... kan ikke være...',
    },
    {
      text: 'Han falder. Shu har vundet.',
    },
    {
      character: gumball,
      text: 'Okay realistisk set burde vi have vundet for længst. Lelouch er en joke af en boss. Hvor er C.C?',
    },
     {
      text: 'To be continued... ',
    },
  ],
  choices: [
    { text: 'Start forfra', next: 'start' },
  ],
},

bad_ending: {
  background: church,
  dialog: [
    {
      text: 'Shu sænkede sit valg.',
    },
    {
      character: lelouch,
      text: 'Godt valg.',
    },
    {
      text: 'Byen fortsætter uændret.',
    },
    {
      character: gumball,
      text: 'Det her føles som en dårlig beslutning jeg tog i 2. klasse og stadig fortryder.',
    },
    {
      text: 'BAD END',
    },
  ],
  choices: [
    { text: 'Prøv igen', next: 'start' },
  ],
},
};