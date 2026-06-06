//import { useEmployeeAccess } from 'viteViteHost/useEmployeeAccess';

const { useEmployeeAccess } = await import('viteViteHost/useEmployeeAccess');
import './App.css';

export default function RemoteApp() {
  console.log('[remote] imported useEmployeeAccess', useEmployeeAccess);

  // Intentional reproduction: in the browser this federated hook is a React
  // remote proxy while pending, so this call returns undefined/null instead of
  // the host hook result. Destructuring then throws at runtime.
  const { selectedEmployee } = useEmployeeAccess();

  return (
    <div>
      <p>If the hook were callable, the remote would render the selected employee:</p>
      <pre>{JSON.stringify(selectedEmployee, null, 2)}</pre>
    </div>
  );
}
