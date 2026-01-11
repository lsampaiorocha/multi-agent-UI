# Team of Agents (ToA) - Web Interface

![Team of Agents Interface](https://via.placeholder.com/1200x600?text=Team+of+Agents+UI+Screenshot)

> **"One conversation. Many specialized agents."**

**Team of Agents (ToA)** is a modern, high-fidelity web interface designed to serve as the conversational gateway to a coordinated team of AI agents. Unlike standard chatbots, ToA visually communicates the concept of **intelligent orchestration**, where a central Coordinator delegates tasks to specialized agents (Web Monitor, Scheduler, Mailer, etc.) in real-time.

## 🚀 The Concept

In complex AI systems, a single model often isn't enough. ToA represents a **Multi-Agent System (MAS)** where:
1.  **The User** sets a high-level goal (e.g., "Research this company and schedule a debrief").
2.  **The Coordinator** breaks down the plan and assigns tasks.
3.  **Specialized Agents** execute tasks in parallel.

This interface was built to bridge the gap between complex backend logic and user trust, providing transparency into *who* is doing *what*.

## ✨ Key Features

*   **Transparent Orchestration**: A collapsible "Active Agents" sidebar shows the real-time status (Idle, Working, Completed) of every agent in the swarm.
*   **Intuitive Chat**: A clean, centralized chat stream that distinguishes between user requests, coordinator plans, and agent outputs.
*   **Modern Aesthetic**: Built with a "Enterprise-Ready" design system featuring glassmorphism hints, clean typography (Inter), and semantic color coding.
*   **Prominent Interaction**: A large, focused input area designed to feel like a command center rather than a simple text box.

## 🛠️ Tech Stack

*   **Frontend Library**: [React](https://react.dev/)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Styling**: Vanilla CSS (Custom Utility-First System)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Font**: Inter (Google Fonts)

## 🏃‍♂️ Getting Started

1.  **Clone the repository**
    ```bash
    git clone https://github.com/yourusername/team-of-agents-ui.git
    cd team-of-agents-ui
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Run the development server**
    ```bash
    npm run dev
    ```

4.  **Open in Browser**
    Navigate to `http://localhost:5173` to see the interface in action.

## 🎨 Design Decisions

*   **Custom Utility CSS**: You might notice classes like `flex`, `p-4`, or `bg-slate-50`. These are **not** Tailwind CSS, but rather a hand-crafted set of Vanilla CSS utilities defined in `index.css`. This approach gives us the rapid development speed of utility classes without requiring a build step or heavy dependencies for this specific demo.
*   **User Trust**: By visualizing the "working" state of individual agents, the UI reduces the "black box" effect of AI, making users feel more in control.

---

*Designed & Developed by Leonardo.*
