import income from './assets/images/profit.png'
import profileUser from './assets/images/profileuser.png'
import deliveryMan from './assets/images/deliveryman.png'
import deliver from './assets/images/auction.png'
import DailyOverViewChart from './Components/DailyOverViewChart/DailyOverViewChart'
import IncomeOverview from './Components/IncomeOverview/IncomeOverview'
import { Link } from 'react-router-dom'
import ProfileUpdateRequest from './Components/ProfileUpdateRequest/ProfileUpdateRequest'
import './App.css'
import { useGetPendingPartnerQuery, useOverviewDashboardQuery } from './redux/api/dashboardHomeApi'
import { imageUrl, getFullImageUrl, getAvatarUrl } from './redux/api/baseApi'
import Loading from './Components/Loading/Loading'
function App() {

  // all API
  const { data: getOverView, isLoading: isOverviewLoading } = useOverviewDashboardQuery();
  const { data: getPendingPartner, isLoading: isPartnerLoading } = useGetPendingPartnerQuery()

  // 
  const data = [
    {
      title: 'Total Income',
      icon: income,
      count: `$${getOverView?.data? getOverView?.data?.income.toFixed(2):0}`,
    },
    {
      title: 'Total User',
      icon: profileUser,
      count: `${getOverView?.data? getOverView?.data?.users: 0}`,
    },
    {
      title: 'Total Partner',
      icon: deliveryMan,
      count: `${getOverView?.data? getOverView?.data?.partner: 0}`,
    },
    {
      title: 'Total Auction',
      icon: deliver,
      count: `${getOverView?.data? getOverView?.data?.services: 0}`,
    }
  ]



  // table data 
  const formattedTableData = getPendingPartner?.data?.data?.slice(0,4)?.map((partner, i) => {
    // console.log(partner);
        console.log("=== getPendingPartner ===",partner, i);
    return (
      {
        key: i + 1,
        name: partner?.name,
        img: getAvatarUrl(partner?.profile_image),
        email: partner?.email,
        contact:partner?.phone_number,
        // vichelType: 'car',
        // vichelNumber: "A 23445355",
        drivingLicense: getFullImageUrl(partner?.drivingLicenseImage),
        vichelImg: getFullImageUrl(partner?.vehicleFrontImag),
        // passport: 759175632578,
        location: partner?.country,
        status : partner?.status,
        city: partner?.city,
        address: `${partner?.city || ""}, ${partner?.country || ""}, ${partner?.status || ""}`,
        vehicleFrontImage : getFullImageUrl(partner?.vehicleFrontImage),
        vehicleBackImage : getFullImageUrl(partner?.vehicleBackImage),
        vehicleSideImage :  getFullImageUrl(partner?.vehicleSideImage),
        licensePlateImage : getFullImageUrl(partner?.licensePlateImage),
        drivingLicenseImage : getFullImageUrl(partner?.drivingLicenseImage),
        vehicleInsuranceImage : getFullImageUrl(partner?.vehicleInsuranceImage),
        vehicleRegistrationCardImage : getFullImageUrl(partner?.vehicleRegistrationCardImage)


      }
    )
  })


  return (
    <div>

      {/*  statistics card for dashboard home page */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-5 stagger">
        {
          isOverviewLoading
            ? <div className='col-span-4'><Loading type="card" /></div>
            : data?.map((item, index) => (
              <div className='ui-card card-hover p-5 flex items-center gap-4' key={index}>
                <div className={`h-14 w-14 shrink-0 rounded-2xl flex items-center justify-center ${['bg-emerald-50', 'bg-blue-50', 'bg-amber-50', 'bg-violet-50'][index % 4]}`}>
                  <img src={item?.icon} data-no-fallback className='h-8 w-8 object-contain' alt='' />
                </div>
                <div className='min-w-0'>
                  <p className='text-sm font-medium text-[var(--text-muted)]'>{item?.title}</p>
                  <p className='text-[26px] leading-tight font-semibold text-[var(--text)] tabular-nums'>{item?.count}</p>
                </div>
              </div>
            ))
        }
      </div>

      {/* Chart */}
      <div className='grid grid-cols-1 xl:grid-cols-2 mt-5 gap-5 stagger'>
        <div className='ui-card w-full h-full p-5'>
          <IncomeOverview />
        </div>
        <div className='ui-card w-full h-full p-5'>
          <DailyOverViewChart />
        </div>
      </div>


      {/* Profile update request section */}
      <div className="mt-5 ui-card p-5">

        <div className='flex justify-between items-center gap-2 mb-4'>
          <div>
            <p className='text-lg font-semibold'>Partner Registration / Update Requests</p>
            <p className='text-sm text-[var(--text-muted)]'>New partners and profile changes waiting for review</p>
          </div>
          <Link to={`/profile-update-request`} className='text-sm font-medium text-[var(--secondary-color)] hover:underline'>
            View all
          </Link>
        </div>

        {isPartnerLoading
          ? <Loading type="table" />
          : <ProfileUpdateRequest dataSource={formattedTableData} />
        }
      </div>


    </div>
  )
}

export default App
