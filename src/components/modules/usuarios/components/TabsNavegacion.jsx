// ========================================
// COMPONENTE TABS NAVEGACIÓN - Pestañas de roles
// ========================================

import React from 'react'
import { BookOpen, GraduationCap, Crown } from 'lucide-react'

const TabsNavegacion = ({ activeTab, setActiveTab, conteos }) => {
  const tabs = [
    { id: 'students', label: 'Estudiantes', icon: BookOpen, count: conteos.students },
    { id: 'instructors', label: 'Instructores', icon: GraduationCap, count: conteos.instructors },
    { id: 'admins', label: 'Administradores', icon: Crown, count: conteos.admins }
  ]

  return (
    <div className="mb-6">
      <div className="border-b border-white/20">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm flex items-center gap-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-purple-500 text-white'
                    : 'border-transparent text-white/70 hover:text-white hover:border-white/30'
                }`}
              >
                <Icon size={18} />
                {tab.label}
                <span className="ml-1 bg-white/20 text-white py-0.5 px-2 rounded-full text-xs">
                  {tab.count}
                </span>
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default TabsNavegacion

