function TestimonialCard({ quote, name }) {
  return (
    <article className="card border border-yellow-100 bg-yellow-50/50">
      <p className="text-lg font-medium text-slate-700">"{quote}"</p>
      <p className="mt-4 font-semibold text-primary">- {name}</p>
    </article>
  );
}

export default TestimonialCard;
