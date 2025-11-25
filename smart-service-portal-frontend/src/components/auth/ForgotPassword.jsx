import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button, Form, Input } from "antd";

import "./ForgotPassword.css";

const ForgotPassword = ({ onForgot }) => {
  const { t } = useTranslation();
  const [form] = Form.useForm();

  const [step, setStep] = useState(1); // 1 = email, 2 = OTP + reset

  const handleEmailSubmit = (values) => {
    console.log("Step 1 (Email):", values);
    // API to send OTP
    onForgot(values);
    setStep(2); // move to OTP step
  };

  const handleResetSubmit = (values) => {
    console.log("Step 2 (OTP + New Password):", values);
    // API to reset password
    onForgot(values);
  };

  return (
    <div className="forgotpassword-container">

      <h2 className="forgotpassword-title">
        {step === 1 ? t("Reset Password") : t("Verify OTP")}
      </h2>

      {step === 1 && (
        <>
          <p>{t("Please enter your email to receive OTP")}</p>

          <Form
            form={form}
            name="forgot_email_form"
            className="forgotpassword-form"
            onFinish={handleEmailSubmit}
          >
            <Form.Item
              name="email"
              rules={[
                { required: true, message: t("email is required") },
                { type: "email", message: t("enter a valid email") },
              ]}
            >
              <Input placeholder={t("enter your registered Email")} />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" className="forgotpassword-form-button"  style={{ color: "#fff" }}>
                {t("Send OTP")}
              </Button>
            </Form.Item>
          </Form>
        </>
      )}

      {step === 2 && (
        <>
          <p>{t("Enter the OTP sent to your email")}</p>

          <Form
            form={form}
            name="otp_reset_form"
            className="forgotpassword-form"
            onFinish={handleResetSubmit}
          >
            <Form.Item
                name="otp"
                rules={[{ required: true, message: t("OTP is required") }]}
            >
                <Input.OTP length={6} />
            </Form.Item>

            <Form.Item
              name="newpassword"
              rules={[{ required: true, message: t("New password required") }]}
            >
              <Input.Password placeholder={t("enter New Password")} />
            </Form.Item>

            <Form.Item
              name="confirmpassword"
              rules={[{ required: true, message: t("Confirm password required") }]}
            >
              <Input.Password placeholder={t("confirm New Password")} />
            </Form.Item>

            <Form.Item>
              <Button type="primary" htmlType="submit" className="forgotpassword-form-button" style={{ color: "#fff" }}>
                {t("Reset Password")}
              </Button>
            </Form.Item>
          </Form>
        </>
      )}

      <span>
        {t("Return to login")}{" "}
        <Link to="/login">{t("Login Now")}</Link>
      </span>
    </div>
  );
};

export default ForgotPassword;
