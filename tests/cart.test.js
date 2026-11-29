
/* ==================================================
   MiTienda - Pruebas unitarias del carrito
   Desafio Practico 2 - LIC941
   ================================================== */


// 1. IMPORTACION DE RECURSOS
  
// Modulo de Node.js para realizar comprobaciones

const assert = require('node:assert/strict');

// Importar el objeto del carrito de compras

const Cart = require('../js/cart.js');

// Importar el catalogo de productos

const products = require('../data/products.json');

// Crear una instancia del carrito

const cart = new Cart();


// 2. VERIFICACION DEL CARRITO INICIAL
  
// Comprobar que el carrito comienza vacio

assert.equal(cart.total(), 0);


// 3. AGREGAR PRODUCTOS AL CARRITO
  
// Agregar el primer producto

assert.equal(cart.add(products[0]), true);

// Agregar nuevamente el mismo producto

assert.equal(cart.add(products[0]), true);

// Verificar que no se duplique el registro

assert.equal(cart.items.length, 1);

// Verificar que existan dos unidades

assert.equal(cart.count(), 2);

// Comprobar el subtotal del producto

assert.equal(cart.subtotal(cart.items[0]), 219.90);

// Agregar un segundo producto diferente

assert.equal(cart.add(products[1]), true);

// Comprobar el total acumulado

assert.equal(cart.total(), 242.20);


// 4. MODIFICACION DE CANTIDADES
  
// Disminuir una unidad del primer producto

assert.equal(
    cart.change(products[0].id, -1),
    true
);

// Comprobar el nuevo total

assert.equal(cart.total(), 132.25);

// Impedir que la cantidad sea inferior a una unidad

assert.equal(
    cart.change(products[0].id, -1),
    false
);


//  5. VALIDACION DE PRODUCTOS INCORRECTOS
  
// Rechazar productos con precios negativos

assert.equal(
    cart.add({
        id: 99,
        title: 'Incorrecto',
        price: -1
    }),
    false
);

// Rechazar productos nulos

assert.equal(cart.add(null), false);


// 6. VALIDACION DEL LIMITE DE UNIDADES
  
// Aumentar la cantidad hasta el limite de 99 unidades

assert.equal(
    cart.change(products[0].id, 98),
    true
);

// Impedir que se agreguen mas de 99 unidades

assert.equal(
    cart.add(products[0]),
    false
);

// Impedir que se supere el limite mediante change()

assert.equal(
    cart.change(products[0].id, 1),
    false
);


// 7. ELIMINACION DE PRODUCTOS
 
// Eliminar el primer producto del carrito

cart.remove(products[0].id);

// Verificar que solamente quede el segundo producto

assert.equal(cart.total(), 22.30);


// 8. VACIADO DEL CARRITO
  
// Eliminar todos los productos del carrito

cart.clear();

// Comprobar que el total sea cero

assert.equal(cart.total(), 0);

// Comprobar que no existan unidades pendientes

assert.equal(cart.count(), 0);


// 9. RESULTADO FINAL DE LAS PRUEBAS
  
console.log(
    'OK: 19 verificaciones del carrito y sus validaciones.'
);
