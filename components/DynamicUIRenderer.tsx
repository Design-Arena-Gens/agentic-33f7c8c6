'use client';

import { useState } from 'react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DynamicUIRendererProps {
  component: any;
  onEvent: (eventType: string, eventData: any) => void;
}

export default function DynamicUIRenderer({ component, onEvent }: DynamicUIRendererProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});

  if (!component || !component.type) {
    return null;
  }

  const handleButtonClick = (buttonId: string, action: string) => {
    onEvent('button_click', { buttonId, action });
  };

  const handleFormSubmit = (formId: string) => {
    onEvent('form_submit', { formId, data: formData });
    setFormData({});
  };

  const handleInputChange = (fieldName: string, value: any) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
  };

  switch (component.type) {
    case 'buttons':
      return (
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="flex flex-wrap gap-2">
            {component.buttons?.map((button: any, index: number) => (
              <button
                key={index}
                onClick={() => handleButtonClick(button.id || `btn-${index}`, button.action || button.label)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  button.variant === 'primary'
                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                    : button.variant === 'danger'
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-gray-600 hover:bg-gray-500 text-white'
                }`}
              >
                {button.label}
              </button>
            ))}
          </div>
        </div>
      );

    case 'form':
      return (
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-white text-lg font-semibold mb-4">{component.title}</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleFormSubmit(component.id || 'form');
            }}
            className="space-y-4"
          >
            {component.fields?.map((field: any, index: number) => (
              <div key={index}>
                <label className="block text-gray-300 text-sm font-medium mb-2">
                  {field.label}
                  {field.required && <span className="text-red-500 ml-1">*</span>}
                </label>
                {field.type === 'textarea' ? (
                  <textarea
                    value={formData[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full bg-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={4}
                  />
                ) : field.type === 'select' ? (
                  <select
                    value={formData[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                    required={field.required}
                    className="w-full bg-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select an option</option>
                    {field.options?.map((option: string, i: number) => (
                      <option key={i} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    type={field.type || 'text'}
                    value={formData[field.name] || ''}
                    onChange={(e) => handleInputChange(field.name, e.target.value)}
                    placeholder={field.placeholder}
                    required={field.required}
                    className="w-full bg-gray-600 text-white rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                )}
              </div>
            ))}
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              {component.submitLabel || 'Submit'}
            </button>
          </form>
        </div>
      );

    case 'table':
      return (
        <div className="bg-gray-700 rounded-lg p-4 overflow-x-auto">
          <h3 className="text-white text-lg font-semibold mb-4">{component.title}</h3>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-600">
                {component.columns?.map((col: string, index: number) => (
                  <th key={index} className="text-gray-300 font-medium py-2 px-4">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {component.rows?.map((row: any[], rowIndex: number) => (
                <tr key={rowIndex} className="border-b border-gray-600 hover:bg-gray-600">
                  {row.map((cell: any, cellIndex: number) => (
                    <td key={cellIndex} className="text-gray-100 py-2 px-4">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'chart':
      const ChartComponent = component.chartType === 'line' ? LineChart : BarChart;
      const DataComponent = component.chartType === 'line' ? Line : Bar;

      return (
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-white text-lg font-semibold mb-4">{component.title}</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ChartComponent data={component.data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#4B5563" />
              <XAxis dataKey={component.xKey || 'name'} stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip
                contentStyle={{ backgroundColor: '#374151', border: 'none', borderRadius: '8px' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Legend />
              {component.dataKeys?.map((key: string, index: number) => (
                <DataComponent
                  key={index}
                  dataKey={key}
                  fill={component.colors?.[index] || '#3B82F6'}
                  stroke={component.colors?.[index] || '#3B82F6'}
                />
              ))}
            </ChartComponent>
          </ResponsiveContainer>
        </div>
      );

    case 'card':
      return (
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-white text-lg font-semibold mb-2">{component.title}</h3>
          {component.description && (
            <p className="text-gray-300 mb-4">{component.description}</p>
          )}
          {component.content && (
            <div className="text-gray-100">{component.content}</div>
          )}
          {component.actions && (
            <div className="flex gap-2 mt-4">
              {component.actions.map((action: any, index: number) => (
                <button
                  key={index}
                  onClick={() => handleButtonClick(action.id || `action-${index}`, action.label)}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                >
                  {action.label}
                </button>
              ))}
            </div>
          )}
        </div>
      );

    default:
      return (
        <div className="bg-gray-700 rounded-lg p-4">
          <p className="text-gray-300">Unknown component type: {component.type}</p>
        </div>
      );
  }
}
