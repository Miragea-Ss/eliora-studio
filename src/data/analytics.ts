export const beacon = import.meta.env.CF_WEB_ANALYTICS_TOKEN?.trim()
if (beacon && !/^[a-f0-9]{32}$/i.test(beacon)) throw Error('Invalid Web Analytics site token')
