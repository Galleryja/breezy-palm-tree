// Throwaway: four treatments of the third homepage card, rendered in
// the real card so the line breaks and the fit inside the square are
// the ones that will ship. Delete once a direction is chosen.
export default function Preview() {
  const options = [
    {
      key: "YOURS \u2014 verbatim",
      title: "Works With Your Skin",
      body: "A moisturizer that works with your skin, combining active natural ingredients for soft, nourished, visibly smoother skin.",
    },
    {
      key: "E \u2014 tightened",
      title: "Works With Your Skin",
      body: "A moisturizer that works with your skin, not on top of it. Natural ingredients, chosen to leave skin soft, nourished and visibly smoother.",
    },
    {
      key: "F \u2014 verbs first",
      title: "Works With Your Skin",
      body: "Natural ingredients, chosen to do something. They work with your skin rather than coat it \u2014 soft, nourished, visibly smoother.",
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
