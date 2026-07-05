function EmployeeList({ employees, onEdit, onDelete }) {
    return (
        <div className="card p-4">

            <h3 className="text-center mb-4">
                Employee List
            </h3>

            <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                    <thead className="table-dark">

                        <tr>
                            <th>Employee ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Phone</th>
                            <th>Department</th>
                            <th>Designation</th>
                            <th>Salary</th>
                            <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {employees.length === 0 ? (

                            <tr>
                                <td colSpan="8" className="text-center">
                                    No Employees Found
                                </td>
                            </tr>

                        ) : (

                            employees.map((employee) => (

                                <tr key={employee._id}>

                                    <td>{employee.employeeId}</td>

                                    <td>{employee.fullName}</td>

                                    <td>{employee.email}</td>

                                    <td>{employee.phone}</td>

                                    <td>{employee.department}</td>

                                    <td>₹ {employee.salary}</td>

                                    <td>

                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => onEdit(employee)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => onDelete(employee._id)}
                                        >
                                            Delete
                                        </button>

                                    </td>

                                </tr>

                            ))

                        )}

                    </tbody>

                </table>

            </div>

        </div>
    );
}

export default EmployeeList;