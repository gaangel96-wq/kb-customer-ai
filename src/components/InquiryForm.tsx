import React, { useState } from 'react'
import { classifyInquiry, type ClassificationResult } from '../lib/gemini'
import { supabase } from '../lib/supabase'
import { ResultCard } from './ResultCard'
import { Send, User, MessageCircle, AlertCircle } from 'lucide-react'

export const InquiryForm: React.FC = () => {
  const [customerName, setCustomerName] = useState('')
  const [inquiry, setInquiry] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [result, setResult] = useState<ClassificationResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleClassify = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!customerName || !inquiry) {
      alert('고객 이름과 문의 내용을 입력해주세요.')
      return
    }

    setIsLoading(true)
    setError(null)
    setResult(null)

    try {
      const classification = await classifyInquiry(inquiry)
      setResult(classification)
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 에러가 발생했습니다.')
    } finally {
      setIsLoading(false)
    }
  }

  const handleSave = async () => {
    if (!result) return

    setIsSaving(true)
    try {
      const { error: saveError } = await supabase.from('inquiries').insert([
        {
          customer_name: customerName,
          inquiry: inquiry,
          category: result.category,
          urgency: result.urgency,
          summary: result.summary,
          department: result.department,
          script: result.script,
        },
      ])

      if (saveError) throw saveError
      alert('성공적으로 저장되었습니다!')
      // 초기화
      setCustomerName('')
      setInquiry('')
      setResult(null)
    } catch (err) {
      alert(`저장 실패: ${err instanceof Error ? err.message : '알 수 없는 에러'}`)
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 space-y-6">
        <div className="space-y-2">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <MessageCircle className="text-kb-yellow w-6 h-6" />
            고객 문의 입력
          </h2>
          <p className="text-gray-500 text-sm">고객의 성함과 문의 내용을 상세히 입력해주세요.</p>
        </div>

        <form onSubmit={handleClassify} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 flex items-center gap-1">
              <User className="w-4 h-4" />
              고객 이름
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="홍길동"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-kb-yellow/50 focus:border-kb-yellow transition-all bg-gray-50"
              required
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 flex items-center gap-1">
              <MessageCircle className="w-4 h-4" />
              문의 내용
            </label>
            <textarea
              value={inquiry}
              onChange={(e) => setInquiry(e.target.value)}
              rows={5}
              placeholder="고객의 문의 내용을 입력하세요 (예: 자동차 보험 청구 방법이 궁금해요...)"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-kb-yellow/50 focus:border-kb-yellow transition-all bg-gray-50 resize-none"
              required
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-kb-yellow text-kb-grey py-4 rounded-xl font-black text-lg hover:brightness-95 transition-all shadow-md disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {isLoading ? (
              <div className="w-6 h-6 border-3 border-kb-grey/30 border-t-kb-grey rounded-full animate-spin" />
            ) : (
              <>
                <Send className="w-5 h-5" />
                분류하기
              </>
            )}
          </button>
        </form>
      </div>

      {error && (
        <div className="bg-red-50 border-l-4 border-red-400 p-4 rounded-xl flex gap-3 animate-in fade-in zoom-in duration-300">
          <AlertCircle className="text-red-400 w-6 h-6 shrink-0" />
          <div className="space-y-1">
            <p className="text-red-700 font-bold">분류 중 에러 발생</p>
            <p className="text-red-600 text-sm whitespace-pre-wrap">{error}</p>
          </div>
        </div>
      )}

      {result && <ResultCard result={result} onSave={handleSave} isSaving={isSaving} />}
    </div>
  )
}
