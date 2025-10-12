import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import Sidebar from './components/common/Sidebar';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import CropManagement from './pages/CropManagement';
import CropRecommendations from './pages/CropRecommendations';
import Dashboard from './pages/Dashboard';
import DiseaseDetection from './pages/DiseaseDetection';
import FarmerManagement from './pages/FarmerManagement';
import Marketplace from './pages/Marketplace';
import Notifications from './pages/Notifications';
import PricePredictions from './pages/PricePredictions';
import Transactions from './pages/Transactions';
import VendorManagement from './pages/VendorManagement';
import WeatherAlerts from './pages/WeatherAlerts';

function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();
  
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
      </div>
    );
  }
  
  return user ? children : <Navigate to="/login" />;
}

function AppLayout({ children }) {
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          
          {/* Protected Routes */}
          <Route path="/" element={
            <ProtectedRoute>
              <AppLayout>
                <Dashboard />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/crop-recommendations" element={
            <ProtectedRoute>
              <AppLayout>
                <CropRecommendations />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/disease-detection" element={
            <ProtectedRoute>
              <AppLayout>
                <DiseaseDetection />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/price-predictions" element={
            <ProtectedRoute>
              <AppLayout>
                <PricePredictions />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/weather-alerts" element={
            <ProtectedRoute>
              <AppLayout>
                <WeatherAlerts />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/marketplace" element={
            <ProtectedRoute>
              <AppLayout>
                <Marketplace />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/farmers" element={
            <ProtectedRoute>
              <AppLayout>
                <FarmerManagement />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/vendors" element={
            <ProtectedRoute>
              <AppLayout>
                <VendorManagement />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/crops" element={
            <ProtectedRoute>
              <AppLayout>
                <CropManagement />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/transactions" element={
            <ProtectedRoute>
              <AppLayout>
                <Transactions />
              </AppLayout>
            </ProtectedRoute>
          } />
          
          <Route path="/notifications" element={
            <ProtectedRoute>
              <AppLayout>
                <Notifications />
              </AppLayout>
            </ProtectedRoute>
          } />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;