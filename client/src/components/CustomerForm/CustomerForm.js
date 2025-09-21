import './CustomerForm.css';

const CustomerForm = ({ formData, onChangeInput, onSubmitForm, isEdit }) => {
    return (
        <form className="customer-form" onSubmit={onSubmitForm}>
            <div className="form-group">
                <label>First Name</label>
                <input
                    type="text"
                    name="first_name"
                    value={formData.first_name}
                    onChange={onChangeInput}
                    required
                />
            </div>

            <div className="form-group">
                <label>Last Name</label>
                <input
                    type="text"
                    name="last_name"
                    value={formData.last_name}
                    onChange={onChangeInput}
                    required
                />
            </div>

            <div className="form-group">
                <label>Phone Number</label>
                <input
                    type="text"
                    name="phone_number"
                    value={formData.phone_number}
                    onChange={onChangeInput}
                    required
                />
            </div>

            <button type="submit" className={isEdit ? "add-update-customer-btn edit-mode" : "add-update-customer-btn"}>
                {isEdit ? "Update" : "Add"}
            </button>
        </form>
    );
}

export default CustomerForm;