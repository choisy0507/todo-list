'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Header from '../../components/Header';

type Todo = {
  id: number;
  name: string;
  isCompleted: boolean;
  memo?: string;
  imageUrl?: string;
};

const TENANT_ID = 'seungyeon2026todo';
const API_URL = `https://assignment-todolist-api.vercel.app/api/${TENANT_ID}/items`;
const IMAGE_UPLOAD_URL = `https://assignment-todolist-api.vercel.app/api/${TENANT_ID}/images/upload`;

export default function ItemDetailPage() {
  const params = useParams();
  const router = useRouter();

  const itemId = params.itemId as string;

  const [todo, setTodo] = useState<Todo | null>(null);
  const [name, setName] = useState('');
  const [memo, setMemo] = useState('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [imageUrl, setImageUrl] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  async function fetchTodo() {
    const response = await fetch(`${API_URL}/${itemId}`);

    if (!response.ok) {
      alert('할 일 정보를 불러오지 못했어요.');
      router.push('/');
      return;
    }

    const data = await response.json();

    setTodo(data);
    setName(data.name);
    setMemo(data.memo ?? '');
    setIsCompleted(data.isCompleted);
    setImageUrl(data.imageUrl ?? '');
  }

  // 이미지 파일명과 용량을 검사한 뒤 업로드합니다.
  async function uploadImage(file: File) {
    const isEnglishFileName = /^[a-zA-Z0-9._-]+$/.test(file.name);
    const isUnder5MB = file.size <= 5 * 1024 * 1024;

    if (!isEnglishFileName) {
      alert('이미지 파일 이름은 영어, 숫자, ., _, - 만 사용할 수 있어요.');
      return;
    }

    if (!isUnder5MB) {
      alert('이미지 파일 크기는 5MB 이하여야 해요.');
      return;
    }

    const formData = new FormData();
    formData.append('image', file);

    setIsUploading(true);

    const response = await fetch(IMAGE_UPLOAD_URL, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      alert('이미지 업로드에 실패했어요.');
      setIsUploading(false);
      return;
    }

    const data = await response.json();

    setImageUrl(data.url);
    setIsUploading(false);
  }

  // 수정한 내용을 저장하고 목록 페이지로 이동합니다.
  async function updateTodo() {
    if (name.trim() === '') {
      alert('할 일 이름을 입력해주세요.');
      return;
    }

    const response = await fetch(`${API_URL}/${itemId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: name.trim(),
        memo,
        imageUrl,
        isCompleted,
      }),
    });

    if (!response.ok) {
      alert('수정에 실패했어요.');
      return;
    }

    router.push('/');
  }

  // 할 일을 삭제하고 목록 페이지로 이동합니다.
  async function deleteTodo() {
    const response = await fetch(`${API_URL}/${itemId}`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      alert('삭제에 실패했어요.');
      return;
    }

    router.push('/');
  }

  useEffect(() => {
    fetchTodo();
  }, []);

  if (!todo) {
    return (
      <main className="min-h-screen bg-[var(--slate-100)]">
        <Header />

        <div className="mx-auto max-w-[1200px] px-6 py-8">
          <p>불러오는 중...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[var(--slate-100)]">
      <Header />

      <div className="mx-auto max-w-[1200px] px-6 py-8 md:py-10">
        {/* 할 일 이름 수정 영역 */}
        <div
          className={`flex h-[72px] items-center justify-center rounded-[24px] border-2 border-[var(--slate-900)] px-8 ${
            isCompleted ? 'bg-[var(--violet-100)]' : 'bg-white'
          }`}
        >
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setIsCompleted(!isCompleted)}
              aria-label={isCompleted ? '진행 중으로 변경' : '완료로 변경'}
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-[var(--slate-900)] text-xl font-bold ${
                isCompleted
                  ? 'border-[var(--violet-600)] bg-[var(--violet-600)] text-white'
                  : 'bg-[#FEFCE8]'
              }`}
            >
              {isCompleted ? '✓' : ''}
            </button>

            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-[260px] bg-transparent text-xl font-bold text-[var(--slate-900)] underline underline-offset-4 outline-none md:w-[320px]"
            />
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-[0.9fr_1.1fr]">
          {/* 이미지 업로드 영역 */}
          <div className="relative flex h-[320px] items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-[var(--slate-300)] bg-[var(--slate-100)]">
            {imageUrl ? (
              <img
                src={imageUrl}
                alt="첨부 이미지"
                className="relative z-10 h-full w-full rounded-3xl object-cover"
              />
            ) : (
              <img
                src="/images/detail-image-icon.svg"
                alt="이미지 없음"
                className="relative z-10 h-16 w-16"
              />
            )}

            <label
              htmlFor="image-upload"
              className="absolute bottom-5 right-5 z-20 flex h-16 w-16 cursor-pointer items-center justify-center rounded-full"
            >
              {imageUrl ? (
                <img
                  src="/images/image-edit-button.svg"
                  alt="이미지 수정"
                  className="h-16 w-16"
                />
              ) : (
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--slate-200)] text-4xl text-[var(--slate-500)]">
                  +
                </span>
              )}
            </label>

            <input
              id="image-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(event) => {
                const file = event.target.files?.[0];

                if (file) {
                  uploadImage(file);
                }
              }}
            />

            {isUploading && (
              <p className="absolute bottom-5 left-5 z-20 rounded-full bg-white px-3 py-1 text-sm text-[var(--slate-500)]">
                이미지 업로드 중...
              </p>
            )}
          </div>

          {/* 메모 영역 */}
          <div className="relative h-[320px] overflow-hidden rounded-3xl">
            <img
              src="/images/memo-box.svg"
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />

            <div className="absolute left-1/2 top-[34px] z-10 -translate-x-1/2 text-[22px] font-bold text-[var(--amber-800)]">
              Memo
            </div>

            <textarea
              value={memo}
              onChange={(event) => setMemo(event.target.value)}
              placeholder="메모를 입력하세요"
              className="absolute left-0 top-[74px] z-10 h-[220px] w-full resize-none bg-transparent px-8 py-8 text-center text-lg text-[var(--slate-900)] outline-none placeholder:text-[var(--slate-400)]"
            />
          </div>
        </div>

        {/* 수정 / 삭제 버튼 */}
        <div className="mt-8 flex justify-end gap-4">
          <button
            type="button"
            onClick={updateTodo}
            aria-label="수정 완료"
            className="h-[56px] cursor-pointer"
          >
            <img
              src={
                isCompleted
                  ? '/images/edit-button-active.svg'
                  : '/images/edit-button.svg'
              }
              alt="수정 완료"
              className="h-full w-auto"
            />
          </button>

          <button
            type="button"
            onClick={deleteTodo}
            aria-label="삭제하기"
            className="h-[56px] cursor-pointer"
          >
            <img
              src="/images/delete-button.svg"
              alt="삭제하기"
              className="h-full w-auto"
            />
          </button>
        </div>
      </div>
    </main>
  );
}
