// all routes are public now

import { Routes, Route, Navigate } from "react-router-dom";
import DashboardLayout from "./components/layout/DashboardLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Orders from "./pages/Orders.jsx";
import Returns from "./pages/Returns.jsx";
import Settings from "./pages/Settings.jsx";
import RateCalculator from "./pages/RateCalculator.jsx";
import Support from "./pages/Support.jsx";
import ProfileDetails from "./pages/ProfileDetails.jsx";
import PickupAddresses from "./pages/PickupAddresses.jsx";
import OrderDetails from "./pages/OrderDetails.jsx";
import Shipment from "./pages/Shipment.jsx";
import Payments from "./pages/Payments.jsx";
import NdrRto from "./pages/NdrandRto.jsx";
import ZipitAssurance from "./pages/ZipitAssurance.jsx";
import BookedOrders from "./pages/BookedOrders.jsx";
import ReferandEarn from "./pages/ReferandEarn.jsx";
import IntegrationsandStore from "./pages/IntegrationandStore.jsx";
import AddAddress from "./pages/AddAddress.jsx";
import SalesChannels from "./pages/SalesChannels.jsx";
import AddOrder from "./pages/AddOrder.jsx";
import CustomerNotifications from "./pages/CustomerNotifications.jsx";
import BrandingPage from "./pages/BrandingPage.jsx";
import PartnerProgram from "./pages/PartnerProgram.jsx";
import PrivacyPolicy from "./pages/PrivacyPolicy.jsx";
import { AddReturnPage } from "./pages/AddReturn.jsx";
import AccountSecurity from "./pages/AccountSecurity.jsx";
import CompanyKyc from "./pages/CompanyKyc.jsx";
import KycVerification from "./pages/KycVerification.jsx";
import Termsandconditions from "./pages/Termsandconditions.jsx";
import RefundPolicy from "./pages/RefundPolicy.jsx";
import Tracking from "./pages/Tracking.jsx";
import ShipNow from "./pages/ShipNow.jsx";
import WeightDiscrepancies from "./pages/WeightDiscrepancies.jsx";
import Freightcharges from './pages/Freightcharges.jsx'
import CodRemittance from './pages/Codremittance.jsx'
import WalletTransactions from './pages/Wallettransactions.jsx'
import Login from './pages/Login.jsx'
import LandingPage from './pages/LandingPage.jsx'

export default function App() {
  return (
    <Routes>
     <Route path="/home" element={<LandingPage />} />

      {/* All Pages Without Login */}
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Dashboard />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/booked-orders" element={<BookedOrders />} />
        <Route path="/returns" element={<Returns />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/rate-calculator" element={<RateCalculator />} />
        <Route path="/support" element={<Support />} />
        <Route path="/payments" element={<Payments />} />
        <Route path="/zipit-assurance" element={<ZipitAssurance />} />
        <Route path="/ndrrto" element={<NdrRto />} />
        <Route path="/refer" element={<ReferandEarn />} />
        <Route path="/add-order" element={<AddOrder />} />
        <Route
          path="/customer-notifications"
          element={<CustomerNotifications />}
        />
        <Route path="/branding" element={<BrandingPage />} />
        <Route path="/partner" element={<PartnerProgram />} />
        <Route path="/returns/new" element={<AddReturnPage />} />
        <Route path="/tracking" element={<Tracking />} />
        <Route path="/shipnow" element={<ShipNow />} />

        {/* Settings Pages */}
        <Route path="/profile" element={<ProfileDetails />} />
        <Route path="/pickup-addresses" element={<PickupAddresses />} />
        <Route path="/add-addresse" element={<AddAddress />} />
        <Route path="/orders-details" element={<OrderDetails />} />
        <Route path="/shipment" element={<Shipment />} />
        <Route
          path="/integrationsandstore"
          element={<IntegrationsandStore />}
        />
        <Route path="/channels" element={<SalesChannels />} />
        <Route path="/account-security" element={<AccountSecurity />} />
        <Route path="/settings/kyc" element={<CompanyKyc />} />
        <Route path="/kyc" element={<KycVerification />} />
        <Route path="/weight-discrepancies" element={<WeightDiscrepancies />} />
        <Route path="/freight-charges" element={<Freightcharges />} />
        <Route path="/cod-remittance" element={<CodRemittance />} />
        <Route path="/wallet-transactions" element={<WalletTransactions />} />


      </Route>

      {/* Public Policy Pages */}
      <Route path="/terms" element={<Termsandconditions />} />
      <Route path="/refund-policy" element={<RefundPolicy />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
