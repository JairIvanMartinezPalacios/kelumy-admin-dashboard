// ========================================
// COMPONENTE - Modal de Reporte Anual
// ========================================

import React, { useState } from 'react'
import {
  X,
  Download,
  Calendar,
  FileText,
  BarChart3,
  TrendingUp,
  DollarSign,
  Users,
  BookOpen,
  Award,
  Filter,
  CheckCircle
} from 'lucide-react'
import '../../../../../../styles/animaciones.css'

const ModalReporteAnual = ({ isOpen, onClose }) => {
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear())
  const [reportType, setReportType] = useState('completo')
  const [format, setFormat] = useState('pdf')
  const [isGenerating, setIsGenerating] = useState(false)

  if (!isOpen) return null

  const years = Array.from({ length: 5 }, (_, i) => new Date().getFullYear() - i)

  const handleGenerate = () => {
    setIsGenerating(true)
    // Simular generación de reporte
    setTimeout(() => {
      setIsGenerating(false)
      alert(`Reporte anual ${selectedYear} generado exitosamente en formato ${format.toUpperCase()}`)
      onClose()
    }, 2000)
  }

  return (
    <div 
      className="fixed inset-0 bg-gray-900/60 dark:bg-black/60 backdrop-blur-md z-[9999] flex items-start justify-center pt-20 md:pt-24 px-4 md:px-6 pb-4 md:pb-6 animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="bg-white/80 dark:bg-[#1e081d] border border-gray-200/60 dark:border-white/30 rounded-3xl w-[calc(100vw-80px)] sm:w-[calc(100vw-120px)] lg:w-[calc(100vw-320px)] xl:w-[calc(100vw-352px)] max-w-4xl h-[90vh] sm:h-[85vh] shadow-2xl dark:shadow-black/50 animate-scale-in flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-gray-200/60 dark:border-white/20 flex items-center justify-between bg-gradient-to-r from-purple-100/80 via-pink-100/60 to-purple-100/80 dark:from-purple-900/40 dark:via-pink-900/30 dark:to-purple-900/40 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center shadow-lg">
              <FileText size={28} className="text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">Generar Reporte Anual</h3>
              <p className="text-sm text-gray-600 dark:text-white/70 mt-1">Selecciona el año y tipo de reporte</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2.5 hover:bg-gray-100 dark:hover:bg-white/20 rounded-xl transition-all text-gray-600 dark:text-white/70 hover:text-gray-900 dark:hover:text-white hover:rotate-90 duration-300"
          >
            <X size={26} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 custom-scrollbar">
          <div className="space-y-6">
            {/* Selección de Año */}
            <div className="bg-gray-50/80 dark:bg-white/5 rounded-xl p-5 border border-gray-200/60 dark:border-white/10">
              <label className="flex items-center gap-2 text-gray-900 dark:text-white font-semibold mb-3">
                <Calendar className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                Año del Reporte
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
                {years.map(year => (
                  <button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`px-4 py-3 rounded-lg border-2 transition-all duration-200 ${
                      selectedYear === year
                        ? 'border-purple-500 bg-purple-500/20 text-gray-900 dark:text-white shadow-lg scale-105'
                        : 'border-gray-200/60 dark:border-white/20 bg-white dark:bg-white/5 text-gray-700 dark:text-white/70 hover:border-gray-300 dark:hover:border-white/40 hover:bg-gray-100 dark:hover:bg-white/10'
                    }`}
                  >
                    {year}
                  </button>
                ))}
              </div>
            </div>

            {/* Tipo de Reporte */}
            <div className="bg-gray-50/80 dark:bg-white/5 rounded-xl p-5 border border-gray-200/60 dark:border-white/10">
              <label className="flex items-center gap-2 text-gray-900 dark:text-white font-semibold mb-3">
                <BarChart3 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                Tipo de Reporte
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { id: 'completo', label: 'Reporte Completo', desc: 'Incluye todas las métricas y análisis', icon: FileText },
                  { id: 'financiero', label: 'Reporte Financiero', desc: 'Solo métricas financieras e ingresos', icon: DollarSign },
                  { id: 'academico', label: 'Reporte Académico', desc: 'Cursos, estudiantes y certificaciones', icon: BookOpen },
                  { id: 'resumen', label: 'Resumen Ejecutivo', desc: 'Vista general y KPIs principales', icon: TrendingUp }
                ].map(type => {
                  const Icon = type.icon
                  return (
                    <button
                      key={type.id}
                      onClick={() => setReportType(type.id)}
                      className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                        reportType === type.id
                          ? 'border-purple-500 bg-purple-500/20 shadow-lg'
                          : 'border-gray-200/60 dark:border-white/20 bg-white dark:bg-white/5 hover:border-gray-300 dark:hover:border-white/40 hover:bg-gray-100 dark:hover:bg-white/10'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <Icon className={`w-6 h-6 mt-1 ${reportType === type.id ? 'text-purple-600 dark:text-purple-400' : 'text-gray-600 dark:text-white/60'}`} />
                        <div>
                          <h4 className={`font-semibold mb-1 ${reportType === type.id ? 'text-gray-900 dark:text-white' : 'text-gray-800 dark:text-white/80'}`}>
                            {type.label}
                          </h4>
                          <p className="text-sm text-gray-600 dark:text-white/60">{type.desc}</p>
                        </div>
                        {reportType === type.id && (
                          <CheckCircle className="w-5 h-5 text-purple-600 dark:text-purple-400 ml-auto flex-shrink-0" />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Formato de Exportación */}
            <div className="bg-gray-50/80 dark:bg-white/5 rounded-xl p-5 border border-gray-200/60 dark:border-white/10">
              <label className="flex items-center gap-2 text-gray-900 dark:text-white font-semibold mb-3">
                <Download className="w-5 h-5 text-green-600 dark:text-green-400" />
                Formato de Exportación
              </label>
              <div className="flex flex-wrap gap-3">
                {['pdf', 'excel', 'csv'].map(fmt => (
                  <button
                    key={fmt}
                    onClick={() => setFormat(fmt)}
                    className={`px-5 py-2.5 rounded-lg border-2 transition-all duration-200 uppercase font-medium ${
                      format === fmt
                        ? 'border-green-500 bg-green-500/20 text-gray-900 dark:text-white shadow-lg'
                        : 'border-gray-200/60 dark:border-white/20 bg-white dark:bg-white/5 text-gray-700 dark:text-white/70 hover:border-gray-300 dark:hover:border-white/40 hover:bg-gray-100 dark:hover:bg-white/10'
                    }`}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            {/* Vista Previa de Secciones */}
            <div className="bg-gray-50/80 dark:bg-white/5 rounded-xl p-5 border border-gray-200/60 dark:border-white/10">
              <h4 className="text-gray-900 dark:text-white font-semibold mb-4 flex items-center gap-2">
                <Filter className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
                Secciones Incluidas
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { icon: Users, label: 'Usuarios y Estudiantes', included: true },
                  { icon: BookOpen, label: 'Cursos y Contenido', included: true },
                  { icon: DollarSign, label: 'Ingresos y Finanzas', included: reportType === 'completo' || reportType === 'financiero' },
                  { icon: Award, label: 'Certificaciones', included: reportType === 'completo' || reportType === 'academico' },
                  { icon: TrendingUp, label: 'Métricas y KPIs', included: true },
                  { icon: BarChart3, label: 'Análisis y Tendencias', included: reportType === 'completo' || reportType === 'resumen' }
                ].map((section, idx) => {
                  const Icon = section.icon
                  return (
                    <div
                      key={idx}
                      className={`flex items-center gap-3 p-3 rounded-lg ${
                        section.included ? 'bg-green-500/10 border border-green-500/30' : 'bg-gray-100/50 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 opacity-50'
                      }`}
                    >
                      <Icon className={`w-5 h-5 ${section.included ? 'text-green-600 dark:text-green-400' : 'text-gray-400 dark:text-white/30'}`} />
                      <span className={`text-sm ${section.included ? 'text-gray-900 dark:text-white' : 'text-gray-500 dark:text-white/40'}`}>
                        {section.label}
                      </span>
                      {section.included && (
                        <CheckCircle className="w-4 h-4 text-green-600 dark:text-green-400 ml-auto" />
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-gray-200/60 dark:border-white/20 flex items-center justify-between bg-gray-50/80 dark:bg-white/5 flex-shrink-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg border border-gray-200/60 dark:border-white/20 text-gray-700 dark:text-white/70 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200"
          >
            Cancelar
          </button>
          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="px-6 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold hover:from-purple-700 hover:to-pink-700 transition-all duration-200 flex items-center gap-2 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Generando...
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                Generar Reporte
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ModalReporteAnual

