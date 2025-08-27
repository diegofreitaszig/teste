import React, { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-solid-svg-icons";
import styled from "styled-components";
import { COLORS } from "services/constants";
import { BiLoaderAlt } from "react-icons/bi";
import { useTranslation } from "react-i18next";

interface UploadImageProps {
  disabled?: boolean;
  uploadType: string;
  size: string;
  generatedUrl: (url: string, uploadType: string) => void;
  defaultValue?: string;
  label?: string;
  uploadError: () => void;
  onChange: (file: File, previewUrl: string) => void;
}

interface UploadResponse {
  url: string;
}

const UploadImage: React.FC<UploadImageProps> = ({
  uploadType,
  size,
  defaultValue,
  disabled = false,
  onChange,
  label,
}) => {
  const [url, setUrl] = useState<string>("");
  const [isLoading] = useState<boolean>(false);
  const { t } = useTranslation("components", {
    keyPrefix: "upload-image",
  });
  const [file] = useState<File | null>(null);

  const upload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setUrl(objectUrl);
    onChange(file, objectUrl);
  };

  useEffect(() => {
    if (defaultValue) {
      setUrl(defaultValue);
    }
  }, [defaultValue]);

  return (
    <div className="card card-img-upload">
      <div className="card-body row">
        <div className="col-md-8">
          <div className="input-group">
            <div className="input-group-prepend">
              <span className="input-group-text">
                <FontAwesomeIcon icon={faImage as any} /> {label}
              </span>
            </div>
            <div className="custom-file">
              <input
                type="file"
                accept="image/png,image/jpeg"
                className="custom-file-input"
                name={uploadType}
                disabled={disabled}
                id={`org-${uploadType}`}
                aria-describedby="inputGroupFileAddon01"
                onChange={upload}
              />
              <label
                className="custom-file-label"
                htmlFor={`org-${uploadType}`}
                data-content={t("search")}
              >
                {file ? file.name : t("placeholder")}
              </label>
            </div>
          </div>
          <span className="upload-desc text-small">
            {t("description")} <b>{size}</b>
          </span>
        </div>
        <div className="col-md-4">
          {url && (
            <div
              className={`${
                uploadType === "thumb" ? "img" : uploadType
              }-uploaded`}
              style={{ backgroundImage: `url(${url})` }}
            />
          )}
          {isLoading && (
            <LoadingContainer>
              <LoadingIcon color={COLORS.darkBlue} size={50} />
            </LoadingContainer>
          )}
        </div>
      </div>
    </div>
  );
};

const LoadingContainer = styled.div`
  min-width: 32px;
  display: flex;
  justify-content: center;
`;

interface LoadingIconProps {
  color: string;
  size: number;
}

const LoadingIcon = styled(BiLoaderAlt)<LoadingIconProps>`
  animation: rotate 1.5s linear infinite;
  @keyframes rotate {
    to {
      transform: rotate(360deg);
    }
  }
`;

export default UploadImage;
