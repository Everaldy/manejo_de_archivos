# Evidencias del examen - Semana 11

## Nombre del estudiante

Escribe aqui tu nombre. 
Alejandra Valencia Villa
Everaldy Ayala Usuga
Alejandro Velasquez Machado 
---

## 1. Diagnostico inicial

Describe que encontraste al abrir el proyecto por primera vez.

- La pagina abre correctamente?: Si
- La consola muestra errores?: Si
- Que botones funcionan?: Todos
- Que botones fallan?: Ninguno

---

## 2. Errores encontrados

| Numero | Archivo | Error encontrado | Tipo de error | Como lo corregiste |
|---|---|---|---|---|
| 1 | js/app.js |  |  |  |
| 2 | js/app.js |  |  |  |
| 3 | index.html |  |  |  |

---

## 3. Pruebas de integridad de datos

| Caso | Datos usados | Resultado esperado | Resultado obtenido | Cumple? |
|---|---|---|---|---|
| Campo vacio |  | Error |  |  |
| Cantidad negativa |  | Error |  |  |
| Cantidad no numerica |  | Error |  |  |
| Duplicado |  | Advertencia/Error |  |  |
| Registro valido |  | Registro guardado |  |  |

---

## 4. Pruebas con CSV

Explica que ocurrio al cargar los datos de `produccion_base.csv`.
Se lleno todo el campo de registros de producción
---

## 5. Pruebas con JSON

Explica que ocurrio al revisar los datos de `inventario_base.json`.
Se lleno automaticamente los campos de inventario importado 
---

## 6. Mejora aplicada

Describe una mejora adicional que hiciste al sistema.
Cree un filtro en registros de producción el cual me permite buscar por producto, 
responsable o fecha, y al agregar uno de estos datos solo me aparecen especificamente los 
registrados con ese dato.
---

## 7. Reflexion final
El manejo adecuado de archivos y datos es fundamental en cualquier sistema informático, 
especialmente en contextos empresariales o agrícolas. Durante este examen, comprendi que la 
integridad de los datos es la base sobre la cual se construyen decisiones confiables.

En primer lugar, organizar correctamente los archivos permite que el sistema sea escalable 
y fácil de mantener. Cuando separamos la lógica (JavaScript), el diseño (CSS) y la 
estructura (HTML), facilitamos futuras modificaciones sin afectar el funcionamiento general.

La integridad de los datos es crucial porque un registro incompleto, negativo o duplicado 
puede llevar a reportes erróneos y decisiones equivocadas. En el sistema de producción 
agrícola, validar que las cantidades sean numéricas y positivas garantiza que el inventario 
y los reportes sean confiables. Sin estas validaciones, un agricultor podría perder dinero 
o recursos por información incorrecta.

Además, manipular datos desde archivos CSV y JSON demuestra que los sistemas reales deben 
ser flexibles e interoperable. La capacidad de cargar, procesar y validar información 
externa es esencial.

Finalmente, la mejora del filtro de búsqueda que implementé refleja que la organización va 
más allá del almacenamiento: también implica hacer que los datos sean accesibles y útiles 
para el usuario. Un sistema bien organizado no solo almacena datos, sino que los presenta 
de forma clara y permite su consulta eficiente. Este conocimiento es aplicable a cualquier 
proyecto futuro que desarrolle.
