// import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button, Form, Input } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import "./Login.css";


const Login = ({ onLogin }) => {
  const { t } = useTranslation();
    const [form] = Form.useForm();

const handleFinish = (values) => {
  console.log("Form values:", values);
  onLogin(values);  // App.jsx handles login
};
    return (
    <div className="login-container">
    <h2 className="login-title">
        {t("Smart Service Portal")}<br />{t("Login")}
    </h2>
      <Form form={form} name="login_form" className="login-form" onFinish={handleFinish}>
        <Form.Item name="username" rules={[{ required: true, message: t("username is required") }]}>
          <Input
            prefix={<UserOutlined className="site-form-item-icon" />}
            placeholder={t("enter UserName or Email")}
          />
        </Form.Item>

        <Form.Item name="password" rules={[{ required: true, message: t("password is required") }]}>
          <Input.Password
            prefix={<LockOutlined className="site-form-item-icon" />}
            type="password"
            placeholder={t("enter Password")}
          />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" className="login-form-button">
            {t("Login")}
            </Button>
        </Form.Item>

        <Form.Item>
          <Link className="login-form-forgot" to="/forgot-password">
          Forgot Password
          </Link><br/>

          <span style={{ margin: "0 8px" }}>Or</span><br/>

          <span>New User?<Link to="/register">Register now!</Link></span>
        </Form.Item>


      </Form>
    </div>
  );
}

export default Login
Login.propTypes = {
    onLogin: PropTypes.func.isRequired,

};
Login.defaultProps = {
    onLogin: () => {},
};
