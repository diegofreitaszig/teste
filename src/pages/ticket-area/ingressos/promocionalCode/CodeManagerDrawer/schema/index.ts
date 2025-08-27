import { schemaDefaultValues } from "./defaultValues";
import getBasicFormSchema from "./basicFormSchema";
import advancedSettingsSchema from "./advancedSettingsSchema";

const getSchema = (hasSessions: boolean) =>
  getBasicFormSchema(hasSessions).concat(advancedSettingsSchema);

export { getSchema, schemaDefaultValues };
