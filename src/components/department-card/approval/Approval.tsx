import { CheckOutlined } from "@ant-design/icons";
import { IUser } from "../DepartmentCard";

interface ApprovalProps {
  users: IUser[];
}

const Approval: React.FC<ApprovalProps> = ({ users }) => {
  return (
    <ul className="DepartmentCard_ul">
      {users.map((user) => (
        <li key={user.user_id}>
          <div>
            <div>{user.full_name}</div>
            <div style={{ fontSize: "0.7rem", fontWeight: "bold" }}>
              Комментарии: {user.comment}
            </div>
          </div>

          {user.status === "approved" && (
            <div className="DepartmentCard__check">
              <CheckOutlined style={{ color: "#fff", fontSize: 14 }} />
            </div>
          )}
        </li>
      ))}
    </ul>
  );
};

export default Approval;
