/// <reference types="vite/client" />

declare module 'viteViteHost/useEmployeeAccess' {
  export type Employee = {
    id: string;
    name: string;
    permissions: string[];
  };

  export type EmployeeAccessState = {
    employeeId: string;
    employees: Employee[];
    selectedEmployee: Employee;
    setEmployeeId: (employeeId: string) => void;
  };

  export function useEmployeeAccess(): EmployeeAccessState;
  export default useEmployeeAccess;
}
