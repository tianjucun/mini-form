import React from 'react';
import { Form, Input } from './jc_antd';

// import { Input } from './jc_antd';
// import { Form } from 'antd';

export default function App() {
  
  const onFinish = (values) => {
    console.log(values);
  }

  
  return (
    <div>
      <h1>Hello, React!{Date.now()}</h1>
      <Form
        initialValues={{
          username: 'admin123',
          password: '123456',
        }}
        onFinish={onFinish}
      >
        <Form.Item label="用户名" name="username">
          <Input placeholder='请输入用户名' sign={Date.now()}/>
        </Form.Item>
         <Form.Item label="密码" name="password">
           <Input placeholder='请输入密码' sign={Date.now()} />
        </Form.Item>
        <button>提交</button>
      </Form>
    </div>
  );

}