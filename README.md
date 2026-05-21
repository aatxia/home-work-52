# InkRealm

**InkRealm** —  платформа для продажу. Фронтенд-проєкт на **React** і **Redux Toolkit**, зібраний через **Vite**. 

## Демо

Приклад після деплою:

```
[dd](https://home-work-52-eight.vercel.app/)
```

## Основний функціонал

- **Каталог** — завантаження товарів через `createAsyncThunk` (`fetchProducts`)
- **Сторінка товару** — деталі, додавання в кошик, улюблене
- **Кошик** — додавання / видалення, підрахунок суми, збереження в `localStorage`
- **Оформлення замовлення** — `createOrder` (mock API), доступ лише після входу
- **Авторизація** — mock-вхід на сторінці профілю (`loginUser`)
- **Улюблене** — Redux slice `favorites`
- **Профіль** — статистика, активність, список улюблених, історія замовлень


## Структура проєкту

```
my-react-app/
├── public/
├── src/
│   ├── app/                 # Redux store, useAppDispatch / useAppSelector
│   ├── components/          # Header, Hero, Button, PagePanel
│   ├── features/
│   │   ├── products/        # каталог, ProductCard, productsSlice, productsApi
│   │   ├── cart/            # кошик, cartSlice, CartItem, cartApi
│   │   ├── auth/            # вхід, authSlice, AuthForm
│   │   ├── orders/          # замовлення, ordersSlice
│   │   └── favorites/       # улюблене, favoritesSlice
│   ├── layouts/             # MainLayout
│   ├── pages/               # Home, Product, Cart, Profile
│   ├── routes/              # AppRoutes
│   ├── services/
│   │   ├── api/             # baseApi, endpoints
│   │   └── storage/         # localStorage helpers
│   ├── utils/               # mockData, constants, helpers
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── .env.example
├── package.json
├── tailwind.config.js
└── vite.config.ts
```

## Встановлення та запуск

### Локальний запуск

```bash
cd my-react-app
npm install
npm run dev
```

Відкрити: **http://localhost:5173**


## Redux: модулі стану

| Slice | Призначення |
|-------|-------------|
| `products` | Каталог, статус завантаження (`fetchProducts`) |
| `cart` | Товари в кошику, `cartBump` для анімації лічильника |
| `auth` | Користувач, токен (`loginUser`, `logout`) |
| `orders` | Історія замовлень (`createOrder`) |
| `favorites` | ID улюблених товарів (`toggleFavorite`) |

