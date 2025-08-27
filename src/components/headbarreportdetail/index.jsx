import React from "react";

export function changeState(value) {
  var x = document.getElementById('setor');
  var y = document.getElementById('caixa');
  var z = document.getElementById('equipamento');

  if (value === 3) {
    if (x.classList.contains('ativo')) {
      x.classList.remove('ativo');
      z.classList.add('ativo');
    } 
    if (y.classList.contains('ativo')){
      y.classList.remove('ativo');
      z.classList.add('ativo');
    }
  }

  if (value === 2) {
    if (x.classList.contains('ativo')) {
      x.classList.remove('ativo');
      y.classList.add('ativo');
    } 
    if (z.classList.contains('ativo')){
      z.classList.remove('ativo');
      y.classList.add('ativo');
    }
  }

  if (value === 1) {
    if (y.classList.contains('ativo')) {
      y.classList.remove('ativo');
      x.classList.add('ativo');
    }
    if (z.classList.contains('ativo')){
      z.classList.remove('ativo');
      x.classList.add('ativo');
    } 
  }
  return value;
}

const HeadFinProd = ({teste}) => {

  return (
    <div id="navigationheader" className="container-fluid shadow-sm">
      <div className="menu">
        <ul className="nav justify-content">
          <li className="nav-item">
            <span
              className="nav-link ativo"
              data-toggle="pill"
              style={{ cursor: "pointer" }}
              id="setor"
              onClick={e => teste(changeState(1))}

            >
              Setores
            </span>
          </li>
          <li className="nav-item" >
            <span
              className="nav-link"
              id="caixa"
              role="tab"
              onClick={e => teste(changeState(2))}
              style={{ cursor: "pointer" }}
            >
              Caixas
            </span>
          </li>
          <li className="nav-item">
            <span
              className="nav-link"
              id="equipamento"
              role="tab"
              onClick={e => teste(changeState(3))}
              style={{ cursor: "pointer" }}
            >
              Equipamento
            </span>
          </li>
        </ul>
      </div>
    </div>
  );
}
export default  HeadFinProd;