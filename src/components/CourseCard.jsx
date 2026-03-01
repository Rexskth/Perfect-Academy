function CourseCard({ title, description }) {
  return (
    <article className="card h-full border border-slate-100">
      <h3 className="text-xl font-semibold text-primary">{title}</h3>
      <p className="mt-3 text-slate-600">{description}</p>
      <a
        href="#contact"
        className="mt-5 inline-flex rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-900"
      >
        Enroll for this course
      </a>
    </article>
  );
}

export default CourseCard;
