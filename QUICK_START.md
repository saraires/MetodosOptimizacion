# OptiSarai - Guía Rápida de Inicio

## 🚀 Inicio Rápido

### 1. Instalación
```bash
cd MetodosOptimizacion
npm install
```

### 2. Ejecutar en Desarrollo
```bash
npm run dev
```
Abre http://localhost:5174 en tu navegador

### 3. Compilar para Producción
```bash
npm run build
npm run preview  # Para probar la build
```

## 📊 Métodos Disponibles

### Búsqueda de Raíces
| Método | Entrada | Características |
|--------|---------|-----------------|
| **Bisección** | f(x), a, b, ε | Robusto, garantizado |
| **Falsa Posición** | f(x), a, b, ε | Más rápido que bisección |
| **Trisección** | f(x), a, b, ε | Simple, lento |
| **Int. Cuadrática** | f(x), x₀, x₁, x₂, ε | Sin derivadas |
| **Newton-Raphson** | f(x), x₀, ε, iterMax | Rápido, requiere derivada |

### Optimización 1D
| Método | Entrada | Características |
|--------|---------|-----------------|
| **Newton** | f(x), x₀, ε, iterMax | Para extremos |
| **Razón Dorada** | f(x), a, b, ε | Para unimodales |

### Optimización Multidimensional
| Método | Entrada | Características |
|--------|---------|-----------------|
| **Búsqueda Aleatoria** | f(x,y), xa, xb, ya, yb, N | Muestreo aleatorio |

## 💡 Ejemplos de Funciones

```javascript
// Encuentra raíz de sen(x) = 0.5
sin(x) - 0.5
// Intervalo: [-π, 2π], Tolerancia: 0.001

// Encuentra mínimo de x² - 4x + 3
x^2 - 4*x + 3
// Aproximación inicial: 2.5

// Función más compleja
exp(-x) * cos(x) + sin(x)

// Función multidimensional (Búsqueda Aleatoria)
-(x^2 + y^2)  // Máximo negativo = mínimo positivo
```

## 🎮 Interfaz de Usuario

### Menú Principal
- Visualiza todos los métodos organizados por categoría
- Haz clic en una tarjeta para seleccionar el método

### Panel de Ejecución
1. **Función**: Ingresa la expresión matemática
   - Usa `x` como variable principal
   - Usa `x`, `y` para multidimensionales
   - Soporte completo de funciones matemáticas

2. **Parámetros**: Específicos para cada método
   - Campos dinámicos según el método
   - Validación automática

3. **Gráficas**: Lado derecho con flip-card
   - Función: Visualiza f(x) en el intervalo
   - Error: Convergencia logarítmica del error
   - Click en ↻ para intercambiar

4. **Tabla de Iteraciones**: Abajo
   - Todos los datos de cada iteración
   - Estadísticas resumidas

## ⌨️ Símbolos Matemáticos Disponibles

Haz clic en el botón `∑` para ver/insertar:
- **Trigonometría**: sin, cos, tan, asin, acos, atan
- **Hiperbólica**: sinh, cosh, tanh
- **Exponencial**: exp, e
- **Logaritmos**: log, log10, log2
- **Algebraica**: sqrt, abs, pot
- **Constantes**: pi, e

## 🐛 Troubleshooting

### Error: "Paréntesis desbalanceados"
✓ Usa la barra de símbolos para insertar funciones correctamente

### Gráfica en blanco
✓ Verifica que la función esté dentro del intervalo
✓ Aumenta/disminuye los límites

### No converge
✓ Aumenta iteraciones máximas
✓ Ajusta la tolerancia (más grande = menos estricto)
✓ Cambia la aproximación inicial

## 📁 Estructura de Archivos Clave

```
src/modules/
├── methods/          # Implementación de algoritmos
├── components/       # Componentes React
├── utils/            # Funciones utilitarias
└── styles/           # Estilos CSS
```

## 🔧 Comandos Disponibles

```bash
npm run dev      # Desarrollo con HMR
npm run build    # Build para producción
npm run preview  # Previsualización de build
npm run lint     # Verificar código
```

## ✨ Característica Especiales

### Flip-Card Animado
- Transición suave 3D entre gráficas
- Muestra función y error convergencia
- Intercambia en 0.6 segundos

### Editor de Funciones Avanzado
- Barra de símbolos matemáticos
- Validación en tiempo real
- Soporte para expresiones complejas

### Tabla Interactiva
- Scroll automático en resultados largos
- Estadísticas resumidas
- Formato científico para números pequeños

## 💾 Guardar Resultados

Los resultados están en la memoria del navegador durante la sesión.
Para persistencia, la estructura permite fácil export a JSON/CSV.

## 🎯 Próximas Mejoras

- [ ] Gráficas 3D para multidimensionales
- [ ] Exportar datos a CSV/PDF
- [ ] Comparación de métodos lado-a-lado
- [ ] Libreta de funciones guardadas
- [ ] Temas personalizables

---

**OptiSarai v1.0** | Desarrollado con React + Vite + Canvas
