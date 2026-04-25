import React, { useEffect, useState } from 'react'
import { supabase, type Inquiry } from '../lib/supabase'
import { Badge } from './Common/Badge'
import { Download, RefreshCw, Table as TableIcon, Search } from 'lucide-react'

export const InquiryHistory: React.FC = () => {
  const [inquiries, setInquiries] = useState<Inquiry[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')

  const fetchInquiries = async () => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from('inquiries')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setInquiries(data || [])
    } catch (err) {
      alert(`데이터 로드 실패: ${err instanceof Error ? err.message : '알 수 없는 에러'}`)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchInquiries()
  }, [])

  const downloadCSV = () => {
    if (inquiries.length === 0) return

    const headers = ['시간', '이름', '문의내용', '카테고리', '긴급도', '요약', '담당부서']
    const rows = inquiries.map((iq) => [
      new Date(iq.created_at!).toLocaleString(),
      iq.customer_name,
      `"${iq.inquiry.replace(/"/g, '""')}"`,
      iq.category,
      iq.urgency,
      iq.summary,
      iq.department,
    ])

    const csvContent = [headers, ...rows].map((e) => e.join(',')).join('\n')
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', `kb_inquiries_${new Date().toISOString().split('T')[0]}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const filteredInquiries = inquiries.filter(
    (iq) =>
      iq.customer_name.includes(searchTerm) ||
      iq.inquiry.includes(searchTerm) ||
      iq.summary.includes(searchTerm)
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
        <div className="space-y-1">
          <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
            <TableIcon className="text-kb-yellow w-5 h-5" />
            문의 내역 관리
          </h2>
          <p className="text-sm text-gray-500">시스템에 저장된 모든 고객 문의 내역입니다.</p>
        </div>
        
        <div className="flex w-full md:w-auto gap-2">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="이름, 내용 검색..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-kb-yellow/30 outline-none text-sm transition-all"
            />
          </div>
          <button
            onClick={fetchInquiries}
            className="p-2 bg-gray-50 text-gray-600 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
            title="새로고침"
          >
            <RefreshCw className={`w-5 h-5 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <button
            onClick={downloadCSV}
            disabled={inquiries.length === 0}
            className="flex items-center gap-2 px-4 py-2 bg-kb-grey text-white rounded-lg hover:bg-black transition-colors disabled:opacity-50 text-sm font-bold"
          >
            <Download className="w-4 h-4" />
            CSV 다운로드
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">시간</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">이름</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">카테고리</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">긴급도</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">요약</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-400 uppercase tracking-wider">담당부서</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td colSpan={6} className="px-6 py-8 h-16 bg-gray-50/50" />
                  </tr>
                ))
              ) : filteredInquiries.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-20 text-center text-gray-400">
                    내역이 없습니다.
                  </td>
                </tr>
              ) : (
                filteredInquiries.map((iq) => (
                  <tr key={iq.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-4 text-sm text-gray-500 font-medium">
                      {new Date(iq.created_at!).toLocaleDateString()}
                      <br />
                      <span className="text-[10px] text-gray-300">
                        {new Date(iq.created_at!).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-gray-700">{iq.customer_name}</td>
                    <td className="px-6 py-4">
                      <Badge text={iq.category} />
                    </td>
                    <td className="px-6 py-4">
                      <Badge text={iq.urgency} type="urgency" urgencyLevel={iq.urgency} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate font-medium">
                      {iq.summary}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500 font-bold">{iq.department}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
