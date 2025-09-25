import { Progress } from "antd";
import "./Header.scss";
import workflowData from "../../data/workflow.json";

interface HeaderProps {
  currentStep: number;
}

const Header: React.FC<HeaderProps> = ({ currentStep }) => {
  const progressPer = Math.round(
    ((currentStep + 1) / workflowData.structure.length) * 100
  );
  return (
    <div className="Header">
      <div className="Header__container">
        <div className="Header__title">
          <h1>Маршрут согласования</h1>
        </div>
        <div className="Header__done">
          <p>
            {currentStep + 1}/{workflowData.structure.length}
          </p>

          <p>завершено</p>
        </div>
      </div>
      <div>
        <Progress percent={progressPer} />
      </div>
      <div className="Header__progress">
        Прогресс: {progressPer}%. Текущий шаг: {currentStep + 1}
      </div>
    </div>
  );
};

export default Header;
