window.PAES_BANCO = {
  id: "m1",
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
      q: "Una polera cuesta $16.000. Si primero sube un 25% y luego sobre el nuevo precio se aplica un 20% de descuento, ¿cuál es el precio final?",
      o: ["$16.800", "$16.000", "$15.200", "$17.600"],
      c: 1,
      exp: "Subir 25% es multiplicar por 1,25: 16.000 × 1,25 = $20.000. Descontar 20% es multiplicar por 0,8: 20.000 × 0,8 = $16.000."
    },
    {
      eje: "N",
      hab: "Resolver problemas",
      q: "¿Cuál es el valor de (2³ · 2⁻⁵) / 2⁻⁴?",
      o: ["2", "4", "1/4", "8"],
      c: 1,
      exp: "2³ · 2⁻⁵ = 2⁻². Luego 2⁻² / 2⁻⁴ = 2^(−2 − (−4)) = 2² = 4."
    },
    {
      eje: "N",
      hab: "Representar",
      q: "¿Cuál de las siguientes expresiones es equivalente a √75?",
      o: ["3√5", "5√3", "15√5", "25√3"],
      c: 1,
      exp: "75 = 25 · 3, por lo que √75 = √(25 · 3) = 5√3."
    },
    {
      eje: "N",
      hab: "Argumentar",
      q: "Si a = −3 y b = 2, ¿cuál afirmación sobre a² y −a² es verdadera?",
      o: ["Ambos valen 9", "Ambos valen −9", "a² vale 9 y −a² vale −9", "a² vale −9 y −a² vale 9"],
      c: 2,
      exp: "a² = (−3)² = 9, mientras que −a² = −(−3)² = −9."
    },
    {
      eje: "AF",
      hab: "Resolver problemas",
      q: "Al desarrollar la expresión (2x − 3)² se obtiene:",
      o: ["4x² − 9", "4x² − 6x + 9", "4x² − 12x + 9", "2x² − 12x + 9"],
      c: 2,
      exp: "(a − b)² = a² − 2ab + b² = (2x)² − 2(2x)(3) + 3² = 4x² − 12x + 9."
    },
    {
      eje: "AF",
      hab: "Modelar",
      q: "Tres obreros pintan un muro en 8 horas. Trabajando al mismo ritmo, ¿cuántas horas tardarán 4 obreros en pintar el mismo muro?",
      o: ["10,6 horas", "6 horas", "5 horas", "12 horas"],
      c: 1,
      exp: "Es proporcionalidad inversa: 3 · 8 = 4 · t → 24 = 4t → t = 6 horas."
    },
    {
      eje: "AF",
      hab: "Resolver problemas",
      q: "El conjunto solución de la inecuación −2x + 6 ≤ 10 es:",
      o: ["x ≤ −2", "x ≥ −2", "x ≤ 2", "x ≥ 2"],
      c: 1,
      exp: "−2x ≤ 4. Al dividir por −2 se invierte el sentido de la desigualdad: x ≥ −2."
    },
    {
      eje: "AF",
      hab: "Representar",
      q: "¿Cuáles son las coordenadas del vértice de la parábola f(x) = x² − 6x + 5?",
      o: ["(3, −4)", "(−3, 32)", "(3, 4)", "(6, 5)"],
      c: 0,
      exp: "x_v = −b/(2a) = 6/2 = 3. Luego f(3) = 9 − 18 + 5 = −4. Vértice: (3, −4)."
    },
    {
      eje: "GE",
      hab: "Resolver problemas",
      q: "Un rectángulo tiene perímetro 34 cm y su largo mide 5 cm más que su ancho. ¿Cuál es su área?",
      o: ["60 cm²", "66 cm²", "70 cm²", "136 cm²"],
      c: 1,
      exp: "2(a + a + 5) = 34 → 2a + 5 = 17 → a = 6 cm y largo = 11 cm. Área = 6 × 11 = 66 cm²."
    },
    {
      eje: "GE",
      hab: "Resolver problemas",
      q: "Un círculo tiene radio 6 cm. ¿Cuál es su área en términos de π?",
      o: ["12π cm²", "24π cm²", "36π cm²", "6π cm²"],
      c: 2,
      exp: "Área del círculo = πr² = π · 6² = 36π cm²."
    },
    {
      eje: "GE",
      hab: "Representar",
      q: "Si al punto P(3, −2) se le aplica una traslación según el vector v = (−5, 4), ¿qué punto se obtiene?",
      o: ["(−2, 2)", "(8, −6)", "(−2, −6)", "(2, 2)"],
      c: 0,
      exp: "(3 + (−5), −2 + 4) = (−2, 2)."
    },
    {
      eje: "GE",
      hab: "Modelar",
      q: "Dos triángulos son semejantes con razón de semejanza k = 3. Si el triángulo menor tiene área 10 cm², ¿cuál es el área del triángulo mayor?",
      o: ["30 cm²", "60 cm²", "90 cm²", "100 cm²"],
      c: 2,
      exp: "En figuras semejantes de razón k, las áreas se multiplican por k²: 10 · 3² = 90 cm²."
    },
    {
      eje: "PE",
      hab: "Resolver problemas",
      q: "Las notas de un estudiante son 5,0; 6,0; 6,5 y 4,5. ¿Cuál es su promedio?",
      o: ["5,2", "5,5", "5,8", "5,4"],
      c: 1,
      exp: "(5,0 + 6,0 + 6,5 + 4,5) / 4 = 22,0 / 4 = 5,5."
    },
    {
      eje: "PE",
      hab: "Argumentar",
      q: "En un conjunto de 11 datos distintos ordenados de menor a mayor, ¿qué posición ocupa la mediana (Q2)?",
      o: ["El promedio entre el 5.º y 6.º dato", "El 5.º dato", "El 6.º dato", "El 7.º dato"],
      c: 2,
      exp: "Para n impar, la mediana está en la posición (n + 1)/2 = (11 + 1)/2 = 6.º dato."
    },
    {
      eje: "PE",
      hab: "Modelar",
      q: "Una bolsa contiene 3 bolitas rojas, 5 azules y 2 verdes. Si se extrae una al azar, ¿cuál es la probabilidad de que NO sea azul?",
      o: ["1/2", "3/10", "1/5", "2/5"],
      c: 0,
      exp: "Hay 10 bolitas en total y 5 no son azules (3 rojas + 2 verdes). Probabilidad = 5/10 = 1/2."
    },
    {
      eje: "PE",
      hab: "Resolver problemas",
      q: "Se lanzan dos monedas equilibradas a la vez. ¿Cuál es la probabilidad de obtener al menos una cara?",
      o: ["1/4", "1/2", "3/4", "2/3"],
      c: 2,
      exp: "Espacio muestral: {CC, CS, SC, SS}. Tres de cuatro casos tienen al menos una cara: 3/4."
    },
    {
        "eje": "N",
        "hab": "Resolver problemas",
        "q": "Un notebook cuesta $450.000 y tiene un 15% de descuento por pago al contado. ¿Cuánto se paga al contado?",
        "o": [
            "$382.500",
            "$395.000",
            "$405.000",
            "$435.000"
        ],
        "c": 0,
        "exp": "El 15% de $450.000 es 0,15 × 450.000 = $67.500. Al restar: 450.000 − 67.500 = $382.500."
    },
    {
        "eje": "N",
        "hab": "Resolver problemas",
        "q": "¿Cuál es el resultado de (3/4 − 1/6) : (7/12)?",
        "o": [
            "1/2",
            "1",
            "7/12",
            "12/7"
        ],
        "c": 1,
        "exp": "3/4 − 1/6 = 9/12 − 2/12 = 7/12. Al dividir (7/12) : (7/12) = 1."
    },
    {
        "eje": "N",
        "hab": "Representar",
        "q": "La distancia aproximada de la Tierra al Sol es 150.000.000 km. ¿Cómo se escribe en notación científica?",
        "o": [
            "1,5 × 10⁷ km",
            "1,5 × 10⁸ km",
            "15 × 10⁶ km",
            "0,15 × 10⁹ km"
        ],
        "c": 1,
        "exp": "En notación científica el coeficiente va entre 1 y 10: 150.000.000 = 1,5 × 10⁸."
    },
    {
        "eje": "N",
        "hab": "Argumentar",
        "q": "Si x es un número real tal que 0 < x < 1, ¿cuál de las siguientes relaciones es siempre verdadera?",
        "o": [
            "x² > x",
            "1/x < 1",
            "x³ < x² < x",
            "√x < x"
        ],
        "c": 2,
        "exp": "Para números entre 0 y 1, al elevar a potencias mayores el valor disminuye: por ejemplo, si x = 0,5, x² = 0,25 y x³ = 0,125."
    },
    {
        "eje": "AF",
        "hab": "Resolver problemas",
        "q": "Si 3(x − 2) + 4 = 2x + 7, ¿cuál es el valor de x?",
        "o": [
            "5",
            "9",
            "11",
            "13"
        ],
        "c": 1,
        "exp": "3x − 6 + 4 = 2x + 7 → 3x − 2 = 2x + 7 → x = 9."
    },
    {
        "eje": "AF",
        "hab": "Modelar",
        "q": "Una cuenta de telefonía cobra $8.500 fijos mensuales más $45 por cada minuto adicional. ¿Qué función modela el cobro C(m) para m minutos adicionales?",
        "o": [
            "C(m) = 8.500m + 45",
            "C(m) = 45m + 8.500",
            "C(m) = 8.545m",
            "C(m) = 8.500 − 45m"
        ],
        "c": 1,
        "exp": "El cargo fijo ($8.500) es el intercepto y el costo variable ($45 por minuto) es la pendiente: C(m) = 45m + 8.500."
    },
    {
        "eje": "AF",
        "hab": "Resolver problemas",
        "q": "¿Cuáles son las soluciones de la ecuación cuadrática x² − 5x + 6 = 0?",
        "o": [
            "x = −2 y x = −3",
            "x = 2 y x = 3",
            "x = 1 y x = 6",
            "x = −1 y x = 6"
        ],
        "c": 1,
        "exp": "Factorizando: (x − 2)(x − 3) = 0, de donde x = 2 o x = 3."
    },
    {
        "eje": "AF",
        "hab": "Representar",
        "q": "Una recta pasa por los puntos (1, 3) y (4, 9). ¿Cuál es su pendiente?",
        "o": [
            "1/2",
            "2",
            "3",
            "6"
        ],
        "c": 1,
        "exp": "m = (9 − 3) / (4 − 1) = 6 / 3 = 2."
    },
    {
        "eje": "GE",
        "hab": "Resolver problemas",
        "q": "En un triángulo rectángulo, los catetos miden 5 cm y 12 cm. ¿Cuánto mide su hipotenusa?",
        "o": [
            "13 cm",
            "15 cm",
            "17 cm",
            "60 cm"
        ],
        "c": 0,
        "exp": "Por Pitágoras: c = √(5² + 12²) = √(25 + 144) = √169 = 13 cm."
    },
    {
        "eje": "GE",
        "hab": "Resolver problemas",
        "q": "Un cilindro tiene radio basal 3 cm y altura 10 cm. ¿Cuál es su volumen en términos de π?",
        "o": [
            "30π cm³",
            "60π cm³",
            "90π cm³",
            "180π cm³"
        ],
        "c": 2,
        "exp": "V = π · r² · h = π · 3² · 10 = 90π cm³."
    },
    {
        "eje": "GE",
        "hab": "Representar",
        "q": "Al rotar el punto A(2, 5) en 90° en sentido antihorario respecto del origen (0, 0), ¿qué punto se obtiene?",
        "o": [
            "(−5, 2)",
            "(5, −2)",
            "(−2, −5)",
            "(−5, −2)"
        ],
        "c": 0,
        "exp": "Una rotación de 90° antihoraria transforma (x, y) en (−y, x): (2, 5) → (−5, 2)."
    },
    {
        "eje": "GE",
        "hab": "Modelar",
        "q": "Un árbol proyecta una sombra de 6 m al mismo tiempo que una estaca vertical de 1,5 m proyecta una sombra de 1 m. ¿Cuál es la altura del árbol?",
        "o": [
            "4 m",
            "7,5 m",
            "9 m",
            "12 m"
        ],
        "c": 2,
        "exp": "Por semejanza de triángulos: h / 6 = 1,5 / 1 → h = 9 m."
    },
    {
        "eje": "PE",
        "hab": "Resolver problemas",
        "q": "En una tabla de frecuencias, las edades de 5 amigos son 16, 17, 17, 18 y 22 años. ¿Cuál es la moda y la mediana respectivamente?",
        "o": [
            "17 y 17",
            "17 y 18",
            "18 y 17",
            "22 y 17"
        ],
        "c": 0,
        "exp": "El dato que más se repite es 17 (moda) y el dato central al ordenarlos es el tercero, 17 (mediana)."
    },
    {
        "eje": "PE",
        "hab": "Resolver problemas",
        "q": "Se lanza un dado común de 6 caras. ¿Cuál es la probabilidad de obtener un número primo?",
        "o": [
            "1/6",
            "1/3",
            "1/2",
            "2/3"
        ],
        "c": 2,
        "exp": "Los números primos en un dado son {2, 3, 5} (3 casos favorables de 6 posibles): 3/6 = 1/2."
    },
    {
        "eje": "PE",
        "hab": "Argumentar",
        "q": "En un curso de 30 estudiantes, el promedio de notas es 5,5. Si se incorpora un estudiante con nota 5,5, ¿qué ocurre con el promedio del curso?",
        "o": [
            "Aumenta",
            "Disminuye",
            "Se mantiene igual en 5,5",
            "No se puede determinar"
        ],
        "c": 2,
        "exp": "Agregar un dato exactamente igual a la media aritmética no altera el promedio: (30×5,5 + 5,5)/31 = 5,5."
    },
    {
        "eje": "PE",
        "hab": "Modelar",
        "q": "En una caja hay 4 lápices negros y 6 azules. Se extraen 2 lápices al azar sin reposición. ¿Cuál es la probabilidad de que ambos sean negros?",
        "o": [
            "4/25",
            "2/15",
            "1/5",
            "4/15"
        ],
        "c": 1,
        "exp": "P = (4/10) · (3/9) = 12/90 = 2/15."
    }
  ]
};
