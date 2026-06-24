export const AboutSection = () => {
  return (
    <section
      className="w-full py-16 md:py-24 px-6 md:px-16 bg-[#F7F5F2]"
      id="about"
    >
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          About Me
        </p>
        <div className="relative">
          <span className="absolute -top-8 -left-2 md:-left-6 text-[120px] md:text-[160px] leading-none text-primary opacity-10 select-none font-['Georgia']">
            &ldquo;
          </span>
          <div className="flex flex-col gap-6 text-base md:text-lg leading-relaxed text-gray-700">
            <p>
              I grew up between two worlds. Born and raised in Surabaya,
              Indonesia to a Filipino mother and an Indonesian father who had
              both moved to the United States for school — I always felt like I
              was caught somewhere in between. One question has followed me ever
              since:{' '}
              <span className="text-primary font-semibold">
                why does where you're born determine what you have access to?
              </span>
            </p>
            <p>
              That question followed me to Stanford, where I studied Computer
              Science with a focus on Human-Computer Interaction and AI. It
              followed me to Meta, where I worked on Creator Monetization —
              building tools so that any person with an internet connection,{' '}
              <span className="text-primary font-semibold">
                anywhere in the world
              </span>
              , could build a livelihood for themselves.
            </p>
            <p>
              Then the pandemic hit, and that question got louder. The contrast
              between what was available in the US and what was available back
              home — in testing, in care, in information — was painful to
              witness.{' '}
              <span className="text-primary font-semibold">
                I left Meta to do something about it
              </span>{' '}
              - and that question followed me to Sirona Medical, where I helped
              build the first cloud-native radiology platform that runs entirely
              in a browser. This meant any clinic, anywhere in the world, can
              access the same AI-powered radiology tools as the best-resourced
              hospitals on the planet.
            </p>
            <p>
              But bridging the gap means nothing if what's on the other side
              isn't worth crossing for. Good enough was never the goal —{' '}
              <span className="text-primary font-semibold">actually good</span>{' '}
              was. Thoughtful, intuitive, worth coming back to. That shouldn't
              be something only certain people get to experience. The best
              technology should work beautifully for everyone, whatever their
              circumstances.
            </p>
            <p>That's what I build toward.</p>
            <p>
              <span className="text-primary font-semibold">
                Technology that raises the floor <em>and</em> raises the bar.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
