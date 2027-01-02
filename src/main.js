import { InstanceBase } from '@companion-module/base'
import { getActions } from './actions.js'
import { getConfigFields } from './config.js'
import { Smx } from './smx.js'
import { UpgradeScripts } from './upgrades.js'

export { UpgradeScripts }

export default class SmxInstance extends InstanceBase {
	/** @type {Smx | undefined} */
	device

	async init(config, _isFirstInit, secrets) {
		this.setActionDefinitions(getActions(this))
		await this.configUpdated(config, secrets)
	}

	async configUpdated(config, secrets) {
		await this.destroy()
		this.device = new Smx(
			{ host: config.host, password: secrets?.password },
			{
				onStatus: (status, message) => this.updateStatus(status, message),
				onLog: (level, message) => this.log(level, message),
			},
		)
	}

	async destroy() {
		this.device?.destroy()
		this.device = undefined
	}

	getConfigFields() {
		return getConfigFields()
	}
}
