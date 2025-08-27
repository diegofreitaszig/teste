import * as Yup from "yup";

export const sessionFormSchema = Yup.array().of(Yup.number());
