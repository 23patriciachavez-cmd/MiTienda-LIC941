
# MiTienda

Tienda virtual desarrollada con AngularJS, JavaScript,
HTML5 y CSS3.

Website: https://23patriciachavez-cmd.github.io/MiTienda-LIC941/

## Demostración en línea

La aplicación se encuentra publicada mediante GitHub Pages
y puede utilizarse directamente desde cualquier navegador web.

**[Acceder a MiTienda](https://23patriciachavez-cmd.github.io/MiTienda-LIC941/)**

[![Visitar tienda](https://img.shields.io/badge/Visitar-MiTienda-08776e?style=for-the-badge&logo=github)](https://23patriciachavez-cmd.github.io/MiTienda-LIC941/)

--------------------------------------------------------------------------------------------------------------

## 1. Descripción del proyecto

MiTienda es una aplicación web de comercio electrónico
desarrollada como parte del Desafío Práctico 2 de la
asignatura Lenguajes Interpretados en el Cliente (LIC941)
de la Universidad Don Bosco.

La aplicación permite explorar un catálogo de productos
de diferentes categorías, realizar búsquedas, consultar
información detallada de los productos y gestionar un
carrito de compras mediante una interfaz dinámica,
intuitiva y adaptable a diferentes dispositivos.

## 2. Objetivo

Desarrollar una tienda virtual mediante tecnologías
del lado del cliente, aplicando los conocimientos de
JavaScript, AngularJS, HTML5 y CSS3, así como el consumo
de servicios web, la manipulación de objetos, el manejo
de eventos y la actualización dinámica de la interfaz.

## 3. Tecnologías utilizadas

- HTML5: estructura de la aplicación.
- CSS3: diseño y adaptación de la interfaz.
- JavaScript: lógica, validaciones y cálculos.
- AngularJS 1.8.3: gestión dinámica de datos y eventos.
- JSON: intercambio y almacenamiento de datos.
- REST API: consumo de información de productos.
- SVG: ilustraciones de los banners promocionales.
- Git y GitHub: control de versiones del proyecto.

## 4. Funcionalidades

- Catálogo dinámico de productos.
- Consumo de información mediante una API REST.
- Slider automático con tres banners promocionales.
- Filtrado de productos por categoría.
- Búsqueda de productos por nombre.
- Visualización detallada de productos mediante modales.
- Incorporación de productos al carrito de compras.
- Modificación de cantidades.
- Eliminación de productos del carrito.
- Cálculo automático de subtotales y total de compra.
- Simulación de pago.
- Confirmación de compra exitosa.
- Validación y manejo de errores.
- Diseño adaptable a diferentes tamaños de pantalla.

## 5. Categorías de productos

La aplicación cuenta con las siguientes categorías:

- Ropa de hombre.
- Ropa de mujer.
- Joyería.
- Electrónica.

Las categorías se generan dinámicamente a partir
de la información recibida del servicio web.

## 6. Servicio web

Para obtener la información de los productos se utiliza
Fake Store API.

Endpoint:

https://fakestoreapi.com/products

La información obtenida incluye:

- Identificador del producto.
- Nombre.
- Precio.
- Descripción.
- Categoría.
- Imagen.
- Valoración.

El sistema cuenta con un archivo JSON de respaldo
para gestionar posibles interrupciones del servicio web.

## 7. Estructura del proyecto

```text
MiTienda/
│
├── css/
│   └── styles.css
│
├── data/
│   └── products.json
│
├── img/
│   ├── placeholder.svg
│   ├── slide-fashion.svg
│   ├── slide-jewelry.svg
│   └── slide-tech.svg
│
├── js/
│   ├── app.js
│   └── cart.js
│
├── tests/
│   └── cart.test.js
│
├── .gitignore
├── index.html
└── README.md
```

### Descripción de los archivos principales

| Archivo | Descripción |
|---|---|
| index.html | Estructura principal de la aplicación. |
| styles.css | Diseño y estilos de la interfaz. |
| app.js | Módulo, servicios, directivas y controlador de AngularJS. |
| cart.js | Lógica y operaciones del carrito de compras. |
| products.json | Catálogo de productos de respaldo. |
| cart.test.js | Pruebas automatizadas del carrito. |
| img/ | Recursos gráficos de la aplicación. |

## 8. Funcionamiento del carrito de compras

El carrito se administra mediante un objeto JavaScript
denominado Cart, que permite realizar las siguientes
operaciones:

| Método | Función |
|---|---|
| add() | Agregar productos. |
| change() | Modificar cantidades. |
| remove() | Eliminar productos. |
| subtotal() | Calcular el subtotal por producto. |
| total() | Calcular el total de la compra. |
| count() | Contabilizar las unidades agregadas. |
| clear() | Vaciar el carrito. |

Los cálculos monetarios se realizan utilizando valores
enteros en centavos para minimizar errores de precisión
decimal.

## 9. Validaciones

La aplicación incorpora validaciones para:

- Identificar productos con información incorrecta.
- Evitar identificadores duplicados en el catálogo.
- Rechazar precios negativos.
- Controlar las cantidades de productos.
- Impedir el pago cuando el carrito está vacío.
- Gestionar errores de conexión con el servicio web.
- Sustituir imágenes que no se encuentren disponibles.
- Mostrar mensajes cuando no existen resultados de búsqueda.

## 10. Pruebas unitarias

El proyecto incluye 19 comprobaciones automatizadas
orientadas a verificar el funcionamiento del carrito
de compras.

Las pruebas abarcan:

- Incorporación de productos.
- Control de cantidades.
- Cálculo de subtotales.
- Cálculo del total.
- Eliminación de productos.
- Validación de datos incorrectos.
- Vaciado del carrito.

Para ejecutar las pruebas automatizadas, se puede
utilizar Node.js mediante el siguiente comando:

```bash
node tests/cart.test.js
```

Node.js es opcional y no constituye un requisito
para utilizar la aplicación web.

## 11. Ejecución del proyecto

1. Descargar o clonar el repositorio.
2. Acceder a la carpeta del proyecto.
3. Abrir el archivo index.html en un navegador web.

Se requiere conexión a Internet para cargar AngularJS
y consultar el servicio web de productos.

También puede ejecutarse mediante un servidor web local
para garantizar el acceso al archivo JSON de respaldo.

La aplicación no requiere una base de datos ni un
servidor de aplicaciones.

## 12. Alcance del proyecto

MiTienda ha sido desarrollada con fines académicos.

Las operaciones de compra y pago son simuladas.
La aplicación no realiza transacciones financieras
reales ni solicita información bancaria.

---

## Información académica

- Universidad Don Bosco.
- Asignatura: Lenguajes Interpretados en el Cliente.
- Código: LIC941.
- Actividad: Desafío Práctico 2.
- Proyecto: MiTienda.
- Año: 2026.
