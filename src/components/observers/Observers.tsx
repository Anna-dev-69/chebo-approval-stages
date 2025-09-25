import "./Observers.scss";
import arrowIcon from "../../assets/arrow.svg";
import { useState } from "react";
import workflowData from "../../data/workflow.json";
import { PlusOutlined } from "@ant-design/icons";

const Observers = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="Observers">
      <div className="Observers__container">
        <button onClick={() => setIsOpen((prev) => !prev)}>
          <img
            src={arrowIcon}
            alt="arrow"
            style={{
              transition: "transform 0.3s ease",
              transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
            }}
          />
        </button>

        <p>наблюдатели</p>
        <div className="Observers__plus">
          <PlusOutlined style={{ width: "10px" }} />
        </div>
      </div>

      {isOpen && (
        <ul className="Observers__ul">
          {workflowData.watchers.map((item) => (
            <li key={item.user_id}>{item.full_name}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Observers;
