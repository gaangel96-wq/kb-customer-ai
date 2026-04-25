# KB금융 고객 문의 자동 분류 시스템

이 프로젝트는 Gemini 3 Flash AI를 사용하여 고객의 문의 내용을 자동으로 분류하고, Supabase를 통해 관리하는 관리자용 웹 애플리케이션입니다.

## 🌟 주요 기능
- **고객 문의 자동 분석**: Gemini AI가 카테고리, 긴급도, 요약을 자동으로 추출
- **고객 응대 제안**: 분석 결과에 따른 최적의 응대 스크립트 제공
- **문의 내역 관리**: 분석된 모든 문의 내역을 Supabase DB에 저장 및 조회
- **CSV 다운로드**: 전체 문의 내역을 엑셀에서 확인 가능한 CSV 파일로 추출

## 🛠 기술 스택
- **Frontend**: React, TypeScript, Vite, Tailwind CSS v4
- **AI**: Gemini 3 Flash (Google Generative AI SDK)
- **Database**: Supabase
- **Icons**: Lucide React

## 🚀 로컬 실행 방법

1.  **패키지 설치**:
    ```bash
    npm install
    ```

2.  **환경변수 설정**:
    - `.env` 파일을 생성하고 다음 항목을 입력합니다:
    ```env
    VITE_GEMINI_API_KEY=your_key
    VITE_SUPABASE_URL=your_url
    VITE_SUPABASE_PUBLISHABLE_KEY=your_key
    ```

3.  **데이터베이스 설정**:
    - Supabase SQL Editor에서 `supabase_setup.sql` 파일의 내용을 실행합니다.

4.  **애플리케이션 실행**:
    ```bash
    npm run dev
    ```

## 🌐 배포 방법 (Vercel)
1. GitHub 저장소에 코드를 Push합니다.
2. Vercel에서 프로젝트를 Import합니다.
3. Environment Variables 설정에 위의 3가지 키를 입력합니다.
4. Deploy 버튼을 누릅니다.
