// Throwaway: three complete sets of the homepage cards, rendered as
// real rows so the headline lengths and the fit inside the squares are
// the ones that would ship. Delete once a set is chosen.
export default function Preview() {
  const sets = [
    {
      key: "LIVE on the branch now",
      cards: [
        {
          title: "Works With Your Skin",
          body: "A moisturizer that works with your skin, combining hardworking natural ingredients for soft, visibly smoother skin. Provides nourishment and barrier support.",
        },
        {
          title: "100% Natural, No Fillers",
          body: "Tallow from grass-fed cattle and organic botanicals. Nothing that does not belong. Clean, simple, natural power.",
        },
        {
          title: "Small Batch",
          body: "Made fresh in small batches in Cave Creek, Arizona. Peak potency, every time. Our products are made to sink into the skin, not sit on top of it. It will not clog your pores. Safe for sensitive skin, with natural scents.",
        },
      ],
    },
    {
      key: "A — verbs. Headlines say what it does.",
      cards: [
        {
          title: "Works With You",
          body: "Hardworking natural ingredients that work with your skin, not on top of it. Soft, nourished, visibly smoother — with real barrier support.",
        },
        {
          title: "100% Natural, No Fillers",
          body: "Grass-fed tallow. Organic botanicals. Nothing that does not belong in a jar this small.",
        },
        {
          title: "Made Fresh, Not Stocked",
          body: "Small batches out of Cave Creek, Arizona. It sinks in rather than sitting on top, will not clog pores, and is safe for sensitive skin.",
        },
      ],
    },
    {
      key: "B — nouns. Two words each, same shape.",
      cards: [
        {
          title: "Barrier Support",
          body: "Hardworking natural ingredients, working with your skin rather than on top of it. Soft, nourished, visibly smoother.",
        },
        {
          title: "100% Natural, No Fillers",
          body: "Grass-fed tallow. Organic botanicals. Nothing that does not belong.",
        },
        {
          title: "Small Batch",
          body: "Made fresh in Cave Creek, Arizona. Sinks in instead of sitting on top. Will not clog pores, safe for sensitive skin.",
        },
      ],
    },
    {
      key: "C — shortest. Headlines carry it, bodies get out of the way.",
      cards: [
        {
          title: "Works With You",
          body: "Natural ingredients that do real work. Skin left soft, nourished and visibly smoother, with the barrier better off than it started.",
        },
        {
          title: "100% Natural, No Fillers",
          body: "Grass-fed tallow. Organic botanicals. That is the whole list.",
        },
        {
          title: "Made Fresh",
          body: "Small batches, Cave Creek, Arizona. Sinks in, never sits. Will not clog pores. Safe for sensitive skin.",
        },
      ],
    },
  ];

  return (
    <div className="wrap space-y-12 py-10">
      {sets.map((set) => (
        <div key={set.key}>
          <p className="label mb-3 text-xs text-accent">{set.key}</p>
          <div className="grid gap-6 md:grid-cols-3">
            {set.cards.map((item) => (
              <div
                key={item.title}
                className="flex flex-col gap-3 rounded-2xl border border-line bg-paper-deep p-7 lg:aspect-square"
              >
                <h3 className="display text-lg text-ink">{item.title}</h3>
                <p className="text-sm leading-relaxed text-ink-soft">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
