import React, { useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { IoIosNotificationsOutline } from "react-icons/io";
import { useGetAdminProfileQuery } from '../../redux/api/authApi';
import { getAvatarUrl } from '../../redux/api/baseApi';
import { io } from 'socket.io-client';

// Page title shown in the header, matched on the first URL segment
const PAGE_TITLES = {
  '': 'Dashboard',
  'auction-management': 'Auction Management',
  'transaction': 'Transactions',
  'user-management': 'User Management',
  'partner-management': 'Partner Management',
  'category-management': 'Category Management',
  'variable-management': 'Variable Management',
  'review-conversation': 'Review Conversation',
  'make-admin': 'Admins',
  'super-vision-dashboard': 'Supervision Dashboard',
  'task-completed': 'Completed Tasks',
  'active-admins': 'Active Admins',
  'most-event-create-users': 'Top Users',
  'most-task-complete-admins': 'Top Admins',
  'activity-log': 'Activity Log',
  'audit-dashboard': 'Audit Dashboard',
  'digital-evidence': 'Digital Evidence',
  'file-claim': 'Claims',
  'ticket': 'Support Tickets',
  'notification': 'Notifications',
  'profile': 'Profile',
  'profile-update-request': 'Partner Requests',
  'terms-condition': 'Terms & Conditions',
  'privacy-policy': 'Privacy Policy',
  'partner-contract': 'Partner Contract',
  'contact-us': 'Contact Us',
};

const Header = () => {
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const { data: getAdmin } = useGetAdminProfileQuery();
  const admin = getAdmin?.data
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
  // Page title for the browser tab
  const title = PAGE_TITLES[pathname.split('/')[1] || ''] || 'Admin'
  useEffect(() => {
    document.title = `${title} · Xmoveit Admin`
  }, [title])

  useEffect(() => {
    // Connect only once the admin is known (keeps the admin counted as online)
    if (!admin?._id) return;
    const socket = io("https://backend.xmoveit.com/", {
      query: { id: admin._id, role: admin?.authId?.role },
      transports: ["websocket"],
    });
    return () => {
      socket.disconnect();
    };
  }, [admin?._id, admin?.authId?.role])

  const role = (admin?.authId?.role || 'ADMIN').replace('_', ' ').toLowerCase()

  return (
    <header className='w-full h-[68px] shrink-0 px-7 bg-white/90 backdrop-blur border-b border-[var(--border)] flex justify-between items-center gap-4 sticky top-0 z-10'>
      {/* Greeting + date (each page shows its own title, so it is not repeated here) */}
      <div className='min-w-0'>
        <p className='text-base font-semibold text-[var(--text)] truncate'>
          {greeting}{admin?.name ? `, ${admin.name}` : ''}
        </p>
        <p className='text-xs text-[var(--text-muted)]'>{today}</p>
      </div>

      <div className='flex items-center gap-3'>
        <Link
          to="/notification"
          aria-label='Notifications'
          className='h-10 w-10 flex items-center justify-center rounded-full border border-[var(--border)] bg-white text-[var(--text-muted)] hover:text-[var(--secondary-color)] hover:border-blue-200 hover:bg-blue-50'
        >
          <IoIosNotificationsOutline size={22} />
        </Link>

        <button
          onClick={() => navigate('/profile')}
          className='flex items-center gap-3 pl-1.5 pr-3 py-1.5 rounded-full border border-transparent hover:border-[var(--border)] hover:bg-slate-50'
        >
          <img
            className='h-9 w-9 rounded-full object-cover ring-2 ring-white shadow-sm'
            src={getAvatarUrl(admin?.profile_image)}
            alt=""
          />
          <span className='text-left leading-tight'>
            <span className='block text-sm font-semibold text-[var(--text)]'>{admin?.name || 'Admin'}</span>
            <span className='block text-xs text-[var(--text-muted)] capitalize'>{role}</span>
          </span>
        </button>
      </div>
    </header>
  )
}

export default Header
