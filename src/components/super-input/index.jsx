import React, { useState } from 'react';

const SuperInput = (props) => {

	const [touched, setTouched] = useState(false);

	function callback(value) {
		props.callback(value);
	}

	function focusOn() {
		if (!touched) {
			setTouched(true);
		}
	}

	return (
		<>
			<label htmlFor={props.name} className="form-label">{props.label}</label>
			<input
				placeholder={props.placeholder}
				id={props.id}
				onBlur={focusOn}
				className={`form-control ${(props.required && touched && props.value?.length === 0) || (props.validator && props.value?.length === 0) ? 'is-invalid' : ''} `}
				value={props.value}
				onChange={e => callback(e.target.value)}
				name={props.name}
				type={props.type}
			/>
			{(props.required && touched && props.value?.length === 0) || (props.validator && props.value?.length === 0) ? <span className="text-danger form-label">* campo obrigatório</span> : ''}
		</>
	)
}

export default SuperInput;