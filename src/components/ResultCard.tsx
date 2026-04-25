import React from 'react'
import type { ClassificationResult } from '../lib/gemini'
import { Badge } from './Common/Badge'
import { Shield, AlertCircle, MessageSquare, Building2, CheckCircle2 } from 'lucide-react'

interface ResultCardProps {
  result: ClassificationResult
  onSave: () => void
  isSaving: boolean
}

export const ResultCard: React.FC<ResultCardProps> = ({ result, onSave, isSaving }) => {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="bg-kb-yellow px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2 font-bold text-kb-grey">
          <Shield className="w-5 h-5" />
          AI 분류 결과
        </div>
        <div className="flex gap-2">
          <Badge text={result.category} />
          <Badge text={result.urgency} type="urgency" urgencyLevel={result.urgency} />
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        <div className="space-y-1">
          <div className="text-xs font-bold text-gray-400 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" />
            한 줄 요약
          </div>
          <p className="text-lg font-semibold text-gray-800">{result.summary}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div className="text-xs font-bold text-gray-400 flex items-center gap-1 mb-1">
              <Building2 className="w-3 h-3" />
              담당 부서
            </div>
            <p className="font-medium text-gray-700">{result.department}</p>
          </div>
          
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
            <div className="text-xs font-bold text-gray-400 flex items-center gap-1 mb-1">
              <AlertCircle className="w-3 h-3" />
              긴급도
            </div>
            <p className="font-medium text-gray-700">{result.urgency}</p>
          </div>
        </div>

        <div className="bg-amber-50 p-4 rounded-xl border border-amber-100 border-dashed">
          <div className="text-xs font-bold text-amber-600 flex items-center gap-1 mb-2">
            <MessageSquare className="w-3 h-3" />
            권장 고객 응대 스크립트
          </div>
          <p className="text-sm italic text-gray-600 leading-relaxed">
            "{result.script}"
          </p>
        </div>

        <button
          onClick={onSave}
          disabled={isSaving}
          className="w-full bg-kb-grey text-white py-3 rounded-xl font-bold hover:bg-black transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isSaving ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            'Supabase에 저장하기'
          )}
        </button>
      </div>
    </div>
  )
}
