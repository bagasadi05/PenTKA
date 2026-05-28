/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Dashboard } from "./components/Dashboard";
import { Login } from "./components/Login";

export interface Student {
  username: string;
  name: string;
  scores: {
    matematika: number;
    keteranganMatematika: string;
    bahasaIndonesia: number;
    keteranganBahasaIndonesia: string;
    rataRata: number;
  };
}

export default function App() {
  const [currentStudent, setCurrentStudent] = useState<Student | null>(null);

  return (
    <div className="min-h-screen flex flex-col">
      <Header 
        isLoggedIn={!!currentStudent} 
        onLogout={() => setCurrentStudent(null)} 
      />
      {currentStudent ? (
        <Dashboard student={currentStudent} />
      ) : (
        <Login onLogin={(student) => setCurrentStudent(student)} />
      )}
      <Footer />
    </div>
  );
}

