// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

// Importa React y el hook useState para manejo de estado del componente
import React, { useState } from 'react'
import FondoGradiente from '../../../common/FondoGradiente'
import EncabezadoModulo from '../../../common/EncabezadoModulo'
import TabsNavegacion from '../../../common/TabsNavegacion'

// Importa iconos de la librería Lucide React para la interfaz de usuario
import { 
  Calendar,     // Icono de calendario para eventos y programación
  Plus,         // Icono de agregar para crear eventos
  Search,       // Icono de búsqueda para filtrar eventos
  Filter,       // Icono de filtros para ordenar eventos
  Eye,          // Icono de vista para ver detalles
  Edit,         // Icono de editar para modificar eventos
  Trash2,       // Icono de eliminar para borrar eventos
  Clock,        // Icono de reloj para horarios
  Users,        // Icono de usuarios para participantes
  Video         // Icono de video para clases en vivo
} from 'lucide-react'

// ========================================
// COMPONENTE PRINCIPAL - CalendarManagement
// ========================================

// Define el componente funcional CalendarManagement que gestiona calendario y eventos
// Incluye funcionalidades para eventos, clases en vivo y gestión de horarios
const CalendarManagement = () => {
  
  // ========================================
  // ESTADO DEL COMPONENTE - Hooks de React
  // ========================================
  
  // Estado para controlar qué pestaña está activa en la interfaz
  // 'events': eventos, 'classes': clases, 'schedule': horarios
  const [activeTab, setActiveTab] = useState('events')
  
  // ========================================
  // DATOS ESTÁTICOS - Configuración de pestañas
  // ========================================
  
  // Array que define las pestañas disponibles en la interfaz
  // Cada objeto contiene: id (identificador), label (etiqueta visible), icon (componente de icono)
  const tabs = [
    { id: 'events', label: 'Eventos', icon: Calendar },      // Pestaña de gestión de eventos
    { id: 'classes', label: 'Clases', icon: Video },         // Pestaña de clases en vivo
    { id: 'schedule', label: 'Horarios', icon: Clock }       // Pestaña de gestión de horarios
  ]
  
  return (
    <FondoGradiente>
      <EncabezadoModulo 
        titulo="Calendario y Eventos Online"
        descripcion="Gestiona eventos y clases en vivo"
      />
      
      <TabsNavegacion 
        tabs={tabs}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />
      
      <div className="min-h-96">
        {activeTab === 'events' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-white">Eventos Programados</h3>
              <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all">
                <Plus size={16} />
                Nuevo Evento
              </button>
            </div>
            
            <div className="grid gap-4">
              <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
                <h4 className="text-lg font-semibold text-white mb-2">Webinar: Introducción a React</h4>
                <p className="text-white/70 mb-4">Un webinar gratuito para aprender los conceptos básicos de React</p>
                <div className="flex items-center gap-4 text-sm text-white/60">
                  <span>Fecha: 2024-01-25</span>
                  <span>Hora: 18:00 - 19:30</span>
                  <span>Instructor: Ana Martínez</span>
                  <span>Participantes: 45</span>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {activeTab === 'classes' && (
          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Clases en Vivo</h3>
            <p className="text-white/70">Aquí se implementará la gestión de clases en vivo.</p>
          </div>
        )}
        
        {activeTab === 'schedule' && (
          <div className="bg-white/10 backdrop-blur-xl rounded-xl border border-white/20 p-6">
            <h3 className="text-lg font-semibold text-white mb-4">Horarios</h3>
            <p className="text-white/70">Aquí se implementará la gestión de horarios.</p>
          </div>
        )}
      </div>
    </FondoGradiente>
  )
}

export default CalendarManagement
