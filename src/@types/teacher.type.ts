export interface TeacherType {
  id: string;
  fullName: string;
  email: string;
  isActive: boolean;
  isDelete: boolean;
  level: string | null;
  specification: string | null;
  hourPrice: number;
  rating: number;
  phoneNumber: string;
  createdAt: string;
}

export interface DeleteReasonModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
  isLoading: boolean;
}

export interface TeacherEditModalProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  teacher: any;
  refetch: () => void;
}
