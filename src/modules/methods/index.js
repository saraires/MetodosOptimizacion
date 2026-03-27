// Métodos de búsqueda de raíces
export { bisection, falsePosition, trisection, quadraticInterpolation } from './rootFinding/rootFindingMethods';
export { newtonRaphson, newtonExtrema } from './rootFinding/newtonMethods';

// Métodos de optimización
export { goldenRatio, randomSearch, randomSearchHybrid } from './optimization/optimizationMethods';

// Metadatos
export { METHODS, methodsConfig, getMethodConfig, getMethodsByCategory, getAllMethods } from '../utils/methodsMetadata';

// Evaluador de funciones
export { createFunction, numericalDerivative, secondDerivative, createMultivariateFunction } from '../utils/functionEvaluator';


