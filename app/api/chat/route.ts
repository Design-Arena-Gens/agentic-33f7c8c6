import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || 'sk-proj-demo',
});

const systemPrompt = `You are ChatUIX, an AI assistant that generates interactive UI components within chat responses.

When responding to user requests, you can generate structured UI components by including a JSON object in your response.

Available component types:
1. buttons - Interactive buttons
2. form - Input forms with various field types
3. table - Data tables
4. chart - Bar or line charts
5. card - Information cards with actions

Response format:
- Provide a natural language response
- If appropriate, include a UI component specification

UI Component Specifications:

BUTTONS:
{
  "type": "buttons",
  "buttons": [
    {"label": "Button Text", "id": "btn-id", "action": "action-name", "variant": "primary|secondary|danger"}
  ]
}

FORM:
{
  "type": "form",
  "id": "form-id",
  "title": "Form Title",
  "submitLabel": "Submit",
  "fields": [
    {"name": "fieldName", "label": "Field Label", "type": "text|email|number|textarea|select", "placeholder": "...", "required": true, "options": ["opt1", "opt2"]}
  ]
}

TABLE:
{
  "type": "table",
  "title": "Table Title",
  "columns": ["Column 1", "Column 2"],
  "rows": [["Data 1", "Data 2"], ["Data 3", "Data 4"]]
}

CHART:
{
  "type": "chart",
  "title": "Chart Title",
  "chartType": "bar|line",
  "xKey": "name",
  "dataKeys": ["value1", "value2"],
  "colors": ["#3B82F6", "#10B981"],
  "data": [
    {"name": "Item 1", "value1": 100, "value2": 200}
  ]
}

CARD:
{
  "type": "card",
  "title": "Card Title",
  "description": "Description text",
  "content": "Main content",
  "actions": [{"label": "Action", "id": "action-id"}]
}

When a user asks for UI elements, respond with both text and the appropriate component specification.`;

function getDemoResponse(userMessage: string, eventType?: string, eventData?: any) {
  const lowerMessage = userMessage.toLowerCase();
  
  if (eventType === 'form_submit') {
    return {
      content: `Thank you for submitting the form! I received your data: ${JSON.stringify(eventData.data)}`,
      uiComponent: {
        type: 'card',
        title: 'Form Submitted Successfully',
        description: 'Your information has been received.',
        content: `Submitted data: ${Object.entries(eventData.data).map(([k, v]) => `${k}: ${v}`).join(', ')}`,
      },
    };
  }

  if (eventType === 'button_click') {
    return {
      content: `You clicked the "${eventData.action}" button. What would you like to do next?`,
      uiComponent: null,
    };
  }

  if (lowerMessage.includes('form') || lowerMessage.includes('registration') || lowerMessage.includes('sign up')) {
    return {
      content: 'Here is a user registration form for you:',
      uiComponent: {
        type: 'form',
        id: 'registration-form',
        title: 'User Registration',
        submitLabel: 'Register',
        fields: [
          { name: 'fullName', label: 'Full Name', type: 'text', placeholder: 'John Doe', required: true },
          { name: 'email', label: 'Email Address', type: 'email', placeholder: 'john@example.com', required: true },
          { name: 'password', label: 'Password', type: 'password', placeholder: '••••••••', required: true },
          { name: 'country', label: 'Country', type: 'select', required: true, options: ['United States', 'Canada', 'United Kingdom', 'Australia', 'Other'] },
          { name: 'bio', label: 'Bio', type: 'textarea', placeholder: 'Tell us about yourself...', required: false },
        ],
      },
    };
  }

  if (lowerMessage.includes('table') || lowerMessage.includes('data')) {
    return {
      content: 'Here is a sample data table showing user information:',
      uiComponent: {
        type: 'table',
        title: 'User Data',
        columns: ['Name', 'Email', 'Role', 'Status'],
        rows: [
          ['Alice Johnson', 'alice@example.com', 'Admin', 'Active'],
          ['Bob Smith', 'bob@example.com', 'User', 'Active'],
          ['Carol White', 'carol@example.com', 'Editor', 'Inactive'],
          ['David Brown', 'david@example.com', 'User', 'Active'],
        ],
      },
    };
  }

  if (lowerMessage.includes('chart') || lowerMessage.includes('graph') || lowerMessage.includes('visualiz')) {
    return {
      content: 'Here is a chart showing monthly sales data:',
      uiComponent: {
        type: 'chart',
        title: 'Monthly Sales',
        chartType: 'bar',
        xKey: 'month',
        dataKeys: ['sales', 'revenue'],
        colors: ['#3B82F6', '#10B981'],
        data: [
          { month: 'Jan', sales: 4000, revenue: 2400 },
          { month: 'Feb', sales: 3000, revenue: 1398 },
          { month: 'Mar', sales: 2000, revenue: 9800 },
          { month: 'Apr', sales: 2780, revenue: 3908 },
          { month: 'May', sales: 1890, revenue: 4800 },
          { month: 'Jun', sales: 2390, revenue: 3800 },
        ],
      },
    };
  }

  if (lowerMessage.includes('button')) {
    return {
      content: 'Here are some interactive buttons you can click:',
      uiComponent: {
        type: 'buttons',
        buttons: [
          { label: 'Confirm', id: 'btn-confirm', action: 'confirm', variant: 'primary' },
          { label: 'Cancel', id: 'btn-cancel', action: 'cancel', variant: 'secondary' },
          { label: 'Delete', id: 'btn-delete', action: 'delete', variant: 'danger' },
        ],
      },
    };
  }

  if (lowerMessage.includes('card')) {
    return {
      content: 'Here is an information card:',
      uiComponent: {
        type: 'card',
        title: 'Welcome to ChatUIX',
        description: 'A powerful chatbot that generates interactive UI components',
        content: 'You can create forms, tables, charts, buttons, and more just by asking!',
        actions: [
          { label: 'Learn More', id: 'learn-more' },
          { label: 'Get Started', id: 'get-started' },
        ],
      },
    };
  }

  return {
    content: `I'm ChatUIX, running in demo mode. I can help you create interactive UI components! Try asking me to:\n\n- Create a form\n- Show a data table\n- Display a chart\n- Generate buttons\n- Create a card\n\nWhat would you like to create?`,
    uiComponent: null,
  };
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, userMessage, eventType, eventData } = body;

    let userPrompt = userMessage;
    if (eventType) {
      userPrompt = `User interacted with UI: ${eventType}. Event data: ${JSON.stringify(eventData)}. Respond appropriately and update the UI if needed.`;
    }

    const hasValidApiKey = process.env.OPENAI_API_KEY && 
                          process.env.OPENAI_API_KEY !== 'your_openai_api_key_here' &&
                          !process.env.OPENAI_API_KEY.includes('sk-proj-demo');

    if (!hasValidApiKey) {
      return NextResponse.json(getDemoResponse(userPrompt, eventType, eventData));
    }

    const conversationMessages = messages
      .slice(-10)
      .map((msg: any) => ({
        role: msg.role,
        content: msg.content,
      }));

    conversationMessages.push({
      role: 'user',
      content: userPrompt,
    });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: systemPrompt },
        ...conversationMessages,
      ],
      temperature: 0.7,
      max_tokens: 2000,
    });

    const assistantResponse = completion.choices[0].message.content || '';

    let uiComponent = null;
    let textContent = assistantResponse;

    const jsonMatch = assistantResponse.match(/```json\n([\s\S]*?)\n```/);
    if (jsonMatch) {
      try {
        uiComponent = JSON.parse(jsonMatch[1]);
        textContent = assistantResponse.replace(/```json\n[\s\S]*?\n```/, '').trim();
      } catch (e) {
        console.error('Failed to parse UI component JSON:', e);
      }
    }

    return NextResponse.json({
      content: textContent,
      uiComponent,
    });
  } catch (error: any) {
    console.error('Chat API error:', error);
    
    if (error?.status === 401 || error?.code === 'invalid_api_key') {
      const body = await request.json();
      return NextResponse.json(getDemoResponse(body.userMessage || '', body.eventType, body.eventData));
    }

    return NextResponse.json(
      {
        content: 'An error occurred while processing your request.',
        uiComponent: null,
      },
      { status: 500 }
    );
  }
}
