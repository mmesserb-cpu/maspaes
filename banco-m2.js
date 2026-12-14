window.PAES_BANCO = {
  id: "m2",
  ejes: {
    N: "Números",
    AF: "Álgebra y funciones",
    GE: "Geometría",
    PE: "Probabilidad y estadística"
  },
  preguntas: [
    {
      eje: "N",
      hab: "Resolver problemas",
      q: "¿Cuál es el valor de log₃(27) + log₂(1/8)?",
      o: ["0", "6", "−1", "3"],
      c: 0,
      exp: "log₃(27) = 3 porque 3³ = 27; log₂(1/8) = −3 porque 2⁻³ = 1/8. Luego 3 + (−3) = 0."
    },
    {
      eje: "N",
      hab: "Argumentar",
      q: "Si log x = 2 y log y = 5 (en base 10), ¿cuál es el valor de log(x · y²)?",
      o: ["12", "50", "10", "27"],
      c: 0,
      exp: "log(x · y²) = log x + 2 log y = 2 + 2(5) = 12."
    },
    {
      eje: "N",
      hab: "Modelar",
      q: "Un capital de $200.000 se invierte al 5% de interés compuesto semestral. ¿Cuál expresión representa el monto tras 3 años?",
      o: ["200.000 · (1,05)³", "200.000 · (1,05)⁶", "200.000 · (1 + 0,05 · 6)", "200.000 · (1,10)³"],
      c: 1,
      exp: "En 3 años hay 6 semestres (períodos de capitalización), por lo que M = 200.000 · (1,05)⁶."
    },
    {
      eje: "N",
      hab: "Suficiencia de datos",
      q: "Se quiere conocer el valor numérico de log_a(b), con a > 1 y b > 0. Se sabe que: (1) a = 4; (2) b = a³.",
      o: [
        "(1) por sí sola",
        "(2) por sí sola",
        "Ambas juntas, (1) y (2)",
        "Se requiere información adicional"
      ],
      c: 1,
      exp: "Con (2), log_a(b) = log_a(a³) = 3, sin necesidad de conocer el valor específico de a."
    },
    {
      eje: "AF",
      hab: "Resolver problemas",
      q: "¿Para qué valor de k el sistema { 2x − 3y = 6 ; 4x − ky = 12 } tiene infinitas soluciones?",
      o: ["k = 3", "k = 6", "k = −6", "k = 12"],
      c: 1,
      exp: "Para que coincidan ambas rectas, los coeficientes deben ser proporcionales: 4/2 = k/3 = 12/6 = 2 → k = 6."
    },
    {
      eje: "AF",
      hab: "Representar",
      q: "Sea f(x) = log₂(x − 1). ¿Cuál es el dominio real de f?",
      o: ["x > 0", "x ≥ 1", "x > 1", "Todos los reales"],
      c: 2,
      exp: "El argumento de un logaritmo debe ser estrictamente positivo: x − 1 > 0 → x > 1."
    },
    {
      eje: "AF",
      hab: "Representar",
      q: "¿Cuál es el período y el rango de la función f(x) = 3 sen(x)?",
      o: ["Período 2π y rango [−3, 3]", "Período π y rango [−1, 1]", "Período 2π y rango [−1, 1]", "Período 6π y rango [−3, 3]"],
      c: 0,
      exp: "Como sen(x) varía entre −1 y 1 con período 2π, multiplicar por 3 amplía el rango a [−3, 3] y mantiene el período 2π."
    },
    {
      eje: "AF",
      hab: "Modelar",
      q: "Un fármaco se elimina del cuerpo reduciéndose a la mitad cada 4 horas. Si la dosis inicial es 80 mg, ¿cuántos mg quedan tras 12 horas?",
      o: ["20 mg", "10 mg", "5 mg", "40 mg"],
      c: 1,
      exp: "En 12 horas hay 12/4 = 3 períodos: 80 · (1/2)³ = 80 / 8 = 10 mg."
    },
    {
      eje: "GE",
      hab: "Resolver problemas",
      q: "En un triángulo rectángulo, un cateto mide 6 cm y la hipotenusa 10 cm. Si α es el ángulo opuesto al cateto de 6 cm, ¿cuánto vale cos(α)?",
      o: ["3/5", "4/5", "3/4", "5/4"],
      c: 1,
      exp: "Por Pitágoras, el cateto adyacente a α mide √(10² − 6²) = 8 cm. Entonces cos(α) = 8/10 = 4/5."
    },
    {
      eje: "GE",
      hab: "Resolver problemas",
      q: "Al aplicar una homotecia de razón k = −2 a un triángulo de área 12 cm², ¿cuál es el área del triángulo homotético?",
      o: ["−24 cm²", "24 cm²", "48 cm²", "6 cm²"],
      c: 2,
      exp: "Las áreas se multiplican por k² = (−2)² = 4. Área = 12 · 4 = 48 cm²."
    },
    {
      eje: "GE",
      hab: "Resolver problemas",
      q: "¿Cuál es el volumen de una esfera cuyo diámetro mide 6 cm?",
      o: ["36π cm³", "288π cm³", "108π cm³", "12π cm³"],
      c: 0,
      exp: "Si el diámetro es 6 cm, el radio es r = 3 cm. V = (4/3)πr³ = (4/3)π · 27 = 36π cm³."
    },
    {
      eje: "GE",
      hab: "Representar",
      q: "Una recta L₁ tiene ecuación y = −(1/2)x + 4. ¿Cuál de las siguientes rectas es perpendicular a L₁?",
      o: ["y = −(1/2)x − 1", "y = (1/2)x + 4", "y = 2x − 3", "y = −2x + 1"],
      c: 2,
      exp: "Dos rectas son perpendiculares si m₁ · m₂ = −1. Como (−1/2) · 2 = −1, la pendiente perpendicular es 2."
    },
    {
      eje: "PE",
      hab: "Resolver problemas",
      q: "¿De cuántas maneras distintas se pueden ordenar 4 libros diferentes en un estante?",
      o: ["12", "16", "24", "64"],
      c: 2,
      exp: "Permutaciones de 4 elementos: 4! = 4 · 3 · 2 · 1 = 24."
    },
    {
      eje: "PE",
      hab: "Resolver problemas",
      q: "De un grupo de 6 personas se quiere elegir un comité de 2. ¿Cuántos comités distintos se pueden formar?",
      o: ["12", "15", "30", "36"],
      c: 1,
      exp: "Combinaciones C(6, 2) = (6 · 5) / 2 = 15."
    },
    {
      eje: "PE",
      hab: "Modelar",
      q: "En un curso, el 60% aprueba Matemática, el 50% aprueba Física y el 30% aprueba ambas. Si se elige al azar un estudiante que aprobó Física, ¿cuál es la probabilidad de que también haya aprobado Matemática?",
      o: ["0,30", "0,50", "0,60", "0,18"],
      c: 2,
      exp: "Probabilidad condicional: P(M | F) = P(M y F) / P(F) = 0,30 / 0,50 = 0,60."
    },
    {
      eje: "PE",
      hab: "Argumentar",
      q: "Las notas de un ensayo siguen una distribución normal con promedio 600 puntos y desviación estándar 50 puntos. Aproximadamente, ¿qué porcentaje de estudiantes obtiene entre 550 y 650 puntos?",
      o: ["50%", "68%", "95%", "99,7%"],
      c: 1,
      exp: "El intervalo [550, 650] corresponde a ±1 desviación estándar respecto del promedio, lo que concentra cerca del 68% de los datos."
    },
    {
        "eje": "N",
        "hab": "Resolver problemas",
        "q": "¿Cuál es el resultado de (√18 + √8) / √2?",
        "o": [
            "5",
            "7",
            "√13",
            "10"
        ],
        "c": 0,
        "exp": "√18 = 3√2 y √8 = 2√2, luego (5√2)/√2 = 5."
    },
    {
        "eje": "N",
        "hab": "Resolver problemas",
        "q": "¿Para qué valor de x se cumple que 2^(3x − 1) = 32?",
        "o": [
            "1",
            "2",
            "3",
            "11/3"
        ],
        "c": 1,
        "exp": "Como 32 = 2⁵, igualamos exponentes: 3x − 1 = 5 → 3x = 6 → x = 2."
    },
    {
        "eje": "N",
        "hab": "Argumentar",
        "q": "Si a y b son números reales positivos distintos de 1, ¿cuál de las siguientes igualdades es siempre falsa?",
        "o": [
            "log_a(a) = 1",
            "log_a(1) = 0",
            "log_a(a · b) = 1 + log_a(b)",
            "log_a(a + b) = log_a(a) + log_a(b)"
        ],
        "c": 3,
        "exp": "El logaritmo de una suma no es la suma de los logaritmos; la propiedad aditiva aplica al producto: log(a·b) = log(a) + log(b)."
    },
    {
        "eje": "N",
        "hab": "Suficiencia de datos",
        "q": "Se desea saber si el número entero n es múltiplo de 6. (1) n es múltiplo de 3. (2) n es múltiplo de 4.",
        "o": [
            "(1) por sí sola",
            "(2) por sí sola",
            "Ambas juntas, (1) y (2)",
            "Cada una por sí sola, (1) ó (2)"
        ],
        "c": 2,
        "exp": "Con (1) podría ser 9; con (2) podría ser 8. Con ambas juntas n es múltiplo de mcm(3, 4) = 12, por lo tanto necesariamente es múltiplo de 6."
    },
    {
        "eje": "AF",
        "hab": "Resolver problemas",
        "q": "¿Cuál es el conjunto solución de la ecuación log₂(x + 3) = 4?",
        "o": [
            "{5}",
            "{11}",
            "{13}",
            "{19}"
        ],
        "c": 2,
        "exp": "x + 3 = 2⁴ = 16 → x = 13 (cumple x + 3 > 0)."
    },
    {
        "eje": "AF",
        "hab": "Representar",
        "q": "Sea f(x) = −2(x − 1)² + 8. ¿Cuál es el valor máximo de f(x) y en qué x se alcanza?",
        "o": [
            "Máximo 8 en x = 1",
            "Máximo 8 en x = −1",
            "Mínimo 8 en x = 1",
            "Máximo 1 en x = 8"
        ],
        "c": 0,
        "exp": "Como el coeficiente cuadrático es negativo (−2), la parábola abre hacia abajo y su vértice (1, 8) entrega el máximo 8 en x = 1."
    },
    {
        "eje": "AF",
        "hab": "Modelar",
        "q": "La función inversa de f(x) = 3x − 6, con dominio ℝ, es:",
        "o": [
            "f⁻¹(x) = (x + 6)/3",
            "f⁻¹(x) = (x − 6)/3",
            "f⁻¹(x) = 3x + 6",
            "f⁻¹(x) = 1/(3x − 6)"
        ],
        "c": 0,
        "exp": "Despejando x en y = 3x − 6: y + 6 = 3x → x = (y + 6)/3, luego f⁻¹(x) = (x + 6)/3."
    },
    {
        "eje": "AF",
        "hab": "Suficiencia de datos",
        "q": "¿Cuál es el valor de x + y? (1) 2x + 2y = 14. (2) x − y = 3.",
        "o": [
            "(1) por sí sola",
            "(2) por sí sola",
            "Ambas juntas, (1) y (2)",
            "Se requiere información adicional"
        ],
        "c": 0,
        "exp": "De (1) se divide por 2 y se obtiene directamente x + y = 7, sin necesitar hallar x e y por separado."
    },
    {
        "eje": "GE",
        "hab": "Resolver problemas",
        "q": "En un triángulo rectángulo, sen(β) = 5/13. ¿Cuál es el valor de tan(β)?",
        "o": [
            "5/12",
            "12/5",
            "12/13",
            "13/12"
        ],
        "c": 0,
        "exp": "Por terna pitagórica 5-12-13, el cateto adyacente es 12, entonces tan(β) = opuesto/adyacente = 5/12."
    },
    {
        "eje": "GE",
        "hab": "Resolver problemas",
        "q": "¿Cuál es la distancia entre los puntos P(−1, 2) y Q(5, 10) en el plano cartesiano?",
        "o": [
            "8",
            "10",
            "14",
            "√68"
        ],
        "c": 1,
        "exp": "d = √((5 − (−1))² + (10 − 2)²) = √(6² + 8²) = √(36 + 64) = √100 = 10."
    },
    {
        "eje": "GE",
        "hab": "Representar",
        "q": "¿Cuál es el centro y el radio de la circunferencia (x − 3)² + (y + 2)² = 25?",
        "o": [
            "Centro (3, −2) y radio 5",
            "Centro (−3, 2) y radio 5",
            "Centro (3, −2) y radio 25",
            "Centro (−3, 2) y radio 25"
        ],
        "c": 0,
        "exp": "Comparando con (x − h)² + (y − k)² = r², se tiene h = 3, k = −2 y r = √25 = 5."
    },
    {
        "eje": "GE",
        "hab": "Suficiencia de datos",
        "q": "En un triángulo ABC rectángulo en C, se quiere hallar el área. (1) La hipotenusa AB mide 10 cm. (2) Uno de los catetos mide 6 cm.",
        "o": [
            "(1) por sí sola",
            "(2) por sí sola",
            "Ambas juntas, (1) y (2)",
            "Se requiere información adicional"
        ],
        "c": 2,
        "exp": "Con ambos datos por Pitágoras se halla el otro cateto (8 cm) y luego el área (6×8/2 = 24 cm²)."
    },
    {
        "eje": "PE",
        "hab": "Resolver problemas",
        "q": "¿Cuántas palabras distintas (con o sin sentido) se pueden formar usando todas las letras de la palabra «SOLO»?",
        "o": [
            "12",
            "16",
            "24",
            "6"
        ],
        "c": 0,
        "exp": "Permutación con repetición de 4 letras donde la O se repite 2 veces: 4! / 2! = 24 / 2 = 12."
    },
    {
        "eje": "PE",
        "hab": "Modelar",
        "q": "En una distribución binomial B(n = 4, p = 0,5), ¿cuál es la probabilidad de obtener exactamente 2 éxitos?",
        "o": [
            "1/4",
            "3/8",
            "1/2",
            "5/8"
        ],
        "c": 1,
        "exp": "P(X=2) = C(4,2) · (0,5)² · (0,5)² = 6 · (1/16) = 6/16 = 3/8."
    },
    {
        "eje": "PE",
        "hab": "Argumentar",
        "q": "Si a todos los datos de una muestra se les suma 10 unidades, ¿qué sucede con su promedio y su desviación estándar?",
        "o": [
            "Ambos aumentan en 10",
            "El promedio aumenta en 10 y la desviación estándar se mantiene igual",
            "El promedio se mantiene y la desviación aumenta en 10",
            "Ambos se multiplican por 10"
        ],
        "c": 1,
        "exp": "Trasladar todos los datos en +10 desplaza la media en +10, pero no cambia la dispersión entre ellos (desviación estándar invariante)."
    },
    {
        "eje": "PE",
        "hab": "Suficiencia de datos",
        "q": "Se quiere calcular la varianza de 4 datos numéricos. (1) La suma de los 4 datos es 20. (2) Los cuatro datos son iguales entre sí.",
        "o": [
            "(1) por sí sola",
            "(2) por sí sola",
            "Ambas juntas, (1) y (2)",
            "Se requiere información adicional"
        ],
        "c": 1,
        "exp": "Si los cuatro datos son iguales entre sí, la dispersión respecto de su media es 0, por lo que la varianza es 0 sin importar cuál sea el valor."
    }
  ]
};
