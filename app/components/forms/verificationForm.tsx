import { AgeType, FormEntryKey } from "@/app/age-verification/types"
import { useState } from "react"
import Jurisdiction from "./jurisdictionForm"
import AgeForm from "./ageForm"

export type FormEntry = {
  required?: boolean,
  title?: string,
}

export type VerificationFormProps = {
  ageCriteria?: FormEntry,
  dob?: FormEntry,
  age?: FormEntry,
  email?: FormEntry,
  id?: FormEntry,
  kuid?: FormEntry,
  locale?: FormEntry,
}

export default function VerificationForm(props: VerificationFormProps) {
  const [ageType, setAgeType] = useState<AgeType>(AgeType.CATEGORY)

  return (
    <div>
      <Jurisdiction />
      {props.ageCriteria && <AgeForm value={ageType} onChange={setAgeType} title={props.ageCriteria.title} />}
      <input type="hidden" name={FormEntryKey.AGE_TYPE} value={ageType} />
      {props.dob && (
        <div className="mb-2">
          <label htmlFor={FormEntryKey.DOB} className="block text-sm font-medium text-gray-700 mb-2">
            {(props.dob.title ?? 'Claimed Date of Birth') + (!props.dob.required ? ' (optional)' : '')}
          </label>
          <input
            type="date"
            id={FormEntryKey.DOB}
            name={FormEntryKey.DOB}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="YYYY-MM-DD"
            onChange={(e) => {
              const ageInput = document.getElementById('age') as HTMLInputElement | null
              if (ageInput) {
                ageInput.disabled = !!e.target.value
                if (e.target.value) ageInput.value = ''
              }
            }}
            required={props.dob.required}
          />
        </div>
      )}
      
      {props.age && (
        <div className="mb-2">
          <label htmlFor={FormEntryKey.AGE} className="block text-sm font-medium text-gray-700 mb-2">
            {(props.age.title ?? 'Claimed Age') + (!props.age.required ? ' (optional)' : '')}
          </label>
          <input
            type="number"
            id={FormEntryKey.AGE}
            name={FormEntryKey.AGE}
            min="0"
            max="120"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter claimed age"
            onChange={(e) => {
              const dobInput = document.getElementById('dob') as HTMLInputElement | null
              if (dobInput) {
                dobInput.disabled = !!e.target.value
                if (e.target.value) dobInput.value = ''
              }
            }}
            required={props.age.required}
          />
        </div>
      )}
      {props.email && (
        <div className="mb-2">
          <label htmlFor={FormEntryKey.EMAIL} className="block text-sm font-medium text-gray-700 mb-2">
            {(props.email.title ?? 'Subject Email') + (!props.email.required ? ' (optional)' : '')}
          </label>
          <input
            type="email"
            id={FormEntryKey.EMAIL}
            name={FormEntryKey.EMAIL}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter subject email"
            required={props.email.required}
          />
        </div>
      )}
      {props.id && (
        <div className="mb-2">
          <label htmlFor={FormEntryKey.ID} className="block text-sm font-medium text-gray-700 mb-2">
            {(props.id.title ?? 'Subject ID') + (!props.id.required ? ' (optional)' : '')}
          </label>
          <input
            type="text"
            id={FormEntryKey.ID}
            name={FormEntryKey.ID}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter subject id"
            required={props.id.required}
          />
        </div>
      )}
      {props.kuid && (
        <div className="mb-2">
          <label htmlFor={FormEntryKey.KUID} className="block text-sm font-medium text-gray-700 mb-2">
            {(props.kuid.title ?? 'KUID') + (!props.kuid.required ? ' (optional)' : '')}
          </label>
          <input
            type="text"
            id={FormEntryKey.KUID}
            name={FormEntryKey.KUID}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter KUID"
            required={props.kuid.required}
          />
        </div>
      )}
      {props.locale && (
        <div className="mb-2">
          <label htmlFor={FormEntryKey.LOCALE} className="block text-sm font-medium text-gray-700 mb-2">
            {(props.locale.title ?? 'Locale') + (!props.locale.required ? ' (optional)' : '')}
          </label>
          <input
            type="text"
            id={FormEntryKey.LOCALE}
            name={FormEntryKey.LOCALE}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="e.g. en-GB"
            required={props.locale.required}
          />
        </div>
      )}
      <div className="mb-2">
        <div className="flex items-center gap-2 mb-2">
          <label htmlFor={FormEntryKey.FAE_MIN_AGE} className="block text-sm font-medium text-gray-700">
            Face Scan Minimum Age (optional)
          </label>
          <div className="relative group">
            <button
              type="button"
              className="flex items-center justify-center w-5 h-5 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-600 hover:text-gray-700 text-xs font-semibold transition-colors"
              aria-label="Face Scan Minimum Age tooltip"
            >
              ?
            </button>
            <div className="absolute left-0 bottom-full mb-2 w-80 p-3 bg-gray-900 text-white text-xs rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <p className="mb-0">
                When using face scan, this should typically be set higher than criteria.age to account for the inherent variance in age estimation technology. For example, if your requirement is 18, setting minAge to 21-25 provides a confidence buffer that reduces false positives.
              </p>
              <div className="absolute top-full left-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-900"></div>
            </div>
          </div>
        </div>
        <input
          type="number"
          id={FormEntryKey.FAE_MIN_AGE}
          name={FormEntryKey.FAE_MIN_AGE}
          min="0"
          max="120"
          className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          placeholder="Enter minimum age (e.g. 16)"
        />
      </div>
    </div>
  )
}