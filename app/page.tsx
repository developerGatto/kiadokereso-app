export default function HomePage() {
  return (
    <div className="relative min-h-screen">
      {/* Felső háttér – responsív magasság */}
      <div className="
        absolute top-0 left-0 w-full
        h-[45vh] md:h-2/3
        bg-[#1f3d2b]
      " />

      {/* Alsó háttér */}
      <div className="
        absolute bottom-0 left-0 w-full
        h-[55vh] md:h-1/3
        bg-[#fafafa]
      " />

      {/* Tartalom */}
      <div className="relative z-10 min-h-screen flex items-center justify-center">
        <div className="
          max-w-2xl w-full
          px-6
          text-center
          space-y-8 md:space-y-10
        ">
          {/* HERO */}
          <h1 className="
            text-2xl sm:text-3xl md:text-4xl
            font-medium
            leading-snug md:leading-tight
            text-white
          ">
            Nem a könyveddel van a probléma.
            <br className="hidden sm:block" />
            Hanem a döntésekkel, amiket előtte hozol.
          </h1>

          <p className="
            text-base sm:text-lg
            text-gray-200
            max-w-xl
            mx-auto
          ">
            Ez az oldal abban segít, hogy tisztábban lásd a könyvkiadás
            lehetőségeit – mielőtt időt, pénzt vagy éveket áldoznál fel
            egy rossz irányra.
          </p>

          {/* CTA */}
          <div className="pt-4 sm:pt-6">
            <a
              href="/quiz"
              className="
                inline-block
                border border-white
                px-6 sm:px-8
                py-3
                text-sm
                text-white
                hover:bg-white hover:text-[#1f3d2b]
                transition
              "
            >
              Kiadási öndiagnózis indítása
            </a>
          </div>

          {/* Kontextus */}
          <div className="
            pt-12 sm:pt-16
            space-y-4
            text-sm sm:text-base
            text-gray-700
            max-w-xl
            mx-auto
          ">
            <p>
              Az elmúlt években egyre több szerző keresett meg azzal,
              hogy gyors, olcsó megoldásokat választott – és később
              megbánta.
            </p>

            <p>
              Ez nem egy kiadó bemutatkozó oldala.
              Hanem egy döntéstámogató felület azoknak,
              akik komolyan veszik a könyvüket.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
