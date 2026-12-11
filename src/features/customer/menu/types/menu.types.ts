export type Category = { categoryId: number; title: string };
export type MenuItem = {
  menuItemId: number;
  title: string;
  price: number;
  image: string;
  categoryId: number;
};
