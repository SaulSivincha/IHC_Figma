import { useState } from 'react';
import { Lightbulb, Pen, Code, Search, RefreshCw, ChevronLeft, ChevronRight } from 'lucide-react';

type VisualType = 'brainstorm' | 'ui-design' | 'code-implementation' | 'testing' | 'iteration';

interface Page {
  id: string;
  title: string;
  icon: React.ComponentType<any>;
  color: string;
  description: string;
  visual: VisualType;
  annotations: string[];
}

const ProductLifecycleDesign: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(0);

  const pages: Page[] = [
    {
      id: 'ideacion',
      title: 'Ideación',
      icon: Lightbulb,
      color: '#2E96F5',
      description: 'La fase de ideación es el punto de partida donde se generan conceptos innovadores basados en necesidades reales de los usuarios. Aquí se realiza investigación de mercado, análisis competitivo y se definen problemas clave a resolver. Es fundamental involucrar a stakeholders y usuarios potenciales para validar hipótesis iniciales. El resultado es una propuesta de valor clara que guiará todo el desarrollo del producto.',
      visual: 'brainstorm',
      annotations: ['Investigación de usuarios', 'Definición del problema', 'Propuesta de valor', 'Análisis competitivo']
    },
    {
      id: 'diseno',
      title: 'Diseño',
      icon: Pen,
      color: '#0960E1',
      description: 'En esta etapa se materializan las ideas mediante wireframes, mockups y prototipos interactivos. Se establece la arquitectura de información, jerarquía visual y se crean sistemas de diseño escalables. Los diseñadores trabajan con componentes reutilizables, grids y auto-layout para mantener consistencia. Se priorizan principios de usabilidad, accesibilidad y experiencia del usuario en cada decisión de diseño.',
      visual: 'ui-design',
      annotations: ['Wireframes y prototipos', 'Sistema de componentes', 'Guías de estilo', 'Principios de accesibilidad']
    },
    {
      id: 'desarrollo',
      title: 'Desarrollo',
      icon: Code,
      color: '#2E96F5',
      description: 'Los diseños se traducen a código funcional siguiendo las especificaciones técnicas. El equipo de desarrollo implementa la lógica de negocio, integraciones API y optimizaciones de rendimiento. Se utilizan herramientas de inspección para extraer valores exactos de espaciado, colores y tipografía. Los assets se exportan en formatos apropiados y se documentan patrones de implementación para garantizar fidelidad al diseño.',
      visual: 'code-implementation',
      annotations: ['Implementación técnica', 'Exportación de assets', 'Tokens de diseño', 'Documentación de código']
    },
    {
      id: 'evaluacion',
      title: 'Evaluación',
      icon: Search,
      color: '#0960E1',
      description: 'Se realizan pruebas de usabilidad con usuarios reales para identificar fricciones y oportunidades de mejora. Se analizan métricas de comportamiento, tasas de conversión y puntos de abandono. El feedback cualitativo y cuantitativo se documenta sistemáticamente. Se priorizan los hallazgos según su impacto en la experiencia del usuario y los objetivos de negocio.',
      visual: 'testing',
      annotations: ['Pruebas de usabilidad', 'Análisis de métricas', 'Feedback de usuarios', 'Detección de errores']
    },
    {
      id: 'iteracion',
      title: 'Iteración',
      icon: RefreshCw,
      color: '#2E96F5',
      description: 'Basándose en los insights de evaluación, se refinan y mejoran elementos específicos del producto. Este proceso cíclico permite optimizar continuamente la experiencia. Se documentan cambios entre versiones y se comunican mejoras al equipo. La iteración es fundamental para la evolución del producto, permitiendo responder a necesidades cambiantes del mercado y mantener competitividad.',
      visual: 'iteration',
      annotations: ['Mejoras continuas', 'Refinamiento visual', 'Optimización UX', 'Versionado del diseño']
    }
  ];

  const currentPageData = pages[currentPage];
  const Icon = currentPageData.icon;
  const progress = ((currentPage + 1) / pages.length) * 100;

  const nextPage = () => {
    if (currentPage < pages.length - 1) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (index: number) => {
    setCurrentPage(index);
  };

  const renderVisual = (type: VisualType): React.ReactNode => {
    switch(type) {
      case 'brainstorm':
        return (
          <div className="w-full h-full bg-gradient-to-br from-blue-50 to-white rounded-lg p-6 flex items-center justify-center">
            <div className="grid grid-cols-3 gap-4 w-full max-w-md">
              <div className="bg-yellow-100 p-4 rounded-lg shadow-sm transform -rotate-2">
                <div className="text-xs font-medium text-gray-700 mb-2">Usuario objetivo</div>
                <div className="text-xs text-gray-600">Profesionales 25-40 años</div>
              </div>
              <div className="bg-pink-100 p-4 rounded-lg shadow-sm transform rotate-1">
                <div className="text-xs font-medium text-gray-700 mb-2">Problema</div>
                <div className="text-xs text-gray-600">Falta de organización</div>
              </div>
              <div className="bg-green-100 p-4 rounded-lg shadow-sm transform -rotate-1">
                <div className="text-xs font-medium text-gray-700 mb-2">Solución</div>
                <div className="text-xs text-gray-600">App de gestión</div>
              </div>
              <div className="bg-blue-100 p-4 rounded-lg shadow-sm transform rotate-2 col-span-2">
                <div className="text-xs font-medium text-gray-700 mb-2">Funcionalidades clave</div>
                <div className="text-xs text-gray-600">Dashboard • Tareas • Calendario</div>
              </div>
              <div className="bg-purple-100 p-4 rounded-lg shadow-sm transform -rotate-2">
                <div className="text-xs font-medium text-gray-700 mb-2">MVP</div>
                <div className="text-xs text-gray-600">3 meses</div>
              </div>
            </div>
          </div>
        );
      
      case 'ui-design':
        return (
          <div className="w-full h-full bg-white rounded-lg p-6 border border-gray-200">
            <div className="max-w-sm mx-auto bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                  </div>
                  <span className="text-white font-semibold text-sm">Mi Aplicación</span>
                </div>
                <div className="w-6 h-6 border-2 border-white rounded"></div>
              </div>
              <div className="p-4 space-y-3">
                <div className="bg-gray-100 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="h-3 bg-gray-300 rounded w-24"></div>
                    <div className="w-6 h-6 bg-blue-500 rounded"></div>
                  </div>
                  <div className="h-2 bg-gray-200 rounded w-full"></div>
                </div>
                <div className="bg-gray-100 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="h-3 bg-gray-300 rounded w-24"></div>
                    <div className="w-6 h-6 bg-blue-500 rounded"></div>
                  </div>
                  <div className="h-2 bg-gray-200 rounded w-full"></div>
                </div>
                <div className="bg-blue-500 text-white rounded-lg p-3 text-center text-sm font-medium">
                  Acción Principal
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'code-implementation':
        return (
          <div className="w-full h-full bg-gray-900 rounded-lg p-6 text-left overflow-auto">
            <div className="space-y-3 font-mono text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-purple-400">const</span>
                <span className="text-blue-300">Button</span>
                <span className="text-gray-400">=</span>
                <span className="text-gray-400">{'({'}</span>
                <span className="text-orange-300">variant</span>
                <span className="text-gray-400">{'}) => {'}</span>
              </div>
              <div className="pl-4 text-pink-400">return (</div>
              <div className="pl-8">
                <span className="text-gray-400">{'<'}</span>
                <span className="text-green-400">button</span>
              </div>
              <div className="pl-12">
                <span className="text-blue-300">className</span>
                <span className="text-gray-400">=</span>
                <span className="text-yellow-300">"px-6 py-3 rounded-lg"</span>
              </div>
              <div className="pl-12">
                <span className="text-blue-300">style</span>
                <span className="text-gray-400">=</span>
                <span className="text-gray-400">{'{{'}</span>
              </div>
              <div className="pl-16">
                <span className="text-blue-300">backgroundColor:</span>
                <span className="text-yellow-300"> '#2E96F5'</span>
                <span className="text-gray-400">,</span>
              </div>
              <div className="pl-16">
                <span className="text-blue-300">padding:</span>
                <span className="text-yellow-300"> '12px 24px'</span>
              </div>
              <div className="pl-12">
                <span className="text-gray-400">{'}}'}</span>
              </div>
              <div className="pl-8">
                <span className="text-gray-400">{'>'}</span>
              </div>
              <div className="pl-12 text-gray-300">Botón</div>
              <div className="pl-8">
                <span className="text-gray-400">{'</'}</span>
                <span className="text-green-400">button</span>
                <span className="text-gray-400">{'>'}</span>
              </div>
              <div className="pl-4 text-pink-400">)</div>
              <div className="text-gray-400">{'}'}</div>
              <div className="mt-4 pt-4 border-t border-gray-700">
                <div className="text-gray-500">// Tokens de diseño</div>
                <div className="text-blue-300">primary-color: <span className="text-yellow-300">#2E96F5</span></div>
                <div className="text-blue-300">spacing-md: <span className="text-yellow-300">12px</span></div>
              </div>
            </div>
          </div>
        );
      
      case 'testing':
        return (
          <div className="w-full h-full bg-gradient-to-br from-purple-50 to-white rounded-lg p-6">
            <div className="max-w-md mx-auto space-y-4">
              <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-green-500">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-sm text-gray-800 mb-1">Flujo completado</div>
                    <div className="text-xs text-gray-600">El usuario completó el registro exitosamente</div>
                  </div>
                  <div className="text-green-500 font-bold text-lg">✓</div>
                </div>
                <div className="mt-2 text-xs text-gray-500">Tiempo: 2:34 min</div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-yellow-500">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-sm text-gray-800 mb-1">Fricción detectada</div>
                    <div className="text-xs text-gray-600">Usuario dudó en el campo de contraseña</div>
                  </div>
                  <div className="text-yellow-500 font-bold text-lg">⚠</div>
                </div>
                <div className="mt-2 text-xs text-gray-500">3 de 5 usuarios</div>
              </div>
              
              <div className="bg-white rounded-lg shadow-md p-4 border-l-4 border-red-500">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-semibold text-sm text-gray-800 mb-1">Error crítico</div>
                    <div className="text-xs text-gray-600">Botón de confirmación no visible en móvil</div>
                  </div>
                  <div className="text-red-500 font-bold text-lg">✕</div>
                </div>
                <div className="mt-2 text-xs text-gray-500">Prioridad: Alta</div>
              </div>
              
              <div className="bg-blue-50 rounded-lg p-3 mt-4">
                <div className="text-xs font-semibold text-blue-800 mb-1">Tasa de éxito: 78%</div>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{width: '78%'}}></div>
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'iteration':
        return (
          <div className="w-full h-full bg-white rounded-lg p-6">
            <div className="max-w-2xl mx-auto">
              <div className="text-center mb-4 text-sm font-semibold text-gray-700">Antes / Después</div>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <div className="bg-gray-100 rounded-lg p-1 text-center">
                    <span className="text-xs font-medium text-gray-600">v1.0</span>
                  </div>
                  <div className="bg-white border-2 border-red-200 rounded-lg p-4 space-y-3">
                    <div className="h-8 bg-gray-300 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-200 rounded w-full"></div>
                    <div className="h-2 bg-gray-200 rounded w-5/6"></div>
                    <div className="bg-gray-400 text-white rounded p-2 text-xs text-center mt-4">
                      Continuar
                    </div>
                  </div>
                  <div className="text-xs text-red-600 space-y-1">
                    <div>✕ Bajo contraste</div>
                    <div>✕ Texto poco claro</div>
                    <div>✕ Botón poco visible</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="bg-green-100 rounded-lg p-1 text-center">
                    <span className="text-xs font-medium text-green-700">v1.1</span>
                  </div>
                  <div className="bg-white border-2 border-green-200 rounded-lg p-4 space-y-3">
                    <div className="h-8 bg-gray-800 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-600 rounded w-full"></div>
                    <div className="h-2 bg-gray-600 rounded w-5/6"></div>
                    <div className="bg-blue-600 text-white rounded-lg p-2 text-xs text-center mt-4 font-semibold">
                      Continuar →
                    </div>
                  </div>
                  <div className="text-xs text-green-600 space-y-1">
                    <div>✓ Contraste mejorado</div>
                    <div>✓ Jerarquía clara</div>
                    <div>✓ CTA más visible</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-8">
      <div className="w-full max-w-6xl bg-white rounded-2xl shadow-2xl overflow-hidden">
        {/* Progress Bar */}
        <div className="bg-white border-b border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-semibold text-gray-700">
              Ciclo de Vida del Producto Digital
            </h3>
            <span className="text-xs text-gray-500">
              {currentPage + 1} de {pages.length}
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        {/* Page Navigation Dots */}
        <div className="bg-white border-b border-gray-200 px-8 py-3">
          <div className="flex items-center justify-center space-x-3">
            {pages.map((page: Page, index: number) => (
              <button
                key={page.id}
                onClick={() => goToPage(index)}
                className={`transition-all duration-300 ${
                  index === currentPage 
                    ? 'w-8 h-2 rounded-full' 
                    : 'w-2 h-2 rounded-full'
                }`}
                style={{
                  backgroundColor: index === currentPage ? currentPageData.color : '#E5E7EB'
                }}
                aria-label={`Ir a ${page.title}`}
              ></button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          {/* Left Panel - Information */}
          <div className="p-10 flex flex-col justify-between bg-gradient-to-br from-gray-50 to-white">
            <div>
              {/* Icon and Title */}
              <div className="flex items-center space-x-4 mb-6">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg"
                  style={{ backgroundColor: currentPageData.color }}
                >
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-800">
                    {currentPageData.title}
                  </h1>
                  <div className="text-sm text-gray-500 mt-1">
                    Fase {currentPage + 1}
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className="text-gray-700 leading-relaxed text-base mb-8">
                {currentPageData.description}
              </p>

              {/* Annotations */}
              <div className="space-y-3">
                <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  Elementos Clave
                </h3>
                {currentPageData.annotations.map((annotation: string, index: number) => (
                  <div 
                    key={index}
                    className="flex items-center space-x-3 group"
                  >
                    <div 
                      className="w-2 h-2 rounded-full transition-transform group-hover:scale-150"
                      style={{ backgroundColor: currentPageData.color }}
                    ></div>
                    <span className="text-sm text-gray-700 group-hover:text-gray-900 transition-colors">
                      {annotation}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={prevPage}
                disabled={currentPage === 0}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
                  currentPage === 0
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Anterior</span>
              </button>

              <button
                onClick={nextPage}
                disabled={currentPage === pages.length - 1}
                className={`flex items-center space-x-2 px-5 py-2.5 rounded-lg font-medium text-sm transition-all ${
                  currentPage === pages.length - 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'text-white shadow-lg hover:shadow-xl'
                }`}
                style={{
                  backgroundColor: currentPage === pages.length - 1 ? '#E5E7EB' : currentPageData.color
                }}
              >
                <span>Siguiente</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Panel - Visual Example */}
          <div className="bg-gray-100 p-10 flex items-center justify-center">
            <div className="w-full h-full max-h-[500px]">
              <div className="mb-4 text-center">
                <span className="inline-block px-3 py-1 bg-white rounded-full text-xs font-semibold text-gray-700 shadow-sm">
                  Ejemplo Visual
                </span>
              </div>
              {renderVisual(currentPageData.visual)}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 border-t border-gray-200 px-8 py-4">
          <div className="flex items-center justify-between text-xs text-gray-500">
            <div>Ciclo de Vida del Desarrollo de Productos Digitales</div>
            <div>Diseño UX/UI Profesional</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductLifecycleDesign;