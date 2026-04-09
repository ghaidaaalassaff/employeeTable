import type { Employee } from "../types/employee";
import { useState } from "react";
import  { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { employeeSchema, type EmployeeFormData } from "../validation/employee.schema";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";
  //initial values for form 
  //error of (⚠️ Invalid input: expected number, received string) solved by valueAsNumber:true in useForm register for age
  //check the array if it has data or not
const mockEmployees: Employee[] = [//mock data like seed data 
 { id: 1, name: "John", email: "john@test.com", age: 25 ,role:"Staff",department:"Operations",isActive:true},
  { id: 2, name: "Jane", email: "jane@test.com", age: 30 ,role:"Staff",department:"Operations",isActive:true},
  { id: 3, name: "Mike", email: "mike@test.com", age: 28 ,role:"Staff",department:"Operations",isActive:true},
  { id: 4, name: "Sara", email: "sara@test.com", age: 22 ,role:"Staff",department:"Operations",isActive:true},
  { id: 5, name: "David", email: "david@test.com", age: 35 ,role:"Manager",department:"Warehouse",isActive:true},
  { id: 6, name: "Anna", email: "anna@test.com", age: 27,role:"Staff",department:"Operations",isActive:true },
  { id: 7, name: "Tom", email: "tom@test.com", age: 31,role:"Staff",department:"Operations",isActive:true },
  { id: 8, name: "Linda", email: "linda@test.com", age: 29,role:"Staff",department:"Operations",isActive:true },
  { id: 9, name: "Chris", email: "chris@test.com", age: 33,role:"Staff",department:"Operations",isActive:true },
  { id: 10, name: "Emma", email: "emma@test.com", age: 24 ,role:"Staff",department:"Warehouse",isActive:true},
  { id: 11, name: "Robert", email: "robert@test.com", age: 38 ,role:"Admin",department:"Warehouse",isActive:true},
  { id: 12, name: "Sophia", email: "sophia@test.com", age: 26 ,role:"Staff",department:"Operations",isActive:true},
  { id: 13, name: "Daniel", email: "daniel@test.com", age: 34 ,role:"Manager",department:"Operations",isActive:true},
  { id: 14, name: "Olivia", email: "olivia@test.com", age: 23 ,role:"Staff",department:"Operations",isActive:true},
  { id: 15, name: "James", email: "james@test.com", age: 32,role:"Staff",department:"Operations",isActive:true },
  { id: 16, name: "Isabella", email: "isabella@test.com", age: 28,role:"Staff",department:"Operations",isActive:true },
  { id: 17, name: "William", email: "william@test.com", age: 36 ,role:"Admin",department:"Operations",isActive:true},
  { id: 18, name: "Mia", email: "mia@test.com", age: 21 ,role:"Staff",department:"Operations",isActive:true},
  { id: 19, name: "Ethan", email: "ethan@test.com", age: 27 ,role:"Staff",department:"Warehouse",isActive:true},
  { id: 20, name: "Ava", email: "ava@test.com", age: 25,role:"Staff",department:"Warehouse",isActive:true },
];



export const EmployeePage = () => {
  const [employees, setEmployees] = useState<Employee[]>(mockEmployees);//is active status toggle 
  const [editingId, setEditingId] = useState<number | null>(null);//track which employee is being edited(Are we editing an employee right now?)
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [globalFilter, setGlobalFilter] = useState("");
  const editEmployee = (emp: Employee) => {//function to edit employee 
  setEditingId(emp.id);
  setValue("name", emp.name);
  setValue("email", emp.email);
  setValue("age", emp.age);
};
const toggleStatus = (id: number) => {//edit active status 
    setEmployees(
      employees.map((emp) =>
        emp.id === id ? { ...emp, isActive: !emp.isActive } : emp
      )
    );
  };
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
  } = useForm<EmployeeFormData>({
  
    resolver: zodResolver(employeeSchema),
  });
  const columns: ColumnDef<Employee>[] = [
{accessorKey: "name",header: "Name"},
{accessorKey: "email",header: "Email"},
{accessorKey: "role",header: "Role"},
{accessorKey: "department",header: "Department"},
{accessorKey: "isActive",header: "Status",cell: info => info.getValue() ? 'Active' : 'Inactive'},
{id: "actions",header: "Actions",cell: info => {
  const emp = info.row.original;
  return (
    <div className="flex gap-3">
      <button onClick={()=> editEmployee(emp)} className="text-blue-600 hover:underline" title="Edit" >Edit</button>
      <button onClick={() => toggleStatus(emp.id)} className="text-orange-600 hover:underline" title={emp.isActive ? "Deactivate" : "Activate"}>{emp.isActive ? 'Active' : 'Inactive'}</button>
      <button onClick={() => setEmployees(employees.filter((e) => e.id !== emp.id))} className="text-red-600 hover:underline" title="Delete"  >Delete
      </button>
    </div>
  )
}
}
];
const table = useReactTable<Employee>({//if i want a multiple page view, i need to use table plugin globally
  data: employees,
  columns,
  state: {
    
    globalFilter,
  },
  initialState: {
    pagination: { pageSize: 5 },
  },
  onGlobalFilterChange: setGlobalFilter,
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
});

  

  const saveEmployee = (data: EmployeeFormData) => {
    if (editingId) {
      console.log("Updating employee with ID:", editingId, "Name:", data.name, "Email:", data.email);
      setEmployees(
        employees.map((emp) =>
          emp.id === editingId ? { ...emp, ...data } : emp//if emp.id matches editingId,update name email otherwise keep unchanged
        )
      );
      console.log("Employee updated successfully!");
      setEditingId(null);//stop editing, go back to adding new employees.
    } else {
      const newEmployee: Employee = {
        id: Date.now(),
        name: data.name,
        email: data.email,
        age: data.age,
        role: "Staff",
        department: "Warehouse",
        isActive: true,
      };
      console.log("Adding new employee:", newEmployee);
      setEmployees([ //adding new employee 
        ...employees,
        newEmployee
      ]);
      console.log("Employee added successfully! Total employees:", employees.length + 1);
    }
    
    //clear form fields after saving Resetting avoids confusion for next entry 
    reset();
  };//end of saveEmployee function

  return (//JSX code for rendering the employee page
    
      <div className="w-full max-w-6xl">
       
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Employee Management</h1>
          <p className="text-gray-600 text-lg">Manage your employees efficiently</p>
        </div>

        <div className="bg-white rounded-lg shadow border border-gray-200">
         
          
<div className="bg-white rounded-lg shadow border border-gray-200">
        
          <div className="px-8 py-6 border-b border-gray-200">
            <div className="flex flex-col sm:flex-row gap-4">
             
              <input
                placeholder="Search by name or email..."
                value={globalFilter ?? ""}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="flex-1 px-4 py-3 border border-gray-300 rounded bg-white text-gray-800 focus:outline-none focus:border-blue-500"
              />

              
              <select
                value={departmentFilter}
                onChange={(e) => {
                  const v = e.target.value;
                  setDepartmentFilter(v);
                
                  table.getColumn("department")?.setFilterValue(v === "All" ? undefined : v);
                }}
                className="px-4 py-3 border border-gray-300 rounded bg-white text-gray-800 focus:outline-none focus:border-blue-500 min-w-max"
              >
                <option value="All">All Departments</option>
                <option value="Warehouse">Warehouse</option>
                <option value="Operations">Operations</option>
              </select>
            </div>
          </div>

          <div className="px-8 py-10 border-b border-gray-200 bg-gray-50">
            <h2 className="text-base font-semibold text-gray-900 mb-8">Add New Employee</h2>
            <form onSubmit={handleSubmit(saveEmployee)}>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div>
                  <input
                  placeholder="Employee Name"
                    {...register("name")}
                    
                    className="w-full px-4 py-3 border border-gray-300 rounded bg-white text-gray-800 text-sm focus:outline-none focus:border-blue-500"
                  />
                  {errors.name && <p className="text-red-600 text-xs mt-3">⚠️ {errors.name.message}</p>} {/*&& is for logic purpose */}
                </div>

                <div>
                  <input
                    placeholder="Email Address"
                    {...register("email")}
                    className="w-full px-4 py-3 border border-gray-300 rounded bg-white text-gray-800 text-sm focus:outline-none focus:border-blue-500"
                  />
                  {errors.email && <p className="text-red-600 text-xs mt-3">⚠️ {errors.email.message}</p>}
                </div>
                <div>
                  <input
                  type="number"
                    placeholder="age"
                    {...register("age")}
                    className="w-full px-4 py-3 border border-gray-300 rounded bg-white text-gray-800 text-sm focus:outline-none focus:border-blue-500"
                  />
                  {errors.age && <p className="text-red-600 text-xs mt-3">⚠️ {errors.age.message}</p>}
                </div>

                <button type="submit" className="lg:col-span-2 px-4 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 font-medium text-sm">
                  {editingId ? "Update" : "Add Employee"}
                </button>
              </div>
            </form>
          </div>

          
          <div className="overflow-x-auto"> 
            <table className="w-full">
              <thead>
                {table.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id} className="border-b bg-gray-100">
            {headerGroup.headers.map(header => (
              <th key={header.id} className="p-3 text-left">
                {flexRender(
                  header.column.columnDef.header,
                  header.getContext()
                )}
              </th>
            ))}
          </tr>
        ))}
              </thead>
        
              
   <tbody className="divide-y divide-gray-200">

             { table.getRowModel().rows.length > 0 ? 
                  table.getRowModel().rows.map((row, idx) => {
                  const emp = row.original as Employee;
                  return (
                    <tr
                      key={emp.id}
                      className={`${idx % 2 === 0 ? "bg-white" : "bg-gray-50"} hover:bg-gray-100`}
                    >
                      <td className="px-6 py-5 text-sm font-medium text-gray-900">{emp.name}</td>
                      <td className="px-6 py-5 text-sm text-gray-700 hidden sm:table-cell">{emp.email}</td>
                      <td className="px-6 py-5 text-sm text-gray-700 hidden md:table-cell">
                        <span className="inline-flex px-3 py-1 rounded-md bg-blue-50 text-blue-700 text-xs font-medium">
                          {emp.role}
                        </span>
                      </td>
                      <td className="px-6 py-5 text-sm text-gray-700 hidden lg:table-cell">
                        <span className="inline-flex px-3 py-1 rounded-md bg-green-50 text-green-700 text-xs font-medium">
                          {emp.department}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex px-3 py-1 rounded-md text-xs font-medium ${
                            emp.isActive ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"
                          }`}
                        >
                          {emp.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-6 py-5 flex gap-3">
                        <button
                          onClick={() => editEmployee(emp)}
                          className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded text-sm font-medium"
                          title="Edit"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => toggleStatus(emp.id)}
                          className="px-4 py-2 text-orange-600 hover:bg-orange-50 rounded text-sm font-medium"
                          title={emp.isActive ? "Deactivate" : "Activate"}
                        >
                          {emp.isActive ? "Active" : "Inactive"}
                        </button>

                        <button
                          onClick={() => setEmployees((prev) => prev.filter((e) => e.id !== emp.id))}
                          className="px-4 py-2 text-red-600 hover:bg-red-50 rounded text-sm font-medium"
                          title="Delete"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
                : (
                  <tr>
                    <td colSpan={6} className="px-6 py-5 text-center text-gray-500">
                      No employees found.
                    </td>
                  </tr>
                )
              } 
              </tbody>
              <tr>
                <td colSpan={6} className="px-8 py-6 border-t border-gray-200">
                  <div className="flex items-center justify-center gap-4">
                    <button 
                      onClick={() => table.previousPage()} 
                      disabled={!table.getCanPreviousPage()}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm transition-colors"
                    >
                      Previous
                    </button>

                    <span className="flex items-center gap-2 text-sm font-medium text-gray-700">
                      <span>Page</span>
                      <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded font-semibold">
                        {table.getState().pagination.pageIndex + 1}
                      </span>
                      <span>of</span>
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded font-semibold">
                        {table.getPageCount()}
                      </span>
                    </span>

                    <button 
                      onClick={() => table.nextPage()} 
                      disabled={!table.getCanNextPage()}
                      className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed font-medium text-sm transition-colors"
                    >
                      Next
                    </button>
                  </div>
                </td>
              </tr>
            </table>
          </div>

          
          <div className="px-8 py-10 bg-gray-50 border-t border-gray-200 flex flex-col sm:flex-row gap-10">
            <div>
              <p className="text-gray-600 text-xs font-medium">Total Employees</p>
              <p className="text-2xl font-bold text-gray-900">{employees.length}</p>
            </div>
            <div>
              <p className="text-gray-600 text-xs font-medium">Active</p>
              <p className="text-2xl font-bold text-green-600">{employees.filter(e => e.isActive).length}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
