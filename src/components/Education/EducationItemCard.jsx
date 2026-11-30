export default function EducationItemCard({
  item,
  className = '',
}) {
  return (
    <article className={`education-item-card ${className}`.trim()}>
      <span className="education-item-period">{item.period}</span>
      <h3>{item.title}</h3>
      <div className="education-item-school">{item.school}</div>
      <p>{item.detail}</p>
    </article>
  );
}
