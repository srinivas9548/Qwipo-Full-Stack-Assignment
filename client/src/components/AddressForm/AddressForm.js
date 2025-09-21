import './AddressForm.css';

const AddressForm = ({ formData, onChangeInput, onSubmitAddress, isEdit }) => {
    return (
        <form onSubmit={onSubmitAddress} className="address-form">
            <input
                type="text"
                name="address_details"
                placeholder="Address Details"
                value={formData.address_details}
                onChange={onChangeInput}
                required
            />

            <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={onChangeInput}
                required
            />

            <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={onChangeInput}
                required
            />

            <input
                type="text"
                name="pin_code"
                placeholder="Pin Code"
                value={formData.pin_code}
                onChange={onChangeInput}
                required
            />

            <button type="submit" className={isEdit ? "add-update-address-btn edit-mode" : "add-update-address-btn"}>
                {isEdit ? "Update Address" : "Add Address"}
            </button>
        </form>
    );
}

export default AddressForm;
