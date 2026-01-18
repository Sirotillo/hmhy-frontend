export interface AdminDetailsProps {
  admin: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export interface EditAdminProps {
  admin: any;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export interface AdminType {
  id: string;
  username: string;
  phoneNumber?: string;
  role: string;
  isActive: boolean;
  isDelete: boolean;
  createdAt: string;
  updatedAt: string;
}