
/* ==================================================
   MiTienda - Carrito de compras / Desafio Practico 2 - LIC941

   Objeto independiente de AngularJS.
   Los importes se almacenan en centavos para reducir errores de precision decimal.
   ================================================== */

(function (root) {

    'use strict';


    // 1. CONSTRUCTOR DEL CARRITO
      
    function Cart() {

        // Arreglo que almacena los productos del carrito

        this.items = [];

    }


    // 2. AGREGAR PRODUCTOS AL CARRITO
      
    Cart.prototype.add = function (product) {

        // Validar la informacion del producto

        if (
            !product ||
            !Number.isInteger(product.id) ||
            typeof product.title !== 'string' ||
            !Number.isFinite(product.price) ||
            product.price < 0
        ) {
            return false;
        }

        // Buscar si el producto ya existe en el carrito

        var item = this.items.find(function (line) {

            return line.id === product.id;

        });

        // Si el producto existe, incrementar su cantidad

        if (item) {

            // Validar el limite maximo de unidades

            if (item.quantity >= 99) {

                return false;

            }

            item.quantity += 1;

        } else {

            // Agregar un nuevo producto al carrito

            this.items.push({

                id: product.id,

                title: product.title,

                unitCents: Math.round(product.price * 100),

                quantity: 1

            });

        }

        return true;

    };


    // 3. MODIFICAR LA CANTIDAD DE UN PRODUCTO
      
    Cart.prototype.change = function (id, delta) {

        // Buscar el producto mediante su identificador

        var item = this.items.find(function (line) {

            return line.id === id;

        });

        // Validar la existencia del producto y su cantidad

        if (
            !item ||
            !Number.isInteger(delta) ||
            item.quantity + delta < 1 ||
            item.quantity + delta > 99
        ) {
            return false;
        }

        // Actualizar la cantidad del producto

        item.quantity += delta;

        return true;

    };


    // 4. ELIMINAR PRODUCTOS DEL CARRITO
      
    Cart.prototype.remove = function (id) {

        // Conservar todos los productos excepto el eliminado

        this.items = this.items.filter(function (line) {

            return line.id !== id;

        });

    };


    // 5. CALCULAR EL SUBTOTAL DE UN PRODUCTO
      
    Cart.prototype.subtotal = function (item) {

        // Multiplicar el precio unitario por la cantidad
        // y convertir el resultado de centavos a dolares

        return item.unitCents * item.quantity / 100;

    };


    // 6. CALCULAR EL TOTAL DEL CARRITO
      
    Cart.prototype.total = function () {

        // Sumar los importes de todos los productos

        return this.items.reduce(function (sum, item) {

            return sum + item.unitCents * item.quantity;

        }, 0) / 100;

    };


    // 7. CONTAR LAS UNIDADES DEL CARRITO
      
    Cart.prototype.count = function () {

        // Sumar las cantidades de todos los productos

        return this.items.reduce(function (sum, item) {

            return sum + item.quantity;

        }, 0);

    };


    // 8. VACIAR EL CARRITO DE COMPRAS
      
    Cart.prototype.clear = function () {

        // Eliminar todos los productos almacenados

        this.items = [];

    };


    // 9. EXPORTACION DEL OBJETO CARRITO
      
    // Permitir el uso del carrito en entornos de pruebas y directamente desde el navegador

    if (typeof module === 'object' && module.exports) {

        module.exports = Cart;

    } else {

        root.Cart = Cart;

    }

}(typeof window !== 'undefined' ? window : globalThis));
