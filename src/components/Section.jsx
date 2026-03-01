function Section({ id, title, subtitle, className = '', children }) {
  return (
    <section id={id} className={`scroll-mt-24 px-4 py-16 md:py-20 ${className}`}>
      <div className="mx-auto max-w-7xl">
        {(title || subtitle) && (
          <div className="mb-10 text-center md:mb-12">
            {title && <h2 className="section-title">{title}</h2>}
            {subtitle && <p className="section-subtitle mx-auto">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

export default Section;
