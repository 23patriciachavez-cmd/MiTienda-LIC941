# MiTienda — LIC941, Desafío Práctico 2

Aplicación académica de tienda virtual desarrollada en AngularJS 1.8.3, HTML5, CSS3 y JavaScript. No utiliza Bootstrap, base de datos ni servidor de aplicaciones; el pago es una simulación y no solicita datos financieros.

## Cómo ejecutar en Windows

1. Extraer el ZIP completo en una carpeta de trabajo.
2. Abrir Visual Studio Code y elegir Archivo > Abrir carpeta > MiTienda.
3. Instalar la extensión Live Server (Ritwick Dey) si no está instalada.
4. Abrir index.html, clic derecho y elegir Open with Live Server. El navegador normalmente abre http://127.0.0.1:5500/ (usar el puerto que muestre VS Code).
5. Si no se dispone de la extensión pero sí de Python, abrir la terminal de VS Code dentro de MiTienda, ejecutar `py -m http.server 5500` y abrir http://127.0.0.1:5500/.
6. Se requiere Internet para descargar AngularJS desde CDN y consultar la API. Si falla la API, el catálogo utiliza `data/products.json`, con aviso visible. Si fallan las imágenes remotas, se muestra una ilustración de reemplazo. No abrir mediante doble clic si se quiere garantizar la lectura del JSON local.

## Archivos y responsabilidades

- `index.html`: estructura, tarjetas dinámicas, slider, filtros y ventanas modales.
- `css/styles.css`: diseño adaptable, tres columnas en escritorio, dos en tablet y una en móvil.
- `js/app.js`: módulo AngularJS, servicio ProductService con `$http`, controlador, directivas, filtros, intervalos y eventos.
- `js/cart.js`: objeto Cart y operaciones de agregar, cambiar cantidad, quitar, calcular y limpiar. Los precios se guardan en centavos para minimizar errores de redondeo.
- `data/products.json`: copia de los 20 productos del JSON compartido en el desafío; no reemplaza el intento inicial de conexión a la API.
- `img/`: tres ilustraciones SVG originales de los banners y una imagen alternativa.
- `tests/cart.test.js`: pruebas de lógica en Node.js, sin dependencias adicionales.

## Decisiones y limitaciones

El enunciado menciona libros, pero se confirmó para el proyecto que la tienda vende productos variados. Se utilizan las categorías reales del JSON proporcionado: ropa, joyería y electrónica. También solicita AngularJS y a la vez indica JavaScript sin frameworks. Se priorizó el requisito explícito de AngularJS, utilizando JavaScript propio para el carrito y sin otros frameworks. Consultar al docente si exige modificar estas decisiones. AngularJS está fuera de soporte; se emplea únicamente por la consigna académica. No se persiste el carrito al recargar, ni se ejecutan pagos reales.

## Guía de defensa

1. AngularJS inicia mediante `ng-app="miTiendaApp"`. El controlador `StoreController as vm` mantiene el estado de la interfaz.
2. `ProductService.remote()` usa `$http.get` para obtener el JSON desde la API. Se validan identificadores, títulos, categorías y precios. Si falla, `backup()` lee el archivo local.
3. Las categorías se extraen del catálogo, evitando duplicados con `Set`. `ng-options` genera el menú y `ng-model` vincula el filtro y el texto de búsqueda.
4. `ng-repeat` genera las tarjetas, y `filter` combina categoría exacta y búsqueda por título; `orderBy` organiza por ID. El nombre de categoría cambia automáticamente.
5. `ng-click` abre el modal del producto, y `ng-if` muestra el contenido correspondiente. Cancelar no modifica el carrito.
6. `Cart.add()` agrupa productos por ID, aumenta cantidad si existe y crea un objeto si es nuevo. `subtotal()` calcula precio por cantidad y `total()` suma los subtotales. El enlace de datos de AngularJS actualiza la interfaz.
7. `pay()` conserva el monto pagado, limpia el carrito y muestra el modal de éxito. No hay procesamiento bancario.
8. El slider tiene tres imágenes y utiliza `$interval` para cambiar cada 5.5 segundos; también permite control manual.

## Verificación manual antes de entregar

| Caso | Resultado esperado | Estado inicial |
|---|---|---|
| Abrir por Live Server | Catálogo, slider y total $0.00 | Pendiente de comprobar en navegador |
| Seleccionar Electrónica | Solo productos de electrónica | Pendiente |
| Buscar Samsung en Electrónica | Solo productos cuyo título coincide | Pendiente |
| Buscar texto inexistente | Mensaje sin resultados | Pendiente |
| Abrir detalles y cancelar | Modal cerrado, carrito igual | Pendiente |
| Agregar dos veces primer producto (si se usan datos de respaldo) | Una fila, cantidad 2, subtotal $219.90 | Lógica comprobada; interfaz pendiente |
| Agregar segundo producto | Total $242.20 con el ejemplo anterior | Lógica comprobada; interfaz pendiente |
| Modificar cantidad y quitar | Subtotales y total actualizados | Lógica comprobada; interfaz pendiente |
| Abrir carrito vacío | Botón Pagar desactivado | Pendiente |
| Pagar con productos | Mensaje de éxito y total $0.00 | Lógica de limpieza comprobada; interfaz pendiente |
| Desconectar API manteniendo acceso a CDN | Catálogo local y aviso | Pendiente |
| Revisar en móvil | Tarjetas y modales adaptables | Pendiente |

Para ejecutar pruebas automáticas, si se tiene Node.js instalado, abrir la terminal en el proyecto y ejecutar:

```sh
node tests/cart.test.js
```

Resultado de la preparación: 19 comprobaciones de carrito aprobadas; sintaxis de los dos archivos JavaScript verificada. La ejecución integral en navegador no se verificó en el entorno de preparación por falta de acceso al CDN; la API también respondió 403 a una consulta de verificación. Realizar las pruebas manuales anteriores desde el equipo de entrega.

## Entrega

Personalizar nombre, diseño o textos con el equipo y comprender el código antes de entregar. Agregar los nombres reales de los integrantes si el docente lo requiere. Comprimir la carpeta completa MiTienda en ZIP y subir al Aula Digital. No se requiere instalar Node.js para ejecutar la aplicación en el navegador; solo para ejecutar las pruebas automatizadas.
