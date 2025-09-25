import React, { useEffect, useMemo, useState } from "react";
import { Steps, StepsProps } from "antd";
import DepartmentCard from "../department-card/DepartmentCard";
import workflowData from "../../data/workflow.json";

interface CoordinationRouteProps {
  onCurrentStep: React.Dispatch<React.SetStateAction<number>>;
}

const CoordinationRoute: React.FC<CoordinationRouteProps> = ({
  onCurrentStep,
}) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [localWorkflowData, setLocalWorkflowData] = useState(workflowData);

  const updateStageStatus = (index: number, newStatus: string) => {
    setLocalWorkflowData((prev) => {
      const updated = { ...prev };
      updated.structure = [...prev.structure];
      updated.structure[index] = {
        ...updated.structure[index],
        stage_status: newStatus,
      };
      return updated;
    });
  };

  const items: StepsProps["items"] = useMemo(
    () =>
      localWorkflowData.structure.map((stage, index) => ({
        title: "",
        description: (
          <DepartmentCard
            key={stage.order}
            group_name={stage.group_name}
            status={stage.stage_status}
            users={stage.users}
            onStatusChange={(newStatus) => updateStageStatus(index, newStatus)}
            isCurrentStep={index === currentStep}
          />
        ),
      })),
    [localWorkflowData, currentStep, updateStageStatus]
  );
  const renderProgressDot =
    (items: StepsProps["items"]) =>
    (
      dot: React.ReactNode,
      { index, status }: { index: number; status: string }
    ) => {
      let color = "#d9d9d9";
      if (status === "process") color = "rgb(7, 186, 160)";
      if (status === "finish") color = "rgb(7, 186, 160)";

      return (
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: "50%",
            backgroundColor: color,
            display: "inline-block",
          }}
        />
      );
    };

  const handleStepChange = (current: number) => {
    setCurrentStep(current);
    onCurrentStep(current);
  };

  useEffect(() => {
    const currentStage = localWorkflowData.structure[currentStep];

    if (!currentStage) return;

    if (currentStage.stage_status === "approved") {
      const nextStep = currentStep + 1;

      if (localWorkflowData.structure[nextStep]) {
        const nextStage = localWorkflowData.structure[nextStep];

        if (nextStage.stage_status === "pending") {
          updateStageStatus(nextStep, "in_progress");
        }

        setCurrentStep(nextStep);
        onCurrentStep(nextStep);
      }
    }
  }, [localWorkflowData, currentStep, onCurrentStep]);

  return (
    <Steps
      className="Stepper"
      progressDot={renderProgressDot(items)}
      current={currentStep}
      direction="vertical"
      items={items}
      onChange={handleStepChange}
    />
  );
};

export default CoordinationRoute;
