import { useEffect, useState } from "react";
import arrowIcon from "../../assets/arrow.svg";
import watchIcon from "../../assets/icon.svg";
import "./DepartmentCard.scss";
import { CheckOutlined } from "@ant-design/icons";
import { statusLabels, statusStyles } from "./constants";
import Approval from "./approval/Approval";
import ApprovalForm from "./approval-form/ApprovalForm";

export interface IUser {
  user_id: number;
  full_name: string;
  email: string;
  order: number;
  status: string;
  acted_at: string | null;
  comment: string | null;
}

interface DepartmentCardProps {
  group_name: string;
  status: string;
  users: IUser[];
  isCurrentStep: boolean;
  onStatusChange: (newStatus: string) => void;
}

const DepartmentCard: React.FC<DepartmentCardProps> = ({
  group_name,
  status,
  users,
  isCurrentStep,
  onStatusChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isCurrentStep && status === "pending") {
      onStatusChange("in_progress");
    }
  }, [isCurrentStep, status, onStatusChange]);

  return (
    <>
      <div className="DepartmentCard">
        <div className="DepartmentCard__container">
          <div className="DepartmentCard__name">{group_name}</div>

          <div className="DepartmentCard__container-status-users">
            <div
              className="DepartmentCard__status"
              style={statusStyles[status]}
            >
              {status === "approved" ? (
                <div className="DepartmentCard__check">
                  <CheckOutlined style={{ color: "#fff", fontSize: 12 }} />
                </div>
              ) : (
                <img
                  src={watchIcon}
                  alt=""
                  style={
                    status === "in_progress"
                      ? { filter: "var(--filter-icon)" }
                      : {}
                  }
                />
              )}

              <p>{statusLabels[status]}</p>
            </div>
            <div className="DepartmentCard__users">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setIsOpen((prev) => !prev);
                }}
              >
                <img
                  src={arrowIcon}
                  alt="arrow"
                  style={{
                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                  }}
                />
              </button>

              <p>{isOpen ? "Скрыть" : "Участники"}</p>
            </div>
          </div>
        </div>

        <div>
          {isOpen && status === "approved" && <Approval users={users} />}
          {isOpen && status !== "approved" && (
            <ApprovalForm
              users={users}
              status={status}
              onCurrentStatus={onStatusChange}
              onCancel={() => setIsOpen(false)}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default DepartmentCard;
