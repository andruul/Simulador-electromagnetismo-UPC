# Documento Maestro de Sustentación y Adelanto — Simulador de Electromagnetismo UPC

> **Uso de este documento:** Contiene **los 14 puntos oficiales** exigidos para la sustentación del viernes, ampliados con ejemplos numéricos verificados, guion para el **adelanto de mañana**, reparto de exposición para todo el equipo y respuestas a preguntas difíciles del jurado.

---

## Guía Rápida para el Adelanto de Mañana (5–7 minutos)

Si mañana debes mostrar un **adelanto funcional**, sigue este orden directo:
1. **Contexto (30 s):** Presentar el título, el problema (campos invisibles en 3D y falta de rigor SI en simuladores comunes) y el objetivo.
2. **Demostración en vivo (3 min):** Abrir https://simulador-electromagnetismo-upc.vercel.app y mostrar:
   - **Sala 1 (Electrostática):** Mover una carga y enseñar el **Multímetro Digital SI** ($|\vec{E}|$, $V$, $\theta$).
   - **Sala 4 (Magnetostática):** Arrastrar la **Curva Amperiana** para mostrar $\oint \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{enc}}$.
   - **Sala 5 (Lorentz 3D):** Hacer clic en una partícula para abrir su **Inspector** (cambiar rapidez $|\vec{v}|$ y ángulo $\theta$ respecto a $\vec{B}$), mostrar el **Gizmo 3D (`X, Y, Z / î, ĵ, k̂`)** y el **Boris Pusher**.
   - **Sala 6 (Faraday-Lenz):** Mover el imán y mostrar cómo la bombilla y el osciloscopio solo responden cuando hay **variación de flujo** ($d\Phi_B/dt \neq 0$).
3. **Respaldo técnico (1 min):** Mencionar que el motor físico está separado de la interfaz (`src/fisica/`), validado con **120 pruebas unitarias automatizadas** (`vitest`) y que genera una **Ficha de Evidencia** con membrete UPC.

---

## 1. Título del Proyecto, Integrantes y Programa

- **Título del Proyecto:** *Estación Interactiva de Física Computacional para la Visualización y Simulación Numérica de Fenómenos Electromagnéticos en el Sistema Internacional (SI)* (**Simulador de Electromagnetismo UPC**).
- **Institución:** Universidad Popular del Cesar (UPC) — Sede Valledupar, Cesar, Colombia.
- **Facultad / Departamento:** Facultad de Ingenierías y Tecnologías — Departamento de Física.
- **Programa Académico:** *(Completar: ej. Ingeniería de Sistemas / Ingeniería Electrónica)*.
- **Asignatura:** Física Electromagnética / Electromagnetismo.
- **Integrantes del Equipo:**
  1. **Andrés Felipe López** *(Completar código)*
  2. *(Integrante 2 — Completar nombre y código)*
  3. *(Integrante 3 — Completar nombre y código)*
- **Enlace de Producción en Línea:** https://simulador-electromagnetismo-upc.vercel.app

### Reparto sugerido para que TODOS participen en la sustentación
- **Integrante 1:** Puntos **1 a 5** (Presentación, Introducción, Problema, Justificación y Objetivos) + demostración de **Salas 1 y 2**.
- **Integrante 2:** Puntos **6 a 9** (Fundamentación Teórica, Matemática, Diseño/Materiales y Metodología) + demostración de **Salas 3 y 4**.
- **Integrante 3:** Puntos **10 a 14** (Principio de Funcionamiento, Análisis de Resultados, Aplicaciones, Conclusiones y Referencias) + demostración de **Salas 5 y 6** + Ficha de Evidencia UPC.

---

## 2. Introducción

El electromagnetismo es una de las ramas más importantes de la física clásica y la base de la ingeniería eléctrica, electrónica, de telecomunicaciones y de sistemas de potencia. Sin embargo, su comprensión presenta un desafío pedagógico histórico: los campos eléctricos ($\vec{E}$), campos magnéticos ($\vec{B}$), potenciales escalares ($V$) y flujos ($\Phi$) son **magnitudes vectoriales y escalares invisibles** que evolucionan en el espacio tridimensional.

Este proyecto presenta el **Simulador de Electromagnetismo UPC**, una estación interactiva de física computacional desarrollada para transformar ecuaciones diferenciales e integrales en laboratorios visuales en tiempo real, operando rigurosamente bajo el **Sistema Internacional de Unidades (SI)**. El sistema integra **6 salas experimentales** (Electrostática 2D, Ley de Gauss 2D/3D, Capacitancia y Redes, Magnetostática y Ampère, Dinámica de Lorentz 3D e Inducción de Faraday-Lenz), equipadas con instrumentos de medición virtuales (multímetro, magnetómetro, voltímetro, galvanómetro y osciloscopio) y generación automática de reportes de laboratorio.

---

## 3. Planteamiento del Problema

En el proceso de enseñanza-aprendizaje del electromagnetismo universitario se evidencian tres problemáticas concretas:

1. **Dificultad de abstracción espacial:** Las gráficas estáticas en tablero o libros no permiten observar cómo se deforman las líneas de campo, las curvas equipotenciales o las órbitas helicoidales en 3D al variar una carga, una corriente o un ángulo de incidencia.
2. **Limitaciones de infraestructura en laboratorios físicos:** Experimentos como visualizar el flujo eléctrico neto a través de superficies cerradas, confinar partículas en una botella magnética o medir el campo de un dipolo en movimiento requieren equipos costosos, de alto mantenimiento o imposibles de observar a simple vista.
3. **Falta de rigor numérico en simuladores convencionales:** Muchos simuladores educativos utilizan escalas arbitrarias sin unidades SI o métodos de integración simples (como Euler explícito) que introducen energía artificial, haciendo que las órbitas magnéticas crezcan sin control y contradigan la física real.

**Pregunta problema:** *¿Cómo diseñar e implementar una estación computacional interactiva, accesible desde navegador y escritorio, que modele con precisión numérica en el Sistema Internacional (SI) las leyes fundamentales del electromagnetismo y permita su verificación experimental?*

---

## 4. Justificación

- **Pertinencia académica:** Responde directamente a las necesidades de los estudiantes de ingeniería de la UPC, ofreciendo **Modo Exploración** (para construir intuición física) y **Modo Medición (SI)** (para obtener datos cuantitativos exactos en prácticas de laboratorio), además de exportar una **Ficha de Evidencia** con membrete institucional.
- **Rigor científico:** El motor matemático (`src/fisica/`) está completamente desacoplado de la interfaz gráfica y verificado con **120 pruebas automatizadas** (`vitest`), asegurando conservación de energía, convergencia numérica y cumplimiento exacto de las leyes de Maxwell en régimen cuasiestático y dinámico.
- **Accesibilidad y disponibilidad:** No requiere licencias ni hardware especializado; funciona en cualquier navegador web moderno, pantallas táctiles (`PointerEvents`) y computadores de escritorio (Electron), con atajos de teclado y paleta de alto contraste.

---

## 5. Objetivos

### Objetivo General
Desarrollar e implementar un simulador interactivo multi-sala de electromagnetismo con rigor matemático en el Sistema Internacional (SI), que permita visualizar, medir y verificar en tiempo real fenómenos electrostáticos, magnetostáticos, de dinámica de partículas y de inducción electromagnética.

### Objetivos Específicos
1. **Modelar matemáticamente** las leyes de Coulomb, Gauss (2D y 3D), Capacitancia con dieléctricos, Biot-Savart y Ampère, Fuerza de Lorentz 3D y Ley de Faraday-Lenz mediante integradores numéricos de alta precisión (RK4, Boris Pusher, Cuadratura de Gauss-Legendre y Fibonacci).
2. **Construir instrumentos virtuales de medición SI** (multímetro digital, sensor de flujo, voltímetro de dos puntas, brújula/magnetómetro, curva amperiana arrastrable, telemetría 3D y osciloscopio en vivo).
3. **Diseñar una interfaz clara y ergonómica** con modos *Exploración* y *Medición (SI)*, guía pedagógica paso a paso, buscador de temas, historial global de **Deshacer/Rehacer (`Ctrl+Z` / `Ctrl+Y`)** y exportación de **Fichas de Evidencia UPC**.
4. **Validar la exactitud física y estabilidad del software** mediante pruebas unitarias automatizadas, análisis estático de código y despliegue en producción.

---

## 6. Fundamentación Teórica

1. **Electrostática y Ley de Coulomb (Sala 1):** Toda carga puntual $q$ genera un campo eléctrico radial $\vec{E}$ y un potencial escalar $V$. Por el **Principio de Superposición**, el campo neto es la suma vectorial de los campos individuales. Las líneas de campo nacen en cargas positivas, terminan en negativas y cortan perpendicularmente a las curvas equipotenciales ($\vec{E} = -\nabla V$).
2. **Ley de Gauss y Teorema de la Divergencia (Sala 2):** El flujo eléctrico $\Phi_E$ que atraviesa cualquier superficie cerrada $S$ depende únicamente de la carga neta encerrada $Q_{\text{enc}}$, sin importar la forma ni el tamaño de $S$. En 3D, el Teorema de Gauss-Ostrogradski conecta el flujo superficial con la integral volumétrica de la divergencia $\nabla\cdot\vec{E}$.
3. **Capacitancia, Dieléctricos y Redes (Sala 3):** Un capacitor de placas paralelas almacena energía en el campo eléctrico entre sus placas. Al insertar un dieléctrico de constante $\kappa > 1$, los dipolos internos se alinean reduciendo el campo eléctrico efectivo y aumentando la capacitancia. Si la batería está conectada, $V$ permanece constante y aumenta $Q$; si está desconectada, $Q$ permanece constante y disminuye $V$.
4. **Magnetostática, Biot-Savart y Ley de Ampère (Sala 4):** Toda corriente eléctrica estacionaria $I$ genera un campo magnético $\vec{B}$ circular alrededor del conductor (regla de la mano derecha). La Ley de Ampère establece que la circulación cerrada $\oint_C \vec{B}\cdot d\vec{l}$ a lo largo de cualquier trayectoria cerrada $C$ es proporcional a la corriente neta encerrada $I_{\text{enc}}$; las corrientes exteriores a $C$ aportan circulación neta nula.
5. **Fuerza de Lorentz y Dinámica 3D (Sala 5):** Una partícula de carga $q$ y masa $m$ que se mueve con velocidad $\vec{v}$ en presencia de $\vec{E}$ y $\vec{B}$ experimenta la fuerza $\vec{F} = q(\vec{E} + \vec{v}\times\vec{B})$. Como $\vec{v}\times\vec{B}$ es siempre perpendicular a $\vec{v}$, el campo magnético **no realiza trabajo** ($W = 0$): no altera la rapidez $|\vec{v}|$ ni la energía cinética, solo curva la trayectoria generando un movimiento circular o helicoidal.
6. **Inducción Electromagnética de Faraday y Ley de Lenz (Sala 6):** Un campo magnético estático no genera corriente. Únicamente la **variación temporal del flujo magnético** ($d\Phi_B/dt$) a través de una bobina de $N$ espiras induce una fuerza electromotriz $\mathcal{E}$. La Ley de Lenz indica que la corriente inducida se opone al cambio de flujo que la origina (signo negativo en la ecuación).

---

## 7. Fundamentación Matemática

### Constantes Físicas Utilizadas (SI)
- Permitividad eléctrica del vacío: $\varepsilon_0 = 8.854187817 \times 10^{-12}\ \text{F/m}$
- Permeabilidad magnética del vacío: $\mu_0 = 4\pi \times 10^{-7}\ \text{T}\cdot\text{m/A}$
- Constante de Coulomb: $k_e = \frac{1}{4\pi\varepsilon_0} \approx 8.98755 \times 10^9\ \text{N}\cdot\text{m}^2/\text{C}^2$

### Ecuaciones, Magnitudes y Cálculos por Sala

| Sala | Ecuaciones Fundamentales | Magnitudes y Unidades (SI) | Ejemplo Numérico Verificado en el Simulador |
| :--- | :--- | :--- | :--- |
| **1. Electrostática** | $\vec{E} = \sum_i \frac{k_e q_i}{r_i^2}\hat{r}_i$, $\quad V = \sum_i \frac{k_e q_i}{r_i}$ | $E$ ($\text{N/C}$), $V$ ($\text{V}$), $q$ ($\mu\text{C}$), $r$ ($\text{m}$, $100\text{ px}=1\text{ m}$) | Carga $q = 1\ \mu\text{C}$ a $r = 1.00\text{ m}$ produce $E \approx 8987.55\ \text{N/C}$. |
| **2. Ley de Gauss** | $\Phi_E = \oint_S \vec{E}\cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0} = \iiint_V (\nabla\cdot\vec{E})\,dV$ | $\Phi_E$ ($\text{N}\cdot\text{m}^2/\text{C}$), $Q_{\text{enc}}$ ($\text{C}$), $\nabla\cdot\vec{E}$ ($\text{N}/(\text{C}\cdot\text{m})$) | Carga de $1\ \text{nC}$ encerrada produce $\Phi_E = 10^{-9}/\varepsilon_0 \approx 112.94\ \text{N}\cdot\text{m}^2/\text{C}$. |
| **3. Capacitancia** | $C = \kappa_{\text{ef}}\varepsilon_0\frac{A}{d}\cdot f_{\text{Kirchhoff}}$, $\quad U = \frac{1}{2}CV^2$ | $C$ ($\text{pF}$), $Q$ ($\text{pC}$), $V$ ($\text{V}$), $U$ ($\text{pJ}$), $E$ ($\text{V/m}$) | Con $A=200\text{ mm}^2$, $d=5\text{ mm}$, $\kappa=1$: $C_0 \approx 0.354\text{ pF}$ (+ corrección de borde). |
| **4. Magnetostática** | $\vec{B} = \frac{\mu_0 I}{2\pi r}\hat{\theta}$, $\quad \oint_C \vec{B}\cdot d\vec{l} = \mu_0 I_{\text{enc}}$ | $B$ ($\mu\text{T}$), $I$ ($\text{A}$), $\oint \vec{B}\cdot d\vec{l}$ ($\text{T}\cdot\text{m}$) | Hilo con $I = 5\text{ A}$ a $r = 0.5\text{ m}$ produce $B = 2.00\ \mu\text{T}$. |
| **5. Lorentz 3D** | $\vec{F} = q(\vec{E} + \vec{v}\times\vec{B})$, $\quad r_L = \frac{mv_\perp}{|q|B}$, $\quad f_c = \frac{|q|B}{2\pi m}$ | $F$ ($\text{N}$), $v$ ($\text{m/s}$), $E_k$ ($\text{J}$), $r_L$ ($\text{m}$), $f_c$ ($\text{Hz}$) | Con $q=1\text{ C}, m=1\text{ kg}, v_\perp=2.5\text{ m/s}, B_z=2\text{ T}$: $r_L = 1.25\text{ m}$, $f_c = 0.32\text{ Hz}$. |
| **6. Faraday-Lenz** | $\Phi_B = \iint \vec{B}_{\text{dip}}\cdot d\vec{A}$, $\quad \mathcal{E} = -N\frac{d\Phi_B}{dt}$, $\quad P = I^2R$ | $\Phi_B$ ($\text{Wb}$), $\mathcal{E}$ ($\text{V}$), $I$ ($\text{A}$), $P$ ($\text{W}$) | Si el imán está quieto ($d\Phi_B/dt = 0$), entonces $\mathcal{E} = 0\ \text{V}$ e $I = 0\ \text{A}$. |

---

## 8. Materiales y Diseño del Dispositivo (Arquitectura Software)

Al ser un simulador computacional, los materiales corresponden al stack de ingeniería de software y su arquitectura modular:

- **Lenguaje y Framework:** TypeScript + React 19 + Vite (con carga diferida `React.lazy` por sala).
- **Motor Gráfico:** HTML5 Canvas 2D (`devicePixelRatio`) para Salas 1, 2 (2D), 3, 4 y 6; y **Three.js / WebGL** (`OrbitControls`, `Raycaster`) para Sala 2 (3D) y Sala 5 (Lorentz 3D).
- **Interfaz y Accesibilidad:** Tailwind CSS en paleta **marfil (`#FAF7F2`), arena (`#EDE8DF`) y verde salvia (`#2D7A64`)** de alto contraste, soporte táctil universal (`PointerEvents`) y atajos de teclado.
- **Calidad y Despliegue:** `oxlint` (análisis estático), `Vitest` (120 pruebas unitarias), **Vercel** (web en producción) y **Electron** (escritorio).

### Organización del Código (`src/`)
- `src/fisica/`: 7 módulos matemáticos puros sin dependencias de UI (`electrostatica.ts`, `gauss.ts`, `gauss3d.ts`, `capacitancia.ts`, `biotsavart.ts`, `lorentz.ts`, `faraday.ts`).
- `src/salas/`: 6 carpetas de laboratorio (`sala1_electrostatica/` a `sala6_faraday/`), incluyendo en Sala 5 `VisorLorentz3D.tsx`, `InspectorParticula.tsx`, `GizmoOrientacion3D.tsx` y `TelemetriaLorentz.tsx`.
- `src/interfaz/` y `src/ganchos/`: barra superior con **Deshacer/Rehacer (`useHistorialGlobal.ts`)**, guía pedagógica, panel de controles, persistencia en URL/`localStorage` y generador de **Ficha de Evidencia UPC**.

---

## 9. Metodología

El proyecto se ejecutó en 5 etapas iterativas:
1. **Modelado físico-matemático:** Implementación de cada ley en `src/fisica/` en unidades SI, eligiendo métodos numéricos estables (RK4 de 4.º orden, integrador simpléctico de Boris, cuadratura de Gauss-Legendre de 32 nodos y malla de Fibonacci).
2. **Verificación unitaria:** Construcción de `120` pruebas automatizadas para validar casos analíticos exactos y conservación de energía.
3. **Desarrollo de visores e instrumentos:** Creación de los lienzos 2D y escenas 3D con sondas arrastrables, multímetro, voltímetro, brújula, curva amperiana y osciloscopio.
4. **Mejora de experiencia de usuario:** Adición de modos *Exploración* y *Medición (SI)*, selección individual 3D de partículas con ajuste de ángulo $(\theta, \phi)$ y botón *Aplicar cambios*, Gizmo 3D (`X, Y, Z / î, ĵ, k̂`) y Deshacer/Rehacer global.
5. **Optimización y despliegue:** Reducción del paquete inicial en 70 %, verificación (`0` errores de lint, `120/120` pruebas) y publicación continua en GitHub y Vercel.

---

## 10. Principio de Funcionamiento

El simulador opera bajo un ciclo continuo de **Entrada → Cómputo Físico (SI) → Renderizado y Telemetría** a 60 FPS:
1. **Entrada:** El usuario manipula cargas, imanes, curvas amperianas o deslizadores, o hace clic sobre una partícula en 3D.
2. **Cómputo físico:** El motor en `src/fisica/` resuelve las ecuaciones correspondientes. En **Sala 5**, el **Boris Pusher** trabaja con un acumulador de paso fijo real ($\Delta t \in [0.005, 0.150]\ \text{s}$) dentro de una cámara de vacío de `60×44×60 m`, dividiendo cada paso en medio impulso eléctrico, rotación magnética exacta y segundo medio impulso eléctrico.
3. **Visualización y medición:** Los resultados se dibujan en pantalla (mapas bilineales, vectores $\vec{E}, \vec{B}, \vec{v}, \vec{F}$, estelas de 750 puntos, osciloscopio) y se muestran en tiempo real en los paneles de telemetría.

---

## 11. Análisis y Discusión de Resultados

Las pruebas ejecutadas demuestran la validez numérica y física del simulador:
- **Conservación de energía en Lorentz 3D (20 pruebas):** Con $E=0$ y $B_z=2.0\ \text{T}$, tras $201\,000$ iteraciones del integrador de Boris, la variación de rapidez es $\Delta v/v \approx 1.1\times 10^{-13}$ (precisión de máquina). Además, la normalización vectorial garantiza rapidez exacta (`5.00 m/s` cuando se fija $5.0\ \text{m/s}$).
- **Ley de Ampère y Biot-Savart (12 pruebas):** La circulación cerrada $\oint_C \vec{B}\cdot d\vec{l}$ en 256 nodos coincide con $\mu_0 I_{\text{enc}}$, comprobando que corrientes fuera del lazo no alteran la integral neta.
- **Ley de Gauss 2D/3D (20 pruebas) y Capacitancia (16 pruebas):** Verificación exacta de flujo vs. divergencia volumétrica y comportamiento de redes serie/paralelo con corrección de borde de Kirchhoff.
- **Inducción de Faraday-Lenz (29 pruebas):** Cuadratura de Gauss-Legendre de 32 nodos con error $< 0.06\%$ y respuesta nula verificada cuando el imán está en reposo.
- **Suite total:** **120 / 120 pruebas aprobadas** (`9` archivos de prueba), `0` advertencias en `oxlint` y compilación de producción limpia.

---

## 12. Aplicaciones

- **Espectrometría de masas y aceleradores de partículas (Sala 5):** El *Filtro de Wien* ($v = E/B$) y el *Ciclotrón* se emplean en análisis químico, datación y radioterapia con protones.
- **Confinamiento magnético de plasmas (Sala 5):** La *Botella Magnética* modela el principio de los reactores de fusión (*Tokamak*) y de los cinturones de Van Allen.
- **Electrónica de potencia y almacenamiento (Sala 3):** Diseño de bancos de capacitores, selección de dieléctricos y sensores capacitivos.
- **Generación eléctrica y transporte (Sala 6):** Alternadores hidroeléctricos/eólicos, transformadores, frenado magnético en trenes y carga inalámbrica.
- **Instrumentación y blindaje (Salas 1, 2 y 4):** Jaulas de Faraday, pinzas amperimétricas y electroimanes industriales.

---

## 13. Conclusiones

1. Se desarrolló una estación virtual de electromagnetismo con **6 salas interactivas** en el Sistema Internacional (SI), facilitando la comprensión visual y cuantitativa de fenómenos invisibles.
2. La arquitectura modular que separa el motor matemático (`src/fisica/`) de la interfaz permitió validar **120 pruebas automatizadas** con precisión de máquina en integradores como Boris Pusher, RK4 y Gauss-Legendre.
3. La integración de instrumentos virtuales SI, edición individual de partículas 3D, Deshacer/Rehacer global y generación de Fichas de Evidencia UPC consolida al proyecto como una herramienta robusta para la docencia e ingeniería.

---

## 14. Referencias Bibliográficas (Formato APA / IEEE)

1. Serway, R. A., & Jewett, J. W. (2018). *Física para ciencias e ingeniería con física moderna* (Vol. 2, 10.ª ed.). Cengage Learning.
2. Griffiths, D. J. (2017). *Introduction to Electrodynamics* (4th ed.). Cambridge University Press.
3. Halliday, D., Resnick, R., & Walker, J. (2014). *Fundamentos de Física* (Vol. 2, 10.ª ed.). Wiley.
4. Purcell, E. M., & Morin, D. J. (2013). *Electricity and Magnetism* (3rd ed.). Cambridge University Press.
5. Boris, J. P. (1970). Relativistic plasma simulation-optimization of a hybrid code. *Proceedings of the Fourth Conference on Numerical Simulation of Plasmas*, Naval Research Laboratory, Washington, D.C., pp. 3–67.
6. Press, W. H., Teukolsky, S. A., Vetterling, W. T., & Flannery, B. P. (2007). *Numerical Recipes: The Art of Scientific Computing* (3rd ed.). Cambridge University Press.
7. Three.js Contributors. (2025). *Three.js — JavaScript 3D Library Documentation*. https://threejs.org/docs/

---

## Preguntas Difíciles del Jurado y Cómo Responderlas

1. ***"¿Por qué usaron el integrador de Boris y no Euler o RK4 en la Sala 5?"***
   - *Respuesta:* Euler gana energía artificialmente en campos magnéticos y hace crecer el radio de Larmor. Boris es un integrador **simpléctico** diseñado específicamente para física de plasmas: conserva la energía cinética a precisión de máquina ($\Delta v/v \approx 10^{-13}$) incluso tras cientos de miles de pasos.
2. ***"¿Cómo demuestran que el simulador no es solo una animación sino que cumple las leyes físicas?"***
   - *Respuesta:* Porque todo el cálculo reside en módulos matemáticos puros (`src/fisica/`) en unidades SI reales, verificados por **120 pruebas unitarias automatizadas** (`npm test`) que comparan los resultados numéricos contra soluciones analíticas exactas.
3. ***"¿Por qué el imán quieto en la Sala 6 no enciende la bombilla?"***
   - *Respuesta:* Porque la Ley de Faraday establece $\mathcal{E} = -N\,d\Phi_B/dt$. Si el imán no se mueve, el flujo $\Phi_B$ es constante, su derivada temporal es cero y no hay fuerza electromotriz inducida.
