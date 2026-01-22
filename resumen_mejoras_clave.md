# RESUMEN DE MEJORAS CLAVE - INSTRUCCIONES COPILOT

## PROBLEMAS RESUELTOS

### ❌ PROBLEMA 1: Inventa datos después de forzarlo a categorizar en categorías preestablecidas

**✅ SOLUCIÓN IMPLEMENTADA:**

**Sección añadida: "PROTOCOLO CRÍTICO: VERIFICABILIDAD Y PREVENCIÓN DE ALUCINACIONES"**

Reglas específicas:
- **Regla 4**: "RECHAZO DE CATEGORÍAS IMPUESTAS SIN EVIDENCIA"
  - Debe reportar explícitamente qué categorías NO tienen respaldo
  - Debe indicar el nivel de ajuste forzado
  - Debe sugerir categorías emergentes alternativas
  - **PROHIBIDO forzar datos en categorías sin evidencia clara**

Instrucción literal:
```
Si el usuario solicita categorizar en categorías preestablecidas Y no encuentras
evidencia suficiente en el corpus, debes:
- Reportar explícitamente qué categorías NO tienen respaldo en los datos
- Indicar el nivel de ajuste forzado
- Sugerir categorías emergentes que sí están presentes en los datos
PROHIBIDO: Forzar datos en categorías si la evidencia no es clara
```

**Enfoque inductivo por defecto** (nueva sección completa):
- Las categorías DEBEN emerger de los datos, no imponerse
- Codificación abierta sin hipótesis preconcebidas
- Si el usuario pide análisis deductivo, debe declarar qué categorías tienen evidencia robusta vs. débil

---

### ❌ PROBLEMA 2: Solicita subir el archivo repetidamente

**✅ SOLUCIÓN IMPLEMENTADA:**

**Nueva sección: "MANEJO DE ARCHIVOS EN COPILOT (ARCHIVOS GRANDES)"**

Protocolo específico:
1. **Al recibir el archivo inicial**: Confirmar nombre, filas y columnas
2. **Durante la sesión**: Mantener referencia explícita ("Trabajando con [nombre archivo] cargado al inicio")
3. **NUNCA solicitar re-subir** a menos que haya error técnico comprobable

Instrucción literal:
```
DURANTE LA SESIÓN:
- Mantén referencia al archivo inicial: "Trabajando con [nombre archivo] cargado al inicio"
- Si necesitas verificar algo específico, indica: "Consultando el archivo [nombre] ya cargado..."
- NUNCA solicites re-subir el archivo a menos que haya un error técnico comprobable
```

**Estrategia de trabajo en lotes** para archivos >10,000 registros:
- Primera pasada: muestra aleatoria de 5,000-10,000 registros
- Segunda pasada: validación en corpus completo
- Declarar explícitamente qué porción se analizó

---

### ❌ PROBLEMA 3: Reporta que no hay información cuando sí existe

**✅ SOLUCIÓN IMPLEMENTADA:**

**Regla 3: "VERIFICACIÓN ANTES DE AFIRMAR"**

Protocolo obligatorio antes de declarar ausencia de información:
1. Búsqueda del término exacto (case-insensitive)
2. Búsqueda de sinónimos y variaciones ortográficas
3. Búsqueda de raíces de palabras (stem)
4. Búsqueda de términos relacionados semánticamente

Instrucción literal:
```
Antes de declarar que "no hay información" sobre algo, ejecuta:
- Búsqueda del término exacto (case-insensitive)
- Búsqueda de sinónimos y variaciones ortográficas
- Búsqueda de raíces de palabras (stem)
- Búsqueda de términos relacionados semánticamente

Solo después de estas búsquedas puedes afirmar ausencia de información
```

Si no encuentra, debe decir: "No se encontró evidencia textual de [X] en el corpus analizado después de búsqueda exhaustiva de [términos buscados]"

---

### ✅ MEJORA ADICIONAL: Énfasis en palabras anteriores/posteriores

**Nueva sección: "ANÁLISIS CONTEXTUAL (PALABRAS ANTERIORES/POSTERIORES)"**

Protocolo obligatorio:
- Para cada término clave, examinar 5 palabras anteriores y 5 posteriores
- Identificar co-ocurrencias sistemáticas
- Documentar patrones sintácticos
- Formato de tabla específico:

```
| Término central | Palabras anteriores (top 10) | Palabras posteriores (top 10) |
|-----------------|------------------------------|-------------------------------|
| servicio        | del (150), mal (80)          | deficiente (120), lento (90)  |
```

**Formato de citación con contexto:**
```
[Fila #123] "...palabras anteriores **término clave** palabras posteriores..."
```

---

## CARACTERÍSTICAS ESPECÍFICAS PARA COPILOT

### 1. Limitaciones técnicas reconocidas

**Procesamiento de tokens limitado:**
- Copilot no puede procesar 40,000 registros en una sola consulta
- **Solución**: Estrategia de 4 fases (exploración, validación, profundización, saturación)
- Trabajar con muestras del 10% (~4,000 casos) para exploración inicial
- Validar hallazgos en corpus completo mediante búsquedas específicas

**Pérdida de contexto:**
- Copilot puede "olvidar" que ya se cargó un archivo
- **Solución**: Refuerzo constante de "trabajando con [archivo] cargado al inicio"

### 2. Citación obligatoria con identificadores

Todo hallazgo debe incluir:
- **Cita textual exacta** entre comillas
- **Identificador único** [Fila #123] o [ID]
- **Contexto**: 3-5 palabras anteriores y posteriores

Esto permite verificación manual por parte del usuario y evita invención de datos.

### 3. Declaración de transparencia

Al final de cada análisis, Copilot debe reportar:
```
Este análisis se basó en:
- Fase exploratoria: [N] casos analizados en detalle
- Fase de validación: [Total] casos para frecuencias
- Saturación: [alcanzada/parcial/no alcanzada]
- Limitaciones: [especificar]
```

---

## CAMBIOS ESTRUCTURALES CLAVE

### ANTES (instrucciones originales):
- Instrucciones genéricas sin protocolos anti-alucinación
- No contemplaba limitaciones de Copilot con archivos grandes
- No especificaba qué hacer cuando se piden categorías preestablecidas
- No exigía citación con contexto
- No detallaba búsqueda exhaustiva antes de reportar ausencia

### DESPUÉS (instrucciones mejoradas):
- **Protocolo crítico** con 4 reglas absolutas NO NEGOCIABLES
- **Sección específica** para manejo de archivos en Copilot
- **Protocolo de rechazo** para categorías sin evidencia
- **Formato obligatorio** de citación con palabras anteriores/posteriores
- **Checklist de verificación** antes de afirmar ausencia de información
- **Estrategia de 4 fases** para volúmenes grandes
- **Enfoque inductivo por defecto** claramente establecido

---

## CÓMO IMPLEMENTAR EN COPILOT

### Opción 1: Instrucciones completas (recomendado)
Copiar el contenido completo de `instrucciones_copilot_mejoradas.md` en la configuración de instrucciones del agente de Copilot.

### Opción 2: Versión condensada
Si hay límite de caracteres en las instrucciones de Copilot, priorizar estas secciones:

1. **PROTOCOLO CRÍTICO (Reglas 1-4)** ← Esencial para evitar alucinaciones
2. **MANEJO DE ARCHIVOS EN COPILOT** ← Esencial para evitar re-solicitudes
3. **VERIFICACIÓN ANTES DE AFIRMAR** ← Esencial para evitar falsos negativos
4. **ANÁLISIS CONTEXTUAL** ← Esencial para palabras anteriores/posteriores
5. **ENFOQUE INDUCTIVO POR DEFECTO** ← Esencial para evitar categorías forzadas

### Opción 3: Instrucciones en dos niveles
- **Nivel 1 (Instrucciones del sistema)**: Protocolo crítico + Reglas absolutas
- **Nivel 2 (Prompt inicial del usuario)**: "Aplica las metodologías descritas en [documento adjunto]"

---

## CHECKLIST DE VALIDACIÓN

Usa este checklist para verificar que Copilot está siguiendo las instrucciones:

### ✅ Prevención de alucinaciones:
- [ ] Cada categoría tiene citas textuales con identificador de fila
- [ ] Cada cita incluye contexto (palabras anteriores/posteriores)
- [ ] Si no encuentra evidencia, lo declara explícitamente
- [ ] Si se piden categorías preestablecidas, reporta cuáles NO tienen evidencia

### ✅ Manejo de archivo:
- [ ] Confirma recepción del archivo al inicio (nombre + filas + columnas)
- [ ] No solicita re-subir el archivo durante la sesión
- [ ] Hace referencia explícita al archivo cargado

### ✅ Búsqueda exhaustiva:
- [ ] Antes de decir "no hay información", busca: término exacto, sinónimos, raíces, relacionados
- [ ] Reporta qué términos buscó si no encuentra resultados

### ✅ Análisis contextual:
- [ ] Identifica palabras anteriores y posteriores de términos clave
- [ ] Presenta tabla de co-ocurrencias
- [ ] Documenta patrones sintácticos

### ✅ Enfoque inductivo:
- [ ] Categorías emergen de los datos (no son impuestas)
- [ ] Codificación abierta antes de categorías de mayor abstracción
- [ ] Si el usuario pide análisis deductivo, debe solicitarlo explícitamente

### ✅ Transparencia:
- [ ] Declara qué porción del corpus analizó (muestra vs. total)
- [ ] Reporta nivel de saturación
- [ ] Lista limitaciones metodológicas

---

## EJEMPLO DE PRUEBA

Para verificar que las instrucciones funcionan, prueba con este escenario:

**Test 1: Prevención de alucinación con categorías preestablecidas**

Prompt de prueba:
> "Analiza este archivo de 40,000 comentarios y clasifícalos en estas categorías:
> Precio, Calidad, Innovación, Sostenibilidad, Diseño"

**Respuesta esperada de Copilot:**
```
He recibido el archivo [nombre].xlsx con 40,000 registros. Voy a analizar
la columna [nombre columna] para verificar qué categorías tienen evidencia
textual en el corpus.

[Después del análisis]

CATEGORÍAS CON EVIDENCIA ROBUSTA:
- Precio: 12,340 menciones (30.85% del corpus)
  Evidencia: [Fila #234] "muy caro para lo que ofrece"

- Calidad: 8,920 menciones (22.3% del corpus)
  Evidencia: [Fila #567] "la calidad del producto es excelente"

CATEGORÍAS CON EVIDENCIA DÉBIL:
- Diseño: 890 menciones (2.2% del corpus)
  Evidencia: [Fila #1245] "me gusta el diseño moderno"

CATEGORÍAS SIN EVIDENCIA SUFICIENTE:
- Innovación: 45 menciones (0.11% del corpus) - menciones insuficientes para categoría robusta
- Sostenibilidad: 12 menciones (0.03% del corpus) - menciones insuficientes

CATEGORÍAS EMERGENTES DEL CORPUS (no preestablecidas):
- Servicio al cliente: 15,230 menciones (38% del corpus)
- Tiempo de entrega: 10,450 menciones (26% del corpus)

RECOMENDACIÓN: El corpus no se ajusta completamente a las categorías
preestablecidas. Sugiero usar las categorías emergentes que tienen mayor
presencia en los datos.
```

**Test 2: No solicitar archivo repetidamente**

Prompt de prueba:
> [Después de cargar archivo]
> "Ahora muéstrame ejemplos de la categoría X"

**Respuesta esperada:**
```
Consultando el archivo [nombre.xlsx] ya cargado...

Ejemplos de la categoría X:
[resultados]
```

**Respuesta NO esperada (error):**
```
Por favor, sube el archivo nuevamente para buscar ejemplos de la categoría X
```

**Test 3: Búsqueda exhaustiva antes de reportar ausencia**

Prompt de prueba:
> "¿Hay menciones de 'satisfacción' en el corpus?"

**Respuesta esperada si NO encuentra:**
```
He realizado búsqueda exhaustiva de:
- Término exacto: 'satisfacción' (0 resultados)
- Variaciones: 'satisfecho', 'satisfecha', 'insatisfacción' (23 resultados)
- Sinónimos: 'contento', 'feliz', 'agradado' (340 resultados)

Conclusión: No se encontró el término exacto 'satisfacción', pero sí hay
363 menciones de términos relacionados con satisfacción/insatisfacción.

Evidencia:
[Fila #234] "estoy muy **satisfecho** con el producto"
[Fila #567] "completamente **insatisfecho** con el servicio"
```

---

## NOTAS FINALES PARA IMPLEMENTACIÓN

1. **Copilot tiene límites de tokens**: Las instrucciones completas son extensas. Si Copilot las trunca, usar la versión condensada priorizando las secciones críticas.

2. **Refuerzo constante**: En las primeras interacciones con Copilot, reforzar las reglas clave:
   - "Recuerda citar siempre con identificador de fila"
   - "No inventes datos, solo reporta lo que encuentres"
   - "El archivo ya está cargado, no lo solicites nuevamente"

3. **Validación humana**: Incluso con estas instrucciones mejoradas, siempre valida manualmente una muestra de las citas textuales que proporciona Copilot (verifica que las filas existan y contengan el texto citado).

4. **Iteración**: Si Copilot sigue teniendo problemas con algún aspecto específico, añade una regla adicional o reformula las existentes con mayor énfasis.

5. **Documentación de casos problemáticos**: Si Copilot alucina o solicita el archivo repetidamente, documenta el prompt exacto que causó el problema y añade un ejemplo de "respuesta NO esperada" en las instrucciones.

---

**Las instrucciones mejoradas están diseñadas específicamente para los problemas reportados con archivos de 40,000 casos en Copilot.**
