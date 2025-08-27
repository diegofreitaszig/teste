import React, { useState, useEffect } from "react";
import PageHeader from "components/page-header";
import Api from "../../../../services/api";
import Swal from "sweetalert2";

const EditSector = () => {
  const urlParams = new URLSearchParams(window.location.search);
  const sector_id = urlParams.get("id");
  const event_id = urlParams.get("event_id");

  const [products, setProducts] = useState([]);
  let [sectorProducts, setSectorProducts] = useState([]);
  const [error, setError] = useState(true);
  const [data, setData] = useState({
    data: "",
    itens: "",
  });
  const [model, setModel] = useState({
    name: "",
    type: "0",
    sector: sector_id,
  });

  useEffect(() => {

    function fetchData() {
      Api.get(`bar-sector/getProducts/${event_id}`).then((res) => {
        setProducts(res.data);
        Api.get(`bar-sector/getSectorProducts/${sector_id}`).then((res) => {
          setSectorProducts(res.data[0].products);
          setModel({
            ...model,
            name: res.data[0].values.name,
            type: res.data[0].values.type,
          });
        }).catch(() => {
          Swal.fire({
            title: 'Ops!',
            icon: 'error',
            text: 'Ocorreu um erro interno, por favor tente novamente',
            confirmButtonText: 'Ok'
          })
        });
      });
    }

    fetchData();

   // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [event_id, sector_id]);

  useEffect(() => {

    function verificarCheckBox() {
      let elem = document.getElementsByName("quant-product");
      for (var i = 0; i < sectorProducts.length; i++) {
        for (var j = 0; j < products.length; j++) {
          if (products[j].id === sectorProducts[i].id) {
            // CheckBox Marcado...
            elem[j].value = sectorProducts[i].amount;
            document.getElementById(products[j].id).checked = true;
          } else {
            // CheckBox Não Marcado...
          }
        }
      }
    }
    //forçando os states forçando os states
    verificarCheckBox();
  }, [sectorProducts, products]);

  useEffect(() => {
    if (data.itens && error) {
      Api.post("bar-sector/editSector", data)
        .then((res) => {
          Swal.fire({
            title: "Sucesso",
            icon: "success",
            text: "Setor editado com sucesso!",
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#95aac9",
            confirmButtonText: "Ok",
          }).then((result) => {
            window.location.pathname = "/bar/sector";
          });
        })
        .catch((err) => {
          Swal.fire({
            title: "Falha",
            icon: "error",
            text: err,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#95aac9",
            confirmButtonText: "Ok",
          });
        });
    }
  }, [data, error]);

  const fetchItens = () => {
    let chec = [];
    let quant = [];
    let itens = { chec: chec, quant: quant };
    let checkboxes = document.getElementsByName("check-item");
    let checks = [];
    let aux = 0;
    for (var i = 0, n = checkboxes.length; i < n; i++) {
      if (checkboxes[i].checked) {
        checks.push(checkboxes[i]);
      }
    }

    let quantproduct = document.getElementsByName("quant-product");

    for (i = 0, n = checkboxes.length; i < n; i++) {
      if (checkboxes[i].checked && quantproduct[i].value !== "") {
        itens.chec.push(checkboxes[i].value);
        itens.quant.push(quantproduct[i].value);
        aux++;
      }
    }

    if (aux >= checks.length) {
      setError(true);
    } else {
      Swal.fire({
        title: "Atenção!",
        icon: "warning",
        text: "A quantidade dos produtos selecionados são Obrigatórios",
      });
      setError(false);
    }
    return itens;
  };

  const checkAll = () => {
    let source = document.getElementsByName("check-all");
    let checkboxes = document.getElementsByName("check-item");
    for (var i = 0, n = checkboxes.length; i < n; i++) {
      checkboxes[i].checked = source[0].checked;
    }
    return true;
  };

  const sectorUpdateModel = (e) => {
    setModel({
      ...model,
      [e.target.name]: e.target.value,
    });
  };

  const editSectorModel = async (e) => {
    e.preventDefault();
    if (model.name === null || model.name === "") {
      Swal.fire({
        title: "Atenção!",
        icon: "warning",
        text: "O nome do setor é Obrigatório",
      });
    } else {
      let itens = fetchItens();
      setData({
        ...data,
        data: model,
        itens: itens,
      });
    }
  };

  return (
    <>
      <PageHeader
        title="Setores"
        text="Editar setor."
      >
      </PageHeader>

      <div id="sectors-setup" className="container-fluid mt-4">

        <div className="card">
          <div className="card-header">
            <span className="card-title">
              Campos obrigatórios
            </span>
          </div>

          <div className="card-body">
            <div className="row">
              <div className="col-md-4">
                <label htmlFor="type">Tipo</label>
                <select
                  className="form-control"
                  name="type"
                  value={model.type}
                  onChange={sectorUpdateModel}
                >
                  <option value="0">Master</option>
                  <option value="1">Consumo</option>
                  <option value="2">Recarga</option>
                </select>
              </div>
              <div className="col-md-8">
                <label htmlFor="name">Nome</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Nome do Setor"
                  name="name"
                  value={model.name}
                  onChange={sectorUpdateModel}
                />
              </div>
            </div>
          </div>
        </div>
        {model.type === "0" ||
          model.type === "1" ||
          model.type === 1 ||
          model.type === 0 ? (
          <div className="card mt-3">
            <div className="card-header">
              <span className="card-title">
                Produtos do Setor
              </span>
            </div>
            <div className="card-body">
              <div className="row">
                <div className="col-md-12 table-responsive">
                  {products.length >= 1 ? (
                    <table className="table table-sector">
                      <thead className="light">
                        <tr>
                          <th>
                            <div className="custom-input custom-checkbox">
                              {" "}
                              <input
                                type="checkbox"
                                className="custom-control-input"
                                id="check-all"
                                name="check-all"
                                onChange={checkAll}
                              />
                              <label
                                className="custom-control-label"
                                htmlFor="check-all"
                              ></label>
                            </div>
                          </th>
                          <th></th>
                          <th>Nome</th>
                          <th>Custo</th>
                          <th>Valor</th>
                          <th>Quantidade em estoque</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.length &&
                          products.map((item, i) => (
                            <tr key={i}>
                              <td>
                                <div className="custom-input custom-checkbox">
                                  <input
                                    type="checkbox"
                                    className="custom-control-input"
                                    id={item.id}
                                    name="check-item"
                                    value={`${item.id_product}:${item.id_menu}:${item.id}`}
                                  />
                                  <label
                                    className="custom-control-label"
                                    htmlFor={item.id}
                                  ></label>
                                </div>
                              </td>
                              <td>
                                <img
                                  className="img-product-dash"
                                  src={item.picture}
                                  alt="img"
                                ></img>
                              </td>
                              <td>{item.alias}</td>
                              <td>
                                {item.cost.toLocaleString("pt-BR", {
                                  style: "currency",
                                  currency: "BRL",
                                })}
                              </td>
                              <td>
                                {item.price.toLocaleString("pt-BR", {
                                  style: "currency",
                                  currency: "BRL",
                                })}
                              </td>
                              <td>
                                <input
                                  type="number"
                                  className="form-control inputs"
                                  placeholder="Estoque"
                                  name="quant-product"
                                  required
                                  id={item.id}
                                  value={item.amount}
                                />
                              </td>
                            </tr>
                          ))}
                      </tbody>
                    </table>
                  ) : (
                    <span className="text-center subtitle mt-4">
                      Nenhum cardápio cadastrado
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ) : null}
        <div className="box-button">
          <button onClick={editSectorModel} className="btn btn-primary col-md-3 c3">
            Salvar
          </button>
        </div>
      </div>
    </>
  );
};

export default EditSector;
