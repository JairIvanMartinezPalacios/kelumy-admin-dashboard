// ========================================
// COMPONENTE COMPARTIDO - Tabs Navegación
// ========================================

import React from 'react'

const TabsNavegacion = ({ tabs, activeTab, setActiveTab, className = '' }) => {
  return (
    <div className={`mb-6 ${className}`}>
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
                {Icon && <Icon size={18} />}
                {tab.label}
                {tab.count !== undefined && (
                  <span className="ml-1 bg-white/20 text-white py-0.5 px-2 rounded-full text-xs">
                    {tab.count}
                  </span>
                )}
              </button>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default TabsNavegacion

