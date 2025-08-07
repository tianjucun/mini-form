import React from 'react';
import { Form, Input, useForm } from './jc_antd';



// import { Input } from './jc_antd';
// import { Form } from 'antd';
// const useForm = Form.useForm;

const asyncValidator = (rule, value) => {
  console.log('asyncValidator', rule, value);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (value === 'user123') {
        reject('用户名已存在');
      } else {
        resolve();
      }
    }, 100);
  });
};

export default function App () {

  const [formInstance] = useForm();

  const onFinish = (values) => {
    console.log('onFinish', values);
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
    console.log('onFinishFailed', errorInfo);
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
        <Form.Item label="用户名" name="username" rules={[{ required: true, message: '请输入用户名' }, { min: 3 }, { max: 5 }, { validator: asyncValidator }]}>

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