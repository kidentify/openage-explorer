'use client'

import { useState, useRef, useCallback } from 'react'
import AgeVerificationFlow from '../age-verification/AgeVerificationFlow'
import IframeDisplay from './IframeDisplay'
import { AddEventMethod } from '../age-verification/types'

interface ApiKeyStatus {
  isConfigured: boolean
}

interface OAWrapperProps {
  apiKeyStatus: ApiKeyStatus
}

export default function OAWrapper({ apiKeyStatus }: OAWrapperProps) {
  const [iframeUrl, setIframeUrl] = useState('')
  // Store the addEvent function using useRef to avoid re-renders
  const addEventFnRef = useRef<AddEventMethod | undefined>(undefined)

  // Create a stable event handler function with useCallback
  const addEvent = useCallback((event: string, type?: any, details?: unknown) => {
    if (addEventFnRef.current) {
      addEventFnRef.current(event, type || 'info', details)
    }
  }, [])

  // Callback to receive addEvent function from AgeVerificationFlow
  const handleAddEvent = useCallback((fn: AddEventMethod) => {
    addEventFnRef.current = fn
  }, [])

  const handleIframeUrlUpdate = (url: string) => {
    setIframeUrl(url)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Left Column - All Configuration and Form Elements */}
      <div>
        <AgeVerificationFlow
          onIframeUrlUpdate={handleIframeUrlUpdate}
          apiKeyStatus={apiKeyStatus}
          onAddEvent={handleAddEvent}
        />
      </div>

      {/* Right Column - Iframe Only */}
      <div className="flex flex-col gap-4">
        <IframeDisplay iframeUrl={iframeUrl} />
      </div>
    </div>
  )
}
