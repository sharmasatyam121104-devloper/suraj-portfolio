export default function SectionHeading({ id, kicker, title, align = 'left', children }) {
  return (
    <div className={`section-heading section-heading--${align}`} data-reveal>
      {kicker ? <p className="kicker">{kicker}</p> : null}
      <h2 id={id} className="section-title">
        {title}
      </h2>
      <span className="rgb-line" aria-hidden="true" />
      {children}
    </div>
  );
}
