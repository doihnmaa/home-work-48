import { useState } from "react";
import { Form, Input, Button, Card, Typography, message } from "antd";

const { Title } = Typography;

export default function UserForm() {
const [form] = Form.useForm();
const [submittedData, setSubmittedData] = useState(null);

const onFinish = (values) => {
setSubmittedData(values);
message.success("Форму успішно відправлено");
};

return (
<Card style={{ maxWidth: 500, margin: "40px auto", padding: 20 }}>
<Title level={3} style={{ textAlign: "center" }}>
Форма користувача
</Title>

<Form
form={form}
layout="vertical"
onFinish={onFinish}
>
<Form.Item
label="Ім'я"
name="name"
rules={[{ required: true, message: "Введіть ім'я" }]}
>
<Input placeholder="Введіть ім'я" />
</Form.Item>

<Form.Item
label="Email"
name="email"
rules={[{ required: true, message: "Введіть email" }]}
>
<Input placeholder="example@gmail.com" type="email" />
</Form.Item>

<Form.Item>
<Button type="primary" htmlType="submit" block>
Надіслати
</Button>
</Form.Item>
</Form>

{submittedData && (
<Card type="inner" title="Надіслані дані" style={{ marginTop: 20 }}>
<p><strong>Ім'я:</strong> {submittedData.name}</p>
<p><strong>Email:</strong> {submittedData.email}</p>
</Card>
)}
</Card>
);
}