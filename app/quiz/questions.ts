export type AnswerValue =
    | "first"
    | "publisher"
    | "service_or_self"
    | "reach"
    | "credibility"
    | "personal"
    | "minimal"
    | "guided"
    | "deep"
    | "fast"
    | "balanced"
    | "thorough"
    | "risk_averse"
    | "cautious"
    | "investment"
    | "burned"
    | "uncertain"
    | "none";

export type Question = {
    id: string;
    text: string;
    options: {
        label: string;
        value: AnswerValue;
    }[];
};

export const questions: Question[] = [
    {
        id: "experience",
        text: "Volt már korábban megjelent könyved?",
        options: [
        { label: "Igen, kiadóval dolgoztam.", value: "publisher" },
        { label: "Igen, saját megoldással/szolgáltatóval dolgoztam.", value: "service_or_self" },
        { label: "Nem, ez lenne az első könyvem.", value: "first" },
        ],
    },
    {
        id: "goal",
        text: "Mi a könyved elsődleges célja?",
        options: [
        { label: "Minél több emberhez szeretném eljuttatni.", value: "reach" },
        { label: "Szeretném, ha releváns írói karriert építhetnék általa", value: "credibility" },
        { label: "Számomra fontos a létrejötte, függetlenül a piac visszajelzésétől", value: "personal" },
        ],
    },
    {
        id: "editorial_collaboration",
        text: "Hogyan viszonyulsz ahhoz, ha szakemberek dolgoznak a szövegeden?",
        options: [
        { label: "A szöveg az enyém, csak technikai javításokra van szükségem.", value: "minimal" },
        { label: "Nyitott vagyok a javaslatokra, de fontos, hogy az alap elképzelésem megmaradjon.", value: "guided" },
        { label: "Kifejezetten számítok arra, hogy segítenek fejleszteni a regényem.", value: "deep" },
        ],
    },
    {
        id: "time_preference",
        text: "Melyik áll közelebb hozzád a könyv elkészítésének tempóját illetően?",
        options: [
        { label: "Legyen kész minél előbb, még ha nem is tökéletes.", value: "fast" },
        { label: "Fontos a minőség, de nem szeretném, ha túl sokáig húzódna.", value: "balanced" },
        { label: "Inkább legyen alapos és átgondolt, még ha hosszabb is a folyamat.", value: "thorough" },
        ],
    },
    {
        id: "budget_attitude",
        text: "Hogyan gondolkodsz a könyvkiadás költségeiről?",
        options: [
        { label: "Szeretném, ha a kiadás nem járna számomra anyagi kockázattal", value: "risk_averse" },
        { label: "Elfogadom, hogy vannak költségek, de óvatosan szeretnék dönteni.", value: "cautious" },
        { label: "Befektetésként tekintek a könyvre, ha látom az értelmét.", value: "investment" },
        ],
    },
    {
        id: "prior_experience_risk",
        text: "Volt már olyan könyvkiadással kapcsolatos tapasztalatod, ami utólag csalódást okozott?",
        options: [
        { label: "Igen, és óvatosabb lettem azóta.", value: "burned" },
        { label: "Volt némi bizonytalanság, de nem nevezném kifejezetten rossznak.", value: "uncertain" },
        { label: "Nem, eddig nem volt ilyen tapasztalatom.", value: "none" },
        ],
    },
];
