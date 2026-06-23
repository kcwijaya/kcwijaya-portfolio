import Image from 'next/image';

export const EducationSection = () => {
  return (
    <section className="w-full py-24 px-16 bg-white" id="education">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          Education
        </p>

        <div className="flex flex-row gap-8 items-center">
          <Image
            src="/stanford.avif"
            alt="Stanford University"
            width={64}
            height={64}
            className="rounded-lg shrink-0"
          />
          <div className="flex flex-col gap-2">
            <p className="text-base font-semibold text-gray-900">
              Stanford University
            </p>
            <div className="flex flex-row text-sm gap-3 items-center">
              <span className="font-medium text-gray-900">
                B.S. in Computer Science
              </span>
              <span className="text-xs text-gray-400">2013 – 2017</span>
              <span className="text-xs rounded-full bg-primary/10 text-primary py-0.5 px-3">
                Information
              </span>
            </div>
            <div className="flex flex-row text-sm gap-3 items-center">
              <span className="font-medium text-gray-900">
                M.S. in Computer Science
              </span>
              <span className="text-xs text-gray-400">2018</span>
              <span className="text-xs rounded-full bg-primary/10 text-primary py-0.5 px-3">
                Human-Computer Interaction · Artificial Intelligence
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
