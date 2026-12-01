// "Подходящи индустрии" section for the service pages (server component).
const IndustriesSection = ({ label, title, intro, items = [], id = 'industrii' }) => (
  <section id={id} className="section-padding bg-slate-50 scroll-mt-24" data-testid="industries-section">
    <div className="max-w-7xl mx-auto px-4 md:px-8">
      <div className="text-center mb-12">
        <span className="text-sm font-semibold text-[#2ED573] uppercase tracking-wider">{label}</span>
        <h2 className="section-title text-3xl md:text-4xl lg:text-5xl mt-3 section-title-center text-balance">{title}</h2>
        {intro && <p className="text-lg text-slate-600 mt-6 max-w-3xl mx-auto leading-relaxed">{intro}</p>}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {items.map(({ Icon, title: name, text }, i) => {
          const green = i % 2 === 1;
          return (
            <article
              key={name}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 card-hover"
              data-testid={`industry-card-${i}`}
            >
              <div
                className={`w-14 h-14 mb-5 rounded-xl flex items-center justify-center ${
                  green ? 'bg-[#2ED573]/10' : 'bg-[#2E4A91]/10'
                }`}
              >
                <Icon className={`w-7 h-7 ${green ? 'text-[#2ED573]' : 'text-[#2E4A91]'}`} aria-hidden="true" />
              </div>
              <h3 className="text-xl font-bold text-[#2E4A91] mb-3">{name}</h3>
              <p className="text-slate-600 leading-relaxed">{text}</p>
            </article>
          );
        })}
      </div>
    </div>
  </section>
);

export default IndustriesSection;
