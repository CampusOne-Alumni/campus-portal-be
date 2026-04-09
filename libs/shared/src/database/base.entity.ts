// This is the skeleton for every single table in your system
export abstract class CampusOneBaseEntity {
  // The most important column for your School ID Audit
  tenant_id!: string; 

  // Standard tracking columns
  created_at!: Date;
  updated_at!: Date;
  
  // Optional: deleted_at for "Soft Deletes"
  deleted_at?: Date;
}