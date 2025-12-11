import React from 'react';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ isCollapsed, setIsCollapsed }) => {
  const navigate = useNavigate();

  return (
    <aside className={`fixed left-0 top-0 h-full bg-gray-800 text-white transition-all duration-300 ${isCollapsed ? 'w-16' : 'w-64'} z-10`}>
      <div className="p-4">
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-white hover:text-gray-300 transition-colors duration-200"
        >
          {isCollapsed ? '>' : '<'}
        </button>
      </div>
      <nav className="mt-8">
        <ul className="space-y-2">
          <li>
            <button onClick={() => navigate('/')} className="block w-full text-left px-4 py-2 hover:bg-gray-700 transition-colors duration-200 rounded">
              {isCollapsed ? 'D' : 'Dashboard'}
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/users')} className="block w-full text-left px-4 py-2 hover:bg-gray-700 transition-colors duration-200 rounded">
              {isCollapsed ? 'U' : 'Users'}
            </button>
          </li>
          <li>
            <button onClick={() => navigate('/products')} className="block w-full text-left px-4 py-2 hover:bg-gray-700 transition-colors duration-200 rounded">
              {isCollapsed ? 'P' : 'Products'}
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;