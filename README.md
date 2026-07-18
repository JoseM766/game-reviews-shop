# GameShelf - E-commerce de reseñas de videojuegos

Proyecto de e-commerce hecho con React + Vite. Catálogo de videojuegos con reseñas, carrito de compras (Context API + useReducer), React Router y estructura lista para conectar Firestore.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí la URL que te muestra la terminal (por defecto `http://localhost:5173`).

## Estado actual

Ahora mismo el catálogo usa **datos mock** (`src/data/mockGames.js`), así podés ver toda la app funcionando sin depender de Firebase todavía.

## Cómo conectar Firestore (paso 2)

1. Abrí `src/firebase/config.js` y reemplazá el objeto `firebaseConfig` por el que te dio Firebase Console (Configuración del proyecto → Tus apps → `</>`).
2. Andá a Firestore Database en la consola y creá una colección llamada `games`. Cada documento tiene que tener los mismos campos que ves en `src/data/mockGames.js` (title, category, platform, genre, price, stock, rating, cover, review). Podés crearlos a mano desde la consola o escribir un script chico que suba el array mock (avisame si querés que te lo arme).
3. Abrí `src/services/gamesService.js`: al final del archivo hay un bloque comentado con la versión de las tres funciones (`getGames`, `getGamesByCategory`, `getGameById`) usando `getDocs`/`getDoc` de Firestore. Reemplazá el cuerpo de las funciones actuales por ese bloque (descomentándolo).
4. Las órdenes de compra ya están armadas para Firestore desde el día uno: `src/services/ordersService.js` usa `addDoc` sobre la colección `orders`. No hace falta tocar nada ahí, solo que `firebaseConfig` esté bien cargado.

## Estructura de carpetas

```
src/
 ├── components/
 │    ├── NavBar/ (incluye CartWidget)
 │    ├── ItemListContainer/ → ItemList → Item
 │    ├── ItemDetailContainer/ → ItemDetail → ItemCount
 │    ├── Cart/ → CartItem
 │    ├── CheckoutForm/
 │    └── Loader/
 ├── context/
 │    └── CartContext.jsx      (useReducer + useContext)
 ├── data/
 │    └── mockGames.js
 ├── firebase/
 │    └── config.js
 ├── services/
 │    ├── gamesService.js      (lectura de productos)
 │    └── ordersService.js     (creación de órdenes)
 ├── App.jsx                    (rutas)
 └── main.jsx                   (providers: Router + CartProvider)
```

## Rutas

- `/` → catálogo completo
- `/categoria/:categoryId` → catálogo filtrado
- `/producto/:id` → detalle de un juego
- `/carrito` → carrito de compras
- `/checkout` → formulario de compra
