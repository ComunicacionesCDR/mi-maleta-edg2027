import { IS_DEMO } from '../config/firebase'
import { demoAdminApi, demoParticipantApi } from './demoBackend'
import { firebaseAdminApi, firebaseParticipantApi } from './firebaseBackend'

export const participantApi = IS_DEMO ? demoParticipantApi : firebaseParticipantApi
export const adminApi = IS_DEMO ? demoAdminApi : firebaseAdminApi
export { IS_DEMO }
export * from './types'
