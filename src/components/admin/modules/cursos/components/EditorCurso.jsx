// ========================================
// IMPORTS - Importaciones de dependencias
// ========================================

// Importa React y los hooks useState y useEffect para manejo de estado del componente
import React, { useState, useEffect, useMemo } from 'react'

// Importa iconos de la librería Lucide React para la interfaz de usuario
import {
  Save,         // Icono de guardar para acciones de guardado
  Eye,          // Icono de ojo para vista previa
  Upload,       // Icono de subida para carga de archivos
  X,            // Icono de X para cerrar o eliminar
  Image,        // Icono de imagen para elementos visuales
  DollarSign,   // Icono de dólar para precios y monetización
  Tag,          // Icono de etiqueta para categorización
  Calendar,     // Icono de calendario para fechas
  Clock,        // Icono de reloj para duración
  Star,         // Icono de estrella para calificaciones
  CheckCircle,  // Icono de check para completado
  AlertCircle,  // Icono de alerta para errores
  BookOpen,     // Icono de libro para cursos
  Users,        // Icono de usuarios para estudiantes
  Target,       // Icono de objetivo para metas
  Zap,          // Icono de rayo para destacados
  Play,         // Icono de play para videos
  Plus,         // Icono de más para agregar elementos
  Trash2,       // Icono de basura para eliminar
  Edit3,        // Icono de editar para modificar
  Move,         // Icono de mover para reorganizar
  Copy,         // Icono de copiar para duplicar
  EyeOff,       // Icono de ojo cerrado para ocultar
  Lock,         // Icono de candado para privacidad
  Globe,        // Icono de globo para público/privado
  Award,        // Icono de premio para certificados
  FileText      // Icono de documento para contenido
} from 'lucide-react'

// ========================================
// COMPONENTE - EditorCurso
// ========================================

// Define el componente funcional EditorCurso que permite crear y editar cursos
// Recibe props: course (curso existente para editar), onSave (función de guardado), onCancel (función de cancelación)
const EditorCurso = ({ course = null, onSave, onCancel }) => {
  
  // ========================================
  // ESTADO DEL COMPONENTE - Hooks de React
  // ========================================
  
  // Estado principal que contiene todos los datos del formulario del curso
  // Se inicializa con los valores del curso existente o valores por defecto
  const [formData, setFormData] = useState({
    title: course?.title || '',                    // Título del curso
    subtitle: course?.subtitle || '',              // Subtítulo del curso
    description: course?.description || '',        // Descripción detallada
    category: course?.category || '',              // Categoría principal
    subcategory: course?.subcategory || '',        // Subcategoría específica
    level: course?.level || 'beginner',            // Nivel de dificultad
    language: course?.language || 'es',            // Idioma del curso
    price: course?.price || 0,                     // Precio actual
    originalPrice: course?.originalPrice || 0,     // Precio original
    status: course?.status || 'draft',             // Estado del curso
    featured: course?.featured || false,           // Si está destacado
    duration: course?.duration || '',              // Duración estimada
    instructor: course?.instructor || '',          // Nombre del instructor
    requirements: course?.requirements || '',      // Requisitos previos
    objectives: course?.objectives || '',          // Objetivos del curso
    coverImage: course?.coverImage || null,        // Imagen de portada
    trailerVideo: course?.trailerVideo || null,    // Video trailer
    tags: course?.tags || [],                      // Etiquetas del curso
    isPublic: course?.isPublic || false,           // Si es público
    allowComments: course?.allowComments || true,  // Si permite comentarios
    certificate: course?.certificate || true       // Si otorga certificado
  })
  
  // Estado para almacenar errores de validación del formulario
  const [errors, setErrors] = useState({})
  
  // Estado para la vista previa de la imagen de portada
  const [imagePreview, setImagePreview] = useState(course?.coverImage || null)
  
  // Estado para controlar el paso actual del formulario multi-paso
  const [activeStep, setActiveStep] = useState(1)
  
  // Estado para el input temporal de nueva etiqueta
  const [newTag, setNewTag] = useState('')
  
  // ========================================
  // CONSTANTES - Subcategorías por categoría
  // ========================================
  
  // Definición de subcategorías para cada categoría principal (5 subcategorías por categoría)
  const subcategoriasPorCategoria = {
    ciencia: [
      { value: 'fisica', label: 'Física' },
      { value: 'quimica', label: 'Química' },
      { value: 'biologia', label: 'Biología' },
      { value: 'matematicas', label: 'Matemáticas' },
      { value: 'ciencias-ambientales', label: 'Ciencias Ambientales' }
    ],
    tecnologia: [
      { value: 'desarrollo-web', label: 'Desarrollo Web' },
      { value: 'desarrollo-movil', label: 'Desarrollo Móvil' },
      { value: 'desarrollo-juegos', label: 'Desarrollo de Juegos' },
      { value: 'inteligencia-artificial', label: 'Inteligencia Artificial' },
      { value: 'robotica', label: 'Robótica' }
    ],
    educacion: [
      { value: 'pedagogia', label: 'Pedagogía' },
      { value: 'metodologias-ensenanza', label: 'Metodologías de Enseñanza' },
      { value: 'tecnologia-educativa', label: 'Tecnología Educativa' },
      { value: 'diseno-curricular', label: 'Diseño Curricular' },
      { value: 'evaluacion-educativa', label: 'Evaluación Educativa' }
    ],
    idiomas: [
      { value: 'ingles', label: 'Inglés' },
      { value: 'espanol', label: 'Español' }
    ]
  }
  
  // Obtener las subcategorías disponibles según la categoría seleccionada
  const subcategoriasDisponibles = useMemo(() => {
    return formData.category ? (subcategoriasPorCategoria[formData.category] || []) : []
  }, [formData.category])
  
  // ========================================
  // EFECTOS
  // ========================================
  
  // Limpiar subcategoría cuando cambia la categoría
  useEffect(() => {
    if (!formData.category) {
      // Si no hay categoría seleccionada, limpiar subcategoría
      setFormData(prev => {
        if (prev.subcategory) {
          return {
            ...prev,
            subcategory: ''
          }
        }
        return prev
      })
    } else {
      // Si la subcategoría actual no pertenece a la nueva categoría, limpiarla
      const subcategoriasValidas = subcategoriasPorCategoria[formData.category] || []
      const subcategoriaValida = subcategoriasValidas.some(sub => sub.value === formData.subcategory)
      
      if (!subcategoriaValida && formData.subcategory) {
        setFormData(prev => ({
          ...prev,
          subcategory: ''
        }))
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formData.category])
  
  // ========================================
  // FUNCIONES AUXILIARES - Lógica de negocio
  // ========================================
  
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }
  
  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => {
        setImagePreview(e.target.result)
        setFormData(prev => ({
          ...prev,
          coverImage: e.target.result
        }))
      }
      reader.readAsDataURL(file)
    }
  }
  
  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()]
      }))
      setNewTag('')
    }
  }
  
  const removeTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }
  
  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.title.trim()) newErrors.title = 'El título es requerido'
    if (!formData.subtitle.trim()) newErrors.subtitle = 'El subtítulo es requerido'
    if (!formData.description.trim()) newErrors.description = 'La descripción es requerida'
    if (!formData.instructor.trim()) newErrors.instructor = 'El instructor es requerido'
    if (formData.price < 0) newErrors.price = 'El precio no puede ser negativo'
    if (formData.originalPrice < 0) newErrors.originalPrice = 'El precio original no puede ser negativo'
    if (formData.originalPrice < formData.price) newErrors.originalPrice = 'El precio original debe ser mayor al precio de venta'
    
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }
  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      onSave(formData)
    }
  }
  
  // ========================================
  // COMPONENTES INTERNOS - Subcomponentes
  // ========================================
  
  // Componente para el paso de información básica
  const BasicInfoStep = () => (
    <div className="space-y-6">
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
          <BookOpen size={20} />
          Información Básica del Curso
        </h3>
        
        <div className="space-y-6">
          {/* Título y subtítulo */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Título del Curso *
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 ${
                  errors.title ? 'border-red-500' : 'border-gray-200/60 dark:border-white/30'
                }`}
                placeholder="Ej: React desde Cero hasta Experto"
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.title}</p>
              )}
            </div>
            
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Subtítulo *
              </label>
              <input
                type="text"
                name="subtitle"
                value={formData.subtitle}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 ${
                  errors.subtitle ? 'border-red-500' : 'border-gray-200/60 dark:border-white/30'
                }`}
                placeholder="Una descripción corta y atractiva del curso"
              />
              {errors.subtitle && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.subtitle}</p>
              )}
            </div>
          </div>
          
          {/* Descripción */}
          <div>
            <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
              Descripción Completa *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows={6}
              className={`w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 ${
                errors.description ? 'border-red-500' : 'border-gray-200/60 dark:border-white/30'
              }`}
              placeholder="Describe detalladamente qué aprenderán los estudiantes en este curso..."
            />
            {errors.description && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.description}</p>
            )}
          </div>
          
          {/* Categoría y subcategoría */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Categoría Principal
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/30 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
                style={{ color: 'inherit' }}
              >
                <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Seleccionar categoría</option>
                <option value="ciencia" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Ciencia</option>
                <option value="tecnologia" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Tecnología</option>
                <option value="educacion" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Educación</option>
                <option value="idiomas" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Idiomas</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Subcategoría
              </label>
              <select
                name="subcategory"
                value={formData.subcategory}
                onChange={handleInputChange}
                disabled={!formData.category}
                className={`w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/30 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white ${
                  !formData.category ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                style={{ color: 'inherit' }}
              >
                <option value="" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>
                  {formData.category ? 'Seleccionar subcategoría' : 'Selecciona primero una categoría'}
                </option>
                {subcategoriasDisponibles.map((subcategoria) => (
                  <option 
                    key={subcategoria.value} 
                    value={subcategoria.value}
                    style={{ backgroundColor: '#1f2937', color: '#ffffff' }}
                  >
                    {subcategoria.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
          
          {/* Nivel e instructor */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Nivel del Curso
              </label>
              <select
                name="level"
                value={formData.level}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/30 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
                style={{ color: 'inherit' }}
              >
                <option value="beginner" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Principiante</option>
                <option value="intermediate" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Intermedio</option>
                <option value="advanced" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Avanzado</option>
                <option value="professional" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Profesional</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Instructor *
              </label>
              <input
                type="text"
                name="instructor"
                value={formData.instructor}
                onChange={handleInputChange}
                className={`w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 ${
                  errors.instructor ? 'border-red-500' : 'border-gray-200/60 dark:border-white/30'
                }`}
                placeholder="Nombre del instructor"
              />
              {errors.instructor && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.instructor}</p>
              )}
            </div>
          </div>
          
          {/* Duración e idioma */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Duración Estimada (horas)
              </label>
              <input
                type="number"
                name="duration"
                value={formData.duration}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/30 rounded-xl text-gray-900 dark:text-white focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50"
                placeholder="Ej: 45"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Idioma del Curso
              </label>
              <select
                name="language"
                value={formData.language}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/30 rounded-xl text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 [&>option]:bg-gray-50 [&>option]:text-gray-900 dark:[&>option]:bg-gray-800 dark:[&>option]:text-white"
                style={{ color: 'inherit' }}
              >
                <option value="es" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Español</option>
                <option value="en" style={{ backgroundColor: '#1f2937', color: '#ffffff' }}>Inglés</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
  
  // Componente para el paso de multimedia
  const MediaStep = () => (
    <div className="space-y-6">
      {/* Imagen de portada */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
          <Image size={20} />
          Imagen de Portada
        </h3>
        
        <div className="flex items-center gap-6">
          <div className="w-48 h-32 bg-gray-50 dark:bg-white/5 backdrop-blur-sm rounded-xl border-2 border-dashed border-gray-300 dark:border-white/30 flex items-center justify-center overflow-hidden">
            {imagePreview ? (
              <img
                src={imagePreview}
                alt="Vista previa"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center">
                <Image className="text-gray-400 mx-auto mb-2" size={32} />
                <p className="text-sm text-gray-500">Sin imagen</p>
              </div>
            )}
          </div>
          
          <div>
            <input
              type="file"
              id="coverImage"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
            <label
              htmlFor="coverImage"
              className="px-4 py-2 bg-gray-100 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/20 text-gray-700 dark:text-white/80 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/20 rounded-lg transition-all duration-300 flex items-center gap-2 cursor-pointer"
            >
              <Upload size={16} />
              Subir Imagen
            </label>
            <p className="text-xs text-gray-600 dark:text-white/60 mt-2">
              Recomendado: 1280x720px, JPG o PNG<br />
              Máximo 2MB
            </p>
          </div>
        </div>
      </div>
      
      {/* Video de presentación */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2 drop-shadow-sm">
          <Play size={20} />
          Video de Presentación
        </h3>
        
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 dark:border-white/30 rounded-xl p-8 text-center bg-gray-50 dark:bg-white/5 backdrop-blur-sm">
            <Play size={48} className="text-gray-500 dark:text-white/60 mx-auto mb-4" />
            <p className="text-gray-700 dark:text-white/80 mb-4">Sube un video de presentación del curso</p>
            <button className="px-4 py-2 bg-gray-100 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/20 text-gray-700 dark:text-white/80 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/20 rounded-lg transition-all duration-300 flex items-center gap-2 mx-auto">
              <Upload size={16} />
              Subir Video
            </button>
            <p className="text-xs text-gray-600 dark:text-white/60 mt-2">
              Máximo 2 minutos, MP4 o MOV
            </p>
          </div>
        </div>
      </div>
    </div>
  )
  
  // Componente para el paso de precios
  const PricingStep = () => {
    const discountPercentage = formData.originalPrice > formData.price 
      ? Math.round(((formData.originalPrice - formData.price) / formData.originalPrice) * 100)
      : 0
    
    return (
      <div className="space-y-6">
        {/* Configuración de Precios */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2 drop-shadow-sm">
            <DollarSign size={20} className="text-purple-600 dark:text-purple-400" />
            Configuración de Precios
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Precio de Venta ($) *
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-white/60">$</span>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className={`w-full pl-8 pr-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 ${
                    errors.price ? 'border-red-500' : 'border-gray-200/60 dark:border-white/30'
                  }`}
                  placeholder="0.00"
                />
              </div>
              {errors.price && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.price}</p>
              )}
              <p className="mt-2 text-xs text-gray-500 dark:text-white/50">Precio que pagarán los estudiantes</p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-900 dark:text-white/90 mb-2">
                Precio Original ($)
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 dark:text-white/60">$</span>
                <input
                  type="number"
                  name="originalPrice"
                  value={formData.originalPrice}
                  onChange={handleInputChange}
                  min="0"
                  step="0.01"
                  className={`w-full pl-8 pr-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 ${
                    errors.originalPrice ? 'border-red-500' : 'border-gray-200/60 dark:border-white/30'
                  }`}
                  placeholder="0.00"
                />
              </div>
              {errors.originalPrice && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.originalPrice}</p>
              )}
              <p className="mt-2 text-xs text-gray-500 dark:text-white/50">Precio original antes del descuento</p>
            </div>
          </div>
          
          {/* Calculadora de descuento */}
          {discountPercentage > 0 && (
            <div className="mt-6 p-4 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-green-500/30 flex items-center justify-center">
                    <Tag size={20} className="text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">Descuento Aplicado</p>
                    <p className="text-xs text-gray-600 dark:text-white/70">Ahorro para los estudiantes</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">{discountPercentage}%</p>
                  <p className="text-xs text-gray-600 dark:text-white/60">
                    ${(formData.originalPrice - formData.price).toFixed(2)} de ahorro
                  </p>
                </div>
              </div>
            </div>
          )}
          
          {/* Vista previa del precio */}
          <div className="mt-6 p-4 bg-gray-50 dark:bg-white/5 border border-gray-200/60 dark:border-white/10 rounded-xl">
            <p className="text-xs text-gray-600 dark:text-white/60 mb-2">Vista previa del precio:</p>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">${formData.price || '0.00'}</span>
              {formData.originalPrice > formData.price && (
                <>
                  <span className="text-lg text-gray-500 dark:text-white/40 line-through">${formData.originalPrice}</span>
                  <span className="px-2 py-1 bg-red-500/20 text-red-600 dark:text-red-400 text-xs rounded-full border border-red-500/30">
                    -{discountPercentage}%
                  </span>
                </>
              )}
            </div>
          </div>
        </div>
        
        {/* Configuraciones adicionales */}
        <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center gap-2 drop-shadow-sm">
            <Settings size={20} className="text-purple-600 dark:text-purple-400" />
            Configuraciones Adicionales
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200/60 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                  <Star size={20} className="text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Curso Destacado</h4>
                  <p className="text-sm text-gray-600 dark:text-white/70">Aparecerá en la sección de cursos destacados</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="featured"
                  checked={formData.featured}
                  onChange={handleInputChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 dark:bg-white/20 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200/60 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Globe size={20} className="text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Curso Público</h4>
                  <p className="text-sm text-gray-600 dark:text-white/70">Visible para todos los usuarios</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="isPublic"
                  checked={formData.isPublic}
                  onChange={handleInputChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 dark:bg-white/20 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200/60 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <Users size={20} className="text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Permitir Comentarios</h4>
                  <p className="text-sm text-gray-600 dark:text-white/70">Los estudiantes pueden comentar en el curso</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="allowComments"
                  checked={formData.allowComments}
                  onChange={handleInputChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 dark:bg-white/20 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200/60 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-yellow-500/20 flex items-center justify-center">
                  <Award size={20} className="text-yellow-600 dark:text-yellow-400" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white">Certificado de Finalización</h4>
                  <p className="text-sm text-gray-600 dark:text-white/70">Emitir certificado al completar el curso</p>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  name="certificate"
                  checked={formData.certificate}
                  onChange={handleInputChange}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 dark:bg-white/20 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-purple-500/50 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-500"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    )
  }
  
  // Componente para el paso de contenido
  const ContentStep = () => (
    <div className="space-y-6">
      {/* Requisitos previos */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
            <Target size={20} className="text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white drop-shadow-sm">
              Requisitos Previos
            </h3>
            <p className="text-xs text-gray-600 dark:text-white/60">Conocimientos necesarios antes de tomar el curso</p>
          </div>
        </div>
        
        <textarea
          name="requirements"
          value={formData.requirements}
          onChange={handleInputChange}
          rows={6}
          className="w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/30 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 resize-none"
          placeholder="Ejemplo:&#10;- Conocimientos básicos de programación&#10;- Familiaridad con HTML y CSS&#10;- Experiencia previa con JavaScript&#10;&#10;Describe qué conocimientos previos necesita el estudiante para tomar este curso..."
        />
        <p className="mt-2 text-xs text-gray-500 dark:text-white/50">Usa viñetas o lista los requisitos de forma clara</p>
      </div>
      
      {/* Objetivos del curso */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
            <Zap size={20} className="text-purple-600 dark:text-purple-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white drop-shadow-sm">
              Objetivos de Aprendizaje
            </h3>
            <p className="text-xs text-gray-600 dark:text-white/60">Qué aprenderá el estudiante al completar el curso</p>
          </div>
        </div>
        
        <textarea
          name="objectives"
          value={formData.objectives}
          onChange={handleInputChange}
          rows={6}
          className="w-full px-4 py-3 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/30 rounded-xl text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50 resize-none"
          placeholder="Ejemplo:&#10;- Dominar los conceptos fundamentales de React&#10;- Crear aplicaciones web interactivas&#10;- Implementar hooks y context API&#10;- Desplegar aplicaciones en producción&#10;&#10;Describe los objetivos de aprendizaje que alcanzarán los estudiantes..."
        />
        <p className="mt-2 text-xs text-gray-500 dark:text-white/50">Lista los objetivos principales del curso</p>
      </div>
      
      {/* Tags */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center">
            <Tag size={20} className="text-pink-600 dark:text-pink-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white drop-shadow-sm">
              Etiquetas del Curso
            </h3>
            <p className="text-xs text-gray-600 dark:text-white/60">Palabras clave para mejorar la búsqueda</p>
          </div>
        </div>
        
        <div className="space-y-4">
          <div className="flex gap-2">
            <input
              type="text"
              value={newTag}
              onChange={(e) => setNewTag(e.target.value)}
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  if (newTag.trim()) {
                    addTag()
                  }
                }
              }}
              className="flex-1 px-4 py-2 bg-gray-50 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/30 rounded-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-white/60 focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 dark:focus:border-purple-500/50"
              placeholder="Escribe una etiqueta y presiona Enter..."
            />
            <button
              type="button"
              onClick={() => {
                if (newTag.trim()) {
                  addTag()
                }
              }}
              className="px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-lg transition-all duration-300 flex items-center gap-2"
            >
              <Plus size={16} />
              Agregar
            </button>
          </div>
          
          {formData.tags.length > 0 ? (
            <div className="flex flex-wrap gap-2 p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200/60 dark:border-white/10 min-h-[60px]">
              {formData.tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 text-gray-900 dark:text-white rounded-full text-sm font-medium hover:from-purple-500/30 hover:to-pink-500/30 transition-all group"
                >
                  <span>{tag}</span>
                  <button
                    type="button"
                    onClick={() => removeTag(tag)}
                    className="text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white transition-colors"
                    title="Eliminar etiqueta"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200/60 dark:border-white/10 border-dashed">
              <Tag size={32} className="text-gray-400 dark:text-white/20 mx-auto mb-2" />
              <p className="text-gray-500 dark:text-white/50 text-sm">No hay etiquetas agregadas</p>
              <p className="text-gray-400 dark:text-white/40 text-xs mt-1">Agrega etiquetas para mejorar la búsqueda del curso</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Información adicional */}
      <div className="bg-white/80 dark:bg-white/10 backdrop-blur-xl rounded-xl border border-gray-200/60 dark:border-white/20 p-6 shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
            <FileText size={20} className="text-green-600 dark:text-green-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white drop-shadow-sm">
              Información Adicional
            </h3>
            <p className="text-xs text-gray-600 dark:text-white/60">Detalles adicionales sobre el curso</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200/60 dark:border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Clock size={16} className="text-gray-600 dark:text-white/60" />
              <span className="text-sm text-gray-600 dark:text-white/70">Duración Total</span>
            </div>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {formData.duration || '0'} horas
            </p>
          </div>
          
          <div className="p-4 bg-gray-50 dark:bg-white/5 rounded-xl border border-gray-200/60 dark:border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Users size={16} className="text-gray-600 dark:text-white/60" />
              <span className="text-sm text-gray-600 dark:text-white/70">Nivel</span>
            </div>
            <p className="text-lg font-semibold text-gray-900 dark:text-white capitalize">
              {formData.level === 'beginner' ? 'Principiante' : 
               formData.level === 'intermediate' ? 'Intermedio' :
               formData.level === 'advanced' ? 'Avanzado' : 'Profesional'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
  
  // ========================================
  // RENDERIZADO - Estructura JSX del componente
  // ========================================
  
  const steps = [
    { id: 1, title: 'Información Básica', component: BasicInfoStep },
    { id: 2, title: 'Multimedia', component: MediaStep },
    { id: 3, title: 'Precios', component: PricingStep },
    { id: 4, title: 'Contenido', component: ContentStep }
  ]
  
  return (
    <div className="max-w-6xl mx-auto min-h-screen relative overflow-hidden">
      
      {/* Partículas flotantes */}
      <div className="fixed top-20 left-20 w-4 h-4 bg-purple-400/40 rounded-full kelumy-float pointer-events-none"></div>
      <div className="fixed top-40 right-32 w-6 h-6 bg-pink-400/50 rounded-full kelumy-pulse delay-1000 pointer-events-none"></div>
      <div className="fixed bottom-32 left-40 w-3 h-3 bg-purple-300/60 rounded-full kelumy-float delay-2000 pointer-events-none"></div>
      <div className="fixed bottom-20 right-20 w-5 h-5 bg-pink-300/45 rounded-full kelumy-pulse delay-500 pointer-events-none"></div>
      <div className="fixed top-60 left-1/3 w-2 h-2 bg-purple-500/50 rounded-full kelumy-float delay-700 pointer-events-none"></div>
      <div className="fixed bottom-40 right-1/3 w-4 h-4 bg-pink-500/40 rounded-full kelumy-pulse delay-300 pointer-events-none"></div>
      <div className="fixed top-1/2 left-10 w-3 h-3 bg-purple-400/55 rounded-full kelumy-float delay-1200 pointer-events-none"></div>
      <div className="fixed bottom-1/3 right-10 w-4 h-4 bg-pink-400/45 rounded-full kelumy-pulse delay-800 pointer-events-none"></div>
      
      <div className="relative z-10 p-6">
      {/* Encabezado */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2 drop-shadow-lg">
              {course ? 'Editar Curso' : 'Crear Nuevo Curso'}
            </h1>
              <p className="text-gray-700 dark:text-white/80 drop-shadow-md">
              {course ? 'Modifica la información de tu curso' : 'Completa la información para crear tu curso'}
            </p>
          </div>
          <button
            onClick={onCancel}
              className="text-gray-600 dark:text-white/60 hover:text-gray-900 dark:hover:text-white transition-colors duration-200"
          >
            <X size={24} />
          </button>
        </div>
      </div>
      
      {/* Barra de progreso */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                activeStep >= step.id
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg'
                    : 'bg-gray-200 dark:bg-white/20 text-gray-600 dark:text-white/60 border border-gray-300 dark:border-white/30'
              }`}>
                {step.id}
              </div>
              <span className={`ml-2 text-sm font-medium ${
                  activeStep >= step.id ? 'text-gray-900 dark:text-white drop-shadow-sm' : 'text-gray-600 dark:text-white/60'
              }`}>
                {step.title}
              </span>
              {index < steps.length - 1 && (
                <div className={`w-16 h-0.5 mx-4 ${
                    activeStep > step.id ? 'bg-gradient-to-r from-purple-600 to-pink-600' : 'bg-gray-200 dark:bg-white/20'
                }`} />
              )}
            </div>
          ))}
        </div>
      </div>
      
      {/* Formulario */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {steps[activeStep - 1].component()}
        
        {/* Navegación */}
        <div className="flex justify-between pt-6">
          <button
            type="button"
            onClick={() => setActiveStep(Math.max(1, activeStep - 1))}
            disabled={activeStep === 1}
              className="px-6 py-3 bg-gray-100 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/20 text-gray-700 dark:text-white/80 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/20 rounded-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>
          
          <div className="flex gap-3">
            <button
              type="button"
              onClick={onCancel}
                className="px-6 py-3 bg-gray-100 dark:bg-white/10 backdrop-blur-sm border border-gray-200/60 dark:border-white/20 text-gray-700 dark:text-white/80 hover:text-gray-900 dark:hover:text-white hover:bg-gray-200 dark:hover:bg-white/20 rounded-lg transition-all duration-300"
            >
              Cancelar
            </button>
            
            {activeStep < steps.length ? (
              <button
                type="button"
                onClick={() => setActiveStep(Math.min(steps.length, activeStep + 1))}
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-white/20"
              >
                Siguiente
              </button>
            ) : (
              <button
                type="submit"
                  className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 backdrop-blur-sm border border-white/20 flex items-center gap-2"
              >
                <Save size={16} />
                {course ? 'Actualizar Curso' : 'Crear Curso'}
              </button>
            )}
          </div>
        </div>
      </form>
      </div>
    </div>
  )
}

export default EditorCurso