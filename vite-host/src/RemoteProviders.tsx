import { createContext, type ReactNode, useContext, useState } from 'react';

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

const EmployeeAccessContext = createContext<EmployeeAccessState | null>(null);

const employees: Employee[] = [
  {
    id: 'E-123',
    name: 'Avery Chen',
    permissions: ['territory:read'],
  },
  {
    id: 'E-456',
    name: 'Sam Rivera',
    permissions: ['territory:read', 'territory:write'],
  },
  {
    id: 'E-789',
    name: 'Jordan Lee',
    permissions: ['territory:admin'],
  },
];

type RemoteProvidersProps = {
  children: ReactNode;
};

export function RemoteProviders({ children }: RemoteProvidersProps) {
  const [employeeId, setEmployeeId] = useState(employees[0].id);
  const selectedEmployee = employees.find((employee) => employee.id === employeeId) ?? employees[0];
  const value: EmployeeAccessState = {
    employeeId,
    employees,
    selectedEmployee,
    setEmployeeId,
  };

  console.log('[host] EmployeeAccessProvider render', value);

  return (
    <EmployeeAccessContext.Provider value={value}>{children}</EmployeeAccessContext.Provider>
  );
}

export function useEmployeeAccess(): EmployeeAccessState {
  const value = useContext(EmployeeAccessContext);
  if (!value) {
    throw new Error('useEmployeeAccess must be used within RemoteProviders');
  }

  console.log('[host] real useEmployeeAccess implementation invoked', value);
  return value;
}
