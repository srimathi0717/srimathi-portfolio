export default function SectionHeading({
  eyebrow,
  title,
  description,
  id,
  accentLastWord = false,
  underline = false,
}) {
  let heading = title;

  if (accentLastWord) {
    const words = title.split(" ");
    const last = words.pop();
    heading = (
      <>
        {words.length ? `${words.join(" ")} ` : null}
        <span className="gradient-text">{last}</span>
      </>
    );
  }

  return (
    <div className="section-head">
      <p className="eyebrow">
        <span aria-hidden="true">//</span> {eyebrow}
      </p>
      <h2 id={id}>{heading}</h2>
      {underline ? <span className="section-underline" aria-hidden="true" /> : null}
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
