# OptiSarai - Plataforma de Métodos de Optimización

Una aplicación web interactiva para ejecutar y visualizar diferentes métodos numéricos de optimización y búsqueda de raíces.

## 🎯 Características Principales

### Métodos Implementados

#### **Búsqueda de Raíces (Root Finding)**
- **Bisección**: División del intervalo por mitades
- **Falsa Posición**: Interpolación lineal en lugar de punto medio
- **Trisección**: División del intervalo en tres partes
- **Interpolación Cuadrática**: Sin necesidad de derivadas
- **Newton-Raphson**: Para encontrar raíces de funciones

#### **Optimización 1D**
- **Newton (Extremos)**: Encuentra máximos y mínimos
- **Razón Dorada**: Optimización de funciones unimodales

#### **Optimización Multidimensional**
- **Búsqueda Aleatoria**: Muestreo aleatorio para espacios multidimensionales

### Interfaz Visual

- **Entrada avanzada de funciones** con barra de símbolos matemáticos
- **Gráficas interactivas** con Canvas para visualización en tiempo real
- **Flip-card animado** para intercambiar entre gráfica de función y convergencia de error
- **Tabla de iteraciones** con todos los datos de cada paso
- **Conclusiones** específicas de cada método
- **Diseño moderno** con tema oscuro, acentos en azul y verde

## 📁 Estructura de Carpetas

```
src/modules/
├── methods/
│   ├── rootFinding/
│   │   ├── rootFindingMethods.js    # Bisección, Falsa Posición, Trisección, Interpolación
│   │   └── newtonMethods.js         # Newton-Raphson y Newton para extremos
│   ├── optimization/
│   │   └── optimizationMethods.js   # Razón Dorada, Búsqueda Aleatoria
│   └── index.js                     # Exportador centralizado
├── components/
│   ├── MainApp.jsx                  # Componente principal
│   ├── MethodSelector.jsx           # Selector de métodos
│   ├── MethodExecutor.jsx           # Ejecutor de métodos
│   ├── AdvancedFunctionInput.jsx    # Editor de funciones avanzado
│   ├── GraphicsPanel.jsx            # Renderizado de gráficas
│   ├── GraphicsFlipCard.jsx         # Animación flip-card
│   ├── ParametersPanel.jsx          # Panel de parámetros
│   └── IterationsTable.jsx          # Tabla de iteraciones
├── utils/
│   ├── functionEvaluator.js         # Evaluación segura de funciones
│   └── methodsMetadata.js           # Configuración y metadatos
├── hooks/                           # Custom React hooks (expandible)
└── styles/
    ├── global.css                   # Estilos globales y variables CSS
    ├── mainApp.css                  # Interfaz principal
    ├── methodSelector.css           # Selector de métodos
    ├── methodExecutor.css           # Ejecutor principal
    ├── advancedInput.css            # Entrada de funciones
    ├── graphicsPanel.css            # Paneles de gráficas
    ├── graphicsFlipCard.css         # Animación flip
    ├── parametersPanel.css          # Panel de parámetros
    └── iterationsTable.css          # Tabla de iteraciones
```

## 🚀 Instalación y Uso

### Requisitos Previos
- Node.js 16+
- npm o yarn

### Instalación

```bash
# Clonar o navegar al proyecto
cd MetodosOptimizacion

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Compilar para producción
npm run build

# Previsualizar build de producción
npm run preview
```

## 📊 Ejemplos de Funciones

La aplicación soporta expresiones matemáticas comunes:

```javascript
// Funciones trigonométricas
sin(x)
cos(x)
tan(x)

// Funciones exponenciales y logarítmicas
exp(x)
log(x)      // logaritmo natural
log10(x)    // logaritmo base 10

// Funciones hiperbólicas
sinh(x)
cosh(x)
tanh(x)

// Funciones algebraicas
sqrt(x)     // raíz cuadrada
abs(x)      // valor absoluto
x^2         // potencias (x² = x^2)

// Ejemplo: sen(x) - 0.5
// Ejemplo: x^3 - 2*x + 1
// Ejemplo: exp(-x) * cos(x)
```

## 🎨 Diseño Visual

### Paleta de Colores
- **Fondo Oscuro**: `#1a1a2e` (primario), `#16213e` (secundario)
- **Acento Azul (Primario)**: `#00d9ff`
- **Acento Verde (Secundario)**: `#00ff88`
- **Acento Rojo (Alertas)**: `#ff6b6b`
- **Acento Púrpura (Detalles)**: `#a78bfa`

### Características de Diseño
- Fondo degradado oscuro
- Bordes con efecto glassmorphism
- Animaciones suaves con transiciones de 0.3s
- Iconografía clara y minimalista
- Tipografía monoespaciada (Fira Code)

## 🧮 Módulos de Métodos

### Sistema Modular

Cada método sigue una interfaz consistente:

```javascript
{
  // Entrada
  inputs: {
    function: string,           // Expresión de la función
    parameters: object,         // Parámetros específicos del método
  },

  // Salida
  outputs: {
    root: number,              // Raíz/extremo encontrado
    iterations: Array<Object>, // Datos de cada iteración
    converged: boolean,        // Indicador de convergencia
    error: number,             // Error final
    message: string            // Mensaje descriptivo
  }
}
```

### Diferenciación Numérica

Para métodos que requieren derivadas:

```javascript
// Primera derivada (diferencias centrales)
f'(x) ≈ (f(x+h) - f(x-h)) / (2h)

// Segunda derivada
f''(x) ≈ (f(x+h) - 2f(x) + f(x-h)) / h²
```

Paso por defecto: `h = 1e-5`

## 📈 Ejemplos Prácticos

### Encontrar raíz: sin(x) = 0.5

**Método**: Bisección
- **Intervalo**: [-1, 1]
- **Tolerancia**: 0.001
- **Resultado**: x ≈ 0.5236 (π/6)

### Encontrar mínimo: x² - 4x + 3

**Método**: Newton (Extremos)
- **Aproximación inicial**: x₀ = 2.5
- **Tolerancia**: 0.001
- **Resultado**: x = 2 (con valor mínimo = -1)

### Buscar máximo: e^(-x²) · cos(x)

**Método**: Razón Dorada
- **Intervalo**: [-π, π]
- **Tolerancia**: 0.001
- **Resultado**: Máximo encontrado

## 🔧 Arquitectura Técnica

### Stack Tecnológico
- **React 19+**: Framework UI
- **Vite**: Bundler y dev server
- **Canvas API**: Renderizado de gráficas
- **CSS3**: Estilos con variables y gradientes
- **JavaScript ES6+**: Lógica modular

### Características de Programación
- **Modularidad**: Métodos separados, componentes reutilizables
- **Reactividad**: React hooks para estado y efectos
- **Seguridad**: Evaluación segura de funciones con `Function` constructor
- **Performance**: Renderizado optimizado, memoization donde sea necesario

## 📝 Convenciones de Nombrado

- **Métodos**: camelCase (`bisection`, `newtonRaphson`)
- **Componentes React**: PascalCase (`MethodSelector`, `GraphicsPanel`)
- **Constantes**: UPPER_SNAKE_CASE (`METHODS.BISECTION`)
- **Estilos CSS**: kebab-case (`.method-selector`, `.flip-card`)

## 🆘 Troubleshooting

### Error: "Paréntesis desbalanceados"
- Verifica que todos los paréntesis estén cerrados
- Usa la barra de símbolos para insertar funciones correctamente

### La gráfica no se renderiza
- Asegúrate de que la función sea válida
- Verifica que el rango de valores sea apropiado
- Comprueba la consola del navegador para errores

### Convergencia no alcanzada
- Aumenta el máximo de iteraciones
- Reduce la tolerancia (aunque puede tardar más)
- Verifica que la aproximación inicial sea cercana a la solución

### Error en el navegador
- Limpia el caché (Ctrl+Shift+Delete)
- Reinicia el servidor de desarrollo
- Verifica que Node.js esté actualizado

## 📚 Referencias Matemáticas

- **Bisección**: O(log₂(b-a)/ε) iteraciones
- **Newton-Raphson**: Convergencia cuadrática
- **Razón Dorada**: φ = (√5 - 1)/2 ≈ 0.618

## 🤝 Contribuciones Futuras

- [ ] Gráficas 3D para búsqueda aleatoria multidimensional
- [ ] Método de gradiente descendente
- [ ] Métodos genéticos/evolutivos
- [ ] Optimización con restricciones
- [ ] Exportar resultados a CSV/PDF
- [ ] Comparar múltiples métodos
- [ ] Temas personalizables

## 📄 Licencia

Este proyecto es de código abierto con fines educativos.

---

**OptiSarai v1.0** • Plataforma educativa de métodos numéricos de optimización
