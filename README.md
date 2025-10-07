# React Native Shop

Простое мобильное приложение магазина на React Native с использованием TypeScript.

## Функции

- 📱 Просмотр списка продуктов
- 🔍 Детальная информация о продуктах
- 🛒 Добавление товаров в корзину
- ⚡ Управление количеством товаров в корзине
- 💾 Сохранение корзины в локальном хранилище
- 🔄 Обновление списка продуктов
- ❌ Обработка ошибок с возможностью повтора

## Технологии

- **React Native** с **TypeScript**
- **Expo** для разработки и сборки
- **React Navigation** для навигации
- **Context API** для управления состоянием
- **AsyncStorage** для локального хранения
- **FakeStore API** для данных о продуктах

## Установка и запуск

### Предварительные требования

- Node.js (версия 16 или выше)
- npm или yarn
- Expo CLI

### Установка зависимостей

```bash
npm install
```

### Запуск приложения

```bash
# Запуск в режиме разработки
npm start

# Запуск на iOS симуляторе
npm run ios

# Запуск на Android эмуляторе
npm run android

# Запуск в веб-браузере
npm run web
```

## Структура проекта

```
src/
├── components/          # Переиспользуемые компоненты
│   ├── ProductCard.tsx
│   ├── CartItem.tsx
│   ├── LoadingSpinner.tsx
│   ├── ErrorMessage.tsx
│   └── ErrorBoundary.tsx
├── screens/            # Экраны приложения
│   ├── ProductListScreen.tsx
│   ├── ProductDetailScreen.tsx
│   └── CartScreen.tsx
├── navigation/         # Настройка навигации
│   └── AppNavigator.tsx
├── context/           # Context API для состояния
│   ├── CartContext.tsx
│   └── CartReducer.ts
├── services/          # API сервисы
│   └── ApiService.ts
├── types/            # TypeScript типы
│   ├── Product.ts
│   ├── Cart.ts
│   └── Navigation.ts
└── utils/           # Утилиты и константы
    └── constants.ts
```

## API

Приложение использует [FakeStore API](https://fakestoreapi.com/) для получения данных о продуктах:

- `GET /products` - получить все продукты
- `GET /products/{id}` - получить продукт по ID

## Особенности

### Управление состоянием корзины

Корзина управляется через React Context API с useReducer. Поддерживаемые действия:
- `ADD_TO_CART` - добавление товара
- `UPDATE_QUANTITY` - изменение количества
- `REMOVE_FROM_CART` - удаление товара
- `CLEAR_CART` - очистка корзины
- `LOAD_CART` - загрузка из AsyncStorage

### Персистентность данных

Состояние корзины автоматически сохраняется в AsyncStorage и восстанавливается при запуске приложения.

### Обработка ошибок

- Глобальный ErrorBoundary для перехвата неожиданных ошибок
- Обработка сетевых ошибок с возможностью повтора
- Graceful fallback для отсутствующих изображений

## Разработка

### Добавление новых функций

1. Создайте новые компоненты в папке `components/`
2. Добавьте новые экраны в папку `screens/`
3. Обновите навигацию в `navigation/AppNavigator.tsx`
4. Добавьте новые типы в папку `types/`

### Стилизация

Используйте константы из `utils/constants.ts` для консистентного дизайна:
- `Colors` - цветовая палитра
- `Spacing` - отступы
- `FontSizes` - размеры шрифтов
- `BorderRadius` - радиусы скругления

## Лицензия

MIT