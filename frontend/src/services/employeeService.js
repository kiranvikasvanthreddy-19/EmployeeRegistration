import axios from "axios";

const API_URL = "http://localhost:5000/api/employees";

const employeeService = {
    getEmployees: () => axios.get(API_URL),

    createEmployee: (employeeData) =>
        axios.post(API_URL, employeeData),

    updateEmployee: (id, employeeData) =>
        axios.put(`${API_URL}/${id}`, employeeData),

    deleteEmployee: (id) =>
        axios.delete(`${API_URL}/${id}`)
};

export default employeeService;