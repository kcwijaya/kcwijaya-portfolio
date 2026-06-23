export const ImpactSection = () => {
  const stats = [
    {
      label: 'Creator Revenue',
      description:
        'Drove millions in revenue for creators, brands, and Meta through the monetization tools I built.',
    },
    {
      label: 'Medical Exams',
      description:
        "Helped process millions of medical exams through Sirona's cloud-native radiology platform, saving time and lives in the process.",
    },
    {
      label: 'Impressions',
      description:
        'Shipped tools that powered millions of posts, subscriptions, and content across Facebook and Instagram, resulting in billions of impressions and interactions.',
    },
    {
      label: 'Cost Savings',
      description:
        'Helped save Meta millions by organizing and participating in company-wide fixathons and taking swift action on privacy fee prevention.',
    },
  ];

  return (
    <section className="w-full py-24 px-16 bg-white">
      <div className="max-w-7xl mx-auto flex flex-col gap-12">
        <div className="flex flex-col gap-2">
          <h2 className="text-4xl font-bold text-primary text-center">
            My impact is measured in millions.
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col gap-3 p-6 rounded-xl border border-gray-100 bg-[#F7F5F2]"
            >
              <p className="font-semibold text-gray-900">{stat.label}</p>
              <p className="text-sm text-gray-500 leading-snug">
                {stat.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
