import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import CustomerForm from '../../components/CustomerForm/CustomerForm';
import './CustomerFormPage.css';

const CustomerFormPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        phone_number: ''
    });

    useEffect(() => {
        if (id) {
            axios.get(`https://srinivas-qwipo-backend-api.onrender.com/api/customers/${id}`)
                .then(res => setFormData(res.data.data))
                .catch(err => console.error(err));
        }
    }, [id]);

    const onChangeInput = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmitForm = (e) => {
        e.preventDefault();
        if (id) {
            axios.put(`https://srinivas-qwipo-backend-api.onrender.com/api/customers/${id}`, formData)
                .then(() => navigate('/'))
                .catch(err => console.error(err));
        } else {
            axios.post(`https://srinivas-qwipo-backend-api.onrender.com/api/customers`, formData)
                .then(() => navigate('/'))
                .catch(err => console.error(err));
        }
    };

    return (
        <div className="customer-form-page">
            <h1 className={id ? "customer-form-heading edit-customer" : "customer-form-heading"}>
                {id ? "Edit Customer" : "Add New Customer"}
            </h1>
            <CustomerForm
                formData={formData}
                onChangeInput={onChangeInput}
                onSubmitForm={onSubmitForm}
                isEdit={!!id}
            />
        </div>
    );
}

export default CustomerFormPage;
