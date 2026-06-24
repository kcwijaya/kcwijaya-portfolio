import Image from 'next/image';

const awards = [
  {
    title: 'Global Citizenship Award',
    issuer: 'East Asia Regional Council of Schools',
    year: '2012',
    description:
      'Given to one student per member school. "Strongly committed to engagement and action to make our world a better place."',
  },
  {
    title: 'Boothe Prize Nomination for Excellence in Writing',
    issuer: 'Stanford University',
    year: null,
    description:
      'Nominated for my paper, "Colons, Parentheses, and Underscores: the Doomed Linguistic Potential of Emoticons in the Modern Age."',
  },
];

export const EducationSection = () => {
  return (
    <section className="w-full py-16 px-6 md:px-16 bg-white" id="education">
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">
          Education
        </p>

        <div className="flex flex-row gap-6 md:gap-8 items-start md:items-center">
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
            <div className="flex flex-col sm:flex-row text-sm gap-1 sm:gap-3 sm:items-center">
              <span className="font-medium text-gray-900">
                B.S. in Computer Science
              </span>
              <div className="flex flex-row gap-2 items-center">
                <span className="text-xs text-gray-400">2013 – 2017</span>
                <span className="text-xs rounded-full bg-primary/10 text-primary py-0.5 px-3">
                  Information
                </span>
              </div>
            </div>
            <div className="flex flex-col sm:flex-row text-sm gap-1 sm:gap-3 sm:items-center">
              <span className="font-medium text-gray-900">
                M.S. in Computer Science
              </span>
              <div className="flex flex-row gap-2 items-center">
                <span className="text-xs text-gray-400">2018</span>
                <span className="text-xs rounded-full bg-primary/10 text-primary py-0.5 px-3">
                  Human-Computer Interaction · Artificial Intelligence
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <p className="text-xs font-semibold tracking-widest text-gray-400 uppercase">
            Recognition
          </p>
          <div className="flex flex-col gap-4">
            {awards.map((award) => (
              <div key={award.title} className="flex gap-4 items-start">
                <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0 mt-2" />
                <div className="flex flex-col gap-1">
                  <div className="flex flex-col sm:flex-row sm:gap-3 sm:items-center gap-0.5">
                    <p className="text-sm font-medium text-gray-900">
                      {award.title}
                    </p>
                    <div className="flex flex-row gap-2 items-center">
                      {award.year && (
                        <span className="text-xs text-gray-400">
                          {award.year}
                        </span>
                      )}
                      <span className="text-xs text-primary">
                        {award.issuer}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed max-w-2xl">
                    {award.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
