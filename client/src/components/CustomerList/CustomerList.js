import { Link } from 'react-router-dom';
import './CustomerList.css';

const CustomerList = ({ customers, onDelete }) => {
    return (
        <div className="customer-list">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Phone No</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {customers.map(customer => (
                        <tr key={customer.id}>
                            <td>{customer.id}</td>
                            <td>{customer.first_name}</td>
                            <td>{customer.last_name}</td>
                            <td>{customer.phone_number}</td>
                            <td>
                                <Link to={`/customers/${customer.id}`} className="btn-view">View</Link>
                                <Link to={`/edit/${customer.id}`} className="btn-edit">Edit</Link>
                                <button className="btn-delete" onClick={() => onDelete(customer.id)}>Delete</button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default CustomerList;
