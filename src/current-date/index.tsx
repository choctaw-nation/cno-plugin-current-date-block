import { registerBlockType } from '@wordpress/blocks';
import { scheduled as icon } from '@wordpress/icons';

import metadata from './block.json';
import Edit from './Edit';
import './style.css';

registerBlockType( metadata.name, {
	icon,
	edit: Edit,
	save: () => null,
} );
