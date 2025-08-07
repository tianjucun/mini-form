import React, { useRef } from 'react';

class FormStore {
  constructor({ initialValues, onSubmit }) {
    this.values = initialValues ?? {};
    this.fieldEntities = [];
    this.onSubmit = onSubmit;
  }

  getFieldValue = (name) => {
    return this.values[name];
  };

  getFieldsValue = () => {
    return {
      ...this.values,
    };
  };
  setFieldValue = (name, value) => {
    this.values[name] = value;
  };

  setFieldsValue = (values) => {
    const prevStore = { ...this.values };
    this.values = {
      ...this.values,
      ...values,
    };
    this.fieldEntities.forEach(({ onStoreChange }) => {
      onStoreChange(prevStore, Object.keys(values));
    });
  };

  submit = () => {
    this.onSubmit(this.getFieldsValue());
  };

  registerField = (fieldEntry) => {
    this.fieldEntities.push(fieldEntry);
  };

  getFormInstance = () => {
    return {
      getFieldValue: this.getFieldValue,
      getFieldsValue: this.getFieldsValue,
      setFieldValue: this.setFieldValue,
      setFieldsValue: this.setFieldsValue,
      submit: this.submit,
      registerField: this.registerField,
    };
  };
}

function useForm(params) {
  const { initialValues, onSubmit } = params;
  // 通过自定义 Hook 初始化 FormInstance 实例
  // FormInstance 负责管理数据操作和存储
  const formInstanceRef = useRef(null);
  if (!formInstanceRef.current) {
    const store = new FormStore({ initialValues, onSubmit });
    formInstanceRef.current = store.getFormInstance();
  }
  return [formInstanceRef.current];
}
export { useForm };
