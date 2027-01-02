# Análisis de costo

## Rutina elegida

`usoPorBicicleta` (`src/dominio/uso.ts`). Recorre todas las bicicletas y todos los préstamos registrados. Es la única operación que crece con el historial completo.

**n:** bicicletas. **p:** préstamos. Volumen esperado en un semestre: 200 bicicletas y 20 000 préstamos.

## Costo en el peor caso

| Versión                           | Operación que se repite                                | Costo    |
| --------------------------------- | ------------------------------------------------------ | -------- |
| Primera: `filter` dentro de `map` | Comparar cada préstamo con cada bicicleta              | O(n · p) |
| Actual: `Map` con el conteo       | Un recorrido de los préstamos y otro de las bicicletas | O(n + p) |

## Medición

Node.js 22 en un contenedor de Linux. Mediana de 7 ejecuciones, en milisegundos. Hay 10 préstamos por bicicleta, de modo que al duplicar n también se duplica p.

| Bicicletas (n) | Préstamos (p) | Primera versión | Versión actual |
| -------------- | ------------- | --------------- | -------------- |
| 1 000          | 10 000        | 13.5            | 0.5            |
| 2 000          | 20 000        | 47.4            | 0.5            |
| 4 000          | 40 000        | 191.6           | 1.3            |

Al duplicar el volumen, el tiempo de la primera versión se multiplica por 3.5 y por 4.0, lo que es consistente con O(n · p). Los tiempos de la versión actual son tan cortos que una medición no permite distinguir su crecimiento.

## Decisión

Se conserva la versión con `Map`: agrega pocas líneas y evita que el costo crezca con el producto de los dos volúmenes. Con el volumen de un semestre, la primera versión también habría respondido en pocos milisegundos. Si el historial creciera más, el siguiente paso sería contar en la base con `GROUP BY`, para no transferir todos los préstamos.
