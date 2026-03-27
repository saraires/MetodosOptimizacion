import { 
  evaluateFunction, 
  numericalDerivative, 
  secondDerivative 
} from '../../utils/functionEvaluator';

/**
 * MÉTODO DE NEWTON-RAPHSON PARA RAÍCES
 * Encuentra raíces usando: x_{n+1} = x_n - f(x_n) / f'(x_n)
 * @param {function} f - Función
 * @param {function} fPrime - Derivada primera (si es null, se calcula numéricamente)
 * @param {number} x0 - Aproximación inicial
 * @param {number} tolerance - Tolerancia
 * @param {number} maxIterations - Máximo de iteraciones
 * @returns {Object} {root, iterations, converged, finalError}
 */
export function newtonRaphson(f, fPrime, x0, tolerance, maxIterations = 100) {
  const iterations = [];
  let x = x0;
  let xOld = x0;
  let error = Infinity;
  let iteration = 0;

  // Si no se proporciona derivada, usar diferenciación numérica
  const derivative = fPrime || ((x) => numericalDerivative(f, x));

  while (iteration < maxIterations && error > tolerance) {
    const fx = evaluateFunction(f, x);
    const fpx = derivative(x);

    if (Math.abs(fpx) < 1e-15) {
      return {
        root: NaN,
        iterations,
        converged: false,
        error: Infinity,
        finalError: Infinity,
        totalIterations: iterations.length,
        message: 'Derivada cercana a cero, división indefinida'
      };
    }

    xOld = x;
    x = x - fx / fpx;
    error = Math.abs(x - xOld);

    iterations.push({
      iteration: iteration + 1,
      x: parseFloat(xOld.toFixed(10)),
      xNext: parseFloat(x.toFixed(10)),
      fx: parseFloat(fx.toFixed(10)),
      fpx: parseFloat(fpx.toFixed(10)),
      error: parseFloat(error.toFixed(10)),
    });

    iteration++;
  }

  return {
    root: x,
    iterations,
    converged: error <= tolerance,
    error,
    finalError: error,
    totalIterations: iterations.length,
    message: error <= tolerance ? 'Convergencia alcanzada' : 'Se alcanzó máximo de iteraciones'
  };
}

/**
 * MÉTODO DE NEWTON PARA EXTREMOS (MÁXIMOS/MÍNIMOS)
 * Encuentra extremos usando: x_{n+1} = x_n - f'(x_n) / f''(x_n)
 * @param {function} f - Función
 * @param {function} fPrime - Derivada primera (si es null, se calcula numéricamente)
 * @param {function} fDoublePrime - Derivada segunda (si es null, se calcula numéricamente)
 * @param {number} x0 - Aproximación inicial
 * @param {number} tolerance - Tolerancia
 * @param {number} maxIterations - Máximo de iteraciones
 * @returns {Object} {root, iterations, converged, finalError}
 */
export function newtonExtrema(f, fPrime, fDoublePrime, x0, tolerance, maxIterations = 100) {
  const iterations = [];
  let x = x0;
  let xOld = x0;
  let error = Infinity;
  let iteration = 0;

  // Si no se proporcionan derivadas, usar diferenciación numérica
  const firstDerivative = fPrime || ((x) => numericalDerivative(f, x));
  const secondDerivative_fn = fDoublePrime || ((x) => secondDerivative(f, x));

  while (iteration < maxIterations && error > tolerance) {
    const fpx = firstDerivative(x);
    const fppx = secondDerivative_fn(x);

    if (Math.abs(fppx) < 1e-15) {
      return {
        root: NaN,
        iterations,
        converged: false,
        error: Infinity,
        finalError: Infinity,
        totalIterations: iterations.length,
        message: 'Segunda derivada cercana a cero, división indefinida'
      };
    }

    xOld = x;
    x = x - fpx / fppx;
    error = Math.abs(x - xOld);

    const fx = evaluateFunction(f, x);

    iterations.push({
      iteration: iteration + 1,
      x: parseFloat(xOld.toFixed(10)),
      xNext: parseFloat(x.toFixed(10)),
      fx: parseFloat(fx.toFixed(10)),
      fpx: parseFloat(fpx.toFixed(10)),
      fppx: parseFloat(fppx.toFixed(10)),
      error: parseFloat(error.toFixed(10)),
    });

    iteration++;
  }

  return {
    extremum: x,
    iterations,
    converged: error <= tolerance,
    error,
    finalError: error,
    totalIterations: iterations.length,
    value: evaluateFunction(f, x),
    message: error <= tolerance ? 'Convergencia alcanzada' : 'Se alcanzó máximo de iteraciones'
  };
}

export default {
  newtonRaphson,
  newtonExtrema,
};
