import { Suspense } from 'react';
import RemoteApp from 'viteViteRemote/App';
import { RemoteProviders, useEmployeeAccess } from './RemoteProviders';

function HostEmployeePicker() {
  const { employeeId, employees, selectedEmployee, setEmployeeId } = useEmployeeAccess();

  return (
    <section className="panel panel-host">
      <h2>Host stateful hook</h2>
      <p>
        The host owns this state. Changing the dropdown updates the value
        returned by the local <code>useEmployeeAccess()</code> hook.
      </p>
      <label>
        Active employee
        <select value={employeeId} onChange={(event) => setEmployeeId(event.currentTarget.value)}>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name}
            </option>
          ))}
        </select>
      </label>
      <pre>{JSON.stringify(selectedEmployee, null, 2)}</pre>
    </section>
  );
}

export default function HostApp() {
  return (
    <main>
      <h1>@module-federation/vite callable export repro</h1>
      <p className="lede">
        The host exposes one stateful hook. The remote imports that hook and
        calls it during render.
      </p>

      <RemoteProviders>
        <HostEmployeePicker />

        <section className="panel panel-remote">
          <h2>Remote rendered by host</h2>
          <Suspense fallback={<p>Loading remote app...</p>}>
            <RemoteApp />
          </Suspense>
        </section>
      </RemoteProviders>
    </main>
  );
}
