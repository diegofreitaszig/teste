import React /*, { useEffect, useState } */from 'react'
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import {
// 	faAngleDoubleLeft,
// 	faAngleDoubleRight,
// 	faAngleLeft,
// 	faAngleRight,
// 	faAngleDown
// } from "@fortawesome/free-solid-svg-icons";

const TableCustom = (props) => {

	// const [atualizaPaginaAtual, setAtualizaPaginaAtual] = useState();
	// const [atualizaUltimaPagina, setAtualizaUltimaPagina] = useState();
	// const [atualizaQuantPesquisa, setAtualizaQuantPesquisa] = useState();
	// const [paginationpage, setPagination] = useState({
	// 	page: 1,
	// 	perPage: 25
	// })
	// const [ordBy, setOrdBy] = useState({
	// 	colun: 'data',
	// 	ord: 'asc'
	// })

	// function rotate(element, value) {

	// 	let rotated = document.getElementsByClassName("rotated")
	// 	let active = document.getElementsByClassName("arrow-active")
	// 	for (let index = 0; index < rotated.length; index++) {
	// 		rotated[index].classList.remove("rotated");
	// 	}
	// 	for (let index = 0; index < active.length; index++) {
	// 		active[index].classList.remove("arrow-active");
	// 	}
	// 	element.target.classList.add("arrow-active")

	// 	if (ordBy.ord === 'asc' && ordBy.colun === value) {
	// 		element.target.classList.add("rotated")
	// 		setOrdBy({ colun: value, ord: 'desc' })
	// 	} else {
	// 		element.target.classList.remove("rotated")
	// 		setOrdBy({ colun: value, ord: 'asc' })
	// 	}

	// }

	// const pagination = (typePage, numberPage, perPage) => {

	// 	switch (typePage) {
	// 		case "Initial":
	// 			setPagination({
	// 				page: numberPage,
	// 				perPage: perPage
	// 			})
	// 			break;
	// 		case "left":
	// 			numberPage--;
	// 			if (numberPage <= 0) {
	// 				setPagination({
	// 					page: 1,
	// 					perPage: perPage
	// 				})
	// 			} else {
	// 				setPagination({
	// 					page: numberPage,
	// 					perPage: perPage
	// 				})
	// 			}
	// 			break;
	// 		case "right":
	// 			if (numberPage >= atualizaUltimaPagina) {
	// 				setPagination({
	// 					page: numberPage,
	// 					perPage: perPage
	// 				})
	// 			} else {
	// 				numberPage++;
	// 				setPagination({
	// 					page: numberPage,
	// 					perPage: perPage
	// 				})
	// 			}
	// 			break;

	// 		case "lastPage":
	// 			setPagination({
	// 				page: numberPage,
	// 				perPage: perPage
	// 			})
	// 			break;
	// 		default:
	// 			setPagination({
	// 				page: 1,
	// 				perPage: 25
	// 			})
	// 			break;
	// 	}
	// }

	// useEffect(() => {
	// 	props.function(paginationpage, ordBy)
	// 	// eslint-disable-next-line react-hooks/exhaustive-deps
	// }, [paginationpage, ordBy])


	return (
		<>
			{/* <div className="container-fluid">
				<div className="table-responsive">
					<table id="table-totalsales" className="table table-sm mt-4 datatable-custom ">
						<thead className="thead-light">
							{props.collumns.map((item, i) => (
								<tr key={i}>
									<th scope="col" className="text-center arrow-active"
										onClick={(e) => rotate(e, "data")}>{item}
										<FontAwesomeIcon icon={faAngleDown} />
									</th>
									{props.actions ? <th>
										Detalhes
									</th> : ""}
								</tr>
							))}
						</thead>
						<tbody>
							{props.data.map((item, i) => (
								<tr key={i} className="card-sales shadow-sm mb-2">
									<td >
										{ }
									</td>
								</tr>
							))}

						</tbody>
					</table>
					<div className="row d-flex justify-content-between mb-3 datatable-footer" >
						<div className="col-md-6 d-flex align-items-center">
							<span className="mr-2 ">Resultados por Página:</span>
							<div>
								{/* onChange={(e) =>("initial", 1, porPagina = e.target.value)} */}
								{/* <select name="SelecaoPorPagina" >
									<option value="25">25</option>
									<option value="50">50</option>
									<option value="75">75</option>
									<option value="100">100</option>
								</select>
							</div>
						</div>
						<div className="col-md-6 d-flex justify-content-end align-items-center datatable-buttons" >
							{paginationpage.perPage * atualizaPaginaAtual >= atualizaQuantPesquisa ? (<span> Exibindo {atualizaQuantPesquisa} de {atualizaQuantPesquisa} </span>) : (<span> Exibindo {paginationpage.perPage * atualizaPaginaAtual} de {atualizaQuantPesquisa} </span>)}


							<button
								onClick={() => pagination("initial", 1, paginationpage.perPage)}>
								<FontAwesomeIcon icon={faAngleDoubleLeft} />
							</button>

							<button
								onClick={() => pagination("left", atualizaPaginaAtual, paginationpage.perPage)}>
								<FontAwesomeIcon icon={faAngleLeft} />
							</button>
							<span>Página {atualizaPaginaAtual} de {atualizaUltimaPagina}</span>


							<button
								onClick={() => pagination("right", atualizaPaginaAtual, paginationpage.perPage)}>
								<FontAwesomeIcon icon={faAngleRight} />
							</button>


							<button
								onClick={() => pagination("lastPage", atualizaUltimaPagina, paginationpage.perPage)}>
								<FontAwesomeIcon icon={faAngleDoubleRight} />
							</button>
						</div>
					</div>
				</div>
			</div> */} 
		</>
	)
}

export default TableCustom;