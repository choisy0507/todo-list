type SectionBadgeProps = {
  type: 'todo' | 'done';
};

export default function SectionBadge({ type }: SectionBadgeProps) {
  const imageSrc =
    type === 'todo' ? '/images/todo-label.svg' : '/images/done-label.svg';

  const altText = type === 'todo' ? 'TO DO' : 'DONE';

  return (
    <div className="mb-4">
      <img src={imageSrc} alt={altText} className="h-10 w-auto" />
    </div>
  );
}
