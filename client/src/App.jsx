import {BrowserRouter,Routes,Route,Navigate} from 'react-router-dom';
import {AuthProvider,useAuth} from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import Login from './pages/Login';
import StudentDashboard from './pages/StudentDashboard';
import Fitment from './pages/Fitment';
import AdminDashboard from './pages/AdminDashboard';
import Drives from './pages/Drives';
function Home(){const {user}=useAuth();return <Navigate to={user?(user.role==='admin'?'/admin':'/student'):'/login'} replace/>}
function App(){return <AuthProvider><BrowserRouter><Routes><Route path="/login" element={<Login/>}/><Route path="/" element={<Home/>}/><Route element={<ProtectedRoute><Layout/></ProtectedRoute>}><Route path="/student" element={<ProtectedRoute role="student"><StudentDashboard/></ProtectedRoute>}/><Route path="/student/fitment" element={<ProtectedRoute role="student"><Fitment/></ProtectedRoute>}/><Route path="/admin" element={<ProtectedRoute role="admin"><AdminDashboard/></ProtectedRoute>}/><Route path="/admin/students" element={<ProtectedRoute role="admin"><AdminDashboard/></ProtectedRoute>}/><Route path="/admin/drives" element={<ProtectedRoute role="admin"><Drives/></ProtectedRoute>}/></Route><Route path="*" element={<Home/>}/></Routes></BrowserRouter></AuthProvider>}
export default App;
