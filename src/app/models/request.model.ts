export interface RequestModel {
  id: number;
  requestNo: string;
  userId: number;
  equipmentId: number;
  equipment: string;
  modelName: string;
  latitude: number;
  longitude: number;
  description: string;
  capture: string;
  status: string;
  agentId: number;
  details: RequestDetail[];
  user: RequestUser;
  createdate: string;
  createBy: number;
}

export interface RequestDetail {
  idDetail: number;
  requestId: number;
  serviceId: number;
  service: string;
}

export interface RequestUser {
  fullName: string;
  emailAddress: string;
  companyName: string;
  telp: string;
}