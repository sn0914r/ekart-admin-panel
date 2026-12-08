import styled from "@emotion/styled";
import { Copy } from "lucide-react";
import { toast } from "sonner";
import { Modal, Loader } from "@shared/components";
import { useOrderDetails } from "../hooks";

// ============================================================================
// Styles
// ============================================================================
const S = {
  ModalContainer: styled.div`
    display: flex;
    flex-direction: column;
    gap: 24px;
  `,
  TopRow: styled.div`
    display: flex;
    gap: 24px;

    @media (max-width: 768px) {
      flex-direction: column;
    }
  `,
  RightColumn: styled.div`
    flex: 1.2;
    display: flex;
    flex-direction: column;
    gap: 16px;
  `,
  LeftColumn: styled.div`
    flex: 1;
    background: var(--surface2);
    border-radius: 12px;
    padding: 16px;
    max-height: 400px;
    overflow-y: auto;

    &::-webkit-scrollbar {
      display: none;
    }
    -ms-overflow-style: none;
    scrollbar-width: none;
  `,
  SectionTitle: styled.h3`
    font-size: 14px;
    font-weight: 600;
    color: var(--text);
    margin: 0 0 16px 0;
    display: flex;
    align-items: center;
    gap: 8px;
  `,
  BottomRow: styled.div`
    background: var(--surface2);
    border-radius: 12px;
    padding: 16px;
  `,
  AddressContainer: styled.div`
    font-size: 13px;
    line-height: 1.6;
  `,
  AddressName: styled.div`
    font-weight: 600;
    color: var(--text);
    margin-bottom: 2px;
  `,
  AddressPhone: styled.div`
    color: var(--text);
    margin-bottom: 12px;
  `,
  AddressDetails: styled.div`
    color: var(--muted);
    display: flex;
    flex-direction: column;
    gap: 4px;
  `,
  InfoGroup: styled.div`
    display: flex;
    gap: 16px;

    > div {
      flex: 1;
    }
  `,
  Label: styled.div`
    font-size: 11px;
    font-weight: 500;
    color: var(--muted);
    margin-bottom: 4px;
  `,
  Value: styled.div`
    font-size: 13px;
    color: var(--text);
    word-break: break-all;
  `,
  OrderIdWrapper: styled.div`
    display: flex;
    align-items: center;
    gap: 6px;
  `,
  CopyButton: styled.button`
    background: transparent;
    border: none;
    padding: 2px;
    cursor: pointer;
    color: var(--muted);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: color 0.2s ease;
    border-radius: 4px;

    &:hover {
      color: var(--text);
    }
  `,
  ProductItem: styled.div`
    display: flex;
    gap: 12px;
    padding: 12px;
    background: var(--surface);
    border: 0.5px solid var(--border);
    border-radius: 8px;
    margin-bottom: 12px;

    &:last-child {
      margin-bottom: 0;
    }
  `,
  ProductImage: styled.img`
    width: 48px;
    height: 48px;
    border-radius: 8px;
    object-fit: cover;
    background: var(--bg);
  `,
  ProductDetails: styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    flex: 1;

    .name {
      font-size: 13px;
      font-weight: 500;
      color: var(--text);
      margin-bottom: 4px;
    }

    .meta {
      font-size: 11px;
      color: var(--muted);
    }
  `,
  Badge: styled.span`
    font-size: 10px;
    font-weight: 500;
    padding: 4px 10px;
    border-radius: 20px;
    display: inline-flex;

    &.payment.paid {
      background: var(--badge-green-bg);
      color: var(--badge-green-text);
    }
    &.payment.pending {
      background: var(--badge-amber-bg);
      color: var(--badge-amber-text);
    }

    &.order.confirmed {
      background: var(--badge-green-bg);
      color: var(--badge-green-text);
    }
    &.order.created {
      background: var(--surface2);
      color: var(--text);
    }
    &.order.cancelled {
      background: var(--badge-red-bg);
      color: var(--badge-red-text);
    }

    &.shipping.pending {
      background: var(--badge-amber-bg);
      color: var(--badge-amber-text);
    }
    &.shipping.packed {
      background: var(--surface2);
      color: var(--accent);
    }
    &.shipping.shipped {
      background: var(--accent-light);
      color: var(--accent);
    }
    &.shipping.delivered {
      background: var(--badge-green-bg);
      color: var(--badge-green-text);
    }
    &.shipping.cancelled {
      background: var(--badge-red-bg);
      color: var(--badge-red-text);
    }
  `,
  ShippingManagementBox: styled.div`
    border-top: 0.5px solid var(--border);
    padding-top: 16px;
    margin-top: 16px;
    display: flex;
    flex-direction: column;
    gap: 8px;
  `,
  ShippingControlRow: styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
  `,
  TransitionGroup: styled.div`
    display: flex;
    gap: 8px;
  `,
  TransitionButton: styled.button`
    font-size: 11px;
    font-weight: 500;
    padding: 6px 12px;
    border-radius: 6px;
    border: none;
    cursor: pointer;
    transition: all 0.2s ease;
    color: #fff;
    opacity: ${({ disabled }) => (disabled ? 0.6 : 1)};

    &.packed,
    &.shipped,
    &.delivered {
      background: var(--accent);
    }

    &.cancelled {
      background: var(--badge-red-bg);
      color: var(--badge-red-text);
    }

    &:hover:not(:disabled) {
      transform: translateY(-1px);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
  `,
  Timeline: styled.div`
    display: flex;
    flex-direction: column;
    gap: 16px;
    position: relative;

    &::before {
      content: "";
      position: absolute;
      left: 4px;
      top: 4px;
      bottom: 4px;
      width: 2px;
      background: var(--border);
    }
  `,
  TimelineItem: styled.div`
    display: flex;
    gap: 16px;
    position: relative;
    z-index: 1;

    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: ${({ $status, $isCurrent }) => {
        if ($status === "CANCELLED") return "var(--badge-red-text)";
        if ($isCurrent) return "var(--accent)";
        return "var(--badge-green-text)";
      }};
      box-shadow: 0 0 0 4px var(--surface2);
      margin-top: 4px;
      flex-shrink: 0;
    }

    .content {
      display: flex;
      flex-direction: column;

      .status {
        font-size: 12px;
        font-weight: ${({ $isCurrent }) => ($isCurrent ? "600" : "500")};
        color: ${({ $isCurrent }) =>
          $isCurrent ? "var(--text)" : "var(--muted)"};
      }

      .time {
        font-size: 11px;
        color: var(--muted);
        margin-top: 2px;
      }
    }
  `,
  LoaderWrapper: styled.div`
    height: 300px;
    position: relative;
  `,
  ErrorWrapper: styled.div`
    padding: 24px;
    text-align: center;
    color: var(--badge-red-text);
  `,
  MutedText: styled.div`
    color: var(--muted);
    font-size: 12px;
  `,
  BoldValue: styled.span`
    font-weight: 600;
  `,
};

// ============================================================================
// Internal Sub-Components
// ============================================================================

const OrderItemsSection = ({ items }) => (
  <S.LeftColumn>
    <S.SectionTitle>Purchased Items</S.SectionTitle>
    {items?.map((item) => (
      <S.ProductItem key={item.productId || item.name}>
        <S.ProductImage src={item.imageUrl} alt={item.name} />
        <S.ProductDetails>
          <div className="name">{item.name}</div>
          <div className="meta">
            Qty: {item.quantity} × ₹
            {Number(item.unitPrice || 0).toLocaleString("en-IN")}
          </div>
        </S.ProductDetails>
      </S.ProductItem>
    ))}
    {(!items || items.length === 0) && (
      <S.MutedText>No items found in snapshot.</S.MutedText>
    )}
  </S.LeftColumn>
);

const OrderSummarySection = ({ order }) => {
  const handleCopy = () => {
    if (order.orderId) {
      navigator.clipboard.writeText(order.orderId);
      toast.success("Order ID copied to clipboard");
    }
  };

  return (
    <>
      <S.SectionTitle>Order Summary</S.SectionTitle>
      <S.InfoGroup>
        <div>
          <S.Label>Order ID</S.Label>
          <S.Value>
            <S.OrderIdWrapper>
              {order.orderId || "N/A"}
              {order.orderId && (
                <S.CopyButton onClick={handleCopy} title="Copy full Order ID">
                  <Copy size={14} />
                </S.CopyButton>
              )}
            </S.OrderIdWrapper>
          </S.Value>
        </div>
        <div>
          <S.Label>Customer Email</S.Label>
          <S.Value>{order.email}</S.Value>
        </div>
      </S.InfoGroup>

      <S.InfoGroup>
        <div>
          <S.Label>Sub Total</S.Label>
          <S.Value>
            <S.BoldValue>
              ₹{Number(order.subTotal || 0).toLocaleString("en-IN")}
            </S.BoldValue>
          </S.Value>
        </div>
        <div>
          <S.Label>Payment ID</S.Label>
          <S.Value>{order.paymentDetails?.razorpayPaymentId || "N/A"}</S.Value>
        </div>
      </S.InfoGroup>

      <S.InfoGroup>
        <div>
          <S.Label>Order Status</S.Label>
          <S.Badge
            className={`order ${order.orderStatus?.toLowerCase() || "created"}`}
          >
            {order.orderStatus || "CREATED"}
          </S.Badge>
        </div>
        <div>
          <S.Label>Payment Status</S.Label>
          <S.Badge
            className={`payment ${order.paymentStatus?.toLowerCase() || "pending"}`}
          >
            {order.paymentStatus || "PENDING"}
          </S.Badge>
        </div>
      </S.InfoGroup>
    </>
  );
};

const ShippingManagementSection = ({
  currentShipping,
  allowedTransitions,
  handleTransition,
  isPending,
}) => (
  <S.ShippingManagementBox>
    <S.Label>Shipping Management</S.Label>
    <S.ShippingControlRow>
      <S.Badge
        className={`shipping ${currentShipping?.toLowerCase() || "pending"}`}
      >
        {currentShipping}
      </S.Badge>

      <S.TransitionGroup>
        {allowedTransitions.map((targetStatus) => {
          const buttonText =
            targetStatus === "CANCELLED"
              ? "Cancel Order"
              : `Mark ${targetStatus.charAt(0) + targetStatus.slice(1).toLowerCase()}`;

          return (
            <S.TransitionButton
              key={targetStatus}
              onClick={() => handleTransition(targetStatus)}
              disabled={isPending}
              className={targetStatus.toLowerCase()}
            >
              {buttonText}
            </S.TransitionButton>
          );
        })}
      </S.TransitionGroup>
    </S.ShippingControlRow>
  </S.ShippingManagementBox>
);

const ShippingAddressSection = ({ address }) => {
  if (!address) return null;

  return (
    <S.BottomRow>
      <S.SectionTitle>Shipping Destination</S.SectionTitle>
      <S.AddressContainer>
        <S.AddressName>{address.name}</S.AddressName>
        <S.AddressPhone>{address.phone}</S.AddressPhone>
        <S.AddressDetails>
          <span>{address.address}</span>
          <span>{address.city}</span>
          <span>
            {address.state} {address.pincode}
          </span>
          <span>{address.country}</span>
        </S.AddressDetails>
      </S.AddressContainer>
    </S.BottomRow>
  );
};

const timelineDateFormatter = new Intl.DateTimeFormat("en-IN", {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});

const formatDate = (dateString) => {
  if (!dateString) return "—";
  try {
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? "—" : timelineDateFormatter.format(date);
  } catch {
    return "—";
  }
};

const StatusTimelineSection = ({ timeline }) => {
  const history = [...(timeline || [])].sort(
    (a, b) => new Date(b.at) - new Date(a.at),
  );

  return (
    <S.BottomRow>
      <S.SectionTitle>Status History</S.SectionTitle>
      <S.Timeline>
        {history.map((log, i) => (
          <S.TimelineItem
            key={`${log.status}-${i}`}
            $isCurrent={i === 0}
            $status={log.status}
          >
            <div className="dot" />
            <div className="content">
              <div className="status">{log.label || log.status}</div>
              <div className="time">{formatDate(log.at)}</div>
            </div>
          </S.TimelineItem>
        ))}
        {history.length === 0 && (
          <S.MutedText>No history logs available yet.</S.MutedText>
        )}
      </S.Timeline>
    </S.BottomRow>
  );
};

// ============================================================================
// Main Modal Component
// ============================================================================

const OrderDetailsModal = ({ isOpen, onClose, orderId }) => {
  const {
    order,
    isLoading,
    isError,
    currentShipping,
    allowedTransitions,
    handleTransition,
    isUpdating,
  } = useOrderDetails(orderId);

  if (!isOpen) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={order?.orderId ? `Order ${order.orderId}` : "Order Details"}
      maxWidth="900px"
    >
      {isLoading ? (
        <S.LoaderWrapper>
          <Loader />
        </S.LoaderWrapper>
      ) : isError || !order ? (
        <S.ErrorWrapper>Failed to load order details</S.ErrorWrapper>
      ) : (
        <S.ModalContainer>
          <S.TopRow>
            <OrderItemsSection items={order.orderSnapshot} />

            <S.RightColumn>
              <OrderSummarySection order={order} />

              <ShippingManagementSection
                currentShipping={currentShipping}
                allowedTransitions={allowedTransitions}
                handleTransition={handleTransition}
                isPending={isUpdating}
              />
            </S.RightColumn>
          </S.TopRow>

          <ShippingAddressSection address={order.shippingAddress} />

          <StatusTimelineSection timeline={order.timeline} />
        </S.ModalContainer>
      )}
    </Modal>
  );
};

export default OrderDetailsModal;
