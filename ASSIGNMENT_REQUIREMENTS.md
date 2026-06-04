# 2026-1 웹퍼블리싱 기말 프로젝트 준수사항

## 제출

- 마감: 2026년 6월 7일(일) 23:59, LMS 제출
- 웹페이지 결과물: 완성 폴더 ZIP 또는 GitHub Pages, Netlify, JSFiddle 등 공개 URL
- 웹페이지 설명서: A4 1장 이내, 자유 양식

## 설명서에 포함할 내용

1. 웹페이지의 주제와 목적
2. 사용한 기술
3. 프로젝트 품질 기준을 활용한 코드 설명
4. AI 도구 활용 사례

## 평가에서 반드시 챙길 것

- 프로젝트 품질 기준을 5가지 이상 자연스럽게 구현한다.
- 코드가 존재하는 것만으로 끝내지 않고 실제 동작을 확인한다.
- 기능들이 하나의 목적에 맞게 연결되도록 완성도를 챙긴다.
- 설명서의 설명과 최종 웹페이지의 실제 기능을 일치시킨다.
- 정량적으로 확인 가능한 L1~A4 항목을 우선 활용한다.

## 품질 기준 체크리스트

### 디자인과 레이아웃

- L1: Flexbox와 `justify-content`를 이용한 1차원 정렬
- L2: CSS Grid와 `grid-template-columns`를 이용한 2차원 배치
- L3: `@media`를 이용한 데스크톱 3단, 태블릿 2단, 모바일 1단 반응형 구성
- L4: `position: sticky; top: 0;`을 이용한 고정 헤더 또는 메뉴
- L5: Figma 시안의 색상, 폰트, 간격 재현
- L6: CSS와 JS 외부 파일 분리, 일관된 클래스 이름 규칙

### 상호작용과 UX

- U1: 0.3초 이상의 부드러운 `transition`
- U2: `scale()` 또는 `translateY()`를 이용한 `transform`
- U3: `classList.toggle()`을 이용한 상태 전환
- U4: `setTimeout()`을 이용한 시간 제한 동작
- U5: `setInterval()`을 이용한 자동 반복 동작
- U6: `clearInterval()`을 이용한 자동 동작 중단
- U7: `required`, 연결된 `<label for>` 및 빈 값 경고를 포함한 폼 검증

### 동적 데이터와 API

- D1: `fetch()`를 이용한 외부 JSON 또는 Mock API 데이터 로딩
- D2: `async/await`을 이용한 비동기 코드
- D3: `response.json()`을 이용한 JSON 변환
- D4: 반복문과 DOM 생성을 이용한 데이터 출력
- D5: `try...catch` 및 사용자용 오류 메시지

### 접근성 및 포트폴리오

- A1: `<header>`, `<main>`, `<section>`, `<footer>` 등 시맨틱 HTML
- A2: 페이지당 하나의 `<h1>`과 올바른 `<h2>`, `<h3>` 제목 순서
- A3: 이미지 `alt`와 키보드 포커스 윤곽선
- A4: 접속 가능한 공개 배포 URL
