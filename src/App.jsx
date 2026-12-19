import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Schedule from './components/Schedule/Schedule';
import SubjectList from './components/Subjects/SubjectList';
import TeacherList from './components/Teachers/TeacherList';

function App() {
  return (
    <BrowserRouter><Navbar/>
      <main style={{padding: "1rem" }}>
        <Routes>
          <Route path="/" element={<Navigate to="/schedule"/>}/>
          <Route path="/schedule" element={<Schedule/>}/>
          <Route path="/subjects" element={<SubjectList/>}/>
          <Route path="/teachers" element={<TeacherList/>}/>
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;