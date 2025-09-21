import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import CustomerListPage from './pages/CustomerListPage/CustomerListPage';
import CustomerDetailPage from './pages/CustomerDetailPage/CustomerDetailPage';
import CustomerFormPage from './pages/CustomerFormPage/CustomerFormPage';
import NotFoundPage from './components/NotFoundPage/NotFoundPage';
import './App.css';

const App = () => {
    return (
        <BrowserRouter>
            <nav className="nav-bar">
                <NavLink to="/" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Customers</NavLink>
                <NavLink to="/add" className={({ isActive }) => isActive ? 'nav-link active' : 'nav-link'}>Add Customer</NavLink>
            </nav>

            <Routes>
                <Route path="/" element={<CustomerListPage />} />
                <Route path="/add" element={<CustomerFormPage />} />
                <Route path="/edit/:id" element={<CustomerFormPage />} />
                <Route path="/customers/:id" element={<CustomerDetailPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
