
import React from 'react';
import './App.css';
import VehicleForm from './components/VehicleForm';
import VehicleInfo from './components/VehicleInfo';

function App() {
  const [refresh, setRefresh] = React.useState(false);
  return (
    <div className="App">
      <h1>Vehicle Management</h1>
      <VehicleForm onCreated={() => setRefresh(r => !r)} />
      <hr />
      <VehicleInfo key={refresh} />
    </div>
  );
}

export default App;
