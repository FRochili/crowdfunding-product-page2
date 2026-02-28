# Backend Implementation Plan - Crowdfunding Project

## Project Overview
- **Tech Stack:** Node.js + Express + MongoDB (Mongoose)
- **Location:** `/backend` folder

## Phase 1: Backend Setup
- [ ] Initialize backend project with `npm init`
- [ ] Install dependencies: express, mongoose, dotenv, cors, nodemon
- [ ] Create project structure (models, routes, controllers, config)

## Phase 2: Database Models
- [ ] Create Project model (title, description, goal, currentAmount, backersCount, endDate)
- [ ] Create Reward model (title, pledgeAmount, description, quota, projectId)
- [ ] Create Pledge model (name, email, amount, rewardId, projectId, createdAt)

## Phase 3: API Routes
- [ ] GET /api/projects - Get all projects
- [ ] GET /api/projects/:id - Get single project
- [ ] GET /api/projects/:id/rewards - Get project rewards
- [ ] GET /api/projects/:id/stats - Get funding stats
- [ ] POST /api/pledges - Create new pledge
- [ ] POST /api/projects - Create new project (admin)

## Phase 4: Frontend Integration
- [ ] Update frontend to fetch data from backend API
- [ ] Connect pledge form to API
- [ ] Handle real-time updates

## Phase 5: Testing & Documentation
- [ ] Test all API endpoints
- [ ] Add error handling
- [ ] Document API
