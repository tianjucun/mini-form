import React, { useRef } from 'react';
import Schema from '../../utils/async-validator';
class FormStore {
  constructor() {
    this.values = {};
    this.fieldEntities = [];
    this.callbacks = {};
    this.initialValues = {};
  }

  setInitialValues = (initialValues) => {
    const newInitialValues = { ...initialValues };
    this.setFieldsValue(newInitialValues);
    console.log('setInitialValues', newInitialValues, Date.now());
    this.initialValues = newInitialValues;
    console.log('this.initialValues', this.initialValues);
  };

  setCallbacks = (callbacks) => {
    this.callbacks = callbacks;
  };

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
    this.notifyChange([name]);
  };

  notifyChange = (newValuesKeys) => {
    this.fieldEntities.forEach(({ onStoreChange }) => {
      onStoreChange({ ...this.values }, newValuesKeys);
    });
  };

  setFieldsValue = (values) => {
    this.values = {
      ...this.values,
      ...values,
    };
    this.notifyChange(Object.keys(values));
  };

  submit = async () => {
    const { onFinish, onFinishFailed } = this.callbacks;
    const values = this.getFieldsValue();

    try {
      await this.validate(values);
      this.notifyShowError([]);
      if (onFinish) {
        onFinish(values);
      }
    } catch (errors) {
      this.notifyShowError(errors.errorFields);
      if (onFinishFailed) {
        onFinishFailed(errors);
      }
    }
  };

  notifyShowError = (errorFields) => {
    this.fieldEntities.forEach(({ name: fieldName, setError }) => {
      setError(errorFields[fieldName]);
    });
  };

  getDescriptor = () => {
    const descriptor = this.fieldEntities.reduce((descriptor, fieldEntity) => {
      const { name, props } = fieldEntity;
      const { rules = [] } = props;

      // rules={[{ required: true, min: 3, max: 5 }]}
      const ruleConfig = rules.reduce((ruleConfig, rule) => {
        return {
          ...ruleConfig,
          ...rule,
        };
      }, {});

      descriptor[name] = ruleConfig;

      return descriptor;
    }, {});
    return descriptor;
  };

  validate = async (values) => {
    const descriptor = this.getDescriptor();
    const schema = new Schema(descriptor);
    const result = await schema.validate(values);
    return result;
  };

  resetFields = () => {
    console.log('resetFields', this);
    this.setInitialValues({ ...this.initialValues });
  };

  registerField = (fieldEntry) => {
    this.fieldEntities.push(fieldEntry);
  };

  getFormInstance() {
    return {
      getFieldValue: this.getFieldValue,
      getFieldsValue: this.getFieldsValue,
      setFieldValue: this.setFieldValue,
      setFieldsValue: this.setFieldsValue,
      submit: this.submit,
      registerField: this.registerField,
      setInitialValues: this.setInitialValues,
      setCallbacks: this.setCallbacks,
      resetFields: this.resetFields,
    };
  }
}

function useForm(form) {
  // 通过自定义 Hook 初始化 FormInstance 实例
  // FormInstance 负责管理数据操作和存储

  const formInstanceRef = useRef(null);

  if (!formInstanceRef.current) {
    if (form) {
      // 外界如果有使用 useForm
      // 为了保证 form 实例的唯一性
      // 需要让外界把对应的 form 实例传递进来
      formInstanceRef.current = form;
    } else {
      const store = new FormStore();
      formInstanceRef.current = store.getFormInstance();
    }
  }

  return [formInstanceRef.current];
}
export { useForm };
