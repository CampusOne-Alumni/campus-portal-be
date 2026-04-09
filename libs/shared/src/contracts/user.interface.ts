import { UserRole } from './enums';

export interface IUser {
  user_id: string;      // Standardized name
  tenant_id: string;    // Required for your multi-tenant audit
  email: string;
  role: UserRole;
  full_name: string;
  created_at: Date;
}

export interface IStudent extends IUser {
  student_id: string;   // No more "sID" or "studentID" confusion
  graduation_year?: number;
}