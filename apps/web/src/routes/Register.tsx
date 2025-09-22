import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getSupabase, isRealAuth } from "../lib/supabase";
import { fakeRegister } from "../lib/auth.fake";
import { Card, Form, Input, Button, Typography, Alert, Result } from "antd";

const { Title, Text } = Typography;

export default function Register() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [showConfirm, setShowConfirm] = useState(false);

  async function onFinish(values: { email: string; password: string; confirm: string }) {
    setErr(null);
    setLoading(true);

    const { email, password, confirm } = values;

    if (isRealAuth) {
      const supabase = getSupabase()!;
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          emailRedirectTo: window.location.origin, // where Supabase will redirect after confirm
        },
      });

      setLoading(false);

      if (error) return setErr(error.message);

      // If confirmation required, Supabase gives `user` but no session
      if (data.user && !data.session) {
        setShowConfirm(true);
        return;
      }

      // Otherwise, redirect to app
      nav("/");
      return;
    }

    // Fake mode fallback
    const res = await fakeRegister(email, password, confirm);
    setLoading(false);
    if (!res.ok) return setErr(res.error);
    nav("/");
  }

  if (showConfirm) {
    return (
      <div className="center-page">
        <Card style={{ width: 420 }}>
          <Result
            status="info"
            title="Confirm your email"
            subTitle="We sent a confirmation link to your inbox. Please check your mail (or spam folder) and click the link to activate your account."
            extra={[
              
              <Button key="back" onClick={() => nav("/login")}>
                Back to Login
              </Button>,
            ]}
          />
        </Card>
      </div>
    );
  }

  return (
    <div className="center-page">
      <Card style={{ width: 420 }}>
        <Title level={3} style={{ textAlign: "center" }}>
          Create your account
        </Title>

        {err && <Alert type="error" message={err} showIcon style={{ marginBottom: 16 }} />}

        <Form layout="vertical" onFinish={onFinish}>
          <Form.Item label="Email" name="email" rules={[{ required: true, type: "email" }]}>
            <Input placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, min: 6, message: "Minimum 6 characters" }]}
          >
            <Input.Password placeholder="min 6 characters" />
          </Form.Item>

          <Form.Item
            label="Confirm Password"
            name="confirm"
            dependencies={["password"]}
            rules={[
              { required: true },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject("Passwords do not match");
                },
              }),
            ]}
          >
            <Input.Password placeholder="repeat password" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Create account
            </Button>
          </Form.Item>
        </Form>

        <Text type="secondary">
          Already have an account? <Link to="/login">Sign in</Link>
        </Text>
      </Card>
    </div>
  );
}
