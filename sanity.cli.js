import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'l89oo1tq',
    dataset: 'production'
  },
  deployment: {
    appId: 'ekifsolbp9gyc5ue8j0rlfzq',
    /**
     * Enable auto-updates for studios.
     * Learn more at https://www.sanity.io/docs/cli#auto-updates
     */
    autoUpdates: true,
  }
})
