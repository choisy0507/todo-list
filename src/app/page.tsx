'use client';

import { useEffect, useState } from 'react';
import Header from './components/Header';
import AppButton from './components/AppButton';
import SectionBadge from './components/SectionBadge';
import TodoItem from './components/TodoItem';
import EmptyState from './components/EmptyState';

type Todo = {
  id: number;
  name: string;
  isCompleted: boolean;
  memo?: string;
  imageUrl?: string;
};

const TENANT_ID = 'seungyeon2026todo';
const API_URL = `https://assignment-todolist-api.vercel.app/api/${TENANT_ID}/items`;

export default function Home() {
  const [todoText, setTodoText] = useState('');
  const [todos, setTodos] = useState<Todo[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // API에서 할 일 목록을 불러옵니다.
  async function fetchTodos() {
    const response = await fetch(API_URL);

    if (!response.ok) {
      alert('할 일 목록을 불러오지 못했어요.');
      return;
    }

    const data = await response.json();
    setTodos(data);
  }

  // 입력한 내용을 새 할 일로 추가합니다.
  async function addTodo() {
    if (todoText.trim() === '') return;

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: todoText.trim(),
      }),
    });

    if (!response.ok) {
      alert('할 일을 추가하지 못했어요.');
      return;
    }

    setTodoText('');
    fetchTodos();
  }

  // 할 일의 완료 상태를 반대로 변경합니다.
  async function toggleTodo(todo: Todo) {
    const response = await fetch(`${API_URL}/${todo.id}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        isCompleted: !todo.isCompleted,
      }),
    });

    if (!response.ok) {
      alert('할 일 상태를 변경하지 못했어요.');
      return;
    }

    fetchTodos();
  }

  useEffect(() => {
    async function loadTodos() {
      setIsLoading(true);
      await fetchTodos();
      setIsLoading(false);
    }

    loadTodos();
  }, []);

  const doingTodos = todos.filter((todo) => !todo.isCompleted);
  const doneTodos = todos.filter((todo) => todo.isCompleted);

  return (
    <main className="min-h-screen bg-[var(--slate-100)]">
      <Header />

      <div className="mx-auto max-w-5xl px-6 py-8">
        <div className="flex flex-col gap-3 md:flex-row">
          <input
            type="text"
            placeholder="할 일을 입력해주세요"
            value={todoText}
            onChange={(event) => setTodoText(event.target.value)}
            onKeyDown={(event) => {
              if (event.nativeEvent.isComposing) return;

              if (event.key === 'Enter') {
                addTodo();
              }
            }}
            className="todo-shadow flex-1 rounded-full border-2 border-[var(--slate-900)] bg-[var(--slate-100)] px-6 py-4 outline-none"
          />

          <AppButton
            onClick={addTodo}
            variant={todoText.trim() === '' ? 'default' : 'primary'}
          >
            + 추가하기
          </AppButton>
        </div>

        {isLoading && <p className="mt-6">불러오는 중...</p>}

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <section>
            <SectionBadge type="todo" />

            {doingTodos.length === 0 ? (
              <EmptyState type="todo" />
            ) : (
              <ul className="space-y-4">
                {doingTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={() => toggleTodo(todo)}
                  />
                ))}
              </ul>
            )}
          </section>

          <section>
            <SectionBadge type="done" />

            {doneTodos.length === 0 ? (
              <EmptyState type="done" />
            ) : (
              <ul className="space-y-4">
                {doneTodos.map((todo) => (
                  <TodoItem
                    key={todo.id}
                    todo={todo}
                    onToggle={() => toggleTodo(todo)}
                  />
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
