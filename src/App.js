import React, { Suspense, lazy } from 'react';
import UserProfile from './exercises/Part1/FetchMachine';
import Dashboard from './exercises/Part2/Dashboard';
import { Tabs } from './exercises/Part3/Tabs';
import Modal from './exercises/Part3/Modal';

// Ex 2.3: Lazy load AdminPanel [cite: 67, 71]
const AdminPanel = lazy(() => new Promise(res => {
  setTimeout(() => res(import('./exercises/Part2/AdminPanel')), 1000);
}));

function App() {
  const [isModalOpen, setModalOpen] = React.useState(false);

  return (
    <div className="App" style={{ padding: '20px' }}>
      <h1>React Advanced Lab 5</h1>

      <section>
        <h2>Part 1: State Management (useReducer)</h2>
        <UserProfile />
      </section>

      <hr />

      <section>
        <h2>Part 2: Performance (Check Console for Renders)</h2>
        <Dashboard />
      </section>

      <hr />

      <section>
        <h2>Part 2.3: Code Splitting</h2>
        <Suspense fallback={<div>Loading Admin Panel...</div>}>
          <AdminPanel />
        </Suspense>
      </section>

      <hr />

      <section>
        <h2>Part 3.1: Compound Components</h2>
        <Tabs defaultIndex={0}>
          <Tabs.List>
            <Tabs.Tab index={0}>React</Tabs.Tab>
            <Tabs.Tab index={1}>Redux</Tabs.Tab>
          </Tabs.List>
          <div style={{ padding: '10px', border: '1px solid #ccc' }}>
            <Tabs.Panel index={0}>React is a library for building UIs[cite: 91].</Tabs.Panel>
            <Tabs.Panel index={1}>Redux is a predictable state container[cite: 92].</Tabs.Panel>
          </div>
        </Tabs>
      </section>

      <hr />

      <section>
        <h2>Part 3.2: Portals</h2>
        <div style={{ overflow: 'hidden', border: '2px solid red', padding: '10px' }}>
          <p>This container has overflow: hidden[cite: 98].</p>
          <button onClick={() => setModalOpen(true)}>Open Portal Modal</button>
          <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)}>
            <h3>I am inside a Portal!</h3>
            <p>I escaped the red border's overflow hidden.</p>
          </Modal>
        </div>
      </section>
    </div>
  );
}

export default App;