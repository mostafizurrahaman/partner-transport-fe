import React, { useEffect, useState } from 'react'
import { FaRegUserCircle } from 'react-icons/fa'
import { FaArrowTrendUp } from 'react-icons/fa6'
import { IoIosArrowForward } from 'react-icons/io'
import { IoListOutline, IoLogOutOutline, IoPersonAddOutline, IoSettingsOutline } from 'react-icons/io5'
import { FiTruck } from 'react-icons/fi'
import { MdOutlineCategory, MdOutlineDashboard, MdOutlineMessage, MdOutlineSupport } from 'react-icons/md'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import img from '../../assets/images/xmoveitLogoWide.png'
import { RiAuctionLine, RiBarChartFill } from 'react-icons/ri'
import { BsBank } from 'react-icons/bs'
import { VscSymbolVariable } from 'react-icons/vsc'
import { WiTime9 } from 'react-icons/wi'
import { useGetAdminProfileQuery } from '../../redux/api/authApi'
const Sidebar = () => {
  const navigate = useNavigate()
  const { data: getProfile } = useGetAdminProfileQuery();
  const [openIndex, setOpenIndex] = useState(null);

  // console.log(getProfile);

  const { pathname } = useLocation();



  const links = []


  {
    getProfile?.data?.accTo_settings && links.unshift({
      path: '#',
      label: 'Setting',
      icon: <IoSettingsOutline size={25} />,
      sub_menu: [
        {
          path: '/profile',
          label: 'Profile',
          icon: <></>,
        },
        {
          path: '/terms-condition',
          label: 'Terms & Condition',
          icon: <></>,
        },
        {
          path: '/privacy-policy',
          label: 'Privacy Policy',
          icon: <></>,
        },
        {
          path: '/partner-contract',
          label: 'Partner Contract',
          icon: <></>,
        },
        {
          path: '/contact-us',
          label: 'Contact Us',
          icon: <></>,
        },
      ]
    })
  }
  {
    getProfile?.data?.accTo_audit_dashboard && links.unshift({
      path: '/digital-evidence',
      label: 'Digital Evidence',
      icon: <RiBarChartFill size={25} />,
      sub_menu: false
    })
  }
  {
    getProfile?.data?.accTo_support && links.unshift({
      path: '#',
      label: 'Support',
      icon: <MdOutlineSupport size={25} />,
      sub_menu: [
        {
          path: '/file-claim',
          label: 'File Claim'
        },
        {
          path: '/ticket',
          label: 'Ticket'
        },
      ]
    })
  }
  {
    getProfile?.data?.accTo_audit_dashboard && links.unshift({
      path: '/audit-dashboard',
      label: 'Audit Dashboard',
      icon: <RiBarChartFill size={25} />,
      sub_menu: false
    })
  }
  {
    getProfile?.data?.accTo_activity_log && links.unshift({
      path: '/activity-log',
      label: 'Activity Log',
      icon: <WiTime9 size={25} />,
      sub_menu: false
    })
  }
  {
    getProfile?.data?.accTo_supervision_dashboard && links.unshift({
      path: '/super-vision-dashboard',
      label: 'Supervision Dashboard',
      icon: <IoListOutline size={25} />,
      sub_menu: false
    })
  }

  {
    getProfile?.data?.accTo_admin_manage && links.unshift({
      path: '/make-admin',
      label: 'Make Admin',
      icon: <IoPersonAddOutline size={25} />,
      sub_menu: false
    })
  }
  // {
  //   getProfile?.data?.accTo_bank_transfer && links.unshift({
  //     path: '/bank-transfer',
  //     label: 'Bank Transfer',
  //     icon: <BsBank size={25} />,
  //     sub_menu: false
  //   })
  // }
  {
    getProfile?.data?.accTo_review_conversation && links.unshift({
      path: '/review-conversation',
      label: 'Review Conversation',
      icon: <MdOutlineMessage size={25} />,
      sub_menu: false
    })
  }
  {
    getProfile?.data?.accTo_variable_manage && links.unshift({
      path: '/variable-management',
      label: 'Variable Management',
      icon: <VscSymbolVariable size={25} />,
      sub_menu: false
    })
  }
  {
    getProfile?.data?.accTo_category_manage && links.unshift({
      path: '/category-management',
      label: 'Category Management',
      icon: <MdOutlineCategory size={25} />,
      sub_menu: false
    })
  }
  {
    getProfile?.data?.accTo_transaction && links.unshift({
      path: '/transaction',
      label: 'Transaction',
      icon: <FaArrowTrendUp size={25} />,
      sub_menu: false
    })
  }
  {
    getProfile?.data?.accTo_partner_manage && links.unshift({
      path: '/partner-management',
      label: 'Partner Management',
      icon: <FiTruck size={25} />,
      sub_menu: false
    })
  }
  {
    getProfile?.data?.accTo_user_manage && links.unshift({
      path: '/user-management',
      label: 'User Management',
      icon: <FaRegUserCircle size={25} />,
      sub_menu: false
    })
  }
  {
    getProfile?.data?.accTo_auction_manage && links.unshift({
      path: '/auction-management',
      label: 'Auction Management',
      icon: <RiAuctionLine size={25} />,
      sub_menu: false
    })
  }

  {
    getProfile?.data?.accTo_dashboard_home && links.unshift({
      path: '/',
      label: 'Dashboard',
      icon: <MdOutlineDashboard size={25} />,
      sub_menu: false
    })
  }



  // A menu item is active on its own page and on its detail pages (e.g. /auction-management/auction-details/:id)
  const isPathActive = (path) =>
    path && path !== '#' && (path === '/' ? pathname === '/' : pathname === path || pathname.startsWith(path + '/'));

  // Open the submenu that contains the current page
  useEffect(() => {
    const idx = links.findIndex((l) => l.sub_menu && l.sub_menu.some((s) => isPathActive(s.path)));
    if (idx !== -1) setOpenIndex(idx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, links.length]);

  const toggleAccordion = (index) => {
    setOpenIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <div id='sidebar' className='flex flex-col min-h-full pb-6'>
      {/* Brand */}
      <div className='px-5 pt-5 pb-6'>
        <div className='bg-white rounded-xl px-4 py-3 shadow-sm'>
          <img src={img} data-no-fallback className='w-full h-[44px] object-contain' alt="Xmoveit" />
        </div>
      </div>

      <p className='px-7 pb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#5B6475]'>Menu</p>

      <nav className='flex flex-col gap-1'>
        {links?.map((item, index) => {
          if (item?.sub_menu) {
            const isSubMenuActive = item.sub_menu.some((sub) => isPathActive(sub.path));
            const isOpen = openIndex === index;
            return (
              <div key={item.label}>
                <div
                  role='button'
                  tabIndex={0}
                  aria-expanded={isOpen}
                  onClick={() => toggleAccordion(index)}
                  onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleAccordion(index)}
                  className={`nav-item ${isSubMenuActive ? 'active' : ''}`}
                >
                  {item?.icon}
                  <span>{item?.label}</span>
                  <IoIosArrowForward className={`nav-chevron ${isOpen ? 'open' : ''}`} />
                </div>

                <div
                  className='overflow-hidden transition-[max-height] duration-300 ease-out'
                  style={{ maxHeight: isOpen ? `${item.sub_menu.length * 44 + 8}px` : '0px' }}
                >
                  {item.sub_menu.map((sub_item) => (
                    <NavLink
                      to={sub_item?.path}
                      key={sub_item.path}
                      className={`nav-sub-item ${isPathActive(sub_item.path) ? 'active' : ''}`}
                    >
                      {sub_item?.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            )
          }
          return (
            <NavLink
              key={item.path}
              to={item?.path}
              className={`nav-item ${isPathActive(item.path) ? 'active' : ''}`}
            >
              {item?.icon}
              <span>{item?.label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* Logout */}
      <div className='mt-auto pt-6'>
        <div className='mx-5 mb-3 border-t border-white/10' />
        <button
          onClick={() => {
            localStorage.removeItem('token')
            navigate("/auth/login");
          }}
          className='nav-item w-[calc(100%-24px)] text-left hover:!bg-red-500/10 hover:!text-red-400'
        >
          <IoLogOutOutline size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  )
}

export default Sidebar
