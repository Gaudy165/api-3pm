export interface RoleAccessModel {
  id: number;
  roleId: number;
  menuId: number;
  akses: number;
}

export interface RoleModel {
  id: number;
  roleName: string;
  roleAccess: RoleAccessModel[];
}