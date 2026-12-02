export type TProduct = {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  thumbnail: string;
};
export type TCartItem = TProduct & { count: number };

export type TSort = "ascending" | "descending" | "defaults";
