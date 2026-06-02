import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap, LogOut, Menu, X, User as UserIcon } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { Button } from './ui/button';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-blue-600 p-1.5 rounded-lg">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight">UniTutor</span>
            </Link>
            <div className="hidden md:ml-8 md:flex md:space-x-6">
              <Link to="/" className="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Home</Link>
              <Link to="/materials" className="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Materials</Link>
              <Link to="/pricing" className="text-slate-600 hover:text-blue-600 px-3 py-2 text-sm font-medium transition-colors">Pricing</Link>
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
                  <UserIcon className="h-4 w-4 text-slate-500" />
                  <span className="text-sm font-medium text-slate-700">{user.email}</span>
                  {user.is_premium && (
                    <span className="bg-blue-100 text-blue-700 text-[10px] uppercase font-bold px-1.5 py-0.5 rounded">Premium</span>
                  )}
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout} className="text-slate-600">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            ) : (
              <Link to="/login">
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700">Login</Button>
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-slate-600 p-2"
            >
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-2">
          <Link to="/" className="block px-3 py-2 text-base font-medium text-slate-700" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/materials" className="block px-3 py-2 text-base font-medium text-slate-700" onClick={() => setIsMenuOpen(false)}>Materials</Link>
          <Link to="/pricing" className="block px-3 py-2 text-base font-medium text-slate-700" onClick={() => setIsMenuOpen(false)}>Pricing</Link>
          {!user ? (
            <Link to="/login" className="block px-3 py-2" onClick={() => setIsMenuOpen(false)}>
              <Button className="w-full bg-blue-600">Login</Button>
            </Link>
          ) : (
            <button
              onClick={() => { handleLogout(); setIsMenuOpen(false); }}
              className="w-full text-left px-3 py-2 text-base font-medium text-red-600"
            >
              Logout
            </button>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;