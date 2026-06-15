import React, { useState, useContext, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { User, Mail, Lock, Tractor, MapPin, Phone } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Register = () => {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const initialRole = queryParams.get('role') === 'farmer' ? 'farmer' : 'customer';

  const [formData, setFormData] = useState({
    name: '', email: '', password: '', role: initialRole, phone: '', address: ''
  });
  
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    setFormData(prev => ({ ...prev, role: initialRole }));
  }, [initialRole]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData);
    navigate(formData.role === 'farmer' ? '/farmer-dashboard' : '/');
  };

  return (
    <div className="container mx-auto px-4 py-12 flex justify-center items-center animate-fade-in">
      <div className="card w-full max-w-xl p-8 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary-400 to-green-600"></div>
        
        <div className="text-center mb-8 mt-2">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">Create Account</h1>
          <p className="text-gray-500">Join the FarmFresh community</p>
        </div>

        <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg mb-8">
          <button 
            type="button"
            className={`flex-1 py-2 rounded-md font-medium text-sm transition-all flex items-center justify-center gap-2 ${formData.role === 'customer' ? 'bg-white dark:bg-dark-card shadow-sm text-primary-600' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            onClick={() => setFormData({ ...formData, role: 'customer' })}
          >
            <User className="w-4 h-4" /> Customer
          </button>
          <button 
            type="button"
            className={`flex-1 py-2 rounded-md font-medium text-sm transition-all flex items-center justify-center gap-2 ${formData.role === 'farmer' ? 'bg-white dark:bg-dark-card shadow-sm text-primary-600' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            onClick={() => setFormData({ ...formData, role: 'farmer' })}
          >
            <Tractor className="w-4 h-4" /> Farmer
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Full Name</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-gray-400" />
                </div>
                <input type="text" name="name" value={formData.name} onChange={handleChange} required className="input-field pl-10" placeholder="John Doe" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-gray-400" />
                </div>
                <input type="email" name="email" value={formData.email} onChange={handleChange} required className="input-field pl-10" placeholder="you@example.com" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Password</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-gray-400" />
                </div>
                <input type="password" name="password" value={formData.password} onChange={handleChange} required className="input-field pl-10" placeholder="••••••••" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Phone Number</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Phone className="h-5 w-5 text-gray-400" />
                </div>
                <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-field pl-10" placeholder="+1 234 567 8900" />
              </div>
            </div>
          </div>

          {formData.role === 'farmer' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Farm Address</label>
              <div className="relative">
                <div className="absolute top-3 left-3 flex items-start pointer-events-none">
                  <MapPin className="h-5 w-5 text-gray-400" />
                </div>
                <textarea name="address" value={formData.address} onChange={handleChange} required className="input-field pl-10 py-2 h-24 resize-none" placeholder="Enter your full farm address..."></textarea>
              </div>
            </div>
          )}
          
          <button type="submit" className="btn-primary w-full flex justify-center items-center py-3 text-lg mt-6">
            Create Account
          </button>
        </form>
        
        <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          Already have an account? <Link to="/login" className="text-primary-600 hover:underline font-medium">Sign in</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
