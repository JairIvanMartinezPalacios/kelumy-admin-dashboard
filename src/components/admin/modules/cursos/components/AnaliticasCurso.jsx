// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

// Importa React y el hook useState para manejo de estado del componente
import React, { useState } from 'react'

// Importa iconos de la librería Lucide React para la interfaz de usuario
import {
  TrendingUp,    // Icono de tendencia ascendente para crecimiento
  Users,         // Icono de usuarios para estudiantes
  Eye,           // Icono de ojo para visualizaciones
  Clock,         // Icono de reloj para tiempo y duración
  Star,          // Icono de estrella para calificaciones
  Award,         // Icono de premio para certificados
  Download,      // Icono de descarga para exportar datos
  RefreshCw,     // Icono de actualizar para refrescar datos
  Target,        // Icono de objetivo para metas
  Activity,      // Icono de actividad para métricas dinámicas
  BookOpen,      // Icono de libro para cursos
  CheckCircle,   // Icono de check para completado
  AlertCircle,   // Icono de alerta para advertencias
  Play,          // Icono de play para reproducción
  Eye as EyeIcon // Alias para evitar conflicto
} from 'lucide-react'

// Importa el componente SimpleChart real
import SimpleChart from '@/components/charts/SimpleChart'

// Importa subcomponentes
import { TarjetaMetrica } from './subcomponents'

// Importa utilidades
import {
  formatNumber,
  formatDateWithShortMonth,
  formatShortDate,
  getMockAnalyticsData,
  prepareEnrollmentChartData,
  calculateTotalEnrollments,
  calculateAverageDailyEnrollments,
  TIME_RANGE_OPTIONS,
  DEFAULT_TIME_RANGE
} from './utils'

// ========================================
// COMPONENTE - AnaliticasCurso
// ========================================

// Define el componente funcional AnaliticasCurso que proporciona análisis detallados de cursos
// Recibe props: courseId (identificador del curso para cargar sus métricas y estadísticas)
const AnaliticasCurso = ({ courseId }) => {
  
  // ========================================
  // ESTADO DEL COMPONENTE - Hooks de React
  // ========================================
  
  // Estado para controlar el período de análisis seleccionado
  const [timeRange, setTimeRange] = useState(DEFAULT_TIME_RANGE)
  
  // Estado que contiene todos los datos de analíticas del curso
  // En producción, estos datos vendrían de una API
  const [analyticsData] = useState(getMockAnalyticsData())
  
  // ========================================
  // DATOS DERIVADOS - Cálculos basados en el estado
  // ========================================
  
  // Preparar datos para el gráfico
  const chartData = prepareEnrollmentChartData(analyticsData.enrollment.daily)
  
  // Calcular totales y promedios
  const totalEnrollments = calculateTotalEnrollments(analyticsData.enrollment.daily)
  const averageDailyEnrollments = calculateAverageDailyEnrollments(analyticsData.enrollment.daily)
  
  // ========================================
  // RENDERIZADO - Estructura JSX del componente
  // ========================================
  
  return (
    <div className="min-h-screen relative overflow-hidden pb-8">
      <div className="relative z-10 p-6">
        {/* Encabezado con controles */}
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white drop-shadow-lg">Analíticas del Curso</h2>
            <p className="text-gray-600 dark:text-white/80 drop-shadow-md">Métricas de rendimiento y engagement de estudiantes</p>
          </div>
          <div className="flex gap-3">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-3 py-2 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/30 rounded-lg text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500/50 dark:focus:border-purple-500/50 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
              style={{ color: 'inherit' }}
            >
              {TIME_RANGE_OPTIONS.map(option => (
                <option key={option.value} value={option.value} style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                  {option.label}
                </option>
              ))}
            </select>
            <button className="px-4 py-2 bg-gray-100 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/20 text-gray-700 dark:text-white/80 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/20 rounded-lg transition-all duration-300 flex items-center gap-2">
              <RefreshCw size={16} />
            Actualizar
          </button>
          <button className="btn-secondary flex items-center gap-2">
            <Download size={16} />
            Exportar
          </button>
        </div>
      </div>
      
      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
        <TarjetaMetrica
          title="Total Estudiantes"
          value={formatNumber(analyticsData.overview.totalStudents)}
          change={12.5}
          icon={Users}
          color="purple"
        />
        <TarjetaMetrica
          title="Estudiantes Activos"
          value={formatNumber(analyticsData.overview.activeStudents)}
          change={8.3}
          icon={Activity}
          color="green"
        />
        <TarjetaMetrica
          title="Tasa de Finalización"
          value={`${analyticsData.overview.completionRate}%`}
          change={5.2}
          icon={Award}
          color="blue"
        />
      </div>
      
      {/* Gráficos principales */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Inscripciones */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-lg border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
            <TrendingUp size={20} />
            Inscripciones por Período
          </h3>
          <div className="bg-gray-50/80 dark:bg-white/5 rounded-lg p-4 border border-gray-200/60 dark:border-white/10">
            <SimpleChart 
              data={chartData} 
              type="line" 
              height={250}
              showLegend={false}
              showToolbar={false}
            />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div className="text-center">
              <p className="text-gray-600 dark:text-white/70">Esta semana</p>
              <p className="text-xl font-semibold text-purple-600 dark:text-purple-400">+{totalEnrollments}</p>
            </div>
            <div className="text-center">
              <p className="text-gray-600 dark:text-white/70">Promedio diario</p>
              <p className="text-xl font-semibold text-gray-900 dark:text-white drop-shadow-sm">
                {averageDailyEnrollments}
              </p>
            </div>
          </div>
        </div>
        
        {/* Lecciones Más Vistas */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-lg border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
            <Eye size={20} />
            Lecciones Más Vistas
          </h3>
          <div className="space-y-4">
            {analyticsData.engagement.mostWatchedLessons.map((lesson, index) => (
              <div key={index} className="p-4 bg-gray-50/80 dark:bg-white/5 rounded-lg border border-gray-200/60 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">{lesson.title}</h4>
                    <div className="flex items-center gap-4 text-xs text-gray-600 dark:text-white/60">
                      <span className="flex items-center gap-1">
                        <Eye size={12} />
                        {formatNumber(lesson.views)} vistas
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock size={12} />
                        {lesson.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <CheckCircle size={12} />
                        {formatNumber(lesson.studentsCompleted)} completaron
                      </span>
                    </div>
                  </div>
                  {lesson.rating && (
                    <div className="flex items-center gap-1 bg-yellow-500/20 px-2 py-1 rounded-full border border-yellow-400/30">
                      <Star size={12} className="text-yellow-600 dark:text-yellow-400 fill-yellow-600 dark:fill-yellow-400" />
                      <span className="text-xs font-semibold text-yellow-600 dark:text-yellow-400">{lesson.rating}</span>
                    </div>
                  )}
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-600 dark:text-white/70">Tasa de Completación</span>
                    <span className="text-xs font-semibold text-green-600 dark:text-green-400">{lesson.completion}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${lesson.completion}%` }}
                    />
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 mt-3 pt-3 border-t border-gray-200 dark:border-white/10">
                    <div>
                      <p className="text-xs text-gray-600 dark:text-white/60 mb-1">Tiempo Promedio</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{lesson.avgWatchTime}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600 dark:text-white/60 mb-1">Tasa de Retención</p>
                      <p className="text-sm font-semibold text-purple-600 dark:text-purple-400">{lesson.retentionRate}%</p>
                    </div>
                  </div>
                  
                  <div className="text-xs text-gray-500 dark:text-white/50 mt-2">
                    Última visualización: {formatDateWithShortMonth(lesson.lastViewed)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Engagement y Progreso */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Puntos de Abandono */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
            <AlertCircle size={20} className="text-red-600 dark:text-red-400" />
            Puntos de Abandono
          </h3>
          <div className="space-y-3">
            {analyticsData.engagement.dropOffPoints.map((point, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-red-500/10 rounded-lg border border-red-500/20 hover:bg-red-500/15 transition-all duration-200">
                <span className="text-sm font-medium text-gray-900 dark:text-white">{point.lesson}</span>
                <span className="text-sm font-bold text-red-600 dark:text-red-400 px-3 py-1 bg-red-500/20 rounded-lg border border-red-500/30">
                  {point.dropOffRate}%
                </span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Métricas de Engagement */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
            <Activity size={20} className="text-green-600 dark:text-green-400" />
            Métricas de Engagement
          </h3>
          <div className="space-y-4">
            <div className="p-4 bg-gray-50/80 dark:bg-white/5 rounded-lg border border-gray-200/60 dark:border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-white/80">Tiempo Promedio por Sesión</span>
                <span className="text-lg font-bold text-gray-900 dark:text-white">{analyticsData.engagement.averageTimeSpent}</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-white/50">Tiempo que los estudiantes pasan en el curso</p>
            </div>
            
            <div className="p-4 bg-gray-50/80 dark:bg-white/5 rounded-lg border border-gray-200/60 dark:border-white/10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-600 dark:text-white/80">Tasa de Finalización</span>
                <span className="text-lg font-bold text-green-600 dark:text-green-400">{analyticsData.engagement.completionRate}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-white/10 rounded-full h-2 mt-2">
                <div
                  className="bg-gradient-to-r from-green-500 to-emerald-500 h-2 rounded-full"
                  style={{ width: `${analyticsData.engagement.completionRate}%` }}
                />
              </div>
            </div>
            
            <div className="p-4 bg-gray-50/80 dark:bg-white/5 rounded-lg border border-gray-200/60 dark:border-white/10">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600 dark:text-white/80">Lecciones Totales</span>
                <span className="text-lg font-bold text-purple-600 dark:text-purple-400">{analyticsData.engagement.mostWatchedLessons.length}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Demografía de Estudiantes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        {/* Grupos de Edad */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
            <Users size={20} className="text-purple-600 dark:text-purple-400" />
            Grupos de Edad
          </h3>
          <div className="space-y-3">
            {analyticsData.students.demographics.ageGroups.map((group, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50/80 dark:bg-white/5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200">
                <span className="text-sm text-gray-600 dark:text-white/80 font-medium">{group.range} años</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-gray-200 dark:bg-white/10 rounded-full h-2.5">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2.5 rounded-full transition-all duration-500"
                      style={{ width: `${group.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-900 dark:text-white w-12 text-right">
                    {group.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        {/* Países */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
            <Target size={20} className="text-green-600 dark:text-green-400" />
            Distribución por País
          </h3>
          <div className="space-y-3">
            {analyticsData.students.demographics.countries.map((country, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50/80 dark:bg-white/5 rounded-lg hover:bg-gray-100 dark:hover:bg-white/10 transition-all duration-200">
                <span className="text-sm text-gray-600 dark:text-white/80 font-medium">{country.country}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 bg-gray-200 dark:bg-white/10 rounded-full h-2.5">
                    <div
                      className="bg-gradient-to-r from-green-500 to-emerald-500 h-2.5 rounded-full transition-all duration-500"
                      style={{ width: `${country.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-gray-900 dark:text-white w-12 text-right">
                    {country.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Progreso de Estudiantes */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg mt-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
          <BookOpen size={20} className="text-purple-600 dark:text-purple-400" />
          Progreso de Estudiantes
        </h3>
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-white/20">
                <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white/80">Estudiante</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white/80">Progreso</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white/80">Último Acceso</th>
                <th className="text-left py-3 px-4 font-semibold text-gray-900 dark:text-white/80">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {analyticsData.students.progress.map((student, index) => (
                <tr key={index} className="border-b border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5 transition-all duration-200">
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-sm font-bold text-white">
                          {student.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{student.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-24 bg-gray-200 dark:bg-white/10 rounded-full h-2.5">
                        <div
                          className="bg-gradient-to-r from-purple-500 to-pink-500 h-2.5 rounded-full transition-all duration-500"
                          style={{ width: `${student.progress}%` }}
                        />
                      </div>
                      <span className="text-sm font-bold text-gray-900 dark:text-white min-w-[3rem]">{student.progress}%</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-sm text-gray-600 dark:text-white/70">
                      {formatShortDate(student.lastAccess)}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-2">
                      <button className="p-2 text-gray-600 dark:text-white/60 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-500/20 rounded-lg transition-all duration-200">
                        <EyeIcon size={16} />
                      </button>
                      <button className="p-2 text-gray-600 dark:text-white/60 hover:text-green-600 dark:hover:text-green-400 hover:bg-green-500/20 rounded-lg transition-all duration-200">
                        <Play size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
    </div>
  )
}

export default AnaliticasCurso
