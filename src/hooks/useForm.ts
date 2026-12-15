import { useEffect, useMemo, useState, type ChangeEvent } from "react";

type FormValues = Record<string, string>;

type FormValidations<T extends FormValues> = Partial<
  Record<keyof T, [validate: (value: string) => boolean, errorMessage: string]>
>;

type FormValidation<T extends FormValues> = Partial<
  Record<`${Extract<keyof T, string>}Valid`, string | null>
>;

export const useForm = <T extends FormValues>(
  initialForm: T,
  formValidations: FormValidations<T> = {},
) => {
  const [formState, setFormState] = useState<T>(initialForm);
  const [formValidation, setFormValidation] = useState<FormValidation<T>>({});

  useEffect(() => {
    createValidators();
  }, [formState]);

  useEffect(() => {
    setFormState(initialForm);
  }, [initialForm]);

  const isFormValid = useMemo(() => {
    return Object.values(formValidation).every((value) => value === null);
  }, [formValidation]);

  const onInputChange = ({
    target,
  }: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = target;
    setFormState({
      ...formState,
      [name]: value,
    });
  };

  const onResetForm = () => {
    setFormState(initialForm);
  };

  const createValidators = () => {
    const formCheckedValues: Record<string, string | null> = {};

    for (const formField of Object.keys(formValidations)) {
      const validation = formValidations[formField];
      if (!validation) continue;

      const [fn, errorMessage] = validation;

      formCheckedValues[`${formField}Valid`] = fn(formState[formField])
        ? null
        : errorMessage;
    }

    setFormValidation(formCheckedValues as FormValidation<T>);
  };

  return {
    ...formState,
    formState,
    onInputChange,
    onResetForm,

    ...formValidation,
    isFormValid,
  };
};
