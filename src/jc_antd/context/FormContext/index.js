import React from 'react';

// 通过 FormContext 将 Form.Item 和 Form 组件解耦
// 1. Form 组件通过 FormContext.Provider 提供 formInstance
// 2. Form.Item 组件通过 FormContext.Consumer 消费 formInstance

// 而 formInstance 又是通过 FormStore 进行单独管理的

const FormContext = React.createContext({
  formInstance: null,
});

export { FormContext };
