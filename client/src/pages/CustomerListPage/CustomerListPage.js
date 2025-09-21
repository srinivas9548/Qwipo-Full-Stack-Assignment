import { useState, useEffect } from 'react';
import axios from 'axios';
import CustomerList from '../../components/CustomerList/CustomerList';
import './CustomerListPage.css';

const CustomerListPage = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [sortOption, setSortOption] = useState('default');

    const fetchCustomers = () => {
        setLoading(true);
        axios.get('https://srinivas-qwipo-backend-api.onrender.com/api/customers')
            .then(res => setCustomers(res.data.data))
            .catch(err => console.error(err))
            .finally(() => setLoading(false));
    };

    useEffect(() => {
        fetchCustomers();
    }, []);

    const onDeleteCustomer = (id) => {
        if (window.confirm('Are you sure you want to delete this customer?')) {
            axios.delete(`https://srinivas-qwipo-backend-api.onrender.com/api/customers/${id}`)
                .then(() => fetchCustomers())
                .catch(err => console.error(err));
        }
    };

    const filteredCustomers = customers.filter(customer =>
        customer.first_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.last_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        customer.phone_number.includes(searchTerm)
    );

    const sortedCustomers = [...filteredCustomers].sort((a, b) => {
        if (sortOption === 'az') return a.first_name.localeCompare(b.first_name);
        if (sortOption === 'za') return b.first_name.localeCompare(a.first_name);
        if (sortOption === 'phoneAsc') return a.phone_number.localeCompare(b.phone_number);
        if (sortOption === 'phoneDesc') return b.phone_number.localeCompare(a.phone_number);
        return 0;
    });

    return (
        <div className="customer-list-page">
            <h1 className="customer-management-heading">Customer Management</h1>

            <div className="search-container">
                <input
                    type="text"
                    placeholder="Search by name or phone..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />

                <select value={sortOption} onChange={(e) => setSortOption(e.target.value)}>
                    <option value="default">Sort By</option>
                    <option value="az">Name A-Z</option>
                    <option value="za">Name Z-A</option>
                    <option value="phoneAsc">Phone Asc</option>
                    <option value="phoneDesc">Phone Desc</option>
                </select>
            </div>

            {loading ? (
                <div className="loader-container">
                    <div className="loader-spinner"></div>
                </div>
            ) : (
                sortedCustomers.length > 0 ? (
                    <CustomerList customers={sortedCustomers} onDelete={onDeleteCustomer} />
                ) : (
                    <p className="no-results">No customers found matching your search.</p>
                )
            )}
        </div>
    );
}

export default CustomerListPage;