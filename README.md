# 🛍️ ShopHub — AI-Powered Customer Support Chatbot

An LLM-based conversational assistant that helps e-commerce customers check stock, compare ratings, and get product recommendations in real time — no page hunting, no waiting.

![Node.js](https://img.shields.io/badge/Node.js-TypeScript-339933?logo=node.js&logoColor=white)
![React](https://img.shields.io/badge/React-Client-61DAFB?logo=react&logoColor=black)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT--4.1--mini-412991?logo=openai&logoColor=white)
![LangChain](https://img.shields.io/badge/LangChain-LangGraph-1C3C3C)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?logo=docker&logoColor=white)
![AWS](https://img.shields.io/badge/AWS-EC2-FF9900?logo=amazonwebservices&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-Auth-FFCA28?logo=firebase&logoColor=black)

---

## 📖 Overview

| | |
|---|---|
| **Problem** | Customers researching furniture and other retail products struggle to get fast, accurate answers on availability, specs, and quality through static pages or slow human support. |
| **Solution** | A domain-specific AI chat interface embedded in the storefront that understands natural-language queries and answers using live stock, pricing, and ratings data. |
| **Target Users** | Shoppers browsing furniture/retail products who want instant answers, and store owners looking to automate first-line customer support. |

**Example use case:** A shopper asks the ShopHub assistant *"Is a 3-seater wooden sofa in stock?"* and receives an instant, stock-aware answer with pricing and ratings.

## ✨ Features

- 💬 Floating "Shop Assistant" chat widget embedded on every storefront page
- 🛒 Full React storefront — hero banner, category browsing, product grid with live pricing/ratings, and footer
- 🔍 Tool-calling agent that queries real stock/rating data instead of guessing
- 🧠 Conversation memory via MongoDB checkpointing — context persists across messages
- 🔐 User accounts (sign-up/sign-in) with saved chat history via Firebase Auth
- 🔁 Automatic retry with backoff to gracefully handle OpenAI rate limits (HTTP 429)

## 🏗️ Tech Stack

**Frontend** — React client with a responsive UI and embedded chat widget

**Backend** — Node.js + TypeScript, Express-style API, `seed-database.ts` for stock data

**AI / LLM Layer** — OpenAI GPT-4.1-mini, orchestrated with LangChain + LangGraph (`agent.ts`) using a `StateGraph` workflow with tool-calling and retry-with-backoff

**Data** — MongoDB Atlas with `MongoDBAtlasVectorSearch` and `MongoDBSaver` checkpointing

**DevOps** — Docker + docker-compose (separate client/server images), pushed to Docker Hub

**Cloud** — AWS EC2 (Ubuntu, t3.micro) with security groups opened on ports 3000/5000

**Auth** — Firebase Authentication (email/password)

## 🧩 System Architecture

```
┌────────────┐      ┌──────────────────┐      ┌────────────────┐      ┌──────────────┐
│   Client   │─────▶│      Server       │─────▶│ LangGraph Agent │─────▶│  OpenAI API  │
│  React +   │      │   Node.js / TS    │      │  StateGraph +   │      │ GPT-4.1-mini │
│chat widget │◀─────│   API (agent.ts)  │◀─────│ tools + retry   │◀─────│  completions │
└────────────┘      └──────────────────┘      └────────────────┘      └──────────────┘
                              │
                              ▼
                     ┌──────────────────┐
                     │  MongoDB Atlas    │
                     │ Vector search +   │
                     │ conversation      │
                     │ checkpoints       │
                     └──────────────────┘

Docker images (client + server) → Docker Hub registry → AWS EC2 (Ubuntu)
docker run — client:3000 / server:5000 → Public IP browser access
```

## 🧠 Prompting Strategy

The agent uses **LangChain + LangGraph**, orchestrating the conversation as a stateful workflow with tool-calling rather than a single raw completion call:

- `ChatPromptTemplate` + `MessagesPlaceholder` keep a fixed system persona ("Shop Assistant") while injecting live chat history
- Custom LangChain `tool()` functions let the model query real stock/rating data
- `ToolNode` + `StateGraph` route the model between "think" and "act" steps until it has enough grounded data to answer
- `MongoDBSaver` checkpoints every conversation turn so context persists across messages
- `retryWithBackoff()` wraps model calls to handle OpenAI rate limits (HTTP 429) gracefully

**Sample system prompt:**
> "You are ShopHub's shopping assistant. Use the stock-lookup tool before answering availability questions, and recommend items using both price and customer rating."

## 🚀 Deployment

1. **Build** — Repository structured as `client/` (React) and `server/` (Node + TS) with a shared `docker-compose.yaml`
2. **Containerize** — Each service given its own `Dockerfile`, wired together via `docker-compose.yaml` (client `:3000`, server `:5000`)
3. **Publish** — Images built and pushed to Docker Hub
4. **Provision** — AWS EC2 t3.micro (Ubuntu) instance launched with inbound TCP rules opened on ports 3000 and 5000
5. **Run** — Images pulled from Docker Hub and run as containers directly on the EC2 instance, each independently reachable via the public IP

## 🐛 Challenges & Resolutions

| Challenge | Resolution |
|---|---|
| Docker push failed mid-transfer ("use of closed network connection") | Re-ran `docker push` — already-uploaded layers were skipped and the push completed on retry |
| Container networking error on EC2: "port is already allocated" | Mapped each service to its own host port (client → 3000, server → 5000) instead of reusing one |
| OpenAI API rate limits (HTTP 429) interrupted longer sessions | Added a `retryWithBackoff()` utility with exponential delay (up to 30s) around model calls |
| App unreachable from the browser despite containers running | Opened inbound TCP rules for ports 3000 and 5000 in the EC2 security group |

## 🎓 Key Learnings

- **Agentic AI design** — LangGraph's `StateGraph` made tool-calling and multi-step reasoning far easier to structure and debug than a single raw prompt
- **Grounding matters** — Connecting the LLM to real stock/rating data via tools produced far more trustworthy answers than relying on the model's own knowledge
- **Containers ease deployment** — The same Docker images built locally ran unchanged on EC2, with no "works on my machine" surprises
- **Networking is half the job** — Ports and security groups, not just code, decide whether a deployed app is actually reachable
- **Resilience by default** — Retry-with-backoff is essential once an LLM app moves from a demo to real, repeated usage
- **Cloud fundamentals** — Provisioning and securing an EC2 instance gave hands-on experience with the full path from code to a public, internet-facing service

---

**Author:** Arnav Gupta
