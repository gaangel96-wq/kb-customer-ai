# KB금융그룹 고객 문의 자동 분류 시스템 구현 계획서

이 프로젝트는 KB금융그룹의 고객 문의를 **Gemini 3 Flash AI**를 활용해 자동으로 분류하고, 결과를 **Supabase**에 저장 및 관리하는 웹 애플리케이션입니다.

## 🛠️ 기술 스택
- **Frontend**: React + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (최신 버전, `@tailwindcss/vite` 플러그인 사용)
- **AI**: Google Generative AI SDK (`@google/genai`, 모델: `gemini-3-flash`)
- **Database**: Supabase (`@supabase/supabase-js`, `tslib`)
- **Icons**: Lucide-React (프리미엄 UI를 위한 아이콘 라이브러리)

---

## 📂 생성할 파일 목록 및 역할

### 1. 설정 및 기본 파일
- `supabase_setup.sql`: Supabase 테이블 생성 및 RLS 설정용 SQL 스크립트
- `.env`: API 키 및 URL 저장 (VITE_ 접두사 포함)
- `.env.example`: 환경변수 템플릿
- `README.md`: 프로젝트 실행 및 배포 가이드
- `vite.config.ts`: Tailwind v4 플러그인 설정 포함

### 2. 라이브러리 설정 (src/lib)
- `src/lib/supabase.ts`: Supabase 클라이언트 초기화 및 타입 정의
- `src/lib/gemini.ts`: Gemini 3 Flash API 호출 로직 및 프롬프트 관리

### 3. 컴포넌트 (src/components)
- `src/components/Layout.tsx`: 상단 탭 탐색(문의 입력 / 문의 내역)을 포함한 공통 레이아웃
- `src/components/InquiryForm.tsx`: 고객 문의 입력, AI 분류 요청, 결과 표시 및 저장 버튼
- `src/components/InquiryHistory.tsx`: 저장된 문의 내역 리스트, CSV 다운로드 기능
- `src/components/ResultCard.tsx`: AI 분류 결과를 시각적으로 보여주는 카드 (긴급도별 색상 적용)
- `src/components/Common/Badge.tsx`: 카테고리 및 긴급도 표시용 공통 배지

### 4. 메인 (src)
- `src/App.tsx`: 상태 관리(탭 전환) 및 화면 렌더링 로직
- `src/index.css`: Tailwind v4 지시어 포함

---

## 📦 설치할 npm 패키지
```bash
# 기본 의존성
npm install @google/genai @supabase/supabase-js tslib lucide-react

# 개발 의존성 (Tailwind v4 등)
npm install -D tailwindcss @tailwindcss/vite
```

---

## 🚀 구현 순서

1.  **환경 설정 (1단계)**
    - `vite`로 프로젝트 스캐폴딩 (React + TS)
    - Tailwind CSS v4 설정 (`vite.config.ts`, `index.css`)
    - `.env` 파일 생성 및 환경변수 설정
2.  **데이터베이스 구축 (2단계)**
    - `supabase_setup.sql` 작성 및 Supabase SQL Editor에서 실행
    - `src/lib/supabase.ts` 클라이언트 작성
3.  **AI 로직 구현 (3단계)**
    - `src/lib/gemini.ts`에서 `gemini-3-flash` 모델 호출 함수 작성
    - JSON 전처리 및 에러 핸들링 로직 포함
4.  **UI 컴포넌트 개발 (4단계)**
    - 탭 기반 레이아웃 구성
    - **[화면 1] 문의 입력**: 폼 작성, AI 결과 카드 UI 구현, 로딩 상태 처리
    - **[화면 2] 문의 내역**: Supabase 데이터 페칭, 테이블 UI, CSV 다운로드 로직
5.  **디자인 폴리싱 (5단계)**
    - KB금융그룹 브랜드 색상(Yellow, Grey)을 활용한 프리미엄 디자인 적용
    - 긴급도별 애니메이션 및 배지 색상 강조
6.  **최종 검증 및 문서화 (6단계)**
    - API 호출 및 DB 저장 테스트
    - `README.md` 완성

---

## 💡 주요 구현 세부사항

### Supabase 연동 개요
- `inquiries` 테이블에 AI가 분석한 JSON 데이터의 각 필드와 원문 문의 내용을 매핑하여 저장합니다.
- `created_at`을 기준으로 내림차순 정렬하여 최신 문의를 먼저 보여줍니다.

### Gemini 호출 및 프롬프트 전략
- 모델명: `gemini-3-flash` 고정
- 프롬프트에 엄격한 JSON 형식을 요구하며, 결과물에서 ` ```json ` 코드를 제거하는 전처리를 수행합니다.
- 파싱 에러 시 사용자에게 원문 응답의 일부를 노출하여 디버깅을 돕습니다.

### CSV 다운로드 로직
- `InquiryHistory` 컴포넌트에서 전체 데이터를 `Uint8Array`와 BOM을 사용하여 한글 깨짐 없이 CSV로 변환해 다운로드합니다.

---

## ⚠️ 예상 리스크 및 대응방안
- **AI 응답 지연**: 분류 중 스피너 UI를 명확히 표시하고, 타임아웃 처리를 고려합니다.
- **JSON 파싱 에러**: Gemini가 가끔 마크다운 태그를 포함할 수 있으므로 정규식을 통해 정제 후 `JSON.parse`를 수행합니다.
- **한글 깨짐 (CSV)**: UTF-8 BOM (`\uFEFF`)을 추가하여 엑셀에서 열었을 때 한글이 정상적으로 보이도록 합니다.
