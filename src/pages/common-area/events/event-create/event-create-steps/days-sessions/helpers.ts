import axios from "axios";
import { EventBuilder } from "pages/common-area/events/event-create/entities";
import { FormStore } from "pages/common-area/events/event-create/store";
import { FormFields } from "pages/common-area/events/event-create/types";
import { toast } from "react-toastify";
import api from "services/api";




export async function uploadImage(image: {
  file: string | ArrayBuffer;
  previewUrl: string;
}) {
  try {
    const formData = new FormData();
    const blob = new Blob([image.file]);
    formData.append("image", blob);
    const response = await api.post<{ url: string }>(
      "uploads?local=eventos",
      formData,
      {
        headers: {
          "content-type": "multipart/form-data",
        },
      }
    );
    return response.data?.url;
  } catch (error) {
    console.log("error uploadImage:", error);
    if (axios.isAxiosError(error)) {
      if(error?.response?.status === 413){
        toast.error('Arquivo muito grande')
        throw error;
      }
    } 
    toast.error('Erro ao tentar salvar a imagem')    
    throw error;
  }
}

export const createBuilder = async (
  values: FormFields,
  controlledForm: FormStore
) => {
  const { verticalBanner: verticalBannerValue } = controlledForm;
  let verticalBanner = undefined;
  const hasBanner =
    verticalBannerValue?.file && verticalBannerValue?.previewUrl;
  if (hasBanner) {
    verticalBanner = await uploadImage(verticalBannerValue);
  }

  return new EventBuilder({
    fieldValues: values,
    controlledFormValues: controlledForm,
    images: {
      verticalBanner,
    },
  });
};


export function timeToNumeric(date: Date) {
  if (!date) return 0;
  const hours = date.getHours();
  const minutes = date.getMinutes();
  return hours + (minutes / 100);
}

