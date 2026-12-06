import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../services/api';

function Signup() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: ''
    });

    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');

        try {
            const response = await API.post('/user/signup', formData);
            setMessage(response.data.message || 'Signup successful');

            setTimeout(() => {
                navigate('/login');
            }, 1000);
        } catch (error) {
            if(error.response){
                setError(error.response?.data?.message || 'Signup failed. Please try again');
            }
            else{
                setError("Unable to connect to the server. Please try again at later time.")
            }
            
        }
    };

    return (
        <div>
            <h1>Employee Management System</h1>
            <h2>Create Account</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    name="username"
                    placeholder="Username"
                    value={formData.username}
                    onChange={handleChange}
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength="8"
                />

                <button type="submit">Sign Up</button>
            </form>

            {error && <p>{error}</p>}
            {message && <p>{message}</p>}

            <p>
                Already have an account? <Link to="/login">Login</Link>
            </p>
        </div>
    );
}

export default Signup;