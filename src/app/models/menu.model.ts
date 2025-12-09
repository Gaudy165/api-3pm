export interface MenuModel {
  id: number;
  menuName: string;
  route: string;
  isAkses: number; // apakah menu ini bisa diakses
  isCreate: number; // apakah menu ini bisa di-CRUD
  isSpecialAction: number; //apakah punya aksi khusus
  menuOrder: number;
}