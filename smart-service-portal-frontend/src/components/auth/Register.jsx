import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { Button, Form, Input } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import PropTypes from "prop-types";
import "./Register.css";

function Register({ onRegister }) {
  const { t } = useTranslation();
  const [form] = Form.useForm();

  const handleFinish = (values) => {
    console.log("Register Form:", values);
    onRegister(values); // parent handles API call
  };

  return (
    <div className="register-container">
      <h2 className="register-title">
        {t("Smart Service Portal")}
        <br />
        {t("Registration")}
      </h2>

      <Form
        form={form}
        name="registration_form"
        className="registration-form"
        onFinish={handleFinish}
      >
        <Form.Item>
          {t("Please fill in the form to create an account")}
        </Form.Item>

        <Form.Item
          name="firstname"
          rules={[{ required: true, message: t("first name is required") }]}
        >
          <Input
            // prefix={<UserOutlined className="site-form-item-icon" />}
            placeholder={t("enter First Name")}
          />
        </Form.Item>

        <Form.Item
          name="lastname"
          rules={[{ required: true, message: t("last name is required") }]}
        >
          <Input
            // prefix={<UserOutlined className="site-form-item-icon" />}
            placeholder={t("enter Last Name")}
          />
        </Form.Item>

        <Form.Item
          name="email"
          rules={[
            { required: true, message: t("email is required") },
            { type: "email", message: t("enter a valid email") },
          ]}
        >
          <Input
            prefix={<UserOutlined className="site-form-item-icon" />}
            placeholder={t("enter Email")}
          />
        </Form.Item>

        <Form.Item
          name="username"
          rules={[{ required: true, message: t("username is required") }]}
        >
          <Input
            prefix={<UserOutlined className="site-form-item-icon" />}
            placeholder={t("enter UserName")}
          />
        </Form.Item>

        <Form.Item
          name="password"
          rules={[{ required: true, message: t("password is required") }]}
        >
          <Input.Password
            prefix={<LockOutlined className="site-form-item-icon" />}
            placeholder={t("enter Password")}
          />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" className="registration-form-button"  style={{ color: "#fff" }}>
            {t("Register")}
          </Button>
        </Form.Item>
      </Form>

      <span>
        {t("Return to login")}{" "}
        <Link to="/login">{t("Login Now")}</Link>
      </span>
    </div>
  );
}

Register.propTypes = {
  onRegister: PropTypes.func,
};

Register.defaultProps = {
  onRegister: () => {},
};

export default Register;
