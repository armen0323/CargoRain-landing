import type { Metadata } from "next";
import { Mascot, type MascotState } from "@/components/Mascot";
import { Logo } from "@/components/ui/primitives";

/** Internal mascot sheet for the team and designers. Not indexed, not linked from the landing. */
export const metadata: Metadata = { title: "CargoRain — Mascot sheet", robots: { index: false, follow: false } };

const states: { state: MascotState; name: string; when: string }[] = [
  { state: "greeting", name: "Ողջույն / ուղեկցում", when: "Կապի պատուհան, onboarding, առաջին այց" },
  { state: "found", name: "Գտավ համընկնում", when: "Match ծանուցում, «նոր բեռ ձեր մեքենայի համար»" },
  { state: "verified", name: "Ստուգված / վստահելի", when: "Վերիֆիկացիա, Trust բաժին, ընկերության պրոֆիլ" },
  { state: "sleep", name: "Հանգիստ ժամեր", when: "22:00–08:00, դատարկ վիճակներ, «սպասում եմ»" },
];

const rules = {
  character: ["Ճշգրիտ", "Հանգիստ", "Արագ արձագանքող"],
  do: [
    "Միայն բրենդի գույներ՝ #0041FF, սպիտակ, մուգ կապույտ",
    "Մեկ էկրանին՝ առավելագույնը մեկ մասկոտ",
    "Հայտնվում է իմաստ ունեցող պահին (match, ստուգում, լուռ ժամեր)",
    "Բերանը միշտ «երթուղու գիծ» է, ինչպես լոգոյում",
  ],
  dont: ["Չդնել ամեն բաժնում", "Չտալ մուլտֆիլմային էմոցիաներ կամ կատակներ", "Չփոխել համամասնությունները կամ գույները", "Չօգտագործել իրավական/վճարային էկրաններում"],
};

export default function MascotSheet() {
  return (
    <main className="container-x py-12">
      <Logo />
      <h1 className="mt-8 text-4xl font-bold tracking-tight">Մասկոտ — brand sheet</h1>
      <p className="mt-3 max-w-2xl text-muted">
        Քարտեզի պին, որը կառուցված է լոգոյի երթուղու գծից։ Բնավորությունը՝ {rules.character.join(", ").toLowerCase()}։ Ամբողջությամբ SVG + CSS է, բեռնվում է ակնթարթորեն։
      </p>

      <h2 className="mt-12 text-xl font-bold">4 բազային վիճակ</h2>
      <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {states.map((s) => (
          <div key={s.state} className="card flex flex-col items-center p-6 text-center">
            <Mascot state={s.state} size={120} title={s.name} />
            <p className="mt-4 font-semibold">{s.name}</p>
            <p className="mt-1 text-xs text-muted">{s.when}</p>
            <code className="mt-3 rounded-lg bg-surface-2 px-2 py-1 text-xs">{`<Mascot state="${s.state}" />`}</code>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-bold">Ֆոներ և չափեր</h2>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        <div className="flex items-end justify-center gap-6 rounded-3xl bg-white p-8 text-[#101828]">
          {[32, 48, 72, 104].map((s) => (
            <Mascot key={s} state="greeting" size={s} />
          ))}
        </div>
        <div className="flex items-end justify-center gap-6 rounded-3xl bg-[#0e1220] p-8 text-white">
          {[32, 48, 72, 104].map((s) => (
            <Mascot key={s} state="found" size={s} />
          ))}
        </div>
        <div className="flex items-end justify-center gap-6 rounded-3xl bg-brand p-8 text-white">
          <span className="grid place-items-center rounded-full bg-white/15 p-4">
            <Mascot state="verified" size={88} />
          </span>
          <p className="max-w-[10rem] text-sm text-white/85">Կապույտ ֆոնի վրա՝ միշտ սպիտակ շրջանակով «պատվանդանի» մեջ։</p>
        </div>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="font-bold text-success">✓ Անել</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
            {rules.do.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="font-bold text-danger">✕ Չանել</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm">
            {rules.dont.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}
