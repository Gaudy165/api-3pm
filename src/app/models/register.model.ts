export interface RegisterModel {
  id: number;
  emailAddress: string;
  password: string;
  fullName: string;
  companyName: string;
  telp: string;
  salt: string;
  roleId: number;
  roleName: string;
}
