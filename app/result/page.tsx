import { Suspense } from "react";
import ResultClient from "./ResultClient";

export default function Page() {
  return (
    <Suspense fallback={<div>Betöltés...</div>}>
      <ResultClient />
    </Suspense>
  );
}

type ResultType =
  | "traditional"
  | "mentored_self"
  | "independent_self"
  | "preparation";

function Title({ children }: { children: React.ReactNode }) {
  return <h1 className="text-3xl font-semibold text-gray-900">{children}</h1>;
}

function Subtitle({ children }: { children: React.ReactNode }) {
  return <h2 className="text-lg font-medium text-gray-800">{children}</h2>;
}

function Text({ children }: { children: React.ReactNode }) {
  return <p className="text-gray-700 leading-relaxed">{children}</p>;
}

function CTA({ label }: { label: string }) {
  return (
    <button
      className="inline-block mt-2 rounded-md border border-gray-900 px-5 py-2 text-sm font-medium text-gray-900 hover:bg-gray-900 hover:text-white transition"
    >
      {label}
    </button>
  );
}

export default function ResultPage() {
  const searchParams = useSearchParams();
  const primary = searchParams.get("primary") as ResultType | null;
  const secondary = searchParams.get("secondary") as ResultType | null;

  if (!primary) {
    return (
      <main className="min-h-screen flex items-center justify-center px-6">
        <Text>Nem sikerült meghatározni az eredményt. Kérjük, töltsd ki újra a kérdéssort.</Text>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="max-w-3xl w-full space-y-12">

        {/* PRIMARY RESULT */}
        <section className="space-y-5">
          {primary === "traditional" && (
            <>
              <Title>Hagyományos kiadás illeszkedik leginkább a válaszaidhoz</Title>

              <Text>
                A válaszaid alapján számodra fontos, hogy a könyv széles olvasóközönséghez jusson el,
                miközben nem szeretnél közvetlen pénzügyi kockázatot vállalni.
                Elfogadható számodra az is, hogy a kiadással kapcsolatos döntések egy része nem nálad lesz.
              </Text>

              <Text>
                Ez az út jellemzően lassabb, és nem garantált a megjelenés,
                viszont bizonyos helyzetekben ez a leginkább kiszámítható és korrekt modell.
              </Text>

              <Subtitle>Mit tegyél most?</Subtitle>
              <Text>
                Mielőtt kéziratot küldenél kiadóknak, érdemes pontosan értened,
                hogyan működik valójában a hagyományos kiadás.
              </Text>

              <CTA label="Útmutató: mire számíthatsz egy hagyományos kiadónál" />
            </>
          )}

          {primary === "mentored_self" && (
            <>
              <Title>A mentorált, szakértői magánkiadás áll legközelebb hozzád</Title>

              <Text>
                A válaszaid alapján nyitott vagy az aktív szakmai együttműködésre,
                és elfogadod, hogy a könyv a közös munka során jelentősen átalakulhat.
                Számodra a minőség és a szakmai megalapozottság fontosabb, mint a gyors megjelenés.
              </Text>

              <Text>
                Ebben a modellben a könyv nem „csomagként” készül el,
                hanem egy strukturált, többkörös szakmai folyamat eredményeként.
              </Text>

              <Subtitle>Mit tegyél most?</Subtitle>
              <Text>
                Érdemes megismerned, hogyan néz ki egy valódi mentorált kiadási folyamat,
                és miben különbözik a szakmai munka az üres ígéretektől.
              </Text>

              <CTA label="Útmutató: hogyan ismerd fel a valódi szakértői kiadást" />
            </>
          )}

          {primary === "independent_self" && (
            <>
              <Title>Az önálló, szolgáltatás-alapú magánkiadás illik leginkább a döntéseidhez</Title>

              <Text>
                A válaszaid alapján fontos számodra a gyorsabb haladás és az,
                hogy a folyamat felett te tartsd a kontrollt.
                Kevésbé keresel mély szerkesztői együttműködést, inkább önállóan szeretnél haladni.
              </Text>

              <Text>
                Ez a modell nagy szabadságot ad,
                de a minőség és az eredmény jelentős része a te döntéseiden múlik.
              </Text>

              <Subtitle>Mit tegyél most?</Subtitle>
              <Text>
                Az önálló magánkiadás akkor működik jól,
                ha pontosan tudod, mely feladatokat vállalod magadra,
                és hol érdemes segítséget bevonni.
              </Text>

              <CTA label="Checklist: mire figyelj önálló magánkiadásnál" />
            </>
          )}

          {primary === "preparation" && (
            <>
              <Title>Érdemes még tisztázni a kereteket a kiadási döntés előtt</Title>

              <Text>
                A válaszaid alapján jelenleg több elvárás és lehetőség fut párhuzamosan,
                amelyek még nem állnak teljesen összhangban.
                Ez nagyon gyakori helyzet, különösen első könyvnél.
              </Text>

              <Text>
                Sok későbbi csalódás abból fakad,
                hogy a kiadási döntés megelőzi a felkészülést.
                Ez a szakasz nem visszalépés, hanem tudatos alapozás.
              </Text>

              <Subtitle>Mit tegyél most?</Subtitle>
              <Text>
                Először érdemes tisztázni,
                mit vársz a könyvtől, és milyen kiadási modellek léteznek valójában.
              </Text>

              <CTA label="Útmutató: mikor korai még kiadóról dönteni" />
            </>
          )}
        </section>

        {/* SECONDARY RESULT */}
        {secondary && (
          <section className="border-t pt-8 space-y-3">
            <Subtitle>Egy másik megfontolható irány</Subtitle>

            {secondary === "mentored_self" && (
              <Text>
                Ha a szakmai minőség és a hosszú távú építkezés hangsúlyosabbá válik,
                a mentorált magánkiadás is reális alternatíva lehet.
              </Text>
            )}

            {secondary === "traditional" && (
              <Text>
                Ha a széles elérés és a kiadói háttér kerül előtérbe,
                a hagyományos kiadás is szóba jöhet.
              </Text>
            )}

            {secondary === "independent_self" && (
              <Text>
                Ha a gyorsaság és az önállóság válik elsődlegessé,
                az önálló magánkiadás is működhet.
              </Text>
            )}
          </section>
        )}
      </div>
    </main>
  );
}