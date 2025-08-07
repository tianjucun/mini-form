import React from 'react';
import { Form, Input, useForm } from './jc_antd';

// import { Input } from './jc_antd';
// import { Form } from 'antd';

export default function App () {

  const [formInstance] = useForm();

  const onFinish = (values) => {
    console.log(values);
  }

  const onFinishFailed = (errorInfo) => {
    /**
     * 
     {
    "values": {
            "username": "admin123",
            "password": "123456"
        },
    "errorFields": [
        {
                    "name": [
                        "username"
                    ],
                    "errors": [
                        "'username' must be between 3 and 5 characters"
                    ],
                    "warnings": []
                }
            ],
            "outOfDate": false
        }
     * 
     */
    console.log(errorInfo);
  }


  return (
    <div>
      <h1>Hello, React!{Date.now()}</h1>
      <Form
        form={formInstance}
        initialValues={{
          username: 'admin123',
          password: '123456',
        }}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
      >
        <Form.Item label="用户名" name="username" rules={[{ required: true, min: 3, max: 5 }]}>
          <Input placeholder='请输入用户名' sign={Date.now()} />
        </Form.Item>
        <Form.Item label="密码" name="password" rules={[{ required: true }]}>
          <Input placeholder='请输入密码' sign={Date.now()} />
        </Form.Item>
        <button>提交</button>
        <button onClick={() => formInstance.resetFields()}>重置</button>
      </Form>
    </div>
  );

}