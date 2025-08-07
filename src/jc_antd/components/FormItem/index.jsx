import React, { useContext, useEffect, useState } from 'react';
import { FormContext } from '../../context';

function FormItem(props) {
  const { name, children } = props;
  const { onChange, ...restChildrenProps} = children.props;
  const formInstance = useContext(FormContext);
  // const [value, setValue] = useState(formInstance.getFieldValue(name));
  const [,forceUpdate] = useState(0);

  const reRender = () => {
    forceUpdate(count => ++count);
  }

  useEffect(() => {
    formInstance.registerField({
      onStoreChange: (prevStore, nameList) => {
        if (nameList.includes(name)) {
          reRender();
        }
      }
    });
  }, []);

  const setFieldValue = (value) => {
    setValue(value);
    formInstance.setFieldValue(name, value);
  }

  const cloneChildren = React.cloneElement(children, {
    ...restChildrenProps,
    name,
    value: formInstance.getFieldValue(name),
    onChange: e => {
      formInstance.setFieldsValue({
        [name]: e.target.value,
      });
      onChange?.(e);
    }
  });

  return (
    <div>
      { cloneChildren }
    </div>
  )
}
export default FormItem;
