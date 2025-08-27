export const getOrgWhiteList = (): number[] => {
    const orgList = import.meta.env.VITE_SESSIONS_FEATURE_ORG_WHITELIST
    if (typeof orgList !== 'string' || orgList.trim() === '') {
      return []
    }
    return orgList
      .split(',')
      .map((id) => Number(id.trim()))
      .filter((id) => !isNaN(id))
  }