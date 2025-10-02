// src/pages/reportes/ReportesPage.jsx
import React, { useState } from 'react';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs'; // npm install react-tabs
import 'react-tabs/style/react-tabs.css';
import ReporteIngresos from './ReporteIngresos';
import ReporteEgresos from './ReporteEgresos';
import ReporteResumen from './ReporteResumen';
import '../../styles/ReportesPage.css'; // Archivo CSS para estilos del panel de reportes

const ReportesPage = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="reportes-container">
      <h1>Reportes Financieros</h1>
      <Tabs selectedIndex={activeTab} onSelect={(index) => setActiveTab(index)} className="reportes-tabs">
        <TabList>
          <Tab>Ingresos</Tab>
          <Tab>Egresos</Tab>
          <Tab>Resumen</Tab>
        </TabList>

        <TabPanel>
          <ReporteIngresos />
        </TabPanel>
        <TabPanel>
          <ReporteEgresos />
        </TabPanel>
        <TabPanel>
          <ReporteResumen />
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReportesPage;