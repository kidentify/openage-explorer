'use server'

import { AgeVerificationResult, FormEntryKey, RequestBody, AgeType } from './types'
import { API_CONFIG } from '../utils/constants'

function getRequestBody(formData: FormData): RequestBody {
  const jurisdiction = formData.get(FormEntryKey.JURISDICTION) as string
  const locale = formData.get(FormEntryKey.LOCALE) as string
  const ageType = formData.get(FormEntryKey.AGE_TYPE) as AgeType
  const ageCriteria = formData.get(FormEntryKey.AGE_CRITERIA) as string
  const faeMinAge = formData.get(FormEntryKey.FAE_MIN_AGE) as string

  const criteria = ageType ? (ageType === AgeType.AGE ? { age: parseInt(ageCriteria) } : { ageCategory: ageCriteria }) : null

  let body: RequestBody = {}

  if (jurisdiction) {
    body.jurisdiction = jurisdiction
  }

  if (locale) {
    body.locale = locale
  }

  if (criteria) {
    body.criteria = criteria
  }

  if (faeMinAge) {
    const minAge = parseInt(faeMinAge)
    if (!isNaN(minAge)) {
      body.options = {
        facialAgeEstimation: {
          minAge: minAge
        }
      }
    }
  }

  return body
}

export async function performAgeVerification(formData: FormData): Promise<AgeVerificationResult> {
  try {
    const apiHostname = process.env.NEXT_PUBLIC_OPENAGE_API_HOSTNAME || 'prod.ageapi.org'
    const apiKey = process.env.OPENAGE_API_KEY

    if (!apiKey || apiKey === 'your_api_key_here') {
      throw new Error('API key not configured. Please set OPENAGE_API_KEY in your .env.local file.')
    }

    const body = getRequestBody(formData)
    console.log('Request body:', JSON.stringify(body, null, 2))
    
    const baseUrl = `https://${apiHostname}`
    const url = `${baseUrl}${API_CONFIG.endpoints.ageVerification}`
    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    }

    const response = await fetch(url, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      let errorMessage = `API responded with status: ${response.status}`
      try {
        const errorBody = await response.text()
        errorMessage += ` - Response body: ${errorBody}`
      } catch (e) {
        errorMessage += ` - Could not read response body`
      }
      throw new Error(errorMessage)
    }

    const responseData = await response.json()

    return {
      success: true,
      url: responseData.url,
      id: responseData.id,
      responseData,
      requestData: {
        method: 'POST',
        url,
        body,
      },
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof Error ? error.message : 'An error occurred',
    }
  }
}

