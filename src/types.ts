export interface BudgetItem {
  id: string;
  name: string;
  category: string;
  cost: number;
}

export interface TaskItem {
  id: string;
  text: string;
  category: string;
  completed: boolean;
}

export interface ReminderItem {
  id: string;
  title: string;
  time: string;
}

export interface VendorItem {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  status: 'Booked' | 'Pending' | 'Contacted';
}
