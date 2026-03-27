import { evaluateFunction } from '../../utils/functionEvaluator';

/**
 * @typedef {Object} IterationResult
 * @property {number} iteration - Número de iteración
 * @property {number} xl - Límite inferior actual
 * @property {number} xu - Límite superior actual
 * @property {number} xr - Aproximación actual
 * @property {number} fxl - Evaluación f(xl)
 * @property {number} fxu - Evaluación f(xu)
 * @property {number} fxr - Evaluación f(xr)
 * @property {number} error - Error absoluto
 */

/**
 * MÉTODO DE BISECCIÓN
 * Encuentra raíces dividiendo el intervalo por la mitad
 * @param {function} f - Función a encontrar raíz
 * @param {number} xl - Límite inferior
 * @param {number} xu - Límite superior
 * @param {number} tolerance - Tolerancia de error
 * @returns {Object} {root, iterations, converged, finalError}
 */
export function bisection(f, xl, xu, tolerance) {
  const iterations = [];
  let iteration = 0;
  let xr = xl;
  let xrOld = xl;
  let error = Infinity;

  // Validar que existe cambio de signo
  let fxl = evaluateFunction(f, xl);
  let fxu = evaluateFunction(f, xu);

  if (fxl * fxu > 0 || (fxl === 0 && fxu === 0)) {
    return {
      root: NaN,
      iterations: [],
      converged: false,
      error: NaN,
      message: 'No hay cambio de signo en el intervalo',
      totalIterations: 0,
      finalError: NaN,
    };
  }

  // Si una raíz está en uno de los extremos, retornarla
  if (fxl === 0) {
    return {
      root: xl,
      iterations: [{ iteration: 1, xl, xu, xr: xl, fxl, fxu, fxr: fxl, error: 0 }],
      converged: true,
      error: 0,
      finalError: 0,
      totalIterations: 1,
      message: 'Raíz encontrada en xl'
    };
  }
  
  if (fxu === 0) {
    return {
      root: xu,
      iterations: [{ iteration: 1, xl, xu, xr: xu, fxl, fxu, fxr: fxu, error: 0 }],
      converged: true,
      error: 0,
      finalError: 0,
      totalIterations: 1,
      message: 'Raíz encontrada en xu'
    };
  }

  const maxIterations = Math.ceil(Math.log2((xu - xl) / tolerance)) + 10;

  while (iteration < maxIterations && error > tolerance) {
    xrOld = xr;
    xr = (xl + xu) / 2;
    error = Math.abs((xr - xrOld) / (xr || 1));

    const fxr = evaluateFunction(f, xr);

    iterations.push({
      iteration: iteration + 1,
      xl: parseFloat(xl.toFixed(10)),
      xu: parseFloat(xu.toFixed(10)),
      xr: parseFloat(xr.toFixed(10)),
      fxl: parseFloat(fxl.toFixed(10)),
      fxu: parseFloat(fxu.toFixed(10)),
      fxr: parseFloat(fxr.toFixed(10)),
      error: parseFloat(error.toFixed(10)),
    });

    // Actualizar intervalo
    if (fxr * fxl < 0) {
      xu = xr;  
      fxu = fxr;  // Actualizar evaluación de xu
    } else {
      xl = xr;
      fxl = fxr;  // Actualizar evaluación de xl
    }

    iteration++;
  }

  return {
    root: xr,
    iterations,
    converged: error <= tolerance,
    error,
    finalError: error,
    totalIterations: iterations.length,
    message: error <= tolerance ? 'Convergencia alcanzada' : 'Se alcanzó máximo de iteraciones'
  };
}

/**
 * MÉTODO DE FALSA POSICIÓN
 * Similar a bisección pero con interpolación lineal
 * @param {function} f - Función
 * @param {number} xl - Límite inferior
 * @param {number} xu - Límite superior
 * @param {number} tolerance - Tolerancia
 * @returns {Object} {root, iterations, converged, finalError}
 */
export function falsePosition(f, xl, xu, tolerance) {
  const iterations = [];
  let iteration = 0;
  let xr = xl;
  let xrOld = xl;
  let error = Infinity;

  const fxl = evaluateFunction(f, xl);
  const fxu = evaluateFunction(f, xu);

  if (fxl * fxu > 0 || (fxl === 0 && fxu === 0)) {
    return {
      root: NaN,
      iterations: [],
      converged: false,
      error: NaN,
      message: 'No hay cambio de signo en el intervalo',
      totalIterations: 0,
      finalError: NaN,
    };
  }

  // Si una raíz está en uno de los extremos, retornarla
  if (fxl === 0) {
    return {
      root: xl,
      iterations: [{ iteration: 1, xl, xu, xr: xl, fxl, fxu, fxr: fxl, error: 0 }],
      converged: true,
      error: 0,
      finalError: 0,
      totalIterations: 1,
      message: 'Raíz encontrada en xl'
    };
  }
  
  if (fxu === 0) {
    return {
      root: xu,
      iterations: [{ iteration: 1, xl, xu, xr: xu, fxl, fxu, fxr: fxu, error: 0 }],
      converged: true,
      error: 0,
      finalError: 0,
      totalIterations: 1,
      message: 'Raíz encontrada en xu'
    };
  }

  const maxIterations = 100;

  while (iteration < maxIterations && error > tolerance) {
    xrOld = xr;

    const fxl_curr = evaluateFunction(f, xl);
    const fxu_curr = evaluateFunction(f, xu);

    // Interpolación lineal
    xr = xu - (fxu_curr * (xl - xu)) / (fxl_curr - fxu_curr);
    error = Math.abs((xr - xrOld) / (xr || 1));

    const fxr = evaluateFunction(f, xr);

    iterations.push({
      iteration: iteration + 1,
      xl: parseFloat(xl.toFixed(10)),
      xu: parseFloat(xu.toFixed(10)),
      xr: parseFloat(xr.toFixed(10)),
      fxl: parseFloat(fxl_curr.toFixed(10)),
      fxu: parseFloat(fxu_curr.toFixed(10)),
      fxr: parseFloat(fxr.toFixed(10)),
      error: parseFloat(error.toFixed(10)),
    });

    // Actualizar intervalo
    if (fxr * fxl_curr < 0) {
      xu = xr;
    } else {
      xl = xr;
    }

    iteration++;
  }

  return {
    root: xr,
    iterations,
    converged: error <= tolerance,
    error,    finalError: error,
    totalIterations: iterations.length,    message: error <= tolerance ? 'Convergencia alcanzada' : 'Se alcanzó máximo de iteraciones'
  };
}

/**
 * MÉTODO DE TRISECCIÓN
 * Divide el intervalo en tres partes
 * @param {function} f - Función
 * @param {number} xl - Límite inferior
 * @param {number} xu - Límite superior
 * @param {number} tolerance - Tolerancia
 * @returns {Object} {root, iterations, converged, finalError}
 */
export function trisection(f, xl, xu, tolerance) {
  const iterations = [];
  let iteration = 0;
  let xr = xl;
  let xrOld = xl;
  let error = Infinity;

  let fxl = evaluateFunction(f, xl);
  let fxu = evaluateFunction(f, xu);

  if (fxl * fxu > 0 || (fxl === 0 && fxu === 0)) {
    return {
      root: NaN,
      iterations: [],
      converged: false,
      error: NaN,
      finalError: NaN,
      totalIterations: 0,
      message: 'No hay cambio de signo en el intervalo',
    };
  }

  // Si una raíz está en uno de los extremos, retornarla
  if (fxl === 0) {
    return {
      root: xl,
      iterations: [{ iteration: 1, xl, xu, xr: xl, fxl, fxu, fxr: fxl, error: 0 }],
      converged: true,
      error: 0,
      finalError: 0,
      totalIterations: 1,
      message: 'Raíz encontrada en xl'
    };
  }
  
  if (fxu === 0) {
    return {
      root: xu,
      iterations: [{ iteration: 1, xl, xu, xr: xu, fxl, fxu, fxr: fxu, error: 0 }],
      converged: true,
      error: 0,
      finalError: 0,
      totalIterations: 1,
      message: 'Raíz encontrada en xu'
    };
  }

  const maxIterations = Math.ceil(Math.log(Math.log2((xu - xl) / tolerance)) / Math.log(Math.log2(3))) + 10;

  while (iteration < maxIterations && error > tolerance) {
    xrOld = xr;
    
    // Puntos de trisección
    const x1 = xl + (xu - xl) / 3;
    const x2 = xl + 2 * (xu - xl) / 3;
    
    const fx1 = evaluateFunction(f, x1);
    const fx2 = evaluateFunction(f, x2);
    const fxl_curr = evaluateFunction(f, xl);
    const fxu_curr = evaluateFunction(f, xu);

    xr = x1; // Usar el primer punto de trisección como aproximación
    error = Math.abs((xr - xrOld) / (xr || 1));

    iterations.push({
      iteration: iteration + 1,
      xl: parseFloat(xl.toFixed(10)),
      xu: parseFloat(xu.toFixed(10)),
      xr: parseFloat(xr.toFixed(10)),
      fxl: parseFloat(fxl_curr.toFixed(10)),
      fxu: parseFloat(fxu_curr.toFixed(10)),
      fxr: parseFloat(fx1.toFixed(10)),
      error: parseFloat(error.toFixed(10)),
    });

    // Actualizar intervalo basado en cambio de signo
    if (fxl_curr * fx1 < 0) {
      xu = x1;
    } else if (fx1 * fx2 < 0) {
      xl = x1;
      xu = x2;
    } else {
      xl = x2;
    }

    iteration++;
  }

  return {
    root: xr,
    iterations,
    converged: error <= tolerance,
    error,
    finalError: error,
    totalIterations: iterations.length,
    message: error <= tolerance ? 'Convergencia alcanzada' : 'Se alcanzó máximo de iteraciones'
  };
}

/**
 * INTERPOLACIÓN CUADRÁTICA
 * Usa tres puntos para interpolación cuadrática
 * @param {function} f - Función
 * @param {number} x0 - Primer punto
 * @param {number} x1 - Segundo punto
 * @param {number} x2 - Tercer punto
 * @param {number} tolerance - Tolerancia
 * @returns {Object} {root, iterations, converged, finalError}
 */
export function quadraticInterpolation(f, x0, x1, x2, tolerance) {
  const iterations = [];
  let iteration = 0;
  let error = Infinity;
  let x3 = x2;

  const maxIterations = 100;

  while (iteration < maxIterations && error > tolerance) {
    const fx0 = evaluateFunction(f, x0);
    const fx1 = evaluateFunction(f, x1);
    const fx2 = evaluateFunction(f, x2);

    // Fórmula de interpolación cuadrática
    const numerator =
      fx0 * (x1 * x1 - x2 * x2) +
      fx1 * (x2 * x2 - x0 * x0) +
      fx2 * (x0 * x0 - x1 * x1);

    const denominator =
      2 * fx0 * (x1 - x2) +
      2 * fx1 * (x2 - x0) +
      2 * fx2 * (x0 - x1);

    if (Math.abs(denominator) < 1e-15) {
      break;
    }

    x3 = numerator / denominator;
    const fx3 = evaluateFunction(f, x3);

    error = Math.abs(x3 - x2);

    iterations.push({
      iteration: iteration + 1,
      x0: parseFloat(x0.toFixed(10)),
      x1: parseFloat(x1.toFixed(10)),
      x2: parseFloat(x2.toFixed(10)),
      x3: parseFloat(x3.toFixed(10)),
      fx0: parseFloat(fx0.toFixed(10)),
      fx1: parseFloat(fx1.toFixed(10)),
      fx2: parseFloat(fx2.toFixed(10)),
      fx3: parseFloat(fx3.toFixed(10)),
      error: parseFloat(error.toFixed(10)),
    });

    // Actualizar puntos, manteniendo los mejores
    const absf0 = Math.abs(fx0);
    const absf1 = Math.abs(fx1);
    const absf2 = Math.abs(fx2);
    const absf3 = Math.abs(fx3);

    const points = [
      { x: x0, f: fx0, absf: absf0 },
      { x: x1, f: fx1, absf: absf1 },
      { x: x2, f: fx2, absf: absf2 },
      { x: x3, f: fx3, absf: absf3 },
    ];

    points.sort((a, b) => a.absf - b.absf);

    x0 = points[0].x;
    x1 = points[1].x;
    x2 = points[2].x;

    iteration++;
  }

  return {
    root: x3,
    iterations,
    converged: error <= tolerance,
    error,
    finalError: error,
    totalIterations: iterations.length,
    message: error <= tolerance ? 'Convergencia alcanzada' : 'Se alcanzó máximo de iteraciones'
  };
}

export default {
  bisection,
  falsePosition,
  trisection,
  quadraticInterpolation,
};
