import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../Pages/MainLayout/MainLayout";
import App from "../App";
import Transaction from "../Pages/Transaction/Transaction";
import UserManagement from "../Pages/UserManagement/UserMangment";
import Profile from "../Pages/Profile/Profile";
import TremsCondition from "../Pages/TremsCondition/TremsCondition";
import PrivacyPolicy from "../Pages/PrivacyPolicy/PrivacyPolicy";
import ProfileUpdatePage from "../Pages/ProfileUpdatePage/ProfileUpdatePage";
import Login from "../Pages/Login/Login";
import ForgetPassword from "../Pages/ForgetPassword/ForgetPassword";
import Otp from "../Pages/Otp/Otp";
import UpdatePassword from "../Pages/UpdatePassword/UpdatePassword";
import Notification from "../Pages/Notification/Notification";
import AuctionManagement from "../Pages/AuctionManagement/AuctionManagement";
import AuctionDetails from "../Pages/AuctionDetails/AuctionDetails";
import PartnerManagement from "../Pages/PartnerManagement/PartnerManagement";
import CategoryManagement from "../Pages/CategoryManagement/CategoryManagement";
import VariableManagement from "../Pages/VariableManagement/VariableManagement";
import ReviewConversation from "../Pages/ReviewConversation/ReviewConversation";
import MakeAdmin from "../Pages/MakeAdmin/MakeAdmin";
import PartnerDetails from "../Pages/PartnerDetails/PartnerDetails";
import TransactionDetails from "../Pages/TransactionDetails/TransactionDetails";
import FileClaim from "../Pages/FileClaim/FileClaim";
import Ticket from "../Pages/Ticket/Ticket";
import PrivateRoutes from "./PrivateRoutes";
import PublicRoutes from "./PublicRoutes";
import SupervisionDashboard from "../Pages/SupervisionDashboard/SupervisionDashboard";
import CompletedTask from "../Pages/CompletedTask/CompletedTask";
import ActiveAdminsPage from "../Pages/ActiveAdminsPage/ActiveAdminsPage";
import ActivityLog from "../Pages/ActivityLog/ActivityLog";
import AuditDashboard from "../Pages/AuditDashboard/AuditDashboard";
import MostEventCreateUser from "../Pages/MostEventCreateUser/MostEventCreateUser";
import MostTaskCompleteAdmins from "../Pages/MostTaskCompleteAdmins/MostTaskCompleteAdmins";
import ContactUs from "../Pages/ContactUs/ContactUs";
import PartnerContract from "../Pages/PartnerContract/PartnerContract";
import DigitalEvidence from "../Pages/DigitalEvidence/DigitalEvidence";

export const router = createBrowserRouter([
    {
        path: '/',
        element: 
        <PrivateRoutes>
            <MainLayout />
         </PrivateRoutes>,
        children: [
            // Removed unlinked demo routes (/drivers, /delivery-details, /faq showed
            // hard-coded mock data; /bank-transfer called a /payment/withdraw API that
            // does not exist). The page files are kept in src/Pages for reference.
            {
                path: '/',
                element: <App />
            },
            {
                path: '/auction-management',
                element: <AuctionManagement />
            },
            {
                path: '/auction-management/auction-details/:id',
                element: <AuctionDetails />
            },
            {
                path: '/transaction',
                element: <Transaction />
            },
            {
                path: '/transaction/:id',
                element: <TransactionDetails />
            },
            {
                path: '/user-management',
                element: <UserManagement />
            },
            {
                path: '/partner-management',
                element: <PartnerManagement />
            },
            {
                path: '/partner-management/:id',
                element: <PartnerDetails />
            },
            {
                path: '/category-management',
                element: <CategoryManagement />
            },
            {
                path: '/variable-management',
                element: <VariableManagement />
            },
            {
                path: '/super-vision-dashboard',
                element: <SupervisionDashboard/>
            },
            {
                path: '/task-completed',
                element: <CompletedTask/>
            },
            {
                path: '/active-admins',
                element: <ActiveAdminsPage/>
            },
            {
                path: '/most-event-create-users',
                element: <MostEventCreateUser/>
            },
            {
                path: '/audit-dashboard',
                element: <AuditDashboard/>
            },
            {
                path: '/most-task-complete-admins',
                element: <MostTaskCompleteAdmins/>
            },

            {
                path: '/review-conversation',
                element: <ReviewConversation />
            },
            {
                path: '/activity-log',
                element: <ActivityLog/>
            },
            {
                path: '/make-admin',
                element: <MakeAdmin />
            },
            {
                path: '/profile',
                element: <Profile />
            },
            {
                path: '/terms-condition',
                element: <TremsCondition />
            },
            {
                path: '/profile-update-request',
                element: <ProfileUpdatePage />
            },
            {
                path: '/privacy-policy',
                element: <PrivacyPolicy />
            },
            {
                path : "/notification",
                element : <Notification/>
            },
            {
                path : "/file-claim",
                element : <FileClaim/>
            },
            {
                path : "/contact-us",
                element : <ContactUs/>
            },
            {
                path : "/ticket",
                element : <Ticket/>
            },
            {
                path: "/partner-contract",
                element: <PartnerContract />
            },
            {
                path: "/digital-evidence",
                element: <DigitalEvidence />
            },


        ],


    },
    {
        path: '/auth/login',
        element: <PublicRoutes><Login /></PublicRoutes>
    },
    {
        path: '/auth/forgot-password',
        element: <PublicRoutes><ForgetPassword /></PublicRoutes>
    },
    {
        path: '/auth/otp',
        element: <PublicRoutes><Otp /></PublicRoutes>
    },
    {
        path: '/auth/update-password',
        element: <PublicRoutes><UpdatePassword /></PublicRoutes>
    },
    
])