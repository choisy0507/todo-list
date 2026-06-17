import Image from 'next/image';

type EmptyStateProps = {
  type: 'todo' | 'done';
};

export default function EmptyState({ type }: EmptyStateProps) {
  const imageSrc =
    type === 'todo' ? '/images/empty-todo.svg' : '/images/empty-done.svg';

  const message =
    type === 'todo'
      ? ['할 일이 없어요.', 'TODO를 새롭게 추가해주세요!']
      : ['아직 다 한 일이 없어요.', '해야 할 일을 체크해보세요!'];

  return (
    <div className="flex min-h-[360px] flex-col items-center justify-center text-center">
      <Image
        src={imageSrc}
        alt={type === 'todo' ? '할 일이 없는 상태' : '완료한 일이 없는 상태'}
        width={240}
        height={240}
        className="mb-6"
      />

      <p className="text-base font-bold text-[var(--slate-400)]">
        {message[0]}
        <br />
        {message[1]}
      </p>
    </div>
  );
}
