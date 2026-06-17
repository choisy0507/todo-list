import Link from 'next/link';

type Todo = {
  id: number;
  name: string;
  isCompleted: boolean;
};

type TodoItemProps = {
  todo: Todo;
  onToggle: () => void;
};

export default function TodoItem({ todo, onToggle }: TodoItemProps) {
  return (
    <li
      className={`flex h-[50px] items-center gap-4 rounded-full border-2 border-[var(--slate-900)] px-4 ${
        todo.isCompleted ? 'bg-[var(--violet-100)]' : 'bg-white'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-label={todo.isCompleted ? '진행 중으로 변경' : '완료로 변경'}
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--slate-900)] text-xl font-bold ${
          todo.isCompleted
            ? 'border-[var(--violet-600)] bg-[var(--violet-600)] text-white'
            : 'bg-[#FEFCE8]'
        }`}
      >
        {todo.isCompleted ? '✓' : ''}
      </button>

      <Link
        href={`/items/${todo.id}`}
        className={`flex-1 text-base text-[var(--slate-900)] ${
          todo.isCompleted ? 'line-through' : ''
        }`}
      >
        {todo.name}
      </Link>
    </li>
  );
}
