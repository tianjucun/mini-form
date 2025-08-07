import React, { useContext, useEffect, useState } from 'react';
import { FormContext } from '../../context';

function FormItem (props) {
  const { name, children } = props;
  const { onChange, ...restChildrenProps } = children.props;
  const formInstance = useContext(FormContext);
  const [, forceUpdate] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  const reRender = () => {
    forceUpdate(count => ++count);
  }

  const setError = (errorMsg) => {
    setErrorMsg(errorMsg ? errorMsg[0] : '');
  }

  useEffect(() => {
    formInstance.registerField({
      name,
      props,
      setError,
      onStoreChange: (prevStore, nameList) => {
        if (nameList.includes(name)) {
          reRender();
        }
      }
    });
  }, [props, reRender, formInstance, name]);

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
      {cloneChildren}
      {errorMsg && <div style={{ color: 'red' }}>{errorMsg}</div>}
    </div>
  )
}
export default FormItem;
