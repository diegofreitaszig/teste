import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faImage } from "@fortawesome/free-solid-svg-icons";
import PropTypes from "prop-types";

UploudThumb.propTypes = {
  onChange: PropTypes.func,
  url: PropTypes.string,
};

export default function UploudThumb(props) {
  const { onChange, url } = props;

  return (
    <div className="card card-img-upload">
      <div className="card-body row">
        <div className="col-md-8">
          <div className="input-group">
            <div className="input-group-prepend">
              <span className="input-group-text">
                <FontAwesomeIcon icon={faImage} /> Miniatura
              </span>
            </div>
            <div className="custom-file">
              <input
                type="file"
                accept="image/png,image/jpeg"
                className="custom-file-input"
                id="org-thumb"
                name="thumb"
                aria-describedby="inputGroupFileAddon01"
                onChange={(e) => onChange(e)}
              ></input>
              <label className="custom-file-label" htmlFor="org-thumb">
                Procurar thumb...
              </label>
            </div>
          </div>
          <span className="upload-desc text-small">
            A dimensão recomendada é de <b>300 x 230</b>
          </span>
        </div>
        <div className="col-md-4">
          {url && (
            <div
              className="img-uploaded"
              style={{ backgroundImage: `url(${url})` }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
