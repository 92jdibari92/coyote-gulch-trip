const ADDONS = [
  {
    label: "Gear Package",
    priceLines: [{ label: null, price: "$300" }],
    body: "We'll fully outfit you with everything you need: pack, shelter, sleep system, and trail essentials. Show up. We'll handle the rest.",
  },
  {
    label: "Food Package",
    priceLines: [{ label: null, price: "$420" }],
    body: "We'll source, portion, and pack all your meals and snacks — dehydrated backcountry food planned for the full trip. Everything labeled and ready to go. You just carry it and enjoy it.",
  },
];

export default function AddOns() {
  return (
    <section id="add-ons" className="border-t border-border py-24 md:py-36 px-8 md:px-16 lg:px-24">
      <div className="max-w-[72rem] mx-auto">
        <div className="mb-14 max-w-2xl">
          <p className="text-[#c4813d] text-[0.65rem] tracking-[0.35em] uppercase font-sans mb-5">
            Add-Ons
          </p>
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.75rem)] leading-[1.05] text-foreground mb-6">
            Don&apos;t Let Gear or Food Hold You Back.
          </h2>
          <p className="text-foreground/55 font-sans text-base leading-relaxed">
            Don&apos;t let gear or food be the reason you don&apos;t go.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-px bg-border mb-12">
          {ADDONS.map((addon) => (
            <div
              key={addon.label}
              className="bg-[hsl(28,20%,5%)] flex flex-col gap-5 p-8 md:p-10"
            >
              <span className="text-foreground/35 font-sans text-[0.6rem] tracking-[0.3em] uppercase">
                {addon.label}
              </span>

              <div className="flex flex-col gap-2">
                {addon.priceLines.map((pl) => (
                  <div key={pl.price + (pl.label ?? "")} className="flex items-baseline gap-3">
                    {pl.label && (
                      <span className="text-foreground/40 font-sans text-xs tracking-wide uppercase w-24 shrink-0">
                        {pl.label}
                      </span>
                    )}
                    <span className="font-display text-[clamp(1.75rem,3.5vw,2.5rem)] leading-none text-[#c4813d]">
                      {pl.price}
                    </span>
                  </div>
                ))}
              </div>

              <div className="h-px bg-border" />

              <p className="text-foreground/50 font-sans text-sm leading-relaxed flex-1">
                {addon.body}
              </p>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 max-w-2xl border-t border-border pt-8">
          <p className="text-[#c4813d] text-[0.65rem] tracking-[0.35em] uppercase font-sans">
            How to Add
          </p>
          <p className="text-foreground/55 font-sans text-base leading-relaxed">
            Add either or both options in your application.
          </p>
        </div>
      </div>
    </section>
  );
}
