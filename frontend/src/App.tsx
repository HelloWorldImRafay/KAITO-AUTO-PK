import { HomeNavigation } from './test/components/home/HomeNavigation';
import { SignupPage } from './test/components/pages/SignUpPage';
import { HeroSection } from "./test/components/home/HeroSection";
import { FeatureCards } from "./test/components/home/FeatureCards";
import { FloatingSearchBar } from "./test/components/home/FloatingSearchBar";
import { Footer } from "./test/components/home/Footer";
import { Route, Routes } from 'react-router-dom';
import { LoginPage } from './test/components/pages/LoginPage';
import { VehicleDiscoveryPage } from './test/components/pages/VehicleDiscoveryPage';
import { CostEstimatorPage } from "./test/components/pages/CostEstimatorPage";
import { VehicleDetailPage } from "./test/components/pages/VehicleDetailPage";


export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Routes>
        <Route path='/' element={
          <>
            <HomeNavigation />
            <HeroSection />
            <FeatureCards />
            <FloatingSearchBar />
            <Footer />
          </>
        } />
        <Route path='/signup' element={<SignupPage onNavigate={() => {}} />} />
        <Route path='/login' element={<LoginPage onNavigate={() => {}} />} />
        <Route path='/vehicle-discovery' element={<VehicleDiscoveryPage onNavigate={() => {}} />} />
        <Route path='/cost-estimator' element={<CostEstimatorPage onNavigate={() => {}} />} />
        <Route path='/vehicle-detail' element={<VehicleDetailPage onNavigate={() => {}} />} />
        
        {/* <Route path='/vehicles/:id' element={<VehicleDetailPage onNavigate={() => {}} />} /> */}



      </Routes>
    </div>
  );
}


