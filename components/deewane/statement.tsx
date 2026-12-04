// The line from Deewane's opening post, filling in word by word as it scrolls past.
export function DeewaneStatement() {
  const line = "Ek cup chai. Ek plate momos. Aur thodi si deewangi.";
  return (
    <section aria-label="The Deewane promise" className="relative overflow-hidden bg-[#1f0910]">
      <div aria-hidden="true" className="dw-rays dw-rays-soft" />
      <div className="relative mx-auto max-w-6xl px-5 py-28 text-center md:px-8 md:py-40">
        <p className="dw-deva text-2xl text-accent md:text-3xl" data-reveal>
          एक कप चाय। एक प्लेट मोमोज़। और थोड़ी सी दीवानगी।
        </p>
        <p data-words className="mt-8 text-[clamp(2.4rem,6.4vw,5.8rem)] italic leading-[1.02] tracking-[-0.02em] text-ink" style={{ fontFamily: "var(--f-display)" }}>
          {line.split(" ").map((w, i) => (
            <span key={i} className="w">
              {w}{" "}
            </span>
          ))}
        </p>
        <p data-reveal className="mx-auto mt-8 max-w-md text-sm uppercase tracking-[0.28em] text-muted">
          One cup of chai. One plate of momos. And a little madness.
        </p>
      </div>
    </section>
  );
}
