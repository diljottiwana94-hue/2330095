# Campus Notifications System - Architectural Design

# Stage 1: Priority Inbox & Ranking Logic

The Campus Notifications System addresses the challenge of notification overload by implementing an intelligent **Priority Inbox**. This feature ensures that students see the most critical updates first.

### Priority Ranking Algorithm

Our algorithm combines categorical weighting with temporal recency to calculate a "Priority Score" for each notification.

1.  **Categorical Weights**:
    - **Placement**: Weight 3 (Highest) - Critical for career opportunities.
    - **Result**: Weight 2 - Essential for academic tracking.
    - **Event**: Weight 1 - General campus engagement.

2.  **Temporal Recency**:
    - We use the Unix timestamp of the notification to ensure that newer items within the same category are ranked higher.
    - **Formula**: `PriorityScore = (CategoryWeight * 10^12) + Timestamp`
    - This large multiplier for the category weight ensures that a "Placement" notification will always outrank a "Result" notification, regardless of how much older it is.

### Efficient Handling of Incoming Notifications

To maintain the **Top 10** (or 15, 20) notifications efficiently:
- **Client-side Sorting**: Since the volume of daily campus notifications is manageable for modern browsers, we perform in-memory sorting using the $O(N \log N)$ quicksort implementation in JavaScript's `Array.prototype.sort()`.
- **Top N Maintenance**: We use the `slice(0, n)` method to extract the highest-scoring items.
- **Scalability**: For much larger datasets, we would implement a **Min-Heap** data structure of size $N$, allowing us to maintain the top elements in $O(I \log N)$ time, where $I$ is the number of incoming notifications.

---

## Stage 2: Frontend Architecture

The frontend is built as a high-performance, responsive React application using **Material UI v6**.

### Design Principles

1.  **Dashboard Layout**:
    - **Sticky Header**: Provides quick access to search and unread counts.
    - **Responsive Sidebar**: Adapts to mobile and desktop views for seamless navigation.
    - **Statistics Cards**: Immediate overview of notification distribution and unread status.

2.  **State Management & Persistence**:
    - **localStorage**: Used to persist "Viewed" status across browser sessions.
    - **React useMemo**: Optimized filtering and search logic to prevent unnecessary re-renders.

3.  **Logging Middleware**:
    - Integrated at every touchpoint: API calls, page transitions, and user interactions.
    - **Strict Policy**: Zero `console.log` usage, adhering to production-grade standards.

### Time Complexity Analysis

- **Initial Load & Rank**: $O(N \log N)$
- **Search & Filter**: $O(N)$ - performed in-memory for instant feedback.
- **Stats Calculation**: $O(N)$ - single pass through the data.
- **Viewed Status Update**: $O(1)$ - direct localStorage interaction.

---

## Instructions for Capturing Media

### Screenshots
1.  **Dashboard View (Desktop)**: `All Notifications` page showing the statistics cards and search bar.
2.  **Priority View (Desktop)**: `Priority Inbox` with "Top 10" selected.
3.  **Mobile View**: Sidebar open on a mobile breakpoint.
4.  **Viewed State**: A notification before and after being marked as read.

### Video Recording
1.  **Navigation**: Switch between All and Priority pages.
2.  **Search**: Type a keyword (e.g., "hiring") and show the filtered results.
3.  **Priority Selection**: Toggle between Top 10, 15, and 20.
4.  **Persistence**: Mark a notification as read, refresh the page, and show it remains read.
5.  **Logging**: Show the browser's Network tab showing successful log POST requests to the evaluation server.
