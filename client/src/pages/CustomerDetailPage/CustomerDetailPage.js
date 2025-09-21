import { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import AddressList from '../../components/AddressList/AddressList';
import AddressForm from '../../components/AddressForm/AddressForm';
import { FaPhoneAlt } from "react-icons/fa";
import './CustomerDetailPage.css';

const CustomerDetailPage = () => {
    const { id } = useParams();
    const [customer, setCustomer] = useState(null);
    const [addresses, setAddresses] = useState([]);
    const [formData, setFormData] = useState({
        address_details: '',
        city: '',
        state: '',
        pin_code: ''
    });
    const [editingAddressId, setEditingAddressId] = useState(null);

    const fetchCustomer = useCallback(() => {
        axios.get(`https://srinivas-qwipo-backend-api.onrender.com/api/customers/${id}`)
            .then(res => setCustomer(res.data.data))
            .catch(err => console.error(err));
    }, [id]);

    const fetchAddresses = useCallback(() => {
        axios.get(`https://srinivas-qwipo-backend-api.onrender.com/api/customers/${id}/addresses`)
            .then(res => setAddresses(res.data.data))
            .catch(err => console.error(err));
    }, [id]);

    useEffect(() => {
        fetchCustomer();
        fetchAddresses();
    }, [fetchCustomer, fetchAddresses]);

    const onDeleteAddress = (addressId) => {
        if (window.confirm('Delete this address?')) {
            axios.delete(`https://srinivas-qwipo-backend-api.onrender.com/api/addresses/${addressId}`)
                .then(() => fetchAddresses())
                .catch(err => console.error(err));
        }
    };

    const onEditAddress = (address) => {
        setFormData({
            address_details: address.address_details,
            city: address.city,
            state: address.state,
            pin_code: address.pin_code
        });
        setEditingAddressId(address.id);
    };

    const onChangeInput = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmitAddress = (e) => {
        e.preventDefault();

        if (editingAddressId) {
            // Update existing address
            axios.put(`https://srinivas-qwipo-backend-api.onrender.com/api/addresses/${editingAddressId}`, formData)
                .then(() => {
                    setFormData({ address_details: '', city: '', state: '', pin_code: '' });
                    setEditingAddressId(null);
                    fetchAddresses();
                })
                .catch(err => console.error(err));
        } else {
            // Add new address
            axios.post(`https://srinivas-qwipo-backend-api.onrender.com/api/customers/${id}/addresses`, formData)
                .then(() => {
                    setFormData({ address_details: '', city: '', state: '', pin_code: '' });
                    fetchAddresses();
                })
                .catch(err => console.error(err));
        }
    };

    if (!customer) {
        return (
            <div className="loader-container">
                <div className="loader-spinner"></div>
            </div>
        );
    }

    return (
        <div className="customer-detail-main-page">
            <div className="customer-detail-page">
                <h1 className="customer-full-name">{customer.first_name} {customer.last_name}</h1>
                <p className="customer-phone-number">
                    <FaPhoneAlt className="phone-call-icon" /> {customer.phone_number}
                </p>

                <h2 className="customer-addreses-heading">Addresses</h2>
                <AddressList
                    addresses={addresses}
                    onDelete={onDeleteAddress}
                    onEdit={onEditAddress}
                />

                <h3 className={editingAddressId ? "customer-new-addresses-heading edit-mode" : "customer-new-addresses-heading"}>
                    {editingAddressId ? "Edit Address" : "Add New Address"}
                </h3>
                <AddressForm
                    formData={formData}
                    onChangeInput={onChangeInput}
                    onSubmitAddress={onSubmitAddress}
                    isEdit={!!editingAddressId}
                />
            </div>
        </div>
    );
}

export default CustomerDetailPage;
