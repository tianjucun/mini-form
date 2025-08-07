class AsyncValidator {
  constructor(descriptor) {
    this.descriptor = descriptor;
  }

  async validate(values) {
    return new Promise(async (resolve, reject) => {
      const errorFields = {};
      await Promise.all(
        Object.keys(values).map(async (field) => {
          const errors = await this.validateField(field, values[field]);
          if (errors.length) {
            errorFields[field] = errors;
          }
        })
      );
      if (Object.keys(errorFields).length) {
        reject({ errorFields, values });
      } else {
        resolve({ values });
      }
    });
  }

  async validateField(field, value) {
    let errorField = [];
    const rules = this.descriptor[field];
    if (rules) {
      errorField = await Promise.all(
        rules.map(async (rule) => {
          if (rule.required) {
            return this.validateRequired(field, value, rule);
          } else if (rule.min) {
            return this.validateMin(field, value, rule);
          } else if (rule.max) {
            return this.validateMax(field, value, rule);
          } else if (rule.validator) {
            return this.validateAsync(field, value, rule);
          }
        })
      );
      errorField = errorField.filter(Boolean);
    }

    return errorField;
  }

  getErrorMsg(rule, defaultMsg) {
    return rule.message || defaultMsg;
  }

  validateRequired(field, value, rule) {
    if (rule.required && !value) {
      return this.getErrorMsg(rule, `${field}是必填的!`);
    }
  }

  validateMin(field, value, rule) {
    if (value.length < rule.min) {
      return this.getErrorMsg(rule, `${field}最小长度为${rule.min}!`);
    }
  }

  validateMax(field, value, rule) {
    if (value.length > rule.max) {
      return this.getErrorMsg(rule, `${field}最大长度为${rule.max}!`);
    }
  }

  async validateAsync(field, value, { validator }) {
    try {
      await validator(field, value);
    } catch (error) {
      return error;
    }
  }
}

export default AsyncValidator;
