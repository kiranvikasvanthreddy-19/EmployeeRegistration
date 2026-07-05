import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

function EmployeeForm({ onSubmit, editingEmployee }) {
    const initialState = {
        employeeId: "",
        fullName: "",
        email: "",
        phone: "",
        gender: "Male",
        dob: "",
        department: "",
        salary: "",
        address: "",
        joiningDate: "",
    };

    const [formData, setFormData] = useState(initialState);

    useEffect(() => {
        if (editingEmployee) {
            setFormData({
                ...editingEmployee,
                dob: editingEmployee.dob?.substring(0, 10),
                joiningDate: editingEmployee.joiningDate?.substring(0, 10)
            });
        } else {
            setFormData(initialState);
        }
    }, [editingEmployee]);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData);

        if (!editingEmployee) {
            setFormData(initialState);
        }
    };

    return (
        <div className="card p-4">
            <h3 className="text-center mb-4">
                {editingEmployee ? "Update Employee" : "Employee Registration"}
            </h3>

            <form onSubmit={handleSubmit}>
                <div className="row g-3">

                    <div className="col-md-6">
                        <input
                            type="text"
                            name="employeeId"
                            className="form-control"
                            placeholder="Employee ID"
                            value={formData.employeeId}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="col-md-6">
                        <input
                            type="text"
                            name="fullName"
                            className="form-control"
                            placeholder="Full Name"
                            value={formData.fullName}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="col-md-6">
                        <input
                            type="email"
                            name="email"
                            className="form-control"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="col-md-6">
                        <input
                            type="text"
                            name="phone"
                            className="form-control"
                            placeholder="Phone"
                            value={formData.phone}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="col-md-6">
                        <select
                            name="gender"
                            className="form-select"
                            value={formData.gender}
                            onChange={handleChange}
                        >
                            <option>Male</option>
                            <option>Female</option>
                            <option>Other</option>
                        </select>
                    </div>

                    <div className="col-md-6">
                        <label className="form-label fw-semibold">
                            Date of Birth
                        </label>

                        <DatePicker
                            selected={formData.dob ? new Date(formData.dob) : null}
                            onChange={(date) =>
                                setFormData({
                                    ...formData,
                                    dob: date
                                })
                            }
                            placeholderText="Date of Birth"
                            className="form-control"
                            dateFormat="dd/MM/yyyy"
                            showMonthDropdown
                            showYearDropdown
                            dropdownMode="select"
                            isClearable
                        />
                    </div>

                    <div className="col-md-6">
                        <input
                            type="text"
                            name="department"
                            className="form-control"
                            placeholder="Department"
                            value={formData.department}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="col-md-6">
                        <input
                            type="number"
                            name="salary"
                            className="form-control"
                            placeholder="Salary"
                            value={formData.salary}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="col-md-6">
                       <label className="form-label fw-semibold">
                          Joining Date
                        </label>

                        <DatePicker
                            selected={formData.joiningDate ? new Date(formData.joiningDate) : null}
                            onChange={(date) =>
                                setFormData({
                                    ...formData,
                                    joiningDate: date
                                })
                            }
                            placeholderText="Joining Date"
                            className="form-control"
                            dateFormat="dd/MM/yyyy"
                            showMonthDropdown
                            showYearDropdown
                            dropdownMode="select"
                            isClearable
                        />
                    </div>

                    <div className="col-12">
                        <textarea
                            name="address"
                            className="form-control"
                            rows="3"
                            placeholder="Address"
                            value={formData.address}
                            onChange={handleChange}
                            required
                        />
                    </div>


                    <div className="col-md-6 d-grid">
                        <button className="btn btn-primary">
                            {editingEmployee ? "Update Employee" : "Register Employee"}
                        </button>
                    </div>

                </div>
            </form>
        </div>
    );
}

export default EmployeeForm;