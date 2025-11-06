export enum RequestType {
  REQUEST = 'request',
  RESPONSE = 'response',
  ERROR = 'error',
  INFO = 'info',
}

export interface EventLog {
  timestamp: string
  event: string
  type?: RequestType
  details?: any
}


export interface ApiKeyStatus {
  isConfigured: boolean
  apiUrl: string
}

export interface AgeVerificationFlowProps {
  onIframeUrlUpdate?: (url: string) => void
  apiKeyStatus: ApiKeyStatus
}

export interface AgeVerificationResult {
  success: boolean
  url?: string
  id?: string
  responseData?: any
  error?: any
  requestData?: {
    method: string
    url: string
    body: any
  }
}

export enum FormEntryKey {
  AGE_CRITERIA = 'ageCriteria',
  AGE_TYPE = 'ageType',
  JURISDICTION = 'jurisdiction',
  LOCALE = 'locale',
  FAE_MIN_AGE = 'faeMinAge',
}

export type RequestBodyCriteria = {
  age?: number
  ageCategory?: string
}

export type RequestBody = {
  jurisdiction?: string
  locale?: string
  criteria?: RequestBodyCriteria
  options?: {
    facialAgeEstimation?: {
      minAge?: number
    }
  }
}

export type AddEventMethod = (event: string, type: RequestType, details?: any) => void

export enum AgeType {
  AGE = 'Age',
  CATEGORY = 'Category',
}

export enum AgeCategory {
  ADULT = 'ADULT',
  DIGITAL_YOUTH_OR_ADULT = 'DIGITAL_YOUTH_OR_ADULT',
}
