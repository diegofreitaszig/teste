import React from 'react';
import styled from 'styled-components';
import { components } from 'react-select';
import { SPACINGS } from 'services/constants.js';

export function CustomOption(selectOptions) {
	const { label, isSelected } = selectOptions;
	return (
		<div>
			<components.Option {...selectOptions}>
				<input type="checkbox" checked={isSelected} onChange={() => null} />
				<OptionText>{label}</OptionText>
			</components.Option>
		</div>
	);
}
// /////////////////////////////////// TEXTs /////////////////////////

const OptionText = styled.span`
	text-align: center;
	padding-left: ${SPACINGS.space2};
`;
