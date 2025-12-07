# AI Code Generator – Framework Overview & Test Flow

## Introduction

**AI Code Generator** is a Chrome extension designed to automate the generation of test automation code using Generative AI. It enables users—including those with minimal technical background—to quickly create test scripts and page objects for various automation frameworks (Selenium, Playwright, Cucumber, etc.) by simply selecting elements on a web page and providing high-level instructions.

---

## Key Features

- **Visual DOM Inspector:** Select elements directly from any web page using an intuitive inspector tool.
- **Multi-Provider LLM Support:** Integrates with Groq, OpenAI, and Testleaf APIs for code generation.
- **Flexible Output:** Generates code in Java, TypeScript, Python, and C# for Selenium, Playwright, and other engines.
- **Prompt Templates:** Uses best-practice prompt templates for Page Objects, Feature files, and Step Definitions.
- **Professional UI:** Modern, user-friendly interface with clear separation of chat, settings, and code output.

---

## End-to-End Test Flow

### 1. **Setup & Configuration**
- **Install the Extension:** Add the extension to Chrome.
- **Open the Side Panel:** Click the extension icon to open the side panel.
- **Configure Settings:**
  - Choose your preferred language (Java, C#, Python, TypeScript).
  - Select the browser engine (Selenium, Playwright, etc.).
  - Pick an LLM provider (Groq, OpenAI, Testleaf) and enter your API key.
  - Select the desired AI model.

### 2. **DOM Element Selection**
- Click the **Inspect** button in the chat tab.
- Hover and click on elements in the web page to select them. Selected elements are highlighted.
- The extension captures the HTML of selected elements for context-aware code generation.

### 3. **Prompting & Code Generation**
- In the chat input, describe the test scenario or code you want to generate (e.g., "Create a login test").
- Choose the type of code to generate (Feature file, Page Object, or both) using checkboxes.
- Click **Generate**. The extension:
  - Builds a prompt using your instructions and the selected DOM.
  - Sends the prompt to the chosen LLM provider.
  - Receives and displays the generated code in the chat area, with syntax highlighting.

### 4. **Review & Copy Code**
- Review the generated code in the chat window.
- Use the **Copy** button to copy code blocks for use in your automation project.
- Token usage and metadata are shown for transparency.

### 5. **Reset & Repeat**
- Use the **Reset Chat** button to clear the conversation and start a new session.
- You can repeat the process for different pages, elements, or test scenarios.

---

## Technical Architecture

- **Frontend:**
  - Built with vanilla JS, HTML, and CSS for maximum compatibility.
  - Uses [marked.js](https://marked.js.org/) and [Prism.js](https://prismjs.com/) for markdown rendering and syntax highlighting.
- **Content Scripts:**
  - Injected into web pages to enable DOM inspection and element selection.
  - Communicate with the extension via Chrome's messaging API.
- **Background Script:**
  - Handles API requests, storage, and communication between content scripts and the UI.
- **API Integrations:**
  - Supports Groq, OpenAI, and Testleaf for LLM-powered code generation.
  - API keys are stored securely using Chrome's storage APIs.

---

## How Tests Work in This Framework

1. **User selects elements** on a web page using the inspector.
2. **Selected DOM** is sent to the extension and stored.
3. **User provides instructions** (e.g., "Generate a Cucumber feature file for login").
4. **Prompt templates** (see `src/scripts/prompts.js`) combine the DOM and user instructions.
5. **API call** is made to the selected LLM provider with the constructed prompt.
6. **LLM returns code** (feature file, page object, or step definitions).
7. **Code is displayed** in the chat window, ready for review and copy.

---

## For Non-Technical Users

- **No coding required:** Just select elements and describe your scenario in plain English.
- **Safe to experiment:** You can reset and try different scenarios as often as you like.
- **Professional output:** The generated code follows best practices and is ready for use by automation engineers.

---

## Troubleshooting & Tips

- **API Key Issues:** Ensure your API key is correct and has sufficient quota.
- **Model Selection:** If unsure, use the default model for your provider.
- **Element Selection:** Select only the elements relevant to your scenario for best results.
- **Reset if Stuck:** Use the reset button if the chat or inspector becomes unresponsive.

---

## File Reference

- `panel.html` – Main UI for the extension.
- `src/scripts/chat.js` – Chat logic, code generation, and UI updates.
- `src/scripts/prompts.js` – Prompt templates for different code types.
- `src/content/content.js` – DOM inspector logic.
- `src/scripts/api/` – API integration for Groq, OpenAI, and Testleaf.
- `src/config/` – App configuration and theming.

---

## Support

For questions or support, contact the project maintainer or refer to the in-app help and documentation.

---

*This document is intended to provide a clear, professional overview of the AI Code Generator framework and its test flow for both technical and non-technical users.*
