import { AgeType, FormEntryKey } from "@/app/age-verification/types"

export type AgeFormProps = {
  value: AgeType
  onChange: (value: AgeType) => void
  title?: string
}

export default function AgeForm({ value, onChange, title }: AgeFormProps) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {title || 'Age Criteria'}
      </label>
      
      {/* Age Type Selection */}
      <div className="mb-3">
        <div className="flex space-x-4">
          <label className="flex items-center">
            <input
              type="radio"
              name="ageType"
              value={AgeType.CATEGORY}
              checked={value === AgeType.CATEGORY}
              onChange={(e) => onChange(e.target.value as AgeType)}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Age Category</span>
          </label>
          <label className="flex items-center">
            <input
              type="radio"
              name="ageType"
              value={AgeType.AGE}
              checked={value === AgeType.AGE}
              onChange={(e) => onChange(e.target.value as AgeType)}
              className="mr-2"
            />
            <span className="text-sm text-gray-700">Specific Age</span>
          </label>
        </div>
      </div>

      {/* Age Category Input */}
      {value === AgeType.CATEGORY && (
        <div>
          <label htmlFor={FormEntryKey.AGE_CRITERIA} className="block text-sm font-medium text-gray-700 mb-1">
            Age Category
          </label>
          <select
            id={FormEntryKey.AGE_CRITERIA}
            name={FormEntryKey.AGE_CRITERIA}
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            required
          >
            <option value="">Select age category</option>
            <option value="DIGITAL_YOUTH_OR_ADULT">DIGITAL_YOUTH_OR_ADULT</option>
            <option value="ADULT">ADULT</option>
          </select>
        </div>
      )}

      {/* Specific Age Input */}
      {value === AgeType.AGE && (
        <div>
          <label htmlFor={FormEntryKey.AGE_CRITERIA} className="block text-sm font-medium text-gray-700 mb-1">
            Age
          </label>
          <input
            type="number"
            id={FormEntryKey.AGE_CRITERIA}
            name={FormEntryKey.AGE_CRITERIA}
            min="0"
            max="120"
            className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
            placeholder="Enter age"
            required
          />
        </div>
      )}
    </div>
  )
}