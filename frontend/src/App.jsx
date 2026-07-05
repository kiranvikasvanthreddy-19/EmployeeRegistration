import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeList from "./components/EmployeeList";
import employeeService from "./services/employeeService";
import "./App.css";

function App() {
    const [employees, setEmployees] = useState([]);
    const [editingEmployee, setEditingEmployee] = useState(null);

    const fetchEmployees = async () => {
        try {
            const response = await employeeService.getEmployees();
            setEmployees(response.data.data);
        } catch (error) {
            console.error("Error fetching employees:", error);
        }
    };

    useEffect(() => {
        fetchEmployees();
    }, []);

    const handleSubmit = async (employeeData) => {
        try {
            if (editingEmployee) {
                await employeeService.updateEmployee(
                    editingEmployee._id,
                    employeeData
                );
                setEditingEmployee(null);
            } else {
                await employeeService.createEmployee(employeeData);
            }

            fetchEmployees();
        } catch (error) {
            alert(error.response?.data?.message || "Something went wrong");
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Delete this employee?")) return;

        try {
            await employeeService.deleteEmployee(id);
            fetchEmployees();
        } catch (error) {
            console.error(error);
        }
    };

    return (
        <>
            <Navbar />

            <div className="container my-4">
                <EmployeeForm
                    onSubmit={handleSubmit}
                    editingEmployee={editingEmployee}
                />

                <hr className="my-5" />

                <EmployeeList
                    employees={employees}
                    onEdit={setEditingEmployee}
                    onDelete={handleDelete}
                />
            </div>
        </>
    );
}

export default App;