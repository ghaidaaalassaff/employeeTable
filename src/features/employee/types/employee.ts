export type EmployeeRole = "Admin" | "Manager" | "Staff";
export type EmployeeDepartment = "Operations" | "Warehouse" ;
export type Employee= {
  id: number;
  name: string;
  email: string;
  age: number;
  role: EmployeeRole;
  department: string;
  isActive: boolean;
}
