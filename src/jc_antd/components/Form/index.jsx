import React, { useEffect } from 'react';
import FormItem from '../FormItem';
import { useForm } from '../../hooks';
import { FormContext } from '../../context';

function Form (props) {
  const { initialValues, onFinish, onFinishFailed, children, form } = props;

  const [formInstance] = useForm(form);

  useEffect(() => {
    formInstance.setInitialValues(initialValues);
    formInstance.setCallbacks({
      onFinish,
      onFinishFailed,
    });
  }, [initialValues, onFinish, onFinishFailed]);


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
        {children}
      </FormContext.Provider>
    </form>
  );
}

Form.Item = FormItem;

export { Form };

