import React from 'react';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';

export default function EditorConvertToHTML(props) {
	const [value, setValue] = React.useState();

	function onEditorStateChange(editorState) {
		setValue(editorState);
	}

	const editorStyle = {
		height: '10rem',
		padding: '1rem',
		borderRadius: '5px',
		border: '1px #F1F1F1 solid'
	};

	return (
		<div style={{ padding: '10px' }}>
			<Editor
				editorState={value}
				editorStyle={editorStyle}
				onEditorStateChange={onEditorStateChange}
			/>

		</div>
	);
}