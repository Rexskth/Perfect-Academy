function FeatureCard({ icon: Icon, title, description }) {
  return (
    <article className="card border border-slate-100">
      <div className="inline-flex rounded-lg bg-primary/10 p-3 text-primary">
        <Icon size={22} aria-hidden="true" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-primary">{title}</h3>
      <p className="mt-2 text-slate-600">{description}</p>
    </article>
  );
}

export default FeatureCard;
