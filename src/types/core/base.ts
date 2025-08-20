export interface BaseEntity {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export type ID = string;
export type Timestamp = Date;
export type Status = 'active' | 'inactive' | 'pending' | 'suspended'; 