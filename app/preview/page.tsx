// Throwaway: four treatments of the third homepage card, rendered in
// the real card so the line breaks and the fit inside the square are
// the ones that will ship. Delete once a direction is chosen.
export default function Preview() {
  const options = [
    {
      key: "LIVE",
      title: "Light on the Skin",
      body: "Tallow sounds heavy. Whipped, it is not. The cream goes on light, sinks in fast, and leaves skin soft rather than slick. The scent is faint, natural, and it fades.",
    },
    {
      key: "A",
      title: "Rich, Never Heavy",
      body: "It melts the moment it touches skin, sinks in within seconds, and leaves softness behind — no film, no shine, no waiting around with greasy hands.",
    },
    {
      key: "B",
      title: "Barely There",
      body: "Whipped until it is barely there. Melts at body heat, sinks in fast, leaves skin soft instead of slick. The scent is faint, and it fades.",
    },
    {
      key: "C",
      title: "Light on the Skin",
      body: "Heavy is what people expect from tallow. This is not that. Whipped soft, it melts on contact and sinks in before you have finished rubbing it in.",
    },
    {
      key: "D",
      title: "Melts, Not Sits",
      body: "Most balms sit on top of skin. This one melts into it — whipped light, gone in seconds, soft rather than slick, with a scent that fades as it goes.",
    },
  ];

  return (
    <div className="wrap py-10">
      <div className="grid gap-6 md:grid-cols-3">
        {options.map((item) => (
          <div key={item.key}>
            <p className="label mb-2 text-xs text-accent">{item.key}</p>
            <div className="flex flex-col gap-3 rounded-2xl border border-line bg-paper-deep p-7 lg:aspect-square">
              <h3 className="display text-lg text-ink">{item.title}</h3>
              <p className="text-sm leading-relaxed text-ink-soft">
                {item.body}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
