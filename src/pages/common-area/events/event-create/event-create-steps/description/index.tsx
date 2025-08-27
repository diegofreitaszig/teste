import { GroupHeader } from "components/GroupHeader";
import JoditEditor from "jodit-react";
import React, { useState } from "react";
import EventCreateHeader from "../../event-create-header";
import "./styles.css";
import { useCreateEvent } from "../../event-create-context";
import { Controller } from "react-hook-form";

const config = {
  statusbar: false,
  placeholder: "Digite aqui a descrição do evento...",
  buttons: [
    "source",
    "|",
    "bold",
    "strikethrough",
    "underline",
    "italic",
    "|",
    "ul",
    "ol",
    "|",
    "outdent",
    "indent",
    "|",
    "font",
    "fontsize",
    "brush",
    "paragraph",
    "|",
    "image",
    "video",
    "table",
    "link",
    "|",
    "align",
    "undo",
    "redo",
  ],
};
export const Description = () => {
  const [value] = useState<string>();
  const { useForm } = useCreateEvent();
  const { control } = useForm;
  return (
    <React.Fragment>
      <EventCreateHeader />
      <div className="mr-3">
        <div className="card">
          <div className="card-body">
            <GroupHeader
              title="Descrição do evento"
              tclass="t t-bold"
              description="Crie uma descrição para seu evento com informações úteis para seu participante"
              dclass="card-description-black mt-2"
            />
            <hr className="hr my-4" />
            <div className="row col-12 text-sm">
              <p className="description-alert-text">
                Esse campo afeta o posicionamento do evento nos buscadores
              </p>
            </div>
            <div className="form-row mt-2">
              <div className="d-flex flex-column form-group col">
                <Controller
                  control={control}
                  name="basic_info.description"
                  render={({ field }) => (
                    <JoditEditor config={config} value={value} {...field} />
                  )}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </React.Fragment>
  );
};
