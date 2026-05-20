# QC Internship Comprehensive Testing Task

This repository contains the complete deliverables for the Quality Control (QC) Internship Task. The project covers end-to-end testing methodologies, including Manual Testing, Bug Reporting, API Testing via Postman, UI Automation using Cypress, and Performance/Load Testing using Apache JMeter.

---

## 💻 Environment Details
- **Operating System:** Windows 10 (64-bit)
- **Primary Browser:** Google Chrome (Version 142.0.7444.176)
- **Testing Tools:** VS Code, Postman, Cypress, Apache JMeter (with Java 17)

---

## 📁 Repository Structure & Deliverables

The project is structured into organized directories, each representing a specific phase of the testing cycle:

### 1. 📝 Manual Testing & Bug Reporting
* **Directory:** `Manual Testing/`
* **Google Sheet Deliverable:** [Click Here to View the Public Test Report & Bug Report](https://docs.google.com/spreadsheets/d/1Ksd9U8Ygztg7sFUOO07EffWkqr-9vYrwruyjnECN5xg/edit?usp=sharing)
* **Contents:**
  - **Test Cases Tab:** Comprehensive test cases (10-20) covering critical UI and API scenarios, boundary values, and validation behaviors on Swag Labs (SauceDemo).
  - **Bug Report Tab:** 6 detailed bug reports (`BUG_01` to `BUG_06`) discovered during testing (including the critical functional bugs found via `problem_user`). Each report includes: *Title, Steps to Reproduce, Expected Result, Actual Result, and Severity (High/Low).*

### 2. 🚀 API Testing (Postman)
* **Directory:** `API Testing (Postman)/`
* **Deliverable:** Postman Collection JSON file.
* **Contents:**
  - Verification of API endpoints for product catalogs using DummyJSON.
  - Test coverage for standard status codes, response correctness, CRUD flows, and negative error handling.
  - Embedded Postman Assertions to validate response structures automatically.

### 3. 🤖 Automation Testing (Cypress)
* **Directory:** `QC_Task_Automation/`
* **Deliverable:** Clean Cypress E2E Automation Framework.
* **Tested Scenarios:**
  - **TC_01:** Successful login flow with valid credentials (`standard_user`).
  - **TC_02:** E2E flow of successfully adding a critical product (Backpack) to the cart and validating the badge counter.
  - **TC_03:** An advanced loop testing script using `problem_user` to dynamically add ALL products to the cart and verify real-time badge increments, intentionally catching and asserting system bugs.

### 4. 📉 Load Testing (Apache JMeter)
* **Directory:** `Load Testing (JMeter)/`
* **Deliverable:** JMeter Test Plan (`.jmx` file).
* **Execution Details:**
  - Target Endpoint: `https://dummyjson.com/products/1` (GET Request).
  - Simulated Load: 50 concurrent virtual users ramped up over 10 seconds.
  - **Metrics Captured:** Average Response Time (Latency) and Error Percentage (0% target). Results are viewable via the `Summary Report` listener.

---

## 🛠️ How to Setup and Run the Tests

### To Run UI Automation (Cypress):
1. Navigate to the automation directory: `cd QC_Task_Automation`
2. Install dependencies: `npm install`
3. Open the Cypress Test Runner: `npx cypress open`
4. Select **E2E Testing** and run `swagLabs.cy.js` in Chrome.

### To View Load Testing (JMeter):
1. Ensure **Java 17 (or compatible stable version)** is installed on your system.
2. Open Apache JMeter GUI via `jmeter.bat`.
3. Open the test plan file located at: `Load Testing (JMeter)/DummyJSON_LoadTest.jmx`.
4. Click the Green **Start (Play)** button and select the `Summary Report` listener to observe real-time response times and error metrics.