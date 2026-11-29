
/* ==================================================
   MiTienda - Aplicacion principal AngularJS
   Desafio Practico 2 - LIC941
   ================================================== */

(function () {

    'use strict';

    // Verificar que AngularJS se encuentre disponible

    if (!window.angular) {
        return;
    }



    // 1. MODULO PRINCIPAL DE ANGULARJS
       
    var app = angular.module('miTiendaApp', []);



    // 2. SERVICIO DE PRODUCTOS
       
    app.factory('ProductService', ['$http', function ($http) {

        // Validar los productos recibidos

        function validProducts(response) {

            if (!Array.isArray(response.data)) {
                throw new Error('Formato de datos inválido');
            }

            // Conjunto utilizado para evitar identificadores duplicados

            var ids = new Set();

            var products = response.data.filter(function (p) {

                // Validar la informacion de cada producto

                if (
                    !p ||
                    !Number.isInteger(p.id) ||
                    ids.has(p.id) ||
                    typeof p.title !== 'string' ||
                    typeof p.category !== 'string' ||
                    !Number.isFinite(p.price) ||
                    p.price < 0
                ) {
                    return false;
                }

                ids.add(p.id);

                return true;

            }).map(function (p) {

                // Completar informacion faltante del producto

                return angular.extend({}, p, {

                    description:
                        typeof p.description === 'string'
                            ? p.description
                            : '',

                    image:
                        typeof p.image === 'string'
                            ? p.image
                            : 'img/placeholder.svg',

                    rating: p.rating || {
                        rate: 0,
                        count: 0
                    }

                });

            });

            // Verificar que existan productos validos

            if (!products.length) {
                throw new Error('Catálogo vacío o inválido');
            }

            return products;
        }

        return {

            // Obtener productos desde Fake Store API

            remote: function () {

                return $http.get(
                    'https://fakestoreapi.com/products',
                    {
                        timeout: 8000
                    }
                ).then(validProducts);

            },

            // Obtener productos desde el archivo JSON de respaldo

            backup: function () {

                return $http.get(
                    'data/products.json',
                    {
                        timeout: 8000
                    }
                ).then(validProducts);

            }

        };

    }]);



    // 3. DIRECTIVA DE RESPALDO DE IMAGENES

    app.directive('imageFallback', function () {

        return {

            link: function (scope, element) {

                // Sustituir una imagen cuando no se puede cargar

                function fallback() {

                    if (
                        !element[0].src.endsWith(
                            '/img/placeholder.svg'
                        )
                    ) {
                        element.attr(
                            'src',
                            'img/placeholder.svg'
                        );
                    }

                }

                // Escuchar errores de carga

                element.on('error', fallback);

                // Eliminar el evento cuando se destruye el elemento

                scope.$on('$destroy', function () {

                    element.off('error', fallback);

                });

            }

        };

    });



    // 4. DIRECTIVA DE ACCESIBILIDAD DE LOS MODALES
      
    app.directive('modalFocus', ['$timeout', function ($timeout) {

        return {

            link: function (scope, element) {

                // Guardar el elemento que tenia el foco

                var previous = document.activeElement;

                // Colocar el foco en el boton de cerrar

                $timeout(function () {

                    var close = element[0].querySelector('.close');

                    if (close) {
                        close.focus();
                    }

                });

                // Restaurar el foco cuando se cierra el modal

                scope.$on('$destroy', function () {

                    if (
                        previous &&
                        document.contains(previous)
                    ) {
                        previous.focus();
                    }

                });

            }

        };

    }]);



    // 5. CONTROLADOR PRINCIPAL DE LA TIENDA
      
    app.controller('StoreController', [

        'ProductService',
        '$interval',
        '$timeout',
        '$scope',

        function (
            ProductService,
            $interval,
            $timeout,
            $scope
        ) {

            var vm = this;
            var toastTimer;



            // 5.1. INICIALIZACION DE VARIABLES
              
            vm.products = [];
            vm.category = '';
            vm.search = '';

            vm.categories = [
                {
                    value: '',
                    label: 'Todas'
                }
            ];

            // Crear una instancia del carrito de compras

            vm.cart = new window.Cart();

            // Variables para controlar las ventanas emergentes

            vm.modal = null;
            vm.selected = null;

            // Variables para controlar el slider

            vm.slide = 0;
            vm.paused = false;



            // 5.2. CONFIGURACION DEL SLIDER
              
            vm.slides = [

                {
                    image: 'img/slide-fashion.svg',
                    alt: 'Ilustración de una colección de moda',
                    title: 'Tu estilo, tus reglas.',
                    text: 'Explora prendas y accesorios para cada ocasión.'
                },

                {
                    image: 'img/slide-tech.svg',
                    alt: 'Ilustración de una colección tecnológica',
                    title: 'Conecta con lo nuevo.',
                    text: 'Descubre tecnología para tu día a día.'
                },

                {
                    image: 'img/slide-jewelry.svg',
                    alt: 'Ilustración de joyería',
                    title: 'Detalles que brillan.',
                    text: 'Encuentra accesorios para regalar o disfrutar.'
                }

            ];



            // 5.3. TRADUCCION DE CATEGORIAS
              
            var labels = {

                "men's clothing": "Ropa de hombre",

                "women's clothing": "Ropa de mujer",

                jewelery: "Joyería",

                electronics: "Electrónica",

                '': "Todas"

            };

            // Obtener el nombre de la categoria en español

            vm.categoryLabel = function (value) {

                return Object.prototype.hasOwnProperty.call(
                    labels,
                    value
                )
                    ? labels[value]
                    : value;

            };



            // 5.4. FILTRADO DE PRODUCTOS
              
            // Comprobar si el producto pertenece a la categoria

            vm.matchesCategory = function (product) {

                return !vm.category ||
                    product.category === vm.category;

            };

            // Restablecer los filtros de busqueda

            vm.clearFilters = function () {

                vm.category = '';
                vm.search = '';

            };



            // 5.5. NAVEGACION DEL SLIDER
              
            // Cambiar la imagen actual del slider

            vm.moveSlide = function (delta) {

                vm.slide = (
                    vm.slide +
                    delta +
                    vm.slides.length
                ) % vm.slides.length;

            };

            // Cambiar automaticamente cada 5.5 segundos

            var sliderTimer = $interval(function () {

                if (!vm.paused && !vm.modal) {

                    vm.moveSlide(1);

                }

            }, 5500);



            //  5.6. CARGA DE PRODUCTOS
             
            vm.load = function () {

                // Evitar solicitudes simultaneas

                if (vm.loading) {
                    return;
                }

                vm.loading = true;
                vm.error = '';
                vm.offline = false;

                // Almacenar los productos y generar las categorias

                function setProducts(products) {

                    vm.products = products;

                    vm.categories = [

                        {
                            value: '',
                            label: 'Todas'
                        }

                    ].concat(

                        Array.from(

                            new Set(

                                products.map(function (p) {

                                    return p.category;

                                })

                            )

                        ).sort().map(function (c) {

                            return {

                                value: c,

                                label: vm.categoryLabel(c)

                            };

                        })

                    );

                    // Verificar que la categoria seleccionada exista

                    if (!vm.categories.some(function (c) {

                        return c.value === vm.category;

                    })) {

                        vm.category = '';

                    }

                }

                // Intentar obtener los productos desde la API

                return ProductService.remote()

                    .then(setProducts)

                    .catch(function () {

                        // Utilizar el JSON local si falla la API

                        return ProductService.backup()

                            .then(function (products) {

                                vm.offline = true;

                                setProducts(products);

                            });

                    })

                    .catch(function () {

                        // Mostrar mensaje si ambas fuentes fallan

                        vm.error =
                            'No fue posible cargar los productos. ' +
                            'Revisa tu conexión y ejecuta la tienda ' +
                            'con un servidor local.';

                    })

                    .finally(function () {

                        vm.loading = false;

                    });

            };


            // 5.7. VENTANAS EMERGENTES O MODALES
              
            // Mostrar los detalles de un producto

            vm.openProduct = function (product) {

                vm.selected = product;
                vm.modal = 'product';

            };

            // Mostrar el carrito de compras

            vm.openCart = function () {

                vm.modal = 'cart';

            };

            // Cerrar la ventana emergente

            vm.closeModal = function () {

                vm.modal = null;
                vm.selected = null;

            };



            // 5.8. NAVEGACION MEDIANTE EL TECLADO
               
            vm.modalKey = function (event) {

                // Cerrar el modal con la tecla Escape

                if (event.key === 'Escape') {

                    event.preventDefault();

                    vm.closeModal();

                }

                // Controlar la navegacion con la tecla Tab

                if (event.key === 'Tab') {

                    var buttons =
                        event.currentTarget.querySelectorAll(
                            'button:not([disabled])'
                        );

                    var first = buttons[0];

                    var last = buttons[buttons.length - 1];

                    // Navegacion hacia atras

                    if (
                        event.shiftKey &&
                        document.activeElement === first
                    ) {

                        event.preventDefault();

                        last.focus();

                    }

                    // Navegacion hacia adelante

                    else if (
                        !event.shiftKey &&
                        document.activeElement === last
                    ) {

                        event.preventDefault();

                        first.focus();

                    }

                }

            };


            // 5.9. NOTIFICACIONES
              
            function notify(message) {

                vm.toast = message;

                // Cancelar una notificacion anterior

                if (toastTimer) {

                    $timeout.cancel(toastTimer);

                }

                // Ocultar la notificacion despues de 3 segundos

                toastTimer = $timeout(function () {

                    vm.toast = '';

                }, 3000);

            }


            // 5.10. AGREGAR PRODUCTOS AL CARRITO
              
            vm.addSelected = function () {

                if (vm.cart.add(vm.selected)) {

                    vm.closeModal();

                    notify('Producto agregado al carrito.');

                } else {

                    notify(
                        'No se pudo agregar. ' +
                        'Máximo 99 unidades por producto.'
                    );

                }

            };


            // 5.11. SIMULACION DEL PAGO
              
            vm.pay = function () {

                // Impedir el pago si el carrito esta vacio

                if (!vm.cart.items.length) {
                    return;
                }

                // Guardar el total pagado

                vm.paidTotal = vm.cart.total();

                // Vaciar el carrito de compras

                vm.cart.clear();

                // Mostrar el mensaje de pago exitoso

                vm.modal = 'success';

                // Colocar el foco en el boton de confirmacion

                $timeout(function () {

                    var button =
                        document.querySelector('.success button');

                    if (button) {

                        button.focus();

                    }

                });

            };


            // 5.12. LIBERACION DE RECURSOS
              
            $scope.$on('$destroy', function () {

                // Detener el temporizador del slider

                $interval.cancel(sliderTimer);

                // Cancelar el temporizador de notificaciones

                if (toastTimer) {

                    $timeout.cancel(toastTimer);

                }

            });


            // 5.13. INICIO DE LA APLICACION
              
            // Ocultar el mensaje inicial de carga

            document.getElementById('startup').hidden = true;

            // Cargar el catalogo de productos

            vm.load();

        }

    ]);

}());

