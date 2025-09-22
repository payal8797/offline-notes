import { FormEvent, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getSupabase, isRealAuth } from "../lib/supabase";
import { fakeLogin } from "../lib/auth.fake";
import { Card, Form, Input, Button, Typography, Alert } from "antd";

const { Title, Text } = Typography;

export default function Login() {
  const nav = useNavigate();
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);

  async function onFinish(values: { email: string; password: string }) {
    setErr(null);
    setLoading(true);

    const { email, password } = values;

    if (isRealAuth) {
      const supabase = getSupabase()!;
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      setLoading(false);
      if (error) return setErr(error.message);
      nav("/");
      return;
    }

    const res = await fakeLogin(email, password);
    setLoading(false);
    if (!res.ok) return setErr(res.error);
    nav("/");
  }

  return (
    <div className="center-page">
      <Card style={{ width: 400 }}>
        <Title level={3} style={{ textAlign: "center" }}>
          Welcome back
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
            <Input.Password placeholder="••••••••" />
          </Form.Item>

          <Form.Item>
            <Button type="primary" htmlType="submit" block loading={loading}>
              Sign in
            </Button>
          </Form.Item>
        </Form>

        <Text type="secondary">
          New here? <Link to="/register">Create an account</Link>
        </Text>
      </Card>
    </div>
  );
}
