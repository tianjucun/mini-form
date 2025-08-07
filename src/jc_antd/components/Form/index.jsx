import React from 'react';
import FormItem from '../FormItem';
import { useForm } from '../../hooks';
import { FormContext } from '../../context';

function Form(props) {
  const { initialValues, onFinish, children } = props;
  const [formInstance] = useForm({
    initialValues,
    onSubmit: onFinish,
  });

  const onSubmit = e => {
    e.preventDefault();
    e.stopPropagation();
    // 涉及到数据处理的不归 Form 组件管理
    formInstance.submit();
  }

  return (
    <form
      onSubmit={onSubmit}
    >
      <FormContext.Provider value={formInstance}>
        { children }
      </FormContext.Provider>
    </form>
  );
}

Form.Item = FormItem;

export { Form };

