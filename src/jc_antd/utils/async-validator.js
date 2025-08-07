class AsyncValidator {
  constructor(descriptor) {
    this.descriptor = descriptor;
  }

  validate(values) {
    return new Promise((resolve, reject) => {
      const errorFields = {};
      Object.keys(values).forEach((field) => {
        const errors = this.validateField(field, values[field]);
        if (errors.length) {
          errorFields[field] = errors;
        }
      });
      if (Object.keys(errorFields).length) {
        reject({ errorFields, values });
      } else {
        resolve({ values });
      }
    });
  }

  validateField(field, value) {
    const errorField = [];
    const ruleConfig = this.descriptor[field];
    if (ruleConfig) {
      Object.keys(ruleConfig).forEach((rule) => {
        let error;
        switch (rule) {
          case 'required':
            error = this.validateRequired(field, value, ruleConfig[rule]);
            break;
          case 'min':
            error = this.validateMin(field, value, ruleConfig[rule]);
            break;
          case 'max':
            error = this.validateMax(field, value, ruleConfig[rule]);
            break;
          default:
            break;
        }
        if (error) {
          errorField.push(error);
        }
      });
    }

    return errorField;
  }

  validateRequired(field, value, isRequired) {
    if (isRequired && !value) {
      return `${field}是必填的!`;
    }
  }

  validateMin(field, value, min) {
    if (value.length < min) {
      return `${field}最小长度为${min}!`;
    }
  }

  validateMax(field, value, max) {
    if (value.length > max) {
      return `${field}最大长度为${max}!`;
    }
  }
}

export default AsyncValidator;
