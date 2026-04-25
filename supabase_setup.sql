-- KB금융 고객 문의 자동 분류 시스템 Supabase 테이블 설정 스크립트

-- 1. 기존 테이블 삭제 (초기화용)
DROP TABLE IF EXISTS inquiries CASCADE;

-- 2. inquiries 테이블 생성
CREATE TABLE inquiries (
    id bigint PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    created_at timestamptz DEFAULT now() NOT NULL,
    customer_name text NOT NULL,
    inquiry text NOT NULL,
    category text NOT NULL,
    urgency text NOT NULL,
    summary text NOT NULL,
    department text NOT NULL,
    script text NOT NULL
);

-- 3. RLS(Row Level Security) 비활성화 (실습용)
ALTER TABLE inquiries DISABLE ROW LEVEL SECURITY;

-- SQL Editor에서 실행하는 법:
-- 1. Supabase Dashboard 접속
-- 2. SQL Editor 선택
-- 3. 이 파일의 내용을 모두 복사하여 붙여넣기
-- 4. 'Run' 버튼 클릭
