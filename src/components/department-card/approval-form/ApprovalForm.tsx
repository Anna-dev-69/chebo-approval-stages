import React from "react";
import { Form, Select, Input, Button, Space } from "antd";
import { IUser } from "../DepartmentCard";

interface ApprovalFormProps {
  onSubmit?: (val: any) => void;
  onCancel?: () => void;
  users: IUser[];
  status: string;
  onCurrentStatus: (val: string) => void;
}

const ApprovalForm: React.FC<ApprovalFormProps> = ({
  onSubmit,
  onCancel,
  users,
  status,
  onCurrentStatus,
}) => {
  const [form] = Form.useForm();

  const handleFinish = (values: any) => {
    if (onSubmit) onSubmit(values);
    onCurrentStatus("approved");
  };

  return (
    <Form
      form={form}
      className="ApprovalForm"
      layout="vertical"
      onFinish={handleFinish}
    >
      <Form.Item
        name="responsible"
        label="Согласующий"
        rules={[{ required: true, message: "Выберите согласующего" }]}
      >
        <Select placeholder="Выберите пользователя">
          {users.map((user) => (
            <Select.Option key={user.user_id} value={user.user_id}>
              {user.full_name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item>
        <Space>
          <Button type="primary" htmlType="submit">
            Выполнить
          </Button>
          <Button
            htmlType="button"
            onClick={() => {
              form.resetFields();
              if (onCancel) onCancel();
            }}
          >
            Отклонить
          </Button>
        </Space>
      </Form.Item>
    </Form>
  );
};

export default ApprovalForm;
