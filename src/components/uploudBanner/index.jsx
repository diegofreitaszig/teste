import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-solid-svg-icons";
import PropTypes from "prop-types";

UploudBanner.propTypes = {
  onChange: PropTypes.func,
  url: PropTypes.string,
};

export default function UploudBanner(props) {
  const { onChange, url } = props;

  return (
    <div className="card card-img-upload">
      <div className="card-body row">
        <div className="col-md-8">
          <div className="input-group">
            <div className="input-group-prepend">
              <span className="input-group-text">
                <FontAwesomeIcon icon={faImage} /> Banner
              </span>
            </div>
            <div className="custom-file">
              <input
                type="file"
                accept="image/png,image/jpeg"
                className="custom-file-input"
                name="banner"
                id="org-banner"
                aria-describedby="inputGroupFileAddon01"
                onChange={(e) => onChange(e)}
              />
              <label className="custom-file-label" htmlFor="org-banner">
                Procurar Banner...
              </label>
            </div>
          </div>
          <span className="upload-desc text-small">
            A dimensão recomendada é de <b>1800 x 350</b>
          </span>
        </div>
        <div className="col-md-4">
          {url && (
            <div
              className="banner-uploaded"
              style={{ backgroundImage: `url(${url})` }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
