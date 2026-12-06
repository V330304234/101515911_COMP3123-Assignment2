
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import API from '../services/api';

function Dashboard() {
    const { logout } = useAuth();

    const [employees, setEmployees] = useState([]);
    const [error, setError] = useState('');
    const [search, setSearch] = useState('');

    const [newEmployee, setNewEmployee] = useState({
        first_name: '',
        last_name: '',
        email: '',
        position: '',
        salary: '',
        date_of_joining: '',
        department: ''
    });

    const [editingEmployee, setEditingEmployee] = useState(null);

    useEffect(() => {
        const fetchEmployees = async () => {
            try {
                const response = await API.get('/emp/employees', {
                    params: {
                        search: search
                    }
                });

                setEmployees(response.data);
                setError('');
            } catch (error) {
                setError(error.response?.data?.message || 'Failed to load employees');
            }
        };

        fetchEmployees();
    }, [search]);

    const handleEmployeeChange = (e) => {
        setNewEmployee({
            ...newEmployee,
            [e.target.name]: e.target.value
        });
    };

    const handleAddEmployee = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await API.post('/emp/employees', newEmployee);

            setNewEmployee({
                first_name: '',
                last_name: '',
                email: '',
                position: '',
                salary: '',
                date_of_joining: '',
                department: ''
            });

            const response = await API.get('/emp/employees', {
                params: {
                    search: search
                }
            });

            setEmployees(response.data);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to add employee');
        }
    };

    const handleEditEmployee = (employee) => {
        setEditingEmployee(employee);

        setNewEmployee({
            first_name: employee.first_name,
            last_name: employee.last_name,
            email: employee.email,
            position: employee.position,
            salary: employee.salary,
            date_of_joining: employee.date_of_joining?.substring(0, 10),
            department: employee.department
        });
    };

    const handleUpdateEmployee = async (e) => {
        e.preventDefault();
        setError('');

        try {
            await API.put(`/emp/employees/${editingEmployee._id}`, newEmployee);

            setEditingEmployee(null);

            setNewEmployee({
                first_name: '',
                last_name: '',
                email: '',
                position: '',
                salary: '',
                date_of_joining: '',
                department: ''
            });

            const response = await API.get('/emp/employees', {
                params: {
                    search: search
                }
            });

            setEmployees(response.data);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to update employee');
        }
    };
    const handleDeleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
        'Are you sure you want to delete this employee?'
    );

    if (!confirmDelete) {
        return;
    }

    try {
        await API.delete(`/emp/employees`,{
            params:{
                eid: id
            }
        })

        const response = await API.get('/emp/employees', {
            params: {
                search: search
            }
        });

        setEmployees(response.data);
    } catch (error) {
        setError(error.response?.data?.message || 'Failed to delete employee');
    }
   
    

};
 const handlePhotoUpload = async (e, employeeId) => {
    const file = e.target.files[0];

    if (!file) {
        return;
    }

    const formData = new FormData();
    formData.append('photo', file);

    try {
        await API.post(`/emp/employees/${employeeId}/photo`, formData);

        const response = await API.get('/emp/employees', {
            params: {
                search: search
            }
        });

        setEmployees(response.data);
        setError('');
    } catch (error) {
        setError(error.response?.data?.message || 'Failed to upload profile picture');
    }
};


    const handleLogout = () => {
        logout();
    };

    return (
        <div className='dashboard'>
            <h1>Employee Management Dashboard</h1>
            <p>Welcome to the Employee Management System!</p>

            <button onClick={handleLogout}>Logout</button>
        <div className='dashboard-section'>
            <h2>{editingEmployee ? 'Edit Employee' : 'Add New Employee'}</h2>

            <form onSubmit={editingEmployee ? handleUpdateEmployee : handleAddEmployee}>
                <input
                    type="text"
                    name="first_name"
                    placeholder="First Name"
                    value={newEmployee.first_name}
                    onChange={handleEmployeeChange}
                    required
                />

                <input
                    type="text"
                    name="last_name"
                    placeholder="Last Name"
                    value={newEmployee.last_name}
                    onChange={handleEmployeeChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={newEmployee.email}
                    onChange={handleEmployeeChange}
                    required
                />

                <input
                    type="text"
                    name="position"
                    placeholder="Position"
                    value={newEmployee.position}
                    onChange={handleEmployeeChange}
                    required
                />

                <input
                    type="number"
                    name="salary"
                    placeholder="Salary"
                    value={newEmployee.salary}
                    onChange={handleEmployeeChange}
                    required
                    min = "0"
                />

                <input
                    type="date"
                    name="date_of_joining"
                    value={newEmployee.date_of_joining}
                    onChange={handleEmployeeChange}
                    required
                />

                <input
                    type="text"
                    name="department"
                    placeholder="Department"
                    value={newEmployee.department}
                    onChange={handleEmployeeChange}
                    required
                />

                <button type="submit">
                    {editingEmployee ? 'Update Employee' : 'Add Employee'}
                </button>
            </form>
            </div>

            <h2>Employee List</h2>

            <input
                type="text"
                placeholder="Search by name, email, or department"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {error &&( 
                <p className='dashboard-error'>{error}</p>
             )}

            {employees.length === 0 && !error && (
                <p>No employees found.</p>
            )}

            {employees.length > 0 && (
                <div className='employee-table-container'>
                <table border="1" cellPadding="10">
                    <thead>
                        <tr>
                            <th>Profile Picture</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Position</th>
                            <th>Department</th>
                            <th>Salary</th>
                            <th>Date of Joining</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {employees.map((employee) => (
                            <tr key={employee._id}>
                                <td>
                                    {employee.profile_picture ? (
                                        <img
                                            src={`http://localhost:8089${employee.profile_picture}`}
                                            alt="Employee"
                                            width="60"
                                            height="60"
                                        />
                                    ) : (
                                        'No photo'
                                    )}
                                </td>
                                <td>{employee.first_name}</td>
                                <td>{employee.last_name}</td>
                                <td>{employee.email}</td>
                                <td>{employee.position}</td>
                                <td>{employee.department}</td>
                                <td>{employee.salary}</td>
                                <td>{employee.date_of_joining?.substring(0, 10)}</td>
                                <td>
                                    <button onClick={() => handleEditEmployee(employee)}>Edit</button>
                                    <button className='delete-button' onClick={() => handleDeleteEmployee(employee._id)}>Delete</button>
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/webp"
                                        onChange={(e) => handlePhotoUpload(e, employee._id)}
                                    />
                                </td>

                            </tr>
                        ))}
                    </tbody>
                </table>
                </div>
            )}
        </div>
    );
}

export default Dashboard;
