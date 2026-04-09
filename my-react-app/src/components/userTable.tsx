import { useState } from "react";
import type{ SortingState } from "@tanstack/react-table";
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  getFilteredRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";


// from interface User 
type User = {
  id: number;
  name: string;
  email: string;
  age: number;
};

const data: User[] = [
  { id: 1, name: "John", email: "john@test.com", age: 25 },
  { id: 2, name: "Jane", email: "jane@test.com", age: 30 },
  { id: 3, name: "Mike", email: "mike@test.com", age: 28 },
  { id: 4, name: "Sara", email: "sara@test.com", age: 22 },
  { id: 5, name: "David", email: "david@test.com", age: 35 },
  { id: 6, name: "Anna", email: "anna@test.com", age: 27 },
  { id: 7, name: "Tom", email: "tom@test.com", age: 31 },
  { id: 8, name: "Linda", email: "linda@test.com", age: 29 },
  { id: 9, name: "Chris", email: "chris@test.com", age: 33 },
  { id: 10, name: "Emma", email: "emma@test.com", age: 24 },
  { id: 11, name: "Robert", email: "robert@test.com", age: 38 },
  { id: 12, name: "Sophia", email: "sophia@test.com", age: 26 },
  { id: 13, name: "Daniel", email: "daniel@test.com", age: 34 },
  { id: 14, name: "Olivia", email: "olivia@test.com", age: 23 },
  { id: 15, name: "James", email: "james@test.com", age: 32 },
  { id: 16, name: "Isabella", email: "isabella@test.com", age: 28 },
  { id: 17, name: "William", email: "william@test.com", age: 36 },
  { id: 18, name: "Mia", email: "mia@test.com", age: 21 },
  { id: 19, name: "Ethan", email: "ethan@test.com", age: 27 },
  { id: 20, name: "Ava", email: "ava@test.com", age: 25 },
];




export default function UserTable() {


// Define table columns
  const columns: ColumnDef<User>[] = [
  { accessorKey: "id", header: "ID" },
  { accessorKey: "name", header: "Name" },
  { accessorKey: "email", header: "Email" },
  { accessorKey: "age", header: "Age" },
];

const [globalFilter, setGlobalFilter] = useState("");
const [sorting, setSorting] = useState<SortingState>([]);
const table = useReactTable({
  data,
  columns,
  state: {
    sorting,
    globalFilter,
  },
  onSortingChange: setSorting,
  onGlobalFilterChange: setGlobalFilter,
  getCoreRowModel: getCoreRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
});



 

  return (
    
    <>
      <input
  type="text"
  placeholder="Search name or email..."
  value={globalFilter ?? ""}
  onChange={(e) => setGlobalFilter(e.target.value)}
  style={{ marginBottom: "10px", padding: "5px" }}
/>

    <table border={1} cellPadding={8}>
        <div style={{ marginTop: "10px" }}>
 
</div>

      <thead>
        {table.getHeaderGroups().map(headerGroup => (
          <tr key={headerGroup.id}>
            {headerGroup.headers.map(header => (
             <th
  key={header.id}
  onClick={header.column.getToggleSortingHandler()}
  style={{ cursor: "pointer" }}
>
  {flexRender(header.column.columnDef.header, header.getContext())}
  {header.column.getIsSorted() === "asc" ? " 🔼" : ""}
  {header.column.getIsSorted() === "desc" ? " 🔽" : ""}
</th>

            ))}
          </tr>
        ))}
      </thead>

      <tbody>
        {table.getRowModel().rows.map(row => (
          <tr key={row.id}>
            {row.getVisibleCells().map(cell => (
              <td key={cell.id}>
                {flexRender(
                  cell.column.columnDef.cell,
                  cell.getContext()
                )}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
       <button onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()}>
    Previous
  </button>

  <span style={{ margin: "0 10px" }}>
    Page {table.getState().pagination.pageIndex + 1} of{" "}
    {table.getPageCount()}
  </span>

  <button onClick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
    Next
  </button>
    </table>
    </>
  );
}
