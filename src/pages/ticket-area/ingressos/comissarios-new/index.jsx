import ModalComissarioNew from "./modalComissarioNew";
import {
  faClone,
  faPencilAlt,
  faSpinner,
  faTrash,
  faUpload,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import HeadIngresso from "components/headeringresso";
import React, { useEffect, useState } from "react";
import DataTable, { createTheme } from "react-data-table-component";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import XLSX from "xlsx";

import EmptyData from "components/empty-data";
import api from "services/api";
import New_api from "services/NewApi";

const ComissarioNew = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const event_id = urlParams.get("event_id");

  const [data, setData] = useState([]);
  const [event, setEvent] = useState();
  const [carrregandoPlanilha, setCarregandoPlanilha] = useState(false);
  const [modalStatus, setModalStatus] = useState("modal-hidden");
  const [comissario_id, setComissario] = useState(null);
  const [reload, setReload] = useState(false);
  const [swalLoading] =
    useState(`Atenção! A planilha deve possuir os exatos campos para realizarmos a importação! <br/>
  <a class='btn-link' download href='/comissarios.xlsx'>CLIQUE AQUI</a> para baixar a planilha de exemplo`);

  createTheme("ticket", {
    text: {
      primary: "#4F6C7C",
      secondary: "#CBC1BF",
      font: "roboto",
    },
    headertext: {
      primary: "#2F81DA",
    },
    divider: {
      default: "#e9f2f2",
    },
    highlightOnHover: {
      default: "#EEEEEE",
      text: "rgba(0, 0, 0, 0.87)",
      divider: {
        default: "#3F25A8",
      },
    },
    button: {
      default: "#3F25A8",
      hover: "#fff",
      disabled: "rgba(0, 0, 0, 0.12)",
    },
  });

  useEffect(() => {
    New_api.get(`/events/${event_id}`, {
      params: { fields: ["id", "slug", "link_other", "link_funz"] },
    })
      .then(({ data }) => setEvent(data))
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      });

    api
      .get(`event/stewards/${event_id}`)
      .then((res) => {
        setData(res.data.stewards);
      })
      .catch(() => {
        Swal.fire({
          title: "Ops!",
          icon: "error",
          text: "Ocorreu um erro interno, por favor tente novamente",
          confirmButtonText: "Ok",
        });
      });
  }, [event_id, reload]);

  function openModal(item) {
    if (item) {
      setComissario(item);
    }
    setModalStatus("modal-show");
  }

  function closeModal() {
    setComissario(null);
    setModalStatus("modal-hidden");
    setTimeout(() => {
      reload ? setReload(false) : setReload(true);
    }, 600);
  }

  const columns = [
    {
      name: "Nome",
      cell: (row) => (
        <span>
          {row.first_name} {row.last_name}
        </span>
      ),
    },
    {
      name: "E-mail",
      selector: "email",
    },
    {
      name: "Desconto",
      selector: "discount",
    },
    {
      name: "Visualização",
      selector: "visualitions",
    },
    {
      right: true,
      cell: (row) => (
        <>
          <button
            className="btn-table"
            data-tip="Editar"
            onClick={(e) => {
              openModal(row);
            }}
          >
            <FontAwesomeIcon icon={faPencilAlt} />
          </button>
          <button
            className="btn-table"
            onClick={(e) => {
              copyLinkToClipboard(
                event
                  ? event.link_other
                    ? `${event.link_other}?code=${row.code}`
                    : event.link_funz
                    ? `${event.link_funz}${event.slug}?code=${row.code}`
                    : ""
                  : "",
                row
              );
            }}
          >
            {" "}
            <FontAwesomeIcon icon={faClone} />
          </button>

          <small className="form-text text-success" hidden={!row.showCopyMsg}>
            Link copiado!
          </small>
          <small
            className="form-text text-success"
            hidden={!row.showCopyErrorMsg}
          >
            Não foi possivel copiar o link. Favor copiar manualmente&nbspc;
            {event
              ? event.link_other
                ? `${event.link_other}?code=${row.code}`
                : event.link_funz
                ? `${event.link_funz}${event.slug}?code=${row.code}`
                : ""
              : ""}
          </small>
          <button
            className="btn-table"
            data-tip="Apagar"
            onClick={(e) => {
              apagaComissario(row);
            }}
          >
            <FontAwesomeIcon icon={faTrash} />
          </button>
        </>
      ),
    },
  ];

  function copyLinkToClipboard(text, steward) {
    var textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed"; //avoid scrolling to bottom
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();

    try {
      document.execCommand("copy");
      toast.success("Link copiado com sucesso!");
      setTimeout(() => {
        delete steward["showCopyMsg"];
      }, 1500);
    } catch (err) {
      toast.error("Erro ao copiar o link!");
      setTimeout(() => {
        delete steward["showCopyErrorMsg"];
      }, 1500);
    }

    document.body.removeChild(textArea);
  }

  async function importarcomissarios() {
    let fileimport = document.getElementById("carregacomissarios");
    fileimport.click();
  }

  function uploadStewards(e) {
    Swal.update({
      icon: "",
      title: "Carregando...",
      html: '<i class="fas fa-circle-notch fa-spin fa-7x" style="color: #600EA3"></i>',
      showCloseButton: false,
      showCancelButton: false,
      showConfirmButton: false,
    });
    setCarregandoPlanilha(true);
    // let event = event_id ? event_id : this.props.event_id;
    let dados = null;
    /* Boilerplate to set up FileReader */
    const reader = new FileReader();
    const rABS = !!reader.readAsBinaryString;
    const files = e.target.files;
    let file = files[0];
    if (file) {
      reader.onload = (e) => {
        /* Parse data */
        const bstr = e.target.result;
        const wb = XLSX.read(bstr, {
          type: rABS ? "binary" : "array",
          bookVBA: true,
        });
        /* Get first worksheet */
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        /* Convert array of arrays */
        const data = XLSX.utils.sheet_to_json(ws);

        dados = { retorno: data, event_id: event.id };

        api
          .post("upload/stewards", dados)
          .then((res) => {
            Swal.fire({
              title: "Sucesso",
              icon: "success",
              text: "Comissário(s) criado(s) com sucesso! ",
              confirmButtonColor: "#3085d6",
              cancelButtonColor: "#95aac9",
              confirmButtonText: "Ok",
            }).then((result) => {
              setCarregandoPlanilha(false);
              reload ? setReload(false) : setReload(true);
            });
          })
          .catch((err) => {
            setCarregandoPlanilha(false);
            Swal.fire({
              title: "Falha",
              icon: "error",
              text: "Atenção! Observe a planilha, possivelmente fora do padrão.",
              confirmButtonColor: "#3085d6",
              cancelButtonColor: "#95aac9",
              confirmButtonText: "Ok",
            });
          });
      };

      if (rABS) {
        reader.readAsBinaryString(file);
      } else {
        reader.readAsArrayBuffer(file);
      }
    }
  }

  function apagaComissario(comissario) {
    Swal.fire({
      icon: "warning",
      title:
        "Você tem certeza que deseja apagar promoter /divulgador? Tudo vinculado a ele será apagado.",
      showDenyButton: true,
      showCancelButton: true,
      confirmButtonText: `Apagar`,
      cancelButtonText: `Cancelar`,
    }).then((result) => {
      /* Read more about isConfirmed, isDenied below */
      if (result.isConfirmed) {
        api
          .get(`delete/steward/${comissario.id}`)
          .then((res) => {
            Swal.fire("Comissário apagado!", "", "success");
            this.carregaComissarios();
          })
          .catch((err) => {
            Swal.fire(
              "Comissário não pode ser apagado.Existem dados vinculados a ele.",
              "",
              "info"
            );
          });
      } else if (result.isDenied) {
        // Swal.fire('Changes are not saved', '', 'info')
      }
    });
  }

  return (
    <>
      <div className="page-title container-fluid shadow-sm">
        <div className="col-12 page-header-infos">
          <div className="row">
            <div className="col-md-5">
              <h2>Promoters / Divulgadores</h2>
              <p>Detalhamento de dados e vendas de comissários.</p>
            </div>
            <div className="box-btn col-6 col-md-4">
              <button
                onClick={(e) => {
                  Swal.fire({
                    title:
                      "<strong>Importação de Promoters / Divulgadores</strong>",
                    icon: "info",
                    html: swalLoading,
                    showCloseButton: true,
                    showCancelButton: true,
                    cancelButtonText: "cancelar",
                    confirmButtonText: "enviar planilha",
                    closeClick: false,
                    preConfirm: (data) => {
                      return new Promise(async function (resolve, reject) {
                        await importarcomissarios();
                      });
                    },
                  });
                }}
                disabled={carrregandoPlanilha}
                className={"btn btn-primary c3"}
              >
                {carrregandoPlanilha ? (
                  <FontAwesomeIcon className="infiteSpining" icon={faSpinner} />
                ) : (
                  <>
                    <FontAwesomeIcon icon={faUpload} /> Importar comissários
                  </>
                )}
              </button>
              <input
                id="carregacomissarios"
                type="file"
                style={{ display: "none" }}
                onChange={(e) => uploadStewards(e)}
              />
            </div>
            <div className="col-6 col-md-3">
              <button
                className={"btn btn-primary c3"}
                onClick={() => {
                  openModal();
                }}
              >
                criar comissário
              </button>
            </div>
          </div>
        </div>
      </div>
      <HeadIngresso teste={3} evento={event_id} />
      <div className="container-fluid mt-4">
        <DataTable
          className="tabela card"
          columns={columns}
          data={data}
          defaultSortField="title"
          selectableRows={false}
          selectableRowsNoSelectAll={false}
          selectableRowsHighlight={false}
          expandableRows={false}
          expandOnRowClicked={false}
          pagination={true}
          highlightOnHover={false}
          striped={false}
          pointerOnHover={false}
          dense={false}
          noTableHead={false}
          persistTableHead={false}
          progressPending={false}
          noHeader={true}
          subHeader={false}
          theme="ticket"
          noDataComponent={<EmptyData title="Nenhum resultado disponível." />}
          subHeaderAlign={"right"}
          fixedHeader={false}
          fixedHeaderScrollHeight="300px"
        />
      </div>
      <ModalComissarioNew
        status={modalStatus}
        event_id={event_id}
        comissario={comissario_id}
        callback={closeModal}
      />
    </>
  );
};

export default ComissarioNew;
