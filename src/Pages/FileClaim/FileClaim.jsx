import { Avatar, Button, DatePicker, Image, Pagination, Popconfirm, Select, Space, Table, Tag, Tooltip } from 'antd'
import React, { useState } from 'react'
import { CiEdit, CiSearch } from 'react-icons/ci'
import { Link } from 'react-router-dom'
import { FaArrowLeft } from 'react-icons/fa'
import user2 from '../../assets/images/user2.png'
import { EyeOutlined, CheckCircleOutlined, FilterOutlined } from '@ant-design/icons'
import PenaltyModal from '../../Components/PenaltyModal'
import ComplainDetailsModal from '../../Components/ComplainDetailsModal'
import ClaimResolutionModal from '../../Components/ClaimResolutionModal'
import { CLAIM_TYPES } from '../../Components/ClaimFilingModal'
import { useExecuteClaimDecisionMutation, useGetAllFileClaimQuery, useReleaseClaimPayoutMutation, useUpdateClaimedStatusMutation } from '../../redux/api/supportApi'
import { imageUrl, getFullImageUrl } from '../../redux/api/baseApi'
import { toast } from 'sonner'
import Loading from '../../Components/Loading/Loading'

const FileClaim = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [claimTypeFilter, setClaimTypeFilter] = useState('all')
  const [statusFilter, setStatusFilter] = useState('all')
  const [selectedDate, setSelectedDate] = useState('')
  const [page, setPage] = useState(1)

  // Modals state
  const [openPenaltyModal, setOpenPenaltyModal] = useState(false)
  const [openComplainModal, setOpenComplainModal] = useState(false)
  const [openResolveModal, setOpenResolveModal] = useState(false)
  const [complainDetails, setComplainDetails] = useState(null)
  const [selectedClaimForResolve, setSelectedClaimForResolve] = useState(null)
  const [serviceId, setServiceId] = useState(null)
  const [executeClaimDecision, { isLoading: executing }] = useExecuteClaimDecisionMutation()
  const [releaseClaimPayout, { isLoading: releasing }] = useReleaseClaimPayoutMutation()

  // API Call with filters
  const { data: getAllFileClaim, isLoading } = useGetAllFileClaimQuery({
    searchTerm,
    claimType: claimTypeFilter !== 'all' ? claimTypeFilter : undefined,
    status: statusFilter !== 'all' ? statusFilter : undefined,
    date: selectedDate || undefined,
    page
  });
  const [updateClaimedStatus] = useUpdateClaimedStatusMutation()

  const handleStatusChange = (value, id) => {
    const data = {
      claimId: id,
      status: value
    }
    updateClaimedStatus(data).unwrap()
      .then((payload) => toast.success(payload?.message || "Status updated successfully"))
      .catch((error) => toast.error(error?.data?.message || "Failed to update status"));
  }

  const claimTypeMap = {
    SERVICE_NON_COMPLIANCE: { label: "Non-Compliance", color: "orange" },
    DAMAGES: { label: "Damages", color: "red" },
    CANCELLATION_ISSUE: { label: "Cancellation", color: "volcano" },
    PRICE_DISCREPANCY: { label: "Price Dispute", color: "gold" },
    LOCATION_PROBLEM: { label: "Location Issue", color: "blue" },
    LACK_OF_RESPONSE: { label: "No Response", color: "purple" },
    DELIVERY_PROBLEM: { label: "Delivery Problem", color: "cyan" },
    OTHER: { label: "Other", color: "default" }
  }

  const claimTypeChips = [
    { value: 'all', label: 'All' },
    ...CLAIM_TYPES.map((type) => ({
      value: type.value,
      label: claimTypeMap[type.value]?.label || type.label,
      fullLabel: type.label,
    })),
  ];

  // Date filter is applied by the server, so pagination stays correct
  const rawClaimsList = getAllFileClaim?.data?.data || []

  const formattedTableData = rawClaimsList.map((file, i) => {
    // The claimant is whoever filed the claim (file.user, populated by userType);
    // the claim is against the other party of the service.
    const filedByPartner = (file?.filedByRole || (file?.userType === 'Partner' ? 'PARTNER' : 'USER')) === 'PARTNER';
    const otherParty = filedByPartner ? file?.serviceId?.user : file?.serviceId?.confirmedPartner;

    const claimantName = file?.user?.name || file?.name;
    const rawClaimantAvatar = file?.user?.profile_image;
    const claimantAvatar = rawClaimantAvatar ? getFullImageUrl(rawClaimantAvatar) : null;

    const againstName = otherParty?.name;
    const rawAgainstAvatar = otherParty?.profile_image;
    const againstAvatar = rawAgainstAvatar ? getFullImageUrl(rawAgainstAvatar) : null;

    // Ensure evidence is always an array of string paths
    const rawEvidence = file?.fileClaimImage;
    const evidenceList = Array.isArray(rawEvidence)
      ? rawEvidence
      : rawEvidence
      ? [rawEvidence]
      : [];

    return {
      key: file?._id || i,
      rawItem: file,
      complainId: file?._id,
      orderId: file?.serviceId?._id || file?.orderId,
      date: file?.createdAt?.split('T')[0],
      claimType: file?.claimType || "OTHER",
      isDuringActiveService: file?.isDuringActiveService,
      userName: claimantName || "Unknown",
      userType: filedByPartner ? 'Partner' : 'User',
      userAvatar: claimantAvatar ? <img src={claimantAvatar} alt="Avatar" /> : <img src={user2} alt="Avatar" />,
      complain: file?.description?.slice(0, 32) + (file?.description?.length > 32 ? "..." : ""),
      fullDescription: file?.description,
      complainAgainst: againstName || "N/A",
      complainAgainstAvatar: againstAvatar ? <img src={againstAvatar} alt="Against Avatar" /> : <img src={user2} alt="Avatar" />,
      status: file?.status || 'pending',
      evidence: evidenceList,
      adminNotes: file?.adminNotes || [],
      finalDecision: file?.finalDecision || null,
    };
  });

  const columns = [
    {
      title: <span className='whitespace-nowrap'>Claim ID</span>,
      dataIndex: 'complainId',
      key: 'complainId',
      render: (id) => <span className='font-mono font-medium text-xs text-gray-700'>#{id ? id.slice(-6) : 'N/A'}</span>,
      width: 100,
    },
    {
      title: <span className='whitespace-nowrap'>Order / Service</span>,
      dataIndex: 'orderId',
      key: 'orderId',
      render: (id, record) => (
        <div className='whitespace-nowrap'>
          <span className='font-mono text-xs text-blue-600 font-semibold'>#{id ? id.slice(-6) : 'N/A'}</span>
          {record.isDuringActiveService && (
            <span className='block text-[10px] text-amber-600 font-medium'>⚡ Active Service</span>
          )}
        </div>
      ),
      width: 140,
    },
    {
      title: <span className='whitespace-nowrap'>Date</span>,
      dataIndex: 'date',
      key: 'date',
      width: 110,
      render: (d) => <span className='whitespace-nowrap text-xs text-gray-700'>{d}</span>,
    },
    {
      title: <span className='whitespace-nowrap'>Claimant</span>,
      key: 'user',
      render: (_, record) => (
        <Space>
          <Avatar src={record.userAvatar} size={32} />
          <div>
            <p className='font-medium text-xs text-gray-900 whitespace-nowrap'>{record.userName}</p>
            <Tag color={record.userType === 'Partner' ? 'purple' : 'cyan'} className='text-[10px] leading-tight px-1.5 py-0'>
              {record.userType}
            </Tag>
          </div>
        </Space>
      ),
    },
    {
      title: <span className='whitespace-nowrap'>Claim Reason / Type</span>,
      dataIndex: 'claimType',
      key: 'claimType',
      render: (type) => {
        const config = claimTypeMap[type] || { label: type || "General", color: "blue" };
        return <Tag color={config.color} className='font-medium text-xs'>{config.label}</Tag>;
      },
    },
    {
      title: <span className='whitespace-nowrap'>Claim Against</span>,
      key: 'complainAgainst',
      render: (_, record) => (
        <Space>
          <Avatar src={record.complainAgainstAvatar} size={28} />
          <span className='text-xs text-gray-700 whitespace-nowrap'>{record.complainAgainst}</span>
        </Space>
      ),
    },
    {
      title: <span className='whitespace-nowrap'>Evidence</span>,
      dataIndex: 'evidence',
      key: 'evidence',
      render: (evidence) => {
        const evList = Array.isArray(evidence) ? evidence : evidence ? [evidence] : [];
        if (!evList.length) return <span className='text-gray-400 text-xs italic'>No photos</span>;
        return (
          <Image.PreviewGroup>
            <div className='flex items-center gap-1.5'>
              <Image
                src={getFullImageUrl(evList[0])}
                className='rounded-md object-cover border'
                width={36}
                height={36}
                alt="Evidence"
              />
              {evList.length > 1 && (
                <Tag className='text-[10px] px-1 font-semibold text-gray-600 bg-gray-100'>+{evList.length - 1}</Tag>
              )}
            </div>
          </Image.PreviewGroup>
        );
      },
      width: 110,
    },
    {
      title: <span className='whitespace-nowrap'>Status</span>,
      dataIndex: 'status',
      key: 'status',
      render: (_, record) => (
        <div className='flex flex-col gap-1'>
          <Select
            size="small"
            value={record.status}
            onChange={(value) => handleStatusChange(value, record.complainId)}
            // Once a refund/penalty has been executed the outcome is final (backend enforces it too)
            disabled={!!record.finalDecision?.executed}
            popupMatchSelectWidth={false}
            style={{ width: 140 }}
            options={[
              { value: 'pending', label: '🟡 Pending' },
              { value: 'in-progress', label: '🟠 In Progress' },
              { value: 'resolved', label: '🟢 Resolved' },
              { value: 'rejected', label: '🔴 Rejected' },
            ]}
          />
          {['pending', 'in-progress'].includes(record.status) && (
            <Tag color="orange" className='text-[10px] w-fit'>Payout on hold</Tag>
          )}
        </div>
      ),
      width: 150,
    },
    {
      title: <span className='whitespace-nowrap'>Final Outcome</span>,
      key: 'finalDecision',
      render: (_, record) => {
        if (record.finalDecision?.resolutionType) {
          const colors = {
            REFUND: 'green',
            PENALTY_APPLIED: 'volcano',
            NO_ACTION: 'blue',
            DISMISSED: 'gray'
          };
          return (
            <Tag color={colors[record.finalDecision.resolutionType] || 'default'} className='text-xs font-semibold whitespace-nowrap'>
              {String(record.finalDecision.resolutionType).replace(/_/g, ' ')}
            </Tag>
          );
        }
        return <span className='text-gray-400 text-xs italic'>Pending</span>;
      },
    },
    {
      title: <span className='whitespace-nowrap'>Actions</span>,
      key: 'actions',
      // Pinned so Execute / Penalty stay visible without scrolling the table sideways
      fixed: 'right',
      render: (_, record) => (
        <div className='flex items-center gap-1.5'>
          {/* View Details & Notes */}
          <Tooltip title="View Details & Add Internal Notes">
            <Button
              size="small"
              onClick={() => {
                setComplainDetails(record);
                setOpenComplainModal(true);
              }}
              type="primary"
              icon={<EyeOutlined />}
            />
          </Tooltip>

          {/* Record Final Decision: locked once money has moved (re-saving would allow a second execute) */}
          {!record.finalDecision?.executed && (
            <Tooltip title="Record Final Decision (Feature 11)">
              <Button
                size="small"
                onClick={() => {
                  setSelectedClaimForResolve(record);
                  setOpenResolveModal(true);
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white"
                icon={<CheckCircleOutlined />}
              />
            </Tooltip>
          )}

          {/* Execute money decision (refund / penalty) after admin confirmation */}
          {record.finalDecision?.executed ? (
            <Tag color="green" className='text-[10px]'>Executed</Tag>
          ) : (
            record.status === 'resolved' &&
            ['REFUND', 'PENALTY_APPLIED'].includes(record.finalDecision?.resolutionType) && (
              // penaltyOrRefundAmount is in USD (same unit as Win Bid USD).
              // The backend converts it to the currency Stripe charged (MXN/USD) before refunding.
              <Popconfirm
                title="Move money now?"
                description={
                  record.finalDecision.settlement?.paidUsd != null
                    ? `Refund ${Number(record.finalDecision.settlement.payerRefundUsd).toFixed(2)} USD to the payer (in the currency they paid), pay ${Number(record.finalDecision.settlement.receiverPayoutUsd).toFixed(2)} USD to the receiver, platform keeps ${Number(record.finalDecision.settlement.platformKeepsUsd).toFixed(2)} USD. This cannot be undone.`
                    : 'This decision was recorded with the old rules. Record the final decision again before executing it.'
                }
                okText="Yes, execute"
                cancelText="Cancel"
                onConfirm={async () => {
                  try {
                    const res = await executeClaimDecision({ claimId: record.complainId }).unwrap()
                    const out = res?.data
                    const payout = out?.payoutReleased
                    const refund = out?.chargedRefund
                    const refundText = refund ? `Refund of ${Number(refund.amount).toFixed(2)} ${refund.currency} sent. ` : ''
                    if (payout?.released) {
                      toast.success(`${refundText}Remaining payment of ${Number(payout.amount).toFixed(2)} USD paid out to the receiver${payout.recovered > 0 ? ` (${Number(payout.recovered).toFixed(2)} USD kept to cover an earlier deduction)` : ''}.`)
                    } else if (payout?.reason === 'already-paid' || payout?.reason === 'nothing-to-pay') {
                      toast.success(`${refundText}Decision executed. Nothing left to pay out.`)
                    } else {
                      toast.warning(`${refundText}Decision executed, but the receiver's payment is held: ${payout?.reason || 'unknown reason'}. It is released automatically once the cause is fixed (e.g. they connect a Stripe account).`, { duration: 10000 })
                    }
                  } catch (err) {
                    toast.error(err?.data?.message || 'Failed to execute decision')
                  }
                }}
              >
                <Button size="small" danger loading={executing}>Execute</Button>
              </Popconfirm>
            )
          )}

          {/* Pay the receiver's remaining payment of a decided claim (old claims, or a payout that was held) */}
          {(record.finalDecision?.executed || ['NO_ACTION', 'DISMISSED'].includes(record.finalDecision?.resolutionType)) &&
            ['resolved', 'rejected'].includes(record.status) &&
            record.finalDecision?.payoutStatus !== 'released' && (
              <Popconfirm
                title="Pay the remaining payment now?"
                description="Sends the receiver's remaining payment (after any deduction) to their bank. Nothing is sent if it was already paid."
                okText="Yes, pay"
                cancelText="Cancel"
                onConfirm={async () => {
                  try {
                    const res = await releaseClaimPayout({ claimId: record.complainId }).unwrap()
                    const out = res?.data
                    if (out?.released) toast.success(`Paid ${Number(out.amount).toFixed(2)} USD to the receiver.`)
                    else if (['already-paid', 'nothing-to-pay'].includes(out?.reason)) toast.success('Already paid, nothing left to send.')
                    else toast.warning(`Payment is held: ${out?.reason || 'unknown reason'}`, { duration: 10000 })
                  } catch (err) {
                    toast.error(err?.data?.message || 'Failed to release payout')
                  }
                }}
              >
                <Button size="small" loading={releasing}>Release payout</Button>
              </Popconfirm>
            )}

          {/* Penalty: manual only when the decision is not already a penalty (avoids double deduction) */}
          {!record.finalDecision?.executed && record.finalDecision?.resolutionType !== 'PENALTY_APPLIED' && (
            <Tooltip title="Apply Penalty">
              <Button
                size="small"
                onClick={() => {
                  setServiceId(record);
                  setOpenPenaltyModal(true);
                }}
                className='bg-red-500 hover:bg-red-600 text-white'
                icon={<CiEdit size={16} />}
              />
            </Tooltip>
          )}
        </div>
      ),
      width: 130,
    },
  ];

  return (
    <div className='p-6 bg-white rounded-lg shadow-sm'>
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center gap-4 pb-4 border-b">
        <div className="flex items-center gap-2">
          <Link to={-1} className='p-2 hover:bg-gray-100 rounded-full transition-colors'>
            <FaArrowLeft size={18} className='text-gray-700' />
          </Link>
          <div>
            <h1 className='font-bold text-xl text-gray-900'>Claims Management Dashboard (Feature 11)</h1>
            <p className='text-xs text-gray-500'>Investigate service claims, track active disputes, add notes, and record final resolutions</p>
          </div>
        </div>

        {/* Global Search */}
        <div className="relative min-w-[240px]">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            placeholder="Search by User, Partner, Order ID..."
            className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-gray-300 text-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
          />
          <span className="absolute left-3 top-2.5 text-gray-400">
            <CiSearch size={18} />
          </span>
        </div>
      </div>

      {/* Advanced Filter Toolbar (Feature 11) */}
      <div className='mt-4 p-4 bg-gray-50 rounded-lg border flex flex-wrap items-center gap-4 text-xs'>
        <div className='flex items-center gap-1.5 font-semibold text-gray-700'>
          <FilterOutlined />
          <span>Filters:</span>
        </div>

        {/* Status Filter */}
        <div>
          <span className='text-gray-500 mr-2'>Status:</span>
          <Select
            size="small"
            value={statusFilter}
            onChange={(val) => {
              setStatusFilter(val);
              setPage(1);
            }}
            style={{ width: 140 }}
            options={[
              { value: 'all', label: 'All Statuses' },
              { value: 'pending', label: 'Pending' },
              { value: 'in-progress', label: 'In Progress' },
              { value: 'resolved', label: 'Resolved' },
              { value: 'rejected', label: 'Rejected' },
            ]}
          />
        </div>

        {/* Date Filter */}
        <div>
          <span className='text-gray-500 mr-2'>Date:</span>
          <DatePicker
            size="small"
            onChange={(date, dateStr) => {
              setSelectedDate(dateStr);
              setPage(1);
            }}
          />
        </div>

        {/* Clear Filters Button */}
        {(claimTypeFilter !== 'all' || statusFilter !== 'all' || selectedDate || searchTerm) && (
          <button
            onClick={() => {
              setClaimTypeFilter('all');
              setStatusFilter('all');
              setSelectedDate('');
              setSearchTerm('');
              setPage(1);
            }}
            className='text-blue-600 hover:underline font-medium ml-auto'
          >
            Clear Filters
          </button>
        )}
      </div>

      {/* Claim Type Filter Chips (like category filter) */}
      <div className='mt-4 flex flex-wrap items-center gap-2'>
        {claimTypeChips.map((chip) => {
          const isActive = claimTypeFilter === chip.value;
          return (
            <button
              key={chip.value}
              type='button'
              onClick={() => {
                setClaimTypeFilter(chip.value);
                setPage(1);
              }}
              title={chip.fullLabel || chip.label}
              className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                isActive
                  ? 'bg-black text-white shadow-sm'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {chip.label}
            </button>
          );
        })}
      </div>

      {/* Claims Table */}
      <div className='mt-4'>
        {isLoading ? (
          <Loading type="table" />
        ) : (
          <Table
            columns={columns}
            dataSource={formattedTableData}
            pagination={false}
            rowKey="key"
            scroll={{ x: 'max-content' }}
          />
        )}

        <div className='flex justify-center mt-6'>
          <Pagination
            current={page}
            onChange={(p) => setPage(p)}
            total={getAllFileClaim?.data?.meta?.total}
            pageSize={getAllFileClaim?.data?.meta?.limit || 10}
            showSizeChanger={false}
          />
        </div>
      </div>

      {/* Modals */}
      <PenaltyModal
        setOpenPenaltyModal={setOpenPenaltyModal}
        openPenaltyModal={openPenaltyModal}
        serviceId={serviceId}
      />

      <ComplainDetailsModal
        openComplainModal={openComplainModal}
        setOpenComplainModal={setOpenComplainModal}
        // Use the row from the latest list data so new admin notes / status show without reopening
        complainDetails={
          formattedTableData.find((r) => r.complainId === complainDetails?.complainId) || complainDetails
        }
        onOpenResolveModal={(c) => {
          setSelectedClaimForResolve(c);
          setOpenResolveModal(true);
        }}
      />

      <ClaimResolutionModal
        open={openResolveModal}
        onCancel={() => setOpenResolveModal(false)}
        claim={selectedClaimForResolve}
      />
    </div>
  )
}

export default FileClaim