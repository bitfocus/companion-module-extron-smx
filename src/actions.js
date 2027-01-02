const number = (id, label) => ({ type: 'number', id, label, default: 1, min: 0, max: 999 })
const plane = number('plane', 'Plane')
const input = number('input', 'Input')
const output = number('output', 'Output')
const preset = number('preset', 'Preset')
const type = {
	type: 'dropdown',
	id: 'type',
	label: 'Type',
	default: '!',
	choices: [
		{ id: '!', label: 'Audio & Video' },
		{ id: '%', label: 'Video only' },
		{ id: '$', label: 'Audio only' },
	],
	disableAutoExpression: true,
}

export function getActions(instance) {
	return {
		route: {
			name: 'Route input to output',
			options: [plane, input, output, type],
			callback: ({ options }) => instance.device?.route(options.plane, options.input, options.output, options.type),
		},
		inputToAll: {
			name: 'Route input to all outputs',
			options: [plane, input, type],
			callback: ({ options }) => instance.device?.routeToAll(options.plane, options.input, options.type),
		},
		recallPlaneP: {
			name: 'Recall plane preset',
			options: [plane, preset],
			callback: ({ options }) => instance.device?.recallPlanePreset(options.plane, options.preset),
		},
		recallGlobalP: {
			name: 'Recall global preset',
			options: [preset],
			callback: ({ options }) => instance.device?.recallGlobalPreset(options.preset),
		},
		savePlaneP: {
			name: 'Save plane preset',
			options: [plane, preset],
			callback: ({ options }) => instance.device?.savePlanePreset(options.plane, options.preset),
		},
		saveGlobalP: {
			name: 'Save global preset',
			options: [preset],
			callback: ({ options }) => instance.device?.saveGlobalPreset(options.preset),
		},
	}
}
