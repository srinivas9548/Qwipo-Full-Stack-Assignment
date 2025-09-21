import './AddressList.css';

const AddressList = ({ addresses, onDelete, onEdit }) => {
    return (
        <ul className="address-list">
            {addresses.length === 0 && (
                <li className="no-results">No addresses found.</li>
            )}
            {addresses.map(address => (
                <li key={address.id} className="address-item">
                    
                    <span className="address-text">
                        {address.address_details}, {address.city}, {address.state} - {address.pin_code}
                    </span>

                    <div className="address-actions">
                        <button className="btn-edit" onClick={() => onEdit(address)}>Edit</button>
                        <button className="btn-delete" onClick={() => onDelete(address.id)}>Delete</button>
                    </div>
                </li>
            ))}
        </ul>
    );
}

export default AddressList;