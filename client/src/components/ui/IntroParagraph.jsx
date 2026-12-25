export default function IntroParagraph({ text, children, className = '' }) {
  const content = children || text;

  if (!content) return null;

  return (
    <div className={`intro-paragraph ${className}`.trim()}>
      <p>{content}</p>
    </div>
  );
}
