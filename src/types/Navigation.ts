import { Product } from './Product';

export type RootStackParamList = {
  MainTabs: undefined;
};

export type MainTabParamList = {
  Products: undefined;
  Cart: undefined;
};

export type ProductStackParamList = {
  ProductList: undefined;
  ProductDetail: { product: Product };
};