/**
 * Metadatos y configuración de todos los métodos de optimización
 */

export const METHODS = {
  BISECTION: 'bisection',
  FALSE_POSITION: 'falsePosition',
  TRISECTION: 'trisection',
  QUADRATIC_INTERPOLATION: 'quadraticInterpolation',
  NEWTON_EXTREMA: 'newtonExtrema',
  NEWTON_RAPHSON: 'newtonRaphson',
  GOLDEN_RATIO: 'goldenRatio',
  RANDOM_SEARCH: 'randomSearch',
};

export const methodsConfig = {
  [METHODS.BISECTION]: {
    id: METHODS.BISECTION,
    name: 'Método de Bisección',
    category: 'root-finding',
    description: 'Encuentra raíces dividiendo el intervalo por la mitad iterativamente',
    conclusion: 'La bisección es un método robusto y garantizado que siempre converge si existe una raíz en el intervalo. Su convergencia es lineal (log₂), siendo más lenta que Newton pero muy confiable.',
    parameters: [
      { name: 'xl', label: 'Límite inferior (a)', type: 'number', required: true, description: 'Valor menor del intervalo donde buscar la raíz', placeholder: 'ej: -2' },
      { name: 'xu', label: 'Límite superior (b)', type: 'number', required: true, description: 'Valor mayor del intervalo donde buscar la raíz', placeholder: 'ej: 2' },
      { name: 'tolerance', label: 'Tolerancia (ε)', type: 'number', required: true, default: 0.001, description: 'Error máximo aceptado (incremento porcentual relativo)', placeholder: 'ej: 0.001' },
    ],
    derivatives: false,
    dimensions: 1,
    requirements: 'f(a) y f(b) deben tener signos opuestos',
  },
  [METHODS.FALSE_POSITION]: {
    id: METHODS.FALSE_POSITION,
    name: 'Método de Falsa Posición',
    category: 'root-finding',
    description: 'Mejora bisección usando interpolación lineal en lugar de punto medio',
    conclusion: 'La falsa posición converge más rápido que bisección usando interpolación lineal. Garantiza convergencia si existe raíz en el intervalo, con mejor rendimiento en la mayoría de casos.',
    parameters: [
      { name: 'xl', label: 'Límite inferior (a)', type: 'number', required: true, description: 'Valor menor del intervalo donde buscar la raíz', placeholder: 'ej: -2' },
      { name: 'xu', label: 'Límite superior (b)', type: 'number', required: true, description: 'Valor mayor del intervalo donde buscar la raíz', placeholder: 'ej: 2' },
      { name: 'tolerance', label: 'Tolerancia (ε)', type: 'number', required: true, default: 0.001, description: 'Error máximo aceptado (incremento porcentual relativo)', placeholder: 'ej: 0.001' },
    ],
    derivatives: false,
    dimensions: 1,
    requirements: 'f(a) y f(b) deben tener signos opuestos',
  },
  [METHODS.TRISECTION]: {
    id: METHODS.TRISECTION,
    name: 'Método de Trisección',
    category: 'root-finding',
    description: 'Divide el intervalo en tres partes, eliminando 2/3 en cada iteración',
    conclusion: 'La trisección es más simple conceptualmente pero converge más lentamente que bisección (log₃ vs log₂). Útil para propósitos educativos pero no recomendado en aplicaciones prácticas.',
    parameters: [
      { name: 'xl', label: 'Límite inferior (a)', type: 'number', required: true, description: 'Valor menor del intervalo donde buscar la raíz', placeholder: 'ej: -2' },
      { name: 'xu', label: 'Límite superior (b)', type: 'number', required: true, description: 'Valor mayor del intervalo donde buscar la raíz', placeholder: 'ej: 2' },
      { name: 'tolerance', label: 'Tolerancia (ε)', type: 'number', required: true, default: 0.001, description: 'Error máximo aceptado (incremento porcentual relativo)', placeholder: 'ej: 0.001' },
    ],
    derivatives: false,
    dimensions: 1,
    requirements: 'f(a) y f(b) deben tener signos opuestos',
  },
  [METHODS.QUADRATIC_INTERPOLATION]: {
    id: METHODS.QUADRATIC_INTERPOLATION,
    name: 'Interpolación Cuadrática',
    category: 'root-finding',
    description: 'Usa interpolación cuadrática a través de tres puntos para aproximar la raíz',
    conclusion: 'La interpolación cuadrática no requiere derivadas y converge más rápido que bisección. Requiere 3 puntos iniciales y es útil cuando las derivadas no están disponibles o son costosas.',
    parameters: [
      { name: 'x0', label: 'Punto inicial 1 (x₀)', type: 'number', required: true, description: 'Primer punto de partida', placeholder: 'ej: 0' },
      { name: 'x1', label: 'Punto inicial 2 (x₁)', type: 'number', required: true, description: 'Segundo punto de partida', placeholder: 'ej: 1' },
      { name: 'x2', label: 'Punto inicial 3 (x₂)', type: 'number', required: true, description: 'Tercer punto de partida', placeholder: 'ej: 2' },
      { name: 'tolerance', label: 'Tolerancia (ε)', type: 'number', required: true, default: 0.001, description: 'Error máximo aceptado', placeholder: 'ej: 0.001' },
    ],
    derivatives: false,
    dimensions: 1,
    requirements: 'Tres puntos iniciales distintos',
  },
  [METHODS.NEWTON_RAPHSON]: {
    id: METHODS.NEWTON_RAPHSON,
    name: 'Newton-Raphson (Raíces)',
    category: 'root-finding',
    description: 'Encuentra raíces usando la fórmula x_{n+1} = x_n - f(x_n)/f\'(x_n)',
    conclusion: 'Newton-Raphson converge cuadráticamente cuando está cerca de la raíz, siendo mucho más rápido que métodos sin derivadas. Requiere derivada primera y es sensible a la aproximación inicial.',
    parameters: [
      { name: 'x0', label: 'Aproximación inicial (x₀)', type: 'number', required: true, description: 'Valor de partida cercano a la raíz esperada', placeholder: 'ej: 1' },
      { name: 'tolerance', label: 'Tolerancia (ε)', type: 'number', required: true, default: 0.001, description: 'Error máximo aceptado', placeholder: 'ej: 0.001' },
      { name: 'maxIterations', label: 'Máximo de iteraciones', type: 'number', required: true, default: 100, description: 'Límite de iteraciones para evitar loops infinitos', placeholder: 'ej: 100' },
    ],
    derivatives: true,
    dimensions: 1,
    requirements: 'f\'(x) debe existir y ser no nula',
  },
  [METHODS.NEWTON_EXTREMA]: {
    id: METHODS.NEWTON_EXTREMA,
    name: 'Newton (Máximos/Mínimos)',
    category: 'optimization',
    description: 'Encuentra extremos (máximos o mínimos) usando x_{n+1} = x_n - f\'(x_n)/f\'\'(x_n)',
    conclusion: 'El método de Newton para extremos converge cuadráticamente y es ideal para optimización unidimensional. Requiere primera y segunda derivadas, siendo sensible a la aproximación inicial.',
    parameters: [
      { name: 'x0', label: 'Aproximación inicial (x₀)', type: 'number', required: true, description: 'Valor de partida cercano al extremo esperado', placeholder: 'ej: 1' },
      { name: 'tolerance', label: 'Tolerancia (ε)', type: 'number', required: true, default: 0.001, description: 'Error máximo aceptado', placeholder: 'ej: 0.001' },
      { name: 'maxIterations', label: 'Máximo de iteraciones', type: 'number', required: true, default: 100, description: 'Límite de iteraciones para evitar loops infinitos', placeholder: 'ej: 100' },
    ],
    derivatives: true,
    dimensions: 1,
    requirements: 'f\'(x) y f\'\'(x) deben existir y f\'\'(x) ≠ 0',
  },
  [METHODS.GOLDEN_RATIO]: {
    id: METHODS.GOLDEN_RATIO,
    name: 'Razón Dorada',
    category: 'optimization',
    description: 'Optimización unimodal usando el ratio dorado φ ≈ 0.618 para reducir el intervalo',
    conclusion: 'La razón dorada es eficiente para funciones unimodales, con convergencia lineal garantizada. No requiere derivadas ni evaluaciones de gradiente, siendo robusta para funciones tipo caja negra.',
    parameters: [
      { name: 'xl', label: 'Límite inferior (a)', type: 'number', required: true, description: 'Valor menor del intervalo de búsqueda', placeholder: 'ej: -5' },
      { name: 'xu', label: 'Límite superior (b)', type: 'number', required: true, description: 'Valor mayor del intervalo de búsqueda', placeholder: 'ej: 5' },
      { name: 'tolerance', label: 'Tolerancia (ε)', type: 'number', required: true, default: 0.001, description: 'Error máximo aceptado', placeholder: 'ej: 0.001' },
    ],
    derivatives: false,
    dimensions: 1,
    requirements: 'Función debe ser unimodal en [a, b]',
  },
  [METHODS.RANDOM_SEARCH]: {
    id: METHODS.RANDOM_SEARCH,
    name: 'Búsqueda Aleatoria',
    category: 'optimization-multidimensional',
    description: 'Muestreo aleatorio para encontrar máximo global en espacios multidimensionales',
    conclusion: 'La búsqueda aleatoria es la más simple para optimización global multidimensional, sin requerir derivadas. Su efectividad mejora exponencialmente con el número de muestras, siendo paralelizable y robusta a óptimos locales.',
    parameters: [
      { name: 'xl', label: 'Límite inferior X (a)', type: 'number', required: true, description: 'Valor mínimo de x en el rango de búsqueda', placeholder: 'ej: -10' },
      { name: 'xu', label: 'Límite superior X (b)', type: 'number', required: true, description: 'Valor máximo de x en el rango de búsqueda', placeholder: 'ej: 10' },
      { name: 'yl', label: 'Límite inferior Y (c)', type: 'number', required: true, description: 'Valor mínimo de y en el rango de búsqueda', placeholder: 'ej: -10' },
      { name: 'yu', label: 'Límite superior Y (d)', type: 'number', required: true, description: 'Valor máximo de y en el rango de búsqueda', placeholder: 'ej: 10' },
      { name: 'samples', label: 'Número de muestras', type: 'number', required: true, default: 10000, description: 'Cantidad de puntos aleatorios a evaluar (más muestras = mejor resultado)', placeholder: 'ej: 10000' },
    ],
    derivatives: false,
    dimensions: 2,
    requirements: 'Se puede extender a más dimensiones',
  },
};

export function getMethodConfig(methodId) {
  return methodsConfig[methodId];
}

export function getMethodsByCategory(category) {
  return Object.values(methodsConfig).filter((m) => m.category === category);
}

export function getAllMethods() {
  return Object.values(methodsConfig);
}

export default {
  METHODS,
  methodsConfig,
  getMethodConfig,
  getMethodsByCategory,
  getAllMethods,
};
