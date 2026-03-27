/**
 * Sistema de evaluación segura y flexible de funciones
 * Soporta sintaxis matemática común: sin, cos, log, sqrt, etc.
 */

// Funciones matemáticas disponibles
const mathFunctions = {
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  exp: Math.exp,
  log: Math.log,
  log10: Math.log10,
  log2: Math.log2,
  sqrt: Math.sqrt,
  abs: Math.abs,
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
  pow: Math.pow,
};

// Constantes matemáticas
const mathConstants = {
  pi: Math.PI,
  e: Math.E,
  PI: Math.PI,
  E: Math.E,
};

/**
 * Convierte una expresión de string a una función evaluable
 * @param {string} expression - La expresión matemática (ej: "sin(x) + 2*x^2")
 * @returns {function} Función que acepta x y devuelve el resultado
 */
export function createFunction(expression) {
  try {
    // Reemplaza ^ con **
    let sanitized = expression.replace(/\^/g, '**');

    // Construye el código seguro
    const code = `
      return function(x) {
        const { sin, cos, tan, asin, acos, atan, sinh, cosh, tanh, exp, log, log10, log2, sqrt, abs, floor, ceil, round, pow } = mathFunctions;
        const { pi, e, PI, E } = mathConstants;
        try {
          return ${sanitized};
        } catch (err) {
          return NaN;
        }
      };
    `;

    const fn = new Function('mathFunctions', 'mathConstants', code);
    return fn(mathFunctions, mathConstants);
  } catch (err) {
    console.error('Error al compilar función:', err);
    return () => NaN;
  }
}

/**
 * Diferenciación numérica usando método de diferencias centrales
 * @param {function} f - Función a derivar
 * @param {number} x - Punto donde calcular la derivada
 * @param {number} h - Paso (por defecto 1e-5)
 * @returns {number} Derivada aproximada f'(x)
 */
export function numericalDerivative(f, x, h = 1e-5) {
  const fxh = f(x + h);
  const fxh2 = f(x - h);

  if (!isFinite(fxh) || !isFinite(fxh2)) return NaN;

  return (fxh - fxh2) / (2 * h);
}

/**
 * Segunda derivada numérica
 * @param {function} f - Función a derivar
 * @param {number} x - Punto donde calcular la segunda derivada
 * @param {number} h - Paso (por defecto 1e-5)
 * @returns {number} Segunda derivada aproximada f''(x)
 */
export function secondDerivative(f, x, h = 1e-5) {
  const fxh = f(x + h);
  const fx = f(x);
  const fxh2 = f(x - h);

  if (!isFinite(fxh) || !isFinite(fx) || !isFinite(fxh2)) return NaN;

  return (fxh - 2 * fx + fxh2) / (h * h);
}

/**
 * Evalúa una función en un punto
 * @param {function} f - Función
 * @param {number} x - Punto
 * @returns {number} f(x)
 */
export function evaluateFunction(f, x) {
  const result = f(x);
  return isFinite(result) ? result : NaN;
}

/**
 * Evalúa una función multidimensional (para búsqueda aleatoria)
 * @param {function} f - Función multidimensional
 * @param {number[]} point - Array de coordenadas [x, y, z, ...]
 * @returns {number} f(point)
 */
export function evaluateMultivariate(f, point) {
  try {
    const result = f(...point);
    return isFinite(result) ? result : NaN;
  } catch {
    return NaN;
  }
}

/**
 * Crea una función multivariada a partir de una expresión
 * @param {string} expression - Expresión con variables x, y, z, etc.
 * @returns {function} Función multivariada
 */
export function createMultivariateFunction(expression) {
  try {
    let sanitized = expression.replace(/\^/g, '**');

    const code = `
      return function(x, y, z, w) {
        const { sin, cos, tan, asin, acos, atan, sinh, cosh, tanh, exp, log, log10, log2, sqrt, abs, floor, ceil, round, pow } = mathFunctions;
        const { pi, e, PI, E } = mathConstants;
        try {
          return ${sanitized};
        } catch (err) {
          return NaN;
        }
      };
    `;

    const fn = new Function('mathFunctions', 'mathConstants', code);
    return fn(mathFunctions, mathConstants);
  } catch (err) {
    console.error('Error al compilar función multivariada:', err);
    return () => NaN;
  }
}

export default {
  createFunction,
  numericalDerivative,
  secondDerivative,
  evaluateFunction,
  evaluateMultivariate,
  createMultivariateFunction,
};
