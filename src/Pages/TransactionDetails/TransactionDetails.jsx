import React from 'react'
import PageName from '../../Components/Shared/PageName'
import img1 from '../../assets/images/prod1.png'
import img2 from '../../assets/images/prod2.png'
import img3 from '../../assets/images/prod3.png'
import img4 from '../../assets/images/prod4.png'
import img5 from '../../assets/images/mob1.png'
import img6 from '../../assets/images/mob2.png'
import img7 from '../../assets/images/mob3.png'
import { useParams } from 'react-router-dom'
import { floorLabel } from '../../utils/floorLabel'
import { useGetSingleTransactionQuery } from '../../redux/api/transactionApi'
import { imageUrl, getFullImageUrl } from '../../redux/api/baseApi'
import Loading from '../../Components/Loading/Loading'
const TransactionDetails = () => {
    const { id } = useParams()
    const { data: getSingleData, isLoading } = useGetSingleTransactionQuery(id)
    const tx = getSingleData?.data
    const svc = tx?.serviceId
    return (
        <div className='bg-white rounded-md p-5'>
            <PageName name={'Details'} />

            {isLoading ? <Loading type="detail" /> : <div className='max-w-4xl mx-auto mt-10'>
                <div className='flex items-center justify-between'>
                    <p className='font-medium'>User Name : </p>
                    <p>{getSingleData?.data?.payUser?.name}</p>
                </div>
                <div>
                    <p>Items Image</p>
                    <div className='flex items-center  mt-5 gap-5 '>
                        {
                            getSingleData?.data?.serviceId?.image?.map((img, i) => {
                                return (
                                    <img key={i+1} src={getFullImageUrl(img)} className='h-52 rounded-md  object-contain' alt="" />
                                )
                            })
                        }

                    </div>
                </div>
                <div className='mt-5 space-y-2'>

                    <p className='flex items-center justify-between '><span className='font-medium'>Date : </span> <span>{getSingleData?.data?.createdAt?.split('T')[0]}</span> </p>
                    <p className='flex items-center justify-between'><span className='font-medium'>Category : </span> <span>{svc?.category?.[0]?.category}</span> </p>
                    <p className='flex items-center justify-between'><span className='font-medium'>Amount : </span> <span>{tx?.amount != null ? `${Number(tx.amount).toFixed(2)} USD` : 'N/A'}</span> </p>
                    {/* <p className='flex items-center justify-between'><span className='font-medium'>Measurement: </span> <span>24 mts</span> </p> */}
                    <p className='flex items-center justify-between'><span className='font-medium'>Weight: </span> <span>{getSingleData?.data?.serviceId?.weightKG} kg</span> </p>
                    <p className='flex items-center justify-between'><span className='font-medium'>Loading Floor: </span> <span>{floorLabel(getSingleData?.data?.serviceId?.loadFloorNo)}</span> </p>
                    <p className='flex items-center justify-between'><span className='font-medium'>Unloading Floor: </span> <span>{floorLabel(getSingleData?.data?.serviceId?.unloadFloorNo)}</span> </p>
                    <p className='flex items-center justify-between'><span className='font-medium'>Loading Address: </span> <span>{getSingleData?.data?.serviceId?.loadingAddress}</span> </p>
                    <p className='flex items-center justify-between'><span className='font-medium'>Unloading Address: </span> <span>{svc?.unloadingAddress || 'N/A'}</span> </p>
                    <p className='flex items-center justify-between'><span className='font-medium'>Distance: </span> <span>{svc?.distance != null ? `${Number(svc.distance).toFixed(1)} km` : 'N/A'}</span> </p>
                    <p className='flex  justify-between gap-5'><span className='font-medium'>Description: </span> <span>{svc?.description}</span> </p>
                    <p className='flex  justify-between gap-5'><span className='font-medium'> Auction Deadline</span> <span>{svc?.deadlineDate?.split('T')[0]} {svc?.deadlineTime}</span> </p>
                    <p className='flex  justify-between gap-5'><span className='font-medium'>Service Date</span> <span>{svc?.scheduleDate?.split('T')[0] || 'N/A'} {svc?.scheduleTime || ''}</span> </p>
                    <p className='flex  justify-between gap-5'><span className='font-medium'>Minimum Price</span> <span>{svc?.minPrice != null ? `${svc.minPrice} USD` : 'N/A'}</span> </p>
                    <p className='flex  justify-between gap-5'><span className='font-medium'>Win Bid</span> <span>{svc?.winBid != null ? `${svc.winBid} USD` : 'N/A'}</span> </p>
                    <p className='flex  justify-between gap-5'><span className='font-medium'>Service Status : </span> <span>{svc?.status || 'N/A'}</span> </p>
                    <p className='flex  justify-between gap-5'><span className='font-medium'>Payment Status : </span> <span>{tx?.paymentStatus || 'N/A'}</span> </p>
                    {tx?.payType === 'fine' && (
                        <>
                            <p className='flex  justify-between gap-5 pt-10'><span className='font-medium'>Penalty (%)</span> <span>{tx?.finePercent != null ? `${tx.finePercent}%` : 'N/A'}</span> </p>
                            <p className='flex  justify-between gap-5'><span className='font-medium'>Reason of Penalty: </span> <span>{tx?.fineReason || 'N/A'}</span> </p>
                        </>
                    )}

                </div>


            </div>}

        </div>
    )
}

export default TransactionDetails