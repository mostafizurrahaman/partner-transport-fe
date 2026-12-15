import React, { useEffect, useMemo, useState } from "react";
import { Alert, Form, Input, InputNumber, Modal, Select, Spin } from "antd";
import {
  useGetClaimSettlementPreviewQuery,
  useResolveAdminClaimMutation,
} from "../redux/api/supportApi";
import { toast } from "sonner";
import { CheckCircleOutlined } from "@ant-design/icons";

const { TextArea } = Input;

// Who pays and who is paid depends on the kind of job (backend helpers/claimSettlement)
const ROLES = {
  move: { payer: "Customer", receiver: "Partner" },
  sell: { payer: "Partner (buyer)", receiver: "User (seller)" },
};

const usd = (n) => (n == null || isNaN(Number(n)) ? "N/A" : `${Number(n).toFixed(2)} USD`);

const ClaimResolutionModal = ({ open, onCancel, claim }) => {
  const [form] = Form.useForm();
  const [resolveClaim, { isLoading }] = useResolveAdminClaimMutation();
  const claimId = claim?.complainId || claim?._id;

  // Auction (win bid) amount of the claimed service
  const service = claim?.rawItem?.serviceId;
  const winBid = service && typeof service === "object" ? service.winBid : null;

  const resolutionType = Form.useWatch("resolutionType", form);
  const reasonCode = Form.useWatch("reasonCode", form);
  const reasonText = Form.useWatch("reasonText", form);
  const amount = Form.useWatch("penaltyOrRefundAmount", form);
  const amountCurrency = Form.useWatch("amountCurrency", form);

  // Debounce typing so the preview is not requested on every keystroke
  const [debounced, setDebounced] = useState({});
  useEffect(() => {
    const t = setTimeout(
      () => setDebounced({ resolutionType, reasonCode, reasonText, amount, amountCurrency }),
      350,
    );
    return () => clearTimeout(t);
  }, [resolutionType, reasonCode, reasonText, amount, amountCurrency]);

  const { data: previewRes, isFetching } = useGetClaimSettlementPreviewQuery(
    { claimId, ...debounced },
    { skip: !open || !claimId },
  );
  const preview = previewRes?.data;
  const roles = ROLES[preview?.mainService] || ROLES.move;
  const payment = preview?.payment;
  const settlement = preview?.decision?.settlement;
  const isPenalty = resolutionType === "PENALTY_APPLIED";

  const reasonOptions = useMemo(() => {
    const reasons = preview?.reasons || [];
    return [
      {
        label: "Platform keeps its full commission",
        options: reasons.filter((r) => r.commission === "full").map((r) => ({ value: r.code, label: r.label })),
      },
      {
        label: "Platform commission reduced proportionally",
        options: reasons.filter((r) => r.commission === "reduced").map((r) => ({ value: r.code, label: r.label })),
      },
    ];
  }, [preview?.reasons]);
  const selectedReason = (preview?.reasons || []).find((r) => r.code === reasonCode);

  const handleClose = () => {
    form.resetFields();
    onCancel();
  };

  const handleFinish = async (values) => {
    try {
      await resolveClaim({
        claimId,
        resolutionType: values.resolutionType,
        decisionNotes: values.decisionNotes,
        penaltyOrRefundAmount: Number(values.penaltyOrRefundAmount || 0),
        amountCurrency: values.amountCurrency,
        reasonCode: values.reasonCode,
        reasonText: values.reasonText,
      }).unwrap();

      toast.success(
        ["REFUND", "PENALTY_APPLIED"].includes(values.resolutionType)
          ? "Decision recorded. Use 'Execute' on the claim to move the money."
          : "Final decision recorded and claim resolved successfully!",
      );
      handleClose();
    } catch (err) {
      toast.error(err?.data?.message || "Failed to resolve claim");
    }
  };

  const blocked = !!preview?.error && !!resolutionType;

  return (
    <Modal
      open={open}
      onCancel={handleClose}
      footer={null}
      centered
      width={620}
      title={
        <div className="flex items-center gap-2 text-emerald-600 font-bold text-lg">
          <CheckCircleOutlined />
          <span>Record Final Claim Decision</span>
        </div>
      }
    >
      <div className="p-1">
        <p className="text-xs text-gray-500 mb-4">
          Claim #{claim?.complainId?.slice(-6) || "N/A"} · Order #{claim?.orderId?.slice(-6) || "N/A"} ·{" "}
          {preview?.mainService === "sell" ? "Sales-related claim" : "Service-related claim"}
        </p>

        {/* What was paid and how it is split today */}
        <div className="grid grid-cols-2 gap-2 mb-4 px-4 py-3 rounded-lg bg-blue-50 border border-blue-100 text-sm">
          <span className="text-gray-700">Auction amount (Win Bid)</span>
          <span className="text-right font-bold text-blue-600">{usd(winBid)}</span>
          <span className="text-gray-700">Paid by {roles.payer}</span>
          <span className="text-right font-semibold">
            {payment ? usd(payment.paidUsd) : "No completed payment"}
            {payment?.chargedCurrency && payment.chargedCurrency !== "USD" && payment.chargedAmount != null && (
              <span className="block text-xs text-gray-500">
                charged {Number(payment.chargedAmount).toFixed(2)} {payment.chargedCurrency}
              </span>
            )}
          </span>
          <span className="text-gray-700">Payout to {roles.receiver}</span>
          <span className="text-right font-semibold">{payment ? usd(payment.payoutUsd) : "N/A"}</span>
          <span className="text-gray-700">Platform commission</span>
          <span className="text-right font-semibold">{payment ? usd(payment.commissionUsd) : "N/A"}</span>
        </div>

        {payment?.payoutAlreadySent && (
          <Alert
            className="mb-4"
            type="warning"
            showIcon
            message={`The ${roles.receiver.toLowerCase()} has already been paid out. Any deduction will be recorded against their wallet balance; the refund is paid from the platform balance.`}
          />
        )}

        <Form
          form={form}
          layout="vertical"
          onFinish={handleFinish}
          initialValues={{ amountCurrency: "USD" }}
        >
          <Form.Item
            label="Resolution Outcome"
            name="resolutionType"
            rules={[{ required: true, message: "Please select resolution type!" }]}
          >
            <Select
              size="large"
              placeholder="Select the outcome"
              options={[
                {
                  value: "REFUND",
                  label: `FULL REFUND — ${roles.payer} gets the entire payment back; platform keeps nothing`,
                },
                {
                  value: "PENALTY_APPLIED",
                  label: `PENALTY / DEDUCTION — deducted from the ${roles.receiver.toLowerCase()}'s payout and refunded to the ${roles.payer.toLowerCase()}`,
                },
                {
                  value: "DISMISSED",
                  label: `DISMISSED — claim rejected; ${roles.receiver.toLowerCase()} receives the full payment`,
                },
                {
                  value: "NO_ACTION",
                  label: `NO ACTION — closed without action; ${roles.receiver.toLowerCase()} receives the full payment`,
                },
              ]}
            />
          </Form.Item>

          {isPenalty && (
            <>
              <Form.Item
                label="Reason"
                name="reasonCode"
                rules={[{ required: true, message: "Select the reason" }]}
                extra="The reason decides whether the platform keeps its full commission or reduces it by the same percentage as the deduction."
              >
                <Select size="large" placeholder="Select the reason" options={reasonOptions} />
              </Form.Item>

              {selectedReason?.other && (
                <Form.Item
                  label="Describe the reason"
                  name="reasonText"
                  rules={[{ required: true, message: "Describe the reason" }]}
                >
                  <Input placeholder="Reason for the deduction" />
                </Form.Item>
              )}

              <Form.Item
                label="Deduction amount"
                name="penaltyOrRefundAmount"
                rules={[{ required: true, message: "Enter the deduction amount" }]}
                extra={`Cannot exceed the ${roles.receiver.toLowerCase()}'s payout (payment minus platform commission). The refund is sent in the currency the ${roles.payer.toLowerCase()} paid.`}
              >
                <InputNumber
                  min={0}
                  style={{ width: "100%" }}
                  placeholder="0.00"
                  addonBefore={
                    <Form.Item name="amountCurrency" noStyle>
                      <Select
                        style={{ width: 80 }}
                        options={[
                          { value: "USD", label: "USD" },
                          { value: "MXN", label: "MXN" },
                        ]}
                      />
                    </Form.Item>
                  }
                />
              </Form.Item>
            </>
          )}

          {/* Exact money split computed by the backend */}
          {resolutionType && (
            <Spin spinning={isFetching} size="small">
              {blocked ? (
                <Alert className="mb-4" type="error" showIcon message={preview.error} />
              ) : (
                settlement && (
                  <div className="mb-4 px-4 py-3 rounded-lg bg-emerald-50 border border-emerald-100 text-sm">
                    <div className="font-semibold text-gray-700 mb-2">Money split of this decision</div>
                    <div className="grid grid-cols-2 gap-1">
                      <span>Refund to {roles.payer}</span>
                      <span className="text-right font-bold text-emerald-700">{usd(settlement.payerRefundUsd)}</span>
                      <span>Paid to {roles.receiver}</span>
                      <span className="text-right font-bold">{usd(settlement.receiverPayoutUsd)}</span>
                      <span>Platform keeps</span>
                      <span className="text-right font-bold">{usd(settlement.platformKeepsUsd)}</span>
                    </div>
                    {isPenalty && settlement.commissionRefundUsd > 0 && (
                      <div className="text-xs text-gray-500 mt-2">
                        Includes {usd(settlement.commissionRefundUsd)} of platform commission returned (reduced in proportion to the deduction).
                      </div>
                    )}
                    {["REFUND", "PENALTY_APPLIED"].includes(resolutionType) && (
                      <div className="text-xs text-gray-500 mt-2">
                        No money moves until you press “Execute” on the claim and confirm.
                      </div>
                    )}
                  </div>
                )
              )}
            </Spin>
          )}

          <Form.Item
            label="Decision Notes & Justification"
            name="decisionNotes"
            rules={[{ required: true, min: 5, message: "Please enter decision notes" }]}
            extra="Shown to both parties in the app as the resolution comment."
          >
            <TextArea
              rows={4}
              placeholder="Explain the investigation outcome and the grounds for the decision..."
            />
          </Form.Item>

          <div className="flex justify-end gap-3 mt-6 border-t pt-4">
            <button
              type="button"
              onClick={handleClose}
              className="px-5 py-2 border rounded-full text-gray-700 hover:bg-gray-100 font-medium text-sm transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading || blocked}
              className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full font-medium text-sm transition-colors shadow-sm disabled:opacity-50"
            >
              {isLoading ? "Saving Decision..." : "Record & Finalize Decision"}
            </button>
          </div>
        </Form>
      </div>
    </Modal>
  );
};

export default ClaimResolutionModal;
