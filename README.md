# Todo List

할 일을 추가하고 완료 상태를 관리할 수 있는 Todo List 웹 애플리케이션입니다.
Next.js와 TypeScript를 사용해 제작했으며, 제공된 Todo List API와 연동하여 할 일 목록을 조회, 추가, 수정, 삭제할 수 있습니다.

## 배포 링크

- 배포 URL: https://todo-list-nine-pi-47.vercel.app
- GitHub Repository: https://github.com/choisy0507/todo-list

## 사용 기술

- Next.js
- TypeScript
- React
- Tailwind CSS
- REST API
- Vercel

## 주요 기능

### 할 일 목록 페이지

- 할 일 목록 조회
- 진행 중인 할 일과 완료된 할 일 분리 표시
- 새 할 일 추가
- Enter 키로 할 일 추가
- 할 일 완료 / 진행 중 상태 변경
- 할 일 클릭 시 상세 페이지로 이동

### 할 일 상세 페이지

- 할 일 이름 수정
- 완료 상태 수정
- 메모 추가 및 수정
- 이미지 업로드
- 이미지 파일명 영어 제한
- 이미지 파일 크기 5MB 이하 제한
- 수정 완료 후 목록 페이지로 이동
- 삭제 후 목록 페이지로 이동

## 실행 방법

프로젝트를 로컬에서 실행하려면 아래 명령어를 사용합니다.

```bash
npm install
npm run dev
```

실행 후 브라우저에서 아래 주소로 접속합니다.

```bash
http://localhost:3000
```

## 폴더 구조

```txt
src/app
├── components
│   ├── AppButton.tsx
│   ├── EmptyState.tsx
│   ├── Header.tsx
│   ├── SectionBadge.tsx
│   └── TodoItem.tsx
├── items
│   └── [itemId]
│       └── page.tsx
├── globals.css
├── layout.tsx
└── page.tsx

public/images
├── logo.svg
├── todo-label.svg
├── done-label.svg
├── empty-todo.svg
├── empty-done.svg
├── detail-image-icon.svg
├── image-edit-button.svg
├── memo-box.svg
├── edit-button.svg
├── edit-button-active.svg
└── delete-button.svg
```

## API

본 프로젝트는 제공된 Todo List API를 사용합니다.

```txt
https://assignment-todolist-api.vercel.app/api
```

개인 tenantId를 사용하여 할 일 데이터를 관리합니다.

## 구현 내용

- 디자인 시안의 컬러 시스템을 CSS 변수로 관리했습니다.
- Header, Button, TodoItem, EmptyState 등 재사용 가능한 컴포넌트를 분리했습니다.
- 목록 페이지와 상세 페이지를 분리하여 구현했습니다.
- API 요청을 통해 데이터 조회, 생성, 수정, 삭제 기능을 구현했습니다.
- 이미지 업로드 시 파일명과 용량 조건을 검사하도록 구현했습니다.
- 모바일, 태블릿, 데스크탑 환경을 고려한 반응형 레이아웃을 적용했습니다.
